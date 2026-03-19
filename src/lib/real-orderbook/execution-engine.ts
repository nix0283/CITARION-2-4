/**
 * Real Order Book Execution Engine
 * 
 * Движок симуляции исполнения ордеров на основе реальных order books.
 * Production-ready, lock-free реализация.
 * 
 * Features:
 * - Симуляция market и limit ордеров
 * - Расчёт slippage на основе глубины стакана
 * - Проверка ликвидности
 * - Price impact анализ
 */

import {
  OrderBookSnapshot,
  ExecutionResult,
  ExecutionParams,
  FillRecord,
  LiquidityInfo,
  ExecutionConfig,
  DEFAULT_EXECUTION_CONFIG,
  OrderBookLevel,
} from './types';
import { getOrderBookManager, OrderBookManager } from './orderbook-manager';

// ==================== EXECUTION ENGINE ====================

export class RealBookExecutionEngine {
  private config: ExecutionConfig;
  private manager: OrderBookManager;
  
  constructor(config: Partial<ExecutionConfig> = {}) {
    this.config = { ...DEFAULT_EXECUTION_CONFIG, ...config };
    this.manager = getOrderBookManager();
  }
  
  // ==================== PUBLIC METHODS ====================
  
  /**
   * Симулировать исполнение ордера
   */
  simulateExecution(
    exchange: string,
    params: ExecutionParams
  ): ExecutionResult {
    const book = this.manager.getBook(exchange, params.symbol);
    
    if (!book) {
      return this.createErrorResult('Order book not available', params);
    }
    
    // Проверяем актуальность данных
    const age = Date.now() - book.timestamp;
    if (age > 10000) { // 10 секунд
      console.warn(`[ExecutionEngine] Order book ${params.symbol} is stale (${age}ms)`);
    }
    
    switch (params.type) {
      case 'market':
        return this.simulateMarketOrder(book, params);
      
      case 'limit':
        return this.simulateLimitOrder(book, params);
      
      default:
        return this.createErrorResult('Unsupported order type', params);
    }
  }
  
  /**
   * Получить информацию о ликвидности
   */
  getLiquidityInfo(
    exchange: string,
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number
  ): LiquidityInfo | null {
    const book = this.manager.getBook(exchange, symbol);
    
    if (!book) {
      return null;
    }
    
    const levels = side === 'buy' ? book.asks : book.bids;
    return this.calculateLiquidityInfo(symbol, side, quantity, levels);
  }
  
  /**
   * Проверить возможность исполнения
   */
  checkFeasibility(
    exchange: string,
    params: ExecutionParams
  ): { feasible: boolean; reason?: string; estimatedSlippage?: number } {
    const book = this.manager.getBook(exchange, params.symbol);
    
    if (!book) {
      return { feasible: false, reason: 'Order book not available' };
    }
    
    const levels = params.side === 'buy' ? book.asks : book.bids;
    const liquidity = this.calculateLiquidityInfo(params.symbol, params.side, params.quantity, levels);
    
    // Проверяем slippage
    if (this.config.enableSlippageProtection) {
      const maxSlippage = params.maxSlippagePercent ?? this.config.defaultMaxSlippagePercent;
      if (liquidity.priceImpact > maxSlippage) {
        return {
          feasible: false,
          reason: `Estimated slippage (${liquidity.priceImpact.toFixed(4)}%) exceeds maximum (${maxSlippage}%)`,
          estimatedSlippage: liquidity.priceImpact,
        };
      }
    }
    
    // Проверяем price impact
    if (liquidity.priceImpact > this.config.maxPriceImpact) {
      return {
        feasible: false,
        reason: `Price impact (${liquidity.priceImpact.toFixed(4)}%) exceeds maximum (${this.config.maxPriceImpact}%)`,
        estimatedSlippage: liquidity.priceImpact,
      };
    }
    
    // Проверяем достаточность ликвидности
    if (liquidity.availableLiquidity < params.quantity) {
      return {
        feasible: false,
        reason: `Insufficient liquidity: need ${params.quantity}, available ${liquidity.availableLiquidity}`,
      };
    }
    
    return {
      feasible: true,
      estimatedSlippage: liquidity.priceImpact,
    };
  }
  
  /**
   * Рассчитать ожидаемый slippage
   */
  estimateSlippage(
    exchange: string,
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number
  ): { slippagePercent: number; avgPrice: number; worstPrice: number } | null {
    const book = this.manager.getBook(exchange, symbol);
    
    if (!book) {
      return null;
    }
    
    const levels = side === 'buy' ? book.asks : book.bids;
    const liquidity = this.calculateLiquidityInfo(symbol, side, quantity, levels);
    
    const bestPrice = levels[0]?.price || 0;
    const slippagePercent = bestPrice > 0 
      ? Math.abs(liquidity.avgPrice - bestPrice) / bestPrice * 100 
      : 0;
    
    return {
      slippagePercent,
      avgPrice: liquidity.avgPrice,
      worstPrice: liquidity.worstPrice,
    };
  }
  
  // ==================== PRIVATE METHODS ====================
  
  /**
   * Симулировать market ордер
   */
  private simulateMarketOrder(
    book: OrderBookSnapshot,
    params: ExecutionParams
  ): ExecutionResult {
    const { symbol, side, quantity } = params;
    const levels = side === 'buy' ? book.asks : book.bids;
    
    const fills: FillRecord[] = [];
    let remainingQuantity = quantity;
    let totalCost = 0;
    let totalFilled = 0;
    let levelIndex = 0;
    
    for (const level of levels) {
      if (remainingQuantity <= 0) break;
      
      const fillQuantity = Math.min(remainingQuantity, level.quantity);
      
      fills.push({
        price: level.price,
        quantity: fillQuantity,
        level: levelIndex,
        timestamp: Date.now(),
        liquidityAvailable: level.quantity,
      });
      
      totalCost += level.price * fillQuantity;
      totalFilled += fillQuantity;
      remainingQuantity -= fillQuantity;
      levelIndex++;
    }
    
    const avgPrice = totalFilled > 0 ? totalCost / totalFilled : 0;
    const bestPrice = levels[0]?.price || 0;
    
    // Расчёт slippage
    const slippage = side === 'buy' 
      ? avgPrice - bestPrice 
      : bestPrice - avgPrice;
    const slippagePercent = bestPrice > 0 ? (slippage / bestPrice) * 100 : 0;
    
    // Price impact
    const priceImpact = slippagePercent;
    
    return {
      success: totalFilled > 0,
      filledQuantity: totalFilled,
      avgPrice,
      slippage: Math.abs(slippage),
      slippagePercent: Math.abs(slippagePercent),
      priceImpact,
      fills,
      remainingQuantity,
      wouldTriggerLiquidation: false, // Определяется на уровне выше
      timestamp: Date.now(),
    };
  }
  
  /**
   * Симулировать limit ордер
   */
  private simulateLimitOrder(
    book: OrderBookSnapshot,
    params: ExecutionParams
  ): ExecutionResult {
    const { symbol, side, quantity, limitPrice, timeInForce } = params;
    
    if (!limitPrice) {
      return this.createErrorResult('Limit price required for limit orders', params);
    }
    
    const levels = side === 'buy' ? book.asks : book.bids;
    
    // Проверяем может ли ордер быть исполнен
    const canFill = side === 'buy'
      ? levels.some(l => l.price <= limitPrice)
      : levels.some(l => l.price >= limitPrice);
    
    if (!canFill) {
      // Ордер не может быть исполнен сразу
      if (timeInForce === 'IOC' || timeInForce === 'FOK') {
        return {
          success: false,
          filledQuantity: 0,
          avgPrice: 0,
          slippage: 0,
          slippagePercent: 0,
          priceImpact: 0,
          fills: [],
          remainingQuantity: quantity,
          wouldTriggerLiquidation: false,
          timestamp: Date.now(),
        };
      }
      
      // GTC - ордер будет в книге
      return {
        success: true, // Принят к исполнению
        filledQuantity: 0,
        avgPrice: 0,
        slippage: 0,
        slippagePercent: 0,
        priceImpact: 0,
        fills: [],
        remainingQuantity: quantity,
        wouldTriggerLiquidation: false,
        timestamp: Date.now(),
      };
    }
    
    // Исполняем ордер
    const fills: FillRecord[] = [];
    let remainingQuantity = quantity;
    let totalCost = 0;
    let totalFilled = 0;
    let levelIndex = 0;
    
    for (const level of levels) {
      if (remainingQuantity <= 0) break;
      
      // Проверяем цену
      if (side === 'buy' && level.price > limitPrice) break;
      if (side === 'sell' && level.price < limitPrice) break;
      
      const fillQuantity = Math.min(remainingQuantity, level.quantity);
      
      fills.push({
        price: level.price,
        quantity: fillQuantity,
        level: levelIndex,
        timestamp: Date.now(),
        liquidityAvailable: level.quantity,
      });
      
      totalCost += level.price * fillQuantity;
      totalFilled += fillQuantity;
      remainingQuantity -= fillQuantity;
      levelIndex++;
    }
    
    // Для FOK проверяем полное исполнение
    if (timeInForce === 'FOK' && totalFilled < quantity) {
      return {
        success: false,
        filledQuantity: 0,
        avgPrice: 0,
        slippage: 0,
        slippagePercent: 0,
        priceImpact: 0,
        fills: [],
        remainingQuantity: quantity,
        wouldTriggerLiquidation: false,
        timestamp: Date.now(),
      };
    }
    
    const avgPrice = totalFilled > 0 ? totalCost / totalFilled : 0;
    
    // Для limit ордеров slippage обычно ноль или отрицательный
    const slippage = side === 'buy'
      ? Math.max(0, avgPrice - limitPrice)
      : Math.max(0, limitPrice - avgPrice);
    const slippagePercent = limitPrice > 0 ? (slippage / limitPrice) * 100 : 0;
    
    return {
      success: totalFilled > 0,
      filledQuantity: totalFilled,
      avgPrice,
      slippage,
      slippagePercent,
      priceImpact: slippagePercent,
      fills,
      remainingQuantity,
      wouldTriggerLiquidation: false,
      timestamp: Date.now(),
    };
  }
  
  /**
   * Рассчитать информацию о ликвидности
   */
  private calculateLiquidityInfo(
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number,
    levels: OrderBookLevel[]
  ): LiquidityInfo {
    let availableLiquidity = 0;
    let totalCost = 0;
    let worstPrice = 0;
    let depth = 0;
    
    for (const level of levels) {
      if (availableLiquidity >= quantity) break;
      
      availableLiquidity += level.quantity;
      totalCost += level.price * level.quantity;
      worstPrice = level.price;
      depth++;
    }
    
    const avgPrice = availableLiquidity > 0 ? totalCost / availableLiquidity : 0;
    const bestPrice = levels[0]?.price || 0;
    
    // Price impact - разница между средней и лучшей ценой
    const priceImpact = bestPrice > 0 
      ? Math.abs(avgPrice - bestPrice) / bestPrice * 100 
      : 0;
    
    // Spread
    const spread = 0; // Рассчитывается выше
    
    return {
      symbol,
      side,
      availableLiquidity,
      avgPrice,
      worstPrice,
      priceImpact,
      depth,
      spread,
      spreadPercent: spread,
    };
  }
  
  /**
   * Создать результат ошибки
   */
  private createErrorResult(reason: string, params: ExecutionParams): ExecutionResult {
    return {
      success: false,
      filledQuantity: 0,
      avgPrice: 0,
      slippage: 0,
      slippagePercent: 0,
      priceImpact: 0,
      fills: [],
      remainingQuantity: params.quantity,
      wouldTriggerLiquidation: false,
      timestamp: Date.now(),
    };
  }
}

// ==================== SINGLETON ====================

let engineInstance: RealBookExecutionEngine | null = null;

export function getExecutionEngine(
  config?: Partial<ExecutionConfig>
): RealBookExecutionEngine {
  if (!engineInstance) {
    engineInstance = new RealBookExecutionEngine(config);
  }
  return engineInstance;
}
