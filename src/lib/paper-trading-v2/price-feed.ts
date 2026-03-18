/**
 * Live Price Feed for Paper Trading
 * Real-time price feeds from multiple exchanges with validation
 */

import { EventEmitter } from 'events';
import {
  PriceFeedConfig,
  PriceUpdate,
  PriceFeedStatus,
  PriceFeedState,
} from './types';

// ============================================
// Exchange Price Feed Interface
// ============================================

export interface ExchangePriceFeed {
  name: string;
  connect(symbols: string[]): Promise<void>;
  disconnect(): Promise<void>;
  subscribe(callback: (update: PriceUpdate) => void): void;
  unsubscribe(callback: (update: PriceUpdate) => void): void;
  getLastPrice(symbol: string): number | undefined;
  getState(): PriceFeedState;
}

// ============================================
// Mock Price Feed (for testing)
// ============================================

export class MockPriceFeed extends EventEmitter implements ExchangePriceFeed {
  name = 'Mock';
  private symbols: string[] = [];
  private prices: Map<string, PriceUpdate> = new Map();
  private interval?: NodeJS.Timeout;
  private state: PriceFeedState = {
    status: 'disconnected',
    lastUpdate: null,
    reconnectAttempts: 0,
    messagesReceived: 0,
    errors: []
  };

  // Base prices for simulation
  private basePrices: Record<string, number> = {
    'BTCUSDT': 50000,
    'ETHUSDT': 3000,
    'SOLUSDT': 100,
    'BNBUSDT': 400,
    'XRPUSDT': 0.5,
    'DOGEUSDT': 0.1,
    'ADAUSDT': 0.5,
    'AVAXUSDT': 35
  };

  async connect(symbols: string[]): Promise<void> {
    this.symbols = symbols;
    this.state.status = 'connecting';
    
    // Initialize prices
    for (const symbol of symbols) {
      const basePrice = this.basePrices[symbol] || 100;
      this.prices.set(symbol, {
        symbol,
        exchange: 'mock',
        bid: basePrice * 0.9999,
        ask: basePrice * 1.0001,
        last: basePrice,
        timestamp: new Date(),
        sequence: 0
      });
    }
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    this.state.status = 'connected';
    this.state.lastUpdate = new Date();
    
    // Start price updates
    this.interval = setInterval(() => this.updatePrices(), 1000);
    
    this.emit('connected');
  }

  async disconnect(): Promise<void> {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = undefined;
    }
    this.state.status = 'disconnected';
    this.emit('disconnected');
  }

  private updatePrices(): void {
    for (const symbol of this.symbols) {
      const current = this.prices.get(symbol);
      if (!current) continue;
      
      // Random walk with small volatility
      const volatility = 0.0005; // 0.05% per update
      const change = current.last * volatility * (Math.random() - 0.5) * 2;
      const newPrice = Math.max(current.last * 0.5, current.last + change);
      const spread = newPrice * 0.0001;
      
      const update: PriceUpdate = {
        symbol,
        exchange: 'mock',
        bid: newPrice - spread / 2,
        ask: newPrice + spread / 2,
        last: newPrice,
        timestamp: new Date(),
        sequence: current.sequence + 1
      };
      
      this.prices.set(symbol, update);
      this.emit('price', update);
      this.state.messagesReceived++;
      this.state.lastUpdate = new Date();
    }
  }

  subscribe(callback: (update: PriceUpdate) => void): void {
    this.on('price', callback);
  }

  unsubscribe(callback: (update: PriceUpdate) => void): void {
    this.off('price', callback);
  }

  getLastPrice(symbol: string): number | undefined {
    return this.prices.get(symbol)?.last;
  }

  getState(): PriceFeedState {
    return { ...this.state };
  }
}

// ============================================
// WebSocket Price Feed Manager
// ============================================

export class PriceFeedManager extends EventEmitter {
  private feeds: Map<string, ExchangePriceFeed> = new Map();
  private prices: Map<string, PriceUpdate> = new Map();
  private config: PriceFeedConfig;
  private lastEmit: Map<string, number> = new Map();

  constructor(config: PriceFeedConfig) {
    super();
    this.config = config;
  }

  /**
   * Register a price feed
   */
  registerFeed(feed: ExchangePriceFeed): void {
    this.feeds.set(feed.name, feed);
    feed.subscribe(this.handlePriceUpdate.bind(this));
  }

  /**
   * Connect all feeds
   */
  async connect(): Promise<void> {
    const promises: Promise<void>[] = [];
    
    for (const feed of this.feeds.values()) {
      promises.push(feed.connect(this.config.symbols));
    }
    
    await Promise.all(promises);
    this.emit('connected');
  }

  /**
   * Disconnect all feeds
   */
  async disconnect(): Promise<void> {
    const promises: Promise<void>[] = [];
    
    for (const feed of this.feeds.values()) {
      promises.push(feed.disconnect());
    }
    
    await Promise.all(promises);
    this.emit('disconnected');
  }

  /**
   * Handle price update from feed
   */
  private handlePriceUpdate(update: PriceUpdate): void {
    const key = `${update.exchange}:${update.symbol}`;
    
    // Validate price
    if (!this.validatePrice(update)) {
      this.emit('invalid_price', update);
      return;
    }
    
    // Throttle updates
    const now = Date.now();
    const lastEmit = this.lastEmit.get(key) || 0;
    if (now - lastEmit < this.config.updateThrottle) {
      return;
    }
    this.lastEmit.set(key, now);
    
    // Store and emit
    this.prices.set(key, update);
    this.emit('price', update);
  }

  /**
   * Validate price update
   */
  private validatePrice(update: PriceUpdate): boolean {
    // Check for reasonable values
    if (update.last <= 0) return false;
    if (update.bid <= 0 || update.ask <= 0) return false;
    if (update.bid > update.ask) return false;
    
    // Check for extreme changes (potential bad data)
    const key = `${update.exchange}:${update.symbol}`;
    const previous = this.prices.get(key);
    if (previous) {
      const maxChangePercent = 10; // 10% max change per update
      const changePercent = Math.abs((update.last - previous.last) / previous.last) * 100;
      if (changePercent > maxChangePercent) {
        console.warn(`[PriceFeed] Extreme price change for ${update.symbol}: ${changePercent.toFixed(2)}%`);
        return false;
      }
    }
    
    return true;
  }

  /**
   * Get current price
   */
  getPrice(symbol: string, exchange?: string): PriceUpdate | undefined {
    if (exchange) {
      return this.prices.get(`${exchange}:${symbol}`);
    }
    
    // Return first available
    for (const [key, update] of this.prices) {
      if (update.symbol === symbol) {
        return update;
      }
    }
    
    return undefined;
  }

  /**
   * Get all prices
   */
  getAllPrices(): Map<string, PriceUpdate> {
    return new Map(this.prices);
  }

  /**
   * Get feed states
   */
  getFeedStates(): Map<string, PriceFeedState> {
    const states = new Map<string, PriceFeedState>();
    for (const [name, feed] of this.feeds) {
      states.set(name, feed.getState());
    }
    return states;
  }
}

// ============================================
// Price Aggregator
// ============================================

export class PriceAggregator {
  private prices: Map<string, PriceUpdate[]> = new Map();

  /**
   * Add price update
   */
  addPrice(update: PriceUpdate): void {
    const existing = this.prices.get(update.symbol) || [];
    existing.push(update);
    
    // Keep only last 10 updates per symbol
    if (existing.length > 10) {
      existing.shift();
    }
    
    this.prices.set(update.symbol, existing);
  }

  /**
   * Get aggregated price (best bid/ask across exchanges)
   */
  getAggregatedPrice(symbol: string): {
    bestBid: number;
    bestAsk: number;
    midPrice: number;
    spread: number;
    exchanges: string[];
  } | null {
    const updates = this.prices.get(symbol);
    if (!updates || updates.length === 0) return null;
    
    let bestBid = 0;
    let bestAsk = Infinity;
    const exchanges: string[] = [];
    
    for (const update of updates) {
      if (update.bid > bestBid) bestBid = update.bid;
      if (update.ask < bestAsk) bestAsk = update.ask;
      if (!exchanges.includes(update.exchange)) {
        exchanges.push(update.exchange);
      }
    }
    
    const midPrice = (bestBid + bestAsk) / 2;
    const spread = ((bestAsk - bestBid) / midPrice) * 100;
    
    return {
      bestBid,
      bestAsk,
      midPrice,
      spread,
      exchanges
    };
  }

  /**
   * Get VWAP across exchanges
   */
  getVWAP(symbol: string): number | null {
    const updates = this.prices.get(symbol);
    if (!updates || updates.length === 0) return null;
    
    let totalPrice = 0;
    let totalVolume = 0;
    
    for (const update of updates) {
      const volume = update.volume24h || 1;
      totalPrice += update.last * volume;
      totalVolume += volume;
    }
    
    return totalVolume > 0 ? totalPrice / totalVolume : null;
  }

  /**
   * Clear old data
   */
  clear(): void {
    this.prices.clear();
  }
}

// ============================================
// Export Factory Functions
// ============================================

export function createPriceFeedManager(config: PriceFeedConfig): PriceFeedManager {
  const manager = new PriceFeedManager(config);
  
  // Add mock feed by default
  manager.registerFeed(new MockPriceFeed());
  
  return manager;
}

export function createMockPriceFeed(): MockPriceFeed {
  return new MockPriceFeed();
}
