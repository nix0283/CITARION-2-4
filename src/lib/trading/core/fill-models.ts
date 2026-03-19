/**
 * Fill Models for Realistic Trading Simulation
 * 
 * Production-ready fill probability and market impact models.
 * Simulates real-world execution behavior.
 * 
 * TRADE-OFFS:
 * - Probabilistic vs deterministic (realism vs reproducibility)
 * - Simple vs complex models (speed vs accuracy)
 * - Exchange-specific vs generic (precision vs maintainability)
 * 
 * BOUNDARY CONDITIONS:
 * - Zero/negative quantities
 * - Empty order books
 * - Extreme market conditions
 */

import { Clock, LiveClock, TestClock } from './clock';
import { OrderBook, MarketImpact, PriceLevel } from './matching-engine';

// ==================== TYPES ====================

/**
 * Order for fill simulation
 */
export interface FillOrder {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number;
  timeInForce?: 'GTC' | 'IOC' | 'FOK';
}

/**
 * Fill result
 */
export interface FillResult {
  filled: boolean;
  fills: SimulatedFill[];
  avgPrice: number;
  totalQuantity: number;
  remainingQuantity: number;
  marketImpact: number;
  reason?: string;
  warning?: string;
  probability?: number;
}

/**
 * Simulated fill
 */
export interface SimulatedFill {
  price: number;
  quantity: number;
  timestamp: bigint;
  liquidity: 'MAKER' | 'TAKER';
  probability: number;
}

/**
 * Fill model configuration
 */
export interface FillModelConfig {
  /** Probability of fill for limit order at touch */
  probFillOnLimitTouch: number;
  /** Probability of fill when price goes through limit */
  probFillOnLimitThrough: number;
  /** Probability of partial fill */
  probPartialFill: number;
  /** Probability of no fill (fast market) */
  probNoFill: number;
  /** Probability of slippage */
  probSlippage: number;
  /** Base slippage percent */
  baseSlippagePercent: number;
  /** Maximum slippage percent */
  maxSlippagePercent: number;
  /** Random seed for reproducibility */
  randomSeed: number;
  /** Enable market impact */
  enableMarketImpact: boolean;
  /** Market impact coefficient */
  marketImpactCoeff: number;
}

/**
 * Default fill model configuration
 */
const DEFAULT_FILL_CONFIG: FillModelConfig = {
  probFillOnLimitTouch: 0.90,
  probFillOnLimitThrough: 1.0,
  probPartialFill: 0.15,
  probNoFill: 0.02,
  probSlippage: 0.05,
  baseSlippagePercent: 0.01,
  maxSlippagePercent: 0.5,
  randomSeed: 0,
  enableMarketImpact: true,
  marketImpactCoeff: 0.1,
};

// ==================== BASE FILL MODEL ====================

/**
 * Base fill model with common utilities
 */
export abstract class FillModel {
  protected randomState: number;
  
  constructor(
    protected readonly config: FillModelConfig,
    protected readonly clock: Clock = new LiveClock()
  ) {
    this.randomState = config.randomSeed || Date.now();
  }
  
  /**
   * Simulate fills for order
   */
  abstract simulateFills(
    order: FillOrder,
    orderBook: OrderBook
  ): FillResult;

  /**
   * Pseudo-random number generator
   */
  protected random(): number {
    this.randomState = ((this.randomState * 1103515245) + 12345) >>> 0;
    return (this.randomState >>> 16) / 65536;
  }
  
  /**
   * Reset random state
   */
  reset(seed?: number): void {
    this.randomState = seed ?? this.config.randomSeed ?? Date.now();
  }

  /**
   * Walk order book levels
   */
  protected walkOrderBook(
    order: FillOrder,
    orderBook: OrderBook,
    targetQuantity: number
  ): { levels: { price: number; quantity: number }[]; totalCost: number } {
    const levels = order.side === 'BUY' ? orderBook.asks : orderBook.bids;
    
    const result: { price: number; quantity: number }[] = [];
    let remaining = targetQuantity;
    let totalCost = 0;
    
    for (const level of levels) {
      if (remaining <= 0) break;
      
      const fillQty = Math.min(remaining, level.quantity);
      result.push({ price: level.price, quantity: fillQty });
      totalCost += fillQty * level.price;
      remaining -= fillQty;
    }
    
    return { levels: result, totalCost };
  }

  /**
   * Calculate average price from fills
   */
  protected calculateAvgPrice(
    fills: { price: number; quantity: number }[]
  ): number {
    if (fills.length === 0) return 0;
    
    const totalCost = fills.reduce((sum, f) => sum + f.price * f.quantity, 0);
    const totalQty = fills.reduce((sum, f) => sum + f.quantity, 0);
    
    return totalQty > 0 ? totalCost / totalQty : 0;
  }
}

// ==================== PROBABILISTIC FILL MODEL ====================

/**
 * Probabilistic fill model with realistic behavior
 */
export class ProbabilisticFillModel extends FillModel {
  constructor(
    config?: Partial<FillModelConfig>,
    clock?: Clock
  ) {
    super({ ...DEFAULT_FILL_CONFIG, ...config }, clock);
  }

  simulateFills(order: FillOrder, orderBook: OrderBook): FillResult {
    const random = this.random();
    
    // Get best opposite price
    const bestOpposite = order.side === 'BUY'
      ? orderBook.getBestAsk()
      : orderBook.getBestBid();
    
    if (!bestOpposite) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'NO_LIQUIDITY',
      };
    }

    // Case 1: No fill (fast market conditions)
    if (random < this.config.probNoFill && order.type === 'LIMIT') {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'FAST_MARKET',
        probability: this.config.probNoFill,
      };
    }

    // Case 2: Market order - always fill
    if (order.type === 'MARKET') {
      return this.simulateMarketFill(order, orderBook);
    }

    // Case 3: Limit order - check price conditions
    return this.simulateLimitFill(order, orderBook);
  }

  private simulateMarketFill(
    order: FillOrder,
    orderBook: OrderBook
  ): FillResult {
    const { levels, totalCost } = this.walkOrderBook(order, orderBook, order.quantity);
    
    if (levels.length === 0) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'INSUFFICIENT_LIQUIDITY',
      };
    }

    const totalQty = levels.reduce((sum, l) => sum + l.quantity, 0);
    const avgPrice = totalCost / totalQty;
    const remaining = order.quantity - totalQty;
    
    // Add slippage
    const slippage = this.calculateSlippage(order, avgPrice);
    
    // Create simulated fills
    const fills: SimulatedFill[] = levels.map(l => ({
      price: l.price * (1 + slippage),
      quantity: l.quantity,
      timestamp: this.clock.timestampNs,
      liquidity: 'TAKER' as const,
      probability: 1.0,
    }));

    // Calculate market impact
    const bestPrice = order.side === 'BUY'
      ? orderBook.getBestAsk()?.price || 0
      : orderBook.getBestBid()?.price || 0;
    const marketImpact = bestPrice > 0 
      ? Math.abs(avgPrice - bestPrice) / bestPrice 
      : 0;

    return {
      filled: remaining <= 0,
      fills,
      avgPrice,
      totalQuantity: totalQty,
      remainingQuantity: remaining,
      marketImpact,
      warning: marketImpact > 0.01 ? 'HIGH_MARKET_IMPACT' : undefined,
    };
  }

  private simulateLimitFill(
    order: FillOrder,
    orderBook: OrderBook
  ): FillResult {
    const bestOpposite = order.side === 'BUY'
      ? orderBook.getBestAsk()
      : orderBook.getBestBid();

    if (!bestOpposite || !order.price) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'NO_PRICE',
      };
    }

    // Check if price touches or goes through
    const priceTouched = order.side === 'BUY'
      ? bestOpposite.price <= order.price
      : bestOpposite.price >= order.price;

    const priceThrough = order.side === 'BUY'
      ? bestOpposite.price < order.price
      : bestOpposite.price > order.price;

    // Calculate fill probability
    let fillProbability: number;
    
    if (priceThrough) {
      fillProbability = this.config.probFillOnLimitThrough;
    } else if (priceTouched) {
      fillProbability = this.config.probFillOnLimitTouch;
    } else {
      // Price not reached
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'PRICE_NOT_REACHED',
        probability: 0,
      };
    }

    // Random check for fill
    const random = this.random();
    
    if (random > fillProbability) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'MISSED_FILL',
        probability: fillProbability,
      };
    }

    // Check for partial fill
    const partialRandom = this.random();
    
    if (partialRandom < this.config.probPartialFill) {
      return this.simulatePartialFill(order, orderBook, fillProbability);
    }

    // Full fill
    return this.simulateFullFill(order, orderBook, fillProbability);
  }

  private simulatePartialFill(
    order: FillOrder,
    orderBook: OrderBook,
    probability: number
  ): FillResult {
    // Random fill percentage (10-90%)
    const fillPercentage = 0.1 + this.random() * 0.8;
    const targetQty = order.quantity * fillPercentage;
    
    const { levels, totalCost } = this.walkOrderBook(order, orderBook, targetQty);
    
    if (levels.length === 0) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'NO_LIQUIDITY',
      };
    }

    const filledQty = levels.reduce((sum, l) => sum + l.quantity, 0);
    const avgPrice = totalCost / filledQty;
    
    const fills: SimulatedFill[] = levels.map(l => ({
      price: l.price,
      quantity: l.quantity,
      timestamp: this.clock.timestampNs,
      liquidity: 'TAKER',
      probability,
    }));

    return {
      filled: false,
      fills,
      avgPrice,
      totalQuantity: filledQty,
      remainingQuantity: order.quantity - filledQty,
      marketImpact: 0,
      reason: 'PARTIAL_FILL',
      probability,
    };
  }

  private simulateFullFill(
    order: FillOrder,
    orderBook: OrderBook,
    probability: number
  ): FillResult {
    const { levels, totalCost } = this.walkOrderBook(order, orderBook, order.quantity);
    
    const filledQty = levels.reduce((sum, l) => sum + l.quantity, 0);
    const avgPrice = totalCost / filledQty;
    
    const fills: SimulatedFill[] = levels.map(l => ({
      price: l.price,
      quantity: l.quantity,
      timestamp: this.clock.timestampNs,
      liquidity: 'TAKER',
      probability,
    }));

    return {
      filled: true,
      fills,
      avgPrice,
      totalQuantity: filledQty,
      remainingQuantity: order.quantity - filledQty,
      marketImpact: 0,
      probability,
    };
  }

  private calculateSlippage(order: FillOrder, avgPrice: number): number {
    if (this.random() > this.config.probSlippage) {
      return 0;
    }
    
    // Random slippage between base and max
    const slippageRange = this.config.maxSlippagePercent - this.config.baseSlippagePercent;
    const slippage = this.config.baseSlippagePercent + this.random() * slippageRange;
    
    // Apply direction
    return order.side === 'BUY' ? slippage / 100 : -slippage / 100;
  }
}

// ==================== SIZE-AWARE FILL MODEL ====================

/**
 * Size-aware fill model that accounts for market impact
 */
export class SizeAwareFillModel extends FillModel {
  constructor(
    config?: Partial<FillModelConfig>,
    clock?: Clock
  ) {
    super({ ...DEFAULT_FILL_CONFIG, ...config }, clock);
  }

  simulateFills(order: FillOrder, orderBook: OrderBook): FillResult {
    const levels = order.side === 'BUY' ? orderBook.asks : orderBook.bids;
    
    if (levels.length === 0) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'NO_LIQUIDITY',
      };
    }

    const fills: SimulatedFill[] = [];
    let remaining = order.quantity;
    let totalValue = 0;

    // Walk through order book levels
    for (const level of levels) {
      if (remaining <= 0) break;

      const fillQty = Math.min(remaining, level.quantity);
      fills.push({
        price: level.price,
        quantity: fillQty,
        timestamp: this.clock.timestampNs,
        liquidity: 'TAKER',
        probability: 1.0,
      });

      totalValue += fillQty * level.price;
      remaining -= fillQty;
    }

    const totalQty = fills.reduce((sum, f) => sum + f.quantity, 0);
    const avgPrice = totalValue / totalQty;
    
    // Calculate market impact
    const bestPrice = levels[0].price;
    const impact = Math.abs(avgPrice - bestPrice) / bestPrice;

    // Warning for high market impact
    const warning = impact > 0.01 ? 'HIGH_MARKET_IMPACT' : 
                    impact > 0.005 ? 'MEDIUM_MARKET_IMPACT' : undefined;

    return {
      filled: remaining <= 0,
      fills,
      avgPrice,
      totalQuantity: totalQty,
      remainingQuantity: remaining,
      marketImpact: impact,
      warning,
    };
  }
}

// ==================== TWO-TIER FILL MODEL ====================

/**
 * Two-tier fill model (different prob for touch vs through)
 * As used by NautilusTrader
 */
export class TwoTierFillModel extends FillModel {
  constructor(
    private readonly probTouch: number = 0.90,
    private readonly probThrough: number = 1.0,
    config?: Partial<FillModelConfig>,
    clock?: Clock
  ) {
    super({ ...DEFAULT_FILL_CONFIG, ...config }, clock);
  }

  simulateFills(order: FillOrder, orderBook: OrderBook): FillResult {
    const bestOpposite = order.side === 'BUY'
      ? orderBook.getBestAsk()
      : orderBook.getBestBid();

    if (!bestOpposite) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'NO_LIQUIDITY',
      };
    }

    if (order.type === 'MARKET') {
      return this.fillAtMarket(order, orderBook);
    }

    // Limit order
    const priceTouched = order.side === 'BUY'
      ? bestOpposite.price <= (order.price || 0)
      : bestOpposite.price >= (order.price || 0);

    const priceThrough = order.side === 'BUY'
      ? bestOpposite.price < (order.price || 0)
      : bestOpposite.price > (order.price || 0);

    if (!priceTouched && !priceThrough) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'PRICE_NOT_REACHED',
      };
    }

    // Determine probability
    const fillProb = priceThrough ? this.probThrough : this.probTouch;
    
    // Random check
    if (this.random() > fillProb) {
      return {
        filled: false,
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: priceThrough ? 'MISSED_FILL_THROUGH' : 'MISSED_FILL_TOUCH',
        probability: fillProb,
      };
    }

    return this.fillAtMarket(order, orderBook);
  }

  private fillAtMarket(order: FillOrder, orderBook: OrderBook): FillResult {
    const levels = order.side === 'BUY' ? orderBook.asks : orderBook.bids;
    
    const fills: SimulatedFill[] = [];
    let remaining = order.quantity;
    let totalValue = 0;

    for (const level of levels) {
      if (remaining <= 0) break;

      const fillQty = Math.min(remaining, level.quantity);
      fills.push({
        price: level.price,
        quantity: fillQty,
        timestamp: this.clock.timestampNs,
        liquidity: 'TAKER',
        probability: 1.0,
      });

      totalValue += fillQty * level.price;
      remaining -= fillQty;
    }

    const totalQty = fills.reduce((sum, f) => sum + f.quantity, 0);
    const avgPrice = totalValue / totalQty;
    const bestPrice = levels[0]?.price || avgPrice;
    const impact = Math.abs(avgPrice - bestPrice) / bestPrice;

    return {
      filled: remaining <= 0,
      fills,
      avgPrice,
      totalQuantity: totalQty,
      remainingQuantity: remaining,
      marketImpact: impact,
    };
  }
}

// ==================== MARKET HOURS FILL MODEL ====================

/**
 * Fill model that adjusts for market hours liquidity
 */
export class MarketHoursFillModel extends FillModel {
  // Hourly liquidity multipliers (UTC)
  private readonly hourlyLiquidity = [
    0.3, 0.2, 0.2, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0,
    1.0, 0.9, 0.8, 0.9, 1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3
  ];

  constructor(
    private readonly baseModel: FillModel,
    config?: Partial<FillModelConfig>,
    clock?: Clock
  ) {
    super({ ...DEFAULT_FILL_CONFIG, ...config }, clock);
  }

  simulateFills(order: FillOrder, orderBook: OrderBook): FillResult {
    const hour = new Date().getUTCHours();
    const liquidityFactor = this.hourlyLiquidity[hour];
    
    // Low liquidity adjustments
    if (liquidityFactor < 0.5) {
      return this.simulateLowLiquidity(order, orderBook, liquidityFactor);
    }

    // Use base model for normal liquidity
    return this.baseModel.simulateFills(order, orderBook);
  }

  private simulateLowLiquidity(
    order: FillOrder,
    orderBook: OrderBook,
    liquidityFactor: number
  ): FillResult {
    const result = this.baseModel.simulateFills(order, orderBook);
    
    // Reduce fill probability during low liquidity
    if (result.filled && order.type === 'LIMIT') {
      const adjustedProb = (result.probability || 1.0) * liquidityFactor;
      
      if (this.random() > adjustedProb) {
        return {
          ...result,
          filled: false,
          fills: [],
          totalQuantity: 0,
          remainingQuantity: order.quantity,
          reason: 'LOW_LIQUIDITY_HOURS',
          probability: adjustedProb,
        };
      }
    }
    
    // Add slippage during low liquidity
    if (result.filled && result.fills.length > 0) {
      const slippageMultiplier = 1 + (1 - liquidityFactor) * 2;
      result.fills = result.fills.map(f => ({
        ...f,
        price: f.price * slippageMultiplier,
      }));
      result.avgPrice *= slippageMultiplier;
    }
    
    return result;
  }
}

// ==================== COMPOSITE FILL MODEL ====================

/**
 * Combines multiple fill models
 */
export class CompositeFillModel extends FillModel {
  private readonly models: FillModel[] = [];

  constructor(
    config?: Partial<FillModelConfig>,
    clock?: Clock
  ) {
    super({ ...DEFAULT_FILL_CONFIG, ...config }, clock);
  }

  addModel(model: FillModel): void {
    this.models.push(model);
  }

  simulateFills(order: FillOrder, orderBook: OrderBook): FillResult {
    // Start with initial result
    let result = this.createInitialResult(order);

    // Apply each model in sequence
    for (const model of this.models) {
      const modelResult = model.simulateFills(order, orderBook);
      
      // Combine results
      result = this.combineResults(result, modelResult);
      
      // Early exit if not filled
      if (!result.filled && result.fills.length === 0) {
        break;
      }
    }

    return result;
  }

  private createInitialResult(order: FillOrder): FillResult {
    return {
      filled: false,
      fills: [],
      avgPrice: 0,
      totalQuantity: 0,
      remainingQuantity: order.quantity,
      marketImpact: 0,
    };
  }

  private combineResults(a: FillResult, b: FillResult): FillResult {
    const fills = [...a.fills, ...b.fills];
    const totalQty = fills.reduce((sum, f) => sum + f.quantity, 0);
    const totalValue = fills.reduce((sum, f) => sum + f.price * f.quantity, 0);
    
    return {
      filled: b.filled,
      fills,
      avgPrice: totalQty > 0 ? totalValue / totalQty : 0,
      totalQuantity: totalQty,
      remainingQuantity: b.remainingQuantity,
      marketImpact: b.marketImpact,
      reason: b.reason,
      warning: b.warning,
    };
  }
}
