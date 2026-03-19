/**
 * Event-Sourced Position
 * 
 * Production-ready position management with full event history.
 * Supports position flips, partial closes, and complete audit trail.
 * 
 * TRADE-OFFS:
 * - Full event history vs snapshots (auditability vs performance)
 * - In-memory events vs DB-only (speed vs durability)
 * - Synchronous apply vs async (consistency vs throughput)
 * 
 * BOUNDARY CONDITIONS:
 * - Position flips (LONG → SHORT or vice versa)
 * - Zero quantity handling
 * - PnL calculation precision
 */

import { Clock, LiveClock, TestClock, msToNs, nsToMs } from './clock';
import { 
  BaseEvent, 
  EventFactory, 
  AggregateRoot, 
  Snapshot 
} from './event-sourcing';

// ==================== TYPES ====================

/**
 * Position side
 */
export type PositionSide = 'LONG' | 'SHORT';

/**
 * Position event types
 */
export enum PositionEventType {
  OPENED = 'POSITION_OPENED',
  INCREASED = 'POSITION_INCREASED',
  DECREASED = 'POSITION_DECREASED',
  FLIPPED = 'POSITION_FLIPPED',
  CLOSED = 'POSITION_CLOSED',
  STOP_LOSS_HIT = 'POSITION_SL_HIT',
  TAKE_PROFIT_HIT = 'POSITION_TP_HIT',
  LIQUIDATED = 'POSITION_LIQUIDATED',
  FUNDING_SETTLED = 'POSITION_FUNDING_SETTLED',
  MARGIN_UPDATED = 'POSITION_MARGIN_UPDATED',
}

/**
 * Position state
 */
export interface PositionState {
  id: string;
  symbol: string;
  accountId: string;
  side: PositionSide;
  status: 'OPENING' | 'ACTIVE' | 'CLOSING' | 'CLOSED' | 'LIQUIDATED';
  quantity: number;
  filledQuantity: number;
  avgEntryPrice: number;
  currentPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  realizedPnl: number;
  totalFunding: number;
  totalFees: number;
  leverage: number;
  marginMode: 'ISOLATED' | 'CROSS';
  margin: number;
  liquidationPrice: number | null;
  stopLoss: number | null;
  takeProfit: number | null;
  trailingStop: {
    enabled: boolean;
    activationPrice: number | null;
    callbackRate: number;
    currentStopPrice: number | null;
  };
  highestPrice: number;
  lowestPrice: number;
  openedAt: bigint;
  updatedAt: bigint;
  closedAt: bigint | null;
  closeReason: string | null;
}

/**
 * Position event data
 */
export interface PositionEventData {
  positionId: string;
  symbol: string;
  side?: PositionSide;
  quantity?: number;
  price?: number;
  pnl?: number;
  funding?: number;
  fee?: number;
  leverage?: number;
  margin?: number;
  marginMode?: 'ISOLATED' | 'CROSS';
  stopLoss?: number;
  takeProfit?: number;
  trailingStop?: PositionState['trailingStop'];
  reason?: string;
  exchangeOrderId?: string;
  fillId?: string;
}

/**
 * Position event
 */
export interface PositionEvent extends BaseEvent {
  type: PositionEventType;
  data: PositionEventData;
}

/**
 * Position snapshot
 */
export interface PositionSnapshot extends Snapshot<PositionState> {}

// ==================== ERRORS ====================

/**
 * Invalid position operation error
 */
export class InvalidPositionOperationError extends Error {
  public readonly code = 'INVALID_POSITION_OPERATION';
  public readonly positionId: string;
  public readonly operation: string;

  constructor(positionId: string, operation: string, reason: string) {
    super(`Invalid position operation: ${operation} - ${reason}`);
    this.name = 'InvalidPositionOperationError';
    this.positionId = positionId;
    this.operation = operation;
  }
}

/**
 * Position not found error
 */
export class PositionNotFoundError extends Error {
  public readonly code = 'POSITION_NOT_FOUND';
  public readonly positionId: string;

  constructor(positionId: string) {
    super(`Position not found: ${positionId}`);
    this.name = 'PositionNotFoundError';
    this.positionId = positionId;
  }
}

// ==================== EVENT-SOURCED POSITION ====================

/**
 * Event-Sourced Position
 * 
 * Full event history with state rebuild capability.
 * Handles position flips, partial fills, and trailing stops.
 */
export class EventSourcedPosition extends AggregateRoot<PositionState> {
  private events: PositionEvent[] = [];
  
  // Derived state (rebuilt from events)
  private _state: PositionState;
  
  constructor(
    id: string,
    symbol: string,
    accountId: string,
    private readonly clock: Clock = new LiveClock()
  ) {
    super(id, {} as PositionState);
    
    this._state = this.createInitialState(id, symbol, accountId);
  }

  // ==================== PROPERTIES ====================

  get state(): Readonly<PositionState> {
    return { ...this._state };
  }

  get id(): string {
    return this._state.id;
  }

  get symbol(): string {
    return this._state.symbol;
  }

  get side(): PositionSide {
    return this._state.side;
  }

  get quantity(): number {
    return this._state.quantity;
  }

  get avgEntryPrice(): number {
    return this._state.avgEntryPrice;
  }

  get unrealizedPnl(): number {
    return this._state.unrealizedPnl;
  }

  get realizedPnl(): number {
    return this._state.realizedPnl;
  }

  get isOpen(): boolean {
    return this._state.status === 'ACTIVE' || this._state.status === 'OPENING';
  }

  get isClosed(): boolean {
    return this._state.status === 'CLOSED' || this._state.status === 'LIQUIDATED';
  }

  get eventCount(): number {
    return this.events.length;
  }

  // ==================== STATE CHANGES ====================

  /**
   * Open position
   */
  open(
    side: PositionSide,
    quantity: number,
    price: number,
    leverage: number = 1,
    marginMode: 'ISOLATED' | 'CROSS' = 'ISOLATED',
    margin: number = 0
  ): PositionEvent {
    if (this._state.quantity !== 0) {
      throw new InvalidPositionOperationError(
        this.id,
        'OPEN',
        'Position already open'
      );
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.OPENED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        side,
        quantity,
        price,
        leverage,
        marginMode,
        margin: margin || (quantity * price) / leverage,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Increase position (same direction fill)
   */
  increase(
    quantity: number,
    price: number,
    fee: number = 0
  ): PositionEvent {
    if (!this.isOpen) {
      throw new InvalidPositionOperationError(
        this.id,
        'INCREASE',
        'Position not open'
      );
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.INCREASED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        quantity,
        price,
        fee,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Decrease position (opposite direction partial fill)
   */
  decrease(
    quantity: number,
    price: number,
    pnl: number,
    fee: number = 0
  ): PositionEvent {
    if (!this.isOpen) {
      throw new InvalidPositionOperationError(
        this.id,
        'DECREASE',
        'Position not open'
      );
    }

    if (quantity >= this._state.quantity) {
      // Will close or flip
      return this.close(price, pnl, fee, 'TRADE');
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.DECREASED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        quantity,
        price,
        pnl,
        fee,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Flip position (change direction)
   */
  flip(
    newSide: PositionSide,
    newQuantity: number,
    price: number,
    pnl: number,
    fee: number = 0
  ): PositionEvent {
    if (!this.isOpen) {
      throw new InvalidPositionOperationError(
        this.id,
        'FLIP',
        'Position not open'
      );
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.FLIPPED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        side: newSide,
        quantity: newQuantity,
        price,
        pnl,
        fee,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Close position
   */
  close(
    price: number,
    pnl: number,
    fee: number = 0,
    reason: string = 'TRADE'
  ): PositionEvent {
    if (!this.isOpen) {
      throw new InvalidPositionOperationError(
        this.id,
        'CLOSE',
        'Position not open'
      );
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.CLOSED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        price,
        pnl,
        fee,
        reason,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Settle funding
   */
  settleFunding(funding: number): PositionEvent {
    if (!this.isOpen) {
      throw new InvalidPositionOperationError(
        this.id,
        'FUNDING',
        'Position not open'
      );
    }

    const event = EventFactory.create<PositionEventType, PositionEventData>(
      PositionEventType.FUNDING_SETTLED,
      this.id,
      BigInt(this.events.length + 1),
      {
        positionId: this.id,
        symbol: this._state.symbol,
        funding,
      },
      this.clock
    );

    this.applyEvent(event);
    return event;
  }

  /**
   * Update mark price and calculate unrealized PnL
   */
  updateMarkPrice(markPrice: number): void {
    this._state.markPrice = markPrice;
    this._state.currentPrice = markPrice;
    
    // Calculate unrealized PnL
    if (this._state.quantity > 0) {
      const multiplier = this._state.side === 'LONG' ? 1 : -1;
      this._state.unrealizedPnl = 
        (markPrice - this._state.avgEntryPrice) * this._state.quantity * multiplier * this._state.leverage;
    } else {
      this._state.unrealizedPnl = 0;
    }
    
    // Update trailing stop
    this.updateTrailingStop(markPrice);
    
    // Track highest/lowest prices
    if (markPrice > this._state.highestPrice) {
      this._state.highestPrice = markPrice;
    }
    if (markPrice < this._state.lowestPrice) {
      this._state.lowestPrice = markPrice;
    }
    
    this._state.updatedAt = this.clock.timestampNs;
  }

  /**
   * Update trailing stop
   */
  private updateTrailingStop(currentPrice: number): void {
    if (!this._state.trailingStop.enabled || !this._state.trailingStop.activationPrice) {
      return;
    }

    // Check if activation price reached
    if (this._state.trailingStop.currentStopPrice === null) {
      const activationReached = this._state.side === 'LONG'
        ? currentPrice >= this._state.trailingStop.activationPrice
        : currentPrice <= this._state.trailingStop.activationPrice;
        
      if (!activationReached) {
        return;
      }
    }

    // Update trailing stop price
    const callbackRate = this._state.trailingStop.callbackRate / 100;
    let newStopPrice: number;

    if (this._state.side === 'LONG') {
      // For long: trail below highest price
      newStopPrice = this._state.highestPrice * (1 - callbackRate);
      
      if (this._state.trailingStop.currentStopPrice === null || 
          newStopPrice > this._state.trailingStop.currentStopPrice) {
        this._state.trailingStop.currentStopPrice = newStopPrice;
      }
    } else {
      // For short: trail above lowest price
      newStopPrice = this._state.lowestPrice * (1 + callbackRate);
      
      if (this._state.trailingStop.currentStopPrice === null || 
          newStopPrice < this._state.trailingStop.currentStopPrice) {
        this._state.trailingStop.currentStopPrice = newStopPrice;
      }
    }
  }

  /**
   * Check if stop loss should trigger
   */
  checkStopLoss(currentPrice: number): boolean {
    if (!this._state.stopLoss) return false;
    
    if (this._state.side === 'LONG') {
      return currentPrice <= this._state.stopLoss;
    } else {
      return currentPrice >= this._state.stopLoss;
    }
  }

  /**
   * Check if take profit should trigger
   */
  checkTakeProfit(currentPrice: number): boolean {
    if (!this._state.takeProfit) return false;
    
    if (this._state.side === 'LONG') {
      return currentPrice >= this._state.takeProfit;
    } else {
      return currentPrice <= this._state.takeProfit;
    }
  }

  /**
   * Check if trailing stop should trigger
   */
  checkTrailingStop(currentPrice: number): boolean {
    if (!this._state.trailingStop.enabled || 
        !this._state.trailingStop.currentStopPrice) {
      return false;
    }
    
    if (this._state.side === 'LONG') {
      return currentPrice <= this._state.trailingStop.currentStopPrice;
    } else {
      return currentPrice >= this._state.trailingStop.currentStopPrice;
    }
  }

  // ==================== EVENT APPLICATION ====================

  /**
   * Apply event to position
   */
  private applyEvent(event: PositionEvent): void {
    this.events.push(event);
    this.applyToState(event);
    this._version = event.version;
  }

  /**
   * Apply event to state
   */
  protected apply(event: BaseEvent): void {
    this.applyToState(event as PositionEvent);
  }

  /**
   * Apply event to internal state
   */
  private applyToState(event: PositionEvent): void {
    const data = event.data;
    
    switch (event.type) {
      case PositionEventType.OPENED:
        this.applyOpened(data);
        break;
        
      case PositionEventType.INCREASED:
        this.applyIncreased(data);
        break;
        
      case PositionEventType.DECREASED:
        this.applyDecreased(data);
        break;
        
      case PositionEventType.FLIPPED:
        this.applyFlipped(data);
        break;
        
      case PositionEventType.CLOSED:
        this.applyClosed(data);
        break;
        
      case PositionEventType.FUNDING_SETTLED:
        this.applyFundingSettled(data);
        break;
        
      case PositionEventType.MARGIN_UPDATED:
        this.applyMarginUpdated(data);
        break;
    }
    
    this._state.updatedAt = event.timestampNs;
  }

  private applyOpened(data: PositionEventData): void {
    this._state.side = data.side!;
    this._state.quantity = data.quantity!;
    this._state.filledQuantity = data.quantity!;
    this._state.avgEntryPrice = data.price!;
    this._state.leverage = data.leverage ?? 1;
    this._state.marginMode = data.marginMode ?? 'ISOLATED';
    this._state.margin = data.margin ?? 0;
    this._state.status = 'ACTIVE';
    this._state.highestPrice = data.price!;
    this._state.lowestPrice = data.price!;
    this._state.openedAt = this.clock.timestampNs;
  }

  private applyIncreased(data: PositionEventData): void {
    const newQty = this._state.quantity + data.quantity!;
    
    // Update average entry price
    const oldValue = this._state.avgEntryPrice * this._state.quantity;
    const newValue = data.price! * data.quantity!;
    this._state.avgEntryPrice = (oldValue + newValue) / newQty;
    
    this._state.quantity = newQty;
    this._state.filledQuantity += data.quantity!;
    this._state.totalFees += data.fee ?? 0;
  }

  private applyDecreased(data: PositionEventData): void {
    this._state.quantity -= data.quantity!;
    this._state.filledQuantity += data.quantity!;
    this._state.realizedPnl += data.pnl ?? 0;
    this._state.totalFees += data.fee ?? 0;
    
    if (this._state.quantity <= 0) {
      this._state.quantity = 0;
      this._state.status = 'CLOSED';
      this._state.closedAt = this.clock.timestampNs;
      this._state.closeReason = data.reason ?? 'TRADE';
    }
  }

  private applyFlipped(data: PositionEventData): void {
    // Realize PnL from flip
    this._state.realizedPnl += data.pnl ?? 0;
    this._state.totalFees += data.fee ?? 0;
    
    // Flip to new side
    this._state.side = data.side!;
    this._state.quantity = data.quantity!;
    this._state.avgEntryPrice = data.price!;
    this._state.highestPrice = data.price!;
    this._state.lowestPrice = data.price!;
  }

  private applyClosed(data: PositionEventData): void {
    this._state.quantity = 0;
    this._state.realizedPnl += data.pnl ?? 0;
    this._state.totalFees += data.fee ?? 0;
    this._state.status = 'CLOSED';
    this._state.closedAt = this.clock.timestampNs;
    this._state.closeReason = data.reason ?? 'TRADE';
    this._state.unrealizedPnl = 0;
  }

  private applyFundingSettled(data: PositionEventData): void {
    this._state.totalFunding += data.funding ?? 0;
    this._state.margin += data.funding ?? 0; // Funding affects margin
  }

  private applyMarginUpdated(data: PositionEventData): void {
    this._state.margin = data.margin ?? this._state.margin;
    this._state.leverage = data.leverage ?? this._state.leverage;
  }

  // ==================== REBUILD FROM EVENTS ====================

  /**
   * Rebuild position from events
   */
  static fromEvents(
    events: PositionEvent[],
    clock: Clock = new LiveClock()
  ): EventSourcedPosition {
    if (events.length === 0) {
      throw new Error('Cannot create position from empty events');
    }

    const firstEvent = events[0];
    const position = new EventSourcedPosition(
      firstEvent.data.positionId,
      firstEvent.data.symbol,
      '', // Account ID not in events
      clock
    );

    for (const event of events) {
      position.applyEvent(event);
    }

    return position;
  }

  /**
   * Restore from snapshot + events
   */
  static fromSnapshot(
    snapshot: PositionSnapshot,
    events: PositionEvent[],
    clock: Clock = new LiveClock()
  ): EventSourcedPosition {
    const position = new EventSourcedPosition(
      snapshot.state.id,
      snapshot.state.symbol,
      snapshot.state.accountId,
      clock
    );

    position._state = { ...snapshot.state };
    position._version = snapshot.version;

    for (const event of events) {
      position.applyEvent(event);
    }

    return position;
  }

  /**
   * Create snapshot
   */
  createSnapshot(): PositionSnapshot {
    return {
      aggregateId: this.id,
      version: this._version,
      state: { ...this._state },
      timestampNs: this.clock.timestampNs,
    };
  }

  // ==================== HELPERS ====================

  /**
   * Create initial state
   */
  private createInitialState(
    id: string,
    symbol: string,
    accountId: string
  ): PositionState {
    return {
      id,
      symbol,
      accountId,
      side: 'LONG',
      status: 'OPENING',
      quantity: 0,
      filledQuantity: 0,
      avgEntryPrice: 0,
      currentPrice: 0,
      markPrice: 0,
      unrealizedPnl: 0,
      realizedPnl: 0,
      totalFunding: 0,
      totalFees: 0,
      leverage: 1,
      marginMode: 'ISOLATED',
      margin: 0,
      liquidationPrice: null,
      stopLoss: null,
      takeProfit: null,
      trailingStop: {
        enabled: false,
        activationPrice: null,
        callbackRate: 0,
        currentStopPrice: null,
      },
      highestPrice: 0,
      lowestPrice: Number.MAX_SAFE_INTEGER,
      openedAt: this.clock.timestampNs,
      updatedAt: this.clock.timestampNs,
      closedAt: null,
      closeReason: null,
    };
  }

  /**
   * Get all events
   */
  getEvents(): PositionEvent[] {
    return [...this.events];
  }

  /**
   * Calculate liquidation price
   */
  calculateLiquidationPrice(
    maintenanceMarginRate: number = 0.005 // 0.5%
  ): number {
    if (this._state.quantity === 0) return 0;
    
    if (this._state.marginMode === 'ISOLATED') {
      // For isolated margin
      if (this._state.side === 'LONG') {
        return this._state.avgEntryPrice * 
          (1 - (this._state.margin / (this._state.quantity * this._state.avgEntryPrice)) + maintenanceMarginRate);
      } else {
        return this._state.avgEntryPrice * 
          (1 + (this._state.margin / (this._state.quantity * this._state.avgEntryPrice)) - maintenanceMarginRate);
      }
    } else {
      // Cross margin - more complex calculation
      // Would need total account balance
      return 0;
    }
  }
}

// ==================== POSITION MANAGER ====================

/**
 * Position Manager - handles all positions
 */
export class PositionManager {
  private positions: Map<string, EventSourcedPosition> = new Map();
  private symbolIndex: Map<string, Set<string>> = new Map();
  
  constructor(
    private readonly clock: Clock = new LiveClock()
  ) {}

  /**
   * Create new position
   */
  createPosition(
    id: string,
    symbol: string,
    accountId: string
  ): EventSourcedPosition {
    const position = new EventSourcedPosition(id, symbol, accountId, this.clock);
    
    this.positions.set(id, position);
    
    // Add to symbol index
    let symbolPositions = this.symbolIndex.get(symbol);
    if (!symbolPositions) {
      symbolPositions = new Set();
      this.symbolIndex.set(symbol, symbolPositions);
    }
    symbolPositions.add(id);
    
    return position;
  }

  /**
   * Get position by ID
   */
  getPosition(id: string): EventSourcedPosition | undefined {
    return this.positions.get(id);
  }

  /**
   * Get positions by symbol
   */
  getPositionsBySymbol(symbol: string): EventSourcedPosition[] {
    const ids = this.symbolIndex.get(symbol);
    if (!ids) return [];
    
    return Array.from(ids)
      .map(id => this.positions.get(id))
      .filter((p): p is EventSourcedPosition => p !== undefined);
  }

  /**
   * Get all open positions
   */
  getOpenPositions(): EventSourcedPosition[] {
    return Array.from(this.positions.values()).filter(p => p.isOpen);
  }

  /**
   * Handle fill event
   */
  handleFill(
    positionId: string,
    side: PositionSide,
    quantity: number,
    price: number,
    fee: number
  ): PositionEvent | null {
    const position = this.positions.get(positionId);
    if (!position) return null;

    if (position.quantity === 0) {
      // Open new position
      return position.open(side, quantity, price, 1, 'ISOLATED', quantity * price);
    }

    if (position.side === side) {
      // Increase position
      return position.increase(quantity, price, fee);
    }

    // Opposite direction
    const remainingAfterFill = position.quantity - quantity;
    
    if (remainingAfterFill > 0) {
      // Partial close
      const pnl = this.calculatePnl(position, quantity, price);
      return position.decrease(quantity, price, pnl, fee);
    } else if (remainingAfterFill < 0) {
      // Position flip
      const pnl = this.calculatePnl(position, position.quantity, price);
      return position.flip(
        side,
        Math.abs(remainingAfterFill),
        price,
        pnl,
        fee
      );
    } else {
      // Exact close
      const pnl = this.calculatePnl(position, quantity, price);
      return position.close(price, pnl, fee, 'TRADE');
    }
  }

  /**
   * Calculate PnL for partial close
   */
  private calculatePnl(
    position: EventSourcedPosition,
    quantity: number,
    exitPrice: number
  ): number {
    const multiplier = position.side === 'LONG' ? 1 : -1;
    return (exitPrice - position.avgEntryPrice) * quantity * multiplier * position.state.leverage;
  }

  /**
   * Remove closed positions
   */
  cleanupClosedPositions(): number {
    let removed = 0;
    
    for (const [id, position] of this.positions) {
      if (position.isClosed) {
        this.positions.delete(id);
        
        // Remove from symbol index
        const symbolPositions = this.symbolIndex.get(position.symbol);
        if (symbolPositions) {
          symbolPositions.delete(id);
        }
        
        removed++;
      }
    }
    
    return removed;
  }

  /**
   * Get total unrealized PnL
   */
  getTotalUnrealizedPnl(): number {
    return this.getOpenPositions()
      .reduce((sum, p) => sum + p.unrealizedPnl, 0);
  }

  /**
   * Get total realized PnL
   */
  getTotalRealizedPnl(): number {
    return Array.from(this.positions.values())
      .reduce((sum, p) => sum + p.realizedPnl, 0);
  }
}
