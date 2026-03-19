/**
 * BingX Order Book WebSocket Client
 * 
 * Реализация WebSocket клиента для order book BingX.
 * Production-ready, соответствует официальной документации BingX API.
 * 
 * @see https://bingx-api.github.io/docs/#/swapV2/websocket/stream/message
 * @see https://bingx-api.github.io/docs/#/swapV2/websocket/stream/depth
 */

import {
  OrderBookSnapshot,
  OrderBookUpdate,
  OrderBookWSConfig,
  OrderBookWSEvent,
  OrderBookLevel,
} from '../types';
import { BaseOrderBookWS } from '../base-orderbook-ws';

// ==================== BINGX TYPES ====================

interface BingXDepthData {
  asks: [string, string][];  // [price, qty]
  bids: [string, string][];
  timestamp: number;
  lastUpdateId: number;
  prevUpdateId: number;
}

interface BingXDepthMessage {
  code: number;
  dataType: 'spot.depth' | 'depth';
  data: BingXDepthData;
  symbol: string;
  timestamp: number;
}

interface BingXWSResponse {
  code: number;
  msg?: string;
  id?: string;
}

interface BingXSnapshotResponse {
  code: number;
  msg: string;
  data: {
    asks: [string, string][];
    bids: [string, string][];
    timestamp: number;
    lastUpdateId: number;
  };
}

// ==================== BINGX ADAPTER ====================

export class BingXOrderBookWS extends BaseOrderBookWS {
  private static readonly WS_SWAP_URL = 'wss://open-api.bingx.com/swap-market';
  private static readonly WS_SPOT_URL = 'wss://open-api.bingx.com/market';
  private static readonly REST_SWAP_URL = 'https://open-api.bingx.com/openApi/swap/v2/quote/depth';
  private static readonly REST_SPOT_URL = 'https://open-api.bingx.com/openApi/spot/v1/market/depth';
  
  private marketType: 'spot' | 'swap' = 'swap';
  private updateIds: Map<string, number> = new Map();
  
  constructor(config: Omit<OrderBookWSConfig, 'exchange'> & { marketType?: 'spot' | 'swap' }) {
    super({
      ...config,
      exchange: 'bingx',
    });
    this.marketType = config.marketType || 'swap';
  }
  
  // ==================== IMPLEMENTATION ====================
  
  protected getWebSocketUrl(config: OrderBookWSConfig): string {
    return this.marketType === 'swap' 
      ? BingXOrderBookWS.WS_SWAP_URL
      : BingXOrderBookWS.WS_SPOT_URL;
  }
  
  protected createSubscribeMessage(symbols: string[]): string {
    // BingX использует разные форматы для spot и swap
    if (this.marketType === 'swap') {
      // Swap market: один канал для всех символов, указываем в requestId
      return JSON.stringify({
        id: Date.now().toString(),
        reqType: 'sub',
        dataType: 'depth',
        symbol: symbols.join(','),  // Можно несколько через запятую
      });
    } else {
      // Spot market
      return JSON.stringify({
        id: Date.now().toString(),
        reqType: 'sub',
        dataType: 'spot.depth',
        symbol: symbols.join(','),
      });
    }
  }
  
  protected createUnsubscribeMessage(symbols: string[]): string {
    if (this.marketType === 'swap') {
      return JSON.stringify({
        id: Date.now().toString(),
        reqType: 'unsub',
        dataType: 'depth',
        symbol: symbols.join(','),
      });
    } else {
      return JSON.stringify({
        id: Date.now().toString(),
        reqType: 'unsub',
        dataType: 'spot.depth',
        symbol: symbols.join(','),
      });
    }
  }
  
  protected createPingMessage(): string {
    // BingX использует text ping
    return 'ping';
  }
  
  protected parseMessage(data: unknown): OrderBookWSEvent | null {
    try {
      // BingX отправляет "ping" как plain text
      const text = typeof data === 'string' ? data : JSON.stringify(data);
      
      if (text === 'ping' || text === 'pong') {
        return null;
      }
      
      // BingX ожидает "pong" в ответ на "ping"
      if (text === 'ping') {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
          this.ws.send('pong');
        }
        return null;
      }
      
      const parsed = JSON.parse(text);
      
      // Subscription response
      if (parsed.code !== undefined && !parsed.dataType) {
        if (parsed.code === 0) {
          return null; // Success
        }
        return {
          type: 'error',
          exchange: 'bingx',
          data: new Error(`BingX subscription error: ${parsed.msg}`),
          timestamp: Date.now(),
        };
      }
      
      // Depth message
      if (parsed.dataType === 'depth' || parsed.dataType === 'spot.depth') {
        return this.parseDepthMessage(parsed as BingXDepthMessage);
      }
      
      return null;
    } catch (error) {
      console.error('[BingX] Error parsing message:', error);
      return null;
    }
  }
  
  // ==================== PARSERS ====================
  
  private parseDepthMessage(msg: BingXDepthMessage): OrderBookWSEvent {
    const { data, symbol, timestamp } = msg;
    
    // Парсим bids и asks
    const bids: OrderBookLevel[] = data.bids.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: data.timestamp || timestamp,
    }));
    
    const asks: OrderBookLevel[] = data.asks.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp: data.timestamp || timestamp,
    }));
    
    // Проверяем последовательность
    const lastUpdateId = this.updateIds.get(symbol) || 0;
    const isSnapshot = data.prevUpdateId === 0 || data.lastUpdateId > lastUpdateId + 1;
    
    // Сохраняем update ID
    this.updateIds.set(symbol, data.lastUpdateId);
    
    return {
      type: isSnapshot ? 'snapshot' : 'update',
      exchange: 'bingx',
      symbol,
      data: {
        exchange: 'bingx',
        symbol,
        bids,
        asks,
        timestamp: data.timestamp || timestamp,
        sequence: data.lastUpdateId,
        type: isSnapshot ? 'snapshot' : 'update',
      },
      timestamp: Date.now(),
    };
  }
  
  // ==================== SNAPSHOT HANDLING ====================
  
  /**
   * Получить снапшот через REST API
   */
  async fetchSnapshot(symbol: string): Promise<OrderBookSnapshot> {
    const url = this.marketType === 'swap'
      ? `${BingXOrderBookWS.REST_SWAP_URL}?symbol=${symbol}&limit=100`
      : `${BingXOrderBookWS.REST_SPOT_URL}?symbol=${symbol}&limit=100`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch BingX snapshot: ${response.status}`);
    }
    
    const result: BingXSnapshotResponse = await response.json();
    
    if (result.code !== 0) {
      throw new Error(`BingX API error: ${result.msg}`);
    }
    
    const { bids: bidsData, asks: asksData, timestamp, lastUpdateId } = result.data;
    
    const bids: OrderBookLevel[] = bidsData.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp,
    }));
    
    const asks: OrderBookLevel[] = asksData.map(([price, qty]) => ({
      price: parseFloat(price),
      quantity: parseFloat(qty),
      timestamp,
    }));
    
    this.updateIds.set(symbol, lastUpdateId);
    
    return {
      exchange: 'bingx',
      symbol,
      bids,
      asks,
      timestamp,
      sequence: lastUpdateId,
    };
  }
  
  /**
   * Подключиться с получением начальных снапшотов
   */
  async connectWithSnapshots(symbols?: string[]): Promise<void> {
    await this.connect(symbols);
    
    // BingX отправляет снапшоты при подписке
    const targetSymbols = symbols || this.symbols;
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Проверяем что все книги получены
    for (const symbol of targetSymbols) {
      if (!this.orderBooks.has(symbol)) {
        console.warn(`[BingX] No snapshot received for ${symbol}, fetching manually`);
        try {
          const snapshot = await this.fetchSnapshot(symbol);
          this.processSnapshot(snapshot);
        } catch (error) {
          console.error(`[BingX] Failed to fetch snapshot for ${symbol}:`, error);
        }
      }
    }
  }
  
  // ==================== HELPERS ====================
  
  /**
   * Конвертировать символ в BingX format
   * BTCUSDT -> BTC-USDT (swap)
   */
  static convertSymbol(symbol: string, marketType: 'spot' | 'swap' = 'swap'): string {
    if (symbol.includes('-')) return symbol;
    
    // Определяем quote currency
    const quotes = ['USDT', 'USDC', 'USD', 'BTC', 'ETH'];
    for (const quote of quotes) {
      if (symbol.endsWith(quote)) {
        const base = symbol.slice(0, -quote.length);
        return `${base}-${quote}`;
      }
    }
    
    return symbol;
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Создать клиент BingX order book
 */
export function createBingXOrderBookWS(
  symbols: string[],
  options?: Partial<OrderBookWSConfig> & { marketType?: 'spot' | 'swap' }
): BingXOrderBookWS {
  return new BingXOrderBookWS({
    exchange: 'bingx',
    symbols,
    depth: options?.depth ?? 20,
    updateSpeed: options?.updateSpeed ?? '100ms',
    reconnectAttempts: options?.reconnectAttempts ?? 5,
    reconnectDelay: options?.reconnectDelay ?? 5000,
    pingInterval: options?.pingInterval ?? 30000,
    marketType: options?.marketType ?? 'swap',
  });
}
