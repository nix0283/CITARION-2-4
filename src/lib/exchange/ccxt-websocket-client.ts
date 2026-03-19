/**
 * CCXT WebSocket Client - Real Implementation
 * 
 * Uses FREE CCXT WebSocket methods (available since v1.95+):
 * - watchOrderBook
 * - watchTrades
 * - watchTicker
 * - watchBalance
 * - watchOrders
 * - watchPositions
 * 
 * No paid license required!
 * 
 * @example
 * const client = new CCXTWebSocketClient('gate');
 * await client.subscribeTicker('BTC/USDT', (ticker) => {
 *   console.log('BTC price:', ticker.last);
 * });
 */

import ccxt, { Exchange, Ticker as CCXTTicker, Trade, OHLCV } from 'ccxt';
import { EventEmitter } from 'events';
import { AllExchangeId } from './types';

// ==================== TYPES ====================

export interface WSTicker {
  exchange: AllExchangeId;
  symbol: string;
  bid: number;
  ask: number;
  last: number;
  high: number;
  low: number;
  volume: number;
  change: number;
  changePercent: number;
  timestamp: Date;
}

export interface WSTrade {
  exchange: AllExchangeId;
  symbol: string;
  id: string;
  price: number;
  amount: number;
  side: 'buy' | 'sell';
  timestamp: Date;
}

export interface WSOrderBookLevel {
  price: number;
  amount: number;
}

export interface WSOrderBook {
  exchange: AllExchangeId;
  symbol: string;
  bids: WSOrderBookLevel[];
  asks: WSOrderBookLevel[];
  timestamp: Date;
}

export interface WSKline {
  exchange: AllExchangeId;
  symbol: string;
  timeframe: string;
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type WSSubscriptionType = 'ticker' | 'trades' | 'orderbook' | 'kline';

export interface WSSubscription {
  type: WSSubscriptionType;
  symbol: string;
  timeframe?: string;
  callback: (data: unknown) => void;
}

export type WSConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface WSClientEvents {
  'state:change': (state: WSConnectionState) => void;
  'ticker': (ticker: WSTicker) => void;
  'trade': (trade: WSTrade) => void;
  'orderbook': (orderbook: WSOrderBook) => void;
  'kline': (kline: WSKline) => void;
  'error': (error: Error) => void;
}

// ==================== CONFIGURATION ====================

const WS_CONFIG = {
  /** Max reconnect attempts before giving up */
  maxReconnectAttempts: 10,
  /** Base delay between reconnects (ms) */
  reconnectBaseDelay: 1000,
  /** Max delay between reconnects (ms) */
  reconnectMaxDelay: 30000,
  /** Ping interval (ms) */
  pingInterval: 30000,
  /** Connection timeout (ms) */
  connectionTimeout: 10000,
};

// TIER 2 exchanges that use CCXT WebSocket
export const TIER_2_EXCHANGES: AllExchangeId[] = [
  'gate',
  'mexc', 
  'hyperliquid',
  'blofin',
  'kucoin',
];

// TIER 1 exchanges - can also use CCXT WebSocket for basic data
export const TIER_1_EXCHANGES: AllExchangeId[] = [
  'binance',
  'bybit',
  'okx',
  'bitget',
  'bingx',
];

// ==================== CCXT WEBSOCKET CLIENT ====================

/**
 * CCXT WebSocket Client
 * 
 * Production-ready WebSocket client using FREE CCXT methods.
 * Handles connection management, reconnection, and error handling.
 */
export class CCXTWebSocketClient extends EventEmitter {
  private exchangeId: AllExchangeId;
  private exchange: Exchange | null = null;
  private state: WSConnectionState = 'disconnected';
  private subscriptions: Map<string, WSSubscription> = new Map();
  private loops: Map<string, Promise<void>> = new Map();
  private reconnectAttempts = 0;
  private isShuttingDown = false;

  constructor(exchangeId: AllExchangeId) {
    super();
    this.exchangeId = exchangeId;
  }

  // ==================== CONNECTION ====================

  /**
   * Connect to exchange WebSocket
   */
  async connect(): Promise<void> {
    if (this.state === 'connected' || this.state === 'connecting') {
      return;
    }

    this.setState('connecting');

    try {
      // Create CCXT exchange instance
      const ExchangeClass = ccxt[this.exchangeId as keyof typeof ccxt] as typeof Exchange;
      
      if (!ExchangeClass) {
        throw new Error(`Exchange ${this.exchangeId} not supported by CCXT`);
      }

      this.exchange = new ExchangeClass({
        enableRateLimit: true,
        // WebSocket-specific options
        options: {
          defaultType: 'spot', // Can be changed per subscription
        },
      });

      // Verify WebSocket support
      if (!this.exchange.has['watchTicker']) {
        throw new Error(`Exchange ${this.exchangeId} does not support WebSocket (watchTicker)`);
      }

      this.reconnectAttempts = 0;
      this.setState('connected');
      
      console.log(`[CCXT-WS] Connected to ${this.exchangeId}`);

      // Resubscribe to existing subscriptions
      await this.resubscribeAll();

    } catch (error) {
      this.setState('error');
      console.error(`[CCXT-WS] Connection failed:`, error);
      
      // Attempt reconnection
      if (this.reconnectAttempts < WS_CONFIG.maxReconnectAttempts) {
        await this.reconnect();
      } else {
        throw error;
      }
    }
  }

  /**
   * Disconnect from exchange WebSocket
   */
  async disconnect(): Promise<void> {
    this.isShuttingDown = true;
    
    // Close all subscription loops
    for (const [key, loop] of this.loops) {
      // Loops will exit when isShuttingDown is true
      this.loops.delete(key);
    }

    if (this.exchange) {
      // CCXT handles cleanup internally
      this.exchange = null;
    }

    this.setState('disconnected');
    console.log(`[CCXT-WS] Disconnected from ${this.exchangeId}`);
  }

  /**
   * Reconnect with exponential backoff
   */
  private async reconnect(): Promise<void> {
    if (this.isShuttingDown) return;

    this.reconnectAttempts++;
    const delay = Math.min(
      WS_CONFIG.reconnectBaseDelay * Math.pow(2, this.reconnectAttempts - 1),
      WS_CONFIG.reconnectMaxDelay
    );

    console.log(`[CCXT-WS] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${WS_CONFIG.maxReconnectAttempts})`);

    await new Promise(resolve => setTimeout(resolve, delay));
    
    if (!this.isShuttingDown) {
      await this.connect();
    }
  }

  /**
   * Get current connection state
   */
  getState(): WSConnectionState {
    return this.state;
  }

  /**
   * Set connection state and emit event
   */
  private setState(state: WSConnectionState): void {
    this.state = state;
    this.emit('state:change', state);
  }

  // ==================== SUBSCRIPTIONS ====================

  /**
   * Subscribe to ticker updates
   */
  async subscribeTicker(symbol: string, callback: (ticker: WSTicker) => void): Promise<void> {
    const key = `ticker:${symbol}`;
    
    if (this.subscriptions.has(key)) {
      console.warn(`[CCXT-WS] Already subscribed to ${key}`);
      return;
    }

    this.subscriptions.set(key, {
      type: 'ticker',
      symbol,
      callback: callback as (data: unknown) => void,
    });

    if (this.state === 'connected' && this.exchange) {
      this.startTickerLoop(symbol, callback);
    }
  }

  /**
   * Subscribe to trade updates
   */
  async subscribeTrades(symbol: string, callback: (trade: WSTrade) => void): Promise<void> {
    const key = `trades:${symbol}`;
    
    if (this.subscriptions.has(key)) {
      console.warn(`[CCXT-WS] Already subscribed to ${key}`);
      return;
    }

    this.subscriptions.set(key, {
      type: 'trades',
      symbol,
      callback: callback as (data: unknown) => void,
    });

    if (this.state === 'connected' && this.exchange) {
      this.startTradesLoop(symbol, callback);
    }
  }

  /**
   * Subscribe to order book updates
   */
  async subscribeOrderBook(symbol: string, callback: (orderbook: WSOrderBook) => void): Promise<void> {
    const key = `orderbook:${symbol}`;
    
    if (this.subscriptions.has(key)) {
      console.warn(`[CCXT-WS] Already subscribed to ${key}`);
      return;
    }

    this.subscriptions.set(key, {
      type: 'orderbook',
      symbol,
      callback: callback as (data: unknown) => void,
    });

    if (this.state === 'connected' && this.exchange) {
      this.startOrderBookLoop(symbol, callback);
    }
  }

  /**
   * Unsubscribe from a subscription
   */
  async unsubscribe(type: WSSubscriptionType, symbol: string): Promise<void> {
    const key = `${type}:${symbol}`;
    this.subscriptions.delete(key);
    this.loops.delete(key);
    console.log(`[CCXT-WS] Unsubscribed from ${key}`);
  }

  // ==================== WATCH LOOPS ====================

  /**
   * Start ticker watch loop
   */
  private startTickerLoop(symbol: string, callback: (ticker: WSTicker) => void): void {
    const key = `ticker:${symbol}`;
    
    const loop = async () => {
      while (!this.isShuttingDown && this.subscriptions.has(key)) {
        try {
          if (!this.exchange) {
            await new Promise(r => setTimeout(r, 1000));
            continue;
          }

          const ticker = await this.exchange.watchTicker(symbol);
          
          const wsTicker: WSTicker = {
            exchange: this.exchangeId,
            symbol: ticker.symbol,
            bid: ticker.bid ?? 0,
            ask: ticker.ask ?? 0,
            last: ticker.last ?? 0,
            high: ticker.high ?? 0,
            low: ticker.low ?? 0,
            volume: ticker.baseVolume ?? 0,
            change: ticker.change ?? 0,
            changePercent: ticker.percentage ?? 0,
            timestamp: new Date(ticker.timestamp ?? Date.now()),
          };

          callback(wsTicker);
          this.emit('ticker', wsTicker);

        } catch (error) {
          console.error(`[CCXT-WS] Ticker watch error for ${symbol}:`, error);
          this.emit('error', error instanceof Error ? error : new Error(String(error)));
          
          // Wait before retrying
          await new Promise(r => setTimeout(r, 1000));
          
          // Check if we need to reconnect
          if (this.state !== 'connected') {
            await this.reconnect();
          }
        }
      }
    };

    this.loops.set(key, loop());
  }

  /**
   * Start trades watch loop
   */
  private startTradesLoop(symbol: string, callback: (trade: WSTrade) => void): void {
    const key = `trades:${symbol}`;
    
    const loop = async () => {
      let lastTradeId: string | undefined;

      while (!this.isShuttingDown && this.subscriptions.has(key)) {
        try {
          if (!this.exchange) {
            await new Promise(r => setTimeout(r, 1000));
            continue;
          }

          const trades = await this.exchange.watchTrades(symbol);
          
          // Filter only new trades
          for (const trade of trades) {
            if (lastTradeId && trade.id === lastTradeId) continue;
            lastTradeId = trade.id;

            const wsTrade: WSTrade = {
              exchange: this.exchangeId,
              symbol: trade.symbol,
              id: trade.id ?? '',
              price: trade.price ?? 0,
              amount: trade.amount ?? 0,
              side: trade.side as 'buy' | 'sell',
              timestamp: new Date(trade.timestamp ?? Date.now()),
            };

            callback(wsTrade);
            this.emit('trade', wsTrade);
          }

        } catch (error) {
          console.error(`[CCXT-WS] Trades watch error for ${symbol}:`, error);
          this.emit('error', error instanceof Error ? error : new Error(String(error)));
          
          await new Promise(r => setTimeout(r, 1000));
          
          if (this.state !== 'connected') {
            await this.reconnect();
          }
        }
      }
    };

    this.loops.set(key, loop());
  }

  /**
   * Start order book watch loop
   */
  private startOrderBookLoop(symbol: string, callback: (orderbook: WSOrderBook) => void): void {
    const key = `orderbook:${symbol}`;
    
    const loop = async () => {
      while (!this.isShuttingDown && this.subscriptions.has(key)) {
        try {
          if (!this.exchange) {
            await new Promise(r => setTimeout(r, 1000));
            continue;
          }

          const orderbook = await this.exchange.watchOrderBook(symbol);
          
          const wsOrderBook: WSOrderBook = {
            exchange: this.exchangeId,
            symbol: orderbook.symbol,
            bids: (orderbook.bids ?? []).map(([price, amount]) => ({ price, amount })),
            asks: (orderbook.asks ?? []).map(([price, amount]) => ({ price, amount })),
            timestamp: new Date(orderbook.timestamp ?? Date.now()),
          };

          callback(wsOrderBook);
          this.emit('orderbook', wsOrderBook);

        } catch (error) {
          console.error(`[CCXT-WS] OrderBook watch error for ${symbol}:`, error);
          this.emit('error', error instanceof Error ? error : new Error(String(error)));
          
          await new Promise(r => setTimeout(r, 1000));
          
          if (this.state !== 'connected') {
            await this.reconnect();
          }
        }
      }
    };

    this.loops.set(key, loop());
  }

  /**
   * Resubscribe to all active subscriptions after reconnect
   */
  private async resubscribeAll(): Promise<void> {
    for (const [key, sub] of this.subscriptions) {
      try {
        switch (sub.type) {
          case 'ticker':
            this.startTickerLoop(sub.symbol, sub.callback as (ticker: WSTicker) => void);
            break;
          case 'trades':
            this.startTradesLoop(sub.symbol, sub.callback as (trade: WSTrade) => void);
            break;
          case 'orderbook':
            this.startOrderBookLoop(sub.symbol, sub.callback as (orderbook: WSOrderBook) => void);
            break;
        }
        console.log(`[CCXT-WS] Resubscribed to ${key}`);
      } catch (error) {
        console.error(`[CCXT-WS] Failed to resubscribe to ${key}:`, error);
      }
    }
  }

  // ==================== EVENT EMITTER ====================

  /**
   * Add event listener (typed)
   */
  onEvent<K extends keyof WSClientEvents>(event: K, listener: WSClientEvents[K]): this {
    return this.on(event, listener);
  }

  /**
   * Remove event listener (typed)
   */
  offEvent<K extends keyof WSClientEvents>(event: K, listener: WSClientEvents[K]): this {
    return this.off(event, listener);
  }
}

// ==================== MULTI-EXCHANGE MANAGER ====================

/**
 * Manages multiple CCXT WebSocket connections
 */
export class CCXTWebSocketManager {
  private clients: Map<AllExchangeId, CCXTWebSocketClient> = new Map();
  private state: WSConnectionState = 'disconnected';

  /**
   * Get or create client for an exchange
   */
  getClient(exchangeId: AllExchangeId): CCXTWebSocketClient {
    if (!this.clients.has(exchangeId)) {
      const client = new CCXTWebSocketClient(exchangeId);
      client.on('state:change', (state) => this.updateState());
      this.clients.set(exchangeId, client);
    }
    return this.clients.get(exchangeId)!;
  }

  /**
   * Connect to multiple exchanges
   */
  async connectAll(exchanges: AllExchangeId[]): Promise<void> {
    const promises = exchanges.map(exchangeId => {
      const client = this.getClient(exchangeId);
      return client.connect();
    });

    await Promise.allSettled(promises);
  }

  /**
   * Disconnect all clients
   */
  async disconnectAll(): Promise<void> {
    const promises = Array.from(this.clients.values()).map(client => client.disconnect());
    await Promise.all(promises);
    this.clients.clear();
  }

  /**
   * Subscribe to ticker across multiple exchanges
   */
  async subscribeTickerMulti(
    exchanges: AllExchangeId[],
    symbol: string,
    callback: (ticker: WSTicker) => void
  ): Promise<void> {
    for (const exchangeId of exchanges) {
      const client = this.getClient(exchangeId);
      await client.connect();
      await client.subscribeTicker(symbol, callback);
    }
  }

  /**
   * Get overall connection state
   */
  getState(): WSConnectionState {
    return this.state;
  }

  /**
   * Update overall state based on individual clients
   */
  private updateState(): void {
    const states = Array.from(this.clients.values()).map(c => c.getState());
    
    if (states.every(s => s === 'connected')) {
      this.state = 'connected';
    } else if (states.some(s => s === 'connected')) {
      this.state = 'connecting';
    } else if (states.some(s => s === 'error')) {
      this.state = 'error';
    } else {
      this.state = 'disconnected';
    }
  }

  /**
   * Get all connected exchanges
   */
  getConnectedExchanges(): AllExchangeId[] {
    return Array.from(this.clients.entries())
      .filter(([_, client]) => client.getState() === 'connected')
      .map(([id]) => id);
  }
}

// ==================== SINGLETON INSTANCE ====================

let globalManager: CCXTWebSocketManager | null = null;

/**
 * Get global WebSocket manager instance
 */
export function getCCXTWebSocketManager(): CCXTWebSocketManager {
  if (!globalManager) {
    globalManager = new CCXTWebSocketManager();
  }
  return globalManager;
}

// ==================== EXPORTS ====================

export default CCXTWebSocketClient;
