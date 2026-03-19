/**
 * Order State Machine
 * 
 * Production-ready finite state machine for order lifecycle management.
 * Follows NautilusTrader's design patterns with explicit state transitions.
 * 
 * TRADE-OFFS:
 * - State stored in memory for speed vs persistence
 * - Event-based transitions vs direct state changes (auditability)
 * - Strict validation vs flexibility (correctness)
 * 
 * BOUNDARY CONDITIONS:
 * - No backward transitions (except compensation/rollback)
 * - Terminal states are immutable
 * - Each transition validated against state graph
 */

import { Clock, LiveClock } from './clock';
import { BaseEvent, EventFactory } from './event-sourcing';

// ==================== TYPES ====================

/**
 * Order state enumeration
 * 
 * State transition graph:
 * 
 * INITIALIZED → SUBMITTED → ACCEPTED → TRIGGERED → FILLED → CLOSED
 *                  ↓           ↓           ↓
 *               REJECTED   PENDING_UPDATE   PENDING_CANCEL
 *                               ↓              ↓
 *                           PARTIALLY_FILLED ←┘
 *                                     ↓
 *                               CANCELLED/EXPIRED
 */
export enum OrderState {
  // Initial state
  INITIALIZED = 'INITIALIZED',
  
  // Submission states
  SUBMITTED = 'SUBMITTED',
  PENDING_SUBMIT = 'PENDING_SUBMIT',
  
  // Active states
  ACCEPTED = 'ACCEPTED',
  TRIGGERED = 'TRIGGERED',
  PENDING_UPDATE = 'PENDING_UPDATE',
  PENDING_CANCEL = 'PENDING_CANCEL',
  
  // Fill states
  PARTIALLY_FILLED = 'PARTIALLY_FILLED',
  
  // Terminal states
  FILLED = 'FILLED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED',
}

/**
 * Order event types
 */
export enum OrderEventType {
  // Submission events
  SUBMIT = 'SUBMIT',
  SUBMIT_ACCEPTED = 'SUBMIT_ACCEPTED',
  SUBMIT_REJECTED = 'SUBMIT_REJECTED',
  
  // Update events
  UPDATE_REQUEST = 'UPDATE_REQUEST',
  UPDATE_ACCEPTED = 'UPDATE_ACCEPTED',
  UPDATE_REJECTED = 'UPDATE_REJECTED',
  
  // Cancel events
  CANCEL_REQUEST = 'CANCEL_REQUEST',
  CANCEL_ACCEPTED = 'CANCEL_ACCEPTED',
  CANCEL_REJECTED = 'CANCEL_REJECTED',
  
  // Fill events
  FILL = 'FILL',
  PARTIAL_FILL = 'PARTIAL_FILL',
  
  // Trigger events
  TRIGGER = 'TRIGGER',
  
  // Terminal events
  EXPIRE = 'EXPIRE',
  FAIL = 'FAIL',
}

/**
 * Order side
 */
export type OrderSide = 'BUY' | 'SELL';

/**
 * Order type
 */
export type OrderType = 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT' | 'TRAILING_STOP';

/**
 * Order time in force
 */
export type TimeInForce = 'GTC' | 'IOC' | 'FOK' | 'GTX' | 'DAY';

/**
 * Liquidity side (maker vs taker)
 */
export type LiquiditySide = 'MAKER' | 'TAKER' | 'UNKNOWN';

/**
 * Order event
 */
export interface OrderEvent extends BaseEvent {
  type: OrderEventType;
  data: OrderEventData;
}

/**
 * Order event data
 */
export interface OrderEventData {
  orderId: string;
  exchangeId?: string;
  clientOrderId?: string;
  side?: OrderSide;
  orderType?: OrderType;
  quantity?: number;
  filledQuantity?: number;
  remainingQuantity?: number;
  price?: number;
  avgPrice?: number;
  triggerPrice?: number;
  timeInForce?: TimeInForce;
  reason?: string;
  errorCode?: string;
  liquiditySide?: LiquiditySide;
  fee?: number;
  feeCurrency?: string;
  timestamp?: number;
}

// ==================== STATE TRANSITIONS ====================

/**
 * Valid state transitions map
 * 
 * Key: current state
 * Value: set of allowed next states
 */
const VALID_TRANSITIONS: Map<OrderState, Set<OrderState>> = new Map([
  // INITIALIZED can go to SUBMITTED or FAILED
  [OrderState.INITIALIZED, new Set([
    OrderState.SUBMITTED,
    OrderState.PENDING_SUBMIT,
    OrderState.FAILED,
  ])],
  
  // PENDING_SUBMIT can go to SUBMITTED or FAILED
  [OrderState.PENDING_SUBMIT, new Set([
    OrderState.SUBMITTED,
    OrderState.FAILED,
  ])],
  
  // SUBMITTED can go to ACCEPTED, REJECTED, or FAILED
  [OrderState.SUBMITTED, new Set([
    OrderState.ACCEPTED,
    OrderState.REJECTED,
    OrderState.FAILED,
  ])],
  
  // ACCEPTED can go to multiple active states
  [OrderState.ACCEPTED, new Set([
    OrderState.TRIGGERED,
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.PENDING_UPDATE,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED,
    OrderState.EXPIRED,
  ])],
  
  // TRIGGERED can go to fill or cancel states
  [OrderState.TRIGGERED, new Set([
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED,
  ])],
  
  // PARTIALLY_FILLED can continue filling or be updated/cancelled
  [OrderState.PARTIALLY_FILLED, new Set([
    OrderState.PARTIALLY_FILLED, // Can receive more fills
    OrderState.FILLED,
    OrderState.PENDING_UPDATE,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED,
  ])],
  
  // PENDING_UPDATE can go back to active or be rejected
  [OrderState.PENDING_UPDATE, new Set([
    OrderState.ACCEPTED,
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.REJECTED, // Update rejected, order still active
  ])],
  
  // PENDING_CANCEL can complete or be rejected
  [OrderState.PENDING_CANCEL, new Set([
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.CANCELLED,
    OrderState.REJECTED, // Cancel rejected, order still active
  ])],
  
  // Terminal states - no transitions allowed
  [OrderState.FILLED, new Set()],
  [OrderState.CANCELLED, new Set()],
  [OrderState.REJECTED, new Set()],
  [OrderState.EXPIRED, new Set()],
  [OrderState.FAILED, new Set()],
]);

/**
 * Event to state transition map
 */
const EVENT_TO_STATE: ReadonlyMap<OrderEventType, OrderState> = new Map([
  [OrderEventType.SUBMIT, OrderState.SUBMITTED],
  [OrderEventType.SUBMIT_ACCEPTED, OrderState.ACCEPTED],
  [OrderEventType.SUBMIT_REJECTED, OrderState.REJECTED],
  [OrderEventType.UPDATE_REQUEST, OrderState.PENDING_UPDATE],
  [OrderEventType.UPDATE_ACCEPTED, OrderState.ACCEPTED],
  [OrderEventType.UPDATE_REJECTED, OrderState.PARTIALLY_FILLED],
  [OrderEventType.CANCEL_REQUEST, OrderState.PENDING_CANCEL],
  [OrderEventType.CANCEL_ACCEPTED, OrderState.CANCELLED],
  [OrderEventType.CANCEL_REJECTED, OrderState.PARTIALLY_FILLED],
  [OrderEventType.FILL, OrderState.FILLED],
  [OrderEventType.PARTIAL_FILL, OrderState.PARTIALLY_FILLED],
  [OrderEventType.TRIGGER, OrderState.TRIGGERED],
  [OrderEventType.EXPIRE, OrderState.EXPIRED],
  [OrderEventType.FAIL, OrderState.FAILED],
]);

// ==================== ERRORS ====================

/**
 * Error thrown for invalid state transition
 */
export class InvalidStateTransitionError extends Error {
  public readonly code = 'INVALID_STATE_TRANSITION';
  public readonly fromState: OrderState;
  public readonly toState: OrderState;
  public readonly eventType?: OrderEventType;

  constructor(
    fromState: OrderState,
    toState: OrderState,
    eventType?: OrderEventType
  ) {
    super(
      `Invalid state transition: ${fromState} → ${toState}` +
      (eventType ? ` (event: ${eventType})` : '')
    );
    this.name = 'InvalidStateTransitionError';
    this.fromState = fromState;
    this.toState = toState;
    this.eventType = eventType;
  }
}

/**
 * Error thrown when modifying terminal order
 */
export class TerminalStateError extends Error {
  public readonly code = 'TERMINAL_STATE_ERROR';
  public readonly state: OrderState;

  constructor(state: OrderState) {
    super(`Cannot modify order in terminal state: ${state}`);
    this.name = 'TerminalStateError';
    this.state = state;
  }
}

// ==================== ORDER STATE MACHINE ====================

/**
 * Order State Machine
 * 
 * Thread-safety: NOT thread-safe. External synchronization required.
 * 
 * Features:
 * - Strict state transition validation
 * - Event sourcing support
 * - Fill tracking
 * - Audit trail
 */
export class OrderStateMachine {
  private _state: OrderState = OrderState.INITIALIZED;
  private _events: OrderEvent[] = [];
  private _version: bigint = BigInt(0);
  
  // Order properties (updated via events)
  private _orderId: string;
  private _exchangeId?: string;
  private _clientOrderId?: string;
  private _symbol?: string;
  private _side?: OrderSide;
  private _orderType?: OrderType;
  private _quantity: number = 0;
  private _filledQuantity: number = 0;
  private _remainingQuantity: number = 0;
  private _price?: number;
  private _avgPrice?: number;
  private _triggerPrice?: number;
  private _timeInForce?: TimeInForce;
  
  // Timestamps
  private _createdAt: bigint = BigInt(0);
  private _updatedAt: bigint = BigInt(0);
  private _submittedAt?: bigint;
  private _filledAt?: bigint;
  private _cancelledAt?: bigint;
  private _expiredAt?: bigint;
  
  // Fees
  private _totalFee: number = 0;
  private _feeCurrency: string = '';
  
  private readonly clock: Clock;

  constructor(orderId: string, clock: Clock = new LiveClock()) {
    this._orderId = orderId;
    this.clock = clock;
    this._createdAt = clock.timestampNs;
  }

  // ==================== PROPERTIES ====================

  get state(): OrderState {
    return this._state;
  }

  get version(): bigint {
    return this._version;
  }

  get orderId(): string {
    return this._orderId;
  }

  get exchangeId(): string | undefined {
    return this._exchangeId;
  }

  get clientOrderId(): string | undefined {
    return this._clientOrderId;
  }

  get symbol(): string | undefined {
    return this._symbol;
  }

  get side(): OrderSide | undefined {
    return this._side;
  }

  get orderType(): OrderType | undefined {
    return this._orderType;
  }

  get quantity(): number {
    return this._quantity;
  }

  get filledQuantity(): number {
    return this._filledQuantity;
  }

  get remainingQuantity(): number {
    return this._remainingQuantity;
  }

  get price(): number | undefined {
    return this._price;
  }

  get avgPrice(): number | undefined {
    return this._avgPrice;
  }

  get triggerPrice(): number | undefined {
    return this._triggerPrice;
  }

  get timeInForce(): TimeInForce | undefined {
    return this._timeInForce;
  }

  get events(): OrderEvent[] {
    return [...this._events];
  }

  get isTerminal(): boolean {
    return this.getValidTransitions().size === 0;
  }

  get isActive(): boolean {
    return !this.isTerminal && this._state !== OrderState.INITIALIZED;
  }

  get isWorking(): boolean {
    return this._state === OrderState.ACCEPTED || 
           this._state === OrderState.TRIGGERED ||
           this._state === OrderState.PARTIALLY_FILLED;
  }

  get createdAt(): Date {
    return new Date(Number(this._createdAt / BigInt(1_000_000)));
  }

  get updatedAt(): Date {
    return new Date(Number(this._updatedAt / BigInt(1_000_000)));
  }

  // ==================== STATE TRANSITIONS ====================

  /**
   * Apply event to order
   * 
   * Validates transition and updates state atomically.
   * 
   * @throws InvalidStateTransitionError if transition is invalid
   * @throws TerminalStateError if order is terminal
   */
  apply(event: OrderEvent): void {
    // Check if order is terminal
    if (this.isTerminal) {
      throw new TerminalStateError(this._state);
    }

    // Determine new state
    const newState = EVENT_TO_STATE.get(event.type);
    if (!newState) {
      throw new InvalidStateTransitionError(
        this._state,
        this._state,
        event.type
      );
    }

    // Validate transition
    if (!this.isValidTransition(newState)) {
      throw new InvalidStateTransitionError(
        this._state,
        newState,
        event.type
      );
    }

    // Apply event data to order
    this.applyEventData(event);

    // Update state
    this._state = newState;
    this._version = event.version;
    this._updatedAt = event.timestampNs;

    // Store event for audit
    this._events.push(event);
  }

  /**
   * Submit order
   */
  submit(data: OrderEventData): void {
    const event = this.createEvent(OrderEventType.SUBMIT, data);
    this.apply(event);
  }

  /**
   * Accept submission
   */
  acceptSubmission(data: OrderEventData): void {
    const event = this.createEvent(OrderEventType.SUBMIT_ACCEPTED, data);
    this.apply(event);
    
    // Update timestamps
    this._submittedAt = event.timestampNs;
  }

  /**
   * Reject submission
   */
  rejectSubmission(reason: string, errorCode?: string): void {
    const event = this.createEvent(OrderEventType.SUBMIT_REJECTED, {
      reason,
      errorCode,
    });
    this.apply(event);
  }

  /**
   * Fill order (partial or full)
   */
  fill(
    filledQuantity: number,
    price: number,
    liquiditySide: LiquiditySide,
    fee: number = 0,
    feeCurrency: string = 'USDT'
  ): void {
    // Calculate new totals
    const newFilledQuantity = this._filledQuantity + filledQuantity;
    const newRemainingQuantity = this._quantity - newFilledQuantity;
    
    // Calculate average price
    const oldValue = this._avgPrice 
      ? this._avgPrice * this._filledQuantity 
      : 0;
    const newValue = price * filledQuantity;
    const newAvgPrice = (oldValue + newValue) / newFilledQuantity;

    // Determine event type
    const eventType = newRemainingQuantity > 0 
      ? OrderEventType.PARTIAL_FILL 
      : OrderEventType.FILL;

    const event = this.createEvent(eventType, {
      filledQuantity: newFilledQuantity,
      remainingQuantity: newRemainingQuantity,
      avgPrice: newAvgPrice,
      price,
      liquiditySide,
      fee,
      feeCurrency,
    });

    this.apply(event);

    // Update fill timestamp
    if (eventType === OrderEventType.FILL) {
      this._filledAt = event.timestampNs;
    }
  }

  /**
   * Trigger order (for stop orders)
   */
  trigger(triggerPrice: number): void {
    const event = this.createEvent(OrderEventType.TRIGGER, {
      triggerPrice,
    });
    this.apply(event);
  }

  /**
   * Request cancellation
   */
  requestCancel(reason?: string): void {
    const event = this.createEvent(OrderEventType.CANCEL_REQUEST, { reason });
    this.apply(event);
  }

  /**
   * Accept cancellation
   */
  acceptCancel(): void {
    const event = this.createEvent(OrderEventType.CANCEL_ACCEPTED, {});
    this.apply(event);
    this._cancelledAt = event.timestampNs;
  }

  /**
   * Reject cancellation
   */
  rejectCancel(reason: string): void {
    // Go back to partially filled state if we were partially filled
    const event = this.createEvent(OrderEventType.CANCEL_REJECTED, { reason });
    this.apply(event);
  }

  /**
   * Request update
   */
  requestUpdate(data: OrderEventData): void {
    const event = this.createEvent(OrderEventType.UPDATE_REQUEST, data);
    this.apply(event);
  }

  /**
   * Accept update
   */
  acceptUpdate(data: OrderEventData): void {
    const event = this.createEvent(OrderEventType.UPDATE_ACCEPTED, data);
    this.apply(event);
  }

  /**
   * Expire order
   */
  expire(): void {
    const event = this.createEvent(OrderEventType.EXPIRE, {});
    this.apply(event);
    this._expiredAt = event.timestampNs;
  }

  /**
   * Fail order
   */
  fail(reason: string, errorCode?: string): void {
    const event = this.createEvent(OrderEventType.FAIL, {
      reason,
      errorCode,
    });
    this.apply(event);
  }

  // ==================== UTILITIES ====================

  /**
   * Check if transition is valid
   */
  isValidTransition(toState: OrderState): boolean {
    const validTransitions = VALID_TRANSITIONS.get(this._state);
    return validTransitions?.has(toState) ?? false;
  }

  /**
   * Get valid transitions from current state
   */
  getValidTransitions(): Set<OrderState> {
    return VALID_TRANSITIONS.get(this._state) ?? new Set();
  }

  /**
   * Rebuild from events
   */
  static fromEvents(events: OrderEvent[], clock: Clock = new LiveClock()): OrderStateMachine {
    if (events.length === 0) {
      throw new Error('Cannot create order from empty events');
    }

    const firstEvent = events[0];
    const order = new OrderStateMachine(firstEvent.data.orderId, clock);

    for (const event of events) {
      order.apply(event);
    }

    return order;
  }

  /**
   * Create snapshot
   */
  createSnapshot(): OrderSnapshot {
    return {
      orderId: this._orderId,
      exchangeId: this._exchangeId,
      clientOrderId: this._clientOrderId,
      symbol: this._symbol,
      side: this._side,
      orderType: this._orderType,
      state: this._state,
      version: this._version,
      quantity: this._quantity,
      filledQuantity: this._filledQuantity,
      remainingQuantity: this._remainingQuantity,
      price: this._price,
      avgPrice: this._avgPrice,
      triggerPrice: this._triggerPrice,
      timeInForce: this._timeInForce,
      totalFee: this._totalFee,
      feeCurrency: this._feeCurrency,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      submittedAt: this._submittedAt,
      filledAt: this._filledAt,
      cancelledAt: this._cancelledAt,
      expiredAt: this._expiredAt,
      eventCount: this._events.length,
    };
  }

  /**
   * Restore from snapshot
   */
  static fromSnapshot(snapshot: OrderSnapshot, events: OrderEvent[], clock: Clock = new LiveClock()): OrderStateMachine {
    const order = new OrderStateMachine(snapshot.orderId, clock);
    
    // Restore properties
    order._exchangeId = snapshot.exchangeId;
    order._clientOrderId = snapshot.clientOrderId;
    order._symbol = snapshot.symbol;
    order._side = snapshot.side;
    order._orderType = snapshot.orderType;
    order._state = snapshot.state;
    order._version = snapshot.version;
    order._quantity = snapshot.quantity;
    order._filledQuantity = snapshot.filledQuantity;
    order._remainingQuantity = snapshot.remainingQuantity;
    order._price = snapshot.price;
    order._avgPrice = snapshot.avgPrice;
    order._triggerPrice = snapshot.triggerPrice;
    order._timeInForce = snapshot.timeInForce;
    order._totalFee = snapshot.totalFee;
    order._feeCurrency = snapshot.feeCurrency;
    order._createdAt = snapshot.createdAt;
    order._updatedAt = snapshot.updatedAt;
    order._submittedAt = snapshot.submittedAt;
    order._filledAt = snapshot.filledAt;
    order._cancelledAt = snapshot.cancelledAt;
    order._expiredAt = snapshot.expiredAt;

    // Apply events after snapshot
    for (const event of events) {
      order.apply(event);
    }

    return order;
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Create event with auto-generated ID and version
   */
  private createEvent(type: OrderEventType, data: OrderEventData): OrderEvent {
    return EventFactory.create(
      type,
      this._orderId,
      this._version + BigInt(1),
      data,
      this.clock
    );
  }

  /**
   * Apply event data to order properties
   */
  private applyEventData(event: OrderEvent): void {
    const data = event.data;

    // Update properties if provided
    if (data.exchangeId !== undefined) this._exchangeId = data.exchangeId;
    if (data.clientOrderId !== undefined) this._clientOrderId = data.clientOrderId;
    if (data.side !== undefined) this._side = data.side;
    if (data.orderType !== undefined) this._orderType = data.orderType;
    if (data.quantity !== undefined) {
      this._quantity = data.quantity;
      this._remainingQuantity = data.quantity - this._filledQuantity;
    }
    if (data.filledQuantity !== undefined) {
      this._filledQuantity = data.filledQuantity;
      this._remainingQuantity = this._quantity - data.filledQuantity;
    }
    if (data.remainingQuantity !== undefined) {
      this._remainingQuantity = data.remainingQuantity;
    }
    if (data.price !== undefined) this._price = data.price;
    if (data.avgPrice !== undefined) this._avgPrice = data.avgPrice;
    if (data.triggerPrice !== undefined) this._triggerPrice = data.triggerPrice;
    if (data.timeInForce !== undefined) this._timeInForce = data.timeInForce;
    
    // Accumulate fees
    if (data.fee !== undefined) {
      this._totalFee += data.fee;
      if (data.feeCurrency) {
        this._feeCurrency = data.feeCurrency;
      }
    }
  }
}

// ==================== SNAPSHOT TYPE ====================

/**
 * Order snapshot for persistence
 */
export interface OrderSnapshot {
  orderId: string;
  exchangeId?: string;
  clientOrderId?: string;
  symbol?: string;
  side?: OrderSide;
  orderType?: OrderType;
  state: OrderState;
  version: bigint;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  price?: number;
  avgPrice?: number;
  triggerPrice?: number;
  timeInForce?: TimeInForce;
  totalFee: number;
  feeCurrency: string;
  createdAt: bigint;
  updatedAt: bigint;
  submittedAt?: bigint;
  filledAt?: bigint;
  cancelledAt?: bigint;
  expiredAt?: bigint;
  eventCount: number;
}
