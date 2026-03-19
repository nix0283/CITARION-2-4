/**
 * HFT Microstructure Analyzer
 * 
 * Production-ready market microstructure analysis for high-frequency trading.
 * Provides order flow imbalance, liquidity scoring, spread analysis, and toxicity detection.
 * 
 * Features:
 * - Order Flow Imbalance (OFI) calculation
 * - Liquidity depth scoring
 * - Spread quality analysis
 * - Momentum signal detection
 * - VPIN-style toxicity scoring
 * - Aggressive flow tracking
 * 
 * @created 2025-01 - Task 1-d
 */

// ============================================================================
// TYPES
// ============================================================================

/**
 * Microstructure signals derived from orderbook analysis
 */
export interface MicrostructureSignals {
  /** Order flow imbalance: -1 (sell pressure) to 1 (buy pressure) */
  orderFlowImbalance: number;
  /** Liquidity score: 0 (illiquid) to 100 (highly liquid) */
  liquidityScore: number;
  /** Spread quality score: 0 (wide) to 100 (tight) */
  spreadScore: number;
  /** Momentum signal: -1 (down) to 1 (up) */
  momentumSignal: number;
  /** Toxicity score (VPIN-style): 0 (benign) to 100 (toxic) */
  toxicityScore: number;
  /** Ratio of bid volume to ask volume */
  bidAskRatio: number;
  /** Trade intensity (trades per second) */
  tradeIntensity: number;
  /** Ratio of aggressive buy trades (market buys) */
  aggressiveBuyRatio: number;
  /** Ratio of aggressive sell trades (market sells) */
  aggressiveSellRatio: number;
}

/**
 * Single level of the orderbook
 */
export interface OrderbookLevel {
  /** Price at this level */
  price: number;
  /** Quantity available at this price */
  quantity: number;
}

/**
 * Orderbook snapshot
 */
export interface Orderbook {
  /** Bid side (sorted descending by price) */
  bids: OrderbookLevel[];
  /** Ask side (sorted ascending by price) */
  asks: OrderbookLevel[];
  /** Timestamp of the snapshot (ms) */
  timestamp: number;
}

/**
 * Trade data for flow analysis
 */
export interface Trade {
  /** Trade ID */
  id: string;
  /** Trade price */
  price: number;
  /** Trade quantity */
  quantity: number;
  /** Trade side: 'buy' (aggressive) or 'sell' (aggressive) */
  side: 'buy' | 'sell';
  /** Timestamp (ms) */
  timestamp: number;
}

/**
 * Orderbook delta for OFI calculation
 */
interface OrderbookDelta {
  bidVolumeDelta: number;
  askVolumeDelta: number;
  bestBidDelta: number;
  bestAskDelta: number;
  timestamp: number;
}

/**
 * Configuration for the microstructure analyzer
 */
export interface MicrostructureConfig {
  /** Number of orderbook levels to analyze (default: 20) */
  depth: number;
  /** Window for momentum calculation in ms (default: 5000) */
  momentumWindowMs: number;
  /** Window for toxicity calculation in ms (default: 60000) */
  toxicityWindowMs: number;
  /** Number of volume buckets for VPIN (default: 50) */
  vpinBuckets: number;
  /** Maximum trades to keep in history (default: 1000) */
  maxTradeHistory: number;
  /** Decay factor for exponential moving average (default: 0.95) */
  emaDecay: number;
}

/**
 * Default configuration
 */
export const DEFAULT_MICROSTRUCTURE_CONFIG: MicrostructureConfig = {
  depth: 20,
  momentumWindowMs: 5000,
  toxicityWindowMs: 60000,
  vpinBuckets: 50,
  maxTradeHistory: 1000,
  emaDecay: 0.95,
};

// ============================================================================
// MARKET MICROSTRUCTURE ANALYZER
// ============================================================================

/**
 * Market Microstructure Analyzer
 * 
 * Analyzes orderbook and trade data to generate trading signals based on
 * market microstructure. Designed for low-latency HFT applications.
 * 
 * @example
 * ```typescript
 * const analyzer = new MarketMicrostructureAnalyzer();
 * 
 * // Update with orderbook
 * const signals = analyzer.analyzeOrderbook(orderbook);
 * 
 * // Update with trades
 * analyzer.updateTradeHistory(trade);
 * const flow = analyzer.getAggressiveFlow();
 * ```
 */
export class MarketMicrostructureAnalyzer {
  private config: MicrostructureConfig;
  
  /** Previous orderbook for delta calculation */
  private previousOrderbook: Orderbook | null = null;
  
  /** Orderbook delta history for OFI */
  private deltaHistory: OrderbookDelta[] = [];
  
  /** Trade history for flow analysis */
  private tradeHistory: Trade[] = [];
  
  /** Volume bucket for VPIN calculation */
  private volumeBuckets: Array<{ buyVolume: number; sellVolume: number; totalVolume: number }> = [];
  
  /** Current bucket volume target */
  private bucketVolumeTarget: number = 0;
  
  /** Current bucket accumulator */
  private currentBucket: { buyVolume: number; sellVolume: number; totalVolume: number } = {
    buyVolume: 0,
    sellVolume: 0,
    totalVolume: 0,
  };
  
  /** EMA of various metrics */
  private emaOFI: number = 0;
  private emaSpread: number = 0;
  private emaLiquidity: number = 0;
  
  /** Last calculated signals (cached) */
  private lastSignals: MicrostructureSignals | null = null;

  constructor(config: Partial<MicrostructureConfig> = {}) {
    this.config = { ...DEFAULT_MICROSTRUCTURE_CONFIG, ...config };
  }

  /**
   * Analyze an orderbook snapshot and generate microstructure signals
   * 
   * @param orderbook - The orderbook to analyze
   * @returns Microstructure signals
   */
  analyzeOrderbook(orderbook: Orderbook): MicrostructureSignals {
    // Validate orderbook
    if (!this.isValidOrderbook(orderbook)) {
      return this.getDefaultSignals();
    }

    // Calculate individual components
    const ofi = this.calculateOFI(orderbook);
    const liquidityScore = this.calculateLiquidityScore(orderbook);
    const spreadScore = this.calculateSpreadScore(orderbook);
    const momentum = this.calculateMomentum(orderbook);
    const toxicity = this.calculateToxicity(orderbook);

    // Calculate bid/ask ratio
    const bidAskRatio = this.calculateBidAskRatio(orderbook);

    // Get aggressive flow from trade history
    const flow = this.getAggressiveFlow();
    
    // Calculate trade intensity
    const tradeIntensity = this.calculateTradeIntensity();

    // Build signals object
    const signals: MicrostructureSignals = {
      orderFlowImbalance: this.clamp(ofi, -1, 1),
      liquidityScore: this.clamp(Math.round(liquidityScore), 0, 100),
      spreadScore: this.clamp(Math.round(spreadScore), 0, 100),
      momentumSignal: this.clamp(momentum, -1, 1),
      toxicityScore: this.clamp(Math.round(toxicity), 0, 100),
      bidAskRatio,
      tradeIntensity,
      aggressiveBuyRatio: flow.buyRatio,
      aggressiveSellRatio: flow.sellRatio,
    };

    // Store for caching
    this.lastSignals = signals;
    
    // Update previous orderbook
    this.previousOrderbook = orderbook;

    return signals;
  }

  /**
   * Calculate Order Flow Imbalance (OFI)
   * 
   * OFI measures the net order flow pressure based on changes in the orderbook.
   * Positive values indicate buy pressure, negative values indicate sell pressure.
   * 
   * @param orderbook - Current orderbook
   * @returns OFI value (-1 to 1)
   */
  private calculateOFI(orderbook: Orderbook): number {
    if (!this.previousOrderbook) {
      // Initialize EMA with current imbalance
      const imbalance = this.calculateStaticImbalance(orderbook);
      this.emaOFI = imbalance;
      return imbalance;
    }

    // Calculate bid volume changes
    const bidVolumeDelta = this.calculateVolumeDelta(
      this.previousOrderbook.bids,
      orderbook.bids,
      'bid'
    );

    // Calculate ask volume changes
    const askVolumeDelta = this.calculateVolumeDelta(
      this.previousOrderbook.asks,
      orderbook.asks,
      'ask'
    );

    // Store delta
    const delta: OrderbookDelta = {
      bidVolumeDelta,
      askVolumeDelta,
      bestBidDelta: orderbook.bids[0]?.price - (this.previousOrderbook.bids[0]?.price ?? 0),
      bestAskDelta: orderbook.asks[0]?.price - (this.previousOrderbook.asks[0]?.price ?? 0),
      timestamp: orderbook.timestamp,
    };
    this.deltaHistory.push(delta);

    // Keep only recent deltas
    const cutoffTime = orderbook.timestamp - this.config.momentumWindowMs;
    this.deltaHistory = this.deltaHistory.filter(d => d.timestamp >= cutoffTime);

    // Calculate OFI as cumulative delta
    const cumulativeBidDelta = this.deltaHistory.reduce((sum, d) => sum + d.bidVolumeDelta, 0);
    const cumulativeAskDelta = this.deltaHistory.reduce((sum, d) => sum + d.askVolumeDelta, 0);

    // Normalize by total volume
    const totalVolume = Math.abs(cumulativeBidDelta) + Math.abs(cumulativeAskDelta);
    if (totalVolume === 0) {
      return this.emaOFI;
    }

    // OFI: positive = buy pressure, negative = sell pressure
    const ofi = (cumulativeBidDelta - cumulativeAskDelta) / totalVolume;

    // Apply EMA smoothing
    this.emaOFI = this.config.emaDecay * this.emaOFI + (1 - this.config.emaDecay) * ofi;

    return this.emaOFI;
  }

  /**
   * Calculate volume delta between two orderbook sides
   */
  private calculateVolumeDelta(
    prevLevels: OrderbookLevel[],
    currLevels: OrderbookLevel[],
    side: 'bid' | 'ask'
  ): number {
    const prevMap = new Map(prevLevels.map(l => [l.price, l.quantity]));
    let delta = 0;

    for (const level of currLevels) {
      const prevQty = prevMap.get(level.price) ?? 0;
      delta += level.quantity - prevQty;
    }

    // For bids, adding volume is positive (buy pressure)
    // For asks, adding volume is negative (sell pressure)
    return side === 'bid' ? delta : -delta;
  }

  /**
   * Calculate static imbalance from current orderbook
   */
  private calculateStaticImbalance(orderbook: Orderbook): number {
    const bids = orderbook.bids.slice(0, this.config.depth);
    const asks = orderbook.asks.slice(0, this.config.depth);

    const bidVolume = bids.reduce((sum, l) => sum + l.quantity, 0);
    const askVolume = asks.reduce((sum, l) => sum + l.quantity, 0);

    const total = bidVolume + askVolume;
    if (total === 0) return 0;

    return (bidVolume - askVolume) / total;
  }

  /**
   * Calculate liquidity score based on orderbook depth
   * 
   * Higher scores indicate more liquidity available at the top of the book.
   * 
   * @param orderbook - Current orderbook
   * @returns Liquidity score (0-100)
   */
  private calculateLiquidityScore(orderbook: Orderbook): number {
    const bids = orderbook.bids.slice(0, this.config.depth);
    const asks = orderbook.asks.slice(0, this.config.depth);

    if (bids.length === 0 || asks.length === 0) return 0;

    // Calculate total volume at top levels
    const bidVolume = bids.reduce((sum, l) => sum + l.quantity, 0);
    const askVolume = asks.reduce((sum, l) => sum + l.quantity, 0);
    const totalVolume = bidVolume + askVolume;

    // Calculate volume-weighted price distance from mid
    const midPrice = (bids[0].price + asks[0].price) / 2;
    
    let bidValue = 0;
    let bidVolumeWeighted = 0;
    for (const level of bids) {
      const priceDistance = (midPrice - level.price) / midPrice;
      bidValue += level.quantity * (1 - priceDistance);
      bidVolumeWeighted += level.quantity;
    }

    let askValue = 0;
    let askVolumeWeighted = 0;
    for (const level of asks) {
      const priceDistance = (level.price - midPrice) / midPrice;
      askValue += level.quantity * (1 - priceDistance);
      askVolumeWeighted += level.quantity;
    }

    const totalValue = bidValue + askValue;
    const avgVolumeWeighted = (bidVolumeWeighted + askVolumeWeighted) / 2;

    // Normalize score (higher is better)
    // Use a logarithmic scale to prevent extreme values
    const volumeScore = Math.log10(totalVolume + 1) * 10;
    const depthScore = Math.min(100, (totalValue / (avgVolumeWeighted + 1)) * 50);

    const score = (volumeScore + depthScore) / 2;

    // Apply EMA smoothing
    this.emaLiquidity = this.config.emaDecay * this.emaLiquidity + (1 - this.config.emaDecay) * score;

    return this.emaLiquidity;
  }

  /**
   * Calculate spread quality score
   * 
   * Higher scores indicate tighter spreads (better for market making).
   * 
   * @param orderbook - Current orderbook
   * @returns Spread score (0-100)
   */
  private calculateSpreadScore(orderbook: Orderbook): number {
    if (orderbook.bids.length === 0 || orderbook.asks.length === 0) return 0;

    const bestBid = orderbook.bids[0].price;
    const bestAsk = orderbook.asks[0].price;
    const midPrice = (bestBid + bestAsk) / 2;

    if (midPrice === 0) return 0;

    // Calculate spread as percentage of mid price
    const spreadPercent = ((bestAsk - bestBid) / midPrice) * 100;

    // Score inversely proportional to spread
    // 0.01% spread = 100, 0.1% spread = 50, 1% spread = 0
    const score = Math.max(0, 100 * Math.exp(-10 * spreadPercent));

    // Apply EMA smoothing
    this.emaSpread = this.config.emaDecay * this.emaSpread + (1 - this.config.emaDecay) * score;

    return this.emaSpread;
  }

  /**
   * Calculate momentum signal based on price changes
   * 
   * @param orderbook - Current orderbook
   * @returns Momentum signal (-1 to 1)
   */
  private calculateMomentum(orderbook: Orderbook): number {
    if (this.deltaHistory.length < 2) return 0;

    // Calculate price momentum from best bid/ask changes
    const recentDeltas = this.deltaHistory.slice(-10);
    
    let priceMomentum = 0;
    for (const delta of recentDeltas) {
      priceMomentum += delta.bestBidDelta + delta.bestAskDelta;
    }

    // Normalize by current spread
    const spread = orderbook.asks[0].price - orderbook.bids[0].price;
    if (spread === 0) return 0;

    const normalizedMomentum = priceMomentum / (spread * recentDeltas.length);

    return this.clamp(normalizedMomentum * 10, -1, 1);
  }

  /**
   * Calculate VPIN-style toxicity score
   * 
   * Higher values indicate order flow is more likely to move the market
   * (higher probability of informed trading).
   * 
   * @param orderbook - Current orderbook
   * @returns Toxicity score (0-100)
   */
  private calculateToxicity(orderbook: Orderbook): number {
    // VPIN (Volume-synchronized Probability of Informed Trading)
    // Based on the imbalance between buy and sell volume in equal-volume buckets
    
    if (this.volumeBuckets.length === 0) {
      return 0;
    }

    // Calculate order imbalance for each bucket
    const imbalances = this.volumeBuckets.map(bucket => {
      const total = bucket.totalVolume;
      if (total === 0) return 0;
      return Math.abs(bucket.buyVolume - bucket.sellVolume) / total;
    });

    // Average imbalance across buckets
    const avgImbalance = imbalances.reduce((sum, i) => sum + i, 0) / imbalances.length;

    // Convert to score (0-100)
    return avgImbalance * 100;
  }

  /**
   * Calculate bid/ask volume ratio
   */
  private calculateBidAskRatio(orderbook: Orderbook): number {
    const bids = orderbook.bids.slice(0, this.config.depth);
    const asks = orderbook.asks.slice(0, this.config.depth);

    const bidVolume = bids.reduce((sum, l) => sum + l.quantity, 0);
    const askVolume = asks.reduce((sum, l) => sum + l.quantity, 0);

    if (askVolume === 0) return bidVolume > 0 ? Infinity : 1;
    return bidVolume / askVolume;
  }

  /**
   * Update trade history for flow analysis
   * 
   * @param trade - Trade to record
   */
  updateTradeHistory(trade: Trade): void {
    // Add to trade history
    this.tradeHistory.push(trade);

    // Trim old trades
    if (this.tradeHistory.length > this.config.maxTradeHistory) {
      this.tradeHistory = this.tradeHistory.slice(-this.config.maxTradeHistory);
    }

    // Update volume bucket for VPIN
    this.updateVolumeBucket(trade);
  }

  /**
   * Update volume bucket for VPIN calculation
   */
  private updateVolumeBucket(trade: Trade): void {
    // Add trade to current bucket
    if (trade.side === 'buy') {
      this.currentBucket.buyVolume += trade.quantity;
    } else {
      this.currentBucket.sellVolume += trade.quantity;
    }
    this.currentBucket.totalVolume += trade.quantity;

    // Initialize bucket volume target from first trades
    if (this.bucketVolumeTarget === 0 && this.tradeHistory.length >= 100) {
      const totalVolume = this.tradeHistory.reduce((sum, t) => sum + t.quantity, 0);
      this.bucketVolumeTarget = totalVolume / this.config.vpinBuckets;
    }

    // Check if bucket is full
    if (this.bucketVolumeTarget > 0 && this.currentBucket.totalVolume >= this.bucketVolumeTarget) {
      this.volumeBuckets.push({ ...this.currentBucket });
      
      // Reset current bucket
      this.currentBucket = { buyVolume: 0, sellVolume: 0, totalVolume: 0 };

      // Trim old buckets
      if (this.volumeBuckets.length > this.config.vpinBuckets) {
        this.volumeBuckets = this.volumeBuckets.slice(-this.config.vpinBuckets);
      }
    }
  }

  /**
   * Get aggressive flow ratios from trade history
   * 
   * @returns Object with buy and sell ratios
   */
  getAggressiveFlow(): { buyRatio: number; sellRatio: number } {
    if (this.tradeHistory.length === 0) {
      return { buyRatio: 0.5, sellRatio: 0.5 };
    }

    const buyVolume = this.tradeHistory
      .filter(t => t.side === 'buy')
      .reduce((sum, t) => sum + t.quantity, 0);

    const sellVolume = this.tradeHistory
      .filter(t => t.side === 'sell')
      .reduce((sum, t) => sum + t.quantity, 0);

    const total = buyVolume + sellVolume;
    if (total === 0) {
      return { buyRatio: 0.5, sellRatio: 0.5 };
    }

    return {
      buyRatio: buyVolume / total,
      sellRatio: sellVolume / total,
    };
  }

  /**
   * Calculate trade intensity (trades per second)
   */
  private calculateTradeIntensity(): number {
    if (this.tradeHistory.length < 2) return 0;

    const now = Date.now();
    const windowMs = 1000; // 1 second window
    
    const recentTrades = this.tradeHistory.filter(t => t.timestamp >= now - windowMs);
    
    return recentTrades.length;
  }

  /**
   * Validate orderbook structure
   */
  private isValidOrderbook(orderbook: Orderbook): boolean {
    return (
      orderbook !== null &&
      typeof orderbook === 'object' &&
      Array.isArray(orderbook.bids) &&
      Array.isArray(orderbook.asks) &&
      orderbook.bids.length > 0 &&
      orderbook.asks.length > 0 &&
      typeof orderbook.timestamp === 'number'
    );
  }

  /**
   * Get default signals when orderbook is invalid
   */
  private getDefaultSignals(): MicrostructureSignals {
    return {
      orderFlowImbalance: 0,
      liquidityScore: 0,
      spreadScore: 0,
      momentumSignal: 0,
      toxicityScore: 0,
      bidAskRatio: 1,
      tradeIntensity: 0,
      aggressiveBuyRatio: 0.5,
      aggressiveSellRatio: 0.5,
    };
  }

  /**
   * Clamp a value to a range
   */
  private clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  /**
   * Get last calculated signals (cached)
   */
  getLastSignals(): MicrostructureSignals | null {
    return this.lastSignals;
  }

  /**
   * Get trade history
   */
  getTradeHistory(): Trade[] {
    return [...this.tradeHistory];
  }

  /**
   * Get volume buckets for VPIN
   */
  getVolumeBuckets(): Array<{ buyVolume: number; sellVolume: number; totalVolume: number }> {
    return [...this.volumeBuckets];
  }

  /**
   * Clear all history (for symbol change or reset)
   */
  reset(): void {
    this.previousOrderbook = null;
    this.deltaHistory = [];
    this.tradeHistory = [];
    this.volumeBuckets = [];
    this.currentBucket = { buyVolume: 0, sellVolume: 0, totalVolume: 0 };
    this.bucketVolumeTarget = 0;
    this.emaOFI = 0;
    this.emaSpread = 0;
    this.emaLiquidity = 0;
    this.lastSignals = null;
  }

  /**
   * Get analyzer statistics
   */
  getStats(): {
    tradeCount: number;
    bucketCount: number;
    deltaCount: number;
    hasPreviousOrderbook: boolean;
  } {
    return {
      tradeCount: this.tradeHistory.length,
      bucketCount: this.volumeBuckets.length,
      deltaCount: this.deltaHistory.length,
      hasPreviousOrderbook: this.previousOrderbook !== null,
    };
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default MarketMicrostructureAnalyzer;
