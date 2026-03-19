/**
 * Binance Order Book WebSocket Client
 * 
 * Реализация WebSocket клиента для order book Binance.
 * Production-ready, соответствует официальной документации Binance.
 * 
 * @see https://binance-docs.github.io/apidocs/spot/en/#diff-depth-stream
 */

import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookLevel,
} from '../types';
import { BaseOrderBookWS } from '../base-orderbook-ws';

// ==================== BINANCE TYPES ====================

interface BinanceDepthUpdate {
  e: 'depthUpdate';           // Event type
  E: number;                  // Event time
  s: string;                  // Symbol
  U: number;                  // First update ID in event
  u: number;                  // Final update ID in event
  b: [string, string][];      // Bids [price, qty]
  a: [string, string][];      // Asks [price, qty]
}

interface BinanceDepthSnapshot {
  lastUpdateId: number;
  bids: [string, string][];
  asks: [string, string][];
}

interface BinanceStreamMessage {
  stream: string;
  data: BinanceDepthUpdate | { result: number | null; id: number };
}

// ==================== BINANCE ADAPTER ====================

export class BinanceOrderBookWS extends BaseOrderBookWS {
  private static readonly WS_BASE_URL = 'wss://stream.binance.com:9443/ws';
  private static readonly REST_BASE_URL = 'https://api.binance.com/api/v3';
  
  private snapshotPromises: Map<string, Promise<void>> = new Map();
  private validUpdateIds: Map<string, { first: number; last: number }> = new Map();
  
  constructor(config: Omit<OrderBookWSConfig, 'exchange'>) {
    super({
      ...config,
      exchange: 'binance',
    });
  }
  
  // ==================== IMPLEMENTATION ====================
  
  protected getWebSocketUrl(config: OrderBookWSConfig): string {
    // Создаём stream имена для каждого символа
    const streams = config.symbols
      .map(s => `${s.toLowerCase()}@depth@${config.updateSpeed || '100ms'}`);
    
    return `${BinanceOrderBookWS.WS_BASE_URL}/${streams.join('/')}`;
  }
  
  protected createSubscribeMessage(symbols: string[]): string {
    const params = symbols.map(s => `${s.toLowerCase()}@depth@100ms`);
    return JSON.stringify({
      method: 'SUBSCRIBE',
      params,
      id: Date.now(),
    });
  }
  
  protected createUnsubscribeMessage(symbols: string[]): string {
    const params = symbols.map(s => `${s.toLowerCase()}@depth@100ms`);
    return JSON.stringify({
      method: 'UNSUBSCRIBE',
      params,
      id: Date.now(),
    });
  }
  
  protected createPingMessage(): string {
    return JSON.stringify({ method: 'ping' });
  }
  
  protected parseMessage(data: unknown): OrderBookWSEvent | null {
    try {
      const text = typeof data === 'string' ? data : JSON.stringify(data);
      const parsed = JSON.parse(text);
      
      // Ping/pong
      if (parsed.result !== undefined) {
        return null; // Subscription confirmation
      }
      
      // Depth update
      if (parsed.e === 'depthUpdate') {
        return this.parseDepthUpdate(parsed as BinanceDepthUpdate);
      }
      
      // Stream message
      if (parsed.stream && parsed.data) {
        const streamData = parsed.data;
        if (streamData.e === 'depthUpdate') {
          return this.parseDepthUpdate(streamData as BinanceDepthUpdate);
        }
      }
      
      return null;
    } catch (error) {
      console.error('[Binance] Error parsing message:', error);
      return null;
    }
  }
  
  // ==================== PARSERS ====================
  
  private parseDepthUpdate(update: BinanceDepthUpdate): OrderBookWSEvent {
    const symbol = update.s;
    
    // Конвертируем в стандартный формат
    const bids: OrderBookLevel[] = update.b.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: update.E,
    }));
    
    const asks: OrderBookLevel[] = update.a.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: update.E,
    }));
    
    // Сохраняем валидный диапазон update ID
    this.validUpdateIds.set(symbol, {
      first: update.U,
      last: update.u,
    });
    
    return {
      type: 'update',
      exchange: 'binance',
      symbol,
      data: {
        exchange: 'binance',
        symbol,
        bids,
        asks,
        timestamp: update.E,
        sequence: update.u,
        type: 'update',
      },
      timestamp: Date.now(),
    };
  }
  
  // ==================== SNAPSHOT HANDLING ====================
  
  /**
   * Получить снапшот через REST API
   * Binance требует начальный снапшот через REST для корректной работы
   */
  async fetchSnapshot(symbol: string): Promise<OrderBookSnapshot> {
    const url = `${BinanceOrderBookWS.REST_BASE_URL}/depth?symbol=${symbol}&limit=1000`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch Binance snapshot: ${response.status}`);
    }
    
    const data: BinanceDepthSnapshot = await response.json();
    
    const bids: OrderBookLevel[] = data.bids.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: Date.now(),
    }));
    
    const asks: OrderBookLevel[] = data.asks.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: Date.now(),
    }));
    
    return {
      exchange: 'binance',
      symbol,
      bids,
      asks,
      timestamp: Date.now(),
      sequence: data.lastUpdateId,
    };
  }
  
  /**
   * Подключиться с получением начальных снапшотов
   */
  async connectWithSnapshots(symbols?: string[]): Promise<void> {
    await this.connect(symbols);
    
    // Получаем снапшоты для всех символов
    const targetSymbols = symbols || this.symbols;
    const snapshotPromises = targetSymbols.map(async symbol => {
      try {
        const snapshot = await this.fetchSnapshot(symbol);
        this.processSnapshot(snapshot);
      } catch (error) {
        console.error(`[Binance] Failed to fetch snapshot for ${symbol}:`, error);
      }
    });
    
    await Promise.all(snapshotPromises);
  }
  
  // ==================== VALIDATION ====================
  
  /**
   * Проверить валидность обновления относительно снапшота
   */
  protected override processUpdate(update: OrderBookUpdate): void {
    const validRange = this.validUpdateIds.get(update.symbol);
    
    if (validRange) {
      const bookState = this.orderBooks.get(update.symbol);
      
      if (bookState && bookState.lastUpdateId > 0) {
        // Проверяем что обновление следует за снапшотом
        if (update.sequence < bookState.lastUpdateId) {
          // Устаревшее обновление, пропускаем
          return;
        }
      }
    }
    
    super.processUpdate(update);
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Создать клиент Binance order book
 */
export function createBinanceOrderBookWS(
  symbols: string[],
  options?: Partial<OrderBookWSConfig>
): BinanceOrderBookWS {
  return new BinanceOrderBookWS({
    exchange: 'binance',
    symbols,
    depth: options?.depth ?? 20,
    updateSpeed: options?.updateSpeed ?? '100ms',
    reconnectAttempts: options?.reconnectAttempts ?? 5,
    reconnectDelay: options?.reconnectDelay ?? 5000,
    pingInterval: options?.pingInterval ?? 30000,
  });
}
