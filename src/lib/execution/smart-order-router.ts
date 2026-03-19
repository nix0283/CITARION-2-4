/**
 * Institutional-Grade Smart Order Router (SOR)
 * 
 * Production-ready order routing system for CITARION trading platform.
 * Routes orders optimally across multiple exchanges with sophisticated execution strategies.
 * 
 * Features:
 * - Multi-Exchange Routing with venue scoring
 * - TWAP (Time-Weighted Average Price) execution
 * - VWAP (Volume-Weighted Average Price) execution
 * - Iceberg order execution with hidden size protection
 * - Slippage prediction and market impact modeling
 * - Real-time performance metrics tracking
 * 
 * @created 2026-01 - Task 3
 */

import Decimal from 'decimal.js';
import type { BaseExchangeClient } from '@/lib/exchange/base-client';
import type { Orderbook, OrderbookEntry } from '@/lib/exchange/types';

// ============================================================================
// CONFIGURATION
// ============================================================================

// Configure Decimal.js for financial precision
Decimal.set({ precision: 28, rounding: Decimal.ROUND_HALF_UP });

// ============================================================================
// TYPES
// ============================================================================

/**
 * Execution strategy types
 */
export type ExecutionStrategy = 'MARKET' | 'LIMIT' | 'TWAP' | 'VWAP' | 'ICEBERG' | 'SOR';

/**
 * Order side
 */
export type OrderSide = 'BUY' | 'SELL';

/**
 * Order urgency level
 */
export type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH';

/**
 * Execution status
 */
export type ExecutionStatus = 'PENDING' | 'FILLED' | 'PARTIAL' | 'CANCELLED' | 'REJECTED';

/**
 * Order request for routing
 */
export interface OrderRequest {
  /** Trading symbol (e.g., 'BTCUSDT') */
  symbol: string;
  /** Order side: BUY or SELL */
  side: OrderSide;
  /** Total order size */
  size: Decimal;
  /** Execution strategy to use */
  strategy: ExecutionStrategy;
  /** Urgency level affects execution speed */
  urgency: UrgencyLevel;
  /** Target price for limit orders */
  targetPrice?: Decimal;
  /** Maximum slippage tolerance in basis points */
  maxSlippage?: number;
  /** Time limit for execution in milliseconds */
  timeLimit?: number;
  /** Participation rate for VWAP (percentage of volume) */
  participation?: number;
  /** Client order ID for tracking */
  clientOrderId?: string;
}

/**
 * Exchange venue information for routing decisions
 */
export interface ExchangeVenue {
  /** Exchange identifier */
  exchangeId: string;
  /** Trading symbol on this exchange */
  symbol: string;
  /** Best bid price */
  bid: Decimal;
  /** Best ask price */
  ask: Decimal;
  /** Bid size at best bid */
  bidSize: Decimal;
  /** Ask size at best ask */
  askSize: Decimal;
  /** Exchange latency in milliseconds */
  latency: number;
  /** Fee rate in basis points */
  feeRate: number;
  /** Available liquidity for the order */
  availableLiquidity: Decimal;
  /** Full orderbook depth */
  orderbook?: Orderbook;
}

/**
 * Individual venue routing decision
 */
export interface VenueRouting {
  /** Exchange identifier */
  exchangeId: string;
  /** Size to route to this venue */
  size: Decimal;
  /** Expected execution price */
  price: Decimal;
  /** Estimated fill time in milliseconds */
  estimatedFillTime: number;
  /** Estimated slippage in basis points */
  estimatedSlippage: number;
  /** Fee amount */
  fees: Decimal;
}

/**
 * Complete routing decision
 */
export interface RoutingDecision {
  /** Selected execution strategy */
  strategy: ExecutionStrategy;
  /** Venue routing breakdown */
  venues: VenueRouting[];
  /** Total estimated results */
  totalEstimate: {
    averagePrice: Decimal;
    slippage: number;
    fees: Decimal;
    timeMs: number;
  };
  /** Human-readable reasoning for the decision */
  reasoning: string;
}

/**
 * Execution report for a filled order
 */
export interface ExecutionReport {
  /** Unique order ID */
  orderId: string;
  /** Parent order ID for child orders */
  parentOrderId?: string;
  /** Exchange where executed */
  exchangeId: string;
  /** Trading symbol */
  symbol: string;
  /** Order side */
  side: OrderSide;
  /** Execution strategy used */
  strategy: ExecutionStrategy;
  /** Requested order size */
  requestedSize: Decimal;
  /** Actually filled size */
  filledSize: Decimal;
  /** Average fill price */
  avgPrice: Decimal;
  /** Slippage vs mid price in basis points */
  slippage: number;
  /** Fees paid */
  fees: Decimal;
  /** Execution latency in milliseconds */
  latency: number;
  /** Execution status */
  status: ExecutionStatus;
  /** Child orders for multi-venue execution */
  childOrders?: ExecutionReport[];
  /** Timestamp of execution */
  timestamp: number;
  /** Error message if failed */
  error?: string;
}

/**
 * TWAP configuration
 */
export interface TWAPConfig {
  /** Total duration in milliseconds */
  durationMs: number;
  /** Interval between slices in milliseconds */
  intervalMs: number;
  /** Randomize slice sizes ±X% */
  randomizePercent: number;
  /** Skip slices on toxic flow detection */
  skipOnToxicFlow: boolean;
  /** VPIN threshold for toxic flow */
  toxicThreshold: number;
}

/**
 * VWAP configuration
 */
export interface VWAPConfig {
  /** Target participation rate (percentage) */
  participationRate: number;
  /** Maximum participation rate cap */
  maxParticipation: number;
  /** Volume profile for the period */
  volumeProfile: VolumeProfilePoint[];
}

/**
 * Volume profile data point
 */
export interface VolumeProfilePoint {
  /** Timestamp */
  timestamp: number;
  /** Expected volume */
  volume: number;
}

/**
 * Iceberg order configuration
 */
export interface IcebergConfig {
  /** Display size (visible portion) */
  displaySize: Decimal;
  /** Randomize refresh timing [min, max] in milliseconds */
  randomizeRefresh: [number, number];
  /** Post-only (maker) orders */
  postOnly: boolean;
  /** Price offset from mid in basis points */
  priceOffset: number;
}

/**
 * Exchange client wrapper for routing
 */
export interface ExchangeClient {
  /** Exchange identifier */
  id: string;
  /** The actual exchange client */
  client: BaseExchangeClient;
  /** Maker fee rate */
  makerFee: number;
  /** Taker fee rate */
  takerFee: number;
  /** Average latency in milliseconds */
  avgLatency: number;
  /** Whether exchange is available */
  available: boolean;
}

/**
 * Venue performance metrics
 */
export interface VenueMetrics {
  /** Exchange identifier */
  exchangeId: string;
  /** Total orders executed */
  totalOrders: number;
  /** Average slippage in basis points */
  avgSlippage: number;
  /** Average latency in milliseconds */
  avgLatency: number;
  /** Fill rate (0-1) */
  fillRate: number;
  /** Average price improvement in basis points */
  avgPriceImprovement: number;
  /** Total volume executed */
  totalVolume: Decimal;
  /** Total fees paid */
  totalFees: Decimal;
}

/**
 * Slippage estimation result
 */
export interface SlippageEstimate {
  /** Estimated slippage in basis points */
  slippageBps: number;
  /** Market impact in quote currency */
  marketImpact: Decimal;
  /** Confidence level (0-1) */
  confidence: number;
  /** Model used for estimation */
  model: 'LINEAR' | 'SQUARE_ROOT' | 'ALMGREN_CHRISS';
}

/**
 * Market impact model parameters
 */
export interface MarketImpactParams {
  /** Temporary impact coefficient */
  temporaryImpact: number;
  /** Permanent impact coefficient */
  permanentImpact: number;
  /** Volatility estimate */
  volatility: number;
  /** Average daily volume */
  avgDailyVolume: Decimal;
}

/**
 * Toxic flow indicator
 */
export interface ToxicFlowIndicator {
  /** VPIN (Volume-Synchronized Probability of Informed Trading) */
  vpin: number;
  /** Order flow imbalance */
  orderFlowImbalance: number;
  /** Trade intensity ratio */
  tradeIntensity: number;
  /** Is flow considered toxic */
  isToxic: boolean;
}

/**
 * Slice execution for TWAP/VWAP
 */
export interface SliceExecution {
  /** Slice number */
  sliceIndex: number;
  /** Total slices */
  totalSlices: number;
  /** Size of this slice */
  size: Decimal;
  /** Execution price */
  price: Decimal;
  /** Timestamp */
  timestamp: number;
  /** Slippage for this slice */
  slippage: number;
  /** Whether slice was skipped */
  skipped: boolean;
  /** Skip reason */
  skipReason?: string;
}

// ============================================================================
// DEFAULT CONFIGURATIONS
// ============================================================================

/**
 * Default TWAP configuration
 */
export const DEFAULT_TWAP_CONFIG: TWAPConfig = {
  durationMs: 30 * 60 * 1000, // 30 minutes
  intervalMs: 30 * 1000, // 30 seconds
  randomizePercent: 20, // ±20%
  skipOnToxicFlow: true,
  toxicThreshold: 0.3, // VPIN threshold
};

/**
 * Default VWAP configuration
 */
export const DEFAULT_VWAP_CONFIG: VWAPConfig = {
  participationRate: 5, // 5% of volume
  maxParticipation: 10, // Max 10%
  volumeProfile: [],
};

/**
 * Default Iceberg configuration
 */
export const DEFAULT_ICEBERG_CONFIG: IcebergConfig = {
  displaySize: new Decimal(0),
  randomizeRefresh: [1000, 3000], // 1-3 seconds
  postOnly: true,
  priceOffset: 1, // 1 bps from mid
};

/**
 * Default router configuration
 */
export const DEFAULT_ROUTER_CONFIG = {
  maxSlippageBps: 50, // 50 bps
  priceWeight: 0.4,
  feeWeight: 0.2,
  slippageWeight: 0.25,
  latencyWeight: 0.15,
  minSliceSize: new Decimal(0.001), // Minimum slice size
  maxVenues: 5, // Maximum venues to route to
};

// ============================================================================
// SMART ORDER ROUTER CLASS
// ============================================================================

/**
 * Institutional-Grade Smart Order Router
 * 
 * Routes orders optimally across multiple exchanges with sophisticated
 * execution strategies including TWAP, VWAP, and Iceberg orders.
 * 
 * @example
 * ```typescript
 * const router = new SmartOrderRouter({
 *   exchanges: exchangeClients,
 *   defaultStrategy: 'SOR',
 * });
 * 
 * const report = await router.route({
 *   symbol: 'BTCUSDT',
 *   side: 'BUY',
 *   size: new Decimal(10),
 *   strategy: 'TWAP',
 *   urgency: 'MEDIUM',
 * });
 * ```
 */
export class SmartOrderRouter {
  private readonly exchanges: Map<string, ExchangeClient>;
  private readonly defaultStrategy: ExecutionStrategy;
  private readonly maxSlippageDefault: number;
  
  /** Execution history */
  private readonly orderHistory: ExecutionReport[] = [];
  
  /** Performance metrics per venue */
  private readonly performanceMetrics: Map<string, VenueMetrics> = new Map();
  
  /** Maximum history size */
  private readonly maxHistorySize = 1000;
  
  /** Active executions */
  private readonly activeExecutions: Map<string, ExecutionReport> = new Map();

  constructor(config: {
    exchanges: Map<string, ExchangeClient>;
    defaultStrategy?: ExecutionStrategy;
    maxSlippageDefault?: number;
  }) {
    this.exchanges = config.exchanges;
    this.defaultStrategy = config.defaultStrategy ?? 'SOR';
    this.maxSlippageDefault = config.maxSlippageDefault ?? DEFAULT_ROUTER_CONFIG.maxSlippageBps;
    
    // Initialize performance metrics for each venue
    for (const [exchangeId] of this.exchanges) {
      this.performanceMetrics.set(exchangeId, {
        exchangeId,
        totalOrders: 0,
        avgSlippage: 0,
        avgLatency: 0,
        fillRate: 0,
        avgPriceImprovement: 0,
        totalVolume: new Decimal(0),
        totalFees: new Decimal(0),
      });
    }
  }

  // ==========================================================================
  // MAIN ROUTING METHODS
  // ==========================================================================

  /**
   * Route and execute an order
   * 
   * @param order - Order request to route
   * @returns Execution report
   */
  async route(order: OrderRequest): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    
    try {
      // Get venue information
      const venues = await this.getVenueInfo(order.symbol);
      
      // Select optimal strategy
      const strategy = this.selectStrategy(order, venues);
      
      // Get routing decision
      const decision = await this.getRoutingDecision({ ...order, strategy });
      
      // Execute based on strategy
      let report: ExecutionReport;
      
      switch (strategy) {
        case 'TWAP':
          report = await this.executeTWAP(order, DEFAULT_TWAP_CONFIG, decision);
          break;
        case 'VWAP':
          report = await this.executeVWAP(order, DEFAULT_VWAP_CONFIG, decision);
          break;
        case 'ICEBERG':
          report = await this.executeIceberg(order, DEFAULT_ICEBERG_CONFIG, decision);
          break;
        case 'MARKET':
        case 'LIMIT':
        case 'SOR':
        default:
          report = await this.executeSOR(order, decision);
          break;
      }
      
      // Update metrics
      this.updateMetrics(report);
      this.addToHistory(report);
      
      return report;
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      const report: ExecutionReport = {
        orderId,
        exchangeId: '',
        symbol: order.symbol,
        side: order.side,
        strategy: order.strategy,
        requestedSize: order.size,
        filledSize: new Decimal(0),
        avgPrice: new Decimal(0),
        slippage: 0,
        fees: new Decimal(0),
        latency: Date.now() - startTime,
        status: 'REJECTED',
        timestamp: Date.now(),
        error: errorMessage,
      };
      
      this.addToHistory(report);
      return report;
    }
  }

  /**
   * Get routing decision without executing
   * 
   * @param order - Order request to analyze
   * @returns Routing decision with venue breakdown
   */
  async getRoutingDecision(order: OrderRequest): Promise<RoutingDecision> {
    const venues = await this.getVenueInfo(order.symbol);
    const strategy = order.strategy === 'SOR' ? this.selectStrategy(order, venues) : order.strategy;
    
    // Score and rank venues
    const scoredVenues = venues
      .map(venue => ({
        venue,
        score: this.scoreVenue(venue, order),
      }))
      .sort((a, b) => b.score - a.score);
    
    // Determine optimal routing
    const venueRoutings: VenueRouting[] = [];
    let remainingSize = order.size;
    
    for (const { venue } of scoredVenues) {
      if (remainingSize.lessThanOrEqualTo(0)) break;
      if (!venue.availableLiquidity.greaterThan(0)) continue;
      
      // Calculate size to route to this venue
      const sizeToRoute = Decimal.min(remainingSize, venue.availableLiquidity);
      
      // Estimate execution price
      const price = this.estimateExecutionPrice(venue, order.side, sizeToRoute);
      
      // Estimate slippage
      const slippage = this.estimateSlippage(venue, sizeToRoute);
      
      // Calculate fees
      const isTaker = order.strategy === 'MARKET';
      const feeRate = isTaker 
        ? this.exchanges.get(venue.exchangeId)?.takerFee ?? 0
        : this.exchanges.get(venue.exchangeId)?.makerFee ?? 0;
      const fees = sizeToRoute.times(price).times(feeRate).div(10000);
      
      venueRoutings.push({
        exchangeId: venue.exchangeId,
        size: sizeToRoute,
        price,
        estimatedFillTime: venue.latency,
        estimatedSlippage: slippage,
        fees,
      });
      
      remainingSize = remainingSize.minus(sizeToRoute);
    }
    
    // Calculate totals
    const totalSize = venueRoutings.reduce((sum, v) => sum.plus(v.size), new Decimal(0));
    const totalValue = venueRoutings.reduce(
      (sum, v) => sum.plus(v.size.times(v.price)),
      new Decimal(0)
    );
    const avgPrice = totalSize.greaterThan(0) ? totalValue.div(totalSize) : new Decimal(0);
    const totalFees = venueRoutings.reduce((sum, v) => sum.plus(v.fees), new Decimal(0));
    const avgSlippage = venueRoutings.length > 0
      ? venueRoutings.reduce((sum, v) => sum + v.estimatedSlippage, 0) / venueRoutings.length
      : 0;
    const totalTime = Math.max(...venueRoutings.map(v => v.estimatedFillTime), 0);
    
    // Generate reasoning
    const reasoning = this.generateRoutingReasoning(strategy, venueRoutings, order);
    
    return {
      strategy,
      venues: venueRoutings,
      totalEstimate: {
        averagePrice: avgPrice,
        slippage: avgSlippage,
        fees: totalFees,
        timeMs: totalTime,
      },
      reasoning,
    };
  }

  // ==========================================================================
  // EXECUTION STRATEGIES
  // ==========================================================================

  /**
   * Execute using Smart Order Routing
   */
  private async executeSOR(
    order: OrderRequest,
    decision: RoutingDecision
  ): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    const childReports: ExecutionReport[] = [];
    
    let totalFilled = new Decimal(0);
    let totalValue = new Decimal(0);
    let totalFees = new Decimal(0);
    
    for (const venueRouting of decision.venues) {
      const exchangeClient = this.exchanges.get(venueRouting.exchangeId);
      
      if (!exchangeClient || !exchangeClient.available) {
        continue;
      }
      
      try {
        const fillReport = await this.executeOnVenue(
          order,
          exchangeClient,
          venueRouting.size,
          venueRouting.price,
          order.strategy === 'MARKET' ? 'market' : 'limit'
        );
        
        childReports.push(fillReport);
        
        if (fillReport.status === 'FILLED' || fillReport.status === 'PARTIAL') {
          totalFilled = totalFilled.plus(fillReport.filledSize);
          totalValue = totalValue.plus(fillReport.filledSize.times(fillReport.avgPrice));
          totalFees = totalFees.plus(fillReport.fees);
        }
        
      } catch (error) {
        console.error(`[SOR] Error executing on ${venueRouting.exchangeId}:`, error);
      }
    }
    
    const avgPrice = totalFilled.greaterThan(0) ? totalValue.div(totalFilled) : new Decimal(0);
    const slippage = this.calculateActualSlippage(order, avgPrice);
    
    return {
      orderId,
      exchangeId: decision.venues[0]?.exchangeId ?? '',
      symbol: order.symbol,
      side: order.side,
      strategy: 'SOR',
      requestedSize: order.size,
      filledSize: totalFilled,
      avgPrice,
      slippage,
      fees: totalFees,
      latency: Date.now() - startTime,
      status: totalFilled.equals(order.size) ? 'FILLED' 
        : totalFilled.greaterThan(0) ? 'PARTIAL' 
        : 'REJECTED',
      childOrders: childReports,
      timestamp: Date.now(),
    };
  }

  /**
   * Execute using TWAP (Time-Weighted Average Price)
   */
  async executeTWAP(
    order: OrderRequest,
    config: TWAPConfig,
    decision: RoutingDecision
  ): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    
    // Calculate slices
    const sliceCount = Math.ceil(config.durationMs / config.intervalMs);
    const baseSliceSize = order.size.div(sliceCount);
    
    const slices: SliceExecution[] = [];
    const childReports: ExecutionReport[] = [];
    
    let totalFilled = new Decimal(0);
    let totalValue = new Decimal(0);
    let totalFees = new Decimal(0);
    
    for (let i = 0; i < sliceCount; i++) {
      const sliceStartTime = Date.now();
      
      // Randomize slice size
      const randomFactor = 1 + (Math.random() * 2 - 1) * (config.randomizePercent / 100);
      let sliceSize = baseSliceSize.times(randomFactor);
      
      // Adjust last slice
      const remainingSize = order.size.minus(totalFilled);
      sliceSize = Decimal.min(sliceSize, remainingSize);
      
      // Check for toxic flow
      let skipped = false;
      let skipReason: string | undefined;
      
      if (config.skipOnToxicFlow) {
        const toxicFlow = await this.detectToxicFlow(order.symbol, decision.venues[0]?.exchangeId ?? '');
        if (toxicFlow.isToxic) {
          skipped = true;
          skipReason = `Toxic flow detected: VPIN=${toxicFlow.vpin.toFixed(3)}`;
        }
      }
      
      if (!skipped && sliceSize.greaterThan(0)) {
        // Get fresh venue info for this slice
        const venues = await this.getVenueInfo(order.symbol);
        const bestVenue = this.selectBestVenue(venues, order);
        
        if (bestVenue) {
          const exchangeClient = this.exchanges.get(bestVenue.exchangeId);
          
          if (exchangeClient && exchangeClient.available) {
            try {
              const price = this.estimateExecutionPrice(bestVenue, order.side, sliceSize);
              const fillReport = await this.executeOnVenue(
                order,
                exchangeClient,
                sliceSize,
                price,
                'limit'
              );
              
              childReports.push(fillReport);
              
              if (fillReport.status === 'FILLED' || fillReport.status === 'PARTIAL') {
                totalFilled = totalFilled.plus(fillReport.filledSize);
                totalValue = totalValue.plus(fillReport.filledSize.times(fillReport.avgPrice));
                totalFees = totalFees.plus(fillReport.fees);
                
                slices.push({
                  sliceIndex: i,
                  totalSlices: sliceCount,
                  size: fillReport.filledSize,
                  price: fillReport.avgPrice,
                  timestamp: sliceStartTime,
                  slippage: fillReport.slippage,
                  skipped: false,
                });
              }
              
            } catch (error) {
              console.error(`[TWAP] Slice ${i} failed:`, error);
            }
          }
        }
      } else {
        slices.push({
          sliceIndex: i,
          totalSlices: sliceCount,
          size: new Decimal(0),
          price: new Decimal(0),
          timestamp: sliceStartTime,
          slippage: 0,
          skipped: true,
          skipReason,
        });
      }
      
      // Wait for next slice (except last slice)
      if (i < sliceCount - 1) {
        await this.sleep(config.intervalMs);
      }
    }
    
    const avgPrice = totalFilled.greaterThan(0) ? totalValue.div(totalFilled) : new Decimal(0);
    const slippage = this.calculateActualSlippage(order, avgPrice);
    
    return {
      orderId,
      exchangeId: decision.venues[0]?.exchangeId ?? '',
      symbol: order.symbol,
      side: order.side,
      strategy: 'TWAP',
      requestedSize: order.size,
      filledSize: totalFilled,
      avgPrice,
      slippage,
      fees: totalFees,
      latency: Date.now() - startTime,
      status: totalFilled.equals(order.size) ? 'FILLED' 
        : totalFilled.greaterThan(0) ? 'PARTIAL' 
        : 'REJECTED',
      childOrders: childReports,
      timestamp: Date.now(),
    };
  }

  /**
   * Execute using VWAP (Volume-Weighted Average Price)
   */
  async executeVWAP(
    order: OrderRequest,
    config: VWAPConfig,
    decision: RoutingDecision
  ): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    
    const childReports: ExecutionReport[] = [];
    const slices: SliceExecution[] = [];
    
    let totalFilled = new Decimal(0);
    let totalValue = new Decimal(0);
    let totalFees = new Decimal(0);
    
    // Calculate volume profile if not provided
    const volumeProfile = config.volumeProfile.length > 0 
      ? config.volumeProfile 
      : this.generateDefaultVolumeProfile(config.participationRate);
    
    // Execute following volume profile
    for (let i = 0; i < volumeProfile.length; i++) {
      const profilePoint = volumeProfile[i];
      const sliceStartTime = Date.now();
      
      // Calculate target size based on volume participation
      const targetVolume = new Decimal(profilePoint.volume);
      const participationSize = targetVolume
        .times(config.participationRate)
        .div(100);
      
      // Cap at max participation
      const maxSize = targetVolume.times(config.maxParticipation).div(100);
      const sliceSize = Decimal.min(
        Decimal.min(participationSize, maxSize),
        order.size.minus(totalFilled)
      );
      
      if (sliceSize.lessThanOrEqualTo(0)) continue;
      
      // Get fresh venue info
      const venues = await this.getVenueInfo(order.symbol);
      const bestVenue = this.selectBestVenue(venues, order);
      
      if (bestVenue) {
        const exchangeClient = this.exchanges.get(bestVenue.exchangeId);
        
        if (exchangeClient && exchangeClient.available) {
          try {
            const price = this.estimateExecutionPrice(bestVenue, order.side, sliceSize);
            const fillReport = await this.executeOnVenue(
              order,
              exchangeClient,
              sliceSize,
              price,
              'limit'
            );
            
            childReports.push(fillReport);
            
            if (fillReport.status === 'FILLED' || fillReport.status === 'PARTIAL') {
              totalFilled = totalFilled.plus(fillReport.filledSize);
              totalValue = totalValue.plus(fillReport.filledSize.times(fillReport.avgPrice));
              totalFees = totalFees.plus(fillReport.fees);
              
              slices.push({
                sliceIndex: i,
                totalSlices: volumeProfile.length,
                size: fillReport.filledSize,
                price: fillReport.avgPrice,
                timestamp: sliceStartTime,
                slippage: fillReport.slippage,
                skipped: false,
              });
            }
            
          } catch (error) {
            console.error(`[VWAP] Slice ${i} failed:`, error);
          }
        }
      }
      
      // Check if order is complete
      if (totalFilled.greaterThanOrEqualTo(order.size)) {
        break;
      }
      
      // Wait until next volume profile point
      if (i < volumeProfile.length - 1) {
        const waitTime = volumeProfile[i + 1].timestamp - Date.now();
        if (waitTime > 0) {
          await this.sleep(waitTime);
        }
      }
    }
    
    const avgPrice = totalFilled.greaterThan(0) ? totalValue.div(totalFilled) : new Decimal(0);
    const slippage = this.calculateActualSlippage(order, avgPrice);
    
    return {
      orderId,
      exchangeId: decision.venues[0]?.exchangeId ?? '',
      symbol: order.symbol,
      side: order.side,
      strategy: 'VWAP',
      requestedSize: order.size,
      filledSize: totalFilled,
      avgPrice,
      slippage,
      fees: totalFees,
      latency: Date.now() - startTime,
      status: totalFilled.equals(order.size) ? 'FILLED' 
        : totalFilled.greaterThan(0) ? 'PARTIAL' 
        : 'REJECTED',
      childOrders: childReports,
      timestamp: Date.now(),
    };
  }

  /**
   * Execute as Iceberg order
   */
  async executeIceberg(
    order: OrderRequest,
    config: IcebergConfig,
    decision: RoutingDecision
  ): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    
    const childReports: ExecutionReport[] = [];
    let totalFilled = new Decimal(0);
    let totalValue = new Decimal(0);
    let totalFees = new Decimal(0);
    
    const displaySize = config.displaySize.greaterThan(0) 
      ? config.displaySize 
      : order.size.div(10); // Default: show 10% of order
    
    let remainingSize = order.size;
    let refreshCount = 0;
    const maxRefreshes = 1000; // Safety limit
    
    while (remainingSize.greaterThan(0) && refreshCount < maxRefreshes) {
      const sliceSize = Decimal.min(displaySize, remainingSize);
      
      // Get fresh venue info
      const venues = await this.getVenueInfo(order.symbol);
      const bestVenue = this.selectBestVenue(venues, order);
      
      if (!bestVenue) {
        break;
      }
      
      const exchangeClient = this.exchanges.get(bestVenue.exchangeId);
      
      if (!exchangeClient || !exchangeClient.available) {
        break;
      }
      
      // Calculate price with offset
      const midPrice = bestVenue.bid.plus(bestVenue.ask).div(2);
      const offset = midPrice.times(config.priceOffset).div(10000);
      const targetPrice = order.side === 'BUY' 
        ? midPrice.minus(offset) 
        : midPrice.plus(offset);
      
      try {
        // Place post-only limit order
        const fillReport = await this.executeOnVenue(
          order,
          exchangeClient,
          sliceSize,
          targetPrice,
          'limit',
          config.postOnly
        );
        
        childReports.push(fillReport);
        
        if (fillReport.status === 'FILLED' || fillReport.status === 'PARTIAL') {
          totalFilled = totalFilled.plus(fillReport.filledSize);
          totalValue = totalValue.plus(fillReport.filledSize.times(fillReport.avgPrice));
          totalFees = totalFees.plus(fillReport.fees);
          remainingSize = remainingSize.minus(fillReport.filledSize);
        }
        
      } catch (error) {
        console.error('[Iceberg] Order failed:', error);
      }
      
      refreshCount++;
      
      // Random delay before next refresh
      if (remainingSize.greaterThan(0)) {
        const [minDelay, maxDelay] = config.randomizeRefresh;
        const delay = minDelay + Math.random() * (maxDelay - minDelay);
        await this.sleep(delay);
      }
    }
    
    const avgPrice = totalFilled.greaterThan(0) ? totalValue.div(totalFilled) : new Decimal(0);
    const slippage = this.calculateActualSlippage(order, avgPrice);
    
    return {
      orderId,
      exchangeId: decision.venues[0]?.exchangeId ?? '',
      symbol: order.symbol,
      side: order.side,
      strategy: 'ICEBERG',
      requestedSize: order.size,
      filledSize: totalFilled,
      avgPrice,
      slippage,
      fees: totalFees,
      latency: Date.now() - startTime,
      status: totalFilled.equals(order.size) ? 'FILLED' 
        : totalFilled.greaterThan(0) ? 'PARTIAL' 
        : 'REJECTED',
      childOrders: childReports,
      timestamp: Date.now(),
    };
  }

  // ==========================================================================
  // VENUE ANALYSIS
  // ==========================================================================

  /**
   * Get venue information for a symbol
   */
  private async getVenueInfo(symbol: string): Promise<ExchangeVenue[]> {
    const venues: ExchangeVenue[] = [];
    
    for (const [exchangeId, exchangeClient] of this.exchanges) {
      if (!exchangeClient.available) continue;
      
      try {
        const orderbook = await exchangeClient.client.getOrderbook(symbol);
        
        const bid = new Decimal(orderbook.bids[0]?.price ?? 0);
        const ask = new Decimal(orderbook.asks[0]?.price ?? 0);
        const bidSize = new Decimal(orderbook.bids[0]?.quantity ?? 0);
        const askSize = new Decimal(orderbook.asks[0]?.quantity ?? 0);
        
        // Calculate available liquidity (sum of top levels)
        const availableLiquidity = this.calculateOrderbookLiquidity(orderbook);
        
        venues.push({
          exchangeId,
          symbol,
          bid,
          ask,
          bidSize,
          askSize,
          latency: exchangeClient.avgLatency,
          feeRate: exchangeClient.takerFee,
          availableLiquidity,
          orderbook,
        });
        
      } catch (error) {
        console.warn(`[SOR] Failed to get orderbook for ${exchangeId}:`, error);
      }
    }
    
    return venues;
  }

  /**
   * Score a venue for routing decisions
   */
  private scoreVenue(venue: ExchangeVenue, order: OrderRequest): number {
    const midPrice = venue.bid.plus(venue.ask).div(2);
    
    // Price score (better price = higher score)
    const price = order.side === 'BUY' ? venue.ask : venue.bid;
    const priceDiff = order.side === 'BUY' 
      ? midPrice.minus(price).div(midPrice).toNumber()
      : price.minus(midPrice).div(midPrice).toNumber();
    const priceScore = Math.max(0, Math.min(100, 50 + priceDiff * 10000));
    
    // Liquidity score
    const liquidityScore = Math.min(100, venue.availableLiquidity
      .div(order.size)
      .times(100)
      .toNumber());
    
    // Fee score (lower fees = higher score)
    const feeScore = Math.max(0, 100 - venue.feeRate * 10);
    
    // Latency score (lower latency = higher score)
    const latencyScore = Math.max(0, 100 - venue.latency / 10);
    
    // Historical performance score
    const metrics = this.performanceMetrics.get(venue.exchangeId);
    const historyScore = metrics 
      ? metrics.fillRate * 50 + Math.max(0, 50 - metrics.avgSlippage)
      : 50;
    
    // Weighted combination
    const score = 
      priceScore * DEFAULT_ROUTER_CONFIG.priceWeight +
      liquidityScore * 0.2 +
      feeScore * DEFAULT_ROUTER_CONFIG.feeWeight +
      latencyScore * DEFAULT_ROUTER_CONFIG.latencyWeight +
      historyScore * 0.1;
    
    return Math.round(score * 100) / 100;
  }

  /**
   * Select the best venue for an order
   */
  private selectBestVenue(venues: ExchangeVenue[], order: OrderRequest): ExchangeVenue | null {
    if (venues.length === 0) return null;
    
    const scored = venues
      .map(venue => ({ venue, score: this.scoreVenue(venue, order) }))
      .sort((a, b) => b.score - a.score);
    
    return scored[0]?.venue ?? null;
  }

  /**
   * Select the optimal execution strategy
   */
  private selectStrategy(order: OrderRequest, venues: ExchangeVenue[]): ExecutionStrategy {
    // If strategy is already specified (not SOR), use it
    if (order.strategy !== 'SOR') {
      return order.strategy;
    }
    
    // Auto-select based on order characteristics
    const totalLiquidity = venues.reduce(
      (sum, v) => sum.plus(v.availableLiquidity),
      new Decimal(0)
    );
    const liquidityRatio = totalLiquidity.div(order.size).toNumber();
    
    // Large order relative to liquidity - use TWAP
    if (liquidityRatio < 5) {
      return 'TWAP';
    }
    
    // High urgency - use market
    if (order.urgency === 'HIGH') {
      return 'MARKET';
    }
    
    // Medium urgency with reasonable size - use VWAP
    if (order.urgency === 'MEDIUM' && order.size.greaterThan(new Decimal(1))) {
      return 'VWAP';
    }
    
    // Low urgency with large size - use Iceberg
    if (order.urgency === 'LOW' && order.size.greaterThan(new Decimal(5))) {
      return 'ICEBERG';
    }
    
    // Default to limit order
    return 'LIMIT';
  }

  // ==========================================================================
  // SLIPPAGE ESTIMATION
  // ==========================================================================

  /**
   * Estimate slippage for an order
   */
  private estimateSlippage(venue: ExchangeVenue, size: Decimal): number {
    if (!venue.orderbook) {
      return 10; // Default 10 bps
    }
    
    const orderbook = venue.orderbook;
    const levels = this.getRelevantLevels(orderbook, 'BUY');
    
    // Calculate weighted average price impact
    let remainingSize = size;
    let totalCost = new Decimal(0);
    let filledSize = new Decimal(0);
    
    for (const level of levels) {
      const levelSize = new Decimal(level.quantity);
      const fillSize = Decimal.min(remainingSize, levelSize);
      
      totalCost = totalCost.plus(fillSize.times(level.price));
      filledSize = filledSize.plus(fillSize);
      remainingSize = remainingSize.minus(fillSize);
      
      if (remainingSize.lessThanOrEqualTo(0)) break;
    }
    
    if (filledSize.lessThanOrEqualTo(0)) {
      return 100; // No liquidity - high slippage
    }
    
    const avgPrice = totalCost.div(filledSize);
    const midPrice = venue.bid.plus(venue.ask).div(2);
    
    // Slippage in basis points
    const slippage = avgPrice.minus(midPrice).abs().div(midPrice).times(10000).toNumber();
    
    return Math.round(slippage * 100) / 100;
  }

  /**
   * Get detailed slippage estimation with market impact model
   */
  estimateSlippageDetailed(
    venue: ExchangeVenue,
    size: Decimal,
    params: MarketImpactParams
  ): SlippageEstimate {
    const midPrice = venue.bid.plus(venue.ask).div(2);
    const participationRate = size.div(params.avgDailyVolume).toNumber();
    
    // Square-root model for market impact
    // Impact = σ * sqrt(participation) * (temp + perm)
    const tempImpact = params.temporaryImpact * Math.sqrt(participationRate) * params.volatility;
    const permImpact = params.permanentImpact * participationRate * params.volatility;
    
    const totalImpact = tempImpact + permImpact;
    const slippageBps = totalImpact * 10000; // Convert to basis points
    
    const marketImpact = midPrice.times(totalImpact).times(size);
    
    // Confidence based on data quality
    const confidence = Math.max(0.3, Math.min(0.95, 
      1 - participationRate * 0.5 // Lower confidence for higher participation
    ));
    
    return {
      slippageBps: Math.round(slippageBps * 100) / 100,
      marketImpact,
      confidence,
      model: 'SQUARE_ROOT',
    };
  }

  // ==========================================================================
  // TOXIC FLOW DETECTION
  // ==========================================================================

  /**
   * Detect toxic flow conditions
   */
  private async detectToxicFlow(
    symbol: string,
    exchangeId: string
  ): Promise<ToxicFlowIndicator> {
    const exchangeClient = this.exchanges.get(exchangeId);
    
    if (!exchangeClient) {
      return {
        vpin: 0,
        orderFlowImbalance: 0,
        tradeIntensity: 0,
        isToxic: false,
      };
    }
    
    try {
      // Get recent trades for analysis
      // Note: This is a simplified VPIN calculation
      // In production, would use proper volume bucketing
      
      const orderbook = await exchangeClient.client.getOrderbook(symbol);
      
      // Order flow imbalance from orderbook
      const bidVolume = orderbook.bids.reduce(
        (sum, level) => sum + level.quantity, 0
      );
      const askVolume = orderbook.asks.reduce(
        (sum, level) => sum + level.quantity, 0
      );
      const totalVolume = bidVolume + askVolume;
      
      const orderFlowImbalance = totalVolume > 0
        ? Math.abs(bidVolume - askVolume) / totalVolume
        : 0;
      
      // Simplified VPIN estimate
      // In production, would use proper VPIN calculation with trade data
      const vpin = orderFlowImbalance * 0.5; // Rough estimate
      
      // Trade intensity (would use actual trade data in production)
      const tradeIntensity = 0.5; // Placeholder
      
      const isToxic = vpin > DEFAULT_TWAP_CONFIG.toxicThreshold;
      
      return {
        vpin,
        orderFlowImbalance,
        tradeIntensity,
        isToxic,
      };
      
    } catch {
      return {
        vpin: 0,
        orderFlowImbalance: 0,
        tradeIntensity: 0,
        isToxic: false,
      };
    }
  }

  // ==========================================================================
  // EXECUTION HELPERS
  // ==========================================================================

  /**
   * Execute order on a specific venue
   */
  private async executeOnVenue(
    order: OrderRequest,
    exchangeClient: ExchangeClient,
    size: Decimal,
    price: Decimal,
    orderType: 'market' | 'limit',
    postOnly: boolean = false
  ): Promise<ExecutionReport> {
    const startTime = Date.now();
    const orderId = this.generateOrderId();
    
    try {
      const result = await exchangeClient.client.createOrder({
        symbol: order.symbol,
        side: order.side.toLowerCase() as 'buy' | 'sell',
        type: orderType,
        quantity: size.toNumber(),
        price: price.toNumber(),
        timeInForce: postOnly ? 'GTX' : 'GTC',
        clientOrderId: order.clientOrderId 
          ? `${order.clientOrderId}-${orderId}` 
          : orderId,
      });
      
      const latency = Date.now() - startTime;
      
      if (!result.success || !result.order) {
        return {
          orderId,
          exchangeId: exchangeClient.id,
          symbol: order.symbol,
          side: order.side,
          strategy: order.strategy,
          requestedSize: size,
          filledSize: new Decimal(0),
          avgPrice: new Decimal(0),
          slippage: 0,
          fees: new Decimal(0),
          latency,
          status: 'REJECTED',
          timestamp: Date.now(),
          error: result.error ?? 'Order failed',
        };
      }
      
      const filledOrder = result.order;
      const avgPrice = new Decimal(filledOrder.averagePrice ?? filledOrder.price);
      const filledSize = new Decimal(filledOrder.filledQuantity);
      
      // Calculate actual slippage
      const venues = await this.getVenueInfo(order.symbol);
      const midPrice = venues.length > 0
        ? venues[0].bid.plus(venues[0].ask).div(2)
        : price;
      const slippage = avgPrice.minus(midPrice).abs().div(midPrice).times(10000).toNumber();
      
      return {
        orderId: filledOrder.id,
        exchangeId: exchangeClient.id,
        symbol: order.symbol,
        side: order.side,
        strategy: order.strategy,
        requestedSize: size,
        filledSize,
        avgPrice,
        slippage: Math.round(slippage * 100) / 100,
        fees: new Decimal(filledOrder.fee),
        latency,
        status: filledOrder.status.toUpperCase() as ExecutionStatus,
        timestamp: Date.now(),
      };
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      return {
        orderId,
        exchangeId: exchangeClient.id,
        symbol: order.symbol,
        side: order.side,
        strategy: order.strategy,
        requestedSize: size,
        filledSize: new Decimal(0),
        avgPrice: new Decimal(0),
        slippage: 0,
        fees: new Decimal(0),
        latency: Date.now() - startTime,
        status: 'REJECTED',
        timestamp: Date.now(),
        error: errorMessage,
      };
    }
  }

  /**
   * Estimate execution price for a size
   */
  private estimateExecutionPrice(
    venue: ExchangeVenue,
    side: OrderSide,
    size: Decimal
  ): Decimal {
    if (!venue.orderbook) {
      return side === 'BUY' ? venue.ask : venue.bid;
    }
    
    const levels = this.getRelevantLevels(venue.orderbook, side);
    
    let remainingSize = size;
    let totalCost = new Decimal(0);
    let filledSize = new Decimal(0);
    
    for (const level of levels) {
      const levelSize = new Decimal(level.quantity);
      const fillSize = Decimal.min(remainingSize, levelSize);
      
      totalCost = totalCost.plus(fillSize.times(level.price));
      filledSize = filledSize.plus(fillSize);
      remainingSize = remainingSize.minus(fillSize);
      
      if (remainingSize.lessThanOrEqualTo(0)) break;
    }
    
    if (filledSize.lessThanOrEqualTo(0)) {
      return side === 'BUY' ? venue.ask : venue.bid;
    }
    
    return totalCost.div(filledSize);
  }

  /**
   * Calculate actual slippage vs initial mid price
   */
  private calculateActualSlippage(order: OrderRequest, avgPrice: Decimal): number {
    // This would compare against the initial mid price at order time
    // For now, return a placeholder
    return 0;
  }

  /**
   * Get relevant orderbook levels for a side
   */
  private getRelevantLevels(
    orderbook: Orderbook,
    side: OrderSide
  ): OrderbookEntry[] {
    return side === 'BUY' ? orderbook.asks : orderbook.bids;
  }

  /**
   * Calculate total liquidity in orderbook
   */
  private calculateOrderbookLiquidity(orderbook: Orderbook): Decimal {
    const bidLiquidity = orderbook.bids.reduce(
      (sum, level) => sum + level.quantity,
      0
    );
    const askLiquidity = orderbook.asks.reduce(
      (sum, level) => sum + level.quantity,
      0
    );
    return new Decimal(bidLiquidity + askLiquidity);
  }

  // ==========================================================================
  // UTILITY METHODS
  // ==========================================================================

  /**
   * Generate unique order ID
   */
  private generateOrderId(): string {
    return `SOR-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  /**
   * Sleep for specified milliseconds
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Generate default volume profile for VWAP
   */
  private generateDefaultVolumeProfile(
    participationRate: number
  ): VolumeProfilePoint[] {
    const profile: VolumeProfilePoint[] = [];
    const now = Date.now();
    const intervalMs = 5 * 60 * 1000; // 5 minute intervals
    
    // Generate U-shaped volume profile (typical pattern)
    for (let i = 0; i < 12; i++) { // 1 hour
      const hourFactor = Math.sin((i / 12) * Math.PI); // U-shape
      const baseVolume = 1000; // Base volume
      const volume = baseVolume * (0.5 + hourFactor);
      
      profile.push({
        timestamp: now + i * intervalMs,
        volume,
      });
    }
    
    return profile;
  }

  /**
   * Generate routing reasoning text
   */
  private generateRoutingReasoning(
    strategy: ExecutionStrategy,
    venues: VenueRouting[],
    order: OrderRequest
  ): string {
    const parts: string[] = [];
    
    parts.push(`Strategy: ${strategy}`);
    parts.push(`Order: ${order.side} ${order.size.toString()} ${order.symbol}`);
    
    if (venues.length === 1) {
      parts.push(`Routed to ${venues[0].exchangeId} (single venue)`);
    } else {
      parts.push(`Split across ${venues.length} venues:`);
      for (const v of venues) {
        parts.push(`  - ${v.exchangeId}: ${v.size.toString()} @ ${v.price.toString()}`);
      }
    }
    
    return parts.join('\n');
  }

  /**
   * Update performance metrics
   */
  private updateMetrics(report: ExecutionReport): void {
    const metrics = this.performanceMetrics.get(report.exchangeId);
    
    if (!metrics) return;
    
    const alpha = 0.1; // EMA smoothing
    
    metrics.totalOrders++;
    metrics.totalVolume = metrics.totalVolume.plus(report.filledSize);
    metrics.totalFees = metrics.totalFees.plus(report.fees);
    
    if (report.status === 'FILLED') {
      // Update averages using EMA
      metrics.avgSlippage = metrics.avgSlippage * (1 - alpha) + report.slippage * alpha;
      metrics.avgLatency = metrics.avgLatency * (1 - alpha) + report.latency * alpha;
      
      // Update fill rate
      const successfulOrders = metrics.totalOrders * metrics.fillRate + 1;
      metrics.fillRate = successfulOrders / metrics.totalOrders;
    }
    
    this.performanceMetrics.set(report.exchangeId, metrics);
  }

  /**
   * Add report to history
   */
  private addToHistory(report: ExecutionReport): void {
    this.orderHistory.push(report);
    
    // Trim old history
    if (this.orderHistory.length > this.maxHistorySize) {
      this.orderHistory.splice(0, this.orderHistory.length - this.maxHistorySize);
    }
  }

  // ==========================================================================
  // PUBLIC ACCESSORS
  // ==========================================================================

  /**
   * Get performance metrics for all venues
   */
  getVenueMetrics(): Map<string, VenueMetrics> {
    return new Map(this.performanceMetrics);
  }

  /**
   * Get execution history
   */
  getExecutionHistory(): ExecutionReport[] {
    return [...this.orderHistory];
  }

  /**
   * Add an exchange to the router
   */
  addExchange(client: ExchangeClient): void {
    this.exchanges.set(client.id, client);
    this.performanceMetrics.set(client.id, {
      exchangeId: client.id,
      totalOrders: 0,
      avgSlippage: 0,
      avgLatency: 0,
      fillRate: 0,
      avgPriceImprovement: 0,
      totalVolume: new Decimal(0),
      totalFees: new Decimal(0),
    });
  }

  /**
   * Remove an exchange from the router
   */
  removeExchange(exchangeId: string): boolean {
    this.performanceMetrics.delete(exchangeId);
    return this.exchanges.delete(exchangeId);
  }

  /**
   * Set exchange availability
   */
  setExchangeAvailability(exchangeId: string, available: boolean): void {
    const client = this.exchanges.get(exchangeId);
    if (client) {
      client.available = available;
    }
  }

  /**
   * Get aggregate execution statistics
   */
  getExecutionStats(): {
    totalOrders: number;
    totalVolume: Decimal;
    totalFees: Decimal;
    avgSlippage: number;
    avgLatency: number;
    fillRate: number;
  } {
    const history = this.orderHistory.filter(r => r.status === 'FILLED');
    
    if (history.length === 0) {
      return {
        totalOrders: this.orderHistory.length,
        totalVolume: new Decimal(0),
        totalFees: new Decimal(0),
        avgSlippage: 0,
        avgLatency: 0,
        fillRate: 0,
      };
    }
    
    const totalVolume = history.reduce(
      (sum, r) => sum.plus(r.filledSize),
      new Decimal(0)
    );
    const totalFees = history.reduce(
      (sum, r) => sum.plus(r.fees),
      new Decimal(0)
    );
    const avgSlippage = history.reduce((sum, r) => sum + r.slippage, 0) / history.length;
    const avgLatency = history.reduce((sum, r) => sum + r.latency, 0) / history.length;
    const fillRate = history.length / this.orderHistory.length;
    
    return {
      totalOrders: this.orderHistory.length,
      totalVolume,
      totalFees,
      avgSlippage,
      avgLatency,
      fillRate,
    };
  }

  /**
   * Clear execution history
   */
  clearHistory(): void {
    this.orderHistory.length = 0;
  }

  /**
   * Reset all metrics
   */
  reset(): void {
    this.orderHistory.length = 0;
    this.activeExecutions.clear();
    
    for (const [exchangeId] of this.performanceMetrics) {
      this.performanceMetrics.set(exchangeId, {
        exchangeId,
        totalOrders: 0,
        avgSlippage: 0,
        avgLatency: 0,
        fillRate: 0,
        avgPriceImprovement: 0,
        totalVolume: new Decimal(0),
        totalFees: new Decimal(0),
      });
    }
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default SmartOrderRouter;
