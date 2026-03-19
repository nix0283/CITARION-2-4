/**
 * Order Book Manager
 * 
 * Центральный менеджер для управления order books с разных бирж.
 * Thread-safe, production-ready реализация с lock-free архитектурой.
 * 
 * Features:
 * - Unified API для всех бирж (Binance, Bybit, OKX, Bitget, BingX)
 * - Автоматическое управление WebSocket соединениями
 * - Кэширование и персистентность
 * - Валидация данных
 * - Мониторинг состояния
 */

import { EventEmitter } from 'events';
import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookCallback,
  OrderBookManagerConfig,
  OrderBookManagerState,
  OrderBookStats,
  OrderBookWSConfig,
  WSConnectionState,
  ErrorRecord,
  SupportedExchange,
  DEFAULT_ORDERBOOK_CONFIG,
} from './types';
import { BinanceOrderBookWS } from './adapters/binance-orderbook';
import { BybitOrderBookWS } from './adapters/bybit-orderbook';
import { OKXOrderBookWS } from './adapters/okx-orderbook';
import { BitgetOrderBookWS } from './adapters/bitget-orderbook';
import { BingXOrderBookWS } from './adapters/bingx-orderbook';

// ==================== TYPE DEFINITIONS ====================

interface ExchangeConnection {
  adapter: BinanceOrderBookWS | BybitOrderBookWS | OKXOrderBookWS | BitgetOrderBookWS | BingXOrderBookWS;
  state: WSConnectionState;
  symbols: Set<string>;
  lastActivity: number;
  errors: ErrorRecord[];
}

type SupportedAdapter = 
  | BinanceOrderBookWS 
  | BybitOrderBookWS 
  | OKXOrderBookWS 
  | BitgetOrderBookWS 
  | BingXOrderBookWS;

// ==================== ORDER BOOK MANAGER ====================

export class OrderBookManager extends EventEmitter {
  private config: OrderBookManagerConfig;
  private connections: Map<string, ExchangeConnection> = new Map();
  private localBooks: Map<string, OrderBookSnapshot> = new Map();
  private callbacks: Set<OrderBookCallback> = new Set();
  private stats: Map<string, OrderBookStats> = new Map();
  
  private startTime: number = 0;
  private totalUpdates: number = 0;
  private cleanupTimer: NodeJS.Timeout | null = null;
  
  constructor(config: Partial<OrderBookManagerConfig> = {}) {
    super();
    this.config = { ...DEFAULT_ORDERBOOK_CONFIG, ...config };
  }
  
  // ==================== PUBLIC METHODS ====================
  
  /**
   * Подключиться к бирже для отслеживания order books
   */
  async connect(
    exchange: SupportedExchange,
    symbols: string[],
    options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'linear' | 'swap' | 'futures' }
  ): Promise<void> {
    if (this.connections.has(exchange)) {
      // Добавляем новые символы к существующему соединению
      const conn = this.connections.get(exchange)!;
      const newSymbols = symbols.filter(s => !conn.symbols.has(s));
      
      if (newSymbols.length > 0) {
        await conn.adapter.connect([...conn.symbols, ...newSymbols]);
        newSymbols.forEach(s => conn.symbols.add(s));
      }
      return;
    }
    
    // Создаём новый адаптер
    const adapter = this.createAdapter(exchange, symbols, options);
    
    // Подписываемся на события
    const unsubscribe = adapter.subscribe((update) => {
      this.handleUpdate(update);
    });
    
    adapter.on('event', (event) => {
      this.handleWSEvent(exchange, event);
    });
    
    // Подключаемся
    const connection: ExchangeConnection = {
      adapter,
      state: 'connecting',
      symbols: new Set(symbols),
      lastActivity: Date.now(),
      errors: [],
    };
    
    this.connections.set(exchange, connection);
    
    try {
      // Используем connectWithSnapshots если доступно
      if ('connectWithSnapshots' in adapter && typeof adapter.connectWithSnapshots === 'function') {
        await adapter.connectWithSnapshots(symbols);
      } else {
        await adapter.connect(symbols);
      }
      
      connection.state = 'connected';
      this.startTime = this.startTime || Date.now();
      
      this.emit('connected', { exchange, symbols });
    } catch (error) {
      connection.state = 'error';
      connection.errors.push({
        exchange,
        error: error instanceof Error ? error.message : String(error),
        timestamp: Date.now(),
        recovered: false,
      });
      
      throw error;
    }
  }
  
  /**
   * Подключиться ко всем биржам сразу
   */
  async connectAll(
    exchanges: Array<{
      exchange: SupportedExchange;
      symbols: string[];
      marketType?: 'spot' | 'linear' | 'swap' | 'futures';
    }>
  ): Promise<void> {
    const promises = exchanges.map(({ exchange, symbols, marketType }) =>
      this.connect(exchange, symbols, { marketType })
    );
    
    await Promise.allSettled(promises);
  }
  
  /**
   * Отключиться от биржи
   */
  async disconnect(exchange?: string): Promise<void> {
    if (exchange) {
      const conn = this.connections.get(exchange);
      if (conn) {
        await conn.adapter.disconnect();
        this.connections.delete(exchange);
        
        // Удаляем локальные книги
        for (const symbol of conn.symbols) {
          const key = `${exchange}:${symbol}`;
          this.localBooks.delete(key);
          this.stats.delete(key);
        }
        
        this.emit('disconnected', { exchange });
      }
    } else {
      // Отключаем все соединения
      const disconnects = Array.from(this.connections.entries()).map(
        async ([ex, conn]) => {
          await conn.adapter.disconnect();
          this.emit('disconnected', { exchange: ex });
        }
      );
      
      await Promise.all(disconnects);
      this.connections.clear();
      this.localBooks.clear();
      this.stats.clear();
    }
  }
  
  /**
   * Получить order book
   */
  getBook(exchange: string, symbol: string): OrderBookSnapshot | null {
    const key = `${exchange}:${symbol}`;
    
    // Проверяем локальный кэш
    const localBook = this.localBooks.get(key);
    if (localBook) {
      // Проверяем актуальность
      const age = Date.now() - localBook.timestamp;
      if (age < this.config.staleThreshold) {
        return localBook;
      }
    }
    
    // Получаем напрямую из адаптера
    const conn = this.connections.get(exchange);
    if (conn && conn.symbols.has(symbol)) {
      const book = conn.adapter.getBook(symbol);
      if (book) {
        this.localBooks.set(key, book);
        return book;
      }
    }
    
    return null;
  }
  
  /**
   * Получить лучшую цену bid
   */
  getBestBid(exchange: string, symbol: string): number | null {
    const book = this.getBook(exchange, symbol);
    return book?.bids[0]?.price ?? null;
  }
  
  /**
   * Получить лучшую цену ask
   */
  getBestAsk(exchange: string, symbol: string): number | null {
    const book = this.getBook(exchange, symbol);
    return book?.asks[0]?.price ?? null;
  }
  
  /**
   * Получить mid price
   */
  getMidPrice(exchange: string, symbol: string): number | null {
    const bid = this.getBestBid(exchange, symbol);
    const ask = this.getBestAsk(exchange, symbol);
    
    if (bid !== null && ask !== null) {
      return (bid + ask) / 2;
    }
    
    return null;
  }
  
  /**
   * Получить спред
   */
  getSpread(exchange: string, symbol: string): { absolute: number; percent: number } | null {
    const bid = this.getBestBid(exchange, symbol);
    const ask = this.getBestAsk(exchange, symbol);
    
    if (bid !== null && ask !== null && ask > 0) {
      const absolute = ask - bid;
      const midPrice = (bid + ask) / 2;
      const percent = (absolute / midPrice) * 100;
      
      return { absolute, percent };
    }
    
    return null;
  }
  
  /**
   * Подписаться на обновления всех order books
   */
  subscribe(callback: OrderBookCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }
  
  /**
   * Получить статистику по order book
   */
  getStats(exchange: string, symbol: string): OrderBookStats | null {
    const key = `${exchange}:${symbol}`;
    return this.stats.get(key) || null;
  }
  
  /**
   * Получить состояние менеджера
   */
  getState(): OrderBookManagerState {
    const connectedExchanges = Array.from(this.connections.entries())
      .filter(([, conn]) => conn.state === 'connected')
      .map(([ex]) => ex);
    
    const activeSymbols = Array.from(this.connections.values())
      .flatMap(conn => Array.from(conn.symbols));
    
    const errors = Array.from(this.connections.values())
      .flatMap(conn => conn.errors);
    
    return {
      connectedExchanges,
      activeSymbols,
      totalUpdates: this.totalUpdates,
      startTime: this.startTime,
      memoryUsage: process.memoryUsage().heapUsed,
      errors,
    };
  }
  
  /**
   * Проверить здоровье соединений
   */
  healthCheck(): { healthy: boolean; issues: string[] } {
    const issues: string[] = [];
    const now = Date.now();
    
    for (const [exchange, conn] of this.connections) {
      // Проверяем состояние соединения
      if (conn.state !== 'connected') {
        issues.push(`${exchange}: connection state is ${conn.state}`);
        continue;
      }
      
      // Проверяем активность
      const idleTime = now - conn.lastActivity;
      if (idleTime > this.config.staleThreshold * 3) {
        issues.push(`${exchange}: no activity for ${idleTime}ms`);
      }
      
      // Проверяем наличие данных
      for (const symbol of conn.symbols) {
        const book = this.getBook(exchange, symbol);
        if (!book) {
          issues.push(`${exchange}:${symbol}: no order book data`);
        } else {
          const age = now - book.timestamp;
          if (age > this.config.staleThreshold) {
            issues.push(`${exchange}:${symbol}: stale data (${age}ms old)`);
          }
        }
      }
    }
    
    return {
      healthy: issues.length === 0,
      issues,
    };
  }
  
  /**
   * Получить список подключённых бирж
   */
  getConnectedExchanges(): string[] {
    return Array.from(this.connections.entries())
      .filter(([, conn]) => conn.state === 'connected')
      .map(([ex]) => ex);
  }
  
  // ==================== PRIVATE METHODS ====================
  
  /**
   * Создать адаптер для биржи
   */
  private createAdapter(
    exchange: SupportedExchange,
    symbols: string[],
    options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'linear' | 'swap' | 'futures' }
  ): SupportedAdapter {
    const config: OrderBookWSConfig = {
      exchange,
      symbols,
      depth: options?.depth ?? 20,
      updateSpeed: options?.updateSpeed ?? '100ms',
      reconnectAttempts: options?.reconnectAttempts ?? 5,
      reconnectDelay: options?.reconnectDelay ?? 5000,
      pingInterval: options?.pingInterval ?? 30000,
    };
    
    switch (exchange) {
      case 'binance':
        return new BinanceOrderBookWS(config);
      
      case 'bybit':
        return new BybitOrderBookWS({ ...config, marketType: options?.marketType as 'spot' | 'linear' || 'linear' });
      
      case 'okx':
        return new OKXOrderBookWS({ ...config, marketType: options?.marketType as 'spot' | 'swap' || 'swap' });
      
      case 'bitget':
        return new BitgetOrderBookWS({ ...config, marketType: options?.marketType as 'spot' | 'futures' || 'futures' });
      
      case 'bingx':
        return new BingXOrderBookWS({ ...config, marketType: options?.marketType as 'spot' | 'swap' || 'swap' });
      
      default:
        throw new Error(`Unsupported exchange: ${exchange}`);
    }
  }
  
  /**
   * Обработать обновление order book
   */
  private handleUpdate(update: OrderBookUpdate): void {
    const { exchange, symbol } = update;
    const key = `${exchange}:${symbol}`;
    
    // Обновляем локальный кэш
    if (update.type === 'snapshot') {
      this.localBooks.set(key, {
        exchange,
        symbol,
        bids: update.bids,
        asks: update.asks,
        timestamp: update.timestamp,
        sequence: update.sequence,
      });
    } else {
      // Для инкрементальных обновлений применяем к существующей книге
      const existing = this.localBooks.get(key);
      if (existing) {
        this.applyUpdate(existing, update);
      }
    }
    
    // Обновляем статистику
    this.updateStats(key, update);
    
    // Обновляем активность соединения
    const conn = this.connections.get(exchange);
    if (conn) {
      conn.lastActivity = Date.now();
    }
    
    this.totalUpdates++;
    
    // Уведомляем подписчиков
    for (const callback of this.callbacks) {
      try {
        callback(update);
      } catch (error) {
        console.error('[OrderBookManager] Callback error:', error);
      }
    }
    
    this.emit('update', update);
  }
  
  /**
   * Применить инкрементальное обновление к книге
   */
  private applyUpdate(book: OrderBookSnapshot, update: OrderBookUpdate): void {
    // Обновляем bids
    for (const level of update.bids) {
      const idx = book.bids.findIndex(l => l.price === level.price);
      if (idx >= 0) {
        if (level.quantity === 0) {
          book.bids.splice(idx, 1);
        } else {
          book.bids[idx] = level;
        }
      } else if (level.quantity > 0) {
        book.bids.push(level);
        book.bids.sort((a, b) => b.price - a.price);
      }
    }
    
    // Обновляем asks
    for (const level of update.asks) {
      const idx = book.asks.findIndex(l => l.price === level.price);
      if (idx >= 0) {
        if (level.quantity === 0) {
          book.asks.splice(idx, 1);
        } else {
          book.asks[idx] = level;
        }
      } else if (level.quantity > 0) {
        book.asks.push(level);
        book.asks.sort((a, b) => a.price - b.price);
      }
    }
    
    book.timestamp = update.timestamp;
    book.sequence = update.sequence;
  }
  
  /**
   * Обновить статистику
   */
  private updateStats(key: string, update: OrderBookUpdate): void {
    const existing = this.stats.get(key);
    
    const stats: OrderBookStats = {
      exchange: update.exchange,
      symbol: update.symbol,
      updatesReceived: (existing?.updatesReceived || 0) + 1,
      lastUpdateAge: 0,
      avgUpdateLatency: existing?.avgUpdateLatency || 0,
      bidAskSpread: 0,
      bidAskSpreadPercent: 0,
      totalBidLiquidity: 0,
      totalAskLiquidity: 0,
      imbalanceRatio: 0,
    };
    
    // Рассчитываем метрики из книги
    const book = this.localBooks.get(key);
    if (book) {
      const bestBid = book.bids[0]?.price || 0;
      const bestAsk = book.asks[0]?.price || 0;
      
      if (bestBid > 0 && bestAsk > 0) {
        stats.bidAskSpread = bestAsk - bestBid;
        stats.bidAskSpreadPercent = (stats.bidAskSpread / ((bestBid + bestAsk) / 2)) * 100;
      }
      
      stats.totalBidLiquidity = book.bids.reduce((sum, l) => sum + l.quantity, 0);
      stats.totalAskLiquidity = book.asks.reduce((sum, l) => sum + l.quantity, 0);
      
      const totalLiquidity = stats.totalBidLiquidity + stats.totalAskLiquidity;
      if (totalLiquidity > 0) {
        stats.imbalanceRatio = (stats.totalBidLiquidity - stats.totalAskLiquidity) / totalLiquidity;
      }
    }
    
    this.stats.set(key, stats);
  }
  
  /**
   * Обработать WebSocket событие
   */
  private handleWSEvent(
    exchange: string,
    event: { type: string; data?: unknown }
  ): void {
    const conn = this.connections.get(exchange);
    if (!conn) return;
    
    switch (event.type) {
      case 'connected':
        conn.state = 'connected';
        break;
        
      case 'disconnected':
        conn.state = 'disconnected';
        break;
        
      case 'reconnecting':
        conn.state = 'reconnecting';
        break;
        
      case 'error':
        conn.state = 'error';
        if (event.data instanceof Error) {
          conn.errors.push({
            exchange,
            error: event.data.message,
            timestamp: Date.now(),
            recovered: false,
          });
        }
        break;
    }
    
    this.emit('connection', { exchange, state: conn.state });
  }
}

// ==================== SINGLETON ====================

let managerInstance: OrderBookManager | null = null;

export function getOrderBookManager(
  config?: Partial<OrderBookManagerConfig>
): OrderBookManager {
  if (!managerInstance) {
    managerInstance = new OrderBookManager(config);
  }
  return managerInstance;
}

export function resetOrderBookManager(): void {
  if (managerInstance) {
    managerInstance.disconnect().catch(console.error);
    managerInstance = null;
  }
}
