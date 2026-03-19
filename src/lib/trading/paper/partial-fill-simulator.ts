/**
 * Partial Fill Simulator for Paper Trading
 * 
 * Simulates realistic order execution with partial fills based on:
 * - Market depth / liquidity
 * - Order size relative to average volume
 * - Volatility conditions
 * - Exchange-specific execution characteristics
 * 
 * Production-ready, lock-free design using immutable state.
 */

// ==================== TYPES ====================

export interface PartialFillConfig {
  /** Enable partial fill simulation */
  enabled: boolean;
  /** Average fill rate per execution (0-1) */
  avgFillRate: number;
  /** Minimum fill percentage per partial */
  minFillPercent: number;
  /** Maximum partial fills before order times out */
  maxRetries: number;
  /** Liquidity depth factor (higher = more liquid) */
  marketDepthFactor: number;
  /** Volatility impact multiplier */
  volatilityImpact: number;
  /** Large order threshold (as % of 24h volume) */
  largeOrderThreshold: number;
  /** Enable slippage on partial fills */
  enableSlippage: boolean;
  /** Milliseconds between partial fills */
  fillIntervalMs: number;
}

export interface OrderBookLevel {
  price: number;
  volume: number;
}

export interface MarketDepth {
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: number;
}

export interface PartialFillResult {
  /** Whether the order is fully filled */
  isComplete: boolean;
  /** Fill percentage this execution (0-1) */
  fillPercent: number;
  /** Cumulative filled quantity */
  filledQuantity: number;
  /** Remaining quantity */
  remainingQuantity: number;
  /** Average fill price for this partial */
  fillPrice: number;
  /** Total fills so far */
  fillCount: number;
  /** Estimated time to next fill (ms) */
  nextFillIn: number | null;
  /** Reason for partial (if applicable) */
  reason: string;
  /** Fees for this partial fill */
  fees: number;
}

export interface OrderRequest {
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
  quantity: number;
  price?: number;
  stopPrice?: number;
  timeInForce: 'GTC' | 'IOC' | 'FOK' | 'GTX';
}

export interface MarketConditions {
  currentPrice: number;
  bidAsk: { bid: number; ask: number; spread: number };
  volatility24h: number;
  volume24h: number;
  marketDepth?: MarketDepth;
}

type OrderSide = 'BUY' | 'SELL';

// ==================== DEFAULT CONFIG ====================

export const DEFAULT_PARTIAL_FILL_CONFIG: PartialFillConfig = {
  enabled: true,
  avgFillRate: 0.7,           // 70% average fill rate
  minFillPercent: 0.1,        // 10% minimum per partial
  maxRetries: 10,             // Max 10 partial fills
  marketDepthFactor: 1.0,     // Normal liquidity
  volatilityImpact: 0.5,      // Medium volatility impact
  largeOrderThreshold: 0.01,  // 1% of 24h volume = large order
  enableSlippage: true,
  fillIntervalMs: 150,        // 150ms between fills
};

// ==================== PARTIAL FILL SIMULATOR ====================

/**
 * Simulates partial order fills based on market conditions
 * 
 * @example
 * const simulator = new PartialFillSimulator(config);
 * const result = simulator.simulate(order, conditions);
 * while (!result.isComplete) {
 *   await sleep(result.nextFillIn);
 *   const nextResult = simulator.continue(result);
 * }
 */
export class PartialFillSimulator {
  private config: PartialFillConfig;
  
  // Order state tracking (immutable)
  private orderStates: Map<string, {
    request: OrderRequest;
    conditions: MarketConditions;
    filledQuantity: number;
    fillCount: number;
    avgPrice: number;
    totalFees: number;
    startedAt: number;
  }> = new Map();

  constructor(config: Partial<PartialFillConfig> = {}) {
    this.config = { ...DEFAULT_PARTIAL_FILL_CONFIG, ...config };
  }

  /**
   * Start simulating an order execution
   */
  simulate(
    request: OrderRequest,
    conditions: MarketConditions
  ): PartialFillResult {
    if (!this.config.enabled) {
      // Full fill immediately if disabled
      return this.fullFill(request, conditions);
    }

    const orderId = this.generateOrderId();
    
    // Calculate initial fill based on market conditions
    const fillPercent = this.calculateFillPercent(request, conditions);
    
    // Store state for continuation
    this.orderStates.set(orderId, {
      request,
      conditions,
      filledQuantity: 0,
      fillCount: 0,
      avgPrice: 0,
      totalFees: 0,
      startedAt: Date.now(),
    });

    // Execute first partial fill
    return this.executePartialFill(orderId, fillPercent);
  }

  /**
   * Continue a partial fill
   */
  continue(stateId: string): PartialFillResult | null {
    const state = this.orderStates.get(stateId);
    if (!state) return null;

    if (state.fillCount >= this.config.maxRetries) {
      // Max retries reached, return final state
      this.orderStates.delete(stateId);
      return {
        isComplete: true,
        fillPercent: 0,
        filledQuantity: state.filledQuantity,
        remainingQuantity: state.request.quantity - state.filledQuantity,
        fillPrice: state.avgPrice,
        fillCount: state.fillCount,
        nextFillIn: null,
        reason: 'MAX_RETRIES_REACHED',
        fees: 0,
      };
    }

    // Calculate next fill
    const remainingQty = state.request.quantity - state.filledQuantity;
    if (remainingQty <= 0) {
      this.orderStates.delete(stateId);
      return {
        isComplete: true,
        fillPercent: 1,
        filledQuantity: state.filledQuantity,
        remainingQuantity: 0,
        fillPrice: state.avgPrice,
        fillCount: state.fillCount,
        nextFillIn: null,
        reason: 'COMPLETE',
        fees: state.totalFees,
      };
    }

    // Calculate fill percentage for remaining
    const fillPercent = this.calculateFillPercent(
      { ...state.request, quantity: remainingQty },
      state.conditions
    );

    return this.executePartialFill(stateId, fillPercent);
  }

  /**
   * Get current state of an order
   */
  getState(stateId: string) {
    return this.orderStates.get(stateId);
  }

  /**
   * Cancel an in-progress order
   */
  cancel(stateId: string): PartialFillResult | null {
    const state = this.orderStates.get(stateId);
    if (!state) return null;

    const remainingQty = state.request.quantity - state.filledQuantity;
    this.orderStates.delete(stateId);

    return {
      isComplete: true,
      fillPercent: 0,
      filledQuantity: state.filledQuantity,
      remainingQuantity: remainingQty,
      fillPrice: state.avgPrice,
      fillCount: state.fillCount,
      nextFillIn: null,
      reason: 'CANCELLED',
      fees: state.totalFees,
    };
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Calculate fill percentage based on market conditions
   */
  private calculateFillPercent(
    request: OrderRequest,
    conditions: MarketConditions
  ): number {
    let fillPercent = this.config.avgFillRate;

    // 1. Adjust for order size relative to volume
    const orderValue = request.quantity * (request.price || conditions.currentPrice);
    const volumeRatio = orderValue / (conditions.volume24h || 1);
    
    if (volumeRatio > this.config.largeOrderThreshold) {
      // Large order - reduce fill rate
      const sizePenalty = Math.min(
        (volumeRatio / this.config.largeOrderThreshold) * 0.2,
        0.5
      );
      fillPercent *= (1 - sizePenalty);
    }

    // 2. Adjust for volatility
    if (conditions.volatility24h > 0.05) { // > 5% daily volatility
      const volatilityFactor = 1 - (conditions.volatility24h * this.config.volatilityImpact);
      fillPercent *= Math.max(0.3, volatilityFactor);
    }

    // 3. Adjust for market depth
    if (conditions.marketDepth) {
      const depthScore = this.calculateDepthScore(
        request.side,
        request.quantity,
        conditions.marketDepth
      );
      fillPercent *= depthScore;
    }

    // 4. Adjust for order type
    if (request.type === 'LIMIT') {
      fillPercent *= 0.6; // Limits fill slower
    } else if (request.type === 'STOP_MARKET' || request.type === 'STOP_LIMIT') {
      fillPercent *= 0.8; // Stop orders have slippage
    }

    // 5. Time-in-force adjustments
    if (request.timeInForce === 'IOC') {
      fillPercent = Math.random() > 0.5 ? 1 : fillPercent;
    } else if (request.timeInForce === 'FOK') {
      // Fill or Kill - either full fill or none
      fillPercent = Math.random() > 0.3 ? 1 : 0;
    }

    // Ensure minimum fill percent
    fillPercent = Math.max(this.config.minFillPercent, fillPercent);
    
    // Cap at 100%
    return Math.min(1, fillPercent);
  }

  /**
   * Calculate market depth score (0-1)
   */
  private calculateDepthScore(
    side: OrderSide,
    quantity: number,
    depth: MarketDepth
  ): number {
    const levels = side === 'BUY' ? depth.asks : depth.bids;
    
    let availableVolume = 0;
    for (const level of levels) {
      availableVolume += level.volume;
      if (availableVolume >= quantity) break;
    }

    // Score based on how much of the order can be filled at current levels
    const depthRatio = availableVolume / (quantity || 1);
    const score = Math.min(1, depthRatio * this.config.marketDepthFactor);
    
    return Math.max(0.3, score);
  }

  /**
   * Execute a partial fill
   */
  private executePartialFill(
    stateId: string,
    fillPercent: number
  ): PartialFillResult {
    const state = this.orderStates.get(stateId);
    if (!state) {
      throw new Error(`State not found: ${stateId}`);
    }

    const remainingQty = state.request.quantity - state.filledQuantity;
    const fillQty = Math.min(
      remainingQty * fillPercent,
      remainingQty
    );

    // Calculate fill price with slippage
    let fillPrice = state.request.price || state.conditions.currentPrice;
    
    if (this.config.enableSlippage) {
      const slippage = this.calculateSlippage(
        state.request.side,
        fillPercent,
        state.conditions
      );
      fillPrice = state.request.side === 'BUY'
        ? fillPrice * (1 + slippage)
        : fillPrice * (1 - slippage);
    }

    // Calculate fees (0.04% taker fee)
    const fees = fillQty * fillPrice * 0.0004;

    // Update state
    const newFilledQty = state.filledQuantity + fillQty;
    const newAvgPrice = state.filledQuantity === 0
      ? fillPrice
      : ((state.avgPrice * state.filledQuantity) + (fillPrice * fillQty)) / newFilledQty;

    this.orderStates.set(stateId, {
      ...state,
      filledQuantity: newFilledQty,
      fillCount: state.fillCount + 1,
      avgPrice: newAvgPrice,
      totalFees: state.totalFees + fees,
    });

    const isComplete = newFilledQty >= state.request.quantity;

    if (isComplete) {
      this.orderStates.delete(stateId);
    }

    return {
      isComplete,
      fillPercent,
      filledQuantity: newFilledQty,
      remainingQuantity: state.request.quantity - newFilledQty,
      fillPrice,
      fillCount: state.fillCount + 1,
      nextFillIn: isComplete ? null : this.config.fillIntervalMs,
      reason: isComplete ? 'COMPLETE' : 'PARTIAL',
      fees,
    };
  }

  /**
   * Calculate slippage based on order size and conditions
   */
  private calculateSlippage(
    side: OrderSide,
    fillPercent: number,
    conditions: MarketConditions
  ): number {
    // Base slippage from bid-ask spread
    let slippage = conditions.bidAsk.spread / conditions.currentPrice;

    // Additional slippage for larger fills
    if (fillPercent > 0.5) {
      slippage *= (1 + fillPercent);
    }

    // Add random variation
    slippage += (Math.random() * 0.0002); // Up to 0.02% additional

    return slippage;
  }

  /**
   * Full fill immediately
   */
  private fullFill(
    request: OrderRequest,
    conditions: MarketConditions
  ): PartialFillResult {
    const fillPrice = request.price || conditions.currentPrice;
    const fees = request.quantity * fillPrice * 0.0004;

    return {
      isComplete: true,
      fillPercent: 1,
      filledQuantity: request.quantity,
      remainingQuantity: 0,
      fillPrice,
      fillCount: 1,
      nextFillIn: null,
      reason: 'COMPLETE',
      fees,
    };
  }

  /**
   * Generate unique order state ID
   */
  private generateOrderId(): string {
    return `pfs_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<PartialFillConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  /**
   * Get current configuration
   */
  getConfig(): PartialFillConfig {
    return { ...this.config };
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Create a partial fill simulator with preset configurations
 */
export function createPartialFillSimulator(
  preset: 'conservative' | 'normal' | 'aggressive' | 'realistic'
): PartialFillSimulator {
  const presets: Record<string, Partial<PartialFillConfig>> = {
    conservative: {
      avgFillRate: 0.4,
      minFillPercent: 0.05,
      maxRetries: 20,
      fillIntervalMs: 200,
    },
    normal: DEFAULT_PARTIAL_FILL_CONFIG,
    aggressive: {
      avgFillRate: 0.9,
      minFillPercent: 0.3,
      maxRetries: 5,
      fillIntervalMs: 100,
    },
    realistic: {
      avgFillRate: 0.6,
      minFillPercent: 0.1,
      maxRetries: 15,
      fillIntervalMs: 150,
      volatilityImpact: 0.7,
      marketDepthFactor: 0.9,
    },
  };

  return new PartialFillSimulator(presets[preset] || presets.normal);
}

/**
 * Simulate market conditions for testing
 */
export function simulateMarketConditions(
  price: number,
  volatility: number = 0.02,
  volume24h: number = 1000000
): MarketConditions {
  const spread = price * 0.0002; // 0.02% spread
  const halfSpread = spread / 2;

  return {
    currentPrice: price,
    bidAsk: {
      bid: price - halfSpread,
      ask: price + halfSpread,
      spread,
    },
    volatility24h: volatility,
    volume24h,
    marketDepth: {
      bids: [
        { price: price - halfSpread, volume: volume24h * 0.001 },
        { price: price - halfSpread * 2, volume: volume24h * 0.002 },
        { price: price - halfSpread * 3, volume: volume24h * 0.003 },
      ],
      asks: [
        { price: price + halfSpread, volume: volume24h * 0.001 },
        { price: price + halfSpread * 2, volume: volume24h * 0.002 },
        { price: price + halfSpread * 3, volume: volume24h * 0.003 },
      ],
      timestamp: Date.now(),
    },
  };
}

// Export singleton for convenience
export const partialFillSimulator = new PartialFillSimulator();
