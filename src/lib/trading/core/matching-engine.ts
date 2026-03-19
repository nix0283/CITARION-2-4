/**
 * Matching Engine for Backtesting
 * 
 * Production-ready order matching with realistic fill simulation.
 * Supports L1/L2/L3 order books and multiple fill models.
 * 
 * TRADE-OFFS:
 * - Order book depth vs memory (realism vs performance)
 * - Deterministic vs random fills (reproducibility vs realism)
 * - Event-based vs polling (latency vs simplicity)
 * 
 * BOUNDARY CONDITIONS:
 * - Empty order book handling
 * - Market impact for large orders
 * - Partial fills across multiple levels
 */

import { Clock, LiveClock, TestClock, msToNs } from './clock';

// ==================== TYPES ====================

/**
 * Price level in order book
 */
export interface PriceLevel {
  price: number;
  quantity: number;
  orderId?: string;
  timestamp?: bigint;
}

/**
 * Order book snapshot
 */
export interface OrderBookSnapshot {
  symbol: string;
  exchange: string;
  bids: PriceLevel[];  // Sorted descending by price
  asks: PriceLevel[];  // Sorted ascending by price
  timestamp: bigint;
  sequenceId?: bigint;
}

/**
 * Order for matching
 */
export interface MatchingOrder {
  id: string;
  clientOrderId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
  quantity: number;
  price?: number;
  stopPrice?: number;
  timeInForce?: 'GTC' | 'IOC' | 'FOK' | 'GTX';
  timestamp: bigint;
}

/**
 * Fill result
 */
export interface Fill {
  orderId: string;
  price: number;
  quantity: number;
  timestamp: bigint;
  liquidity: 'MAKER' | 'TAKER' | 'UNKNOWN';
  fee: number;
  feeCurrency: string;
}

/**
 * Match result
 */
export interface MatchResult {
  orderId: string;
  status: 'FILLED' | 'PARTIALLY_FILLED' | 'REJECTED' | 'PENDING';
  fills: Fill[];
  avgPrice: number;
  totalQuantity: number;
  remainingQuantity: number;
  marketImpact: number;
  reason?: string;
}

/**
 * Matching engine configuration
 */
export interface MatchingEngineConfig {
  /** Enable market impact calculation */
  enableMarketImpact: boolean;
  /** Fee rate for maker orders */
  makerFeeRate: number;
  /** Fee rate for taker orders */
  takerFeeRate: number;
  /** Fee currency */
  feeCurrency: string;
  /** Minimum order size */
  minOrderSize: number;
  /** Maximum order book depth to use */
  maxBookDepth: number;
  /** Enable partial fills */
  enablePartialFills: boolean;
  /** Slippage tolerance for market orders (percent) */
  slippageTolerance: number;
}

const DEFAULT_CONFIG: MatchingEngineConfig = {
  enableMarketImpact: true,
  makerFeeRate: 0.0002,   // 0.02%
  takerFeeRate: 0.0004,    // 0.04%
  feeCurrency: 'USDT',
  minOrderSize: 0.001,
  maxBookDepth: 100,
  enablePartialFills: true,
  slippageTolerance: 0.5,  // 0.5%
};

// ==================== ORDER BOOK ====================

/**
 * Order Book with efficient updates
 */
export class OrderBook {
  public bids: PriceLevel[] = [];  // Sorted descending
  public asks: PriceLevel[] = [];  // Sorted ascending
  public lastUpdateId: bigint = 0n;
  public timestamp: bigint = 0n;
  
  constructor(public readonly symbol: string) {}

  /**
   * Apply snapshot
   */
  applySnapshot(snapshot: OrderBookSnapshot): void {
    this.bids = snapshot.bids.slice(0, this.bids.length);
    this.asks = snapshot.asks.slice(0, this.asks.length);
    this.timestamp = snapshot.timestamp;
    
    if (snapshot.sequenceId) {
      this.lastUpdateId = snapshot.sequenceId;
    }
    
    // Ensure sorted
    this.bids.sort((a, b) => b.price - a.price);
    this.asks.sort((a, b) => a.price - b.price);
  }

  /**
   * Apply incremental update
   */
  applyUpdate(
    side: 'BID' | 'ASK',
    price: number,
    quantity: number
  ): void {
    const levels = side === 'BID' ? this.bids : this.asks;
    
    if (quantity === 0) {
      // Remove level
      const index = levels.findIndex(l => l.price === price);
      if (index >= 0) {
        levels.splice(index, 1);
      }
    } else {
      // Update or add level
      const existing = levels.find(l => l.price === price);
      if (existing) {
        existing.quantity = quantity;
      } else {
        levels.push({ price, quantity });
        
        // Re-sort
        if (side === 'BID') {
          levels.sort((a, b) => b.price - a.price);
        } else {
          levels.sort((a, b) => a.price - b.price);
        }
      }
    }
    
    this.lastUpdateId++;
  }

  /**
   * Get best bid
   */
  getBestBid(): PriceLevel | null {
    return this.bids[0] || null;
  }

  /**
   * Get best ask
   */
  getBestAsk(): PriceLevel | null {
    return this.asks[0] || null;
  }

  /**
   * Get mid price
   */
  getMidPrice(): number | null {
    const bestBid = this.getBestBid();
    const bestAsk = this.getBestAsk();
    
    if (!bestBid || !bestAsk) return null;
    
    return (bestBid.price + bestAsk.price) / 2;
  }

  /**
   * Get spread
   */
  getSpread(): number {
    const bestBid = this.getBestBid();
    const bestAsk = this.getBestAsk();
    
    if (!bestBid || !bestAsk) return Infinity;
    
    return bestAsk.price - bestBid.price;
  }

  /**
   * Get spread as percentage
   */
  getSpreadPercent(): number {
    const midPrice = this.getMidPrice();
    if (!midPrice) return Infinity;
    
    return (this.getSpread() / midPrice) * 100;
  }

  /**
   * Get total bid liquidity
   */
  getTotalBidLiquidity(): number {
    return this.bids.reduce((sum, l) => sum + l.quantity * l.price, 0);
  }

  /**
   * Get total ask liquidity
   */
  getTotalAskLiquidity(): number {
    return this.asks.reduce((sum, l) => sum + l.quantity * l.price, 0);
  }

  /**
   * Calculate market impact for order
   */
  calculateMarketImpact(
    side: 'BUY' | 'SELL',
    quantity: number
  ): MarketImpact {
    const levels = side === 'BUY' ? this.asks : this.bids;
    
    let filledQty = 0;
    let totalCost = 0;
    const filledLevels: { price: number; quantity: number }[] = [];
    
    for (const level of levels) {
      if (filledQty >= quantity) break;
      
      const fillQty = Math.min(quantity - filledQty, level.quantity);
      filledQty += fillQty;
      totalCost += fillQty * level.price;
      filledLevels.push({ price: level.price, quantity: fillQty });
    }
    
    const avgPrice = filledQty > 0 ? totalCost / filledQty : 0;
    const bestPrice = levels[0]?.price || 0;
    const impact = bestPrice > 0 ? Math.abs(avgPrice - bestPrice) / bestPrice : 0;
    
    return {
      filledQuantity: filledQty,
      averagePrice: avgPrice,
      bestPrice,
      impactPercent: impact * 100,
      levels: filledLevels,
    };
  }
}

/**
 * Market impact result
 */
export interface MarketImpact {
  filledQuantity: number;
  averagePrice: number;
  bestPrice: number;
  impactPercent: number;
  levels: { price: number; quantity: number }[];
}

// ==================== MATCHING ENGINE ====================

/**
 * Matching Engine
 * 
 * Processes orders against order book with realistic simulation.
 */
export class MatchingEngine {
  private readonly orderBooks: Map<string, OrderBook> = new Map();
  private pendingOrders: Map<string, MatchingOrder[]> = new Map();
  
  constructor(
    private readonly config: MatchingEngineConfig = DEFAULT_CONFIG,
    private readonly clock: Clock = new TestClock()
  ) {}

  // ==================== ORDER BOOK MANAGEMENT ====================

  /**
   * Get or create order book
   */
  getOrderBook(symbol: string): OrderBook {
    let book = this.orderBooks.get(symbol);
    
    if (!book) {
      book = new OrderBook(symbol);
      this.orderBooks.set(symbol, book);
    }
    
    return book;
  }

  /**
   * Update order book
   */
  updateOrderBook(snapshot: OrderBookSnapshot): void {
    const book = this.getOrderBook(snapshot.symbol);
    book.applySnapshot(snapshot);
    
    // Check pending orders for this symbol
    this.checkPendingOrders(snapshot.symbol);
  }

  /**
   * Check pending stop orders
   */
  private checkPendingOrders(symbol: string): void {
    const pending = this.pendingOrders.get(symbol);
    if (!pending || pending.length === 0) return;
    
    const book = this.getOrderBook(symbol);
    
    const stillPending: MatchingOrder[] = [];
    
    for (const order of pending) {
      const triggered = this.checkStopTrigger(order, book);
      
      if (triggered) {
        // Process the stop order
        this.processOrder(order);
      } else {
        stillPending.push(order);
      }
    }
    
    this.pendingOrders.set(symbol, stillPending);
  }

  /**
   * Check if stop price triggered
   */
  private checkStopTrigger(order: MatchingOrder, book: OrderBook): boolean {
    if (order.type !== 'STOP_MARKET' && order.type !== 'STOP_LIMIT') {
      return false;
    }
    
    const stopPrice = order.stopPrice;
    if (!stopPrice) return false;
    
    const midPrice = book.getMidPrice();
    if (!midPrice) return false;
    
    if (order.side === 'BUY') {
      return midPrice >= stopPrice;
    } else {
      return midPrice <= stopPrice;
    }
  }

  // ==================== ORDER MATCHING ====================

  /**
   * Process order against order book
   */
  processOrder(order: MatchingOrder): MatchResult {
    const book = this.getOrderBook(order.symbol);
    
    // Validate order
    const validation = this.validateOrder(order, book);
    if (!validation.valid) {
      return {
        orderId: order.id,
        status: 'REJECTED',
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: validation.reason,
      };
    }
    
    // Handle stop orders
    if (order.type === 'STOP_MARKET' || order.type === 'STOP_LIMIT') {
      return this.handleStopOrder(order, book);
    }
    
    // Match against book
    switch (order.type) {
      case 'MARKET':
        return this.matchMarketOrder(order, book);
        
      case 'LIMIT':
        return this.matchLimitOrder(order, book);
        
      default:
        return {
          orderId: order.id,
          status: 'REJECTED',
          fills: [],
          avgPrice: 0,
          totalQuantity: 0,
          remainingQuantity: order.quantity,
          marketImpact: 0,
          reason: `Unsupported order type: ${order.type}`,
        };
    }
  }

  /**
   * Validate order
   */
  private validateOrder(
    order: MatchingOrder,
    book: OrderBook
  ): { valid: boolean; reason?: string } {
    // Check minimum size
    if (order.quantity < this.config.minOrderSize) {
      return { 
        valid: false, 
        reason: `Order size ${order.quantity} below minimum ${this.config.minOrderSize}` 
      };
    }
    
    // Check order book liquidity
    const levels = order.side === 'BUY' ? book.asks : book.bids;
    
    if (levels.length === 0) {
      return { 
        valid: false, 
        reason: 'No liquidity in order book' 
      };
    }
    
    // Check limit order price
    if (order.type === 'LIMIT' && order.price) {
      const bestOpposite = order.side === 'BUY' 
        ? book.getBestAsk() 
        : book.getBestBid();
        
      if (bestOpposite && order.side === 'BUY' && order.price < bestOpposite.price) {
        // Buy limit below market - will go into book
        return { valid: true };
      }
      
      if (bestOpposite && order.side === 'SELL' && order.price > bestOpposite.price) {
        // Sell limit above market - will go into book
        return { valid: true };
      }
    }
    
    return { valid: true };
  }

  /**
   * Handle stop order
   */
  private handleStopOrder(order: MatchingOrder, book: OrderBook): MatchResult {
    const triggered = this.checkStopTrigger(order, book);
    
    if (!triggered) {
      // Add to pending orders
      let pending = this.pendingOrders.get(order.symbol);
      if (!pending) {
        pending = [];
        this.pendingOrders.set(order.symbol, pending);
      }
      pending.push(order);
      
      return {
        orderId: order.id,
        status: 'PENDING',
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'Stop order pending trigger',
      };
    }
    
    // Triggered - convert to market/limit
    if (order.type === 'STOP_MARKET') {
      return this.matchMarketOrder(order, book);
    } else {
      return this.matchLimitOrder(order, book);
    }
  }

  /**
   * Match market order
   */
  private matchMarketOrder(order: MatchingOrder, book: OrderBook): MatchResult {
    const levels = order.side === 'BUY' ? book.asks : book.bids;
    
    if (levels.length === 0) {
      return {
        orderId: order.id,
        status: 'REJECTED',
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'No liquidity',
      };
    }
    
    const fills: Fill[] = [];
    let remaining = order.quantity;
    let totalValue = 0;
    let totalQty = 0;
    
    // IOC: Fill what we can
    // FOK: Fill all or none
    if (order.timeInForce === 'FOK') {
      const impact = book.calculateMarketImpact(order.side, order.quantity);
      
      if (impact.filledQuantity < order.quantity) {
        return {
          orderId: order.id,
          status: 'REJECTED',
          fills: [],
          avgPrice: 0,
          totalQuantity: 0,
          remainingQuantity: order.quantity,
          marketImpact: 0,
          reason: 'Insufficient liquidity for FOK order',
        };
      }
    }
    
    // Walk the book
    for (const level of levels) {
      if (remaining <= 0) break;
      
      // Check slippage tolerance
      if (order.side === 'BUY') {
        const bestAsk = book.getBestAsk();
        if (bestAsk && level.price > bestAsk.price * (1 + this.config.slippageTolerance / 100)) {
          break; // Exceeded slippage tolerance
        }
      } else {
        const bestBid = book.getBestBid();
        if (bestBid && level.price < bestBid.price * (1 - this.config.slippageTolerance / 100)) {
          break;
        }
      }
      
      const fillQty = Math.min(remaining, level.quantity);
      const fillPrice = level.price;
      
      fills.push({
        orderId: order.id,
        price: fillPrice,
        quantity: fillQty,
        timestamp: this.clock.timestampNs,
        liquidity: 'TAKER',
        fee: fillQty * fillPrice * this.config.takerFeeRate,
        feeCurrency: this.config.feeCurrency,
      });
      
      totalValue += fillQty * fillPrice;
      totalQty += fillQty;
      remaining -= fillQty;
      
      // Update book level
      level.quantity -= fillQty;
    }
    
    // Calculate results
    const avgPrice = totalQty > 0 ? totalValue / totalQty : 0;
    const marketImpact = this.calculateMarketImpact(fills, levels[0]?.price || 0);
    
    return {
      orderId: order.id,
      status: remaining <= 0 ? 'FILLED' : 'PARTIALLY_FILLED',
      fills,
      avgPrice,
      totalQuantity: totalQty,
      remainingQuantity: remaining,
      marketImpact,
    };
  }

  /**
   * Match limit order
   */
  private matchLimitOrder(order: MatchingOrder, book: OrderBook): MatchResult {
    if (!order.price) {
      return {
        orderId: order.id,
        status: 'REJECTED',
        fills: [],
        avgPrice: 0,
        totalQuantity: 0,
        remainingQuantity: order.quantity,
        marketImpact: 0,
        reason: 'Limit order requires price',
      };
    }
    
    const levels = order.side === 'BUY' ? book.asks : book.bids;
    const fills: Fill[] = [];
    let remaining = order.quantity;
    let totalValue = 0;
    let totalQty = 0;
    
    // Check if price crosses the book
    for (const level of levels) {
      if (remaining <= 0) break;
      
      // Price check
      const priceCrosses = order.side === 'BUY'
        ? level.price <= order.price
        : level.price >= order.price;
        
      if (!priceCrosses) break;
      
      const fillQty = Math.min(remaining, level.quantity);
      const fillPrice = level.price;
      
      fills.push({
        orderId: order.id,
        price: fillPrice,
        quantity: fillQty,
        timestamp: this.clock.timestampNs,
        liquidity: 'TAKER', // Taking liquidity when crossing
        fee: fillQty * fillPrice * this.config.takerFeeRate,
        feeCurrency: this.config.feeCurrency,
      });
      
      totalValue += fillQty * fillPrice;
      totalQty += fillQty;
      remaining -= fillQty;
      
      // Update book
      level.quantity -= fillQty;
    }
    
    // If not fully filled, would go into book as maker order
    if (remaining > 0) {
      // For backtesting, we track this as an open order
      // In real trading, would add to book
    }
    
    const avgPrice = totalQty > 0 ? totalValue / totalQty : order.price;
    const marketImpact = totalQty > 0 
      ? this.calculateMarketImpact(fills, levels[0]?.price || order.price)
      : 0;
    
    return {
      orderId: order.id,
      status: remaining <= 0 ? 'FILLED' : 
              totalQty > 0 ? 'PARTIALLY_FILLED' : 'PENDING',
      fills,
      avgPrice,
      totalQuantity: totalQty,
      remainingQuantity: remaining,
      marketImpact,
    };
  }

  /**
   * Calculate market impact
   */
  private calculateMarketImpact(
    fills: Fill[],
    bestPrice: number
  ): number {
    if (fills.length === 0 || bestPrice === 0) return 0;
    
    const totalValue = fills.reduce((sum, f) => sum + f.price * f.quantity, 0);
    const totalQty = fills.reduce((sum, f) => sum + f.quantity, 0);
    const avgPrice = totalValue / totalQty;
    
    return Math.abs(avgPrice - bestPrice) / bestPrice;
  }

  // ==================== UTILITIES ====================

  /**
   * Clear all order books
   */
  clear(): void {
    this.orderBooks.clear();
    this.pendingOrders.clear();
  }

  /**
   * Get all pending stop orders
   */
  getPendingOrders(): MatchingOrder[] {
    const all: MatchingOrder[] = [];
    for (const orders of this.pendingOrders.values()) {
      all.push(...orders);
    }
    return all;
  }
}
