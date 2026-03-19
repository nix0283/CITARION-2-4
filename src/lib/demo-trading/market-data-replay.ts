/**
 * Market Data Replay Engine
 * Replays historical market data for DEMO trading simulation
 * Features: Multiple timeframes, gap handling, variable speed playback
 */

import { EventEmitter } from 'events';
import {
  Candle,
  TradeTick,
  OrderBookSnapshot,
  ReplayConfig,
  ReplayState,
  Ticker,
} from './types';

// ============================================
// Historical Data Types
// ============================================

export interface HistoricalCandle extends Candle {
  symbol: string;
  interval: string;
}

export interface HistoricalTrade extends TradeTick {
  symbol: string;
}

export interface HistoricalOrderBook extends OrderBookSnapshot {
  symbol: string;
}

export interface MarketDataSnapshot {
  timestamp: Date;
  candles: Map<string, HistoricalCandle>;
  trades: Map<string, HistoricalTrade[]>;
  orderBooks: Map<string, HistoricalOrderBook>;
  tickers: Map<string, Ticker>;
}

// ============================================
// Data Source Interface
// ============================================

export interface MarketDataSource {
  name: string;
  fetchCandles(symbol: string, start: Date, end: Date, interval: string): Promise<HistoricalCandle[]>;
  fetchTrades(symbol: string, start: Date, end: Date): Promise<HistoricalTrade[]>;
  fetchOrderBooks(symbol: string, timestamp: Date): Promise<HistoricalOrderBook>;
}

// ============================================
// Mock Data Generator (for demo)
// ============================================

export class MockDataGenerator implements MarketDataSource {
  name = 'Mock Data Generator';
  private basePrices: Map<string, number> = new Map([
    ['BTCUSDT', 50000],
    ['ETHUSDT', 3000],
    ['SOLUSDT', 100],
    ['BNBUSDT', 400],
    ['XRPUSDT', 0.5]
  ]);

  async fetchCandles(
    symbol: string,
    start: Date,
    end: Date,
    interval: string = '1m'
  ): Promise<HistoricalCandle[]> {
    const candles: HistoricalCandle[] = [];
    const intervalMs = this.parseInterval(interval);
    const basePrice = this.basePrices.get(symbol) || 100;
    
    let currentPrice = basePrice;
    let currentTime = new Date(start);
    
    while (currentTime < end) {
      // Generate realistic OHLCV data
      const volatility = 0.002; // 0.2% per candle
      const trend = (Math.random() - 0.48) * volatility; // Slight upward bias
      
      const open = currentPrice;
      const high = open * (1 + Math.random() * volatility);
      const low = open * (1 - Math.random() * volatility);
      const close = open * (1 + trend + (Math.random() - 0.5) * volatility);
      const volume = basePrice * (100 + Math.random() * 1000);
      
      candles.push({
        timestamp: new Date(currentTime),
        open,
        high,
        low,
        close,
        volume,
        symbol,
        interval
      });
      
      currentPrice = close;
      currentTime = new Date(currentTime.getTime() + intervalMs);
    }
    
    return candles;
  }

  async fetchTrades(symbol: string, start: Date, end: Date): Promise<HistoricalTrade[]> {
    const trades: HistoricalTrade[] = [];
    const basePrice = this.basePrices.get(symbol) || 100;
    const duration = end.getTime() - start.getTime();
    const numTrades = Math.floor(duration / 1000); // ~1 trade per second
    
    let currentPrice = basePrice;
    
    for (let i = 0; i < numTrades; i++) {
      const timestamp = new Date(start.getTime() + (duration * i / numTrades));
      const priceChange = currentPrice * (Math.random() - 0.5) * 0.001;
      
      currentPrice += priceChange;
      
      trades.push({
        id: `trade_${i}`,
        symbol,
        price: currentPrice,
        quantity: 0.01 + Math.random() * 2,
        side: Math.random() > 0.5 ? 'buy' : 'sell',
        timestamp
      });
    }
    
    return trades;
  }

  async fetchOrderBooks(symbol: string, timestamp: Date): Promise<HistoricalOrderBook> {
    const basePrice = this.basePrices.get(symbol) || 100;
    const spread = basePrice * 0.0005;
    
    return {
      symbol,
      timestamp,
      bids: Array.from({ length: 20 }, (_, i) => ({
        price: basePrice - spread / 2 - i * basePrice * 0.0001,
        quantity: Math.random() * 10,
        orders: Math.floor(1 + Math.random() * 5)
      })),
      asks: Array.from({ length: 20 }, (_, i) => ({
        price: basePrice + spread / 2 + i * basePrice * 0.0001,
        quantity: Math.random() * 10,
        orders: Math.floor(1 + Math.random() * 5)
      })),
      spread,
      midPrice: basePrice
    };
  }

  private parseInterval(interval: string): number {
    const match = interval.match(/^(\d+)([mhdw])$/);
    if (!match) return 60000; // Default 1 minute
    
    const [, amount, unit] = match;
    const multipliers: Record<string, number> = {
      'm': 60000,
      'h': 3600000,
      'd': 86400000,
      'w': 604800000
    };
    
    return parseInt(amount) * (multipliers[unit] || 60000);
  }
}

// ============================================
// Gap Handler
// ============================================

export class GapHandler {
  /**
   * Detect gaps in candle data
   */
  detectGaps(candles: HistoricalCandle[], interval: string): Array<{ start: Date; end: Date }> {
    const gaps: Array<{ start: Date; end: Date }> = [];
    const intervalMs = this.parseInterval(interval);
    const expectedGap = intervalMs * 1.5; // Allow 50% tolerance
    
    for (let i = 1; i < candles.length; i++) {
      const prevTime = candles[i - 1].timestamp.getTime();
      const currTime = candles[i].timestamp.getTime();
      const actualGap = currTime - prevTime;
      
      if (actualGap > expectedGap) {
        gaps.push({
          start: new Date(prevTime + intervalMs),
          end: new Date(currTime)
        });
      }
    }
    
    return gaps;
  }

  /**
   * Fill gaps with interpolated data
   */
  fillGaps(candles: HistoricalCandle[], interval: string): HistoricalCandle[] {
    const filledCandles: HistoricalCandle[] = [];
    const intervalMs = this.parseInterval(interval);
    
    for (let i = 0; i < candles.length; i++) {
      filledCandle.push(candles[i]);
      
      if (i < candles.length - 1) {
        const prevTime = candles[i].timestamp.getTime();
        const nextTime = candles[i + 1].timestamp.getTime();
        const actualGap = nextTime - prevTime;
        
        if (actualGap > intervalMs * 1.5) {
          // Fill gap with interpolated candles
          const numMissing = Math.floor(actualGap / intervalMs) - 1;
          const priceStep = (candles[i + 1].open - candles[i].close) / (numMissing + 1);
          
          for (let j = 1; j <= numMissing; j++) {
            const interpolatedPrice = candles[i].close + priceStep * j;
            filledCandle.push({
              timestamp: new Date(prevTime + intervalMs * j),
              open: interpolatedPrice,
              high: interpolatedPrice * 1.001,
              low: interpolatedPrice * 0.999,
              close: interpolatedPrice,
              volume: candles[i].volume * 0.5, // Lower volume for interpolated
              symbol: candles[i].symbol,
              interval
            });
          }
        }
      }
    }
    
    return filledCandle;
  }

  /**
   * Handle gaps with various strategies
   */
  handleGaps(
    candles: HistoricalCandle[],
    interval: string,
    strategy: 'interpolate' | 'skip' | 'fill_previous' = 'interpolate'
  ): HistoricalCandle[] {
    const gaps = this.detectGaps(candles, interval);
    
    if (gaps.length === 0) return candles;
    
    switch (strategy) {
      case 'interpolate':
        return this.fillGaps(candles, interval);
        
      case 'skip':
        // Return candles as-is, let consumer handle gaps
        return candles;
        
      case 'fill_previous':
        return this.fillGapsWithPrevious(candles, interval);
        
      default:
        return candles;
    }
  }

  private fillGapsWithPrevious(candles: HistoricalCandle[], interval: string): HistoricalCandle[] {
    const filledCandles: HistoricalCandle[] = [];
    const intervalMs = this.parseInterval(interval);
    
    for (let i = 0; i < candles.length; i++) {
      filledCandles.push(candles[i]);
      
      if (i < candles.length - 1) {
        const prevTime = candles[i].timestamp.getTime();
        const nextTime = candles[i + 1].timestamp.getTime();
        const actualGap = nextTime - prevTime;
        
        if (actualGap > intervalMs * 1.5) {
          const numMissing = Math.floor(actualGap / intervalMs) - 1;
          
          for (let j = 1; j <= numMissing; j++) {
            filledCandles.push({
              timestamp: new Date(prevTime + intervalMs * j),
              open: candles[i].close,
              high: candles[i].close,
              low: candles[i].close,
              close: candles[i].close,
              volume: 0, // No volume for gap fills
              symbol: candles[i].symbol,
              interval
            });
          }
        }
      }
    }
    
    return filledCandles;
  }

  private parseInterval(interval: string): number {
    const match = interval.match(/^(\d+)([mhdw])$/);
    if (!match) return 60000;
    
    const [, amount, unit] = match;
    const multipliers: Record<string, number> = {
      'm': 60000,
      'h': 3600000,
      'd': 86400000,
      'w': 604800000
    };
    
    return parseInt(amount) * (multipliers[unit] || 60000);
  }
}

// ============================================
// Market Data Replay Engine
// ============================================

export class MarketDataReplay extends EventEmitter {
  private config: ReplayConfig;
  private state: ReplayState;
  private dataSource: MarketDataSource;
  private gapHandler: GapHandler;
  private data: {
    candles: Map<string, HistoricalCandle[]>;
    trades: Map<string, HistoricalTrade[]>;
    orderBooks: Map<string, HistoricalOrderBook[]>;
  };
  private playbackTimer?: NodeJS.Timeout;
  private currentIndex: number = 0;
  private playbackCandles: Map<string, HistoricalCandle[]> = new Map();

  constructor(config: ReplayConfig, dataSource?: MarketDataSource) {
    super();
    this.config = config;
    this.dataSource = dataSource || new MockDataGenerator();
    this.gapHandler = new GapHandler();
    
    this.state = {
      isPlaying: false,
      isPaused: false,
      currentPosition: config.startDate,
      speed: config.speed,
      progress: 0
    };
    
    this.data = {
      candles: new Map(),
      trades: new Map(),
      orderBooks: new Map()
    };
  }

  /**
   * Load historical data
   */
  async loadData(): Promise<void> {
    this.emit('loading', { status: 'started' });
    
    try {
      // Load data for each symbol
      for (const symbol of this.config.symbols) {
        // Load candles
        if (this.config.includeCandles) {
          const candles = await this.dataSource.fetchCandles(
            symbol,
            this.config.startDate,
            this.config.endDate,
            '1m'
          );
          
          // Handle gaps
          const processedCandles = this.gapHandler.handleGaps(candles, '1m', 'interpolate');
          this.data.candles.set(symbol, processedCandles);
          
          this.emit('loaded', { type: 'candles', symbol, count: processedCandles.length });
        }
        
        // Load trades
        if (this.config.includeTrades) {
          const trades = await this.dataSource.fetchTrades(
            symbol,
            this.config.startDate,
            this.config.endDate
          );
          this.data.trades.set(symbol, trades);
          
          this.emit('loaded', { type: 'trades', symbol, count: trades.length });
        }
        
        // Load order books (sampled)
        if (this.config.includeOrderBook) {
          const orderBooks: HistoricalOrderBook[] = [];
          const sampleInterval = 60000; // Sample every minute
          
          let currentTime = new Date(this.config.startDate);
          while (currentTime < this.config.endDate) {
            const book = await this.dataSource.fetchOrderBooks(symbol, currentTime);
            orderBooks.push(book);
            currentTime = new Date(currentTime.getTime() + sampleInterval);
          }
          
          this.data.orderBooks.set(symbol, orderBooks);
          
          this.emit('loaded', { type: 'orderBooks', symbol, count: orderBooks.length });
        }
      }
      
      // Prepare playback data
      this.preparePlayback();
      
      this.emit('loading', { status: 'completed' });
    } catch (error) {
      this.emit('error', { error });
      throw error;
    }
  }

  /**
   * Prepare data for playback
   */
  private preparePlayback(): void {
    // Align all candle data to common timeline
    const allTimestamps = new Set<number>();
    
    for (const [, candles] of this.data.candles) {
      for (const candle of candles) {
        allTimestamps.add(candle.timestamp.getTime());
      }
    }
    
    const sortedTimestamps = Array.from(allTimestamps).sort((a, b) => a - b);
    
    // Create aligned playback candles for each symbol
    for (const symbol of this.config.symbols) {
      const symbolCandles = this.data.candles.get(symbol) || [];
      const candleMap = new Map(
        symbolCandles.map(c => [c.timestamp.getTime(), c])
      );
      
      const alignedCandles: HistoricalCandle[] = sortedTimestamps.map(ts => {
        const existing = candleMap.get(ts);
        if (existing) return existing;
        
        // Create interpolated candle if missing
        const prevCandle = this.findPreviousCandle(symbolCandles, ts);
        if (prevCandle) {
          return {
            timestamp: new Date(ts),
            open: prevCandle.close,
            high: prevCandle.close,
            low: prevCandle.close,
            close: prevCandle.close,
            volume: 0,
            symbol,
            interval: '1m'
          };
        }
        
        // Fallback
        const nextCandle = this.findNextCandle(symbolCandles, ts);
        if (nextCandle) {
          return {
            timestamp: new Date(ts),
            open: nextCandle.open,
            high: nextCandle.open,
            low: nextCandle.open,
            close: nextCandle.open,
            volume: 0,
            symbol,
            interval: '1m'
          };
        }
        
        // Ultimate fallback
        return {
          timestamp: new Date(ts),
          open: 0,
          high: 0,
          low: 0,
          close: 0,
          volume: 0,
          symbol,
          interval: '1m'
        };
      });
      
      this.playbackCandles.set(symbol, alignedCandles);
    }
  }

  private findPreviousCandle(candles: HistoricalCandle[], timestamp: number): HistoricalCandle | null {
    for (let i = candles.length - 1; i >= 0; i--) {
      if (candles[i].timestamp.getTime() < timestamp) {
        return candles[i];
      }
    }
    return null;
  }

  private findNextCandle(candles: HistoricalCandle[], timestamp: number): HistoricalCandle | null {
    for (const candle of candles) {
      if (candle.timestamp.getTime() > timestamp) {
        return candle;
      }
    }
    return null;
  }

  /**
   * Start playback
   */
  start(): void {
    if (this.state.isPlaying) return;
    
    this.state.isPlaying = true;
    this.state.isPaused = false;
    
    this.emit('started', { position: this.state.currentPosition });
    
    this.playbackTimer = setInterval(() => {
      this.tick();
    }, 1000 / this.state.speed);
  }

  /**
   * Pause playback
   */
  pause(): void {
    if (!this.state.isPlaying || this.state.isPaused) return;
    
    this.state.isPaused = true;
    
    if (this.playbackTimer) {
      clearInterval(this.playbackTimer);
      this.playbackTimer = undefined;
    }
    
    this.emit('paused', { position: this.state.currentPosition });
  }

  /**
   * Resume playback
   */
  resume(): void {
    if (!this.state.isPlaying || !this.state.isPaused) return;
    
    this.state.isPaused = false;
    
    this.playbackTimer = setInterval(() => {
      this.tick();
    }, 1000 / this.state.speed);
    
    this.emit('resumed', { position: this.state.currentPosition });
  }

  /**
   * Stop playback
   */
  stop(): void {
    this.state.isPlaying = false;
    this.state.isPaused = false;
    this.currentIndex = 0;
    this.state.currentPosition = this.config.startDate;
    this.state.progress = 0;
    
    if (this.playbackTimer) {
      clearInterval(this.playbackTimer);
      this.playbackTimer = undefined;
    }
    
    this.emit('stopped', { position: this.state.currentPosition });
  }

  /**
   * Seek to specific time
   */
  seek(timestamp: Date): void {
    const totalDuration = this.config.endDate.getTime() - this.config.startDate.getTime();
    const targetOffset = timestamp.getTime() - this.config.startDate.getTime();
    
    this.state.currentPosition = timestamp;
    this.state.progress = (targetOffset / totalDuration) * 100;
    
    // Update current index
    const targetTime = timestamp.getTime();
    const candles = this.playbackCandles.get(this.config.symbols[0]) || [];
    this.currentIndex = candles.findIndex(c => c.timestamp.getTime() >= targetTime);
    if (this.currentIndex < 0) this.currentIndex = candles.length - 1;
    
    this.emit('seeked', { position: this.state.currentPosition, progress: this.state.progress });
  }

  /**
   * Set playback speed
   */
  setSpeed(speed: number): void {
    this.state.speed = speed;
    
    // Restart timer with new speed
    if (this.state.isPlaying && !this.state.isPaused) {
      if (this.playbackTimer) {
        clearInterval(this.playbackTimer);
      }
      this.playbackTimer = setInterval(() => {
        this.tick();
      }, 1000 / this.state.speed);
    }
    
    this.emit('speed_changed', { speed: this.state.speed });
  }

  /**
   * Single playback tick
   */
  private tick(): void {
    // Get current snapshot for all symbols
    const snapshot: MarketDataSnapshot = {
      timestamp: this.state.currentPosition,
      candles: new Map(),
      trades: new Map(),
      orderBooks: new Map(),
      tickers: new Map()
    };
    
    for (const symbol of this.config.symbols) {
      const candles = this.playbackCandles.get(symbol) || [];
      
      if (this.currentIndex < candles.length) {
        const currentCandle = candles[this.currentIndex];
        snapshot.candles.set(symbol, currentCandle);
        
        // Create ticker from candle
        const ticker: Ticker = {
          symbol,
          lastPrice: currentCandle.close,
          bidPrice: currentCandle.close * 0.9999,
          askPrice: currentCandle.close * 1.0001,
          bidQuantity: Math.random() * 10,
          askQuantity: Math.random() * 10,
          high24h: currentCandle.high,
          low24h: currentCandle.low,
          volume24h: currentCandle.volume,
          priceChange24h: currentCandle.close - currentCandle.open,
          priceChangePercent24h: ((currentCandle.close - currentCandle.open) / currentCandle.open) * 100,
          timestamp: currentCandle.timestamp
        };
        snapshot.tickers.set(symbol, ticker);
        
        // Get current trades
        const trades = this.data.trades.get(symbol) || [];
        const currentTrades = trades.filter(t => 
          t.timestamp.getTime() <= currentCandle.timestamp.getTime() &&
          t.timestamp.getTime() > (candles[this.currentIndex - 1]?.timestamp.getTime() || 0)
        );
        snapshot.trades.set(symbol, currentTrades);
        
        // Get current order book
        const orderBooks = this.data.orderBooks.get(symbol) || [];
        const currentBook = orderBooks.find(b => 
          b.timestamp.getTime() <= currentCandle.timestamp.getTime()
        );
        if (currentBook) {
          snapshot.orderBooks.set(symbol, currentBook);
        }
      }
    }
    
    // Emit snapshot
    this.emit('data', snapshot);
    
    // Update state
    const candles = this.playbackCandles.get(this.config.symbols[0]) || [];
    this.currentIndex++;
    
    if (this.currentIndex < candles.length) {
      this.state.currentPosition = candles[this.currentIndex].timestamp;
      const totalDuration = this.config.endDate.getTime() - this.config.startDate.getTime();
      const elapsed = this.state.currentPosition.getTime() - this.config.startDate.getTime();
      this.state.progress = (elapsed / totalDuration) * 100;
      
      this.emit('progress', {
        position: this.state.currentPosition,
        progress: this.state.progress,
        index: this.currentIndex,
        total: candles.length
      });
    } else {
      // Playback complete
      this.stop();
      this.emit('completed');
    }
  }

  /**
   * Get current state
   */
  getState(): ReplayState {
    return { ...this.state };
  }

  /**
   * Get loaded data statistics
   */
  getStats(): {
    totalCandles: number;
    totalTrades: number;
    totalOrderBooks: number;
    dateRange: { start: Date; end: Date };
  } {
    let totalCandles = 0;
    let totalTrades = 0;
    let totalOrderBooks = 0;
    
    for (const [, candles] of this.data.candles) {
      totalCandles += candles.length;
    }
    
    for (const [, trades] of this.data.trades) {
      totalTrades += trades.length;
    }
    
    for (const [, orderBooks] of this.data.orderBooks) {
      totalOrderBooks += orderBooks.length;
    }
    
    return {
      totalCandles,
      totalTrades,
      totalOrderBooks,
      dateRange: {
        start: this.config.startDate,
        end: this.config.endDate
      }
    };
  }

  /**
   * Export data
   */
  exportData(format: 'json' | 'csv' = 'json'): string {
    const exportData = {
      config: this.config,
      stats: this.getStats(),
      data: {
        candles: Object.fromEntries(this.data.candles),
        trades: Object.fromEntries(this.data.trades),
        orderBooks: Object.fromEntries(this.data.orderBooks)
      }
    };
    
    if (format === 'json') {
      return JSON.stringify(exportData, null, 2);
    }
    
    // CSV format
    let csv = 'symbol,timestamp,open,high,low,close,volume\n';
    
    for (const [symbol, candles] of this.data.candles) {
      for (const candle of candles) {
        csv += `${symbol},${candle.timestamp.toISOString()},${candle.open},${candle.high},${candle.low},${candle.close},${candle.volume}\n`;
      }
    }
    
    return csv;
  }
}

// ============================================
// Export utilities
// ============================================

export function createReplayEngine(
  symbols: string[],
  startDate: Date,
  endDate: Date,
  options?: Partial<ReplayConfig>
): MarketDataReplay {
  const config: ReplayConfig = {
    startDate,
    endDate,
    symbols,
    speed: 1,
    includeOrderBook: true,
    includeTrades: true,
    includeCandles: true,
    ...options
  };
  
  return new MarketDataReplay(config);
}
