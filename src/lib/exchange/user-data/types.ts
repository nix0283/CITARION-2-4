/**
 * User Data WebSocket Types
 * 
 * Unified types for cross-exchange user data streaming.
 * Supports orders, balance, and position updates.
 * 
 * @module user-data/types
 */

// ==================== EXCHANGE IDENTIFIERS ====================

/**
 * Supported exchanges for user data streaming
 */
export type UserDataExchangeId = 
  | 'binance' 
  | 'bybit' 
  | 'okx' 
  | 'bitget' 
  | 'kucoin' 
  | 'gate' 
  | 'hyperliquid'
  | 'bingx'
  | 'blofin';

// ==================== EVENT TYPES ====================

/**
 * Types of user data events
 */
export type UserDataEventType = 
  | 'order' 
  | 'balance' 
  | 'position' 
  | 'trade'
  | 'margin_call'
  | 'connection';

/**
 * Order status across all exchanges
 */
export type UnifiedOrderStatus = 
  | 'NEW' 
  | 'PARTIALLY_FILLED' 
  | 'FILLED' 
  | 'CANCELLED' 
  | 'REJECTED' 
  | 'EXPIRED'
  | 'TRIGGERED';

/**
 * Order types across all exchanges
 */
export type UnifiedOrderType = 
  | 'MARKET' 
  | 'LIMIT' 
  | 'STOP_LIMIT' 
  | 'STOP_MARKET' 
  | 'TAKE_PROFIT_LIMIT'
  | 'TAKE_PROFIT_MARKET'
  | 'TRAILING_STOP';

/**
 * Order side
 */
export type UnifiedOrderSide = 'BUY' | 'SELL';

/**
 * Position side (for hedge mode)
 */
export type UnifiedPositionSide = 'LONG' | 'SHORT' | 'BOTH';

/**
 * Margin type
 */
export type UnifiedMarginType = 'CROSS' | 'ISOLATED';

/**
 * Connection status
 */
export type UserDataConnectionStatus = 
  | 'disconnected' 
  | 'connecting' 
  | 'connected' 
  | 'authenticated' 
  | 'error';

// ==================== CONFIGURATION TYPES ====================

/**
 * Base credentials for exchange authentication
 */
export interface ExchangeCredentials {
  apiKey: string;
  apiSecret: string;
  passphrase?: string;  // Required for OKX, Bitget
  isTestnet?: boolean;
}

/**
 * Configuration for user data connection
 */
export interface UserDataConfig {
  exchange: UserDataExchangeId;
  credentials: ExchangeCredentials;
  marketType?: 'spot' | 'futures' | 'swap';
  autoReconnect?: boolean;
  maxReconnectAttempts?: number;
  reconnectDelay?: number;
}

/**
 * Exchange-specific WebSocket configuration
 */
export interface ExchangeWsUserDataConfig {
  name: string;
  wsUrl: string;
  testnetWsUrl: string;
  listenKeyUrl?: string;
  requiresListenKey: boolean;
  requiresAuth: boolean;
  authMethod: 'listen_key' | 'signature' | 'wallet';
  pingInterval: number;     // Seconds between pings
  pongTimeout: number;      // Seconds to wait for pong
  keepAliveInterval: number; // Minutes (for listen key)
  topics: string[];
}

// ==================== UNIFIED DATA TYPES ====================

/**
 * Unified order representation across all exchanges
 */
export interface UnifiedOrder {
  // Identification
  id: string;                    // Exchange order ID
  clientId?: string;             // Client order ID
  exchange: UserDataExchangeId;
  
  // Order details
  symbol: string;                // Unified: BTCUSDT
  side: UnifiedOrderSide;
  type: UnifiedOrderType;
  status: UnifiedOrderStatus;
  
  // Price and quantity
  price: number;                 // Limit price
  avgPrice: number;              // Average fill price
  quantity: number;              // Original quantity
  filledQuantity: number;        // Filled quantity
  remainingQuantity: number;     // Remaining to fill
  stopPrice?: number;            // Stop/trigger price
  
  // Fees
  commission: number;
  commissionAsset: string;
  
  // Position details
  positionSide?: UnifiedPositionSide;
  leverage?: number;
  marginType?: UnifiedMarginType;
  reduceOnly?: boolean;
  
  // Trailing stop
  trailingPercent?: number;
  activationPrice?: number;
  
  // Timestamps
  createTime: number;
  updateTime: number;
  
  // Raw data for debugging
  rawData?: unknown;
}

/**
 * Unified balance representation
 */
export interface UnifiedBalance {
  asset: string;                 // USDT, BTC, ETH, etc.
  exchange: UserDataExchangeId;
  
  // Balance breakdown
  total: number;                 // Total balance
  available: number;             // Available for trading
  locked: number;                // Locked in orders
  frozen: number;                // Frozen by exchange
  
  // Unrealized PnL (for futures)
  unrealizedPnL?: number;
  marginBalance?: number;
  
  // Timestamp
  timestamp: number;
  
  // Raw data
  rawData?: unknown;
}

/**
 * Unified position representation (for futures)
 */
export interface UnifiedPosition {
  // Identification
  id: string;                    // Position ID
  exchange: UserDataExchangeId;
  symbol: string;
  
  // Position details
  side: UnifiedPositionSide;
  size: number;                  // Position size in contracts
  quantity: number;              // Position quantity in base asset
  
  // Prices
  entryPrice: number;
  markPrice: number;
  liquidationPrice?: number;
  bankruptcyPrice?: number;
  
  // PnL
  unrealizedPnL: number;
  realizedPnL: number;
  
  // Margin
  leverage: number;
  marginType: UnifiedMarginType;
  margin: number;                // Isolated margin amount
  initialMargin: number;
  maintenanceMargin: number;
  
  // Risk
  marginRatio?: number;          // Margin ratio (liquidation risk)
  autoDeleverageRank?: number;
  
  // Timestamps
  openTime: number;
  updateTime: number;
  
  // Raw data
  rawData?: unknown;
}

/**
 * Unified trade/execution
 */
export interface UnifiedTrade {
  id: string;
  orderId: string;
  exchange: UserDataExchangeId;
  symbol: string;
  side: UnifiedOrderSide;
  price: number;
  quantity: number;
  commission: number;
  commissionAsset: string;
  isMaker: boolean;
  timestamp: number;
  rawData?: unknown;
}

/**
 * Margin call warning
 */
export interface MarginCallWarning {
  exchange: UserDataExchangeId;
  level: 'WARNING' | 'CRITICAL' | 'LIQUIDATION';
  marginRatio: number;
  totalEquity: number;
  totalMargin: number;
  positions: UnifiedPosition[];
  timestamp: number;
}

// ==================== EVENT TYPES ====================

/**
 * User data event
 */
export interface UserDataEvent {
  type: UserDataEventType;
  exchange: UserDataExchangeId;
  data: UnifiedOrder | UnifiedBalance[] | UnifiedPosition | UnifiedTrade | MarginCallWarning;
  timestamp: number;
}

/**
 * Connection status event
 */
export interface ConnectionStatusEvent {
  exchange: UserDataExchangeId;
  status: UserDataConnectionStatus;
  message?: string;
  timestamp: number;
}

// ==================== CALLBACK TYPES ====================

/**
 * Callback for user data events
 */
export type UserDataCallback = (event: UserDataEvent) => void;

/**
 * Callback for connection status
 */
export type ConnectionStatusCallback = (event: ConnectionStatusEvent) => void;

/**
 * Order-specific callback
 */
export type OrderCallback = (order: UnifiedOrder) => void;

/**
 * Balance-specific callback
 */
export type BalanceCallback = (balances: UnifiedBalance[]) => void;

/**
 * Position-specific callback
 */
export type PositionCallback = (position: UnifiedPosition) => void;

// ==================== CONNECTION TYPES ====================

/**
 * Internal connection state
 */
export interface UserDataConnection {
  exchange: UserDataExchangeId;
  status: UserDataConnectionStatus;
  ws: WebSocket | null;
  
  // Listen key (Binance)
  listenKey?: string;
  listenKeyExpires?: number;
  
  // Keep-alive
  keepAliveInterval?: ReturnType<typeof setInterval>;
  pingInterval?: ReturnType<typeof setInterval>;
  
  // Reconnection
  reconnectAttempts: number;
  reconnectTimeout?: ReturnType<typeof setTimeout>;
  
  // Health
  lastPingTime: number;
  lastPongTime: number;
  lastMessageTime: number;
  
  // Error
  lastError?: string;
  lastErrorTime?: number;
}

// ==================== EXCHANGE CONFIGURATION MAP ====================

/**
 * Exchange-specific WebSocket configurations
 */
export const EXCHANGE_USER_DATA_CONFIGS: Record<UserDataExchangeId, ExchangeWsUserDataConfig> = {
  // ============ BINANCE ============
  binance: {
    name: 'Binance',
    wsUrl: 'wss://fstream.binance.com/ws/',
    testnetWsUrl: 'wss://stream.testnet.binance.vision/ws/',
    listenKeyUrl: 'https://fapi.binance.com/fapi/v1/listenKey',
    requiresListenKey: true,
    requiresAuth: false,  // Auth via REST for listen key
    authMethod: 'listen_key',
    pingInterval: 180,    // Server pings
    pongTimeout: 30,
    keepAliveInterval: 30, // 30 minutes
    topics: ['USER_DATA'],
  },

  // ============ BYBIT ============
  bybit: {
    name: 'Bybit',
    wsUrl: 'wss://stream.bybit.com/v5/private',
    testnetWsUrl: 'wss://stream-testnet.bybit.com/v5/private',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 20,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['order', 'position', 'wallet', 'execution'],
  },

  // ============ OKX ============
  okx: {
    name: 'OKX',
    wsUrl: 'wss://ws.okx.com:8443/ws/v5/private',
    testnetWsUrl: 'wss://wspap.okx.com:8443/ws/v5/private?brokerId=9999',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 25,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['orders', 'account', 'positions'],
  },

  // ============ BITGET ============
  bitget: {
    name: 'Bitget',
    wsUrl: 'wss://ws.bitget.com/v2/ws/private',
    testnetWsUrl: 'wss://ws.bitget.com/v2/ws/private',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 30,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['orders', 'account', 'positions'],
  },

  // ============ KUCOIN ============
  kucoin: {
    name: 'KuCoin',
    wsUrl: '', // Dynamic from REST API
    testnetWsUrl: '',
    requiresListenKey: true,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 18,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['/account/balance', '/spotMarket/tradeOrders', '/contractAccount/position'],
  },

  // ============ GATE.IO ============
  gate: {
    name: 'Gate.io',
    wsUrl: 'wss://api.gateio.ws/ws/v4/',
    testnetWsUrl: 'wss://api.gateio.ws/ws/v4/',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 30,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['spot.orders', 'spot.balances', 'futures.orders', 'futures.positions'],
  },

  // ============ HYPERLIQUID ============
  hyperliquid: {
    name: 'HyperLiquid',
    wsUrl: 'wss://api.hyperliquid.xyz/ws',
    testnetWsUrl: 'wss://api.hyperliquid-testnet.xyz/ws',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'wallet',  // EOA signature
    pingInterval: 30,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['orderUpdates', 'userEvents'],
  },

  // ============ BINGX ============
  bingx: {
    name: 'BingX',
    wsUrl: 'wss://open-api-swap.bingx.com/openapi/swap/v2/ws',
    testnetWsUrl: 'wss://open-api-swap-testnet.bingx.com/openapi/swap/v2/ws',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 25,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['ORDER', 'POSITION', 'BALANCE'],
  },

  // ============ BLOFIN ============
  blofin: {
    name: 'BloFin',
    wsUrl: 'wss://openapi.blofin.com/ws/private',
    testnetWsUrl: 'wss://openapi.blofin.com/ws/private',
    requiresListenKey: false,
    requiresAuth: true,
    authMethod: 'signature',
    pingInterval: 25,
    pongTimeout: 10,
    keepAliveInterval: 0,
    topics: ['orders', 'account', 'positions'],
  },
};

// ==================== HELPER FUNCTIONS ====================

/**
 * Get WebSocket URL for exchange
 */
export function getWsUrl(
  exchange: UserDataExchangeId, 
  isTestnet: boolean = false,
  listenKey?: string
): string {
  const config = EXCHANGE_USER_DATA_CONFIGS[exchange];
  let url = isTestnet ? config.testnetWsUrl : config.wsUrl;
  
  // Append listen key for Binance
  if (config.requiresListenKey && listenKey) {
    url = `${url}${listenKey}`;
  }
  
  return url;
}

/**
 * Check if exchange requires listen key
 */
export function requiresListenKey(exchange: UserDataExchangeId): boolean {
  return EXCHANGE_USER_DATA_CONFIGS[exchange].requiresListenKey;
}

/**
 * Get supported topics for exchange
 */
export function getTopics(exchange: UserDataExchangeId): string[] {
  return EXCHANGE_USER_DATA_CONFIGS[exchange].topics;
}
