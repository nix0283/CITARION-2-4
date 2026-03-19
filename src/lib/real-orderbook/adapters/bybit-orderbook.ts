/**
 * Bybit Order Book WebSocket Client
 * 
 * Реализация WebSocket клиента для order book Bybit.
 * Production-ready, соответствует официальной документации Bybit V5 API.
 * 
 * @see https://bybit-exchange.github.io/docs/v5/websocket/public/orderbook
 */

import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookLevel,
} from '../types';
import { BaseOrderBookWS } from '../base-orderbook-ws';

// ==================== BYBIT TYPES ====================

interface BybitOrderBookData {
  s: string;              // Symbol
  b: [string, string][];  // Bids [price, size]
  a: [string, string][];  // Asks [price, size]
  u: number;              // Update ID
  seq: number;            // Sequence number
}

interface BybitOrderBookMessage {
  topic: string;          // e.g., "orderbook.50.BTCUSDT"
  type: 'snapshot' | 'delta';
  ts: number;             // Timestamp
  data: BybitOrderBookData;
}

interface BybitWSResponse {
  success: boolean;
  ret_msg: string;
  op?: string;
  conn_id?: string;
}

// ==================== BYBIT ADAPTER ====================

export class BybitOrderBookWS extends BaseOrderBookWS {
  private static readonly WS_PUBLIC_URL = 'wss://stream.bybit.com/v5/public/spot';
  private static readonly WS_LINEAR_URL = 'wss://stream.bybit.com/v5/public/linear';
  private static readonly REST_BASE_URL = 'https://api.bybit.com/v5';
  
  private marketType: 'spot' | 'linear' = 'linear';
  private validSequences: Map<string, number> = new Map();
  
  constructor(config: Omit<OrderBookWSConfig, 'exchange'> & { marketType?: 'spot' | 'linear' }) {
    super({
      ...config,
      exchange: 'bybit',
    });
    this.marketType = config.marketType || 'linear';
  }
  
  // ==================== IMPLEMENTATION ====================
  
  protected getWebSocketUrl(config: OrderBookWSConfig): string {
    return this.marketType === 'spot' 
      ? BybitOrderBookWS.WS_PUBLIC_URL
      : BybitOrderBookWS.WS_LINEAR_URL;
  }
  
  protected createSubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => `orderbook.50.${s}`);
    return JSON.stringify({
      op: 'subscribe',
      args,
    });
  }
  
  protected createUnsubscribeMessage(symbols: string[]): string {
    const args = symbols.map(s => `orderbook.50.${s}`);
    return JSON.stringify({
      op: 'unsubscribe',
      args,
    });
  }
  
  protected createPingMessage(): string {
    return JSON.stringify({ op: 'ping' });
  }
  
  protected parseMessage(data: unknown): OrderBookWSEvent | null {
    try {
      const text = typeof data === 'string' ? data : JSON.stringify(data);
      const parsed = JSON.parse(text);
      
      // Pong response
      if (parsed.op === 'pong' || parsed.ret_msg === 'pong') {
        return null;
      }
      
      // Subscription confirmation
      if (parsed.success !== undefined && parsed.op === 'subscribe') {
        return null;
      }
      
      // Order book update
      if (parsed.topic && parsed.topic.startsWith('orderbook.')) {
        return this.parseOrderBookMessage(parsed as BybitOrderBookMessage);
      }
      
      return null;
    } catch (error) {
      console.error('[Bybit] Error parsing message:', error);
      return null;
    }
  }
  
  // ==================== PARSERS ====================
  
  private parseOrderBookMessage(msg: BybitOrderBookMessage): OrderBookWSEvent {
    const { topic, type, ts, data } = msg;
    const symbol = data.s;
    
    // Парсим bids и asks
    const bids: OrderBookLevel[] = data.b.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: ts,
    }));
    
    const asks: OrderBookLevel[] = data.a.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: ts,
    }));
    
    // Валидируем последовательность
    const lastSeq = this.validSequences.get(symbol) || 0;
    if (type === 'delta' && data.seq !== lastSeq + 1 && lastSeq > 0) {
      console.warn(`[Bybit] Sequence gap detected for ${symbol}: expected ${lastSeq + 1}, got ${data.seq}`);
    }
    this.validSequences.set(symbol, data.seq);
    
    return {
      type: type === 'snapshot' ? 'snapshot' : 'update',
      exchange: 'bybit',
      symbol,
      data: {
        exchange: 'bybit',
        symbol,
        bids,
        asks,
        timestamp: ts,
        sequence: data.u,
        type: type === 'snapshot' ? 'snapshot' : 'update',
      },
      timestamp: Date.now(),
    };
  }
  
  // ==================== SNAPSHOT HANDLING ====================
  
  /**
   * Получить снапшот через REST API
   */
  async fetchSnapshot(symbol: string): Promise<OrderBookSnapshot> {
    const category = this.marketType === 'spot' ? 'spot' : 'linear';
    const url = `${BybitOrderBookWS.REST_BASE_URL}/orderbook/v5?category=${category}&symbol=${symbol}&limit=50`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch Bybit snapshot: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (result.retCode !== 0) {
      throw new Error(`Bybit API error: ${result.retMsg}`);
    }
    
    const { list } = result.result;
    
    const bids: OrderBookLevel[] = list.b.map((level: string[]) => ({
      price: parseFloat(level[0]),
      quantity: parseFloat(level[1]),
      timestamp: Date.now(),
    }));
    
    const asks: OrderBookLevel[] = list.a.map((level: string[]) => ({
      price: parseFloat(level[0]),
      quantity: parseFloat(level[1]),
      timestamp: Date.now(),
    }));
    
    return {
      exchange: 'bybit',
      symbol,
      bids,
      asks,
      timestamp: Date.now(),
      sequence: result.result.seq,
    };
  }
  
  /**
   * Подключиться с получением начальных снапшотов
   */
  async connectWithSnapshots(symbols?: string[]): Promise<void> {
    await this.connect(symbols);
    
    // Bybit отправляет снапшоты автоматически при подписке
    // Ждём получения всех снапшотов
    const targetSymbols = symbols || this.symbols;
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Проверяем что все книги получены
    for (const symbol of targetSymbols) {
      if (!this.orderBooks.has(symbol)) {
        console.warn(`[Bybit] No snapshot received for ${symbol}, fetching manually`);
        try {
          const snapshot = await this.fetchSnapshot(symbol);
          this.processSnapshot(snapshot);
        } catch (error) {
          console.error(`[Bybit] Failed to fetch snapshot for ${symbol}:`, error);
        }
      }
    }
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Создать клиент Bybit order book
 */
export function createBybitOrderBookWS(
  symbols: string[],
  options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'linear' }
): BybitOrderBookWS {
  return new BybitOrderBookWS({
    exchange: 'bybit',
    symbols,
    depth: options?.depth ?? 50,
    updateSpeed: options?.updateSpeed ?? '100ms',
    reconnectAttempts: options?.reconnectAttempts ?? 5,
    reconnectDelay: options?.reconnectDelay ?? 5000,
    pingInterval: options?.pingInterval ?? 20000,
    marketType: options?.marketType ?? 'linear',
  });
}
