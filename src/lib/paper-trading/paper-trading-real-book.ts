/**
 * Paper Trading Real Order Book Integration
 * 
 * Интеграция реальных order books в Paper Trading для реалистичного исполнения.
 * Production-ready, thread-safe реализация.
 */

import {
  OrderBookManager,
  getOrderBookManager,
  RealBookExecutionEngine,
  getExecutionEngine,
  convertSymbolForExchange,
  OrderBookExchange,
  OrderBookSnapshot,
} from '@/lib/real-orderbook';

// ==================== TYPES ====================

export interface RealOrderBookConfig {
  exchange: OrderBookExchange;
  marketType?: 'spot' | 'linear' | 'swap' | 'futures';
  symbols: string[];
  useRealBook: boolean;
  fallbackToPriceApi: boolean;
}

export interface RealExecutionResult {
  success: boolean;
  filledQuantity: number;
  avgPrice: number;
  slippage: number;
  slippagePercent: number;
  priceImpact: number;
  bestBid: number;
  bestAsk: number;
  midPrice: number;
  spread: number;
  spreadPercent: number;
  liquidityWarning?: string;
  timestamp: number;
}

export interface SpreadInfo {
  absolute: number;
  percent: number;
}

// ==================== REAL ORDER BOOK INTEGRATION ====================

export class PaperTradingRealBook {
  private manager: OrderBookManager;
  private engine: RealBookExecutionEngine;
  private exchange: OrderBookExchange;
  private marketType: 'spot' | 'linear' | 'swap' | 'futures';
  private useRealBook: boolean;
  private fallbackToPriceApi: boolean;
  private connected: boolean = false;
  
  constructor(config: RealOrderBookConfig) {
    this.manager = getOrderBookManager();
    this.engine = getExecutionEngine();
    this.exchange = config.exchange;
    this.marketType = config.marketType || 'linear';
    this.useRealBook = config.useRealBook;
    this.fallbackToPriceApi = config.fallbackToPriceApi ?? true;
  }
  
  // ==================== CONNECTION ====================
  
  /**
   * Подключиться к order book WebSocket
   */
  async connect(symbols?: string[]): Promise<void> {
    if (this.connected) return;
    
    const targetSymbols = symbols || [];
    
    if (targetSymbols.length === 0) {
      console.warn('[PaperTradingRealBook] No symbols to subscribe');
      return;
    }
    
    // Конвертируем символы в формат биржи
    const convertedSymbols = targetSymbols.map(s => 
      convertSymbolForExchange(s, this.exchange, this.marketType)
    );
    
    try {
      await this.manager.connect(this.exchange, convertedSymbols, {
        marketType: this.marketType,
      });
      this.connected = true;
      console.log(`[PaperTradingRealBook] Connected to ${this.exchange} for ${convertedSymbols.length} symbols`);
    } catch (error) {
      console.error(`[PaperTradingRealBook] Failed to connect to ${this.exchange}:`, error);
      if (!this.fallbackToPriceApi) {
        throw error;
      }
    }
  }
  
  /**
   * Отключиться от order book WebSocket
   */
  async disconnect(): Promise<void> {
    if (!this.connected) return;
    
    await this.manager.disconnect(this.exchange);
    this.connected = false;
  }
  
  /**
   * Проверить состояние подключения
   */
  isConnected(): boolean {
    return this.connected;
  }
  
  // ==================== PRICE DATA ====================
  
  /**
   * Получить лучшую цену bid
   */
  getBestBid(symbol: string): number | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    return this.manager.getBestBid(this.exchange, convertedSymbol);
  }
  
  /**
   * Получить лучшую цену ask
   */
  getBestAsk(symbol: string): number | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    return this.manager.getBestAsk(this.exchange, convertedSymbol);
  }
  
  /**
   * Получить mid price
   */
  getMidPrice(symbol: string): number | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    return this.manager.getMidPrice(this.exchange, convertedSymbol);
  }
  
  /**
   * Получить спред
   */
  getSpread(symbol: string): SpreadInfo | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    const spread = this.manager.getSpread(this.exchange, convertedSymbol);
    
    if (!spread) return null;
    
    return {
      absolute: spread.absolute,
      percent: spread.percent,
    };
  }
  
  /**
   * Получить полный order book
   */
  getOrderBook(symbol: string): OrderBookSnapshot | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    return this.manager.getBook(this.exchange, convertedSymbol);
  }
  
  // ==================== EXECUTION ====================
  
  /**
   * Симулировать исполнение ордера с реальными ценами
   */
  simulateExecution(
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number,
    type: 'market' | 'limit' = 'market',
    limitPrice?: number
  ): RealExecutionResult {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    
    // Получаем цены для справки
    const bestBid = this.manager.getBestBid(this.exchange, convertedSymbol);
    const bestAsk = this.manager.getBestAsk(this.exchange, convertedSymbol);
    const midPrice = this.manager.getMidPrice(this.exchange, convertedSymbol);
    const spreadInfo = this.manager.getSpread(this.exchange, convertedSymbol);
    
    // Проверяем наличие данных
    if (!bestBid || !bestAsk) {
      return {
        success: false,
        filledQuantity: 0,
        avgPrice: 0,
        slippage: 0,
        slippagePercent: 0,
        priceImpact: 0,
        bestBid: bestBid || 0,
        bestAsk: bestAsk || 0,
        midPrice: midPrice || 0,
        spread: spreadInfo?.absolute || 0,
        spreadPercent: spreadInfo?.percent || 0,
        liquidityWarning: 'No order book data available',
        timestamp: Date.now(),
      };
    }
    
    // Исполняем через execution engine
    const execution = this.engine.simulateExecution(this.exchange, {
      symbol: convertedSymbol,
      side,
      quantity,
      type,
      limitPrice,
    });
    
    // Формируем результат
    const result: RealExecutionResult = {
      success: execution.success,
      filledQuantity: execution.filledQuantity,
      avgPrice: execution.avgPrice,
      slippage: execution.slippage,
      slippagePercent: execution.slippagePercent,
      priceImpact: execution.priceImpact,
      bestBid,
      bestAsk,
      midPrice: midPrice || (bestBid + bestAsk) / 2,
      spread: spreadInfo?.absolute || (bestAsk - bestBid),
      spreadPercent: spreadInfo?.percent || ((bestAsk - bestBid) / ((bestBid + bestAsk) / 2)) * 100,
      timestamp: execution.timestamp,
    };
    
    // Добавляем предупреждения о ликвидности
    if (execution.remainingQuantity > 0) {
      result.liquidityWarning = `Insufficient liquidity: ${execution.remainingQuantity.toFixed(4)} remaining`;
    }
    
    if (execution.slippagePercent > 0.5) {
      result.liquidityWarning = `High slippage: ${execution.slippagePercent.toFixed(2)}%`;
    }
    
    if (execution.priceImpact > 1) {
      result.liquidityWarning = `High price impact: ${execution.priceImpact.toFixed(2)}%`;
    }
    
    return result;
  }
  
  /**
   * Проверить возможность исполнения
   */
  checkFeasibility(
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number,
    maxSlippagePercent: number = 0.5
  ): { feasible: boolean; reason?: string; estimatedSlippage?: number } {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    
    return this.engine.checkFeasibility(this.exchange, {
      symbol: convertedSymbol,
      side,
      quantity,
      type: 'market',
      maxSlippagePercent,
    });
  }
  
  /**
   * Получить информацию о ликвидности
   */
  getLiquidityInfo(
    symbol: string,
    side: 'buy' | 'sell',
    quantity: number
  ): { available: number; avgPrice: number; worstPrice: number } | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    
    const info = this.engine.getLiquidityInfo(this.exchange, convertedSymbol, side, quantity);
    
    if (!info) return null;
    
    return {
      available: info.availableLiquidity,
      avgPrice: info.avgPrice,
      worstPrice: info.worstPrice,
    };
  }
  
  // ==================== HEALTH CHECK ====================
  
  /**
   * Проверить здоровье соединения
   */
  healthCheck(): { healthy: boolean; issues: string[] } {
    return this.manager.healthCheck();
  }
  
  /**
   * Получить статистику
   */
  getStats(symbol: string): {
    updatesReceived: number;
    lastUpdateAge: number;
    bidAskSpread: number;
    bidAskSpreadPercent: number;
    totalBidLiquidity: number;
    totalAskLiquidity: number;
    imbalanceRatio: number;
  } | null {
    const convertedSymbol = convertSymbolForExchange(symbol, this.exchange, this.marketType);
    const stats = this.manager.getStats(this.exchange, convertedSymbol);
    
    if (!stats) return null;
    
    return {
      updatesReceived: stats.updatesReceived,
      lastUpdateAge: stats.lastUpdateAge,
      bidAskSpread: stats.bidAskSpread,
      bidAskSpreadPercent: stats.bidAskSpreadPercent,
      totalBidLiquidity: stats.totalBidLiquidity,
      totalAskLiquidity: stats.totalAskLiquidity,
      imbalanceRatio: stats.imbalanceRatio,
    };
  }
}

// ==================== FACTORY ====================

/**
 * Создать интеграцию для конкретной биржи
 */
export function createPaperTradingRealBook(
  exchange: OrderBookExchange,
  symbols: string[],
  options?: {
    marketType?: 'spot' | 'linear' | 'swap' | 'futures';
    useRealBook?: boolean;
    fallbackToPriceApi?: boolean;
  }
): PaperTradingRealBook {
  return new PaperTradingRealBook({
    exchange,
    symbols,
    marketType: options?.marketType,
    useRealBook: options?.useRealBook ?? true,
    fallbackToPriceApi: options?.fallbackToPriceApi ?? true,
  });
}

// ==================== SINGLETON INSTANCES ====================

const instances: Map<string, PaperTradingRealBook> = new Map();

/**
 * Получить singleton instance для биржи
 */
export function getPaperTradingRealBook(
  exchange: OrderBookExchange,
  symbols: string[] = [],
  marketType: 'spot' | 'linear' | 'swap' | 'futures' = 'linear'
): PaperTradingRealBook {
  const key = `${exchange}:${marketType}`;
  
  if (!instances.has(key)) {
    instances.set(key, createPaperTradingRealBook(exchange, symbols, { marketType }));
  }
  
  return instances.get(key)!;
}
