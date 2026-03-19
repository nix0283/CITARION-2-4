/**
 * Base Order Book WebSocket Client
 * 
 * Абстрактный базовый класс для WebSocket клиентов order book.
 * Thread-safe, production-ready реализация.
 */

import { EventEmitter } from 'events';
import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookCallback,
  WSConnectionState,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookState,
  OrderBookLevel,
} from './types';

// ==================== ABSTRACT BASE CLASS ====================

export abstract class BaseOrderBookWS extends EventEmitter {
  protected exchangeId: string;
  protected wsUrl: string;
  protected symbols: string[];
  protected depth: number;
  
  protected ws: WebSocket | null = null;
  protected state: WSConnectionState = 'disconnected';
  protected orderBooks: Map<string, OrderBookState> = new Map();
  protected callbacks: Set<OrderBookCallback> = new Set();
  
  protected reconnectAttempts: number = 0;
  protected maxReconnectAttempts: number = 5;
  protected reconnectDelay: number = 5000;
  protected reconnectTimer: NodeJS.Timeout | null = null;
  protected pingTimer: NodeJS.Timeout | null = null;
  protected pingInterval: number = 30000;
  
  protected lastSequence: Map<string, number> = new Map();
  protected isProcessing: boolean = false;
  protected messageQueue: unknown[] = [];
  
  constructor(config: OrderBookWSConfig) {
    super();
    this.exchangeId = config.exchange;
    this.wsUrl = this.getWebSocketUrl(config);
    this.symbols = config.symbols;
    this.depth = config.depth || 20;
    this.maxReconnectAttempts = config.reconnectAttempts || 5;
    this.reconnectDelay = config.reconnectDelay || 5000;
    this.pingInterval = config.pingInterval || 30000;
  }
  
  // ==================== ABSTRACT METHODS ====================
  
  /**
   * Получить WebSocket URL для конкретной биржи
   */
  protected abstract getWebSocketUrl(config: OrderBookWSConfig): string;
  
  /**
   * Создать сообщение подписки
   */
  protected abstract createSubscribeMessage(symbols: string[]): string;
  
  /**
   * Создать сообщение отписки
   */
  protected abstract createUnsubscribeMessage(symbols: string[]): string;
  
  /**
   * Парсить входящее сообщение
   */
  protected abstract parseMessage(data: unknown): OrderBookWSEvent | null;
  
  /**
   * Создать ping сообщение
   */
  protected abstract createPingMessage(): string;
  
  // ==================== PUBLIC METHODS ====================
  
  /**
   * Подключиться к WebSocket
   */
  async connect(symbols?: string[]): Promise<void> {
    if (this.state === 'connected' || this.state === 'connecting') {
      return;
    }
    
    if (symbols) {
      this.symbols = symbols;
    }
    
    this.state = 'connecting';
    this.emitEvent('connecting', undefined);
    
    try {
      await this.createConnection();
      this.state = 'connected';
      this.reconnectAttempts = 0;
      
      // Отправляем подписку
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(this.createSubscribeMessage(this.symbols));
      }
      
      // Запускаем ping
      this.startPing();
      
      this.emitEvent('connected', undefined);
    } catch (error) {
      this.state = 'error';
      this.emitEvent('error', error instanceof Error ? error : new Error(String(error)));
      throw error;
    }
  }
  
  /**
   * Отключиться от WebSocket
   */
  async disconnect(): Promise<void> {
    this.stopPing();
    this.stopReconnect();
    
    if (this.ws) {
      try {
        // Отправляем отписку перед закрытием
        if (this.ws.readyState === WebSocket.OPEN) {
          this.ws.send(this.createUnsubscribeMessage(this.symbols));
        }
        this.ws.close();
      } catch (error) {
        // Игнорируем ошибки при закрытии
      }
      this.ws = null;
    }
    
    this.state = 'disconnected';
    this.orderBooks.clear();
    this.lastSequence.clear();
    
    this.emitEvent('disconnected', undefined);
  }
  
  /**
   * Получить текущее состояние соединения
   */
  getState(): WSConnectionState {
    return this.state;
  }
  
  /**
   * Подписаться на обновления order book
   */
  subscribe(callback: OrderBookCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }
  
  /**
   * Получить текущий снапшот order book
   */
  getBook(symbol: string): OrderBookSnapshot | null {
    const bookState = this.orderBooks.get(symbol);
    if (!bookState || !bookState.isValid) {
      return null;
    }
    
    // Конвертируем Map в отсортированные массивы
    const bids = Array.from(bookState.bids.values())
      .sort((a, b) => b.price - a.price)
      .slice(0, this.depth);
    
    const asks = Array.from(bookState.asks.values())
      .sort((a, b) => a.price - b.price)
      .slice(0, this.depth);
    
    return {
      exchange: this.exchangeId,
      symbol,
      bids,
      asks,
      timestamp: bookState.lastTimestamp,
      sequence: bookState.lastUpdateId,
    };
  }
  
  /**
   * Получить поддерживаемые символы
   */
  getSupportedSymbols(): string[] {
    return [...this.symbols];
  }
  
  /**
   * Проверить валидность данных
   */
  isBookValid(symbol: string): boolean {
    const book = this.orderBooks.get(symbol);
    return book?.isValid ?? false;
  }
  
  // ==================== PROTECTED METHODS ====================
  
  /**
   * Создать WebSocket соединение
   */
  protected createConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.wsUrl);
        
        this.ws.onopen = () => {
          resolve();
        };
        
        this.ws.onmessage = (event) => {
          this.handleMessage(event.data);
        };
        
        this.ws.onerror = (error) => {
          this.handleError(error);
        };
        
        this.ws.onclose = (event) => {
          this.handleClose(event.code, event.reason);
        };
        
        // Timeout для подключения
        setTimeout(() => {
          if (this.state === 'connecting') {
            reject(new Error('Connection timeout'));
          }
        }, 10000);
      } catch (error) {
        reject(error);
      }
    });
  }
  
  /**
   * Обработать входящее сообщение
   */
  protected handleMessage(data: unknown): void {
    try {
      const event = this.parseMessage(data);
      if (!event) return;
      
      switch (event.type) {
        case 'snapshot':
          if (event.data && 'bids' in event.data) {
            this.processSnapshot(event.data as OrderBookSnapshot);
          }
          break;
          
        case 'update':
          if (event.data && 'bids' in event.data) {
            this.processUpdate(event.data as OrderBookUpdate);
          }
          break;
          
        case 'error':
          this.handleError(event.data as Error);
          break;
      }
      
      this.emitEvent(event.type, event.data);
    } catch (error) {
      console.error(`[${this.exchangeId}] Error processing message:`, error);
    }
  }
  
  /**
   * Обработать снапшот order book
   */
  protected processSnapshot(snapshot: OrderBookSnapshot): void {
    const { symbol, bids, asks, timestamp, sequence } = snapshot;
    
    // Создаём новое состояние
    const bookState: OrderBookState = {
      exchange: this.exchangeId,
      symbol,
      bids: new Map(),
      asks: new Map(),
      lastUpdateId: sequence || 0,
      lastTimestamp: timestamp,
      isValid: true,
    };
    
    // Заполняем bids (сортировка по убыванию цены)
    for (const level of bids) {
      if (level.quantity > 0) {
        bookState.bids.set(level.price, {
          price: level.price,
          quantity: level.quantity,
          timestamp,
        });
      }
    }
    
    // Заполняем asks (сортировка по возрастанию цены)
    for (const level of asks) {
      if (level.quantity > 0) {
        bookState.asks.set(level.price, {
          price: level.price,
          quantity: level.quantity,
          timestamp,
        });
      }
    }
    
    this.orderBooks.set(symbol, bookState);
    
    // Уведомляем подписчиков
    const update: OrderBookUpdate = {
      ...snapshot,
      type: 'snapshot',
      sequence: sequence || 0,
    };
    
    this.notifyCallbacks(update);
  }
  
  /**
   * Обработать обновление order book
   */
  protected processUpdate(update: OrderBookUpdate): void {
    const { symbol, bids, asks, timestamp, sequence } = update;
    
    const bookState = this.orderBooks.get(symbol);
    if (!bookState) {
      // Нет начального снапшота, игнорируем
      return;
    }
    
    // Проверяем последовательность (если поддерживается)
    const lastSeq = this.lastSequence.get(symbol) || 0;
    if (sequence > 0 && lastSeq > 0 && sequence !== lastSeq + 1) {
      // Пропущены обновления, книга невалидна
      bookState.isValid = false;
      console.warn(`[${this.exchangeId}] Order book ${symbol} desync detected`);
      return;
    }
    
    // Обновляем bids
    for (const level of bids) {
      if (level.quantity === 0) {
        bookState.bids.delete(level.price);
      } else {
        bookState.bids.set(level.price, {
          price: level.price,
          quantity: level.quantity,
          timestamp,
        });
      }
    }
    
    // Обновляем asks
    for (const level of asks) {
      if (level.quantity === 0) {
        bookState.asks.delete(level.price);
      } else {
        bookState.asks.set(level.price, {
          price: level.price,
          quantity: level.quantity,
          timestamp,
        });
      }
    }
    
    bookState.lastUpdateId = sequence;
    bookState.lastTimestamp = timestamp;
    this.lastSequence.set(symbol, sequence);
    
    this.notifyCallbacks(update);
  }
  
  /**
   * Уведомить всех подписчиков
   */
  protected notifyCallbacks(update: OrderBookUpdate): void {
    for (const callback of this.callbacks) {
      try {
        callback(update);
      } catch (error) {
        console.error(`[${this.exchangeId}] Callback error:`, error);
      }
    }
  }
  
  /**
   * Обработать ошибку
   */
  protected handleError(error: unknown): void {
    const err = error instanceof Error ? error : new Error(String(error));
    this.emitEvent('error', err);
  }
  
  /**
   * Обработать закрытие соединения
   */
  protected handleClose(code: number, reason: string): void {
    this.ws = null;
    this.stopPing();
    
    if (this.state === 'connected') {
      this.state = 'disconnected';
      this.emitEvent('disconnected', undefined);
      
      // Автоматическое переподключение
      if (this.reconnectAttempts < this.maxReconnectAttempts) {
        this.scheduleReconnect();
      }
    }
  }
  
  /**
   * Запланировать переподключение
   */
  protected scheduleReconnect(): void {
    this.state = 'reconnecting';
    this.reconnectAttempts++;
    
    this.emitEvent('reconnecting', undefined);
    
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
    
    this.reconnectTimer = setTimeout(() => {
      this.connect().catch(error => {
        console.error(`[${this.exchangeId}] Reconnect failed:`, error);
      });
    }, delay);
  }
  
  /**
   * Остановить таймер переподключения
   */
  protected stopReconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }
  
  /**
   * Запустить ping
   */
  protected startPing(): void {
    this.stopPing();
    
    this.pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(this.createPingMessage());
      }
    }, this.pingInterval);
  }
  
  /**
   * Остановить ping
   */
  protected stopPing(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }
  
  /**
   * Отправить событие
   */
  protected emitEvent(type: OrderBookWSEvent['type'], data: unknown): void {
    const event: OrderBookWSEvent = {
      type,
      exchange: this.exchangeId,
      data: data as OrderBookWSEvent['data'],
      timestamp: Date.now(),
    };
    
    this.emit('event', event);
    this.emit(type, event);
  }
  
  /**
   * Получить ID биржи
   */
  getExchangeId(): string {
    return this.exchangeId;
  }
}
