/**
 * Realistic Execution Simulator
 * Simulates realistic order execution with slippage, partial fills, and latency
 */

import { EventEmitter } from 'events';
import {
  ExecutionConfig,
  FillSimulation,
  FillType,
  OrderSide,
  OrderType,
  OrderStatus,
  SlippageContext,
} from './types';

// ============================================
// Default Configuration
// ============================================

export const DEFAULT_EXECUTION_CONFIG: ExecutionConfig = {
  defaultSlippageModel: 'volume_weighted',
  baseSlippagePercent: 0.05,
  volumeImpactFactor: 0.001,
  marketImpactFactor: 0.0005,
  partialFillProbability: 0.1,
  minFillPercent: 50,
  latencySimulation: 50,
  latencyJitter: 20
};

// ============================================
// Slippage Calculator
// ============================================

export class SlippageCalculator {
  private config: ExecutionConfig;

  constructor(config: ExecutionConfig = DEFAULT_EXECUTION_CONFIG) {
    this.config = config;
  }

  /**
   * Calculate slippage for an order
   */
  calculate(context: SlippageContext): number {
    switch (this.config.defaultSlippageModel) {
      case 'fixed':
        return this.calculateFixed(context);
      case 'volume_weighted':
        return this.calculateVolumeWeighted(context);
      case 'market_impact':
        return this.calculateMarketImpact(context);
      default:
        return this.config.baseSlippagePercent;
    }
  }

  /**
   * Fixed slippage model
   */
  private calculateFixed(context: SlippageContext): number {
    return this.config.baseSlippagePercent;
  }

  /**
   * Volume-weighted slippage model
   */
  private calculateVolumeWeighted(context: SlippageContext): number {
    // Base slippage
    let slippage = this.config.baseSlippagePercent;
    
    // Volume impact
    if (context.orderBookDepth > 0) {
      const volumeRatio = context.quantity / context.orderBookDepth;
      slippage += volumeRatio * this.config.volumeImpactFactor * 100;
    }
    
    // Volatility impact
    slippage += context.volatility * this.config.marketImpactFactor * 100;
    
    return slippage;
  }

  /**
   * Market impact slippage model (Almgren-Chriss inspired)
   */
  private calculateMarketImpact(context: SlippageContext): number {
    // Base slippage
    const baseSlippage = this.config.baseSlippagePercent;
    
    // Permanent market impact
    const sigma = context.volatility || 0.02; // Daily volatility
    const volume = context.quantity * context.price;
    const dailyVolume = context.volume24h || volume * 100;
    
    // Participation rate
    const participationRate = volume / dailyVolume;
    
    // Square root model
    const impactCoefficient = 0.1;
    const temporaryImpact = impactCoefficient * sigma * Math.sqrt(participationRate);
    
    // Convert to percentage
    const totalSlippage = baseSlippage + temporaryImpact * 100;
    
    return totalSlippage;
  }

  /**
   * Calculate execution price with slippage
   */
  getExecutionPrice(
    price: number,
    side: OrderSide,
    slippagePercent: number
  ): number {
    // Buy orders: pay more (higher price)
    // Sell orders: receive less (lower price)
    const direction = side === 'buy' ? 1 : -1;
    return price * (1 + direction * slippagePercent / 100);
  }
}

// ============================================
// Fill Simulator
// ============================================

export class FillSimulator extends EventEmitter {
  private config: ExecutionConfig;
  private slippageCalculator: SlippageCalculator;
  private orderBookDepths: Map<string, number> = new Map();
  private volatilities: Map<string, number> = new Map();

  constructor(config: ExecutionConfig = DEFAULT_EXECUTION_CONFIG) {
    super();
    this.config = config;
    this.slippageCalculator = new SlippageCalculator(config);
  }

  /**
   * Update market data for simulation
   */
  updateMarketData(
    symbol: string,
    orderBookDepth: number,
    volatility: number,
    volume24h: number
  ): void {
    this.orderBookDepths.set(symbol, orderBookDepth);
    this.volatilities.set(symbol, volatility);
  }

  /**
   * Simulate order execution
   */
  async simulateFill(
    orderId: string,
    symbol: string,
    side: OrderSide,
    type: OrderType,
    quantity: number,
    price: number,
    volume24h?: number
  ): Promise<FillSimulation> {
    // Simulate latency
    const latency = this.simulateLatency();
    await this.delay(latency);

    // Get market context
    const context: SlippageContext = {
      symbol,
      side,
      quantity,
      price,
      orderBookDepth: this.orderBookDepths.get(symbol) || quantity * 100,
      volatility: this.volatilities.get(symbol) || 0.02,
      volume24h: volume24h || quantity * price * 100
    };

    // Calculate slippage
    const slippagePercent = this.slippageCalculator.calculate(context);
    const executionPrice = this.slippageCalculator.getExecutionPrice(
      price,
      side,
      slippagePercent
    );

    // Determine fill type
    const fillType = this.determineFillType(type, quantity);
    
    // Calculate filled quantity
    let filledQuantity: number;
    if (fillType === 'full') {
      filledQuantity = quantity;
    } else if (fillType === 'partial') {
      filledQuantity = quantity * (this.config.minFillPercent + Math.random() * (100 - this.config.minFillPercent)) / 100;
    } else {
      filledQuantity = 0;
    }

    // Calculate fees (simulated)
    const feeRate = 0.0004; // 0.04% taker fee
    const fees = filledQuantity * executionPrice * feeRate;

    // Calculate market impact
    const marketImpact = Math.abs(executionPrice - price) * filledQuantity;

    const result: FillSimulation = {
      orderId,
      symbol,
      side,
      requestedQuantity: quantity,
      requestedPrice: price,
      fillType,
      filledQuantity,
      avgFillPrice: executionPrice,
      slippage: executionPrice - price,
      slippagePercent,
      marketImpact,
      latency,
      fees,
      timestamp: new Date()
    };

    this.emit('fill', result);
    return result;
  }

  /**
   * Determine fill type
   */
  private determineFillType(type: OrderType, quantity: number): FillType {
    if (type === 'limit') {
      // Limit orders have lower partial fill probability
      if (Math.random() < this.config.partialFillProbability * 0.5) {
        return 'partial';
      }
      return 'full';
    }

    // Market orders
    if (Math.random() < this.config.partialFillProbability) {
      return 'partial';
    }
    return 'full';
  }

  /**
   * Simulate network latency
   */
  private simulateLatency(): number {
    const jitter = (Math.random() - 0.5) * 2 * this.config.latencyJitter;
    return Math.max(0, this.config.latencySimulation + jitter);
  }

  /**
   * Delay helper
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// ============================================
// Order Execution Engine
// ============================================

export class OrderExecutionEngine extends EventEmitter {
  private fillSimulator: FillSimulator;
  private config: ExecutionConfig;
  private pendingOrders: Map<string, {
    id: string;
    symbol: string;
    side: OrderSide;
    type: OrderType;
    quantity: number;
    price: number;
    status: OrderStatus;
    filledQuantity: number;
    avgFillPrice: number;
  }> = new Map();

  constructor(config: ExecutionConfig = DEFAULT_EXECUTION_CONFIG) {
    super();
    this.config = config;
    this.fillSimulator = new FillSimulator(config);
    
    // Forward fill events
    this.fillSimulator.on('fill', (fill) => {
      this.emit('fill', fill);
    });
  }

  /**
   * Submit order
   */
  async submitOrder(
    id: string,
    symbol: string,
    side: OrderSide,
    type: OrderType,
    quantity: number,
    price: number
  ): Promise<FillSimulation> {
    // Create order
    const order = {
      id,
      symbol,
      side,
      type,
      quantity,
      price,
      status: 'pending' as OrderStatus,
      filledQuantity: 0,
      avgFillPrice: 0
    };
    
    this.pendingOrders.set(id, order);
    this.emit('order_submitted', order);

    // Simulate fill
    const fill = await this.fillSimulator.simulateFill(
      id,
      symbol,
      side,
      type,
      quantity,
      price
    );

    // Update order
    order.filledQuantity = fill.filledQuantity;
    order.avgFillPrice = fill.avgFillPrice;
    order.status = fill.fillType === 'full' ? 'filled' : 
                   fill.fillType === 'partial' ? 'partially_filled' : 'open';

    this.emit('order_updated', order);
    
    return fill;
  }

  /**
   * Cancel order
   */
  cancelOrder(orderId: string): boolean {
    const order = this.pendingOrders.get(orderId);
    if (!order || order.status !== 'open') {
      return false;
    }
    
    order.status = 'cancelled';
    this.emit('order_cancelled', order);
    return true;
  }

  /**
   * Get order
   */
  getOrder(orderId: string): typeof this.pendingOrders extends Map<string, infer T> ? T : never | undefined {
    return this.pendingOrders.get(orderId);
  }

  /**
   * Get all open orders
   */
  getOpenOrders(): Array<typeof this.pendingOrders extends Map<string, infer T> ? T : never> {
    return Array.from(this.pendingOrders.values())
      .filter(o => o.status === 'open' || o.status === 'partially_filled');
  }

  /**
   * Update market data
   */
  updateMarketData(
    symbol: string,
    orderBookDepth: number,
    volatility: number,
    volume24h: number
  ): void {
    this.fillSimulator.updateMarketData(symbol, orderBookDepth, volatility, volume24h);
  }

  /**
   * Get execution statistics
   */
  getStats(): {
    totalOrders: number;
    filledOrders: number;
    partialFills: number;
    cancelledOrders: number;
    avgSlippage: number;
    avgLatency: number;
  } {
    const orders = Array.from(this.pendingOrders.values());
    const filled = orders.filter(o => o.status === 'filled');
    const partial = orders.filter(o => o.status === 'partially_filled');
    const cancelled = orders.filter(o => o.status === 'cancelled');
    
    return {
      totalOrders: orders.length,
      filledOrders: filled.length,
      partialFills: partial.length,
      cancelledOrders: cancelled.length,
      avgSlippage: 0, // Would need fill history for accurate calc
      avgLatency: this.config.latencySimulation
    };
  }
}

// ============================================
// Export Factory Functions
// ============================================

export function createSlippageCalculator(config?: ExecutionConfig): SlippageCalculator {
  return new SlippageCalculator(config);
}

export function createFillSimulator(config?: ExecutionConfig): FillSimulator {
  return new FillSimulator(config);
}

export function createOrderExecutionEngine(config?: ExecutionConfig): OrderExecutionEngine {
  return new OrderExecutionEngine(config);
}
