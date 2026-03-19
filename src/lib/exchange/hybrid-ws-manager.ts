/**
 * Hybrid WebSocket Manager
 * 
 * Combines CCXT Pro WebSocket with custom exchange implementations.
 * For TIER 1 exchanges, this provides:
 * - Custom WebSocket for exchange-specific features (Earn, Copy Trading)
 * - CCXT Pro as fallback/supplement for standard data feeds
 * 
 * Architecture:
 * ```
 * TIER 1 Exchange
 * ├── Custom Client (Earn, Copy Trading, Exchange-specific APIs)
 * ├── Custom WebSocket (Exchange-specific real-time features)
 * └── CCXT Pro WebSocket (Standard data feeds: orderbook, trades, ticker)
 * ```
 * 
 * Usage:
 * ```typescript
 * const manager = new HybridWebSocketManager('binance', credentials);
 * 
 * // Subscribe via CCXT Pro (standard)
 * await manager.subscribeOrderbook('BTCUSDT', callback);
 * 
 * // Subscribe via custom implementation (exchange-specific)
 * await manager.subscribeUserStream(callback);
 * ```
 */

import { EventEmitter } from 'events';
import {
  ApiCredentials,
  MarketType,
  AllExchangeId,
  OpenOrder,
  Position,
  Balance,
  Orderbook,
} from './types';
import { CCXTProClient, WSEvents, WSConnectionState, OrderbookUpdate, TickerUpdate, BalanceUpdate, OrdersUpdate, TradesUpdate } from './ccxt-pro-client';

// ==================== TYPES ====================

/**
 * Custom WebSocket event types (exchange-specific)
 */
export interface CustomWSEvents {
  'user:order': (order: OpenOrder) => void;
  'user:position': (position: Position) => void;
  'user:balance': (balance: Balance) => void;
  'user:copy_trade': (data: CopyTradeEvent) => void;
  'user:earn': (data: EarnEvent) => void;
  'exchange:alert': (alert: ExchangeAlert) => void;
}

/**
 * Copy trading event
 */
export interface CopyTradeEvent {
  type: 'open' | 'close' | 'modify';
  leaderId: string;
  symbol: string;
  side: 'long' | 'short';
  quantity: number;
  entryPrice?: number;
  exitPrice?: number;
  pnl?: number;
  timestamp: Date;
}

/**
 * Earn event
 */
export interface EarnEvent {
  type: 'subscribe' | 'redeem' | 'interest';
  productId: string;
  asset: string;
  amount: number;
  timestamp: Date;
}

/**
 * Exchange alert
 */
export interface ExchangeAlert {
  type: 'margin_call' | 'liquidation_warning' | 'funding_rate' | 'maintenance';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  data?: Record<string, unknown>;
  timestamp: Date;
}

/**
 * Hybrid WebSocket state
 */
export interface HybridWSState {
  ccxtPro: WSConnectionState;
  custom: WSConnectionState;
  overall: WSConnectionState;
}

/**
 * Exchange-specific WebSocket configuration
 */
export interface ExchangeWSConfig {
  /** Public WebSocket URL */
  publicUrl: string;
  /** Private WebSocket URL (user data) */
  privateUrl?: string;
  /** Requires authentication for user data */
  requiresAuth: boolean;
  /** Ping interval in ms */
  pingInterval: number;
  /** Pong timeout in ms */
  pongTimeout: number;
  /** Max message size in bytes */
  maxMessageSize?: number;
  /** Compression enabled */
  compression?: boolean;
}

// ==================== EXCHANGE CONFIGURATIONS ====================

const EXCHANGE_WS_CONFIGS: Record<AllExchangeId, ExchangeWSConfig> = {
  binance: {
    publicUrl: 'wss://fstream.binance.com/ws',
    privateUrl: 'wss://fstream.binance.com/ws',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  bybit: {
    publicUrl: 'wss://stream.bybit.com/v5/public/linear',
    privateUrl: 'wss://stream.bybit.com/v5/private',
    requiresAuth: true,
    pingInterval: 20000,
    pongTimeout: 10000,
  },
  okx: {
    publicUrl: 'wss://ws.okx.com:8443/ws/v5/public',
    privateUrl: 'wss://ws.okx.com:8443/ws/v5/private',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  bitget: {
    publicUrl: 'wss://ws.bitget.com/v2/ws/public',
    privateUrl: 'wss://ws.bitget.com/v2/ws/private',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  bingx: {
    publicUrl: 'wss://open-api.bingx.com/ws',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  kucoin: {
    publicUrl: '', // Dynamic endpoint
    requiresAuth: true,
    pingInterval: 18000,
    pongTimeout: 10000,
  },
  gate: {
    publicUrl: 'wss://api.gateio.ws/ws/v4/',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  mexc: {
    publicUrl: 'wss://wbs.mexc.com/ws',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  hyperliquid: {
    publicUrl: 'wss://api.hyperliquid.xyz/ws',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  blofin: {
    publicUrl: 'wss://openapi.blofin.com/ws/public',
    privateUrl: 'wss://openapi.blofin.com/ws/private',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  huobi: {
    publicUrl: 'wss://api.hbdm.com/ws',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  bitmex: {
    publicUrl: 'wss://ws.bitmex.com/realtime',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  coinbase: {
    publicUrl: 'wss://ws-feed.exchange.coinbase.com',
    requiresAuth: true,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
  aster: {
    publicUrl: '',
    requiresAuth: false,
    pingInterval: 30000,
    pongTimeout: 10000,
  },
};

// ==================== HYBRID WEBSOCKET MANAGER ====================

/**
 * Hybrid WebSocket Manager
 * 
 * Manages both CCXT Pro and custom WebSocket connections for an exchange.
 * Routes subscriptions to the appropriate backend based on the data type.
 */
export class HybridWebSocketManager extends EventEmitter {
  private exchangeId: AllExchangeId;
  private credentials: ApiCredentials;
  private marketType: MarketType;
  private config: ExchangeWSConfig;
  
  // CCXT Pro client for standard data
  private ccxtProClient: CCXTProClient | null = null;
  
  // Custom WebSocket connections
  private publicWS: WebSocket | null = null;
  private privateWS: WebSocket | null = null;
  
  // State
  private ccxtProState: WSConnectionState = 'disconnected';
  private customState: WSConnectionState = 'disconnected';
  
  // Subscriptions
  private ccxtProSubscriptions: Map<string, { type: string; callback: (data: unknown) => void }> = new Map();
  private customSubscriptions: Map<string, { type: string; callback: (data: unknown) => void }> = new Map();
  
  // User data stream (listen key)
  private listenKey: string | null = null;
  private listenKeyRefreshInterval: NodeJS.Timeout | null = null;

  constructor(
    exchangeId: AllExchangeId,
    credentials: ApiCredentials,
    marketType: MarketType = 'futures'
  ) {
    super();
    
    this.exchangeId = exchangeId;
    this.credentials = credentials;
    this.marketType = marketType;
    this.config = EXCHANGE_WS_CONFIGS[exchangeId] || EXCHANGE_WS_CONFIGS.binance;
  }

  // ==================== CONNECTION ====================

  /**
   * Connect all WebSocket connections
   */
  async connect(): Promise<void> {
    // Connect CCXT Pro for standard data
    await this.connectCCXTPro();
    
    // Connect custom WebSocket for exchange-specific features
    await this.connectCustom();
    
    this.updateOverallState();
  }

  /**
   * Disconnect all WebSocket connections
   */
  async disconnect(): Promise<void> {
    await this.disconnectCCXTPro();
    await this.disconnectCustom();
    this.stopListenKeyRefresh();
  }

  /**
   * Get current connection state
   */
  getState(): HybridWSState {
    return {
      ccxtPro: this.ccxtProState,
      custom: this.customState,
      overall: this.calculateOverallState(),
    };
  }

  // ==================== CCXT PRO CONNECTION ====================

  /**
   * Connect CCXT Pro WebSocket
   */
  private async connectCCXTPro(): Promise<void> {
    if (this.ccxtProClient) {
      return;
    }

    this.ccxtProState = 'connecting';

    try {
      this.ccxtProClient = new CCXTProClient(
        this.exchangeId,
        this.credentials,
        this.marketType,
        false, // testnet
        undefined, // tradingMode
        {
          autoReconnect: true,
          maxReconnectAttempts: 10,
        }
      );

      this.ccxtProClient.on('connection:state', (state) => {
        this.ccxtProState = state;
        this.updateOverallState();
      });

      await this.ccxtProClient.connectWebSocket();
      this.ccxtProState = 'connected';
      
      // Resubscribe to existing subscriptions
      await this.resubscribeCCXTPro();
      
    } catch (error) {
      this.ccxtProState = 'error';
      console.error(`[HybridWS] CCXT Pro connection failed:`, error);
      throw error;
    }
  }

  /**
   * Disconnect CCXT Pro WebSocket
   */
  private async disconnectCCXTPro(): Promise<void> {
    if (this.ccxtProClient) {
      await this.ccxtProClient.disconnectWebSocket();
      this.ccxtProClient = null;
    }
    this.ccxtProState = 'disconnected';
  }

  // ==================== CUSTOM WEBSOCKET CONNECTION ====================

  /**
   * Connect custom WebSocket for exchange-specific features
   */
  private async connectCustom(): Promise<void> {
    this.customState = 'connecting';

    try {
      // Connect to public stream
      await this.connectPublicWS();
      
      // Connect to private stream (user data)
      if (this.config.privateUrl) {
        await this.connectPrivateWS();
      } else {
        // Use listen key approach (Binance style)
        await this.connectUserStream();
      }
      
      this.customState = 'connected';
      
      // Resubscribe to existing subscriptions
      await this.resubscribeCustom();
      
    } catch (error) {
      this.customState = 'error';
      console.error(`[HybridWS] Custom connection failed:`, error);
      throw error;
    }
  }

  /**
   * Connect to public WebSocket stream
   */
  private async connectPublicWS(): Promise<void> {
    // Placeholder for actual WebSocket connection
    // In production: this.publicWS = new WebSocket(this.config.publicUrl);
    console.log(`[HybridWS] Connecting to public stream: ${this.config.publicUrl}`);
  }

  /**
   * Connect to private WebSocket stream
   */
  private async connectPrivateWS(): Promise<void> {
    // Placeholder for actual WebSocket connection
    // In production: this.privateWS = new WebSocket(this.config.privateUrl);
    console.log(`[HybridWS] Connecting to private stream: ${this.config.privateUrl}`);
    
    // Authenticate
    await this.authenticateCustomWS();
  }

  /**
   * Connect to user data stream (listen key approach)
   */
  private async connectUserStream(): Promise<void> {
    // Get listen key from exchange
    this.listenKey = await this.getListenKey();
    
    if (this.listenKey) {
      // Connect to user data stream
      // In production: this.privateWS = new WebSocket(`${this.config.publicUrl}/${this.listenKey}`);
      console.log(`[HybridWS] Connected to user stream with listen key`);
      
      // Start listen key refresh
      this.startListenKeyRefresh();
    }
  }

  /**
   * Disconnect custom WebSocket
   */
  private async disconnectCustom(): Promise<void> {
    if (this.publicWS) {
      this.publicWS.close();
      this.publicWS = null;
    }
    
    if (this.privateWS) {
      this.privateWS.close();
      this.privateWS = null;
    }
    
    this.stopListenKeyRefresh();
    this.customState = 'disconnected';
  }

  /**
   * Authenticate custom WebSocket
   */
  private async authenticateCustomWS(): Promise<void> {
    // Exchange-specific authentication
    // This should be implemented for each exchange
    
    switch (this.exchangeId) {
      case 'binance':
        // Binance uses listen key, no auth needed in WS
        break;
      case 'bybit':
        // Bybit requires auth message
        // await this.sendBybitAuth();
        break;
      case 'okx':
        // OKX requires auth message
        // await this.sendOKXAuth();
        break;
      // ... other exchanges
    }
  }

  // ==================== LISTEN KEY MANAGEMENT ====================

  /**
   * Get listen key from exchange
   */
  private async getListenKey(): Promise<string | null> {
    // Exchange-specific listen key retrieval
    // This should call the exchange's REST API to get a listen key
    
    return null;
  }

  /**
   * Keep listen key alive
   */
  private async keepAliveListenKey(): Promise<void> {
    if (!this.listenKey) return;
    
    // Exchange-specific listen key keep-alive
    // This should call the exchange's REST API to extend the listen key
  }

  /**
   * Start listen key refresh interval
   */
  private startListenKeyRefresh(): void {
    this.stopListenKeyRefresh();
    
    // Refresh every 30 minutes (Binance default is 60 minutes)
    this.listenKeyRefreshInterval = setInterval(() => {
      this.keepAliveListenKey().catch(error => {
        console.error(`[HybridWS] Failed to refresh listen key:`, error);
      });
    }, 30 * 60 * 1000);
  }

  /**
   * Stop listen key refresh interval
   */
  private stopListenKeyRefresh(): void {
    if (this.listenKeyRefreshInterval) {
      clearInterval(this.listenKeyRefreshInterval);
      this.listenKeyRefreshInterval = null;
    }
  }

  // ==================== SUBSCRIPTIONS ====================

  /**
   * Subscribe to order book updates (via CCXT Pro)
   */
  async subscribeOrderbook(symbol: string, callback: (data: OrderbookUpdate) => void): Promise<void> {
    if (!this.ccxtProClient) {
      await this.connectCCXTPro();
    }

    await this.ccxtProClient!.subscribeOrderbook(symbol, callback);
    this.ccxtProSubscriptions.set(`orderbook:${symbol}`, {
      type: 'orderbook',
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to trade updates (via CCXT Pro)
   */
  async subscribeTrades(symbol: string, callback: (data: TradesUpdate) => void): Promise<void> {
    if (!this.ccxtProClient) {
      await this.connectCCXTPro();
    }

    await this.ccxtProClient!.subscribeTrades(symbol, callback);
    this.ccxtProSubscriptions.set(`trades:${symbol}`, {
      type: 'trades',
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to ticker updates (via CCXT Pro)
   */
  async subscribeTicker(symbol: string, callback: (data: TickerUpdate) => void): Promise<void> {
    if (!this.ccxtProClient) {
      await this.connectCCXTPro();
    }

    await this.ccxtProClient!.subscribeTicker(symbol, callback);
    this.ccxtProSubscriptions.set(`ticker:${symbol}`, {
      type: 'ticker',
      callback: callback as (data: unknown) => void,
    });
  }

  /**
   * Subscribe to user order updates (via custom WebSocket)
   */
  async subscribeUserOrders(callback: (order: OpenOrder) => void): Promise<void> {
    if (this.customState !== 'connected') {
      await this.connectCustom();
    }

    this.customSubscriptions.set('user:order', {
      type: 'user:order',
      callback: callback as (data: unknown) => void,
    });
    
    // Exchange-specific subscription message
    // await this.sendUserSubscription('orders');
  }

  /**
   * Subscribe to user position updates (via custom WebSocket)
   */
  async subscribeUserPositions(callback: (position: Position) => void): Promise<void> {
    if (this.customState !== 'connected') {
      await this.connectCustom();
    }

    this.customSubscriptions.set('user:position', {
      type: 'user:position',
      callback: callback as (data: unknown) => void,
    });
    
    // Exchange-specific subscription message
    // await this.sendUserSubscription('positions');
  }

  /**
   * Subscribe to user balance updates (via custom WebSocket)
   */
  async subscribeUserBalance(callback: (balance: Balance) => void): Promise<void> {
    if (this.customState !== 'connected') {
      await this.connectCustom();
    }

    this.customSubscriptions.set('user:balance', {
      type: 'user:balance',
      callback: callback as (data: unknown) => void,
    });
    
    // Exchange-specific subscription message
    // await this.sendUserSubscription('balance');
  }

  /**
   * Subscribe to copy trading events (via custom WebSocket)
   */
  async subscribeCopyTrading(callback: (event: CopyTradeEvent) => void): Promise<void> {
    if (this.customState !== 'connected') {
      await this.connectCustom();
    }

    this.customSubscriptions.set('user:copy_trade', {
      type: 'user:copy_trade',
      callback: callback as (data: unknown) => void,
    });
    
    // Exchange-specific subscription for copy trading
    // await this.sendCopyTradingSubscription();
  }

  // ==================== RESUBSCRIPTION ====================

  /**
   * Resubscribe to all CCXT Pro subscriptions
   */
  private async resubscribeCCXTPro(): Promise<void> {
    for (const [key, sub] of this.ccxtProSubscriptions) {
      try {
        const [type, symbol] = key.split(':');
        
        switch (type) {
          case 'orderbook':
            await this.ccxtProClient?.subscribeOrderbook(symbol, sub.callback as (data: OrderbookUpdate) => void);
            break;
          case 'trades':
            await this.ccxtProClient?.subscribeTrades(symbol, sub.callback as (data: TradesUpdate) => void);
            break;
          case 'ticker':
            await this.ccxtProClient?.subscribeTicker(symbol, sub.callback as (data: TickerUpdate) => void);
            break;
        }
      } catch (error) {
        console.error(`[HybridWS] Failed to resubscribe to ${key}:`, error);
      }
    }
  }

  /**
   * Resubscribe to all custom subscriptions
   */
  private async resubscribeCustom(): Promise<void> {
    // Re-subscribe to user data streams
    for (const [key, sub] of this.customSubscriptions) {
      try {
        // Exchange-specific resubscription
        console.log(`[HybridWS] Resubscribed to ${key}`);
      } catch (error) {
        console.error(`[HybridWS] Failed to resubscribe to ${key}:`, error);
      }
    }
  }

  // ==================== STATE MANAGEMENT ====================

  /**
   * Update overall state and emit event
   */
  private updateOverallState(): void {
    const overall = this.calculateOverallState();
    this.emit('state:change', this.getState());
  }

  /**
   * Calculate overall connection state
   */
  private calculateOverallState(): WSConnectionState {
    // If either is connected, we consider it partially connected
    if (this.ccxtProState === 'connected' || this.customState === 'connected') {
      if (this.ccxtProState === 'connected' && this.customState === 'connected') {
        return 'connected';
      }
      return 'connecting'; // Partially connected
    }
    
    if (this.ccxtProState === 'error' || this.customState === 'error') {
      return 'error';
    }
    
    if (this.ccxtProState === 'reconnecting' || this.customState === 'reconnecting') {
      return 'reconnecting';
    }
    
    return 'disconnected';
  }

  // ==================== EVENT EMITTER ====================

  /**
   * Add event listener for custom events
   */
  onCustom<K extends keyof CustomWSEvents>(event: K, listener: CustomWSEvents[K]): this {
    this.on(event, listener);
    return this;
  }

  /**
   * Remove event listener for custom events
   */
  offCustom<K extends keyof CustomWSEvents>(event: K, listener: CustomWSEvents[K]): this {
    this.off(event, listener);
    return this;
  }
}

// ==================== FACTORY ====================

/**
 * Create Hybrid WebSocket Manager
 */
export function createHybridWebSocketManager(
  exchangeId: AllExchangeId,
  credentials: ApiCredentials,
  marketType: MarketType = 'futures'
): HybridWebSocketManager {
  return new HybridWebSocketManager(exchangeId, credentials, marketType);
}

// ==================== EXPORTS ====================

export default HybridWebSocketManager;
