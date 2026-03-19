/**
 * Fill Models for CITARION Trading Platform
 * 
 * Based on QuantConnect Lean architecture with production-ready improvements.
 * Provides modular fill models for different order types.
 * 
 * Features:
 * - Exchange hours checking
 * - Stale data detection
 * - Slippage integration
 * - OHLCV-based fill simulation
 * - Boundary condition checking
 */

import { 
  ISlippageModel, 
  SlippageContext, 
  SlippageResult,
  createSlippageModel,
  SlippageModelType,
} from '../slippage';

// ==================== TYPES ====================

export type OrderType = 
  | 'MARKET' 
  | 'LIMIT' 
  | 'STOP_MARKET' 
  | 'STOP_LIMIT'
  | 'TRAILING_STOP'
  | 'MARKET_ON_OPEN'
  | 'MARKET_ON_CLOSE';

export type OrderStatus = 
  | 'NEW'
  | 'PARTIALLY_FILLED'
  | 'FILLED'
  | 'CANCELLED'
  | 'REJECTED'
  | 'EXPIRED';

export type OrderDirection = 'BUY' | 'SELL';

export interface Order {
  id: string;
  symbol: string;
  type: OrderType;
  direction: OrderDirection;
  quantity: number;
  price?: number; // For LIMIT orders
  stopPrice?: number; // For STOP orders
  limitPrice?: number; // For STOP_LIMIT orders
  trailingAmount?: number; // For TRAILING_STOP
  trailingAsPercent?: boolean;
  timeInForce: 'GTC' | 'IOC' | 'FOK' | 'GTX' | 'DAY';
  createdAt: Date;
  status: OrderStatus;
  filledQuantity: number;
  avgFillPrice: number;
  reduceOnly: boolean;
}

export interface SecurityData {
  symbol: string;
  exchangeId: string;
  
  // Current prices
  bid: number;
  ask: number;
  last: number;
  mid: number;
  spread: number;
  
  // OHLCV
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  
  // Timestamps
  timestamp: Date;
  barEndTime: Date;
  
  // Additional
  volume24h?: number;
  volatility?: number;
  orderBookDepth?: Array<{ price: number; quantity: number }>;
  
  // Exchange info
  isMarketOpen: boolean;
  nextOpenTime?: Date;
  nextCloseTime?: Date;
}

export interface FillResult {
  /** Order status after fill attempt */
  status: OrderStatus;
  /** Fill price (0 if not filled) */
  fillPrice: number;
  /** Fill quantity (0 if not filled) */
  fillQuantity: number;
  /** Remaining quantity */
  remainingQuantity: number;
  /** Slippage applied */
  slippage: SlippageResult;
  /** Fee amount (if applicable) */
  fee: number;
  /** Fill timestamp */
  fillTime: Date;
  /** Warning messages */
  warnings?: string[];
  /** Error messages */
  errors?: string[];
  /** Whether fill was processed */
  processed: boolean;
}

export interface IFillModel {
  readonly name: string;
  fill(order: Order, security: SecurityData): FillResult;
}

// ==================== CONSTANTS ====================

/** Stale data threshold in milliseconds (5 seconds) */
const STALE_DATA_THRESHOLD_MS = 5000;

/** Maximum age for bar data in milliseconds (1 minute) */
const MAX_BAR_AGE_MS = 60000;

// ==================== BASE FILL MODEL ====================

/**
 * Base fill model with common functionality
 */
export abstract class BaseFillModel implements IFillModel {
  abstract readonly name: string;
  
  constructor(
    protected readonly slippageModel: ISlippageModel = createSlippageModel('adaptive')
  ) {}
  
  abstract fill(order: Order, security: SecurityData): FillResult;
  
  /**
   * Check if exchange is open
   */
  protected isExchangeOpen(security: SecurityData): boolean {
    return security.isMarketOpen;
  }
  
  /**
   * Check if data is stale
   */
  protected isDataStale(security: SecurityData, orderTime: Date): boolean {
    const now = new Date();
    const dataAge = now.getTime() - security.timestamp.getTime();
    
    // Data is stale if older than threshold
    if (dataAge > STALE_DATA_THRESHOLD_MS) {
      return true;
    }
    
    // Bar data is stale if bar ended before order time
    if (security.barEndTime && security.barEndTime < orderTime) {
      return true;
    }
    
    return false;
  }
  
  /**
   * Calculate slippage for the order
   */
  protected calculateSlippage(
    order: Order,
    security: SecurityData,
    fillPrice: number
  ): SlippageResult {
    const context: SlippageContext = {
      symbol: order.symbol,
      side: order.direction,
      orderType: order.type as any,
      quantity: order.quantity,
      price: fillPrice,
      timestamp: new Date(),
      volume24h: security.volume24h,
      volatility: security.volatility,
      bidPrice: security.bid,
      askPrice: security.ask,
      spread: security.spread,
      orderBookDepth: security.orderBookDepth,
      exchangeId: security.exchangeId,
    };
    
    return this.slippageModel.calculate(context);
  }
  
  /**
   * Get appropriate price for order direction
   */
  protected getExecutionPrice(
    security: SecurityData,
    direction: OrderDirection
  ): number {
    // For buy orders, we pay the ask price
    // For sell orders, we receive the bid price
    return direction === 'BUY' ? security.ask : security.bid;
  }
  
  /**
   * Validate order parameters
   */
  protected validateOrder(order: Order, security: SecurityData): string[] {
    const errors: string[] = [];
    
    // Quantity check
    if (order.quantity <= 0) {
      errors.push('Order quantity must be positive');
    }
    
    // Price checks for limit orders
    if (order.type === 'LIMIT') {
      if (!order.price || order.price <= 0) {
        errors.push('Limit order must have positive price');
      }
    }
    
    // Stop price checks for stop orders
    if (order.type === 'STOP_MARKET' || order.type === 'STOP_LIMIT') {
      if (!order.stopPrice || order.stopPrice <= 0) {
        errors.push('Stop order must have positive stop price');
      }
    }
    
    // Symbol check
    if (order.symbol !== security.symbol) {
      errors.push(`Order symbol ${order.symbol} does not match security ${security.symbol}`);
    }
    
    return errors;
  }
  
  /**
   * Create a not-filled result
   */
  protected createNotFilledResult(
    order: Order,
    warnings?: string[],
    errors?: string[]
  ): FillResult {
    return {
      status: order.status,
      fillPrice: 0,
      fillQuantity: 0,
      remainingQuantity: order.quantity,
      slippage: {
        slippagePrice: 0,
        slippagePercent: 0,
        executionPrice: 0,
        model: 'none',
        confidence: 0,
      },
      fee: 0,
      fillTime: new Date(),
      warnings,
      errors,
      processed: true,
    };
  }
  
  /**
   * Create a filled result
   */
  protected createFilledResult(
    order: Order,
    fillPrice: number,
    fillQuantity: number,
    slippage: SlippageResult,
    fee: number,
    warnings?: string[]
  ): FillResult {
    return {
      status: fillQuantity >= order.quantity ? 'FILLED' : 'PARTIALLY_FILLED',
      fillPrice,
      fillQuantity,
      remainingQuantity: order.quantity - fillQuantity,
      slippage,
      fee,
      fillTime: new Date(),
      warnings,
      processed: true,
    };
  }
}

// ==================== MARKET FILL MODEL ====================

/**
 * Fill model for market orders
 * 
 * Fills at current market price with slippage
 */
export class MarketFillModel extends BaseFillModel {
  readonly name = 'MarketFillModel';
  
  fill(order: Order, security: SecurityData): FillResult {
    const warnings: string[] = [];
    
    // Validate order
    const errors = this.validateOrder(order, security);
    if (errors.length > 0) {
      return this.createNotFilledResult(order, undefined, errors);
    }
    
    // Check if cancelled
    if (order.status === 'CANCELLED') {
      return this.createNotFilledResult(order, ['Order is cancelled']);
    }
    
    // Check exchange hours
    if (!this.isExchangeOpen(security)) {
      return this.createNotFilledResult(
        order,
        [`Exchange ${security.exchangeId} is closed`]
      );
    }
    
    // Check for stale data
    if (this.isDataStale(security, order.createdAt)) {
      warnings.push('Fill on potentially stale data');
    }
    
    // Get execution price
    const basePrice = this.getExecutionPrice(security, order.direction);
    
    // Apply slippage
    const slippage = this.calculateSlippage(order, security, basePrice);
    
    // Calculate final fill price
    const fillPrice = slippage.executionPrice;
    
    // Calculate fee (simplified - should come from fee model)
    const fee = fillPrice * order.quantity * 0.0004; // 0.04% taker fee
    
    // Check for price warnings
    if (slippage.warnings) {
      warnings.push(...slippage.warnings);
    }
    
    return this.createFilledResult(
      order,
      fillPrice,
      order.quantity,
      slippage,
      fee,
      warnings
    );
  }
}

// ==================== LIMIT FILL MODEL ====================

/**
 * Fill model for limit orders
 * 
 * Fills when price crosses limit price
 */
export class LimitFillModel extends BaseFillModel {
  readonly name = 'LimitFillModel';
  
  fill(order: Order, security: SecurityData): FillResult {
    const warnings: string[] = [];
    
    // Validate order
    const errors = this.validateOrder(order, security);
    if (errors.length > 0) {
      return this.createNotFilledResult(order, undefined, errors);
    }
    
    // Check if cancelled
    if (order.status === 'CANCELLED') {
      return this.createNotFilledResult(order, ['Order is cancelled']);
    }
    
    // Check exchange hours
    if (!this.isExchangeOpen(security)) {
      return this.createNotFilledResult(
        order,
        [`Exchange ${security.exchangeId} is closed`]
      );
    }
    
    // Check for stale data
    if (this.isDataStale(security, order.createdAt)) {
      return this.createNotFilledResult(order, warnings);
    }
    
    const limitPrice = order.price!;
    
    // Check if limit price is crossed
    // For BUY: fill when ask <= limit (or low <= limit for more aggressive fills)
    // For SELL: fill when bid >= limit (or high >= limit for more aggressive fills)
    let isFilled = false;
    let fillPrice = limitPrice;
    
    if (order.direction === 'BUY') {
      // Buy limit: we want to buy at limit or lower
      // Check if low price crossed our limit
      if (security.low <= limitPrice) {
        isFilled = true;
        // Fill at the better of limit price or high (worst case within bar)
        fillPrice = Math.min(security.high, limitPrice);
      }
    } else {
      // Sell limit: we want to sell at limit or higher
      // Check if high price crossed our limit
      if (security.high >= limitPrice) {
        isFilled = true;
        // Fill at the better of limit price or low (worst case within bar)
        fillPrice = Math.max(security.low, limitPrice);
      }
    }
    
    if (!isFilled) {
      return this.createNotFilledResult(order, ['Limit price not crossed']);
    }
    
    // Calculate slippage (minimal for limit orders)
    const slippage = this.calculateSlippage(order, security, fillPrice);
    
    // Calculate fee (maker fee)
    const fee = fillPrice * order.quantity * 0.0002; // 0.02% maker fee
    
    return this.createFilledResult(
      order,
      fillPrice,
      order.quantity,
      slippage,
      fee,
      warnings
    );
  }
}

// ==================== STOP MARKET FILL MODEL ====================

/**
 * Fill model for stop market orders
 * 
 * Triggers when price crosses stop price, then fills at market
 */
export class StopMarketFillModel extends BaseFillModel {
  readonly name = 'StopMarketFillModel';
  
  fill(order: Order, security: SecurityData): FillResult {
    const warnings: string[] = [];
    
    // Validate order
    const errors = this.validateOrder(order, security);
    if (errors.length > 0) {
      return this.createNotFilledResult(order, undefined, errors);
    }
    
    // Check if cancelled
    if (order.status === 'CANCELLED') {
      return this.createNotFilledResult(order, ['Order is cancelled']);
    }
    
    // Check exchange hours
    if (!this.isExchangeOpen(security)) {
      return this.createNotFilledResult(
        order,
        [`Exchange ${security.exchangeId} is closed`]
      );
    }
    
    // Check for stale data
    if (this.isDataStale(security, order.createdAt)) {
      return this.createNotFilledResult(order, warnings);
    }
    
    const stopPrice = order.stopPrice!;
    
    // Check if stop is triggered
    // For BUY stop: trigger when price rises above stop
    // For SELL stop: trigger when price falls below stop
    let isTriggered = false;
    
    if (order.direction === 'BUY') {
      // Buy stop: trigger on rise above stop
      if (security.high > stopPrice) {
        isTriggered = true;
      }
    } else {
      // Sell stop: trigger on fall below stop
      if (security.low < stopPrice) {
        isTriggered = true;
      }
    }
    
    if (!isTriggered) {
      return this.createNotFilledResult(order, ['Stop price not triggered']);
    }
    
    // Calculate fill price (worse case: at stop or current price)
    let fillPrice: number;
    if (order.direction === 'BUY') {
      fillPrice = Math.max(stopPrice, security.ask);
    } else {
      fillPrice = Math.min(stopPrice, security.bid);
    }
    
    // Apply slippage
    const slippage = this.calculateSlippage(order, security, fillPrice);
    fillPrice = slippage.executionPrice;
    
    // Calculate fee (taker fee for stop orders)
    const fee = fillPrice * order.quantity * 0.0004;
    
    warnings.push('Stop order triggered');
    if (slippage.warnings) {
      warnings.push(...slippage.warnings);
    }
    
    return this.createFilledResult(
      order,
      fillPrice,
      order.quantity,
      slippage,
      fee,
      warnings
    );
  }
}

// ==================== STOP LIMIT FILL MODEL ====================

/**
 * Fill model for stop limit orders
 * 
 * Triggers when price crosses stop price, then becomes a limit order
 */
export class StopLimitFillModel extends BaseFillModel {
  readonly name = 'StopLimitFillModel';
  
  fill(order: Order, security: SecurityData): FillResult {
    const warnings: string[] = [];
    
    // Validate order
    const errors = this.validateOrder(order, security);
    if (errors.length > 0) {
      return this.createNotFilledResult(order, undefined, errors);
    }
    
    // Check if cancelled
    if (order.status === 'CANCELLED') {
      return this.createNotFilledResult(order, ['Order is cancelled']);
    }
    
    // Check exchange hours
    if (!this.isExchangeOpen(security)) {
      return this.createNotFilledResult(
        order,
        [`Exchange ${security.exchangeId} is closed`]
      );
    }
    
    const stopPrice = order.stopPrice!;
    const limitPrice = order.limitPrice!;
    
    // For simplicity, assume stop is triggered and check limit
    // In production, you'd track stopTriggered state per order
    
    // Check if stop is triggered
    let stopTriggered = false;
    if (order.direction === 'BUY') {
      if (security.high > stopPrice) {
        stopTriggered = true;
      }
    } else {
      if (security.low < stopPrice) {
        stopTriggered = true;
      }
    }
    
    if (!stopTriggered) {
      return this.createNotFilledResult(order, ['Stop price not triggered']);
    }
    
    // Now check limit fill
    let isFilled = false;
    let fillPrice = limitPrice;
    
    if (order.direction === 'BUY') {
      // Buy stop limit: fill when current price < limit
      if (security.close < limitPrice) {
        isFilled = true;
        fillPrice = Math.min(security.high, limitPrice);
      }
    } else {
      // Sell stop limit: fill when current price > limit
      if (security.close > limitPrice) {
        isFilled = true;
        fillPrice = Math.max(security.low, limitPrice);
      }
    }
    
    if (!isFilled) {
      warnings.push('Stop triggered but limit not crossed');
      return this.createNotFilledResult(order, warnings);
    }
    
    // Calculate slippage
    const slippage = this.calculateSlippage(order, security, fillPrice);
    
    // Calculate fee (maker fee for limit portion)
    const fee = fillPrice * order.quantity * 0.0002;
    
    return this.createFilledResult(
      order,
      fillPrice,
      order.quantity,
      slippage,
      fee,
      warnings
    );
  }
}

// ==================== TRAILING STOP FILL MODEL ====================

/**
 * Fill model for trailing stop orders
 * 
 * Updates stop price as price moves favorably, triggers on adverse move
 */
export class TrailingStopFillModel extends BaseFillModel {
  readonly name = 'TrailingStopFillModel';
  
  fill(order: Order, security: SecurityData): FillResult {
    const warnings: string[] = [];
    
    // Validate order
    const errors = this.validateOrder(order, security);
    if (errors.length > 0) {
      return this.createNotFilledResult(order, undefined, errors);
    }
    
    // Check if cancelled
    if (order.status === 'CANCELLED') {
      return this.createNotFilledResult(order, ['Order is cancelled']);
    }
    
    // Check exchange hours
    if (!this.isExchangeOpen(security)) {
      return this.createNotFilledResult(
        order,
        [`Exchange ${security.exchangeId} is closed`]
      );
    }
    
    // Trailing stop requires tracking highest/lowest price seen
    // This is a simplified version - production would track state
    
    const trailingAmount = order.trailingAmount ?? 0;
    const trailingPercent = order.trailingAsPercent ?? true;
    
    let stopPrice = order.stopPrice ?? 0;
    
    // Update stop price based on price movement
    if (order.direction === 'SELL') {
      // Trailing sell stop: stop trails below highest price
      const trailAmount = trailingPercent 
        ? security.high * (trailingAmount / 100)
        : trailingAmount;
      const newStop = security.high - trailAmount;
      stopPrice = Math.max(stopPrice, newStop);
      
      // Check if triggered (price drops to stop)
      if (security.low <= stopPrice) {
        const fillPrice = Math.min(stopPrice, security.bid);
        const slippage = this.calculateSlippage(order, security, fillPrice);
        const fee = slippage.executionPrice * order.quantity * 0.0004;
        
        return this.createFilledResult(
          order,
          slippage.executionPrice,
          order.quantity,
          slippage,
          fee,
          ['Trailing stop triggered']
        );
      }
    } else {
      // Trailing buy stop: stop trails above lowest price
      const trailAmount = trailingPercent
        ? security.low * (trailingAmount / 100)
        : trailingAmount;
      const newStop = security.low + trailAmount;
      stopPrice = stopPrice > 0 ? Math.min(stopPrice, newStop) : newStop;
      
      // Check if triggered (price rises to stop)
      if (security.high >= stopPrice) {
        const fillPrice = Math.max(stopPrice, security.ask);
        const slippage = this.calculateSlippage(order, security, fillPrice);
        const fee = slippage.executionPrice * order.quantity * 0.0004;
        
        return this.createFilledResult(
          order,
          slippage.executionPrice,
          order.quantity,
          slippage,
          fee,
          ['Trailing stop triggered']
        );
      }
    }
    
    return this.createNotFilledResult(order, ['Trailing stop not triggered']);
  }
}

// ==================== UNIFIED FILL MODEL ====================

/**
 * Unified fill model that routes to appropriate model based on order type
 */
export class UnifiedFillModel implements IFillModel {
  readonly name = 'UnifiedFillModel';
  
  private readonly marketFillModel: MarketFillModel;
  private readonly limitFillModel: LimitFillModel;
  private readonly stopMarketFillModel: StopMarketFillModel;
  private readonly stopLimitFillModel: StopLimitFillModel;
  private readonly trailingStopFillModel: TrailingStopFillModel;
  
  constructor(
    slippageModelType: SlippageModelType = 'adaptive',
    slippageConfig?: Record<string, unknown>
  ) {
    const slippageModel = createSlippageModel(slippageModelType, slippageConfig);
    
    this.marketFillModel = new MarketFillModel(slippageModel);
    this.limitFillModel = new LimitFillModel(slippageModel);
    this.stopMarketFillModel = new StopMarketFillModel(slippageModel);
    this.stopLimitFillModel = new StopLimitFillModel(slippageModel);
    this.trailingStopFillModel = new TrailingStopFillModel(slippageModel);
  }
  
  fill(order: Order, security: SecurityData): FillResult {
    switch (order.type) {
      case 'MARKET':
        return this.marketFillModel.fill(order, security);
      
      case 'LIMIT':
        return this.limitFillModel.fill(order, security);
      
      case 'STOP_MARKET':
        return this.stopMarketFillModel.fill(order, security);
      
      case 'STOP_LIMIT':
        return this.stopLimitFillModel.fill(order, security);
      
      case 'TRAILING_STOP':
        return this.trailingStopFillModel.fill(order, security);
      
      case 'MARKET_ON_OPEN':
      case 'MARKET_ON_CLOSE':
        // TODO: Implement MOO/MOC models
        return this.marketFillModel.fill(order, security);
      
      default:
        return this.marketFillModel.fill(order, security);
    }
  }
}

// ==================== FACTORY ====================

/**
 * Create a unified fill model
 */
export function createFillModel(
  slippageModelType: SlippageModelType = 'adaptive',
  slippageConfig?: Record<string, unknown>
): UnifiedFillModel {
  return new UnifiedFillModel(slippageModelType, slippageConfig);
}

/**
 * Quick fill calculation helper
 */
export function calculateFill(
  order: Order,
  security: SecurityData,
  slippageModelType: SlippageModelType = 'adaptive'
): FillResult {
  const model = createFillModel(slippageModelType);
  return model.fill(order, security);
}

// ==================== EXPORTS ====================

export {
  STALE_DATA_THRESHOLD_MS,
  MAX_BAR_AGE_MS,
};
