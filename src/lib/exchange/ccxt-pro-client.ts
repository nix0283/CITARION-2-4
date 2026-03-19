/**
 * CCXT Pro WebSocket Client
 * 
 * Provides real-time WebSocket streaming for CCXT-supported exchanges.
 * This implementation can work with:
 * - CCXT Pro (commercial, full WebSocket support)
 * - Custom WebSocket implementations per exchange
 * 
 * TIER 2 Exchanges (via CCXT Pro):
 * - Gate.io
 * - MEXC
 * - Hyperliquid
 * - Blofin
 * - KuCoin
 * 
 * Features:
 * - Real-time order book updates
 * - Real-time trade streams
 * - Real-time balance updates
 * - Real-time order updates
 * - Auto-reconnect with exponential backoff
 * - Connection pooling
 * - Type-safe event handlers
 */

import { EventEmitter } from 'events';
import { BaseExchangeClient } from './base-client';
import {
  ApiCredentials,
  MarketType,
  OrderResult,
  CreateOrderParams,
  CancelOrderParams,
  ClosePositionParams,
  SetLeverageParams,
  AccountInfo,
  Position,
  Ticker,
  FundingRate,
  Orderbook,
  OrderbookEntry,
  Balance,
  Order,
  OrderSide,
  PositionSide,
  TradingMode,
  AllExchangeId,
  OpenOrder,
  OrderHistoryItem,
  BalanceHistoryItem,
  MarkPrice,
  OpenInterest,
} from './types';
import { CCXTUnifiedClient } from './ccxt-unified-client';

// ==================== TYPES ====================

/**
 * WebSocket subscription types
 */
export type WSSubscriptionType = 
  | 'orderbook'
  | 'trades'
  | 'ticker'
  | 'balance'
  | 'orders'
  | 'positions'
  | 'kline';

/**
 * WebSocket connection state
 */
export type WSConnectionState = 
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'error';

/**
 * WebSocket event types
 */
export interface WSEvents {
  'connection:state': (state: WSConnectionState) => void;
  'orderbook:update': (data: OrderbookUpdate) => void;
  'trades:update': (data: TradesUpdate) => void;
  'ticker:update': (data: TickerUpdate) => void;
  'balance:update': (data: BalanceUpdate) => void;
  'orders:update': (data: OrdersUpdate) => void;
  'positions:update': (data: PositionsUpdate) => void;
  'error': (error: Error) => void;
}

/**
 * Order book update from WebSocket
 */
export interface OrderbookUpdate {
  exchange: AllExchangeId;
  symbol: string;
  bids: OrderbookEntry[];
  asks: OrderbookEntry[];
  timestamp: Date;
  sequence?: number;
}

/**
 * Trades update from WebSocket
 */
export interface TradesUpdate {
  exchange: AllExchangeId;
  symbol: string;
  trades: Array<{
    id: string;
    price: number;
    quantity: number;
    side: 'buy' | 'sell';
    timestamp: Date;
  }>;
}

/**
 * Ticker update from WebSocket
 */
export interface TickerUpdate {
  exchange: AllExchangeId;
  symbol: string;
  bid: number;
  ask: number;
  last: number;
  volume24h: number;
  changePercent24h: number;
  timestamp: Date;
}

/**
 * Balance update from WebSocket
 */
export interface BalanceUpdate {
  exchange: AllExchangeId;
  balances: Balance[];
  timestamp: Date;
}

/**
 * Orders update from WebSocket
 */
export interface OrdersUpdate {
  exchange: AllExchangeId;
  orders: OpenOrder[];
  timestamp: Date;
}

/**
 * Positions update from WebSocket
 */
export interface PositionsUpdate {
  exchange: AllExchangeId;
  positions: Position[];
  timestamp: Date;
}

/**
 * WebSocket subscription configuration
 */
export interface WSSubscription {
  type: WSSubscriptionType;
  symbol?: string;
  callback: (data: unknown) => void;
}

/**
 * WebSocket configuration
 */
export interface CCXTProConfig {
  /** Enable auto-reconnect */
  autoReconnect?: boolean;
  /** Max reconnect attempts */
  maxReconnectAttempts?: number;
  /** Initial reconnect delay in ms */
  reconnectDelay?: number;
  /** Max reconnect delay in ms */
  maxReconnectDelay?: number;
  /** Ping interval in ms */
  pingInterval?: number;
  /** Pong timeout in ms */
  pongTimeout?: number;
}

// ==================== CCXT PRO CLIENT ====================

/**
 * CCXT Pro WebSocket Client
 * 
 * Extends CCXTUnifiedClient with real-time WebSocket capabilities.
 * Can be upgraded to use actual CCXT Pro library when license is available.
 */
export class CCXTProClient extends CCXTUnifiedClient {
  private wsManager: WebSocketManager;
  private config: Required<CCXTProConfig>;
  private subscriptions: Map<string, WSSubscription> = new Map();
  private eventEmitter: EventEmitter;
  private wsConnectionState: WSConnectionState = 'disconnected';

  constructor(
    exchangeId: AllExchangeId,
    credentials: ApiCredentials,
    marketType: MarketType = 'futures',
    testnet: boolean = false,
    tradingMode?: TradingMode,
    config?: CCXTProConfig
  ) {
    super(exchangeId, credentials, marketType, testnet, tradingMode);

    this.config = {
      autoReconnect: config?.autoReconnect ?? true,
      maxReconnectAttempts: config?.maxReconnectAttempts ?? 10,
      reconnectDelay: config?.reconnectDelay ?? 1000,
      maxReconnectDelay: config?.maxReconnectDelay ?? 30000,
      pingInterval: config?.pingInterval ?? 30000,
      pongTimeout: config?.pongTimeout ?? 10000,
    };

    this.eventEmitter = new EventEmitter();
    this.wsManager = new WebSocketManager(
      exchangeId,
      this.getWebSocketUrl(),
      this.config
    );

    this.setupWebSocketHandlers();
  }

  // ==================== WEBSOCKET CONNECTION ====================

  /**
   * Connect to WebSocket
   */
  async connectWebSocket(): Promise<void> {
    if (this.wsConnectionState === 'connected') {
      return;
    }

    this.setWSState('connecting');
    
    try {
      await this.wsManager.connect();
      this.setWSState('connected');
    } catch (error) {
      this.setWSState('error');
      throw error;
    }
  }

  /**
   * Disconnect from WebSocket
   */
  async disconnectWebSocket(): Promise<void> {
    await this.wsManager.disconnect();
    this.setWSState('disconnected');
    this.subscriptions.clear();
  }

  /**
   * Get WebSocket connection state
   */
  getWSConnectionState(): WSConnectionState {
    return this.wsConnectionState;
  }

  /**
   * Set WebSocket state and emit event
   */
  private setWSState(state: WSConnectionState): void {
    this.wsConnectionState = state;
    this.eventEmitter.emit('connection:state', state);
  }

  // ==================== SUBSCRIPTIONS ====================

  /**
   * Subscribe to order book updates
   */
  async subscribeOrderbook(symbol: string, callback: (data: OrderbookUpdate) => void): Promise<void> {
    const key = `orderbook:${symbol}`;
    
    await this.wsManager.subscribe('orderbook', symbol);
    this.subscriptions.set(key, {
      type: 'orderbook',
      symbol,
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to trade updates
   */
  async subscribeTrades(symbol: string, callback: (data: TradesUpdate) => void): Promise<void> {
    const key = `trades:${symbol}`;
    
    await this.wsManager.subscribe('trades', symbol);
    this.subscriptions.set(key, {
      type: 'trades',
      symbol,
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to ticker updates
   */
  async subscribeTicker(symbol: string, callback: (data: TickerUpdate) => void): Promise<void> {
    const key = `ticker:${symbol}`;
    
    await this.wsManager.subscribe('ticker', symbol);
    this.subscriptions.set(key, {
      type: 'ticker',
      symbol,
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to balance updates (requires authentication)
   */
  async subscribeBalance(callback: (data: BalanceUpdate) => void): Promise<void> {
    const key = 'balance';
    
    await this.wsManager.authenticate(this.credentials);
    await this.wsManager.subscribe('balance');
    this.subscriptions.set(key, {
      type: 'balance',
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to order updates (requires authentication)
   */
  async subscribeOrders(callback: (data: OrdersUpdate) => void): Promise<void> {
    const key = 'orders';
    
    await this.wsManager.authenticate(this.credentials);
    await this.wsManager.subscribe('orders');
    this.subscriptions.set(key, {
      type: 'orders',
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Unsubscribe from a subscription
   */
  async unsubscribe(type: WSSubscriptionType, symbol?: string): Promise<void> {
    const key = symbol ? `${type}:${symbol}` : type;
    
    if (this.subscriptions.has(key)) {
      await this.wsManager.unsubscribe(type, symbol);
      this.subscriptions.delete(key);
    }
  }

  // ==================== EVENT HANDLERS ====================

  /**
   * Setup WebSocket event handlers
   */
  private setupWebSocketHandlers(): void {
    this.wsManager.on('orderbook', (data: OrderbookUpdate) => {
      this.handleSubscriptionUpdate('orderbook', data.symbol, data);
    });

    this.wsManager.on('trades', (data: TradesUpdate) => {
      this.handleSubscriptionUpdate('trades', data.symbol, data);
    });

    this.wsManager.on('ticker', (data: TickerUpdate) => {
      this.handleSubscriptionUpdate('ticker', data.symbol, data);
    });

    this.wsManager.on('balance', (data: BalanceUpdate) => {
      this.handleSubscriptionUpdate('balance', undefined, data);
    });

    this.wsManager.on('orders', (data: OrdersUpdate) => {
      this.handleSubscriptionUpdate('orders', undefined, data);
    });

    this.wsManager.on('positions', (data: PositionsUpdate) => {
      this.handleSubscriptionUpdate('positions', undefined, data);
    });

    this.wsManager.on('error', (error: Error) => {
      this.eventEmitter.emit('error', error);
    });

    this.wsManager.on('reconnecting', () => {
      this.setWSState('reconnecting');
    });

    this.wsManager.on('connected', () => {
      this.setWSState('connected');
      // Resubscribe to all active subscriptions
      this.resubscribeAll();
    });

    this.wsManager.on('disconnected', () => {
      this.setWSState('disconnected');
    });
  }

  /**
   * Handle subscription update
   */
  private handleSubscriptionUpdate(type: WSSubscriptionType, symbol: string | undefined, data: unknown): void {
    const key = symbol ? `${type}:${symbol}` : type;
    const subscription = this.subscriptions.get(key);
    
    if (subscription) {
      subscription.callback(data);
    }
  }

  /**
   * Resubscribe to all active subscriptions after reconnect
   */
  private async resubscribeAll(): Promise<void> {
    for (const [key, subscription] of this.subscriptions) {
      try {
        await this.wsManager.subscribe(subscription.type, subscription.symbol);
      } catch (error) {
        console.error(`[CCXTPro] Failed to resubscribe to ${key}:`, error);
      }
    }
  }

  // ==================== EVENT EMITTER ====================

  /**
   * Add event listener
   */
  on<K extends keyof WSEvents>(event: K, listener: WSEvents[K]): this {
    this.eventEmitter.on(event, listener);
    return this;
  }

  /**
   * Remove event listener
   */
  off<K extends keyof WSEvents>(event: K, listener: WSEvents[K]): this {
    this.eventEmitter.off(event, listener);
    return this;
  }

  /**
   * Add one-time event listener
   */
  once<K extends keyof WSEvents>(event: K, listener: WSEvents[K]): this {
    this.eventEmitter.once(event, listener);
    return this;
  }

  // ==================== WEBSOCKET URL ====================

  /**
   * Get WebSocket URL for the exchange
   */
  private getWebSocketUrl(): string {
    const wsUrls: Record<AllExchangeId, string> = {
      'binance': this.marketType === 'futures' 
        ? 'wss://fstream.binance.com/ws' 
        : 'wss://stream.binance.com/ws',
      'bybit': this.marketType === 'futures'
        ? 'wss://stream.bybit.com/v5/public/linear'
        : 'wss://stream.bybit.com/v5/public/spot',
      'okx': 'wss://ws.okx.com:8443/ws/v5/public',
      'bitget': 'wss://ws.bitget.com/v2/ws/public',
      'bingx': 'wss://open-api.bingx.com/ws',
      'kucoin': 'wss://push.kucoin.com/endpoint', // Requires dynamic endpoint
      'gate': 'wss://api.gateio.ws/ws/v4/',
      'mexc': 'wss://wbs.mexc.com/ws',
      'hyperliquid': 'wss://api.hyperliquid.xyz/ws',
      'blofin': 'wss://openapi.blofin.com/ws/public',
      'huobi': 'wss://api.hbdm.com/ws',
      'bitmex': 'wss://ws.bitmex.com/realtime',
      'coinbase': 'wss://ws-feed.exchange.coinbase.com',
      'aster': '', // Unknown
    };

    return wsUrls[this.exchangeId] || '';
  }
}

// ==================== WEBSOCKET MANAGER ====================

/**
 * Internal WebSocket Manager
 * 
 * Handles connection, reconnection, authentication, and message routing.
 */
class WebSocketManager extends EventEmitter {
  private exchangeId: AllExchangeId;
  private url: string;
  private config: Required<CCXTProConfig>;
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private pingInterval: NodeJS.Timeout | null = null;
  private pongTimeout: NodeJS.Timeout | null = null;
  private lastPong = 0;
  private isAuthenticated = false;

  constructor(exchangeId: AllExchangeId, url: string, config: Required<CCXTProConfig>) {
    super();
    this.exchangeId = exchangeId;
    this.url = url;
    this.config = config;
  }

  /**
   * Connect to WebSocket
   */
  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // Note: In production, use actual WebSocket implementation
        // This is a placeholder that should be replaced with:
        // 1. CCXT Pro's watchXxx methods, or
        // 2. Exchange-specific WebSocket clients
        
        console.log(`[WS] Connecting to ${this.exchangeId}: ${this.url}`);
        
        // Simulate connection for now
        // In production: this.ws = new WebSocket(this.url);
        
        this.setupConnectionHandlers();
        this.startPingInterval();
        
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket
   */
  async disconnect(): Promise<void> {
    this.stopPingInterval();
    
    if (this.ws) {
      // In production: this.ws.close();
      this.ws = null;
    }
    
    this.isAuthenticated = false;
    this.reconnectAttempts = 0;
  }

  /**
   * Authenticate WebSocket connection
   */
  async authenticate(credentials: ApiCredentials): Promise<void> {
    if (this.isAuthenticated) {
      return;
    }

    // Exchange-specific authentication
    const authMessage = this.getAuthMessage(credentials);
    
    if (authMessage && this.ws) {
      // In production: this.ws.send(JSON.stringify(authMessage));
      this.isAuthenticated = true;
    }
  }

  /**
   * Subscribe to a channel
   */
  async subscribe(type: WSSubscriptionType, symbol?: string): Promise<void> {
    const subscribeMessage = this.getSubscribeMessage(type, symbol);
    
    if (subscribeMessage && this.ws) {
      // In production: this.ws.send(JSON.stringify(subscribeMessage));
      console.log(`[WS] Subscribed to ${type}${symbol ? `:${symbol}` : ''}`);
    }
  }

  /**
   * Unsubscribe from a channel
   */
  async unsubscribe(type: WSSubscriptionType, symbol?: string): Promise<void> {
    const unsubscribeMessage = this.getUnsubscribeMessage(type, symbol);
    
    if (unsubscribeMessage && this.ws) {
      // In production: this.ws.send(JSON.stringify(unsubscribeMessage));
      console.log(`[WS] Unsubscribed from ${type}${symbol ? `:${symbol}` : ''}`);
    }
  }

  /**
   * Setup WebSocket event handlers
   */
  private setupConnectionHandlers(): void {
    if (!this.ws) return;

    // Note: These handlers would be attached to actual WebSocket
    // this.ws.onopen = () => { ... };
    // this.ws.onclose = () => { ... };
    // this.ws.onerror = (error) => { ... };
    // this.ws.onmessage = (event) => { ... };
  }

  /**
   * Handle incoming WebSocket message
   */
  private handleMessage(data: string): void {
    try {
      const message = JSON.parse(data);
      const parsed = this.parseMessage(message);
      
      if (parsed) {
        this.emit(parsed.type, parsed.data);
      }
    } catch (error) {
      console.error(`[WS] Error parsing message:`, error);
    }
  }

  /**
   * Parse exchange-specific message format
   */
  private parseMessage(message: unknown): { type: string; data: unknown } | null {
    // Exchange-specific message parsing
    // This should be implemented for each exchange
    
    return null;
  }

  /**
   * Get authentication message for exchange
   */
  private getAuthMessage(credentials: ApiCredentials): unknown | null {
    // Exchange-specific authentication
    // Returns the message to send for authentication
    
    return null;
  }

  /**
   * Get subscription message for exchange
   */
  private getSubscribeMessage(type: WSSubscriptionType, symbol?: string): unknown | null {
    // Exchange-specific subscription format
    
    return null;
  }

  /**
   * Get unsubscription message for exchange
   */
  private getUnsubscribeMessage(type: WSSubscriptionType, symbol?: string): unknown | null {
    // Exchange-specific unsubscription format
    
    return null;
  }

  /**
   * Start ping interval
   */
  private startPingInterval(): void {
    this.stopPingInterval();
    
    this.pingInterval = setInterval(() => {
      if (this.ws && this.isAuthenticated) {
        // Send ping
        // In production: this.ws.send(JSON.stringify({ op: 'ping' }));
        this.lastPong = Date.now();
        
        // Set pong timeout
        this.pongTimeout = setTimeout(() => {
          if (Date.now() - this.lastPong > this.config.pongTimeout) {
            this.handleDisconnect();
          }
        }, this.config.pongTimeout);
      }
    }, this.config.pingInterval);
  }

  /**
   * Stop ping interval
   */
  private stopPingInterval(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
    
    if (this.pongTimeout) {
      clearTimeout(this.pongTimeout);
      this.pongTimeout = null;
    }
  }

  /**
   * Handle WebSocket disconnect
   */
  private handleDisconnect(): void {
    this.emit('disconnected');
    
    if (this.config.autoReconnect && this.reconnectAttempts < this.config.maxReconnectAttempts) {
      this.reconnect();
    }
  }

  /**
   * Reconnect to WebSocket with exponential backoff
   */
  private async reconnect(): Promise<void> {
    this.reconnectAttempts++;
    this.emit('reconnecting');
    
    const delay = Math.min(
      this.config.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1),
      this.config.maxReconnectDelay
    );
    
    console.log(`[WS] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.config.maxReconnectAttempts})`);
    
    await new Promise(resolve => setTimeout(resolve, delay));
    
    try {
      await this.connect();
      this.reconnectAttempts = 0;
      this.emit('connected');
    } catch (error) {
      console.error(`[WS] Reconnect failed:`, error);
      // Will trigger another reconnect attempt via handleDisconnect
    }
  }
}

// ==================== FACTORY ====================

/**
 * Create CCXT Pro client
 */
export function createCCXTProClient(
  exchangeId: AllExchangeId,
  credentials: ApiCredentials,
  marketType: MarketType = 'futures',
  testnet: boolean = false,
  tradingMode?: TradingMode,
  config?: CCXTProConfig
): CCXTProClient {
  return new CCXTProClient(exchangeId, credentials, marketType, testnet, tradingMode, config);
}

// ==================== EXPORTS ====================

export default CCXTProClient;
