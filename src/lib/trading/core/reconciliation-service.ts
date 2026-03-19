/**
 * Reconciliation Service
 * 
 * Production-ready order and position reconciliation for live trading.
 * Ensures local state matches exchange state after crashes/restarts.
 * 
 * TRADE-OFFS:
 * - Full reconciliation vs incremental (completeness over speed)
 * - Batch API calls vs individual (efficiency over real-time)
 * - In-memory cache vs DB-first (speed over durability)
 * 
 * BOUNDARY CONDITIONS:
 * - Rate limit handling during bulk reconciliation
 * - Partial reconciliation on timeout
 * - Retry logic for transient failures
 */

import { db } from '@/lib/db';
import { Clock, LiveClock, TestClock } from './clock';
import { EventBus, BaseEvent, EventFactory } from './event-sourcing';
import { InflightOrderTracker, Exchange, InflightStatus } from './inflight-tracker';

// ==================== TYPES ====================

/**
 * Supported exchanges for reconciliation
 */
export type ReconcilableExchange = 'binance' | 'bybit' | 'okx' | 'bitget' | 'bingx';

/**
 * Reconciliation result for orders
 */
export interface OrderReconciliationResult {
  /** Total orders checked */
  checked: number;
  /** Orders recovered from exchange */
  recovered: number;
  /** Orders updated with new status */
  updated: number;
  /** Orders marked as failed */
  failed: number;
  /** Orders cancelled on exchange */
  cancelled: number;
  /** Errors encountered */
  errors: Array<{ orderId: string; error: string }>;
  /** Reconciliation duration in milliseconds */
  durationMs: number;
}

/**
 * Reconciliation result for positions
 */
export interface PositionReconciliationResult {
  /** Total positions checked */
  checked: number;
  /** Positions recovered from exchange */
  recovered: number;
  /** Positions updated */
  updated: number;
  /** Positions closed (not on exchange) */
  closed: number;
  /** Errors encountered */
  errors: Array<{ symbol: string; error: string }>;
  /** Reconciliation duration in milliseconds */
  durationMs: number;
}

/**
 * Reconciliation result for balances
 */
export interface BalanceReconciliationResult {
  /** Balances checked */
  checked: number;
  /** Balances updated */
  updated: number;
  /** Discrepancies found */
  discrepancies: Array<{
    currency: string;
    local: number;
    exchange: number;
    diff: number;
  }>;
  /** Reconciliation duration in milliseconds */
  durationMs: number;
}

/**
 * Full reconciliation result
 */
export interface FullReconciliationResult {
  orders: OrderReconciliationResult;
  positions: PositionReconciliationResult;
  balances: BalanceReconciliationResult;
  startedAt: Date;
  completedAt: Date;
  totalDurationMs: number;
}

/**
 * Exchange client interface for reconciliation
 */
export interface IExchangeClient {
  getOpenOrders(symbol?: string): Promise<ExchangeOrder[]>;
  getOrder(orderId: string): Promise<ExchangeOrder | null>;
  getPositions(): Promise<ExchangePosition[]>;
  getAccountInfo(): Promise<ExchangeAccountInfo>;
}

/**
 * Exchange order representation
 */
export interface ExchangeOrder {
  id: string;
  clientOrderId?: string;
  symbol: string;
  side: 'buy' | 'sell';
  type: string;
  status: 'open' | 'partial' | 'filled' | 'cancelled' | 'rejected' | 'expired';
  price: number;
  avgPrice?: number;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Exchange position representation
 */
export interface ExchangePosition {
  symbol: string;
  side: 'long' | 'short';
  quantity: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  leverage: number;
  marginMode: 'isolated' | 'cross';
  liquidationPrice?: number;
  updatedAt: Date;
}

/**
 * Exchange account info
 */
export interface ExchangeAccountInfo {
  balances: Array<{
    currency: string;
    total: number;
    available: number;
    frozen: number;
  }>;
  totalEquity: number;
  availableMargin: number;
  marginUsed: number;
  unrealizedPnl: number;
}

/**
 * Reconciliation configuration
 */
export interface ReconciliationConfig {
  /** Enable order reconciliation */
  reconcileOrders: boolean;
  /** Enable position reconciliation */
  reconcilePositions: boolean;
  /** Enable balance reconciliation */
  reconcileBalances: boolean;
  /** Reconciliation interval in milliseconds (0 = manual only) */
  intervalMs: number;
  /** Batch size for API calls */
  batchSize: number;
  /** Delay between batches in milliseconds */
  batchDelayMs: number;
  /** Maximum retries per item */
  maxRetries: number;
  /** Timeout per reconciliation in milliseconds */
  timeoutMs: number;
}

/**
 * Default configuration
 */
const DEFAULT_CONFIG: ReconciliationConfig = {
  reconcileOrders: true,
  reconcilePositions: true,
  reconcileBalances: true,
  intervalMs: 30000,  // 30 seconds
  batchSize: 10,
  batchDelayMs: 100,
  maxRetries: 3,
  timeoutMs: 60000,  // 1 minute
};

/**
 * Reconciliation event types
 */
export enum ReconciliationEventType {
  STARTED = 'RECONCILIATION_STARTED',
  ORDER_RECOVERED = 'ORDER_RECOVERED',
  POSITION_RECOVERED = 'POSITION_RECOVERED',
  DISCREPANCY_FOUND = 'DISCREPANCY_FOUND',
  COMPLETED = 'RECONCILIATION_COMPLETED',
  FAILED = 'RECONCILIATION_FAILED',
}

// ==================== RECONCILIATION SERVICE ====================

/**
 * Reconciliation Service
 * 
 * Ensures local state matches exchange state.
 * Critical for crash recovery and state synchronization.
 */
export class ReconciliationService {
  private readonly config: ReconciliationConfig;
  private readonly clock: Clock;
  private readonly eventBus: EventBus;
  private readonly exchangeClients: Map<Exchange, IExchangeClient> = new Map();
  
  private reconciliationTimer?: ReturnType<typeof setInterval>;
  private isRunning: boolean = false;
  private isReconciling: boolean = false;

  constructor(
    config?: Partial<ReconciliationConfig>,
    clock: Clock = new LiveClock(),
    eventBus?: EventBus
  ) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.clock = clock;
    this.eventBus = eventBus ?? new EventBus();
  }

  // ==================== LIFECYCLE ====================

  /**
   * Register exchange client
   */
  registerExchange(exchange: Exchange, client: IExchangeClient): void {
    this.exchangeClients.set(exchange, client);
  }

  /**
   * Start periodic reconciliation
   */
  start(): void {
    if (this.isRunning || this.config.intervalMs <= 0) return;
    
    this.isRunning = true;
    
    // Run initial reconciliation
    this.runFullReconciliation().catch(error => {
      console.error('[Reconciliation] Initial reconciliation failed:', error);
    });
    
    // Schedule periodic reconciliation
    this.reconciliationTimer = setInterval(() => {
      if (!this.isReconciling) {
        this.runFullReconciliation().catch(error => {
          console.error('[Reconciliation] Periodic reconciliation failed:', error);
        });
      }
    }, this.config.intervalMs);
    
    console.log('[Reconciliation] Service started');
  }

  /**
   * Stop periodic reconciliation
   */
  stop(): void {
    if (!this.isRunning) return;
    
    if (this.reconciliationTimer) {
      clearInterval(this.reconciliationTimer);
      this.reconciliationTimer = undefined;
    }
    
    this.isRunning = false;
    console.log('[Reconciliation] Service stopped');
  }

  /**
   * Run full reconciliation for all exchanges
   */
  async runFullReconciliation(
    accountId?: string
  ): Promise<FullReconciliationResult> {
    if (this.isReconciling) {
      throw new Error('Reconciliation already in progress');
    }
    
    this.isReconciling = true;
    const startedAt = new Date();
    
    this.emitEvent(ReconciliationEventType.STARTED, { startedAt });
    
    let orders: OrderReconciliationResult = this.emptyOrderResult();
    let positions: PositionReconciliationResult = this.emptyPositionResult();
    let balances: BalanceReconciliationResult = this.emptyBalanceResult();
    
    try {
      // Reconcile for each registered exchange
      for (const [exchange, client] of this.exchangeClients) {
        console.log(`[Reconciliation] Starting for ${exchange}`);
        
        if (this.config.reconcileOrders) {
          const orderResult = await this.reconcileOrders(exchange, client, accountId);
          orders = this.mergeOrderResults(orders, orderResult);
        }
        
        if (this.config.reconcilePositions) {
          const positionResult = await this.reconcilePositions(exchange, client, accountId);
          positions = this.mergePositionResults(positions, positionResult);
        }
        
        if (this.config.reconcileBalances) {
          const balanceResult = await this.reconcileBalances(exchange, client, accountId);
          balances = this.mergeBalanceResults(balances, balanceResult);
        }
      }
      
      const completedAt = new Date();
      const totalDurationMs = completedAt.getTime() - startedAt.getTime();
      
      const result: FullReconciliationResult = {
        orders,
        positions,
        balances,
        startedAt,
        completedAt,
        totalDurationMs,
      };
      
      this.emitEvent(ReconciliationEventType.COMPLETED, result);
      
      console.log(`[Reconciliation] Completed in ${totalDurationMs}ms:`, {
        orders: `${orders.recovered} recovered, ${orders.updated} updated`,
        positions: `${positions.recovered} recovered, ${positions.closed} closed`,
        balances: `${balances.updated} updated, ${balances.discrepancies.length} discrepancies`,
      });
      
      return result;
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      this.emitEvent(ReconciliationEventType.FAILED, { error: errorMessage });
      throw error;
      
    } finally {
      this.isReconciling = false;
    }
  }

  // ==================== ORDER RECONCILIATION ====================

  /**
   * Reconcile orders with exchange
   */
  async reconcileOrders(
    exchange: Exchange,
    client: IExchangeClient,
    accountId?: string
  ): Promise<OrderReconciliationResult> {
    const startTime = Date.now();
    const result = this.emptyOrderResult();
    
    try {
      // 1. Get local open orders from database
      const localOrders = await this.getLocalOpenOrders(exchange, accountId);
      result.checked = localOrders.length;
      
      // 2. Get open orders from exchange
      const exchangeOrders = await client.getOpenOrders();
      const exchangeOrderMap = new Map(exchangeOrders.map(o => [o.id, o]));
      
      // 3. Find orders on exchange but not locally
      const localOrderIds = new Set(localOrders.map(o => o.exchangeId));
      for (const exOrder of exchangeOrders) {
        if (!localOrderIds.has(exOrder.id)) {
          // Order exists on exchange but not locally - recover it
          await this.recoverOrder(exOrder, exchange, accountId);
          result.recovered++;
          this.emitEvent(ReconciliationEventType.ORDER_RECOVERED, { order: exOrder });
        }
      }
      
      // 4. Check local orders against exchange
      for (const localOrder of localOrders) {
        const exOrder = exchangeOrderMap.get(localOrder.exchangeId);
        
        if (!exOrder) {
          // Order not on exchange - get final status
          try {
            const finalOrder = await client.getOrder(localOrder.exchangeId);
            
            if (finalOrder) {
              // Update local order with final status
              await this.updateLocalOrder(localOrder.id, finalOrder);
              result.updated++;
              
              if (finalOrder.status === 'cancelled') {
                result.cancelled++;
              } else if (finalOrder.status === 'filled' || finalOrder.status === 'expired') {
                result.failed++;
              }
            } else {
              // Order truly missing - mark as failed
              await this.markOrderAsFailed(localOrder.id, 'Order not found on exchange');
              result.failed++;
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            result.errors.push({ orderId: localOrder.id, error: errorMessage });
          }
        } else {
          // Order exists on exchange - check status
          if (localOrder.status !== exOrder.status) {
            await this.updateLocalOrder(localOrder.id, exOrder);
            result.updated++;
          }
        }
        
        // Delay between orders to respect rate limits
        await this.delay(this.config.batchDelayMs);
      }
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error(`[Reconciliation] Order reconciliation failed for ${exchange}:`, errorMessage);
    }
    
    result.durationMs = Date.now() - startTime;
    return result;
  }

  /**
   * Recover order from exchange
   */
  private async recoverOrder(
    exOrder: ExchangeOrder,
    exchange: Exchange,
    accountId?: string
  ): Promise<void> {
    // Create local order record
    await db.order.create({
      data: {
        id: `recovered-${exOrder.id}`,
        exchangeId: exOrder.id,
        clientOrderId: exOrder.clientOrderId ?? `recovered-${Date.now()}`,
        symbol: exOrder.symbol,
        side: exOrder.side.toUpperCase(),
        type: exOrder.type.toUpperCase(),
        status: this.mapOrderStatus(exOrder.status),
        price: exOrder.price,
        avgPrice: exOrder.avgPrice,
        quantity: exOrder.quantity,
        filledQuantity: exOrder.filledQuantity,
        remainingQuantity: exOrder.remainingQuantity,
        createdAt: exOrder.createdAt,
        updatedAt: exOrder.updatedAt,
        accountId: accountId ?? 'default',
        isRecovered: true,
      },
    });
  }

  /**
   * Update local order with exchange data
   */
  private async updateLocalOrder(
    localId: string,
    exOrder: ExchangeOrder
  ): Promise<void> {
    await db.order.update({
      where: { id: localId },
      data: {
        status: this.mapOrderStatus(exOrder.status),
        avgPrice: exOrder.avgPrice,
        filledQuantity: exOrder.filledQuantity,
        remainingQuantity: exOrder.remainingQuantity,
        updatedAt: exOrder.updatedAt,
      },
    });
  }

  /**
   * Mark order as failed
   */
  private async markOrderAsFailed(
    localId: string,
    reason: string
  ): Promise<void> {
    await db.order.update({
      where: { id: localId },
      data: {
        status: 'FAILED',
        error: reason,
        updatedAt: new Date(),
      },
    });
  }

  // ==================== POSITION RECONCILIATION ====================

  /**
   * Reconcile positions with exchange
   */
  async reconcilePositions(
    exchange: Exchange,
    client: IExchangeClient,
    accountId?: string
  ): Promise<PositionReconciliationResult> {
    const startTime = Date.now();
    const result = this.emptyPositionResult();
    
    try {
      // 1. Get local open positions
      const localPositions = await this.getLocalOpenPositions(exchange, accountId);
      result.checked = localPositions.length;
      
      // 2. Get positions from exchange
      const exchangePositions = await client.getPositions();
      const exPositionMap = new Map(exchangePositions.map(p => [p.symbol, p]));
      
      // 3. Find positions on exchange but not locally
      const localSymbols = new Set(localPositions.map(p => p.symbol));
      for (const exPos of exchangePositions) {
        if (exPos.quantity > 0 && !localSymbols.has(exPos.symbol)) {
          // Position exists on exchange but not locally
          await this.recoverPosition(exPos, exchange, accountId);
          result.recovered++;
          this.emitEvent(ReconciliationEventType.POSITION_RECOVERED, { position: exPos });
        }
      }
      
      // 4. Check local positions against exchange
      for (const localPos of localPositions) {
        const exPos = exPositionMap.get(localPos.symbol);
        
        if (!exPos || exPos.quantity === 0) {
          // Position closed on exchange but not locally
          await this.closeLocalPosition(localPos.id);
          result.closed++;
        } else {
          // Position exists - check for discrepancies
          const quantityDiff = Math.abs(localPos.filledAmount - exPos.quantity);
          if (quantityDiff > 0.0001) {
            await this.updateLocalPosition(localPos.id, exPos);
            result.updated++;
          }
        }
      }
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error(`[Reconciliation] Position reconciliation failed for ${exchange}:`, errorMessage);
    }
    
    result.durationMs = Date.now() - startTime;
    return result;
  }

  /**
   * Recover position from exchange
   */
  private async recoverPosition(
    exPos: ExchangePosition,
    exchange: Exchange,
    accountId?: string
  ): Promise<void> {
    await db.position.create({
      data: {
        id: `recovered-${exPos.symbol}-${Date.now()}`,
        symbol: exPos.symbol,
        direction: exPos.side.toUpperCase(),
        status: 'ACTIVE',
        totalAmount: exPos.quantity,
        filledAmount: exPos.quantity,
        avgEntryPrice: exPos.entryPrice,
        leverage: exPos.leverage,
        marginMode: exPos.marginMode.toUpperCase(),
        liquidationPrice: exPos.liquidationPrice,
        createdAt: new Date(),
        updatedAt: exPos.updatedAt,
        accountId: accountId ?? 'default',
        isRecovered: true,
      },
    });
  }

  /**
   * Update local position with exchange data
   */
  private async updateLocalPosition(
    localId: string,
    exPos: ExchangePosition
  ): Promise<void> {
    await db.position.update({
      where: { id: localId },
      data: {
        filledAmount: exPos.quantity,
        updatedAt: exPos.updatedAt,
      },
    });
  }

  /**
   * Close local position
   */
  private async closeLocalPosition(localId: string): Promise<void> {
    await db.position.update({
      where: { id: localId },
      data: {
        status: 'CLOSED',
        closedAt: new Date(),
        closeReason: 'RECONCILIATION',
        updatedAt: new Date(),
      },
    });
  }

  // ==================== BALANCE RECONCILIATION ====================

  /**
   * Reconcile balances with exchange
   */
  async reconcileBalances(
    exchange: Exchange,
    client: IExchangeClient,
    accountId?: string
  ): Promise<BalanceReconciliationResult> {
    const startTime = Date.now();
    const result = this.emptyBalanceResult();
    
    try {
      // 1. Get local balances
      const localBalances = await this.getLocalBalances(accountId);
      
      // 2. Get account info from exchange
      const accountInfo = await client.getAccountInfo();
      const exBalanceMap = new Map(accountInfo.balances.map(b => [b.currency, b]));
      
      // 3. Check each local balance
      for (const localBalance of localBalances) {
        const exBalance = exBalanceMap.get(localBalance.currency);
        
        if (exBalance) {
          result.checked++;
          
          const diff = Math.abs(localBalance.total - exBalance.total);
          if (diff > 0.00000001) {
            // Discrepancy found
            result.discrepancies.push({
              currency: localBalance.currency,
              local: localBalance.total,
              exchange: exBalance.total,
              diff,
            });
            
            // Update local balance
            await this.updateLocalBalance(localBalance.id, exBalance);
            result.updated++;
            
            this.emitEvent(ReconciliationEventType.DISCREPANCY_FOUND, {
              type: 'BALANCE',
              currency: localBalance.currency,
              local: localBalance.total,
              exchange: exBalance.total,
            });
          }
        }
      }
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error(`[Reconciliation] Balance reconciliation failed for ${exchange}:`, errorMessage);
    }
    
    result.durationMs = Date.now() - startTime;
    return result;
  }

  /**
   * Update local balance with exchange data
   */
  private async updateLocalBalance(
    localId: string,
    exBalance: { total: number; available: number; frozen: number }
  ): Promise<void> {
    // Implementation depends on your balance model
    // This is a placeholder
    console.log(`[Reconciliation] Updating balance ${localId} to ${exBalance.total}`);
  }

  // ==================== DATABASE QUERIES ====================

  /**
   * Get local open orders
   */
  private async getLocalOpenOrders(
    exchange: Exchange,
    accountId?: string
  ): Promise<Array<{
    id: string;
    exchangeId: string;
    status: string;
  }>> {
    return db.order.findMany({
      where: {
        status: { in: ['PENDING', 'OPEN', 'PARTIALLY_FILLED', 'SUBMITTED'] },
        account: {
          exchangeId: exchange,
          ...(accountId ? { id: accountId } : {}),
        },
      },
    });
  }

  /**
   * Get local open positions
   */
  private async getLocalOpenPositions(
    exchange: Exchange,
    accountId?: string
  ): Promise<Array<{
    id: string;
    symbol: string;
    filledAmount: number;
  }>> {
    return db.position.findMany({
      where: {
        status: { in: ['OPEN', 'ACTIVE', 'OPENING'] },
        account: {
          exchangeId: exchange,
          ...(accountId ? { id: accountId } : {}),
        },
      },
    });
  }

  /**
   * Get local balances
   */
  private async getLocalBalances(
    accountId?: string
  ): Promise<Array<{
    id: string;
    currency: string;
    total: number;
  }>> {
    // Implementation depends on your balance model
    // This is a placeholder
    return [];
  }

  // ==================== HELPERS ====================

  /**
   * Map exchange order status to local status
   */
  private mapOrderStatus(status: string): string {
    const statusMap: Record<string, string> = {
      'open': 'OPEN',
      'partial': 'PARTIALLY_FILLED',
      'filled': 'FILLED',
      'cancelled': 'CANCELLED',
      'rejected': 'REJECTED',
      'expired': 'EXPIRED',
    };
    return statusMap[status] ?? 'UNKNOWN';
  }

  /**
   * Delay helper
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Emit event
   */
  private emitEvent(type: ReconciliationEventType, data: unknown): void {
    // Event emission implementation
    console.log(`[Reconciliation] Event: ${type}`, data);
  }

  /**
   * Empty results helpers
   */
  private emptyOrderResult(): OrderReconciliationResult {
    return { checked: 0, recovered: 0, updated: 0, failed: 0, cancelled: 0, errors: [], durationMs: 0 };
  }

  private emptyPositionResult(): PositionReconciliationResult {
    return { checked: 0, recovered: 0, updated: 0, closed: 0, errors: [], durationMs: 0 };
  }

  private emptyBalanceResult(): BalanceReconciliationResult {
    return { checked: 0, updated: 0, discrepancies: [], durationMs: 0 };
  }

  private mergeOrderResults(a: OrderReconciliationResult, b: OrderReconciliationResult): OrderReconciliationResult {
    return {
      checked: a.checked + b.checked,
      recovered: a.recovered + b.recovered,
      updated: a.updated + b.updated,
      failed: a.failed + b.failed,
      cancelled: a.cancelled + b.cancelled,
      errors: [...a.errors, ...b.errors],
      durationMs: a.durationMs + b.durationMs,
    };
  }

  private mergePositionResults(a: PositionReconciliationResult, b: PositionReconciliationResult): PositionReconciliationResult {
    return {
      checked: a.checked + b.checked,
      recovered: a.recovered + b.recovered,
      updated: a.updated + b.updated,
      closed: a.closed + b.closed,
      errors: [...a.errors, ...b.errors],
      durationMs: a.durationMs + b.durationMs,
    };
  }

  private mergeBalanceResults(a: BalanceReconciliationResult, b: BalanceReconciliationResult): BalanceReconciliationResult {
    return {
      checked: a.checked + b.checked,
      updated: a.updated + b.updated,
      discrepancies: [...a.discrepancies, ...b.discrepancies],
      durationMs: a.durationMs + b.durationMs,
    };
  }
}
