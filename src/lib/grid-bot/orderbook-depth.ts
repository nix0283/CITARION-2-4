/**
 * Orderbook Depth Analyzer
 * 
 * Analyzes orderbook depth data to provide insights for grid trading:
 * - Liquidity analysis (bid/ask imbalance)
 * - Support and resistance level detection
 * - Optimal grid level recommendations
 * - Market direction indicators
 * 
 * Features:
 * - Real-time orderbook analysis
 * - Liquidity clustering detection
 * - Price level significance scoring
 * - Grid level optimization recommendations
 * 
 * @module grid-bot/orderbook-depth
 */

import { BaseExchangeClient } from '../exchange/base-client';
import { Orderbook, OrderbookEntry } from '../exchange/types';

// ==================== TYPES ====================

/**
 * Result of depth analysis
 */
export interface DepthAnalysis {
  /** Total bid liquidity in quote currency */
  bidLiquidity: number;
  /** Total ask liquidity in quote currency */
  askLiquidity: number;
  /** Orderbook imbalance from -1 to 1 (negative = sell pressure, positive = buy pressure) */
  imbalance: number;
  /** Recommended optimal grid levels based on liquidity clusters */
  optimalGridLevels: number[];
  /** Detected support levels (price levels with significant bid concentration) */
  supportLevels: number[];
  /** Detected resistance levels (price levels with significant ask concentration) */
  resistanceLevels: number[];
  /** Ratio of bid to ask liquidity */
  bidAskRatio: number;
  /** Overall liquidity quality score (0-100) */
  liquidityScore: number;
  /** Market direction recommendation */
  recommendation: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  /** Analysis timestamp */
  timestamp: number;
  /** Additional metadata */
  metadata: DepthAnalysisMetadata;
}

/**
 * Metadata for depth analysis
 */
export interface DepthAnalysisMetadata {
  /** Number of price levels analyzed */
  levelsAnalyzed: number;
  /** Price range covered */
  priceRange: {
    min: number;
    max: number;
  };
  /** Spread at top of book */
  spread: number;
  /** Spread as percentage */
  spreadPercent: number;
  /** Mid price */
  midPrice: number;
}

/**
 * Single orderbook level for analysis
 */
export interface OrderbookLevel {
  price: number;
  quantity: number;
  total: number; // price * quantity (quote value)
}

/**
 * Liquidity cluster detected in orderbook
 */
export interface LiquidityCluster {
  price: number;
  quantity: number;
  totalValue: number;
  type: 'BID' | 'ASK';
  significance: number; // 0-1 score
}

/**
 * Configuration for depth analyzer
 */
export interface DepthAnalyzerConfig {
  /** Number of orderbook levels to analyze */
  depthLevels: number;
  /** Minimum quantity to consider as significant */
  minSignificantQuantity: number;
  /** Clustering threshold for detecting walls (multiple of average) */
  wallThreshold: number;
  /** Number of support/resistance levels to return */
  srLevelCount: number;
  /** Enable liquidity clustering */
  enableClustering: boolean;
}

// ==================== CONSTANTS ====================

const DEFAULT_CONFIG: DepthAnalyzerConfig = {
  depthLevels: 50,
  minSignificantQuantity: 0.1,
  wallThreshold: 3.0,
  srLevelCount: 5,
  enableClustering: true,
};

// ==================== ORDERBOOK DEPTH ANALYZER ====================

/**
 * Orderbook Depth Analyzer
 * 
 * Provides comprehensive analysis of orderbook depth data for grid trading optimization.
 * Detects support/resistance levels, calculates liquidity metrics, and recommends
 * optimal grid placements.
 * 
 * @example
 * ```typescript
 * const analyzer = new OrderbookDepthAnalyzer(exchangeClient);
 * const analysis = await analyzer.analyzeDepth('BTCUSDT', 50);
 * 
 * console.log('Bid Liquidity:', analysis.bidLiquidity);
 * console.log('Support Levels:', analysis.supportLevels);
 * console.log('Recommendation:', analysis.recommendation);
 * ```
 */
export class OrderbookDepthAnalyzer {
  private exchange: BaseExchangeClient;
  private config: DepthAnalyzerConfig;
  private lastAnalysis: DepthAnalysis | null = null;

  constructor(exchange: BaseExchangeClient, config?: Partial<DepthAnalyzerConfig>) {
    this.exchange = exchange;
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  // =================--- PUBLIC METHODS -------------------//

  /**
   * Analyze orderbook depth for a symbol
   * 
   * @param symbol - Trading pair symbol (e.g., "BTCUSDT")
   * @param levels - Number of orderbook levels to analyze (optional, uses config default)
   * @returns Comprehensive depth analysis
   * @throws Error if unable to fetch orderbook data
   */
  async analyzeDepth(symbol: string, levels?: number): Promise<DepthAnalysis> {
    const depthLevels = levels ?? this.config.depthLevels;

    // Fetch orderbook
    const orderbook = await this.fetchOrderbook(symbol, depthLevels);

    // Validate orderbook data
    this.validateOrderbook(orderbook);

    // Convert to analysis format
    const bidLevels = this.convertToLevels(orderbook.bids);
    const askLevels = this.convertToLevels(orderbook.asks);

    // Calculate metrics
    const bidLiquidity = this.calculateLiquidity(bidLevels);
    const askLiquidity = this.calculateLiquidity(askLevels);
    const imbalance = this.calculateImbalance(bidLiquidity, askLiquidity);
    const bidAskRatio = this.calculateBidAskRatio(bidLiquidity, askLiquidity);
    const liquidityScore = this.calculateLiquidityScore(bidLevels, askLevels, bidLiquidity, askLiquidity);

    // Find significant levels
    const optimalGridLevels = this.findOptimalLevels(bidLevels, askLevels);
    const supportLevels = this.findSupportLevels(bidLevels);
    const resistanceLevels = this.findResistanceLevels(askLevels);

    // Determine recommendation
    const recommendation = this.determineRecommendation(imbalance, liquidityScore);

    // Calculate metadata
    const spread = this.calculateSpread(orderbook);
    const midPrice = this.calculateMidPrice(orderbook);

    const analysis: DepthAnalysis = {
      bidLiquidity,
      askLiquidity,
      imbalance,
      optimalGridLevels,
      supportLevels,
      resistanceLevels,
      bidAskRatio,
      liquidityScore,
      recommendation,
      timestamp: Date.now(),
      metadata: {
        levelsAnalyzed: bidLevels.length + askLevels.length,
        priceRange: {
          min: bidLevels.length > 0 ? bidLevels[bidLevels.length - 1].price : 0,
          max: askLevels.length > 0 ? askLevels[askLevels.length - 1].price : 0,
        },
        spread,
        spreadPercent: midPrice > 0 ? (spread / midPrice) * 100 : 0,
        midPrice,
      },
    };

    this.lastAnalysis = analysis;
    return analysis;
  }

  /**
   * Get the last analysis result
   */
  getLastAnalysis(): DepthAnalysis | null {
    return this.lastAnalysis;
  }

  /**
   * Detect liquidity clusters (buy/sell walls) in the orderbook
   * 
   * @param symbol - Trading pair symbol
   * @param levels - Number of orderbook levels to analyze
   * @returns Array of detected liquidity clusters
   */
  async detectLiquidityClusters(
    symbol: string,
    levels?: number
  ): Promise<LiquidityCluster[]> {
    const depthLevels = levels ?? this.config.depthLevels;
    const orderbook = await this.fetchOrderbook(symbol, depthLevels);

    const bidLevels = this.convertToLevels(orderbook.bids);
    const askLevels = this.convertToLevels(orderbook.asks);

    const bidClusters = this.findClusters(bidLevels, 'BID');
    const askClusters = this.findClusters(askLevels, 'ASK');

    return [...bidClusters, ...askClusters].sort((a, b) => b.significance - a.significance);
  }

  /**
   * Calculate the optimal grid range based on orderbook depth
   * 
   * @param symbol - Trading pair symbol
   * @param gridCount - Number of grid levels desired
   * @returns Optimal price range for grid
   */
  async calculateOptimalGridRange(
    symbol: string,
    gridCount: number
  ): Promise<{ lowerPrice: number; upperPrice: number; levels: number[] }> {
    const analysis = await this.analyzeDepth(symbol);

    // Use support and resistance levels to define range
    const supports = analysis.supportLevels.slice(0, 3);
    const resistances = analysis.resistanceLevels.slice(0, 3);

    // Default to mid price +/- 5% if no S/R levels found
    const midPrice = analysis.metadata.midPrice;
    let lowerPrice = supports.length > 0 ? Math.min(...supports) : midPrice * 0.95;
    let upperPrice = resistances.length > 0 ? Math.max(...resistances) : midPrice * 1.05;

    // Ensure the range makes sense
    if (lowerPrice >= upperPrice) {
      lowerPrice = midPrice * 0.95;
      upperPrice = midPrice * 1.05;
    }

    // Generate grid levels
    const step = (upperPrice - lowerPrice) / (gridCount - 1);
    const levels: number[] = [];
    for (let i = 0; i < gridCount; i++) {
      levels.push(lowerPrice + step * i);
    }

    return { lowerPrice, upperPrice, levels };
  }

  // =================--- PRIVATE METHODS -------------------//

  /**
   * Fetch orderbook from exchange
   */
  private async fetchOrderbook(symbol: string, depth: number): Promise<Orderbook> {
    try {
      return await this.exchange.getOrderbook(symbol, depth);
    } catch (error) {
      throw new Error(
        `Failed to fetch orderbook for ${symbol}: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  /**
   * Validate orderbook data
   */
  private validateOrderbook(orderbook: Orderbook): void {
    if (!orderbook.bids || !orderbook.asks) {
      throw new Error('Invalid orderbook: missing bids or asks');
    }

    if (orderbook.bids.length === 0 && orderbook.asks.length === 0) {
      throw new Error('Invalid orderbook: both bids and asks are empty');
    }

    // Validate bid ordering (descending)
    for (let i = 1; i < orderbook.bids.length; i++) {
      if (orderbook.bids[i].price >= orderbook.bids[i - 1].price) {
        throw new Error('Invalid orderbook: bids not sorted in descending order');
      }
    }

    // Validate ask ordering (ascending)
    for (let i = 1; i < orderbook.asks.length; i++) {
      if (orderbook.asks[i].price <= orderbook.asks[i - 1].price) {
        throw new Error('Invalid orderbook: asks not sorted in ascending order');
      }
    }
  }

  /**
   * Convert orderbook entries to analysis levels
   */
  private convertToLevels(entries: OrderbookEntry[]): OrderbookLevel[] {
    return entries.map((entry) => ({
      price: entry.price,
      quantity: entry.quantity,
      total: entry.price * entry.quantity,
    }));
  }

  /**
   * Calculate total liquidity in quote currency
   */
  private calculateLiquidity(levels: OrderbookLevel[]): number {
    return levels.reduce((sum, level) => sum + level.total, 0);
  }

  /**
   * Calculate orderbook imbalance (-1 to 1)
   */
  private calculateImbalance(bidLiquidity: number, askLiquidity: number): number {
    const total = bidLiquidity + askLiquidity;
    if (total === 0) return 0;
    return (bidLiquidity - askLiquidity) / total;
  }

  /**
   * Calculate bid/ask ratio
   */
  private calculateBidAskRatio(bidLiquidity: number, askLiquidity: number): number {
    if (askLiquidity === 0) return bidLiquidity > 0 ? Infinity : 1;
    return bidLiquidity / askLiquidity;
  }

  /**
   * Calculate overall liquidity score (0-100)
   */
  private calculateLiquidityScore(
    bidLevels: OrderbookLevel[],
    askLevels: OrderbookLevel[],
    bidLiquidity: number,
    askLiquidity: number
  ): number {
    // Score based on:
    // 1. Total liquidity available
    // 2. Balance between bids and asks
    // 3. Distribution across price levels

    // Total liquidity score (0-40 points)
    const totalLiquidity = bidLiquidity + askLiquidity;
    const liquidityPoints = Math.min(40, (totalLiquidity / 100000) * 20);

    // Balance score (0-30 points) - perfect balance = 30
    const imbalance = this.calculateImbalance(bidLiquidity, askLiquidity);
    const balancePoints = 30 * (1 - Math.abs(imbalance));

    // Distribution score (0-30 points) - more levels = better distribution
    const totalLevels = bidLevels.length + askLevels.length;
    const distributionPoints = Math.min(30, totalLevels * 0.3);

    return Math.round(liquidityPoints + balancePoints + distributionPoints);
  }

  /**
   * Find optimal grid levels based on liquidity distribution
   */
  private findOptimalLevels(bidLevels: OrderbookLevel[], askLevels: OrderbookLevel[]): number[] {
    const levels: number[] = [];

    // Find price gaps in bids (less liquidity = good grid level)
    const bidGaps = this.findPriceGaps(bidLevels);
    const askGaps = this.findPriceGaps(askLevels);

    // Also include levels near liquidity clusters
    const bidClusters = this.findClusters(bidLevels, 'BID');
    const askClusters = this.findClusters(askLevels, 'ASK');

    // Combine gaps and clusters
    // Gaps are good for grid levels as they have less resistance
    levels.push(...bidGaps.slice(0, 5).map((g) => g.price));
    levels.push(...askGaps.slice(0, 5).map((g) => g.price));

    // Cluster boundaries are also good levels
    levels.push(...bidClusters.slice(0, 3).map((c) => c.price));
    levels.push(...askClusters.slice(0, 3).map((c) => c.price));

    // Remove duplicates and sort
    const uniqueLevels = Array.from(new Set(levels));
    return uniqueLevels.sort((a, b) => a - b);
  }

  /**
   * Find price gaps in orderbook levels
   */
  private findPriceGaps(levels: OrderbookLevel[]): Array<{ price: number; gap: number }> {
    if (levels.length < 2) return [];

    const gaps: Array<{ price: number; gap: number }> = [];

    for (let i = 1; i < levels.length; i++) {
      const priceDiff = Math.abs(levels[i].price - levels[i - 1].price);
      const avgPrice = (levels[i].price + levels[i - 1].price) / 2;
      const gapPercent = (priceDiff / avgPrice) * 100;

      gaps.push({
        price: avgPrice,
        gap: gapPercent,
      });
    }

    // Sort by gap size (descending)
    return gaps.sort((a, b) => b.gap - a.gap);
  }

  /**
   * Find support levels in bids
   */
  private findSupportLevels(bidLevels: OrderbookLevel[]): number[] {
    const clusters = this.findClusters(bidLevels, 'BID');
    const avgQuantity = this.calculateAverageQuantity(bidLevels);

    // Support levels are where there's significant bid concentration
    const supportLevels: Array<{ price: number; strength: number }> = [];

    for (let i = 0; i < bidLevels.length; i++) {
      const level = bidLevels[i];
      if (level.quantity >= avgQuantity * this.config.wallThreshold) {
        supportLevels.push({
          price: level.price,
          strength: level.quantity / avgQuantity,
        });
      }
    }

    // Add cluster centers
    for (const cluster of clusters.slice(0, this.config.srLevelCount)) {
      supportLevels.push({
        price: cluster.price,
        strength: cluster.significance * 10,
      });
    }

    // Sort by strength and return top levels
    return supportLevels
      .sort((a, b) => b.strength - a.strength)
      .slice(0, this.config.srLevelCount)
      .map((l) => l.price);
  }

  /**
   * Find resistance levels in asks
   */
  private findResistanceLevels(askLevels: OrderbookLevel[]): number[] {
    const clusters = this.findClusters(askLevels, 'ASK');
    const avgQuantity = this.calculateAverageQuantity(askLevels);

    // Resistance levels are where there's significant ask concentration
    const resistanceLevels: Array<{ price: number; strength: number }> = [];

    for (let i = 0; i < askLevels.length; i++) {
      const level = askLevels[i];
      if (level.quantity >= avgQuantity * this.config.wallThreshold) {
        resistanceLevels.push({
          price: level.price,
          strength: level.quantity / avgQuantity,
        });
      }
    }

    // Add cluster centers
    for (const cluster of clusters.slice(0, this.config.srLevelCount)) {
      resistanceLevels.push({
        price: cluster.price,
        strength: cluster.significance * 10,
      });
    }

    // Sort by strength and return top levels
    return resistanceLevels
      .sort((a, b) => b.strength - a.strength)
      .slice(0, this.config.srLevelCount)
      .map((l) => l.price);
  }

  /**
   * Find liquidity clusters in orderbook levels
   */
  private findClusters(levels: OrderbookLevel[], type: 'BID' | 'ASK'): LiquidityCluster[] {
    if (!this.config.enableClustering || levels.length === 0) {
      return [];
    }

    const avgQuantity = this.calculateAverageQuantity(levels);
    const avgTotal = this.calculateAverageTotal(levels);
    const clusters: LiquidityCluster[] = [];

    // Group consecutive levels with above-average liquidity
    let clusterStart = -1;
    let clusterQuantity = 0;
    let clusterTotal = 0;
    let clusterPriceSum = 0;
    let clusterCount = 0;

    for (let i = 0; i < levels.length; i++) {
      const level = levels[i];

      if (level.total >= avgTotal * 1.5) {
        // Part of a cluster
        if (clusterStart === -1) {
          clusterStart = i;
        }
        clusterQuantity += level.quantity;
        clusterTotal += level.total;
        clusterPriceSum += level.price * level.quantity;
        clusterCount++;
      } else {
        // End of cluster
        if (clusterStart !== -1 && clusterCount >= 2) {
          const weightedPrice = clusterPriceSum / clusterQuantity;
          clusters.push({
            price: weightedPrice,
            quantity: clusterQuantity,
            totalValue: clusterTotal,
            type,
            significance: Math.min(1, clusterTotal / (avgTotal * levels.length)),
          });
        }
        clusterStart = -1;
        clusterQuantity = 0;
        clusterTotal = 0;
        clusterPriceSum = 0;
        clusterCount = 0;
      }
    }

    // Don't forget the last cluster
    if (clusterStart !== -1 && clusterCount >= 2) {
      const weightedPrice = clusterPriceSum / clusterQuantity;
      clusters.push({
        price: weightedPrice,
        quantity: clusterQuantity,
        totalValue: clusterTotal,
        type,
        significance: Math.min(1, clusterTotal / (avgTotal * levels.length)),
      });
    }

    return clusters.sort((a, b) => b.significance - a.significance);
  }

  /**
   * Calculate average quantity across levels
   */
  private calculateAverageQuantity(levels: OrderbookLevel[]): number {
    if (levels.length === 0) return 0;
    return levels.reduce((sum, l) => sum + l.quantity, 0) / levels.length;
  }

  /**
   * Calculate average total value across levels
   */
  private calculateAverageTotal(levels: OrderbookLevel[]): number {
    if (levels.length === 0) return 0;
    return levels.reduce((sum, l) => sum + l.total, 0) / levels.length;
  }

  /**
   * Calculate bid-ask spread
   */
  private calculateSpread(orderbook: Orderbook): number {
    if (orderbook.bids.length === 0 || orderbook.asks.length === 0) {
      return 0;
    }
    return orderbook.asks[0].price - orderbook.bids[0].price;
  }

  /**
   * Calculate mid price
   */
  private calculateMidPrice(orderbook: Orderbook): number {
    if (orderbook.bids.length === 0 || orderbook.asks.length === 0) {
      return 0;
    }
    return (orderbook.asks[0].price + orderbook.bids[0].price) / 2;
  }

  /**
   * Determine market recommendation based on analysis
   */
  private determineRecommendation(
    imbalance: number,
    liquidityScore: number
  ): 'BULLISH' | 'BEARISH' | 'NEUTRAL' {
    // Low liquidity = cautious
    if (liquidityScore < 30) {
      return 'NEUTRAL';
    }

    // Strong imbalance indicates direction
    if (imbalance > 0.2) {
      return 'BULLISH';
    }
    if (imbalance < -0.2) {
      return 'BEARISH';
    }

    return 'NEUTRAL';
  }
}

// =================--- HELPER FUNCTIONS -------------------//

/**
 * Create a quick depth analysis without persistent analyzer
 */
export async function quickDepthAnalysis(
  exchange: BaseExchangeClient,
  symbol: string,
  levels: number = 50
): Promise<DepthAnalysis> {
  const analyzer = new OrderbookDepthAnalyzer(exchange, { depthLevels: levels });
  return analyzer.analyzeDepth(symbol, levels);
}

/**
 * Calculate orderbook pressure score
 */
export function calculateOrderbookPressure(
  bidLiquidity: number,
  askLiquidity: number
): { pressure: number; direction: 'BUY' | 'SELL' | 'NEUTRAL' } {
  const imbalance = (bidLiquidity - askLiquidity) / (bidLiquidity + askLiquidity || 1);

  let direction: 'BUY' | 'SELL' | 'NEUTRAL' = 'NEUTRAL';
  if (imbalance > 0.15) direction = 'BUY';
  else if (imbalance < -0.15) direction = 'SELL';

  return {
    pressure: Math.abs(imbalance),
    direction,
  };
}
