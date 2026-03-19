/**
 * OKX Order Book WebSocket Client
 * 
 * Реализация WebSocket клиента для order book OKX.
 * Production-ready, соответствует официальной документации OKX V5 API.
 * 
 * @see https://www.okx.com/docs-v5/en/#order-book-trading-market-data-ws-order-book-channel
 */

import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookLevel,
} from '../types';
import { BaseOrderBookWS } from '../base-orderbook-ws';

// ==================== OKX TYPES ====================

interface OKXOrderBookData {
  asks: [string, string, string, number][];  // [price, size, liquidatedOrders, numOrders]
  bids: [string, string, string, number][];
  ts: string;  // Timestamp as string
}

interface OKXOrderBookMessage {
  event?: string;
  arg?: {
    channel: string;
    instId: string;
  };
  data?: OKXOrderBookData[];
  action?: 'snapshot' | 'update';
  ts?: string;
}

interface OKXWSResponse {
  event: 'login' | 'subscribe' | 'unsubscribe' | 'error' | 'pong';
  msg?: string;
  code?: string;
  op?: string;
  args?: Array<{ channel: string; instId: string }>;
}

interface OKXSnapshotData {
  code: string;
  msg: string;
  data: OKXOrderBookData[];
}

// ==================== OKX ADAPTER ====================

export class OKXOrderBookWS extends BaseOrderBookWS {
  private static readonly WS_PUBLIC_URL = 'wss://ws.okx.com:8443/ws/v5/public';
  private static readonly WS_BUSINESS_URL = 'wss://ws.okx.com:8443/ws/v5/business';
  private static readonly REST_BASE_URL = 'https://www.okx.com/api/v5';
  
  private marketType: 'spot' | 'futures' | 'swap' = 'swap';
  private checkSum: Map<string, number> = new Map();
  
  constructor(config: Omit<OrderBookWSConfig, 'exchange'> & { marketType?: 'spot' | 'futures' | 'swap' }) {
    super({
      ...config,
      exchange: 'okx',
    });
    this.marketType = config.marketType || 'swap';
  }
  
  // ==================== IMPLEMENTATION ====================
  
  protected getWebSocketUrl(config: OrderBookWSConfig): string {
    return OKXOrderBookWS.WS_PUBLIC_URL;
  }
  
  protected createSubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => ({
      channel: 'books',
      instId: s,
    }));
    return JSON.stringify({
      op: 'subscribe',
      args,
    });
  }
  
  protected createUnsubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => ({
      channel: 'books',
      instId: s,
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
      // OKX sends "pong" as plain text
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
        console.error('[OKX] WebSocket error:', parsed.msg, parsed.code);
        return {
          type: 'error',
          exchange: 'okx',
          data: new Error(`OKX WS Error: ${parsed.msg} (${parsed.code})`),
          timestamp: Date.now(),
        };
      }
      
      // Order book message
      if (parsed.arg?.channel === 'books' && parsed.data) {
        return this.parseOrderBookMessage(parsed as OKXOrderBookMessage);
      }
      
      return null;
    } catch (error) {
      console.error('[OKX] Error parsing message:', error);
      return null;
    }
  }
  
  // ==================== PARSERS ====================
  
  private parseOrderBookMessage(msg: OKXOrderBookMessage): OrderBookWSEvent {
    const { arg, data, action } = msg;
    const symbol = arg!.instId;
    const bookData = data![0];
    const ts = parseInt(bookData.ts);
    
    // Парсим bids и asks
    // OKX format: [price, size, liquidatedOrders, numOrders]
    const bids: OrderBookLevel[] = bookData.bids.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: ts,
    }));
    
    const asks: OrderBookLevel[] = bookData.asks.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: ts,
    }));
    
    return {
      type: action === 'snapshot' ? 'snapshot' : 'update',
      exchange: 'okx',
      symbol,
      data: {
        exchange: 'okx',
        symbol,
        bids,
        asks,
        timestamp: ts,
        sequence: ts,  // OKX использует timestamp как sequence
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
    const url = `${OKXOrderBookWS.REST_BASE_URL}/market/books?instId=${symbol}&sz=100`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch OKX snapshot: ${response.status}`);
    }
    
    const result: OKXSnapshotData = await response.json();
    
    if (result.code !== '0') {
      throw new Error(`OKX API error: ${result.msg}`);
    }
    
    const bookData = result.data[0];
    
    const bids: OrderBookLevel[] = bookData.bids.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: parseInt(bookData.ts),
    }));
    
    const asks: OrderBookLevel[] = bookData.asks.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: parseInt(bookData.ts),
    }));
    
    return {
      exchange: 'okx',
      symbol,
      bids,
      asks,
      timestamp: parseInt(bookData.ts),
      sequence: parseInt(bookData.ts),
    };
  }
  
  /**
   * Подключиться с получением начальных снапшотов
   */
  async connectWithSnapshots(symbols?: string[]): Promise<void> {
    await this.connect(symbols);
    
    // OKX отправляет снапшоты автоматически при подписке
    // Ждём получения всех снапшотов
    const targetSymbols = symbols || this.symbols;
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Проверяем что все книги получены
    for (const symbol of targetSymbols) {
      if (!this.orderBooks.has(symbol)) {
        console.warn(`[OKX] No snapshot received for ${symbol}, fetching manually`);
        try {
          const snapshot = await this.fetchSnapshot(symbol);
          this.processSnapshot(snapshot);
        } catch (error) {
          console.error(`[OKX] Failed to fetch snapshot for ${symbol}:`, error);
        }
      }
    }
  }
  
  // ==================== HELPERS ====================
  
  /**
   * Конвертировать символ в OKX format
   * BTCUSDT -> BTC-USDT (spot) или BTC-USDT-SWAP (perpetual)
   */
  static convertSymbol(symbol: string, marketType: 'spot' | 'swap' = 'swap'): string {
    if (symbol.includes('-')) return symbol;
    
    // Определяем quote currency
    const quotes = ['USDT', 'USDC', 'USD', 'BTC', 'ETH'];
    for (const quote of quotes) {
      if (symbol.endsWith(quote)) {
        const base = symbol.slice(0, -quote.length);
        if (marketType === 'spot') {
          return `${base}-${quote}`;
        } else {
          return `${base}-${quote}-SWAP`;
        }
      }
    }
    
    return symbol;
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Создать клиент OKX order book
 */
export function createOKXOrderBookWS(
  symbols: string[],
  options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'futures' | 'swap' }
): OKXOrderBookWS {
  return new OKXOrderBookWS({
    exchange: 'okx',
    symbols,
    depth: options?.depth ?? 100,
    updateSpeed: options?.updateSpeed ?? '100ms',
    reconnectAttempts: options?.reconnectAttempts ?? 5,
    reconnectDelay: options?.reconnectDelay ?? 5000,
    pingInterval: options?.pingInterval ?? 25000,
    marketType: options?.marketType ?? 'swap',
  });
}
