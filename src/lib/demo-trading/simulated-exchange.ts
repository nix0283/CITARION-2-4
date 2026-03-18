/**
 * Simulated Exchange Engine
 * Complete exchange simulation for DEMO trading environment
 * Features: Order book simulation, realistic slippage, latency simulation
 */

import { EventEmitter } from 'events';
import {
  SimulatedOrder,
  SimulatedAccount,
  SimulatedPosition,
  OrderBookSnapshot,
  OrderBookLevel,
  Ticker,
  TradeTick,
  ExchangeEvent,
  ExchangeEventHandler,
  ExchangeEventType,
  SimulatedExchangeConfig,
  MarketConditions,
  SlippageModel,
  LatencyConfig,
  OrderSide,
  OrderType,
  OrderStatus,
  PositionSide,
  TimeInForce,
  MatchResult,
  OrderMatch,
} from './types';

// ============================================
// Utility Functions
// ============================================

function generateOrderId(): string {
  return `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function generateTradeId(): string {
  return `trade_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============================================
// Slippage Calculator
// ============================================

export class SlippageCalculator {
  private model: SlippageModel;
  private marketConditions: MarketConditions;

  constructor(model: SlippageModel, marketConditions: MarketConditions) {
    this.model = model;
    this.marketConditions = marketConditions;
  }

  /**
   * Calculate slippage for an order
   * @param orderSize Size of the order
   * @param orderBookDepth Available liquidity in order book
   * @param side Buy or sell
   * @param midPrice Current mid price
   */
  calculate(
    orderSize: number,
    orderBookDepth: number,
    side: OrderSide,
    midPrice: number
  ): number {
    const { type, baseSlippage, volumeImpact, volatilityImpact } = this.model;
    
    // Volume impact: larger orders = more slippage
    const volumeRatio = orderSize / Math.max(orderBookDepth, orderSize);
    const volumeSlippage = volumeRatio * volumeImpact;
    
    // Volatility impact: higher volatility = more slippage
    const volatilitySlippage = this.marketConditions.volatility * volatilityImpact;
    
    // Liquidity adjustment: lower liquidity = more slippage
    const liquidityAdjustment = (1 - this.marketConditions.liquidity) * baseSlippage;
    
    let totalSlippage: number;
    
    switch (type) {
      case 'linear':
        totalSlippage = baseSlippage + volumeSlippage + volatilitySlippage + liquidityAdjustment;
        break;
        
      case 'quadratic':
        totalSlippage = baseSlippage + Math.pow(volumeSlippage, 2) + volatilitySlippage + liquidityAdjustment;
        break;
        
      case 'volume_weighted':
        const volumeWeight = volumeRatio * 2;
        totalSlippage = baseSlippage * volumeWeight + volatilitySlippage + liquidityAdjustment;
        break;
        
      case 'realistic':
        // More complex model simulating real market conditions
        const randomFactor = (Math.random() - 0.5) * 0.5; // Random component
        const effectiveVolume = Math.min(volumeRatio, 1);
        totalSlippage = 
          baseSlippage * (1 + effectiveVolume * 3) + 
          volatilitySlippage * (1 + randomFactor) +
          liquidityAdjustment * (1 + effectiveVolume);
        break;
        
      default:
        totalSlippage = baseSlippage;
    }
    
    // Apply to price based on side
    const slippageAmount = midPrice * totalSlippage;
    
    // Buy orders get worse (higher) prices, sell orders get worse (lower) prices
    return side === 'buy' ? slippageAmount : -slippageAmount;
  }

  /**
   * Calculate execution price with slippage
   */
  getExecutionPrice(
    orderPrice: number,
    orderSize: number,
    orderBookDepth: number,
    side: OrderSide,
    midPrice: number
  ): { price: number; slippage: number } {
    const slippage = this.calculate(orderSize, orderBookDepth, side, midPrice);
    return {
      price: orderPrice + slippage,
      slippage: Math.abs(slippage / midPrice) * 100 // As percentage
    };
  }
}

// ============================================
// Latency Simulator
// ============================================

export class LatencySimulator {
  private config: LatencyConfig;

  constructor(config: LatencyConfig) {
    this.config = config;
  }

  /**
   * Simulate network latency
   */
  async simulateLatency(): Promise<number> {
    const jitter = (Math.random() - 0.5) * 2 * this.config.jitterRange;
    const totalLatency = 
      this.config.baseLatency + 
      jitter + 
      this.config.processingDelay + 
      this.config.networkDelay;
    
    await sleep(Math.max(0, totalLatency));
    return totalLatency;
  }

  /**
   * Simulate order submission latency
   */
  async simulateOrderSubmission(): Promise<number> {
    // Order submission typically has higher latency
    const submissionLatency = this.config.baseLatency * 1.2 + 
      Math.random() * this.config.jitterRange;
    await sleep(Math.max(0, submissionLatency));
    return submissionLatency;
  }

  /**
   * Simulate market data update latency
   */
  async simulateMarketDataUpdate(): Promise<number> {
    // Market data updates are typically faster
    const updateLatency = this.config.baseLatency * 0.5 +
      Math.random() * this.config.jitterRange * 0.5;
    await sleep(Math.max(0, updateLatency));
    return updateLatency;
  }
}

// ============================================
// Order Book Simulator
// ============================================

export class OrderBookSimulator {
  private orderBooks: Map<string, OrderBookSnapshot> = new Map();
  private marketConditions: MarketConditions;
  private eventEmitter: EventEmitter;

  constructor(marketConditions: MarketConditions) {
    this.marketConditions = marketConditions;
    this.eventEmitter = new EventEmitter();
  }

  /**
   * Initialize order book for a symbol
   */
  initializeOrderBook(symbol: string, midPrice: number, depth: number = 20): void {
    const bids: OrderBookLevel[] = [];
    const asks: OrderBookLevel[] = [];
    
    const spread = midPrice * 0.0005 * this.marketConditions.spreadMultiplier;
    const tickSize = midPrice * 0.0001;
    
    for (let i = 0; i < depth; i++) {
      const bidPrice = midPrice - spread / 2 - i * tickSize;
      const askPrice = midPrice + spread / 2 + i * tickSize;
      
      // Random volume with decay at further levels
      const volumeMultiplier = 1 / (1 + i * 0.1);
      const baseVolume = 10 + Math.random() * 100;
      
      bids.push({
        price: bidPrice,
        quantity: baseVolume * volumeMultiplier * this.marketConditions.liquidity,
        orders: Math.floor(1 + Math.random() * 10)
      });
      
      asks.push({
        price: askPrice,
        quantity: baseVolume * volumeMultiplier * this.marketConditions.liquidity,
        orders: Math.floor(1 + Math.random() * 10)
      });
    }
    
    this.orderBooks.set(symbol, {
      symbol,
      timestamp: new Date(),
      bids,
      asks,
      spread: ask(0).price - bids[0].price,
      midPrice
    });
  }

  /**
   * Get order book snapshot
   */
  getOrderBook(symbol: string): OrderBookSnapshot | undefined {
    return this.orderBooks.get(symbol);
  }

  /**
   * Update order book with price movement
   */
  updateOrderBook(symbol: string, newMidPrice: number): void {
    const book = this.orderBooks.get(symbol);
    if (!book) {
      this.initializeOrderBook(symbol, newMidPrice);
      return;
    }
    
    // Shift prices based on new mid price
    const priceShift = newMidPrice - book.midPrice;
    const tickSize = newMidPrice * 0.0001;
    
    // Apply volatility to spread
    const newSpread = newMidPrice * 0.0005 * this.marketConditions.spreadMultiplier * 
      (1 + this.marketConditions.volatility * 0.5);
    
    // Update bids and asks
    book.bids = book.bids.map((level, i) => ({
      ...level,
      price: newMidPrice - newSpread / 2 - i * tickSize + priceShift * (1 - i * 0.02),
      quantity: Math.max(0.1, level.quantity * (0.8 + Math.random() * 0.4))
    }));
    
    book.asks = book.asks.map((level, i) => ({
      ...level,
      price: newMidPrice + newSpread / 2 + i * tickSize + priceShift * (1 - i * 0.02),
      quantity: Math.max(0.1, level.quantity * (0.8 + Math.random() * 0.4))
    }));
    
    book.midPrice = newMidPrice;
    book.spread = newSpread;
    book.timestamp = new Date();
    
    this.eventEmitter.emit('orderBookUpdate', book);
  }

  /**
   * Get available liquidity at price levels
   */
  getLiquidity(symbol: string, side: OrderSide, upToPrice?: number): number {
    const book = this.orderBooks.get(symbol);
    if (!book) return 0;
    
    const levels = side === 'buy' ? book.asks : book.bids;
    let totalLiquidity = 0;
    
    for (const level of levels) {
      if (upToPrice !== undefined) {
        if (side === 'buy' && level.price > upToPrice) continue;
        if (side === 'sell' && level.price < upToPrice) continue;
      }
      totalLiquidity += level.quantity;
    }
    
    return totalLiquidity;
  }

  /**
   * Consume liquidity from order book (simulate fill)
   */
  consumeLiquidity(symbol: string, side: OrderSide, quantity: number, maxPrice: number): {
    filledQuantity: number;
    avgPrice: number;
    fills: { price: number; quantity: number }[];
  } {
    const book = this.orderBooks.get(symbol);
    if (!book) {
      return { filledQuantity: 0, avgPrice: 0, fills: [] };
    }
    
    const levels = side === 'buy' ? book.asks : book.bids;
    const fills: { price: number; quantity: number }[] = [];
    let remainingQuantity = quantity;
    let totalCost = 0;
    let totalFilled = 0;
    
    for (const level of levels) {
      if (remainingQuantity <= 0) break;
      
      // Check price limit
      if (side === 'buy' && level.price > maxPrice) continue;
      if (side === 'sell' && level.price < maxPrice) continue;
      
      const fillQuantity = Math.min(remainingQuantity, level.quantity);
      fills.push({ price: level.price, quantity: fillQuantity });
      
      totalCost += level.price * fillQuantity;
      totalFilled += fillQuantity;
      remainingQuantity -= fillQuantity;
      
      // Update level quantity
      level.quantity -= fillQuantity;
    }
    
    return {
      filledQuantity: totalFilled,
      avgPrice: totalFilled > 0 ? totalCost / totalFilled : 0,
      fills
    };
  }

  /**
   * Subscribe to order book updates
   */
  onUpdate(callback: (book: OrderBookSnapshot) => void): void {
    this.eventEmitter.on('orderBookUpdate', callback);
  }
}

// ============================================
// Matching Engine
// ============================================

export class MatchingEngine {
  private orderBook: OrderBookSimulator;
  private slippageCalculator: SlippageCalculator;
  private latencySimulator: LatencySimulator;
  private eventEmitter: EventEmitter;
  private pendingOrders: Map<string, SimulatedOrder> = new Map();
  private stopOrders: Map<string, SimulatedOrder> = new Map();

  constructor(
    orderBook: OrderBookSimulator,
    slippageCalculator: SlippageCalculator,
    latencySimulator: LatencySimulator
  ) {
    this.orderBook = orderBook;
    this.slippageCalculator = slippageCalculator;
    this.latencySimulator = latencySimulator;
    this.eventEmitter = new EventEmitter();
  }

  /**
   * Process incoming order
   */
  async processOrder(order: SimulatedOrder): Promise<MatchResult> {
    // Simulate latency
    const latency = await this.latencySimulator.simulateOrderSubmission();
    order.latency = latency;
    
    // Get current market state
    const book = this.orderBook.getOrderBook(order.symbol);
    if (!book) {
      return {
        orderId: order.id,
        matches: [],
        totalFilled: 0,
        avgPrice: 0,
        remainingQuantity: order.quantity,
        status: 'rejected'
      };
    }
    
    const matches: OrderMatch[] = [];
    let totalFilled = 0;
    let totalCost = 0;
    
    switch (order.type) {
      case 'market':
        const result = this.processMarketOrder(order, book);
        matches.push(...result.matches);
        totalFilled = result.totalFilled;
        totalCost = result.totalCost;
        break;
        
      case 'limit':
        const limitResult = this.processLimitOrder(order, book);
        matches.push(...limitResult.matches);
        totalFilled = limitResult.totalFilled;
        totalCost = limitResult.totalCost;
        break;
        
      case 'stop_market':
      case 'stop_limit':
        // Add to stop orders
        this.stopOrders.set(order.id, order);
        return {
          orderId: order.id,
          matches: [],
          totalFilled: 0,
          avgPrice: 0,
          remainingQuantity: order.quantity,
          status: 'open'
        };
        
      default:
        return {
          orderId: order.id,
          matches: [],
          totalFilled: 0,
          avgPrice: 0,
          remainingQuantity: order.quantity,
          status: 'rejected'
        };
    }
    
    const avgPrice = totalFilled > 0 ? totalCost / totalFilled : 0;
    
    // Calculate slippage
    const slippageResult = this.slippageCalculator.getExecutionPrice(
      avgPrice || book.midPrice,
      totalFilled,
      this.orderBook.getLiquidity(order.symbol, order.side),
      order.side,
      book.midPrice
    );
    
    order.slippage = slippageResult.slippage;
    order.avgFillPrice = slippageResult.price;
    
    const status: OrderStatus = totalFilled === 0 ? 'open' :
      totalFilled >= order.quantity ? 'filled' : 'partially_filled';
    
    return {
      orderId: order.id,
      matches,
      totalFilled,
      avgPrice: order.avgFillPrice,
      remainingQuantity: order.quantity - totalFilled,
      status
    };
  }

  /**
   * Process market order
   */
  private processMarketOrder(
    order: SimulatedOrder,
    book: OrderBookSnapshot
  ): { matches: OrderMatch[]; totalFilled: number; totalCost: number } {
    const matches: OrderMatch[] = [];
    let remainingQuantity = order.quantity;
    let totalFilled = 0;
    let totalCost = 0;
    
    const levels = order.side === 'buy' ? book.asks : book.bids;
    
    for (const level of levels) {
      if (remainingQuantity <= 0) break;
      
      const fillQuantity = Math.min(remainingQuantity, level.quantity);
      const match: OrderMatch = {
        makerOrderId: `maker_${level.price}_${Math.random().toString(36).substr(2, 6)}`,
        takerOrderId: order.id,
        price: level.price,
        quantity: fillQuantity,
        timestamp: new Date()
      };
      
      matches.push(match);
      totalCost += level.price * fillQuantity;
      totalFilled += fillQuantity;
      remainingQuantity -= fillQuantity;
      
      // Update level
      level.quantity -= fillQuantity;
    }
    
    return { matches, totalFilled, totalCost };
  }

  /**
   * Process limit order
   */
  private processLimitOrder(
    order: SimulatedOrder,
    book: OrderBookSnapshot
  ): { matches: OrderMatch[]; totalFilled: number; totalCost: number } {
    const matches: OrderMatch[] = [];
    let remainingQuantity = order.quantity;
    let totalFilled = 0;
    let totalCost = 0;
    
    const levels = order.side === 'buy' ? book.asks : book.bids;
    
    for (const level of levels) {
      if (remainingQuantity <= 0) break;
      
      // Check if price is acceptable
      if (order.side === 'buy' && level.price > (order.price || Infinity)) break;
      if (order.side === 'sell' && level.price < (order.price || 0)) break;
      
      const fillQuantity = Math.min(remainingQuantity, level.quantity);
      const match: OrderMatch = {
        makerOrderId: `maker_${level.price}_${Math.random().toString(36).substr(2, 6)}`,
        takerOrderId: order.id,
        price: level.price,
        quantity: fillQuantity,
        timestamp: new Date()
      };
      
      matches.push(match);
      totalCost += level.price * fillQuantity;
      totalFilled += fillQuantity;
      remainingQuantity -= fillQuantity;
      
      level.quantity -= fillQuantity;
    }
    
    return { matches, totalFilled, totalCost };
  }

  /**
   * Check stop orders for triggering
   */
  checkStopOrders(currentPrice: number, symbol: string): SimulatedOrder[] {
    const triggeredOrders: SimulatedOrder[] = [];
    
    for (const [id, order] of this.stopOrders) {
      if (order.symbol !== symbol) continue;
      
      const triggerPrice = order.stopPrice || order.triggerPrice;
      if (!triggerPrice) continue;
      
      let shouldTrigger = false;
      
      if (order.side === 'buy' && currentPrice >= triggerPrice) {
        shouldTrigger = true;
      } else if (order.side === 'sell' && currentPrice <= triggerPrice) {
        shouldTrigger = true;
      }
      
      if (shouldTrigger) {
        this.stopOrders.delete(id);
        triggeredOrders.push(order);
      }
    }
    
    return triggeredOrders;
  }

  /**
   * Cancel order
   */
  cancelOrder(orderId: string): boolean {
    if (this.pendingOrders.has(orderId)) {
      this.pendingOrders.delete(orderId);
      return true;
    }
    if (this.stopOrders.has(orderId)) {
      this.stopOrders.delete(orderId);
      return true;
    }
    return false;
  }
}

// ============================================
// Simulated Exchange
// ============================================

export class SimulatedExchange extends EventEmitter {
  private config: SimulatedExchangeConfig;
  private accounts: Map<string, SimulatedAccount> = new Map();
  private orderBook: OrderBookSimulator;
  private matchingEngine: MatchingEngine;
  private slippageCalculator: SlippageCalculator;
  private latencySimulator: LatencySimulator;
  private tickers: Map<string, Ticker> = new Map();
  private priceFeeds: Map<string, number[]> = new Map();
  private isRunning: boolean = false;
  private priceUpdateInterval?: NodeJS.Timeout;

  constructor(config: SimulatedExchangeConfig) {
    super();
    this.config = config;
    
    this.slippageCalculator = new SlippageCalculator(
      config.slippageModel,
      config.marketConditions
    );
    
    this.latencySimulator = new LatencySimulator(config.latencyConfig);
    
    this.orderBook = new OrderBookSimulator(config.marketConditions);
    
    this.matchingEngine = new MatchingEngine(
      this.orderBook,
      this.slippageCalculator,
      this.latencySimulator
    );
    
    // Initialize order books for supported symbols
    for (const symbol of config.supportedSymbols) {
      this.initializeSymbol(symbol, 50000); // Default price
    }
  }

  /**
   * Initialize symbol with order book
   */
  private initializeSymbol(symbol: string, initialPrice: number): void {
    this.orderBook.initializeOrderBook(symbol, initialPrice);
    
    const book = this.orderBook.getOrderBook(symbol);
    if (book) {
      this.tickers.set(symbol, {
        symbol,
        lastPrice: initialPrice,
        bidPrice: book.bids[0]?.price || initialPrice,
        askPrice: book.asks[0]?.price || initialPrice,
        bidQuantity: book.bids[0]?.quantity || 0,
        askQuantity: book.asks[0]?.quantity || 0,
        high24h: initialPrice * 1.05,
        low24h: initialPrice * 0.95,
        volume24h: 1000000,
        priceChange24h: 0,
        priceChangePercent24h: 0,
        timestamp: new Date()
      });
    }
    
    this.priceFeeds.set(symbol, [initialPrice]);
  }

  /**
   * Create demo account
   */
  createAccount(userId: string, initialBalance?: number): SimulatedAccount {
    const account: SimulatedAccount = {
      id: `demo_acc_${userId}`,
      userId,
      balance: initialBalance || this.config.initialBalance,
      availableBalance: initialBalance || this.config.initialBalance,
      usedMargin: 0,
      unrealizedPnl: 0,
      realizedPnl: 0,
      totalEquity: initialBalance || this.config.initialBalance,
      marginLevel: 0,
      positions: new Map(),
      openOrders: new Map(),
      tradeHistory: [],
      createdAt: new Date(),
      lastUpdated: new Date()
    };
    
    this.accounts.set(userId, account);
    this.emitEvent('balance_updated', { userId, balance: account.balance });
    
    return account;
  }

  /**
   * Get account
   */
  getAccount(userId: string): SimulatedAccount | undefined {
    return this.accounts.get(userId);
  }

  /**
   * Submit order
   */
  async submitOrder(
    userId: string,
    symbol: string,
    side: OrderSide,
    type: OrderType,
    quantity: number,
    price?: number,
    stopPrice?: number,
    timeInForce: TimeInForce = 'GTC',
    leverage: number = 1
  ): Promise<SimulatedOrder> {
    const account = this.accounts.get(userId);
    if (!account) {
      throw new Error('Account not found');
    }
    
    const order: SimulatedOrder = {
      id: generateOrderId(),
      symbol,
      side,
      type,
      status: 'pending',
      price,
      stopPrice,
      quantity,
      filledQuantity: 0,
      avgFillPrice: 0,
      remainingQuantity: quantity,
      timeInForce,
      createdAt: new Date(),
      updatedAt: new Date(),
      leverage,
      fees: 0,
      slippage: 0,
      latency: 0
    };
    
    // Validate order
    const validation = this.validateOrder(order, account);
    if (!validation.valid) {
      order.status = 'rejected';
      order.rejectionReason = validation.reason;
      return order;
    }
    
    // Process order through matching engine
    const result = await this.matchingEngine.processOrder(order);
    
    order.status = result.status;
    order.filledQuantity = result.totalFilled;
    order.avgFillPrice = result.avgPrice;
    order.remainingQuantity = result.remainingQuantity;
    order.updatedAt = new Date();
    
    // Calculate fees
    const feeRate = type === 'limit' ? this.config.makerFee : this.config.takerFee;
    order.fees = result.totalFilled * result.avgPrice * feeRate;
    
    // Update account
    if (result.totalFilled > 0) {
      this.updateAccountAfterFill(account, order, result);
    }
    
    // Add to open orders if not fully filled
    if (order.status === 'open' || order.status === 'partially_filled') {
      account.openOrders.set(order.id, order);
    }
    
    this.emitEvent('order_created', { order, result });
    
    if (result.totalFilled > 0) {
      this.emitEvent(result.totalFilled >= quantity ? 'order_filled' : 'order_partial', {
        order,
        fillQuantity: result.totalFilled,
        avgPrice: result.avgPrice
      });
    }
    
    return order;
  }

  /**
   * Validate order
   */
  private validateOrder(
    order: SimulatedOrder,
    account: SimulatedAccount
  ): { valid: boolean; reason?: string } {
    // Check symbol is supported
    if (!this.config.supportedSymbols.includes(order.symbol)) {
      return { valid: false, reason: 'Symbol not supported' };
    }
    
    // Check quantity
    if (order.quantity <= 0) {
      return { valid: false, reason: 'Invalid quantity' };
    }
    
    // Check leverage
    if ((order.leverage || 1) > this.config.maxLeverage) {
      return { valid: false, reason: `Leverage exceeds maximum (${this.config.maxLeverage})` };
    }
    
    // Check margin
    const ticker = this.tickers.get(order.symbol);
    if (ticker && this.config.marginEnabled) {
      const requiredMargin = (order.quantity * ticker.lastPrice) / (order.leverage || 1);
      if (requiredMargin > account.availableBalance) {
        return { valid: false, reason: 'Insufficient margin' };
      }
    }
    
    return { valid: true };
  }

  /**
   * Update account after order fill
   */
  private updateAccountAfterFill(
    account: SimulatedAccount,
    order: SimulatedOrder,
    result: MatchResult
  ): void {
    const positionKey = `${order.symbol}_${order.side === 'buy' ? 'long' : 'short'}`;
    
    if (this.config.marginEnabled) {
      let position = account.positions.get(positionKey);
      
      if (!position) {
        // Create new position
        position = {
          id: `pos_${positionKey}`,
          symbol: order.symbol,
          side: order.side === 'buy' ? 'long' : 'short',
          size: 0,
          entryPrice: 0,
          markPrice: result.avgPrice,
          unrealizedPnl: 0,
          realizedPnl: 0,
          leverage: order.leverage || 1,
          margin: 0,
          liquidationPrice: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        };
      }
      
      // Update position
      const newSize = position.size + result.totalFilled;
      const newEntry = position.size === 0 
        ? result.avgPrice 
        : (position.entryPrice * position.size + result.avgPrice * result.totalFilled) / newSize;
      
      position.size = newSize;
      position.entryPrice = newEntry;
      position.updatedAt = new Date();
      
      // Calculate margin used
      position.margin = (position.size * position.entryPrice) / position.leverage;
      account.usedMargin += position.margin - (account.positions.get(positionKey)?.margin || 0);
      
      account.positions.set(positionKey, position);
      
      this.emitEvent('position_updated', { position });
    } else {
      // Spot trading - direct balance update
      const cost = result.totalFilled * result.avgPrice + order.fees;
      
      if (order.side === 'buy') {
        account.balance -= cost;
      } else {
        account.balance += result.totalFilled * result.avgPrice - order.fees;
      }
    }
    
    account.balance -= order.fees;
    account.availableBalance = account.balance - account.usedMargin;
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.lastUpdated = new Date();
    
    this.emitEvent('balance_updated', { 
      balance: account.balance,
      availableBalance: account.availableBalance 
    });
  }

  /**
   * Cancel order
   */
  async cancelOrder(userId: string, orderId: string): Promise<boolean> {
    const account = this.accounts.get(userId);
    if (!account) return false;
    
    const order = account.openOrders.get(orderId);
    if (!order) return false;
    
    const cancelled = this.matchingEngine.cancelOrder(orderId);
    if (cancelled) {
      order.status = 'cancelled';
      order.updatedAt = new Date();
      account.openOrders.delete(orderId);
      
      this.emitEvent('order_cancelled', { order });
      return true;
    }
    
    return false;
  }

  /**
   * Get ticker
   */
  getTicker(symbol: string): Ticker | undefined {
    return this.tickers.get(symbol);
  }

  /**
   * Get order book
   */
  getOrderBook(symbol: string): OrderBookSnapshot | undefined {
    return this.orderBook.getOrderBook(symbol);
  }

  /**
   * Update market price (for external price feeds)
   */
  updatePrice(symbol: string, newPrice: number): void {
    this.orderBook.updateOrderBook(symbol, newPrice);
    
    const ticker = this.tickers.get(symbol);
    if (ticker) {
      const priceChange = newPrice - ticker.lastPrice;
      ticker.lastPrice = newPrice;
      ticker.priceChange24h = (ticker.priceChange24h || 0) + priceChange;
      ticker.priceChangePercent24h = (ticker.priceChange24h / newPrice) * 100;
      ticker.timestamp = new Date();
      
      const book = this.orderBook.getOrderBook(symbol);
      if (book) {
        ticker.bidPrice = book.bids[0]?.price || newPrice;
        ticker.askPrice = book.asks[0]?.price || newPrice;
        ticker.bidQuantity = book.bids[0]?.quantity || 0;
        ticker.askQuantity = book.asks[0]?.quantity || 0;
      }
      
      this.tickers.set(symbol, ticker);
    }
    
    // Track price history
    const history = this.priceFeeds.get(symbol) || [];
    history.push(newPrice);
    if (history.length > 1000) history.shift();
    this.priceFeeds.set(symbol, history);
    
    // Check stop orders
    const triggeredOrders = this.matchingEngine.checkStopOrders(newPrice, symbol);
    for (const order of triggeredOrders) {
      // Process triggered stop order
      order.type = order.type === 'stop_limit' ? 'limit' : 'market';
      this.matchingEngine.processOrder(order);
    }
    
    this.emitEvent('market_data', { symbol, price: newPrice });
  }

  /**
   * Start price simulation (auto-updating prices)
   */
  startPriceSimulation(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    
    this.priceUpdateInterval = setInterval(() => {
      for (const symbol of this.config.supportedSymbols) {
        const ticker = this.tickers.get(symbol);
        if (!ticker) continue;
        
        // Random walk with volatility
        const change = ticker.lastPrice * 
          this.config.marketConditions.volatility * 
          (Math.random() - 0.5) * 0.01;
        
        const newPrice = Math.max(ticker.lastPrice * 0.1, ticker.lastPrice + change);
        this.updatePrice(symbol, newPrice);
        
        // Update positions
        this.updateAllPositions(symbol, newPrice);
      }
    }, 1000); // Update every second
  }

  /**
   * Stop price simulation
   */
  stopPriceSimulation(): void {
    if (this.priceUpdateInterval) {
      clearInterval(this.priceUpdateInterval);
      this.priceUpdateInterval = undefined;
    }
    this.isRunning = false;
  }

  /**
   * Update all positions for a symbol
   */
  private updateAllPositions(symbol: string, markPrice: number): void {
    for (const [, account] of this.accounts) {
      for (const [key, position] of account.positions) {
        if (position.symbol !== symbol) continue;
        
        position.markPrice = markPrice;
        
        // Calculate unrealized PnL
        if (position.side === 'long') {
          position.unrealizedPnl = (markPrice - position.entryPrice) * position.size;
        } else {
          position.unrealizedPnl = (position.entryPrice - markPrice) * position.size;
        }
        
        // Update liquidation price
        const liqThreshold = this.config.liquidationThreshold;
        position.liquidationPrice = position.side === 'long'
          ? position.entryPrice * (1 - liqThreshold / position.leverage)
          : position.entryPrice * (1 + liqThreshold / position.leverage);
        
        // Check for liquidation
        if (
          (position.side === 'long' && markPrice <= position.liquidationPrice) ||
          (position.side === 'short' && markPrice >= position.liquidationPrice)
        ) {
          this.liquidatePosition(account, position);
        }
        
        account.positions.set(key, position);
      }
      
      // Update account totals
      account.unrealizedPnl = Array.from(account.positions.values())
        .reduce((sum, pos) => sum + pos.unrealizedPnl, 0);
      account.totalEquity = account.balance + account.unrealizedPnl;
      account.marginLevel = account.usedMargin > 0 
        ? account.totalEquity / account.usedMargin 
        : 0;
    }
  }

  /**
   * Liquidate position
   */
  private liquidatePosition(account: SimulatedAccount, position: SimulatedPosition): void {
    // Realize loss
    account.realizedPnl += position.unrealizedPnl;
    account.balance += position.unrealizedPnl;
    account.usedMargin -= position.margin;
    account.availableBalance = account.balance - account.usedMargin;
    
    // Remove position
    account.positions.delete(`${position.symbol}_${position.side}`);
    
    this.emitEvent('liquidation', { position, account });
    this.emitEvent('position_closed', { position, reason: 'liquidation' });
  }

  /**
   * Get open orders
   */
  getOpenOrders(userId: string): SimulatedOrder[] {
    const account = this.accounts.get(userId);
    return account ? Array.from(account.openOrders.values()) : [];
  }

  /**
   * Get positions
   */
  getPositions(userId: string): SimulatedPosition[] {
    const account = this.accounts.get(userId);
    return account ? Array.from(account.positions.values()) : [];
  }

  /**
   * Get trade history
   */
  getTradeHistory(userId: string): TradeTick[] {
    const account = this.accounts.get(userId);
    return account?.tradeHistory || [];
  }

  /**
   * Emit exchange event
   */
  private emitEvent(type: ExchangeEventType, data: Record<string, unknown>): void {
    const event: ExchangeEvent = {
      type,
      timestamp: new Date(),
      data
    };
    this.emit('event', event);
    this.emit(type, event);
  }

  /**
   * Subscribe to events
   */
  subscribe(handler: ExchangeEventHandler): void {
    this.on('event', handler);
  }

  /**
   * Unsubscribe from events
   */
  unsubscribe(handler: ExchangeEventHandler): void {
    this.off('event', handler);
  }

  /**
   * Get exchange info
   */
  getInfo(): { name: string; supportedSymbols: string[]; isRunning: boolean } {
    return {
      name: this.config.name,
      supportedSymbols: this.config.supportedSymbols,
      isRunning: this.isRunning
    };
  }
}

// ============================================
// Default Configuration
// ============================================

export const DEFAULT_DEMO_CONFIG: SimulatedExchangeConfig = {
  exchangeId: 'demo_exchange',
  name: 'CITARION Demo Exchange',
  takerFee: 0.0004, // 0.04%
  makerFee: 0.0002, // 0.02%
  slippageModel: {
    type: 'realistic',
    baseSlippage: 0.0001,
    volumeImpact: 0.001,
    volatilityImpact: 0.0005
  },
  latencyConfig: {
    baseLatency: 50,
    jitterRange: 20,
    processingDelay: 10,
    networkDelay: 30
  },
  marketConditions: {
    volatility: 0.3,
    liquidity: 0.8,
    spreadMultiplier: 1.0,
    latencyBase: 50,
    latencyJitter: 20
  },
  marginEnabled: true,
  maxLeverage: 20,
  liquidationThreshold: 0.8,
  initialBalance: 10000,
  supportedSymbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'XRPUSDT']
};

// Export singleton instance
let demoExchangeInstance: SimulatedExchange | null = null;

export function getDemoExchange(config?: Partial<SimulatedExchangeConfig>): SimulatedExchange {
  if (!demoExchangeInstance) {
    demoExchangeInstance = new SimulatedExchange({
      ...DEFAULT_DEMO_CONFIG,
      ...config
    });
  }
  return demoExchangeInstance;
}
