/**
 * Slippage Models for CITARION Trading Platform
 * 
 * Based on QuantConnect Lean architecture with production-ready improvements.
 * Provides multiple slippage models for realistic trading simulation.
 * 
 * Models:
 * - ConstantSlippageModel: Fixed percentage slippage
 * - VolumeShareSlippageModel: Volume-based slippage (Lean-style)
 * - MarketImpactSlippageModel: Market impact model for large orders
 * - AdaptiveSlippageModel: Adaptive based on volatility and spread
 */

// ==================== TYPES ====================

export interface SlippageContext {
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
  quantity: number;
  price: number;
  timestamp: Date;
  
  // Market data
  volume24h?: number;
  avgVolume?: number;
  volatility?: number;
  bidPrice?: number;
  askPrice?: number;
  spread?: number;
  
  // Order book (if available)
  orderBookDepth?: Array<{ price: number; quantity: number }>;
  
  // Exchange info
  exchangeId: string;
  liquidityScore?: number;
}

export interface SlippageResult {
  /** Slippage in price units (absolute) */
  slippagePrice: number;
  /** Slippage as percentage of price */
  slippagePercent: number;
  /** Execution price after slippage */
  executionPrice: number;
  /** Model used */
  model: string;
  /** Warning messages */
  warnings?: string[];
  /** Confidence level (0-1) */
  confidence: number;
}

export interface ISlippageModel {
  readonly name: string;
  calculate(context: SlippageContext): SlippageResult;
}

// ==================== CONSTANTS ====================

/** Default slippage for unknown conditions */
const DEFAULT_SLIPPAGE_PERCENT = 0.05; // 0.05%

/** Maximum allowed slippage (safety limit) */
const MAX_SLIPPAGE_PERCENT = 5.0; // 5%

/** Minimum price (safety) */
const MIN_PRICE = 0.00000001;

// ==================== CONSTANT SLIPPAGE MODEL ====================

/**
 * Simple constant slippage model
 * Use for quick estimates or when volume data is unavailable
 */
export class ConstantSlippageModel implements ISlippageModel {
  readonly name = 'ConstantSlippageModel';
  
  constructor(
    private readonly slippagePercent: number = DEFAULT_SLIPPAGE_PERCENT,
    private readonly options: {
      maxSlippagePercent?: number;
      minPrice?: number;
    } = {}
  ) {
    // Validate parameters
    if (slippagePercent < 0) {
      throw new Error('Slippage percent cannot be negative');
    }
    if (slippagePercent > MAX_SLIPPAGE_PERCENT) {
      console.warn(`[Slippage] Warning: Slippage ${slippagePercent}% exceeds recommended max ${MAX_SLIPPAGE_PERCENT}%`);
    }
  }
  
  calculate(context: SlippageContext): SlippageResult {
    const { price, side } = context;
    const warnings: string[] = [];
    
    // Boundary check: price must be positive
    const safePrice = Math.max(price, this.options.minPrice || MIN_PRICE);
    if (safePrice !== price) {
      warnings.push(`Price adjusted from ${price} to ${safePrice} (minimum)`);
    }
    
    // Calculate slippage
    const slippagePercent = Math.min(
      this.slippagePercent,
      this.options.maxSlippagePercent || MAX_SLIPPAGE_PERCENT
    );
    
    const slippagePrice = safePrice * (slippagePercent / 100);
    
    // Apply slippage direction
    const executionPrice = side === 'BUY' 
      ? safePrice + slippagePrice 
      : safePrice - slippagePrice;
    
    return {
      slippagePrice,
      slippagePercent,
      executionPrice: Math.max(executionPrice, this.options.minPrice || MIN_PRICE),
      model: this.name,
      warnings: warnings.length > 0 ? warnings : undefined,
      confidence: 0.5, // Low confidence for constant model
    };
  }
}

// ==================== VOLUME SHARE SLIPPAGE MODEL ====================

/**
 * Volume-based slippage model inspired by QuantConnect Lean
 * 
 * Formula: slippagePercent = volumeShare² × priceImpact
 * Where volumeShare = min(orderSize / barVolume, volumeLimit)
 * 
 * This model provides more realistic slippage for:
 * - Large orders relative to volume
 * - Low liquidity situations
 * - Market impact simulation
 */
export class VolumeShareSlippageModel implements ISlippageModel {
  readonly name = 'VolumeShareSlippageModel';
  
  constructor(
    private readonly config: {
      /** Maximum volume share to consider (default 2.5%) */
      volumeLimit?: number;
      /** Price impact coefficient (default 0.1) */
      priceImpact?: number;
      /** Minimum slippage percent (floor) */
      minSlippagePercent?: number;
      /** Maximum slippage percent (cap) */
      maxSlippagePercent?: number;
      /** Use order book depth if available */
      useOrderBookDepth?: boolean;
    } = {}
  ) {
    // Validate parameters
    const volumeLimit = config.volumeLimit ?? 0.025;
    if (volumeLimit <= 0 || volumeLimit > 1) {
      throw new Error('Volume limit must be between 0 and 1');
    }
    
    const priceImpact = config.priceImpact ?? 0.1;
    if (priceImpact < 0) {
      throw new Error('Price impact cannot be negative');
    }
  }
  
  calculate(context: SlippageContext): SlippageResult {
    const {
      price,
      side,
      quantity,
      volume24h,
      avgVolume,
      orderBookDepth,
    } = context;
    
    const warnings: string[] = [];
    const volumeLimit = this.config.volumeLimit ?? 0.025;
    const priceImpact = this.config.priceImpact ?? 0.1;
    const minSlippage = this.config.minSlippagePercent ?? 0.01; // 0.01% minimum
    const maxSlippage = this.config.maxSlippagePercent ?? MAX_SLIPPAGE_PERCENT;
    
    // Boundary check: price must be positive
    const safePrice = Math.max(price, MIN_PRICE);
    if (safePrice !== price) {
      warnings.push(`Price adjusted from ${price} to ${safePrice} (minimum)`);
    }
    
    // Boundary check: quantity must be positive
    const safeQuantity = Math.max(quantity, 0);
    if (safeQuantity !== quantity) {
      warnings.push(`Quantity adjusted from ${quantity} to ${safeQuantity} (minimum)`);
    }
    
    // Calculate effective volume
    let effectiveVolume: number;
    
    if (this.config.useOrderBookDepth && orderBookDepth && orderBookDepth.length > 0) {
      // Use order book depth for more accurate volume estimation
      effectiveVolume = this.calculateOrderBookVolume(orderBookDepth, side);
    } else if (volume24h && volume24h > 0) {
      // Use 24h volume (approximate for current bar)
      // Assume bar volume is roughly 1/288 of daily (5 min bars)
      effectiveVolume = volume24h / 288;
    } else if (avgVolume && avgVolume > 0) {
      effectiveVolume = avgVolume;
    } else {
      // No volume data - use default slippage with warning
      warnings.push('No volume data available, using minimum slippage');
      const result = new ConstantSlippageModel(minSlippage).calculate(context);
      result.warnings = warnings;
      result.model = this.name + ' (fallback)';
      return result;
    }
    
    // Boundary check: volume must be positive
    if (effectiveVolume <= 0) {
      warnings.push('Invalid volume, using minimum slippage');
      const result = new ConstantSlippageModel(minSlippage).calculate(context);
      result.warnings = warnings;
      result.model = this.name + ' (invalid volume)';
      return result;
    }
    
    // Calculate volume share (order size relative to volume)
    // Order value in base currency
    const orderValue = safeQuantity * safePrice;
    const volumeShare = Math.min(orderValue / effectiveVolume, volumeLimit);
    
    // Calculate slippage using Lean formula: slippagePercent = volumeShare² × priceImpact
    let slippagePercent = volumeShare * volumeShare * priceImpact * 100; // Convert to percent
    
    // Apply bounds
    slippagePercent = Math.max(minSlippage, Math.min(slippagePercent, maxSlippage));
    
    // Warn about high slippage
    if (slippagePercent > 1.0) {
      warnings.push(`High slippage detected: ${slippagePercent.toFixed(4)}%`);
    }
    
    const slippagePrice = safePrice * (slippagePercent / 100);
    
    // Apply slippage direction
    const executionPrice = side === 'BUY' 
      ? safePrice + slippagePrice 
      : safePrice - slippagePrice;
    
    // Calculate confidence based on data quality
    let confidence = 0.7;
    if (!volume24h && !avgVolume) confidence -= 0.2;
    if (!orderBookDepth) confidence -= 0.1;
    if (volumeShare >= volumeLimit * 0.8) confidence -= 0.2; // Near volume limit
    
    return {
      slippagePrice,
      slippagePercent,
      executionPrice: Math.max(executionPrice, MIN_PRICE),
      model: this.name,
      warnings: warnings.length > 0 ? warnings : undefined,
      confidence,
    };
  }
  
  /**
   * Calculate available volume from order book depth
   */
  private calculateOrderBookVolume(
    orderBook: Array<{ price: number; quantity: number }>,
    _side: 'BUY' | 'SELL'
  ): number {
    // For BUY orders, we need ask side liquidity
    // For SELL orders, we need bid side liquidity
    // Simplified: sum all available quantity
    return orderBook.reduce((sum, level) => sum + level.quantity, 0);
  }
}

// ==================== MARKET IMPACT SLIPPAGE MODEL ====================

/**
 * Advanced market impact model for institutional trading
 * 
 * Based on square-root model: impact = σ × √(Q/V)
 * Where:
 * - σ = volatility
 * - Q = order size
 * - V = average daily volume
 */
export class MarketImpactSlippageModel implements ISlippageModel {
  readonly name = 'MarketImpactSlippageModel';
  
  constructor(
    private readonly config: {
      /** Volatility annualization factor */
      volatilityFactor?: number;
      /** Maximum impact percent */
      maxImpactPercent?: number;
      /** Temporary impact fraction (default 0.5) */
      temporaryImpactFraction?: number;
      /** Use realized volatility if available */
      useRealizedVolatility?: boolean;
    } = {}
  ) {}
  
  calculate(context: SlippageContext): SlippageResult {
    const {
      price,
      side,
      quantity,
      volume24h,
      volatility,
    } = context;
    
    const warnings: string[] = [];
    const safePrice = Math.max(price, MIN_PRICE);
    const maxImpact = this.config.maxImpactPercent ?? MAX_SLIPPAGE_PERCENT;
    const tempImpact = this.config.temporaryImpactFraction ?? 0.5;
    
    // Need volatility and volume for this model
    if (!volatility || !volume24h) {
      warnings.push('Missing volatility or volume data, using fallback model');
      const result = new VolumeShareSlippageModel().calculate(context);
      result.warnings = warnings;
      result.model = this.name + ' (fallback)';
      return result;
    }
    
    // Boundary checks
    const safeVolatility = Math.max(0.001, Math.min(volatility, 1)); // 0.1% to 100%
    const safeVolume = Math.max(1, volume24h);
    const safeQuantity = Math.max(0, quantity);
    
    // Calculate order participation rate
    const orderValue = safeQuantity * safePrice;
    const participationRate = orderValue / safeVolume;
    
    // Market impact using square-root model
    // impact = σ × √(Q/V) × adjustment
    const annualVol = safeVolatility * Math.sqrt(252); // Annualize if daily vol
    const impactFactor = Math.sqrt(participationRate);
    
    let slippagePercent = annualVol * impactFactor * 100 * tempImpact;
    
    // Apply bounds
    slippagePercent = Math.max(0.01, Math.min(slippagePercent, maxImpact));
    
    // Warn about large orders
    if (participationRate > 0.01) { // > 1% of daily volume
      warnings.push(`Large order: ${((participationRate) * 100).toFixed(2)}% of daily volume`);
    }
    
    const slippagePrice = safePrice * (slippagePercent / 100);
    const executionPrice = side === 'BUY' 
      ? safePrice + slippagePrice 
      : safePrice - slippagePrice;
    
    return {
      slippagePrice,
      slippagePercent,
      executionPrice: Math.max(executionPrice, MIN_PRICE),
      model: this.name,
      warnings: warnings.length > 0 ? warnings : undefined,
      confidence: 0.8,
    };
  }
}

// ==================== ADAPTIVE SLIPPAGE MODEL ====================

/**
 * Adaptive slippage model that combines multiple factors:
 * - Base slippage from volume share
 * - Volatility adjustment
 * - Spread adjustment
 * - Time-of-day adjustment
 */
export class AdaptiveSlippageModel implements ISlippageModel {
  readonly name = 'AdaptiveSlippageModel';
  
  private readonly volumeShareModel: VolumeShareSlippageModel;
  private readonly constantModel: ConstantSlippageModel;
  
  constructor(
    private readonly config: {
      /** Base slippage model */
      baseSlippagePercent?: number;
      /** Volatility multiplier */
      volatilityMultiplier?: number;
      /** Spread multiplier */
      spreadMultiplier?: number;
      /** Maximum total slippage */
      maxSlippagePercent?: number;
    } = {}
  ) {
    this.volumeShareModel = new VolumeShareSlippageModel({
      minSlippagePercent: config.baseSlippagePercent ?? 0.02,
      maxSlippagePercent: config.maxSlippagePercent ?? MAX_SLIPPAGE_PERCENT,
    });
    
    this.constantModel = new ConstantSlippageModel(
      config.baseSlippagePercent ?? 0.05,
      { maxSlippagePercent: config.maxSlippagePercent }
    );
  }
  
  calculate(context: SlippageContext): SlippageResult {
    const { volatility, spread, timestamp } = context;
    const warnings: string[] = [];
    
    // Get base slippage from volume share model
    const baseResult = this.volumeShareModel.calculate(context);
    let slippagePercent = baseResult.slippagePercent;
    
    // Volatility adjustment
    if (volatility && volatility > 0.02) { // High volatility (>2%)
      const volMultiplier = this.config.volatilityMultiplier ?? 1.5;
      const volAdjustment = (volatility - 0.02) * volMultiplier * 100;
      slippagePercent += volAdjustment;
      warnings.push(`High volatility adjustment: +${volAdjustment.toFixed(4)}%`);
    }
    
    // Spread adjustment
    if (spread && spread > 0.001) { // Wide spread (>0.1%)
      const spreadMultiplier = this.config.spreadMultiplier ?? 0.5;
      const spreadAdjustment = spread * spreadMultiplier * 100;
      slippagePercent += spreadAdjustment;
      warnings.push(`Wide spread adjustment: +${spreadAdjustment.toFixed(4)}%`);
    }
    
    // Time-of-day adjustment (lower liquidity outside main hours)
    const hour = timestamp.getUTCHours();
    const isOffHours = hour < 8 || hour > 20; // Outside 8:00-20:00 UTC
    if (isOffHours) {
      slippagePercent *= 1.2; // 20% increase for off-hours
      warnings.push('Off-hours trading: slippage increased by 20%');
    }
    
    // Apply max cap
    const maxSlippage = this.config.maxSlippagePercent ?? MAX_SLIPPAGE_PERCENT;
    slippagePercent = Math.min(slippagePercent, maxSlippage);
    
    // Calculate final values
    const safePrice = Math.max(context.price, MIN_PRICE);
    const slippagePrice = safePrice * (slippagePercent / 100);
    const executionPrice = context.side === 'BUY' 
      ? safePrice + slippagePrice 
      : safePrice - slippagePrice;
    
    return {
      slippagePrice,
      slippagePercent,
      executionPrice: Math.max(executionPrice, MIN_PRICE),
      model: this.name,
      warnings: warnings.length > 0 ? warnings : undefined,
      confidence: 0.85,
    };
  }
}

// ==================== FACTORY ====================

export type SlippageModelType = 
  | 'constant' 
  | 'volume_share' 
  | 'market_impact' 
  | 'adaptive';

/**
 * Factory function to create slippage models
 */
export function createSlippageModel(
  type: SlippageModelType = 'adaptive',
  config?: Record<string, unknown>
): ISlippageModel {
  switch (type) {
    case 'constant':
      return new ConstantSlippageModel(
        config?.slippagePercent as number ?? DEFAULT_SLIPPAGE_PERCENT,
        config as { maxSlippagePercent?: number; minPrice?: number }
      );
    
    case 'volume_share':
      return new VolumeShareSlippageModel(config as {
        volumeLimit?: number;
        priceImpact?: number;
        minSlippagePercent?: number;
        maxSlippagePercent?: number;
        useOrderBookDepth?: boolean;
      });
    
    case 'market_impact':
      return new MarketImpactSlippageModel(config as {
        volatilityFactor?: number;
        maxImpactPercent?: number;
        temporaryImpactFraction?: number;
        useRealizedVolatility?: boolean;
      });
    
    case 'adaptive':
    default:
      return new AdaptiveSlippageModel(config as {
        baseSlippagePercent?: number;
        volatilityMultiplier?: number;
        spreadMultiplier?: number;
        maxSlippagePercent?: number;
      });
  }
}

/**
 * Quick slippage calculation helper
 */
export function calculateSlippage(
  context: SlippageContext,
  modelType: SlippageModelType = 'adaptive'
): SlippageResult {
  const model = createSlippageModel(modelType);
  return model.calculate(context);
}

// ==================== EXPORTS ====================

export {
  DEFAULT_SLIPPAGE_PERCENT,
  MAX_SLIPPAGE_PERCENT,
  MIN_PRICE,
};
