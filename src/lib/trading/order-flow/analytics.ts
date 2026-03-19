/**
 * Order Flow Analytics - Institutional Grade L3 Market Data Analysis
 * 
 * Production-ready order flow analytics for CITARION trading platform.
 * Used by hedge funds for real-time liquidity detection, VPIN calculation,
 * order flow imbalance analysis, and execution quality metrics.
 * 
 * Features:
 * - Real liquidity detection with fake wall identification
 * - VPIN (Volume-synchronized Probability of Informed Trading)
 * - Order Flow Imbalance (OFI) with EMA smoothing
 * - Trade classification (aggressive vs passive)
 * - Execution quality and slippage estimation
 * - Iceberg and hidden order detection
 * 
 * @created 2025-01 - Task ID: 2 - Order Flow Analytics
 * @module lib/trading/order-flow/analytics
 */

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

/**
 * Single level in the order book
 */
export interface OrderBookLevel {
  /** Price at this level */
  price: number;
  /** Size/quantity at this level */
  size: number;
  /** Number of orders at this level */
  orders: number;
  /** Last update timestamp (ms) */
  lastUpdate: number;
  /** Number of updates in the last second (for fake wall detection) */
  updateCount: number;
}

/**
 * Order book snapshot
 */
export interface OrderBookSnapshot {
  /** Bid side (sorted descending by price) */
  bids: OrderBookLevel[];
  /** Ask side (sorted ascending by price) */
  asks: OrderBookLevel[];
  /** Snapshot timestamp (ms) */
  timestamp: number;
  /** Sequence number for ordering */
  sequence: number;
}

/**
 * Trade data
 */
export interface Trade {
  /** Trade price */
  price: number;
  /** Trade size */
  size: number;
  /** Trade side */
  side: 'BUY' | 'SELL';
  /** Trade timestamp (ms) */
  timestamp: number;
  /** Who initiated the trade */
  aggressor: 'BUYER' | 'SELLER';
}

/**
 * Liquidity wall (potential support/resistance)
 */
export interface LiquidityWall {
  /** Price level of the wall */
  price: number;
  /** Size at this level */
  size: number;
  /** Side of the order book */
  side: 'BID' | 'ASK';
  /** Whether this is detected as a fake wall */
  isFake: boolean;
  /** Detection confidence (0-1) */
  confidence: number;
}

/**
 * Hidden liquidity estimate
 */
export interface HiddenLiquidity {
  /** Estimated hidden liquidity */
  estimated: number;
  /** Estimation confidence (0-1) */
  confidence: number;
}

/**
 * Liquidity analysis result
 */
export interface LiquidityAnalysis {
  /** Total bid liquidity within depth */
  bidLiquidity: number;
  /** Total ask liquidity within depth */
  askLiquidity: number;
  /** Order book imbalance (-1 to 1) */
  imbalance: number;
  /** Detected liquidity walls */
  walls: LiquidityWall[];
  /** Hidden liquidity estimate */
  hiddenLiquidity: HiddenLiquidity;
  /** Effective spread */
  effectiveSpread: number;
  /** Mid price */
  midPrice: number;
  /** Bid volume weighted price */
  bidVWAP: number;
  /** Ask volume weighted price */
  askVWAP: number;
  /** Spread as percentage of mid */
  spreadPercent: number;
  /** Liquidity score (0-100) */
  liquidityScore: number;
}

/**
 * VPIN bucket for volume-synchronized analysis
 */
export interface VPINBucket {
  /** Buy volume in this bucket */
  buyVolume: number;
  /** Sell volume in this bucket */
  sellVolume: number;
  /** Total volume in this bucket */
  totalVolume: number;
  /** Order flow imbalance for this bucket */
  imbalance: number;
  /** Bucket start time */
  startTime: number;
  /** Bucket end time */
  endTime: number;
}

/**
 * VPIN metrics result
 */
export interface VPINMetrics {
  /** VPIN value (0-1), probability of informed trading */
  vpin: number;
  /** Toxicity score (0-1) */
  toxicity: number;
  /** Order flow imbalance (-1 to 1) */
  orderFlowImbalance: number;
  /** Whether volume synchronization is active */
  volumeSynched: boolean;
  /** Size of each volume bucket */
  bucketSize: number;
  /** Number of buckets analyzed */
  bucketsAnalyzed: number;
  /** Informed flow estimate (0-1) */
  informedFlowEstimate: number;
  /** Adverse selection risk (0-1) */
  adverseSelectionRisk: number;
}

/**
 * Execution recommendation
 */
export interface ExecutionRecommendation {
  /** Recommended execution strategy */
  strategy: 'AGGRESSIVE' | 'PASSIVE' | 'TWAP' | 'VWAP' | 'ICEBERG' | 'WAIT';
  /** Execution urgency level */
  urgency: 'LOW' | 'MEDIUM' | 'HIGH';
  /** Maximum participation rate (% of market volume) */
  maxParticipation: number;
  /** Estimated slippage in basis points */
  estimatedSlippage: number;
  /** Estimated execution time in ms */
  estimatedTime: number;
  /** Reason for recommendation */
  reason: string;
  /** Confidence in recommendation (0-1) */
  confidence: number;
}

/**
 * Aggressive flow analysis result
 */
export interface AggressiveFlowResult {
  /** Ratio of aggressive buy volume */
  buyRatio: number;
  /** Ratio of aggressive sell volume */
  sellRatio: number;
  /** Total volume in window */
  totalVolume: number;
  /** Number of aggressive buy trades */
  buyTrades: number;
  /** Number of aggressive sell trades */
  sellTrades: number;
  /** Average buy trade size */
  avgBuySize: number;
  /** Average sell trade size */
  avgSellSize: number;
}

/**
 * Price movement prediction
 */
export interface PriceMovementPrediction {
  /** Predicted direction */
  direction: 'UP' | 'DOWN' | 'NEUTRAL';
  /** Prediction probability (0-1) */
  probability: number;
  /** Prediction confidence (0-1) */
  confidence: number;
  /** Expected price change (basis points) */
  expectedMoveBps: number;
  /** Time horizon for prediction (ms) */
  horizon: number;
}

/**
 * Configuration for OrderFlowAnalyzer
 */
export interface OrderFlowAnalyzerConfig {
  /** Maximum order book snapshots to store */
  maxBookSnapshots: number;
  /** Maximum trades to store */
  maxTrades: number;
  /** Volume bucket size for VPIN */
  vpinBucketSize: number;
  /** EMA decay factor */
  emaDecay: number;
  /** Fake wall refresh rate threshold (updates per second) */
  fakeWallThreshold: number;
  /** Minimum volume for wall detection */
  minWallVolume: number;
  /** Depth percentage for liquidity analysis */
  depthPercent: number;
  /** Number of VPIN buckets */
  vpinBucketCount: number;
}

/**
 * Default configuration
 */
export const DEFAULT_ORDER_FLOW_CONFIG: OrderFlowAnalyzerConfig = {
  maxBookSnapshots: 1000,
  maxTrades: 10000,
  vpinBucketSize: 0,
  emaDecay: 0.94,
  fakeWallThreshold: 10,
  minWallVolume: 100,
  depthPercent: 0.5,
  vpinBucketCount: 50,
};

// ============================================================================
// CIRCULAR BUFFER IMPLEMENTATION
// ============================================================================

/**
 * Generic circular buffer for efficient fixed-size storage
 * 
 * @typeParam T - Type of elements stored in the buffer
 */
class CircularBuffer<T> {
  private buffer: T[];
  private head: number = 0;
  private tail: number = 0;
  private count: number = 0;
  private readonly capacity: number;

  constructor(capacity: number) {
    this.capacity = Math.max(1, capacity);
    this.buffer = new Array<T>(this.capacity);
  }

  /**
   * Add an item to the buffer
   */
  push(item: T): void {
    this.buffer[this.tail] = item;
    this.tail = (this.tail + 1) % this.capacity;
    if (this.count < this.capacity) {
      this.count++;
    } else {
      this.head = (this.head + 1) % this.capacity;
    }
  }

  /**
   * Get all items in order (oldest to newest)
   */
  toArray(): T[] {
    const result: T[] = [];
    for (let i = 0; i < this.count; i++) {
      const index = (this.head + i) % this.capacity;
      result.push(this.buffer[index] as T);
    }
    return result;
  }

  /**
   * Get the most recent N items
   */
  getRecent(n: number): T[] {
    const items = this.toArray();
    return items.slice(-n);
  }

  /**
   * Get count of items
   */
  get length(): number {
    return this.count;
  }

  /**
   * Check if buffer is empty
   */
  isEmpty(): boolean {
    return this.count === 0;
  }

  /**
   * Get the last item without removing
   */
  last(): T | undefined {
    if (this.count === 0) return undefined;
    const index = (this.tail - 1 + this.capacity) % this.capacity;
    return this.buffer[index];
  }

  /**
   * Get the first item without removing
   */
  first(): T | undefined {
    if (this.count === 0) return undefined;
    return this.buffer[this.head];
  }

  /**
   * Clear the buffer
   */
  clear(): void {
    this.head = 0;
    this.tail = 0;
    this.count = 0;
    this.buffer = new Array<T>(this.capacity);
  }
}

// ============================================================================
// ORDER FLOW ANALYZER
// ============================================================================

/**
 * Order Flow Analyzer
 * 
 * Institutional-grade order flow analysis for detecting market manipulation,
 * informed trading, and optimal execution strategies.
 * 
 * @example
 * ```typescript
 * const analyzer = new OrderFlowAnalyzer();
 * 
 * // Update with order book data
 * analyzer.updateOrderBook(snapshot);
 * 
 * // Record trades
 * analyzer.recordTrade(trade);
 * 
 * // Analyze liquidity
 * const liquidity = analyzer.analyzeLiquidity();
 * 
 * // Calculate VPIN
 * const vpin = analyzer.calculateVPIN();
 * 
 * // Get execution recommendation
 * const recommendation = analyzer.getExecutionRecommendation('BUY', 1000, 'HIGH');
 * ```
 */
export class OrderFlowAnalyzer {
  private config: OrderFlowAnalyzerConfig;
  
  /** Order book history */
  private orderBookHistory: CircularBuffer<OrderBookSnapshot>;
  
  /** Trade history */
  private tradeHistory: CircularBuffer<Trade>;
  
  /** VPIN buckets */
  private vpinBuckets: VPINBucket[] = [];
  
  /** Current VPIN bucket accumulator */
  private currentBucket: VPINBucket;
  
  /** Target volume per bucket (auto-calculated) */
  private bucketVolumeTarget: number = 0;
  
  /** EMA of order flow imbalance */
  private emaOFI: number = 0;
  
  /** EMA of spread */
  private emaSpread: number = 0;
  
  /** Previous order book for delta calculation */
  private previousBook: OrderBookSnapshot | null = null;
  
  /** Level update tracking for fake wall detection */
  private levelUpdates: Map<string, { count: number; firstUpdate: number }> = new Map();

  constructor(config: Partial<OrderFlowAnalyzerConfig> = {}) {
    this.config = { ...DEFAULT_ORDER_FLOW_CONFIG, ...config };
    this.orderBookHistory = new CircularBuffer<OrderBookSnapshot>(this.config.maxBookSnapshots);
    this.tradeHistory = new CircularBuffer<Trade>(this.config.maxTrades);
    this.currentBucket = this.createEmptyBucket();
  }

  /**
   * Create an empty VPIN bucket
   */
  private createEmptyBucket(): VPINBucket {
    return {
      buyVolume: 0,
      sellVolume: 0,
      totalVolume: 0,
      imbalance: 0,
      startTime: Date.now(),
      endTime: Date.now(),
    };
  }

  /**
   * Update the order book with a new snapshot
   * 
   * @param snapshot - The order book snapshot
   */
  updateOrderBook(snapshot: OrderBookSnapshot): void {
    // Track level updates for fake wall detection
    this.trackLevelUpdates(snapshot);
    
    // Calculate delta from previous book
    if (this.previousBook) {
      this.calculateOFIDelta(this.previousBook, snapshot);
    }
    
    // Store in history
    this.orderBookHistory.push(snapshot);
    this.previousBook = snapshot;
  }

  /**
   * Track level updates for fake wall detection
   */
  private trackLevelUpdates(snapshot: OrderBookSnapshot): void {
    const now = Date.now();
    const windowMs = 1000; // 1 second window
    
    // Clean old entries
    for (const [key, value] of this.levelUpdates.entries()) {
      if (now - value.firstUpdate > windowMs) {
        this.levelUpdates.delete(key);
      }
    }
    
    // Track bid updates
    for (const level of snapshot.bids) {
      const key = `BID_${level.price}`;
      const existing = this.levelUpdates.get(key);
      if (existing) {
        existing.count++;
      } else {
        this.levelUpdates.set(key, { count: 1, firstUpdate: now });
      }
    }
    
    // Track ask updates
    for (const level of snapshot.asks) {
      const key = `ASK_${level.price}`;
      const existing = this.levelUpdates.get(key);
      if (existing) {
        existing.count++;
      } else {
        this.levelUpdates.set(key, { count: 1, firstUpdate: now });
      }
    }
  }

  /**
   * Calculate order flow imbalance delta between two order books
   */
  private calculateOFIDelta(prev: OrderBookSnapshot, curr: OrderBookSnapshot): void {
    // Calculate bid volume changes
    const prevBidMap = new Map(prev.bids.map(l => [l.price, l.size]));
    let bidDelta = 0;
    
    for (const level of curr.bids) {
      const prevSize = prevBidMap.get(level.price) ?? 0;
      bidDelta += level.size - prevSize;
    }
    
    // Calculate ask volume changes
    const prevAskMap = new Map(prev.asks.map(l => [l.price, l.size]));
    let askDelta = 0;
    
    for (const level of curr.asks) {
      const prevSize = prevAskMap.get(level.price) ?? 0;
      askDelta += level.size - prevSize;
    }
    
    // Calculate OFI
    const totalDelta = Math.abs(bidDelta) + Math.abs(askDelta);
    if (totalDelta > 0) {
      const ofi = (bidDelta - askDelta) / totalDelta;
      this.emaOFI = this.config.emaDecay * this.emaOFI + (1 - this.config.emaDecay) * ofi;
    }
  }

  /**
   * Record a trade for flow analysis
   * 
   * @param trade - The trade to record
   */
  recordTrade(trade: Trade): void {
    this.tradeHistory.push(trade);
    this.updateVPINBucket(trade);
  }

  /**
   * Update VPIN bucket with trade data
   */
  private updateVPINBucket(trade: Trade): void {
    // Add trade to current bucket
    if (trade.aggressor === 'BUYER') {
      this.currentBucket.buyVolume += trade.size;
    } else {
      this.currentBucket.sellVolume += trade.size;
    }
    this.currentBucket.totalVolume += trade.size;
    this.currentBucket.endTime = trade.timestamp;
    
    // Calculate bucket imbalance
    if (this.currentBucket.totalVolume > 0) {
      this.currentBucket.imbalance = Math.abs(
        this.currentBucket.buyVolume - this.currentBucket.sellVolume
      ) / this.currentBucket.totalVolume;
    }
    
    // Initialize bucket volume target from recent trades
    if (this.bucketVolumeTarget === 0 && this.tradeHistory.length >= 100) {
      const trades = this.tradeHistory.toArray();
      const totalVolume = trades.reduce((sum, t) => sum + t.size, 0);
      this.bucketVolumeTarget = totalVolume / this.config.vpinBucketCount;
    }
    
    // Check if bucket is full
    if (this.bucketVolumeTarget > 0 && this.currentBucket.totalVolume >= this.bucketVolumeTarget) {
      this.vpinBuckets.push({ ...this.currentBucket });
      this.currentBucket = this.createEmptyBucket();
      this.currentBucket.startTime = trade.timestamp;
      
      // Trim old buckets
      if (this.vpinBuckets.length > this.config.vpinBucketCount) {
        this.vpinBuckets = this.vpinBuckets.slice(-this.config.vpinBucketCount);
      }
    }
  }

  /**
   * Analyze liquidity in the order book
   * 
   * @param depthPercent - Percentage depth to analyze (default from config)
   * @returns Liquidity analysis result
   */
  analyzeLiquidity(depthPercent?: number): LiquidityAnalysis {
    const depth = depthPercent ?? this.config.depthPercent;
    const book = this.orderBookHistory.last();
    
    if (!book || book.bids.length === 0 || book.asks.length === 0) {
      return this.getDefaultLiquidityAnalysis();
    }
    
    const bestBid = book.bids[0]!.price;
    const bestAsk = book.asks[0]!.price;
    const midPrice = (bestBid + bestAsk) / 2;
    const spread = bestAsk - bestBid;
    const spreadPercent = midPrice > 0 ? (spread / midPrice) * 100 : 0;
    
    // Calculate depth range
    const priceRange = midPrice * (depth / 100);
    const bidLimit = midPrice - priceRange;
    const askLimit = midPrice + priceRange;
    
    // Filter levels within depth
    const bidsInRange = book.bids.filter(l => l.price >= bidLimit);
    const asksInRange = book.asks.filter(l => l.price <= askLimit);
    
    // Calculate total liquidity
    const bidLiquidity = bidsInRange.reduce((sum, l) => sum + l.size, 0);
    const askLiquidity = asksInRange.reduce((sum, l) => sum + l.size, 0);
    const totalLiquidity = bidLiquidity + askLiquidity;
    
    // Calculate imbalance
    const imbalance = totalLiquidity > 0 
      ? (bidLiquidity - askLiquidity) / totalLiquidity 
      : 0;
    
    // Detect walls
    const walls = this.detectWalls(bidsInRange, asksInRange, totalLiquidity);
    
    // Detect hidden liquidity
    const hiddenLiquidity = this.detectHiddenLiquidity(book);
    
    // Calculate VWAP for each side
    let bidVWAP = 0;
    let bidTotalSize = 0;
    for (const level of bidsInRange) {
      bidVWAP += level.price * level.size;
      bidTotalSize += level.size;
    }
    bidVWAP = bidTotalSize > 0 ? bidVWAP / bidTotalSize : bestBid;
    
    let askVWAP = 0;
    let askTotalSize = 0;
    for (const level of asksInRange) {
      askVWAP += level.price * level.size;
      askTotalSize += level.size;
    }
    askVWAP = askTotalSize > 0 ? askVWAP / askTotalSize : bestAsk;
    
    // Calculate liquidity score
    const liquidityScore = this.calculateLiquidityScore(
      totalLiquidity,
      spreadPercent,
      walls.length
    );
    
    return {
      bidLiquidity,
      askLiquidity,
      imbalance,
      walls,
      hiddenLiquidity,
      effectiveSpread: spread,
      midPrice,
      bidVWAP,
      askVWAP,
      spreadPercent,
      liquidityScore,
    };
  }

  /**
   * Detect liquidity walls (large orders at price levels)
   */
  private detectWalls(
    bids: OrderBookLevel[],
    asks: OrderBookLevel[],
    totalLiquidity: number
  ): LiquidityWall[] {
    const walls: LiquidityWall[] = [];
    const wallThreshold = totalLiquidity * 0.1; // 10% of total liquidity
    
    // Check bids for walls
    for (const level of bids) {
      if (level.size >= wallThreshold && level.size >= this.config.minWallVolume) {
        const fakeDetection = this.detectFakeWall('BID', level.price);
        walls.push({
          price: level.price,
          size: level.size,
          side: 'BID',
          isFake: fakeDetection.isFake,
          confidence: fakeDetection.confidence,
        });
      }
    }
    
    // Check asks for walls
    for (const level of asks) {
      if (level.size >= wallThreshold && level.size >= this.config.minWallVolume) {
        const fakeDetection = this.detectFakeWall('ASK', level.price);
        walls.push({
          price: level.price,
          size: level.size,
          side: 'ASK',
          isFake: fakeDetection.isFake,
          confidence: fakeDetection.confidence,
        });
      }
    }
    
    return walls.sort((a, b) => b.size - a.size);
  }

  /**
   * Detect fake walls (high refresh rate orders)
   * 
   * @param side - Side of the order book
   * @param price - Price level to check
   * @returns Detection result
   */
  private detectFakeWall(side: 'BID' | 'ASK', price: number): { isFake: boolean; confidence: number } {
    const key = `${side}_${price}`;
    const updates = this.levelUpdates.get(key);
    
    if (!updates) {
      return { isFake: false, confidence: 0 };
    }
    
    // Calculate updates per second
    const elapsed = (Date.now() - updates.firstUpdate) / 1000;
    const refreshRate = elapsed > 0 ? updates.count / elapsed : 0;
    
    // Fake wall if refresh rate exceeds threshold
    const isFake = refreshRate > this.config.fakeWallThreshold;
    const confidence = Math.min(1, refreshRate / (this.config.fakeWallThreshold * 2));
    
    return { isFake, confidence };
  }

  /**
   * Detect hidden liquidity/iceberg orders
   */
  private detectHiddenLiquidity(book: OrderBookSnapshot): HiddenLiquidity {
    // Analyze order patterns for iceberg detection
    let hiddenEstimate = 0;
    let confidence = 0;
    
    // Look for levels with unusually high order count relative to size
    // (many small orders at same price = potential iceberg)
    for (const level of book.bids) {
      if (level.orders > 5) {
        const avgSizePerOrder = level.size / level.orders;
        // If average size is small but many orders, estimate hidden
        if (avgSizePerOrder < level.size * 0.1) {
          hiddenEstimate += level.size * 0.5; // Estimate 50% hidden
          confidence += 0.1;
        }
      }
    }
    
    for (const level of book.asks) {
      if (level.orders > 5) {
        const avgSizePerOrder = level.size / level.orders;
        if (avgSizePerOrder < level.size * 0.1) {
          hiddenEstimate += level.size * 0.5;
          confidence += 0.1;
        }
      }
    }
    
    // Also estimate from trade patterns
    const trades = this.tradeHistory.toArray();
    if (trades.length >= 20) {
      const recentTrades = trades.slice(-20);
      const avgTradeSize = recentTrades.reduce((sum, t) => sum + t.size, 0) / 20;
      
      // If we see consistent sizes, might be iceberg
      const sizes = recentTrades.map(t => t.size);
      const sizeVariance = this.calculateVariance(sizes);
      
      if (sizeVariance < avgTradeSize * 0.1) {
        // Low variance = potential iceberg
        hiddenEstimate += avgTradeSize * 10;
        confidence += 0.2;
      }
    }
    
    return {
      estimated: hiddenEstimate,
      confidence: Math.min(1, confidence),
    };
  }

  /**
   * Calculate variance of numbers
   */
  private calculateVariance(values: number[]): number {
    if (values.length === 0) return 0;
    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
    return squaredDiffs.reduce((sum, v) => sum + v, 0) / values.length;
  }

  /**
   * Calculate liquidity score (0-100)
   */
  private calculateLiquidityScore(
    totalLiquidity: number,
    spreadPercent: number,
    wallCount: number
  ): number {
    // Volume component (0-40 points)
    const volumeScore = Math.min(40, Math.log10(totalLiquidity + 1) * 10);
    
    // Spread component (0-40 points)
    // Tighter spread = higher score
    const spreadScore = Math.max(0, 40 * Math.exp(-20 * spreadPercent / 100));
    
    // Wall penalty (too many walls = less reliable liquidity)
    const wallPenalty = Math.min(20, wallCount * 5);
    
    return Math.max(0, Math.min(100, volumeScore + spreadScore - wallPenalty));
  }

  /**
   * Calculate VPIN (Volume-synchronized Probability of Informed Trading)
   * 
   * @param lookbackBuckets - Number of buckets to analyze
   * @returns VPIN metrics
   */
  calculateVPIN(lookbackBuckets: number = 50): VPINMetrics {
    if (this.vpinBuckets.length === 0) {
      return this.getDefaultVPINMetrics();
    }
    
    // Get recent buckets
    const buckets = this.vpinBuckets.slice(-lookbackBuckets);
    const bucketsAnalyzed = buckets.length;
    
    if (bucketsAnalyzed === 0) {
      return this.getDefaultVPINMetrics();
    }
    
    // Calculate VPIN as average absolute imbalance
    let totalImbalance = 0;
    let totalBuyVolume = 0;
    let totalSellVolume = 0;
    
    for (const bucket of buckets) {
      totalImbalance += bucket.imbalance;
      totalBuyVolume += bucket.buyVolume;
      totalSellVolume += bucket.sellVolume;
    }
    
    // VPIN is the average order imbalance
    const vpin = totalImbalance / bucketsAnalyzed;
    
    // Toxicity is based on sustained imbalances
    const toxicity = Math.min(1, vpin * 1.5);
    
    // Order flow imbalance from buckets
    const totalVolume = totalBuyVolume + totalSellVolume;
    const orderFlowImbalance = totalVolume > 0
      ? (totalBuyVolume - totalSellVolume) / totalVolume
      : 0;
    
    // Estimate informed flow
    const informedFlowEstimate = this.estimateInformedFlow(buckets);
    
    // Calculate adverse selection risk
    const adverseSelectionRisk = this.calculateAdverseSelectionRisk(vpin, toxicity);
    
    return {
      vpin,
      toxicity,
      orderFlowImbalance,
      volumeSynched: this.bucketVolumeTarget > 0,
      bucketSize: this.bucketVolumeTarget,
      bucketsAnalyzed,
      informedFlowEstimate,
      adverseSelectionRisk,
    };
  }

  /**
   * Estimate informed flow from bucket patterns
   */
  private estimateInformedFlow(buckets: VPINBucket[]): number {
    if (buckets.length < 5) return 0;
    
    // Look for sustained directional flow
    let directionalBuckets = 0;
    let prevImbalance = 0;
    
    for (const bucket of buckets) {
      // Check if imbalance is sustained in same direction
      if (Math.sign(bucket.imbalance) === Math.sign(prevImbalance) && bucket.imbalance > 0.3) {
        directionalBuckets++;
      }
      prevImbalance = bucket.imbalance;
    }
    
    return Math.min(1, directionalBuckets / buckets.length);
  }

  /**
   * Calculate adverse selection risk
   */
  private calculateAdverseSelectionRisk(vpin: number, toxicity: number): number {
    // High VPIN + high toxicity = high adverse selection risk
    return Math.min(1, (vpin * 0.4 + toxicity * 0.6));
  }

  /**
   * Get execution recommendation
   * 
   * @param side - Order side (BUY or SELL)
   * @param size - Order size
   * @param urgency - Execution urgency
   * @returns Execution recommendation
   */
  getExecutionRecommendation(
    side: 'BUY' | 'SELL',
    size: number,
    urgency: 'LOW' | 'MEDIUM' | 'HIGH'
  ): ExecutionRecommendation {
    const liquidity = this.analyzeLiquidity();
    const vpin = this.calculateVPIN();
    const flow = this.getAggressiveFlow();
    
    // Determine strategy based on conditions
    let strategy: ExecutionRecommendation['strategy'];
    let maxParticipation: number;
    let estimatedSlippage: number;
    let estimatedTime: number;
    let reason: string;
    let confidence: number;
    
    // Calculate available liquidity
    const availableLiquidity = side === 'BUY' ? liquidity.askLiquidity : liquidity.bidLiquidity;
    const sizeVsLiquidity = availableLiquidity > 0 ? size / availableLiquidity : 1;
    
    // Calculate slippage estimate
    estimatedSlippage = this.estimateSlippage(size, side, liquidity);
    
    // High toxicity = wait or be very careful
    if (vpin.toxicity > 0.7) {
      strategy = 'WAIT';
      maxParticipation = 5;
      estimatedTime = urgency === 'HIGH' ? 60000 : 300000;
      reason = 'High market toxicity detected - informed trading likely. Waiting recommended.';
      confidence = 0.8;
    }
    // Large order relative to liquidity
    else if (sizeVsLiquidity > 0.1) {
      if (urgency === 'HIGH') {
        strategy = 'VWAP';
        maxParticipation = 10;
        estimatedTime = 300000; // 5 minutes
      } else {
        strategy = 'TWAP';
        maxParticipation = 5;
        estimatedTime = 1800000; // 30 minutes
      }
      reason = `Large order (${(sizeVsLiquidity * 100).toFixed(1)}% of available liquidity). Time-based execution recommended.`;
      confidence = 0.7;
    }
    // Iceberg detection
    else if (liquidity.hiddenLiquidity.estimated > size * 0.5) {
      strategy = 'ICEBERG';
      maxParticipation = 15;
      estimatedTime = 120000;
      reason = 'Hidden liquidity detected. Iceberg execution to avoid detection.';
      confidence = 0.6;
    }
    // Good liquidity, low toxicity
    else if (liquidity.liquidityScore > 70 && vpin.toxicity < 0.3) {
      if (urgency === 'HIGH') {
        strategy = 'AGGRESSIVE';
        maxParticipation = 30;
        estimatedTime = 5000;
        reason = 'Good liquidity, low toxicity. Aggressive execution acceptable.';
      } else {
        strategy = 'PASSIVE';
        maxParticipation = 20;
        estimatedTime = 60000;
        reason = 'Good liquidity conditions. Passive execution for better price.';
      }
      confidence = 0.8;
    }
    // Default: moderate approach
    else {
      if (urgency === 'HIGH') {
        strategy = 'AGGRESSIVE';
        maxParticipation = 20;
        estimatedTime = 30000;
        reason = 'Urgent execution requested with moderate liquidity.';
      } else {
        strategy = 'PASSIVE';
        maxParticipation = 10;
        estimatedTime = 120000;
        reason = 'Moderate liquidity conditions. Passive execution recommended.';
      }
      confidence = 0.6;
    }
    
    // Adjust for order flow direction
    const flowAgainstUs = (side === 'BUY' && flow.sellRatio > 0.6) ||
                          (side === 'SELL' && flow.buyRatio > 0.6);
    
    if (flowAgainstUs) {
      estimatedSlippage *= 1.5;
      reason += ' Warning: Order flow against your direction.';
      confidence *= 0.9;
    }
    
    return {
      strategy,
      urgency,
      maxParticipation,
      estimatedSlippage,
      estimatedTime,
      reason,
      confidence: Math.max(0.1, Math.min(1, confidence)),
    };
  }

  /**
   * Estimate slippage for an order
   */
  private estimateSlippage(
    size: number,
    side: 'BUY' | 'SELL',
    liquidity: LiquidityAnalysis
  ): number {
    const book = this.orderBookHistory.last();
    if (!book) return size * 0.001; // Default 10 bps
    
    const levels = side === 'BUY' ? book.asks : book.bids;
    let remainingSize = size;
    let totalCost = 0;
    let bestPrice = side === 'BUY' ? levels[0]!.price : levels[0]!.price;
    
    for (const level of levels) {
      if (remainingSize <= 0) break;
      const fillSize = Math.min(remainingSize, level.size);
      totalCost += fillSize * level.price;
      remainingSize -= fillSize;
    }
    
    // If we couldn't fill entirely, estimate remaining at worst price
    if (remainingSize > 0) {
      const worstPrice = levels[levels.length - 1]?.price ?? bestPrice;
      totalCost += remainingSize * worstPrice * 1.01; // 1% penalty
    }
    
    const avgPrice = totalCost / size;
    const slippage = Math.abs(avgPrice - bestPrice) / bestPrice;
    
    return slippage * 10000; // Convert to basis points
  }

  /**
   * Get aggressive flow analysis
   * 
   * @param windowMs - Time window in milliseconds
   * @returns Aggressive flow result
   */
  getAggressiveFlow(windowMs: number = 60000): AggressiveFlowResult {
    const now = Date.now();
    const cutoff = now - windowMs;
    
    const recentTrades = this.tradeHistory.toArray().filter(t => t.timestamp >= cutoff);
    
    if (recentTrades.length === 0) {
      return {
        buyRatio: 0.5,
        sellRatio: 0.5,
        totalVolume: 0,
        buyTrades: 0,
        sellTrades: 0,
        avgBuySize: 0,
        avgSellSize: 0,
      };
    }
    
    const buyTrades = recentTrades.filter(t => t.aggressor === 'BUYER');
    const sellTrades = recentTrades.filter(t => t.aggressor === 'SELLER');
    
    const buyVolume = buyTrades.reduce((sum, t) => sum + t.size, 0);
    const sellVolume = sellTrades.reduce((sum, t) => sum + t.size, 0);
    const totalVolume = buyVolume + sellVolume;
    
    return {
      buyRatio: totalVolume > 0 ? buyVolume / totalVolume : 0.5,
      sellRatio: totalVolume > 0 ? sellVolume / totalVolume : 0.5,
      totalVolume,
      buyTrades: buyTrades.length,
      sellTrades: sellTrades.length,
      avgBuySize: buyTrades.length > 0 ? buyVolume / buyTrades.length : 0,
      avgSellSize: sellTrades.length > 0 ? sellVolume / sellTrades.length : 0,
    };
  }

  /**
   * Predict short-term price movement
   * 
   * @param horizonMs - Prediction horizon in milliseconds
   * @returns Price movement prediction
   */
  predictPriceMovement(horizonMs: number = 5000): PriceMovementPrediction {
    const liquidity = this.analyzeLiquidity();
    const vpin = this.calculateVPIN();
    const flow = this.getAggressiveFlow();
    const ofi = this.getOFI();
    
    // Combine signals for prediction
    let bullishScore = 0;
    let bearishScore = 0;
    
    // Order flow imbalance contribution
    if (ofi > 0.2) bullishScore += ofi * 0.3;
    else if (ofi < -0.2) bearishScore += Math.abs(ofi) * 0.3;
    
    // Aggressive flow contribution
    if (flow.buyRatio > 0.6) bullishScore += (flow.buyRatio - 0.5) * 0.25;
    else if (flow.sellRatio > 0.6) bearishScore += (flow.sellRatio - 0.5) * 0.25;
    
    // Liquidity imbalance contribution
    if (liquidity.imbalance > 0.2) bullishScore += liquidity.imbalance * 0.2;
    else if (liquidity.imbalance < -0.2) bearishScore += Math.abs(liquidity.imbalance) * 0.2;
    
    // VPIN contribution (high VPIN = more likely to continue trend)
    if (vpin.vpin > 0.5) {
      if (ofi > 0) bullishScore *= 1.2;
      else bearishScore *= 1.2;
    }
    
    // Determine direction
    let direction: 'UP' | 'DOWN' | 'NEUTRAL';
    let probability: number;
    
    const totalScore = bullishScore + bearishScore;
    if (totalScore < 0.1) {
      direction = 'NEUTRAL';
      probability = 0.5;
    } else if (bullishScore > bearishScore) {
      direction = 'UP';
      probability = 0.5 + (bullishScore - bearishScore) / 2;
    } else {
      direction = 'DOWN';
      probability = 0.5 + (bearishScore - bullishScore) / 2;
    }
    
    // Calculate expected move
    const volatility = this.estimateShortTermVolatility();
    const expectedMoveBps = volatility * Math.sqrt(horizonMs / 60000) * 100;
    
    // Confidence based on signal strength
    const confidence = Math.min(1, totalScore * 2);
    
    return {
      direction,
      probability: Math.min(0.95, Math.max(0.05, probability)),
      confidence,
      expectedMoveBps: direction === 'NEUTRAL' ? expectedMoveBps : 
                       direction === 'UP' ? expectedMoveBps * probability :
                       -expectedMoveBps * probability,
      horizon: horizonMs,
    };
  }

  /**
   * Estimate short-term volatility from recent trades
   */
  private estimateShortTermVolatility(): number {
    const trades = this.tradeHistory.toArray().slice(-100);
    if (trades.length < 10) return 0.02; // Default 2%
    
    const prices = trades.map(t => t.price);
    const returns: number[] = [];
    
    for (let i = 1; i < prices.length; i++) {
      if (prices[i - 1] !== 0) {
        returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
      }
    }
    
    if (returns.length === 0) return 0.02;
    
    const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
    
    return Math.sqrt(variance);
  }

  /**
   * Get current order flow imbalance (EMA smoothed)
   */
  getOFI(): number {
    return this.emaOFI;
  }

  /**
   * Get current order book
   */
  getCurrentOrderBook(): OrderBookSnapshot | null {
    return this.orderBookHistory.last() ?? null;
  }

  /**
   * Get recent trades
   */
  getRecentTrades(count: number = 100): Trade[] {
    return this.tradeHistory.getRecent(count);
  }

  /**
   * Get VPIN buckets
   */
  getVPINBuckets(): VPINBucket[] {
    return [...this.vpinBuckets];
  }

  /**
   * Get analyzer statistics
   */
  getStats(): {
    bookSnapshots: number;
    trades: number;
    vpinBuckets: number;
    hasPreviousBook: boolean;
    bucketVolumeTarget: number;
  } {
    return {
      bookSnapshots: this.orderBookHistory.length,
      trades: this.tradeHistory.length,
      vpinBuckets: this.vpinBuckets.length,
      hasPreviousBook: this.previousBook !== null,
      bucketVolumeTarget: this.bucketVolumeTarget,
    };
  }

  /**
   * Reset analyzer state
   */
  reset(): void {
    this.orderBookHistory.clear();
    this.tradeHistory.clear();
    this.vpinBuckets = [];
    this.currentBucket = this.createEmptyBucket();
    this.bucketVolumeTarget = 0;
    this.emaOFI = 0;
    this.emaSpread = 0;
    this.previousBook = null;
    this.levelUpdates.clear();
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private getDefaultLiquidityAnalysis(): LiquidityAnalysis {
    return {
      bidLiquidity: 0,
      askLiquidity: 0,
      imbalance: 0,
      walls: [],
      hiddenLiquidity: { estimated: 0, confidence: 0 },
      effectiveSpread: 0,
      midPrice: 0,
      bidVWAP: 0,
      askVWAP: 0,
      spreadPercent: 0,
      liquidityScore: 0,
    };
  }

  private getDefaultVPINMetrics(): VPINMetrics {
    return {
      vpin: 0,
      toxicity: 0,
      orderFlowImbalance: 0,
      volumeSynched: false,
      bucketSize: 0,
      bucketsAnalyzed: 0,
      informedFlowEstimate: 0,
      adverseSelectionRisk: 0,
    };
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Quick liquidity analysis without maintaining state
 */
export function quickLiquidityAnalysis(
  bids: OrderBookLevel[],
  asks: OrderBookLevel[],
  depthPercent: number = 0.5
): LiquidityAnalysis {
  const analyzer = new OrderFlowAnalyzer();
  analyzer.updateOrderBook({
    bids,
    asks,
    timestamp: Date.now(),
    sequence: 0,
  });
  return analyzer.analyzeLiquidity(depthPercent);
}

/**
 * Quick VPIN calculation from trades
 */
export function quickVPINCalculation(trades: Trade[]): VPINMetrics {
  const analyzer = new OrderFlowAnalyzer();
  for (const trade of trades) {
    analyzer.recordTrade(trade);
  }
  return analyzer.calculateVPIN();
}

// ============================================================================
// EXPORTS
// ============================================================================

export default OrderFlowAnalyzer;
