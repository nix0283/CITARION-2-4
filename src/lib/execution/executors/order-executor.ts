/**
 * Order Executor
 * 
 * Простой executor для исполнения одного ордера.
 * Поддерживает market и limit ордера.
 */

import { ExecutorBase } from './executor-base';
import {
  OrderExecutorConfig,
  OrderExecutorState,
  FillRecord,
  MarketDataUpdate,
} from './types';

// ==================== ORDER EXECUTOR ====================

export class OrderExecutor extends ExecutorBase<OrderExecutorConfig, OrderExecutorState> {
  private orderId: string | null = null;
  private limitOrderPlaced: boolean = false;
  
  constructor(config: OrderExecutorConfig) {
    super(config, {
      type: 'order',
      fillRecords: [],
    });
  }
  
  // ==================== IMPLEMENTATION ====================
  
  async execute(): Promise<void> {
    if (this.getStatus() !== 'pending') {
      throw new Error('Executor already executed');
    }
    
    this.isRunning = true;
    this.setStatus('running');
    this.state.startedAt = Date.now();
    this.emitEvent('started');
    
    try {
      if (this.config.orderType === 'market') {
        await this.executeMarketOrder();
      } else {
        await this.executeLimitOrder();
      }
    } catch (error) {
      this.setError(error instanceof Error ? error.message : 'Unknown error');
      throw error;
    }
  }
  
  updateMarketData(data: MarketDataUpdate): void {
    if (!this.canExecute()) return;
    if (data.symbol !== this.config.symbol) return;
    
    // Для limit ордеров проверяем исполнение
    if (this.config.orderType === 'limit' && this.limitOrderPlaced) {
      this.checkLimitOrderFill(data);
    }
  }
  
  getState(): OrderExecutorState {
    return { ...this.state };
  }
  
  // ==================== MARKET ORDER ====================
  
  private async executeMarketOrder(): Promise<void> {
    // Симулируем исполнение market ордера
    // В реальной интеграции здесь будет вызов API биржи или Paper Trading Engine
    
    const fillPrice = this.config.side === 'buy' 
      ? this.config.price || 0  // Ask price
      : this.config.price || 0;  // Bid price
    
    if (!fillPrice) {
      // Нужно дождаться рыночных данных
      this.setProgress(50);
      return;
    }
    
    const slippage = this.config.maxSlippage || 0.001;
    const executedPrice = this.config.side === 'buy'
      ? fillPrice * (1 + slippage)
      : fillPrice * (1 - slippage);
    
    const fill: FillRecord = {
      timestamp: Date.now(),
      price: executedPrice,
      quantity: this.config.quantity,
      fee: executedPrice * this.config.quantity * 0.0004, // 0.04% taker fee
      orderId: `order_${this.config.id}`,
    };
    
    this.addFill(fill);
    this.setProgress(100);
    this.complete();
  }
  
  // ==================== LIMIT ORDER ====================
  
  private async executeLimitOrder(): Promise<void> {
    if (!this.config.price) {
      throw new Error('Limit order requires price');
    }
    
    // Размещаем limit ордер
    this.orderId = `limit_${this.config.id}_${Date.now()}`;
    this.limitOrderPlaced = true;
    this.setProgress(25);
    
    // Ждём исполнения (обновления будут через updateMarketData)
    // Timeout для IOC/FOK
    if (this.config.timeInForce !== 'GTC') {
      const timeout = this.config.timeInForce === 'IOC' ? 5000 : 10000;
      
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => {
          if (this.config.timeInForce === 'FOK') {
            this.setStatus('cancelled');
            this.emitEvent('cancelled', { reason: 'FOK timeout' });
          }
          resolve();
        }, timeout);
        
        this.onEvent((event) => {
          if (event.type === 'completed' || event.type === 'cancelled') {
            clearTimeout(timer);
            resolve();
          }
        });
      });
    }
  }
  
  private checkLimitOrderFill(data: MarketDataUpdate): void {
    if (!this.config.price) return;
    
    const limitPrice = this.config.price;
    const isBuy = this.config.side === 'buy';
    
    // Проверяем может ли ордер быть исполнен
    const canFill = isBuy
      ? data.askPrice <= limitPrice
      : data.bidPrice >= limitPrice;
    
    if (canFill) {
      const fillPrice = isBuy ? Math.min(data.askPrice, limitPrice) : Math.max(data.bidPrice, limitPrice);
      
      const fill: FillRecord = {
        timestamp: Date.now(),
        price: fillPrice,
        quantity: this.config.quantity,
        fee: fillPrice * this.config.quantity * 0.0002, // 0.02% maker fee
        orderId: this.orderId || `order_${this.config.id}`,
      };
      
      this.addFill(fill);
      this.setProgress(100);
      this.complete();
    }
  }
  
  // ==================== PUBLIC HELPERS ====================
  
  /**
   * Получить ID ордера
   */
  getOrderId(): string | null {
    return this.orderId;
  }
  
  /**
   * Проверить заполнен ли ордер
   */
  isFilled(): boolean {
    return this.state.filledQuantity >= this.config.quantity;
  }
}

// ==================== FACTORY FUNCTION ====================

export function createOrderExecutor(config: OrderExecutorConfig): OrderExecutor {
  return new OrderExecutor(config);
}
