/**
 * Bitget Order Book WebSocket Client
 * 
 * Реализация WebSocket клиента для order book Bitget.
 * Production-ready, соответствует официальной документации Bitget V2 API.
 * 
 * @see https://www.bitget.com/api-doc/common/websocket-introduce
 * @see https://www.bitget.com/api-doc/spot/websocket/public/Order-Book-Channel
 */

import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookLevel,
} from '../types';
import { BaseOrderBookWS } from '../base-orderbook-ws';

// ==================== BITGET TYPES ====================

interface BitgetOrderBookLevel {
  price: string;
  size: string;
}

interface BitgetOrderBookData {
  asks: BitgetOrderBookLevel[];
  bids: BitgetOrderBookLevel[];
  ts: string;
}

interface BitgetOrderBookMessage {
  action: 'snapshot' | 'update';
  arg: {
    channel: string;
    instId: string;
  };
  data: BitgetOrderBookData[];
  ts: string;
}

interface BitgetWSResponse {
  event: 'login' | 'subscribe' | 'unsubscribe' | 'error' | 'pong';
  msg?: string;
  code?: string;
  op?: string;
  args?: Array<{ channel: string; instId: string }>;
}

interface BitgetSnapshotResponse {
  code: string;
  msg: string;
  data: {
    asks: BitgetOrderBookLevel[];
    bids: BitgetOrderBookLevel[];
    ts: string;
  };
}

// ==================== BITGET ADAPTER ====================

export class BitgetOrderBookWS extends BaseOrderBookWS {
  private static readonly WS_PUBLIC_URL = 'wss://ws.bitget.com/v2/ws/public';
  private static readonly REST_BASE_URL = 'https://api.bitget.com/api/v2';
  
  private marketType: 'spot' | 'futures' = 'futures';
  private timestampMap: Map<string, string> = new Map();
  
  constructor(config: Omit<OrderBookWSConfig, 'exchange'> & { marketType?: 'spot' | 'futures' }) {
    super({
      ...config,
      exchange: 'bitget',
    });
    this.marketType = config.marketType || 'futures';
  }
  
  // ==================== IMPLEMENTATION ====================
  
  protected getWebSocketUrl(config: OrderBookWSConfig): string {
    return BitgetOrderBookWS.WS_PUBLIC_URL;
  }
  
  protected createSubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => ({
      instId: s,
      channel: 'books15',  // 15 уровней, обновления каждые 100ms
    }));
    return JSON.stringify({
      op: 'subscribe',
      args,
    });
  }
  
  protected createUnsubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => ({
      instId: s,
      channel: 'books15',
    }));
    return JSON.stringify({
      op: 'unsubscribe',
      args,
    });
  }
  
  protected createPingMessage(): string {
    return 'ping';
  }
  
  protected parseMessage(data: unknown): OrderBookWSEvent | null {
    try {
      // Bitget sends "pong" as plain text
      const text = typeof data === 'string' ? data : JSON.stringify(data);
      
      if (text === 'pong') {
        return null;
      }
      
      const parsed = JSON.parse(text);
      
      // Subscription response
      if (parsed.event === 'subscribe' || parsed.event === 'login') {
        return null;
      }
      
      // Error response
      if (parsed.event === 'error') {
        console.error('[Bitget] WebSocket error:', parsed.msg, parsed.code);
        return {
          type: 'error',
          exchange: 'bitget',
          data: new Error(`Bitget WS Error: ${parsed.msg} (${parsed.code})`),
          timestamp: Date.now(),
        };
      }
      
      // Order book message
      if (parsed.arg?.channel?.startsWith('books') && parsed.data) {
        return this.parseOrderBookMessage(parsed as BitgetOrderBookMessage);
      }
      
      return null;
    } catch (error) {
      console.error('[Bitget] Error parsing message:', error);
      return null;
    }
  }
  
  // ==================== PARSERS ====================
  
  private parseOrderBookMessage(msg: BitgetOrderBookMessage): OrderBookWSEvent {
    const { arg, data, action } = msg;
    const symbol = arg.instId;
    const bookData = data[0];
    const ts = parseInt(bookData.ts);
    
    // Парсим bids и asks
    const bids: OrderBookLevel[] = bookData.bids.map(({ price, size }) => ({
      price: parseFloat(price),
      quantity: parseFloat(size),
      timestamp: ts,
    }));
    
    const asks: OrderBookLevel[] = bookData.asks.map(({ price, size }) => ({
      price: parseFloat(price),
      quantity: parseFloat(size),
      timestamp: ts,
    }));
    
    // Сохраняем timestamp для последовательности
    this.timestampMap.set(symbol, bookData.ts);
    
    return {
      type: action === 'snapshot' ? 'snapshot' : 'update',
      exchange: 'bitget',
      symbol,
      data: {
        exchange: 'bitget',
        symbol,
        bids,
        asks,
        timestamp: ts,
        sequence: ts,
        type: action === 'snapshot' ? 'snapshot' : 'update',
      },
      timestamp: Date.now(),
    };
  }
  
  // ==================== SNAPSHOT HANDLING ====================
  
  /**
   * Получить снапшот через REST API
   */
  async fetchSnapshot(symbol: string): Promise<OrderBookSnapshot> {
    const productType = this.marketType === 'spot' ? 'SPOT' : 'USDT-FUTURES';
    const url = `${BitgetOrderBookWS.REST_BASE_URL}/spot/market/orderbook?instId=${symbol}&limit=100`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch Bitget snapshot: ${response.status}`);
    }
    
    const result: BitgetSnapshotResponse = await response.json();
    
    if (result.code !== '00000') {
      throw new Error(`Bitget API error: ${result.msg}`);
    }
    
    const { bids: bidsData, asks: asksData, ts } = result.data;
    
    const bids: OrderBookLevel[] = bidsData.map(({ price, size }) => ({
      price: parseFloat(price),
      quantity: parseFloat(size),
      timestamp: parseInt(ts),
    }));
    
    const asks: OrderBookLevel[] = asksData.map(({ price, size }) => ({
      price: parseFloat(price),
      quantity: parseFloat(size),
      timestamp: parseInt(ts),
    }));
    
    return {
      exchange: 'bitget',
      symbol,
      bids,
      asks,
      timestamp: parseInt(ts),
      sequence: parseInt(ts),
    };
  }
  
  /**
   * Подключиться с получением начальных снапшотов
   */
  async connectWithSnapshots(symbols?: string[]): Promise<void> {
    await this.connect(symbols);
    
    // Bitget отправляет снапшоты автоматически при подписке
    const targetSymbols = symbols || this.symbols;
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Проверяем что все книги получены
    for (const symbol of targetSymbols) {
      if (!this.orderBooks.has(symbol)) {
        console.warn(`[Bitget] No snapshot received for ${symbol}, fetching manually`);
        try {
          const snapshot = await this.fetchSnapshot(symbol);
          this.processSnapshot(snapshot);
        } catch (error) {
          console.error(`[Bitget] Failed to fetch snapshot for ${symbol}:`, error);
        }
      }
    }
  }
  
  // ==================== HELPERS ====================
  
  /**
   * Конвертировать символ в Bitget format
   * BTCUSDT -> BTCUSDT (spot) или BTCUSDT (futures уже в нужном формате)
   */
  static convertSymbol(symbol: string, marketType: 'spot' | 'futures' = 'futures'): string {
    if (symbol.includes('USDT')) {
      // Bitget использует одинаковый формат для spot и futures
      return symbol;
    }
    
    // Добавляем USDT если нет quote currency
    return `${symbol}USDT`;
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Создать клиент Bitget order book
 */
export function createBitgetOrderBookWS(
  symbols: string[],
  options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'futures' }
): BitgetOrderBookWS {
  return new BitgetOrderBookWS({
    exchange: 'bitget',
    symbols,
    depth: options?.depth ?? 15,
    updateSpeed: options?.updateSpeed ?? '100ms',
    reconnectAttempts: options?.reconnectAttempts ?? 5,
    reconnectDelay: options?.reconnectDelay ?? 5000,
    pingInterval: options?.pingInterval ?? 25000,
    marketType: options?.marketType ?? 'futures',
  });
}
