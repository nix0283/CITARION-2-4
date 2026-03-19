/**
 * Smart Order Router
 * 
 * Production-ready intelligent order routing for multi-exchange execution.
 * Optimizes for best execution price, lowest fees, and minimal slippage.
 * 
 * Features:
 * - Multi-exchange routing optimization
 * - Fee-aware execution
 * - Slippage estimation
 * - Latency tracking
 * - Execution scoring and ranking
 * 
 * @created 2025-01 - Task 1-d
 */

import type { BaseExchangeClient } from '@/lib/exchange/base-client';
import type { OrderSide, OrderType } from '@/lib/exchange/types';

// ============================================================================
// TYPES
// ============================================================================

/**
 * Order to route
 */
export interface Order {
  /** Trading symbol (e.g., 'BTCUSDT') */
  symbol: string;
  /** Order side: BUY or SELL */
  side: OrderSide | 'BUY' | 'SELL';
  /** Order type */
  type: OrderType | 'MARKET' | 'LIMIT';
  /** Order quantity */
  quantity: number;
  /** Limit price (for limit orders) */
  price?: number;
  /** Time in force */
  timeInForce?: 'GTC' | 'IOC' | 'FOK' | 'POST_ONLY';
  /** Client order ID */
  clientOrderId?: string;
  /** Reduce only flag */
  reduceOnly?: boolean;
}

/**
 * Routing result for a single venue
 */
export interface RoutingResult {
  /** Exchange identifier */
  exchange: string;
  /** Estimated execution price */
  price: number;
  /** Estimated fill time in milliseconds */
  estimatedFillTime: number;
  /** Estimated fees in quote currency */
  fees: number;
  /** Estimated slippage as percentage */
  slippageEstimate: number;
  /** Execution quality score (0-100) */
  score: number;
  /** Available liquidity at price */
  availableLiquidity: number;
  /** Maker/taker fee rates */
  feeRates: {
    maker: number;
    taker: number;
  };
}

/**
 * Execution report after order is filled
 */
export interface ExecutionReport {
  /** Order ID from exchange */
  orderId: string;
  /** Exchange where order was executed */
  exchange: string;
  /** Trading symbol */
  symbol: string;
  /** Order side */
  side: 'BUY' | 'SELL';
  /** Execution price */
  price: number;
  /** Order quantity */
  quantity: number;
  /** Filled quantity */
  filledQuantity: number;
  /** Fees paid */
  fees: number;
  /** Execution latency in milliseconds */
  latency: number;
  /** Timestamp of execution */
  timestamp: number;
  /** Average execution price */
  avgPrice: number;
  /** Slippage from expected price */
  slippage: number;
  /** Success flag */
  success: boolean;
  /** Error message if failed */
  error?: string;
}

/**
 * Exchange client wrapper for routing
 */
export interface ExchangeClient {
  /** Exchange identifier */
  id: string;
  /** The actual exchange client */
  client: BaseExchangeClient;
  /** Maker fee rate (e.g., 0.0002 for 0.02%) */
  makerFee: number;
  /** Taker fee rate */
  takerFee: number;
  /** Average latency in ms */
  avgLatency: number;
  /** Whether exchange is available */
  available: boolean;
}

/**
 * Configuration for the smart order router
 */
export interface SmartRouterConfig {
  /** Maximum slippage tolerance (percentage, e.g., 0.1 for 0.1%) */
  maxSlippagePercent: number;
  /** Weight for price in scoring (0-1) */
  priceWeight: number;
  /** Weight for fees in scoring (0-1) */
  feeWeight: number;
  /** Weight for slippage in scoring (0-1) */
  slippageWeight: number;
  /** Weight for latency in scoring (0-1) */
  latencyWeight: number;
  /** Maximum execution time to wait (ms) */
  maxExecutionTimeMs: number;
  /** Enable parallel routing to multiple venues */
  enableParallelRouting: boolean;
  /** Maximum venues to route to in parallel */
  maxParallelVenues: number;
}

/**
 * Default configuration
 */
export const DEFAULT_SMART_ROUTER_CONFIG: SmartRouterConfig = {
  maxSlippagePercent: 0.1,
  priceWeight: 0.4,
  feeWeight: 0.2,
  slippageWeight: 0.25,
  latencyWeight: 0.15,
  maxExecutionTimeMs: 5000,
  enableParallelRouting: false,
  maxParallelVenues: 2,
};

/**
 * Venue statistics for adaptive routing
 */
interface VenueStats {
  exchange: string;
  totalOrders: number;
  successfulOrders: number;
  avgLatency: number;
  avgSlippage: number;
  totalFees: number;
  lastError?: string;
  lastErrorTime?: number;
}

// ============================================================================
// SMART ORDER ROUTER
// ============================================================================

/**
 * Smart Order Router
 * 
 * Routes orders to the best exchange venue based on:
 * - Execution price
 * - Fee structure
 * - Estimated slippage
 * - Historical latency
 * 
 * @example
 * ```typescript
 * const router = new SmartOrderRouter(exchanges);
 * 
 * // Get best venue for an order
 * const result = await router.getBestVenue(order);
 * 
 * // Route and execute the order
 * const report = await router.routeOrder(order);
 * ```
 */
export class SmartOrderRouter {
  private exchanges: Map<string, ExchangeClient>;
  private config: SmartRouterConfig;
  
  /** Execution history */
  private routingHistory: ExecutionReport[] = [];
  
  /** Venue statistics for adaptive routing */
  private venueStats: Map<string, VenueStats> = new Map();
  
  /** Maximum history size */
  private readonly maxHistorySize = 1000;

  constructor(
    exchanges: Map<string, ExchangeClient>,
    config: Partial<SmartRouterConfig> = {}
  ) {
    this.exchanges = exchanges;
    this.config = { ...DEFAULT_SMART_ROUTER_CONFIG, ...config };
    
    // Initialize venue stats
    for (const [exchangeId] of exchanges) {
      this.venueStats.set(exchangeId, {
        exchange: exchangeId,
        totalOrders: 0,
        successfulOrders: 0,
        avgLatency: 0,
        avgSlippage: 0,
        totalFees: 0,
      });
    }
  }

  /**
   * Route an order to the best venue and execute
   * 
   * @param order - Order to route and execute
   * @returns Execution report
   */
  async routeOrder(order: Order): Promise<ExecutionReport> {
    const startTime = Date.now();
    
    try {
      // Get best venue
      const bestVenue = await this.getBestVenue(order);
      
      if (!bestVenue) {
        return this.createErrorReport(
          order,
          'No available venue for execution',
          Date.now() - startTime
        );
      }

      // Get exchange client
      const exchangeClient = this.exchanges.get(bestVenue.exchange);
      
      if (!exchangeClient || !exchangeClient.available) {
        return this.createErrorReport(
          order,
          `Exchange ${bestVenue.exchange} not available`,
          Date.now() - startTime
        );
      }

      // Execute the order
      const report = await this.executeOnVenue(order, exchangeClient, bestVenue);
      
      // Update statistics
      this.updateVenueStats(report);
      
      // Store in history
      this.addToHistory(report);
      
      return report;
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      const report = this.createErrorReport(order, errorMessage, Date.now() - startTime);
      this.addToHistory(report);
      
      return report;
    }
  }

  /**
   * Get the best venue for an order without executing
   * 
   * @param order - Order to analyze
   * @returns Best routing result or null if no venue available
   */
  async getBestVenue(order: Order): Promise<RoutingResult | null> {
    const results: RoutingResult[] = [];

    // Get routing results from all available exchanges
    for (const [exchangeId, exchangeClient] of this.exchanges) {
      if (!exchangeClient.available) continue;

      try {
        const result = await this.analyzeVenue(order, exchangeClient);
        results.push(result);
      } catch (error) {
        console.warn(`[SmartOrderRouter] Failed to analyze ${exchangeId}:`, error);
      }
    }

    if (results.length === 0) {
      return null;
    }

    // Sort by score (highest first)
    results.sort((a, b) => b.score - a.score);

    return results[0];
  }

  /**
   * Analyze a venue for potential execution
   */
  private async analyzeVenue(
    order: Order,
    exchangeClient: ExchangeClient
  ): Promise<RoutingResult> {
    const exchange = exchangeClient.id;
    
    // Get current orderbook
    const orderbook = await exchangeClient.client.getOrderbook(order.symbol);
    
    // Determine execution price based on order type
    const isBuy = order.side.toUpperCase() === 'BUY';
    const isMarket = order.type.toUpperCase() === 'MARKET';
    
    let executionPrice: number;
    let availableLiquidity: number;
    
    if (isMarket) {
      // Market order: use opposite side of book
      if (isBuy) {
        // Buy market order takes from asks
        executionPrice = this.calculateWeightedPrice(orderbook.asks, order.quantity);
        availableLiquidity = this.calculateAvailableLiquidity(orderbook.asks, order.quantity);
      } else {
        // Sell market order takes from bids
        executionPrice = this.calculateWeightedPrice(orderbook.bids, order.quantity);
        availableLiquidity = this.calculateAvailableLiquidity(orderbook.bids, order.quantity);
      }
    } else {
      // Limit order: use specified price or best price
      executionPrice = order.price ?? (isBuy ? orderbook.asks[0]?.price : orderbook.bids[0]?.price);
      availableLiquidity = this.calculateAvailableLiquidityAtPrice(
        isBuy ? orderbook.asks : orderbook.bids,
        executionPrice,
        isBuy
      );
    }

    // Calculate slippage
    const midPrice = (orderbook.bids[0]?.price + orderbook.asks[0]?.price) / 2;
    const slippageEstimate = Math.abs((executionPrice - midPrice) / midPrice) * 100;

    // Calculate fees
    const isTaker = isMarket;
    const feeRate = isTaker ? exchangeClient.takerFee : exchangeClient.makerFee;
    const fees = executionPrice * order.quantity * feeRate;

    // Estimate fill time based on order type and venue stats
    const venueStats = this.venueStats.get(exchange);
    const estimatedFillTime = isMarket 
      ? exchangeClient.avgLatency 
      : (venueStats?.avgLatency ?? exchangeClient.avgLatency) * 2;

    // Calculate execution score
    const score = this.calculateExecutionScore(
      executionPrice,
      midPrice,
      fees,
      slippageEstimate,
      estimatedFillTime,
      isBuy
    );

    return {
      exchange,
      price: executionPrice,
      estimatedFillTime,
      fees,
      slippageEstimate,
      score,
      availableLiquidity,
      feeRates: {
        maker: exchangeClient.makerFee,
        taker: exchangeClient.takerFee,
      },
    };
  }

  /**
   * Calculate weighted execution price from orderbook levels
   */
  private calculateWeightedPrice(
    levels: Array<{ price: number; quantity: number }>,
    quantity: number
  ): number {
    let remainingQty = quantity;
    let totalCost = 0;
    let filledQty = 0;

    for (const level of levels) {
      const fillQty = Math.min(remainingQty, level.quantity);
      totalCost += fillQty * level.price;
      filledQty += fillQty;
      remainingQty -= fillQty;

      if (remainingQty <= 0) break;
    }

    if (filledQty === 0) return levels[0]?.price ?? 0;
    return totalCost / filledQty;
  }

  /**
   * Calculate available liquidity for a quantity
   */
  private calculateAvailableLiquidity(
    levels: Array<{ price: number; quantity: number }>,
    quantity: number
  ): number {
    let available = 0;
    let remaining = quantity;

    for (const level of levels) {
      const fillQty = Math.min(remaining, level.quantity);
      available += fillQty;
      remaining -= fillQty;
      if (remaining <= 0) break;
    }

    return available;
  }

  /**
   * Calculate available liquidity at a specific price
   */
  private calculateAvailableLiquidityAtPrice(
    levels: Array<{ price: number; quantity: number }>,
    price: number,
    isBuy: boolean
  ): number {
    let available = 0;

    for (const level of levels) {
      // For buy orders, we can fill at prices <= target
      // For sell orders, we can fill at prices >= target
      const priceMatches = isBuy ? level.price <= price : level.price >= price;
      if (priceMatches) {
        available += level.quantity;
      }
    }

    return available;
  }

  /**
   * Calculate execution score for venue ranking
   */
  private calculateExecutionScore(
    executionPrice: number,
    midPrice: number,
    fees: number,
    slippage: number,
    estimatedLatency: number,
    isBuy: boolean
  ): number {
    // Price score: better if execution price is favorable
    const priceDiff = isBuy 
      ? (midPrice - executionPrice) / midPrice 
      : (executionPrice - midPrice) / midPrice;
    const priceScore = Math.max(0, Math.min(100, 50 + priceDiff * 10000));

    // Fee score: lower is better
    const feeScore = Math.max(0, 100 - fees * 1000);

    // Slippage score: lower is better
    const slippageScore = Math.max(0, 100 - slippage * 100);

    // Latency score: lower is better (normalize to 0-100)
    const latencyScore = Math.max(0, 100 - estimatedLatency / 10);

    // Weighted combination
    const score = 
      priceScore * this.config.priceWeight +
      feeScore * this.config.feeWeight +
      slippageScore * this.config.slippageWeight +
      latencyScore * this.config.latencyWeight;

    return Math.round(score * 100) / 100;
  }

  /**
   * Estimate slippage for an order on a venue
   */
  private estimateSlippage(
    exchangeClient: ExchangeClient,
    order: Order
  ): number {
    const venueStats = this.venueStats.get(exchangeClient.id);
    
    // Use historical slippage if available
    if (venueStats && venueStats.totalOrders > 10) {
      return venueStats.avgSlippage;
    }

    // Default estimate based on order size
    return 0.01; // 0.01% default
  }

  /**
   * Execute order on a specific venue
   */
  private async executeOnVenue(
    order: Order,
    exchangeClient: ExchangeClient,
    routing: RoutingResult
  ): Promise<ExecutionReport> {
    const startTime = Date.now();

    try {
      // Create the order
      const result = await exchangeClient.client.createOrder({
        symbol: order.symbol,
        side: order.side.toLowerCase() as 'buy' | 'sell',
        type: order.type.toLowerCase() as 'market' | 'limit',
        quantity: order.quantity,
        price: order.price,
        timeInForce: order.timeInForce,
        clientOrderId: order.clientOrderId,
        reduceOnly: order.reduceOnly,
      });

      const latency = Date.now() - startTime;

      if (!result.success || !result.order) {
        return {
          orderId: '',
          exchange: exchangeClient.id,
          symbol: order.symbol,
          side: order.side.toUpperCase() as 'BUY' | 'SELL',
          price: routing.price,
          quantity: order.quantity,
          filledQuantity: 0,
          fees: 0,
          latency,
          timestamp: Date.now(),
          avgPrice: 0,
          slippage: 0,
          success: false,
          error: result.error ?? 'Order failed',
        };
      }

      const filledOrder = result.order;
      const avgPrice = filledOrder.averagePrice ?? filledOrder.price;
      const slippage = Math.abs((avgPrice - routing.price) / routing.price) * 100;

      return {
        orderId: filledOrder.id,
        exchange: exchangeClient.id,
        symbol: order.symbol,
        side: order.side.toUpperCase() as 'BUY' | 'SELL',
        price: filledOrder.price,
        quantity: order.quantity,
        filledQuantity: filledOrder.filledQuantity,
        fees: filledOrder.fee,
        latency,
        timestamp: Date.now(),
        avgPrice,
        slippage,
        success: true,
      };
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      return {
        orderId: '',
        exchange: exchangeClient.id,
        symbol: order.symbol,
        side: order.side.toUpperCase() as 'BUY' | 'SELL',
        price: routing.price,
        quantity: order.quantity,
        filledQuantity: 0,
        fees: 0,
        latency: Date.now() - startTime,
        timestamp: Date.now(),
        avgPrice: 0,
        slippage: 0,
        success: false,
        error: errorMessage,
      };
    }
  }

  /**
   * Update venue statistics with execution result
   */
  private updateVenueStats(report: ExecutionReport): void {
    const stats = this.venueStats.get(report.exchange);
    
    if (!stats) return;

    stats.totalOrders++;
    
    if (report.success) {
      stats.successfulOrders++;
      
      // Update averages using exponential moving average
      const alpha = 0.1;
      stats.avgLatency = stats.avgLatency * (1 - alpha) + report.latency * alpha;
      stats.avgSlippage = stats.avgSlippage * (1 - alpha) + report.slippage * alpha;
      stats.totalFees += report.fees;
    } else {
      stats.lastError = report.error;
      stats.lastErrorTime = report.timestamp;
    }

    this.venueStats.set(report.exchange, stats);
  }

  /**
   * Create an error execution report
   */
  private createErrorReport(
    order: Order,
    error: string,
    latency: number
  ): ExecutionReport {
    return {
      orderId: '',
      exchange: '',
      symbol: order.symbol,
      side: order.side.toUpperCase() as 'BUY' | 'SELL',
      price: order.price ?? 0,
      quantity: order.quantity,
      filledQuantity: 0,
      fees: 0,
      latency,
      timestamp: Date.now(),
      avgPrice: 0,
      slippage: 0,
      success: false,
      error,
    };
  }

  /**
   * Add report to history
   */
  private addToHistory(report: ExecutionReport): void {
    this.routingHistory.push(report);
    
    // Trim old history
    if (this.routingHistory.length > this.maxHistorySize) {
      this.routingHistory = this.routingHistory.slice(-this.maxHistorySize);
    }
  }

  /**
   * Get routing history
   */
  getRoutingHistory(): ExecutionReport[] {
    return [...this.routingHistory];
  }

  /**
   * Get venue statistics
   */
  getVenueStats(): Map<string, VenueStats> {
    return new Map(this.venueStats);
  }

  /**
   * Get execution statistics
   */
  getExecutionStats(): {
    totalOrders: number;
    successfulOrders: number;
    avgLatency: number;
    avgSlippage: number;
    totalFees: number;
  } {
    const history = this.routingHistory.filter(r => r.success);
    
    if (history.length === 0) {
      return {
        totalOrders: this.routingHistory.length,
        successfulOrders: 0,
        avgLatency: 0,
        avgSlippage: 0,
        totalFees: 0,
      };
    }

    const avgLatency = history.reduce((sum, r) => sum + r.latency, 0) / history.length;
    const avgSlippage = history.reduce((sum, r) => sum + r.slippage, 0) / history.length;
    const totalFees = history.reduce((sum, r) => sum + r.fees, 0);

    return {
      totalOrders: this.routingHistory.length,
      successfulOrders: history.length,
      avgLatency,
      avgSlippage,
      totalFees,
    };
  }

  /**
   * Mark an exchange as available/unavailable
   */
  setExchangeAvailability(exchangeId: string, available: boolean): void {
    const client = this.exchanges.get(exchangeId);
    if (client) {
      client.available = available;
    }
  }

  /**
   * Add a new exchange to the router
   */
  addExchange(exchangeClient: ExchangeClient): void {
    this.exchanges.set(exchangeClient.id, exchangeClient);
    this.venueStats.set(exchangeClient.id, {
      exchange: exchangeClient.id,
      totalOrders: 0,
      successfulOrders: 0,
      avgLatency: 0,
      avgSlippage: 0,
      totalFees: 0,
    });
  }

  /**
   * Remove an exchange from the router
   */
  removeExchange(exchangeId: string): boolean {
    this.venueStats.delete(exchangeId);
    return this.exchanges.delete(exchangeId);
  }

  /**
   * Clear routing history
   */
  clearHistory(): void {
    this.routingHistory = [];
  }

  /**
   * Reset all statistics
   */
  reset(): void {
    this.routingHistory = [];
    
    for (const [exchangeId] of this.venueStats) {
      this.venueStats.set(exchangeId, {
        exchange: exchangeId,
        totalOrders: 0,
        successfulOrders: 0,
        avgLatency: 0,
        avgSlippage: 0,
        totalFees: 0,
      });
    }
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default SmartOrderRouter;
