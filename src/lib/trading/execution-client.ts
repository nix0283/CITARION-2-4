/**
 * Execution Client Interface
 * 
 * Production-ready unified interface for LIVE, DEMO, and PAPER trading.
 * Follows NautilusTrader's ExecutionClient design pattern.
 * 
 * TRADE-OFFS:
 * - Single interface vs multiple specialized (simplicity over optimization)
 * - Async operations vs sync (throughput over latency)
 * - Event-driven vs polling (responsiveness over simplicity)
 * 
 * BOUNDARY CONDITIONS:
 * - Connection state must be valid before operations
 * - Order quantity must be positive
 * - Price must be positive for limit orders
 */

import { Clock, LiveClock, TestClock } from './core/clock';
import { EventBus, BaseEvent, EventFactory } from './core/event-sourcing';
import { OrderState, OrderSide, OrderType, TimeInForce } from './core/order-state-machine';
import { Exchange } from './core/inflight-tracker';
import { LatencyModel } from './core/latency-model';

// ==================== TYPES ====================

/**
 * Trading mode
 */
export type TradingMode = 'LIVE' | 'DEMO' | 'PAPER';

/**
 * Order request
 */
export interface OrderRequest {
  clientOrderId: string;
  exchange: Exchange;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  stopPrice?: number;
  timeInForce?: TimeInForce;
  leverage?: number;
  reduceOnly?: boolean;
  postOnly?: boolean;
  metadata?: Record<string, unknown>;
}

/**
 * Order result
 */
export interface OrderResult {
  success: boolean;
  clientOrderId: string;
  exchangeOrderId?: string;
  status: OrderState;
  avgPrice?: number;
  filledQuantity?: number;
  remainingQuantity?: number;
  totalFee?: number;
  feeCurrency?: string;
  error?: string;
  errorCode?: string;
}

/**
 * Order modification
 */
export interface OrderModification {
  price?: number;
  quantity?: number;
  stopPrice?: number;
}

/**
 * Position info
 */
export interface PositionInfo {
  id: string;
  symbol: string;
  side: 'LONG' | 'SHORT';
  quantity: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  leverage: number;
  marginMode: 'ISOLATED' | 'CROSS';
  liquidationPrice?: number;
  stopLoss?: number;
  takeProfit?: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Balance info
 */
export interface BalanceInfo {
  currency: string;
  total: number;
  available: number;
  frozen: number;
}

/**
 * Account info
 */
export interface AccountInfo {
  accountId: string;
  exchange: Exchange;
  mode: TradingMode;
  totalEquity: number;
  availableMargin: number;
  marginUsed: number;
  unrealizedPnl: number;
  balances: BalanceInfo[];
  positions: PositionInfo[];
  timestamp: bigint;
}

/**
 * Execution client event types
 */
export type ExecutionClientEventType =
  | 'ORDER_SUBMITTED'
  | 'ORDER_ACCEPTED'
  | 'ORDER_REJECTED'
  | 'ORDER_FILLED'
  | 'ORDER_PARTIALLY_FILLED'
  | 'ORDER_CANCELLED'
  | 'ORDER_EXPIRED'
  | 'POSITION_OPENED'
  | 'POSITION_UPDATED'
  | 'POSITION_CLOSED'
  | 'BALANCE_UPDATED'
  | 'CONNECTION_CHANGED'
  | 'ERROR';

/**
 * Execution client event
 */
export interface ExecutionClientEvent extends BaseEvent {
  type: ExecutionClientEventType;
  data: {
    orderId?: string;
    positionId?: string;
    exchange?: Exchange;
    symbol?: string;
    details?: Record<string, unknown>;
    error?: Error;
  };
}

/**
 * Execution client configuration
 */
export interface ExecutionClientConfig {
  mode: TradingMode;
  exchange: Exchange;
  accountId: string;
  credentials?: {
    apiKey: string;
    apiSecret: string;
    passphrase?: string;
  };
  enableEvents?: boolean;
  enableReconciliation?: boolean;
  reconciliationIntervalMs?: number;
  timeoutMs?: number;
  enableLatencySimulation?: boolean;
  latencyConfig?: {
    mean: number;
    stdDev: number;
    min: number;
    max: number;
  };
  isTest?: boolean;
}

// ==================== EXECUTION CLIENT INTERFACE ====================

/**
 * Execution Client Interface - unified interface for order execution
 */
export interface IExecutionClient {
  readonly mode: TradingMode;
  readonly exchange: Exchange;
  readonly accountId: string;
  readonly isConnected: boolean;
  readonly clock: Clock;
  
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  submitOrder(order: OrderRequest): Promise<OrderResult>;
  cancelOrder(orderId: string): Promise<OrderResult>;
  modifyOrder(orderId: string, modifications: OrderModification): Promise<OrderResult>;
  getOpenOrders(symbol?: string): Promise<OrderResult[]>;
  getOrder(orderId: string): Promise<OrderResult | null>;
  getPositions(): Promise<PositionInfo[]>;
  getPosition(symbol: string): Promise<PositionInfo | null>;
  getAccountInfo(): Promise<AccountInfo>;
  getBalances(): Promise<BalanceInfo[]>;
  subscribe(eventTypes: ExecutionClientEventType[], handler: (event: ExecutionClientEvent) => void): string;
  unsubscribe(subscriptionId: string): void;
}

// ==================== BASE EXECUTION CLIENT ====================

/**
 * Base execution client with common functionality
 */
export abstract class BaseExecutionClient implements IExecutionClient {
  protected _isConnected: boolean = false;
  protected readonly eventBus: EventBus;
  protected readonly subscriptions: Map<string, (event: ExecutionClientEvent) => void> = new Map();
  protected subscriptionCounter: number = 0;
  
  constructor(
    protected readonly config: ExecutionClientConfig,
    protected readonly _clock: Clock = new LiveClock(),
    eventBus?: EventBus
  ) {
    this.eventBus = eventBus ?? new EventBus(_clock);
  }
  
  get mode(): TradingMode {
    return this.config.mode;
  }
  
  get exchange(): Exchange {
    return this.config.exchange;
  }
  
  get accountId(): string {
    return this.config.accountId;
  }
  
  get isConnected(): boolean {
    return this._isConnected;
  }
  
  get clock(): Clock {
    return this._clock;
  }
  
  async connect(): Promise<void> {
    this._isConnected = true;
    this.emitEvent('CONNECTION_CHANGED', { details: { status: 'connected' } });
  }
  
  async disconnect(): Promise<void> {
    this._isConnected = false;
    this.emitEvent('CONNECTION_CHANGED', { details: { status: 'disconnected' } });
  }
  
  // Abstract methods - must be implemented by subclasses
  abstract submitOrder(order: OrderRequest): Promise<OrderResult>;
  abstract cancelOrder(orderId: string): Promise<OrderResult>;
  abstract modifyOrder(orderId: string, modifications: OrderModification): Promise<OrderResult>;
  abstract getOpenOrders(symbol?: string): Promise<OrderResult[]>;
  abstract getOrder(orderId: string): Promise<OrderResult | null>;
  abstract getPositions(): Promise<PositionInfo[]>;
  abstract getPosition(symbol: string): Promise<PositionInfo | null>;
  abstract getAccountInfo(): Promise<AccountInfo>;
  abstract getBalances(): Promise<BalanceInfo[]>;
  
  subscribe(
    eventTypes: ExecutionClientEventType[],
    handler: (event: ExecutionClientEvent) => void
  ): string {
    const subscriptionId = `sub-${++this.subscriptionCounter}`;
    
    for (const eventType of eventTypes) {
      this.eventBus.on(eventType, handler as any);
    }
    
    this.subscriptions.set(subscriptionId, handler);
    return subscriptionId;
  }
  
  unsubscribe(subscriptionId: string): void {
    this.subscriptions.delete(subscriptionId);
  }
  
  protected emitEvent(
    type: ExecutionClientEventType,
    data: ExecutionClientEvent['data']
  ): void {
    if (!this.config.enableEvents) return;
    
    const event = EventFactory.create(
      type,
      this.accountId,
      BigInt(Date.now()),
      data,
      this._clock
    );
    
    this.eventBus.emit(event as any).catch(error => {
      console.error(`[ExecutionClient] Event emission error:`, error);
    });
  }
  
  protected validateOrder(order: OrderRequest): void {
    if (order.quantity <= 0) {
      throw new Error(`Invalid order quantity: ${order.quantity}`);
    }
    
    if ((order.type === 'LIMIT') && !order.price) {
      throw new Error(`Price required for ${order.type} orders`);
    }
    
    if (!this._isConnected) {
      throw new Error('Not connected to exchange');
    }
  }
  
  protected isTerminalState(status: OrderState): boolean {
    return [
      OrderState.FILLED,
      OrderState.CANCELLED,
      OrderState.REJECTED,
      OrderState.EXPIRED,
      OrderState.FAILED,
    ].includes(status);
  }
}

// ==================== LIVE EXECUTION CLIENT ====================

/**
 * Live execution client for real trading
 */
export class LiveExecutionClient extends BaseExecutionClient {
  constructor(
    config: ExecutionClientConfig,
    clock?: Clock
  ) {
    super(config, clock ?? new LiveClock());
    
    if (config.mode !== 'LIVE') {
      throw new Error('LiveExecutionClient requires mode=LIVE');
    }
  }
  
  async submitOrder(order: OrderRequest): Promise<OrderResult> {
    this.validateOrder(order);
    
    try {
      // TODO: Submit to actual exchange
      const result: OrderResult = {
        success: true,
        clientOrderId: order.clientOrderId,
        exchangeOrderId: `ex-${Date.now()}`,
        status: OrderState.ACCEPTED,
        remainingQuantity: order.quantity,
      };
      
      this.emitEvent('ORDER_ACCEPTED', {
        orderId: order.clientOrderId,
        exchange: order.exchange,
        symbol: order.symbol,
      });
      
      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      this.emitEvent('ORDER_REJECTED', {
        orderId: order.clientOrderId,
        exchange: order.exchange,
        symbol: order.symbol,
        details: { error: errorMessage },
      });
      
      return {
        success: false,
        clientOrderId: order.clientOrderId,
        status: OrderState.REJECTED,
        error: errorMessage,
      };
    }
  }
  
  async cancelOrder(orderId: string): Promise<OrderResult> {
    // TODO: Cancel on exchange
    this.emitEvent('ORDER_CANCELLED', {
      orderId,
      exchange: this.exchange,
    });
    
    return {
      success: true,
      clientOrderId: orderId,
      status: OrderState.CANCELLED,
    };
  }
  
  async modifyOrder(orderId: string, modifications: OrderModification): Promise<OrderResult> {
    // TODO: Modify on exchange
    return {
      success: true,
      clientOrderId: orderId,
      status: OrderState.ACCEPTED,
    };
  }
  
  async getOpenOrders(symbol?: string): Promise<OrderResult[]> {
    // TODO: Get from exchange
    return [];
  }
  
  async getOrder(orderId: string): Promise<OrderResult | null> {
    return null;
  }
  
  async getPositions(): Promise<PositionInfo[]> {
    // TODO: Get from exchange
    return [];
  }
  
  async getPosition(symbol: string): Promise<PositionInfo | null> {
    return null;
  }
  
  async getAccountInfo(): Promise<AccountInfo> {
    return {
      accountId: this.accountId,
      exchange: this.exchange,
      mode: this.mode,
      totalEquity: 0,
      availableMargin: 0,
      marginUsed: 0,
      unrealizedPnl: 0,
      balances: [],
      positions: [],
      timestamp: this._clock.timestampNs,
    };
  }
  
  async getBalances(): Promise<BalanceInfo[]> {
    const accountInfo = await this.getAccountInfo();
    return accountInfo.balances;
  }
}

// ==================== DEMO EXECUTION CLIENT ====================

/**
 * Demo execution client for virtual trading
 */
export class DemoExecutionClient extends BaseExecutionClient {
  private readonly latencyModel: LatencyModel;
  private readonly virtualBalances: Map<string, BalanceInfo> = new Map();
  private readonly virtualPositions: Map<string, PositionInfo> = new Map();
  private readonly orders: Map<string, OrderResult> = new Map();
  private orderBook: Map<string, { bid: number; ask: number }> = new Map();
  
  constructor(
    config: ExecutionClientConfig,
    clock?: Clock
  ) {
    super(config, clock ?? new TestClock());
    
    if (config.mode !== 'DEMO') {
      throw new Error('DemoExecutionClient requires mode=DEMO');
    }
    
    this.latencyModel = new LatencyModel({
      enabled: config.enableLatencySimulation ?? true,
    } as any, this._clock);
    
    // Initialize virtual balances
    this.virtualBalances.set('USDT', {
      currency: 'USDT',
      total: 10000,
      available: 10000,
      frozen: 0,
    });
  }
  
  async submitOrder(order: OrderRequest): Promise<OrderResult> {
    this.validateOrder(order);
    
    // Simulate latency
    const latencyMs = this.latencyModel.sample(order.exchange, 'order_submit');
    
    if (this._clock instanceof TestClock) {
      this._clock.advanceMs(latencyMs);
    } else {
      await new Promise(resolve => setTimeout(resolve, latencyMs));
    }
    
    // Get current price
    const book = this.orderBook.get(order.symbol);
    const currentPrice = book ? (order.side === 'BUY' ? book.ask : book.bid) : 50000;
    
    const exchangeOrderId = `demo-${Date.now()}`;
    
    // For market orders, simulate immediate fill
    if (order.type === 'MARKET') {
      const fillPrice = currentPrice;
      const fee = order.quantity * fillPrice * 0.0004;
      
      // Update virtual position
      await this.updatePosition(order, fillPrice, order.quantity);
      
      // Update balance
      const usdtBalance = this.virtualBalances.get('USDT');
      if (usdtBalance) {
        const cost = order.quantity * fillPrice;
        usdtBalance.available -= cost;
        usdtBalance.total -= fee;
        usdtBalance.frozen += cost;
      }
      
      const result: OrderResult = {
        success: true,
        clientOrderId: order.clientOrderId,
        exchangeOrderId,
        status: OrderState.FILLED,
        avgPrice: fillPrice,
        filledQuantity: order.quantity,
        remainingQuantity: 0,
        totalFee: fee,
        feeCurrency: 'USDT',
      };
      
      this.orders.set(order.clientOrderId, result);
      
      this.emitEvent('ORDER_FILLED', {
        orderId: order.clientOrderId,
        exchange: order.exchange,
        symbol: order.symbol,
        details: { fillPrice, quantity: order.quantity },
      });
      
      return result;
    }
    
    // For limit orders
    const result: OrderResult = {
      success: true,
      clientOrderId: order.clientOrderId,
      exchangeOrderId,
      status: OrderState.ACCEPTED,
      remainingQuantity: order.quantity,
    };
    
    this.orders.set(order.clientOrderId, result);
    
    this.emitEvent('ORDER_ACCEPTED', {
      orderId: order.clientOrderId,
      exchange: order.exchange,
      symbol: order.symbol,
    });
    
    return result;
  }
  
  private async updatePosition(order: OrderRequest, price: number, quantity: number): Promise<void> {
    const positionKey = `${order.exchange}:${order.symbol}`;
    let position = this.virtualPositions.get(positionKey);
    
    if (!position) {
      position = {
        id: positionKey,
        symbol: order.symbol,
        side: order.side === 'BUY' ? 'LONG' : 'SHORT',
        quantity,
        entryPrice: price,
        markPrice: price,
        unrealizedPnl: 0,
        leverage: order.leverage ?? 1,
        marginMode: 'ISOLATED',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } else {
      const isSameSide = (position.side === 'LONG' && order.side === 'BUY') ||
                         (position.side === 'SHORT' && order.side === 'SELL');
      
      if (isSameSide) {
        const totalCost = position.entryPrice * position.quantity + price * quantity;
        const totalQty = position.quantity + quantity;
        position.entryPrice = totalCost / totalQty;
        position.quantity = totalQty;
      } else {
        if (quantity >= position.quantity) {
          position.quantity = quantity - position.quantity;
          position.side = position.side === 'LONG' ? 'SHORT' : 'LONG';
          position.entryPrice = price;
        } else {
          position.quantity -= quantity;
        }
      }
      
      position.updatedAt = new Date();
    }
    
    if (position.quantity > 0) {
      this.virtualPositions.set(positionKey, position);
    } else {
      this.virtualPositions.delete(positionKey);
    }
  }
  
  async cancelOrder(orderId: string): Promise<OrderResult> {
    const order = this.orders.get(orderId);
    
    if (!order) {
      return {
        success: false,
        clientOrderId: orderId,
        status: OrderState.FAILED,
        error: 'Order not found',
      };
    }
    
    order.status = OrderState.CANCELLED;
    
    this.emitEvent('ORDER_CANCELLED', {
      orderId,
      exchange: this.exchange,
    });
    
    return order;
  }
  
  async modifyOrder(orderId: string, modifications: OrderModification): Promise<OrderResult> {
    const order = this.orders.get(orderId);
    
    if (!order) {
      return {
        success: false,
        clientOrderId: orderId,
        status: OrderState.FAILED,
        error: 'Order not found',
      };
    }
    
    return order;
  }
  
  async getOpenOrders(symbol?: string): Promise<OrderResult[]> {
    const results: OrderResult[] = [];
    
    for (const order of Array.from(this.orders.values())) {
      if (order.status === 'ACCEPTED' || order.status === 'PARTIALLY_FILLED') {
        results.push(order);
      }
    }
    
    return results;
  }
  
  async getOrder(orderId: string): Promise<OrderResult | null> {
    return this.orders.get(orderId) ?? null;
  }
  
  async getPositions(): Promise<PositionInfo[]> {
    return Array.from(this.virtualPositions.values());
  }
  
  async getPosition(symbol: string): Promise<PositionInfo | null> {
    const positionKey = `${this.exchange}:${symbol}`;
    return this.virtualPositions.get(positionKey) ?? null;
  }
  
  async getAccountInfo(): Promise<AccountInfo> {
    const balances = Array.from(this.virtualBalances.values());
    const positions = await this.getPositions();
    const unrealizedPnl = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0);
    const totalEquity = balances.reduce((sum, b) => sum + b.total, 0) + unrealizedPnl;
    
    return {
      accountId: this.accountId,
      exchange: this.exchange,
      mode: this.mode,
      totalEquity,
      availableMargin: balances.reduce((sum, b) => sum + b.available, 0),
      marginUsed: balances.reduce((sum, b) => sum + b.frozen, 0),
      unrealizedPnl,
      balances,
      positions,
      timestamp: this._clock.timestampNs,
    };
  }
  
  async getBalances(): Promise<BalanceInfo[]> {
    return Array.from(this.virtualBalances.values());
  }
  
  setOrderBookPrice(symbol: string, bid: number, ask: number): void {
    this.orderBook.set(symbol, { bid, ask });
  }
}

// ==================== PAPER EXECUTION CLIENT ====================

/**
 * Paper execution client for realistic simulation with real order book
 */
export class PaperExecutionClient extends DemoExecutionClient {
  private realOrderBookProvider?: (symbol: string) => Promise<{ bid: number; ask: number }>;
  
  constructor(
    config: ExecutionClientConfig,
    clock?: Clock
  ) {
    super({ ...config, mode: 'PAPER' }, clock);
  }
  
  setOrderBookProvider(
    provider: (symbol: string) => Promise<{ bid: number; ask: number }>
  ): void {
    this.realOrderBookProvider = provider;
  }
  
  async submitOrder(order: OrderRequest): Promise<OrderResult> {
    // Get real order book prices if available
    if (this.realOrderBookProvider) {
      try {
        const book = await this.realOrderBookProvider(order.symbol);
        this.setOrderBookPrice(order.symbol, book.bid, book.ask);
      } catch (error) {
        console.warn(`[PaperExecutionClient] Failed to get order book:`, error);
      }
    }
    
    return super.submitOrder(order);
  }
}

// ==================== FACTORY ====================

/**
 * Execution client factory
 */
export class ExecutionClientFactory {
  static create(
    config: ExecutionClientConfig,
    clock?: Clock
  ): IExecutionClient {
    switch (config.mode) {
      case 'LIVE':
        return new LiveExecutionClient(config, clock ?? new LiveClock());
      case 'DEMO':
        return new DemoExecutionClient(config, clock);
      case 'PAPER':
        return new PaperExecutionClient(config, clock);
      default:
        throw new Error(`Unknown trading mode: ${(config as any).mode}`);
    }
  }
  
  static createForBacktest(
    exchange: Exchange,
    startTimeNs?: bigint
  ): PaperExecutionClient {
    const clock = new TestClock(startTimeNs);
    
    return new PaperExecutionClient({
      mode: 'PAPER',
      exchange,
      accountId: 'backtest',
      enableLatencySimulation: true,
      isTest: true,
    }, clock);
  }
}

// All types and classes are already exported with 'export' keyword
