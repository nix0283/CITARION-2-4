/**
 * Executor Base Class
 * 
 * Абстрактный базовый класс для всех executor'ов.
 * Production-ready, thread-safe реализация.
 */

import { EventEmitter } from 'events';
import {
  ExecutorStatus,
  ExecutorType,
  ExecutorConfigBase,
  ExecutorStateBase,
  ExecutorEventCallback,
  ExecutorEvent,
  FillRecord,
} from './types';

// ==================== ABSTRACT BASE CLASS ====================

export abstract class ExecutorBase<TConfig extends ExecutorConfigBase, TState extends ExecutorStateBase> 
  extends EventEmitter {
  
  protected config: TConfig;
  protected state: TState;
  protected callbacks: Set<ExecutorEventCallback> = new Set();
  protected fillCallbacks: Set<(fill: FillRecord) => void> = new Set();
  protected isRunning: boolean = false;
  protected isPaused: boolean = false;
  
  constructor(config: TConfig, initialState: Partial<TState>) {
    super();
    this.config = config;
    this.state = {
      id: config.id,
      status: 'pending',
      progress: 0,
      filledQuantity: 0,
      avgPrice: 0,
      totalFees: 0,
      ...initialState,
    } as TState;
  }
  
  // ==================== ABSTRACT METHODS ====================
  
  /**
   * Запустить исполнение
   */
  abstract execute(): Promise<void>;
  
  /**
   * Обновить цены/рыночные данные
   */
  abstract updateMarketData(data: MarketDataUpdate): void;
  
  /**
   * Получить текущее состояние
   */
  abstract getState(): TState;
  
  // ==================== COMMON METHODS ====================
  
  /**
   * Получить ID executor'а
   */
  getId(): string {
    return this.config.id;
  }
  
  /**
   * Получить тип executor'а
   */
  getType(): ExecutorType {
    return this.config.type;
  }
  
  /**
   * Получить символ
   */
  getSymbol(): string {
    return this.config.symbol;
  }
  
  /**
   * Получить конфигурацию
   */
  getConfig(): TConfig {
    return this.config;
  }
  
  /**
   * Получить текущий статус
   */
  getStatus(): ExecutorStatus {
    return this.state.status;
  }
  
  /**
   * Приостановить исполнение
   */
  pause(): void {
    if (this.state.status === 'running') {
      this.isPaused = true;
      this.state.status = 'paused';
      this.emitEvent('paused');
    }
  }
  
  /**
   * Возобновить исполнение
   */
  resume(): void {
    if (this.state.status === 'paused') {
      this.isPaused = false;
      this.state.status = 'running';
      this.emitEvent('resumed');
    }
  }
  
  /**
   * Отменить исполнение
   */
  async cancel(): Promise<void> {
    this.isRunning = false;
    this.state.status = 'cancelled';
    this.state.completedAt = Date.now();
    this.emitEvent('cancelled');
  }
  
  /**
   * Подписаться на события
   */
  onEvent(callback: ExecutorEventCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }
  
  /**
   * Подписаться на fill события
   */
  onFill(callback: (fill: FillRecord) => void): () => void {
    this.fillCallbacks.add(callback);
    return () => {
      this.fillCallbacks.delete(callback);
    };
  }
  
  // ==================== PROTECTED METHODS ====================
  
  /**
   * Проверить можно ли исполнять
   */
  protected canExecute(): boolean {
    return this.isRunning && !this.isPaused && this.state.status === 'running';
  }
  
  /**
   * Установить статус
   */
  protected setStatus(status: ExecutorStatus): void {
    this.state.status = status;
  }
  
  /**
   * Установить прогресс
   */
  protected setProgress(progress: number): void {
    this.state.progress = Math.min(100, Math.max(0, progress));
    this.emitEvent('progress', { progress: this.state.progress });
  }
  
  /**
   * Добавить исполнение
   */
  protected addFill(fill: FillRecord): void {
    // Обновляем среднюю цену
    const totalQty = this.state.filledQuantity + fill.quantity;
    const totalPrice = (this.state.avgPrice * this.state.filledQuantity) + (fill.price * fill.quantity);
    
    this.state.avgPrice = totalQty > 0 ? totalPrice / totalQty : 0;
    this.state.filledQuantity = totalQty;
    this.state.totalFees += fill.fee;
    
    // Уведомляем подписчиков
    for (const callback of this.fillCallbacks) {
      try {
        callback(fill);
      } catch (error) {
        console.error('[Executor] Fill callback error:', error);
      }
    }
    
    this.emitEvent('fill', { fill });
  }
  
  /**
   * Установить ошибку
   */
  protected setError(error: string): void {
    this.state.error = error;
    this.state.status = 'failed';
    this.state.completedAt = Date.now();
    this.isRunning = false;
    this.emitEvent('failed', { error });
  }
  
  /**
   * Завершить исполнение
   */
  protected complete(): void {
    this.state.status = 'completed';
    this.state.progress = 100;
    this.state.completedAt = Date.now();
    this.isRunning = false;
    this.emitEvent('completed');
  }
  
  /**
   * Отправить событие
   */
  protected emitEvent(type: ExecutorEvent['type'], data?: Record<string, unknown>): void {
    const event: ExecutorEvent = {
      type,
      executorId: this.config.id,
      executorType: this.config.type,
      timestamp: Date.now(),
      data,
    };
    
    // Emit через EventEmitter
    this.emit('event', event);
    this.emit(type, event);
    
    // Уведомляем подписчиков
    for (const callback of this.callbacks) {
      try {
        callback(event);
      } catch (error) {
        console.error('[Executor] Event callback error:', error);
      }
    }
  }
  
  /**
   * Ждать паузы
   */
  protected async waitIfPaused(): Promise<void> {
    while (this.isPaused && this.isRunning) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
}

// ==================== MARKET DATA UPDATE ====================

/**
 * Обновление рыночных данных
 */
export interface MarketDataUpdate {
  symbol: string;
  exchange: string;
  timestamp: number;
  
  // Price data
  lastPrice: number;
  bidPrice: number;
  askPrice: number;
  bidQuantity: number;
  askQuantity: number;
  
  // Order book (optional)
  bids?: Array<{ price: number; quantity: number }>;
  asks?: Array<{ price: number; quantity: number }>;
  
  // Market stats
  volume24h?: number;
  high24h?: number;
  low24h?: number;
  
  // Funding (for futures)
  fundingRate?: number;
  nextFundingTime?: number;
}
