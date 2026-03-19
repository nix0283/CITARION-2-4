/**
 * Inflight Order Tracker
 * 
 * Production-ready lock-free order tracking for live trading.
 * Tracks orders from submission to confirmation/failure.
 * 
 * TRADE-OFFS:
 * - Uses Map for O(1) lookup vs array for memory efficiency
 * - Periodic check vs event-driven (reliability over latency)
 * - In-memory vs persistent (speed over durability)
 * 
 * BOUNDARY CONDITIONS:
 * - Maximum inflight orders limit
 * - Stuck order detection timeout
 * - Duplicate order prevention
 */

import { Clock, LiveClock, TestClock } from './clock';
import { EventBus } from './event-sourcing';

// ==================== TYPES ====================

/**
 * Supported exchanges
 */
export type Exchange = 'binance' | 'bybit' | 'okx' | 'bitget' | 'bingx';

/**
 * Order side
 */
export type OrderSide = 'BUY' | 'SELL';

/**
 * Inflight order status
 */
export enum InflightStatus {
  /** Order submitted, awaiting confirmation */
  SUBMITTED = 'SUBMITTED',
  /** Order confirmed by exchange */
  CONFIRMED = 'CONFIRMED',
  /** Order partially confirmed */
  PARTIALLY_CONFIRMED = 'PARTIALLY_CONFIRMED',
  /** Order failed */
  FAILED = 'FAILED',
  /** Order stuck (timeout) */
  STUCK = 'STUCK',
  /** Order cancelled while inflight */
  CANCELLED = 'CANCELLED',
}

/**
 * Inflight order
 */
export interface InflightOrder {
  /** Unique inflight ID */
  id: string;
  /** Client order ID */
  clientOrderId: string;
  /** Exchange order ID (after confirmation) */
  exchangeOrderId?: string;
  /** Exchange */
  exchange: Exchange;
  /** Trading symbol */
  symbol: string;
  /** Order side */
  side: OrderSide;
  /** Order type */
  orderType: string;
  /** Order quantity */
  quantity: number;
  /** Order price (for limit orders) */
  price?: number;
  /** Current status */
  status: InflightStatus;
  /** Submission timestamp (nanoseconds) */
  submittedAtNs: bigint;
  /** Expected response time (milliseconds) */
  expectedResponseMs: number;
  /** Number of status checks performed */
  checkCount: number;
  /** Last check timestamp (nanoseconds) */
  lastCheckedAtNs: bigint;
  /** Error message (if failed) */
  error?: string;
  /** Error code (if failed) */
  errorCode?: string;
  /** Additional metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Inflight tracker configuration
 */
export interface InflightTrackerConfig {
  /** Maximum inflight orders per exchange */
  maxInflightPerExchange: number;
  /** Check interval for stuck orders (milliseconds) */
  checkIntervalMs: number;
  /** Timeout for stuck order detection (milliseconds) */
  stuckTimeoutMs: number;
  /** Maximum check attempts before declaring stuck */
  maxCheckAttempts: number;
  /** Expected response times per exchange */
  expectedResponseTimes: Record<Exchange, number>;
}

/**
 * Default configuration
 */
const DEFAULT_CONFIG: InflightTrackerConfig = {
  maxInflightPerExchange: 100,
  checkIntervalMs: 5000,  // 5 seconds
  stuckTimeoutMs: 30000,  // 30 seconds
  maxCheckAttempts: 10,
  expectedResponseTimes: {
    binance: 200,
    bybit: 180,
    okx: 220,
    bitget: 250,
    bingx: 300,
  },
};

/**
 * Tracker event types
 */
export enum InflightEventType {
  ORDER_TRACKED = 'ORDER_TRACKED',
  ORDER_CONFIRMED = 'ORDER_CONFIRMED',
  ORDER_FAILED = 'ORDER_FAILED',
  ORDER_STUCK = 'ORDER_STUCK',
  ORDER_RECOVERED = 'ORDER_RECOVERED',
}

/**
 * Tracker event
 */
export interface InflightEvent {
  type: InflightEventType;
  timestampNs: bigint;
  order: InflightOrder;
}

// ==================== ERRORS ====================

/**
 * Error when inflight limit exceeded
 */
export class InflightLimitExceededError extends Error {
  public readonly code = 'INFLIGHT_LIMIT_EXCEEDED';
  public readonly exchange: Exchange;
  public readonly limit: number;

  constructor(exchange: Exchange, limit: number) {
    super(`Inflight order limit exceeded for ${exchange}: ${limit}`);
    this.name = 'InflightLimitExceededError';
    this.exchange = exchange;
    this.limit = limit;
  }
}

/**
 * Error when duplicate order detected
 */
export class DuplicateOrderError extends Error {
  public readonly code = 'DUPLICATE_ORDER';
  public readonly clientOrderId: string;

  constructor(clientOrderId: string) {
    super(`Duplicate order detected: ${clientOrderId}`);
    this.name = 'DuplicateOrderError';
    this.clientOrderId = clientOrderId;
  }
}

// ==================== INFLIGHT TRACKER ====================

/**
 * Inflight Order Tracker
 * 
 * Thread-safety: Single-threaded design. Use external synchronization for multi-threading.
 * 
 * Features:
 * - Order submission tracking
 * - Automatic stuck order detection
 * - Periodic status checking
 * - Event emission for state changes
 */
export class InflightOrderTracker {
  private readonly inflightOrders: Map<string, InflightOrder> = new Map();
  private readonly clientOrderIndex: Map<string, string> = new Map();
  private readonly exchangeOrderIdIndex: Map<string, string> = new Map();
  private readonly exchangeCounts: Map<Exchange, number> = new Map();
  
  private readonly config: InflightTrackerConfig;
  private readonly clock: Clock;
  private readonly eventBus: EventBus;
  
  private checkTimer?: ReturnType<typeof setInterval>;
  private isRunning: boolean = false;
  private idCounter: number = 0;

  constructor(
    config?: Partial<InflightTrackerConfig>,
    clock: Clock = new LiveClock(),
    eventBus?: EventBus
  ) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.clock = clock;
    this.eventBus = eventBus ?? new EventBus();
    
    // Initialize exchange counts
    for (const exchange of ['binance', 'bybit', 'okx', 'bitget', 'bingx'] as Exchange[]) {
      this.exchangeCounts.set(exchange, 0);
    }
  }

  // ==================== PROPERTIES ====================

  /**
   * Total inflight orders count
   */
  get totalCount(): number {
    return this.inflightOrders.size;
  }

  /**
   * Get inflight orders by exchange
   */
  getCountByExchange(exchange: Exchange): number {
    return this.exchangeCounts.get(exchange) ?? 0;
  }

  /**
   * Get all inflight orders
   */
  get orders(): InflightOrder[] {
    return Array.from(this.inflightOrders.values());
  }

  /**
   * Get stuck orders
   */
  get stuckOrders(): InflightOrder[] {
    return this.orders.filter(o => o.status === InflightStatus.STUCK);
  }

  // ==================== LIFECYCLE ====================

  /**
   * Start periodic checking
   */
  start(): void {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.checkTimer = setInterval(() => {
      this.checkInflightOrders();
    }, this.config.checkIntervalMs);
    
    console.log('[InflightTracker] Started periodic checking');
  }

  /**
   * Stop periodic checking
   */
  stop(): void {
    if (!this.isRunning) return;
    
    if (this.checkTimer) {
      clearInterval(this.checkTimer);
      this.checkTimer = undefined;
    }
    
    this.isRunning = false;
    console.log('[InflightTracker] Stopped');
  }

  /**
   * Clear all tracked orders
   */
  clear(): void {
    this.inflightOrders.clear();
    this.clientOrderIndex.clear();
    this.exchangeOrderIdIndex.clear();
    
    for (const exchange of this.exchangeCounts.keys()) {
      this.exchangeCounts.set(exchange, 0);
    }
  }

  // ==================== ORDER TRACKING ====================

  /**
   * Track a new order
   * 
   * @param clientOrderId - Client order ID
   * @param exchange - Target exchange
   * @param symbol - Trading symbol
   * @param side - Order side
   * @param orderType - Order type
   * @param quantity - Order quantity
   * @param price - Order price (optional)
   * @param metadata - Additional metadata
   * @returns Inflight order ID
   */
  track(
    clientOrderId: string,
    exchange: Exchange,
    symbol: string,
    side: OrderSide,
    orderType: string,
    quantity: number,
    price?: number,
    metadata?: Record<string, unknown>
  ): string {
    // Boundary check: duplicate client order ID
    if (this.clientOrderIndex.has(clientOrderId)) {
      throw new DuplicateOrderError(clientOrderId);
    }

    // Boundary check: per-exchange limit
    const exchangeCount = this.exchangeCounts.get(exchange) ?? 0;
    if (exchangeCount >= this.config.maxInflightPerExchange) {
      throw new InflightLimitExceededError(exchange, this.config.maxInflightPerExchange);
    }

    // Create inflight order
    const id = `inflight-${++this.idCounter}`;
    const expectedResponseMs = this.config.expectedResponseTimes[exchange];
    
    const order: InflightOrder = {
      id,
      clientOrderId,
      exchange,
      symbol,
      side,
      orderType,
      quantity,
      price,
      status: InflightStatus.SUBMITTED,
      submittedAtNs: this.clock.timestampNs,
      expectedResponseMs,
      checkCount: 0,
      lastCheckedAtNs: this.clock.timestampNs,
      metadata,
    };

    // Add to tracking
    this.inflightOrders.set(id, order);
    this.clientOrderIndex.set(clientOrderId, id);
    this.exchangeCounts.set(exchange, exchangeCount + 1);

    // Emit event
    this.emitEvent(InflightEventType.ORDER_TRACKED, order);

    return id;
  }

  /**
   * Confirm order (exchange accepted)
   * 
   * @param inflightId - Inflight order ID
   * @param exchangeOrderId - Exchange order ID
   */
  confirm(inflightId: string, exchangeOrderId: string): void {
    const order = this.inflightOrders.get(inflightId);
    if (!order) {
      console.warn(`[InflightTracker] Order not found for confirmation: ${inflightId}`);
      return;
    }

    // Update status
    order.status = InflightStatus.CONFIRMED;
    order.exchangeOrderId = exchangeOrderId;
    order.lastCheckedAtNs = this.clock.timestampNs;

    // Add to exchange order ID index
    this.exchangeOrderIdIndex.set(exchangeOrderId, inflightId);

    // Update exchange count
    const count = this.exchangeCounts.get(order.exchange) ?? 0;
    this.exchangeCounts.set(order.exchange, Math.max(0, count - 1));

    // Emit event
    this.emitEvent(InflightEventType.ORDER_CONFIRMED, order);

    // Remove from tracking after confirmation
    this.removeOrder(inflightId);
  }

  /**
   * Mark order as failed
   * 
   * @param inflightId - Inflight order ID
   * @param error - Error message
   * @param errorCode - Error code
   */
  fail(inflightId: string, error: string, errorCode?: string): void {
    const order = this.inflightOrders.get(inflightId);
    if (!order) {
      console.warn(`[InflightTracker] Order not found for failure: ${inflightId}`);
      return;
    }

    // Update status
    order.status = InflightStatus.FAILED;
    order.error = error;
    order.errorCode = errorCode;
    order.lastCheckedAtNs = this.clock.timestampNs;

    // Update exchange count
    const count = this.exchangeCounts.get(order.exchange) ?? 0;
    this.exchangeCounts.set(order.exchange, Math.max(0, count - 1));

    // Emit event
    this.emitEvent(InflightEventType.ORDER_FAILED, order);

    // Remove from tracking
    this.removeOrder(inflightId);
  }

  /**
   * Find by client order ID
   */
  findByClientOrderId(clientOrderId: string): InflightOrder | undefined {
    const id = this.clientOrderIndex.get(clientOrderId);
    return id ? this.inflightOrders.get(id) : undefined;
  }

  /**
   * Find by exchange order ID
   */
  findByExchangeOrderId(exchangeOrderId: string): InflightOrder | undefined {
    const id = this.exchangeOrderIdIndex.get(exchangeOrderId);
    return id ? this.inflightOrders.get(id) : undefined;
  }

  /**
   * Get orders by exchange
   */
  getOrdersByExchange(exchange: Exchange): InflightOrder[] {
    return this.orders.filter(o => o.exchange === exchange);
  }

  /**
   * Get orders by status
   */
  getOrdersByStatus(status: InflightStatus): InflightOrder[] {
    return this.orders.filter(o => o.status === status);
  }

  // ==================== PERIODIC CHECK ====================

  /**
   * Set custom check callback
   * This callback is called for each order that needs status check
   */
  setCheckCallback(
    callback: (order: InflightOrder) => Promise<InflightStatus>
  ): void {
    this.checkCallback = callback;
  }

  private checkCallback?: (order: InflightOrder) => Promise<InflightStatus>;

  /**
   * Check all inflight orders
   */
  private async checkInflightOrders(): Promise<void> {
    const nowNs = this.clock.timestampNs;
    const ordersToCheck = this.orders.filter(o => 
      o.status === InflightStatus.SUBMITTED ||
      o.status === InflightStatus.PARTIALLY_CONFIRMED
    );

    for (const order of ordersToCheck) {
      const elapsedMs = Number(nowNs - order.submittedAtNs) / 1_000_000;
      
      // Check if order is overdue
      if (elapsedMs > order.expectedResponseMs * 2) {
        order.checkCount++;
        order.lastCheckedAtNs = nowNs;

        // Check if stuck
        if (order.checkCount >= this.config.maxCheckAttempts) {
          order.status = InflightStatus.STUCK;
          this.emitEvent(InflightEventType.ORDER_STUCK, order);
          console.warn(`[InflightTracker] Order stuck: ${order.clientOrderId}`);
          continue;
        }

        // Perform external check if callback provided
        if (this.checkCallback) {
          try {
            const status = await this.checkCallback(order);
            
            if (status === InflightStatus.CONFIRMED) {
              // Order recovered
              order.status = InflightStatus.CONFIRMED;
              this.emitEvent(InflightEventType.ORDER_RECOVERED, order);
              this.removeOrder(order.id);
            } else if (status === InflightStatus.FAILED) {
              this.fail(order.id, 'Status check failed', 'CHECK_FAILED');
            }
          } catch (error) {
            console.error(`[InflightTracker] Check callback error:`, error);
          }
        }
      }
    }
  }

  // ==================== HELPERS ====================

  /**
   * Remove order from tracking
   */
  private removeOrder(inflightId: string): void {
    const order = this.inflightOrders.get(inflightId);
    if (!order) return;

    this.inflightOrders.delete(inflightId);
    this.clientOrderIndex.delete(order.clientOrderId);
    
    if (order.exchangeOrderId) {
      this.exchangeOrderIdIndex.delete(order.exchangeOrderId);
    }
  }

  /**
   * Emit event to event bus
   */
  private emitEvent(type: InflightEventType, order: InflightOrder): void {
    const event: InflightEvent = {
      type,
      timestampNs: this.clock.timestampNs,
      order,
    };
    
    this.eventBus.emit(event as any);
  }

  // ==================== SERIALIZATION ====================

  /**
   * Create snapshot for persistence
   */
  createSnapshot(): InflightSnapshot {
    return {
      orders: this.orders.map(o => ({
        ...o,
        submittedAtNs: o.submittedAtNs.toString(),
        lastCheckedAtNs: o.lastCheckedAtNs.toString(),
      })),
      exchangeCounts: Object.fromEntries(this.exchangeCounts),
      idCounter: this.idCounter,
      timestampNs: this.clock.timestampNs.toString(),
    };
  }

  /**
   * Restore from snapshot
   */
  static fromSnapshot(
    snapshot: InflightSnapshot,
    config?: Partial<InflightTrackerConfig>,
    clock?: Clock,
    eventBus?: EventBus
  ): InflightOrderTracker {
    const tracker = new InflightOrderTracker(config, clock, eventBus);
    
    tracker.idCounter = snapshot.idCounter;
    
    for (const [exchange, count] of Object.entries(snapshot.exchangeCounts)) {
      tracker.exchangeCounts.set(exchange as Exchange, count);
    }
    
    for (const o of snapshot.orders) {
      const order: InflightOrder = {
        ...o,
        submittedAtNs: BigInt(o.submittedAtNs),
        lastCheckedAtNs: BigInt(o.lastCheckedAtNs),
      };
      
      tracker.inflightOrders.set(order.id, order);
      tracker.clientOrderIndex.set(order.clientOrderId, order.id);
      
      if (order.exchangeOrderId) {
        tracker.exchangeOrderIdIndex.set(order.exchangeOrderId, order.id);
      }
    }
    
    return tracker;
  }
}

// ==================== SNAPSHOT TYPE ====================

/**
 * Snapshot for persistence
 */
export interface InflightSnapshot {
  orders: Array<Omit<InflightOrder, 'submittedAtNs' | 'lastCheckedAtNs'> & {
    submittedAtNs: string;
    lastCheckedAtNs: string;
  }>;
  exchangeCounts: Record<string, number>;
  idCounter: number;
  timestampNs: string;
}
