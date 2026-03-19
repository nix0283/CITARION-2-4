/**
 * Streaming Types - Native WebSocket Streaming
 * 
 * Lock-free, thread-safe types for real-time data streaming
 * from exchange User Data Streams (orders, balance, positions)
 * 
 * @module lib/streaming/types
 */

// ==================== CONNECTION TYPES ====================

export type ConnectionState = 
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'error';

export interface ConnectionStatus {
  exchangeId: string;
  accountId: string;
  state: ConnectionState;
  lastConnected?: Date;
  lastDisconnected?: Date;
  reconnectAttempts: number;
  errorMessage?: string;
}

// ==================== STREAMING CONFIG ====================

export interface StreamingConfig {
  /** Max reconnect attempts before giving up */
  maxReconnectAttempts: number;
  /** Base delay for exponential backoff (ms) */
  reconnectBaseDelay: number;
  /** Max delay between reconnects (ms) */
  reconnectMaxDelay: number;
  /** Ping interval (ms) */
  pingInterval: number;
  /** Connection timeout (ms) */
  connectionTimeout: number;
  /** Listen key refresh interval (ms) - for exchanges like Binance */
  listenKeyRefreshInterval: number;
}

export const DEFAULT_STREAMING_CONFIG: StreamingConfig = {
  maxReconnectAttempts: 10,
  reconnectBaseDelay: 1000,
  reconnectMaxDelay: 30000,
  pingInterval: 20000,
  connectionTimeout: 10000,
  listenKeyRefreshInterval: 1800000, // 30 minutes
};

// ==================== ORDER TYPES ====================

export type StreamOrderStatus = 
  | 'pending'
  | 'open'
  | 'partial'
  | 'filled'
  | 'cancelled'
  | 'expired'
  | 'rejected';

export type StreamOrderType = 
  | 'market'
  | 'limit'
  | 'stop_market'
  | 'stop_limit'
  | 'take_profit'
  | 'trailing_stop';

export type StreamOrderSide = 'buy' | 'sell';

export type StreamPositionSide = 'long' | 'short' | 'both';

export interface StreamOrder {
  /** Exchange-specific order ID */
  id: string;
  /** Client order ID */
  clientOrderId?: string;
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
  /** Trading pair */
  symbol: string;
  /** Order side */
  side: StreamOrderSide;
  /** Order type */
  type: StreamOrderType;
  /** Order status */
  status: StreamOrderStatus;
  /** Limit price (for limit orders) */
  price: number;
  /** Average fill price */
  avgPrice: number;
  /** Original quantity */
  quantity: number;
  /** Filled quantity */
  filledQuantity: number;
  /** Remaining quantity */
  remainingQuantity: number;
  /** Stop price (for stop orders) */
  stopPrice?: number;
  /** Trigger price (for trigger orders) */
  triggerPrice?: number;
  /** Leverage */
  leverage?: number;
  /** Position side (for hedge mode) */
  positionSide?: StreamPositionSide;
  /** Reduce only flag */
  reduceOnly?: boolean;
  /** Time in force */
  timeInForce?: string;
  /** Creation timestamp */
  createdAt: Date;
  /** Update timestamp */
  updatedAt: Date;
  /** Commission paid */
  fee?: number;
  /** Commission currency */
  feeCurrency?: string;
  /** Realized PnL (for closed positions) */
  realizedPnl?: number;
  /** Is demo/paper trading */
  isDemo?: boolean;
  /** Raw exchange data for debugging */
  _raw?: unknown;
}

export interface StreamOrderUpdate {
  /** Update type */
  type: 'new' | 'update' | 'fill' | 'cancel' | 'expire';
  /** Order data */
  order: StreamOrder;
  /** Timestamp of update */
  timestamp: Date;
  /** Exchange that sent the update */
  exchange: string;
  /** Account ID */
  accountId: string;
}

// ==================== BALANCE TYPES ====================

export interface StreamBalance {
  /** Currency/ticker */
  currency: string;
  /** Total balance */
  total: number;
  /** Available for trading */
  available: number;
  /** Locked in orders */
  frozen: number;
  /** USD equivalent value (if available) */
  usdValue?: number;
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
  /** Update timestamp */
  updatedAt: Date;
  /** Is demo currency */
  isDemo?: boolean;
}

export interface StreamBalanceUpdate {
  /** Changed balances only */
  balances: StreamBalance[];
  /** Total equity */
  totalEquity: number;
  /** Available margin */
  availableMargin: number;
  /** Timestamp of update */
  timestamp: Date;
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
}

// ==================== POSITION TYPES ====================

export interface StreamPosition {
  /** Position ID (exchange-specific) */
  id: string;
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
  /** Trading pair */
  symbol: string;
  /** Position side */
  side: StreamPositionSide;
  /** Position size (contracts/coins) */
  quantity: number;
  /** Entry price */
  entryPrice: number;
  /** Mark price */
  markPrice: number;
  /** Liquidation price */
  liquidationPrice?: number;
  /** Unrealized PnL */
  unrealizedPnl: number;
  /** Realized PnL (session) */
  realizedPnl: number;
  /** Leverage */
  leverage: number;
  /** Margin mode */
  marginMode: 'isolated' | 'cross';
  /** Initial margin */
  margin: number;
  /** Stop loss price */
  stopLoss?: number;
  /** Take profit price */
  takeProfit?: number;
  /** Created timestamp */
  createdAt: Date;
  /** Updated timestamp */
  updatedAt: Date;
  /** Is demo/paper trading */
  isDemo?: boolean;
}

export interface StreamPositionUpdate {
  /** Update type */
  type: 'new' | 'update' | 'close';
  /** Position data */
  position: StreamPosition;
  /** Timestamp of update */
  timestamp: Date;
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
}

// ==================== ACCOUNT INFO ====================

export interface StreamAccountInfo {
  /** Exchange ID */
  exchange: string;
  /** Account ID */
  accountId: string;
  /** All balances */
  balances: StreamBalance[];
  /** All positions */
  positions: StreamPosition[];
  /** Total equity */
  totalEquity: number;
  /** Available margin */
  availableMargin: number;
  /** Margin used */
  marginUsed: number;
  /** Unrealized PnL */
  unrealizedPnl: number;
  /** Update timestamp */
  updatedAt: Date;
  /** Is demo account */
  isDemo?: boolean;
}

// ==================== CALLBACK TYPES ====================

export type OrderCallback = (update: StreamOrderUpdate) => void;
export type BalanceCallback = (update: StreamBalanceUpdate) => void;
export type PositionCallback = (update: StreamPositionUpdate) => void;
export type ConnectionCallback = (status: ConnectionStatus) => void;
export type ErrorCallback = (error: Error, context: string) => void;

export type Unsubscribe = () => void;

// ==================== CREDENTIALS ====================

export interface StreamingCredentials {
  /** Exchange ID */
  exchangeId: string;
  /** Account ID (unique identifier for this account) */
  accountId: string;
  /** API Key */
  apiKey: string;
  /** API Secret */
  apiSecret: string;
  /** Passphrase (for OKX, Bitget, KuCoin, BloFin) */
  passphrase?: string;
  /** Market type to stream */
  marketType: 'spot' | 'futures' | 'all';
  /** Is testnet/demo */
  isTestnet?: boolean;
  /** Wallet address (for HyperLiquid) */
  walletAddress?: string;
  /** Wallet private key (for HyperLiquid) */
  walletPrivateKey?: string;
}

// ==================== STREAMER INTERFACE ====================

/**
 * Base interface for exchange-specific streamers
 * 
 * Implementation must be:
 * - Lock-free (use atomic operations where possible)
 * - Thread-safe (handle concurrent calls)
 * - Self-healing (auto-reconnect on disconnect)
 */
export interface IExchangeStreamer {
  /** Exchange ID */
  readonly exchangeId: string;
  /** Account ID */
  readonly accountId: string;
  /** Current connection state */
  readonly state: ConnectionState;
  
  /**
   * Connect to exchange and start streaming
   * Must be idempotent (safe to call multiple times)
   */
  connect(credentials: StreamingCredentials): Promise<void>;
  
  /**
   * Disconnect from exchange
   * Must clean up all resources
   */
  disconnect(): Promise<void>;
  
  /**
   * Subscribe to order updates
   * Returns unsubscribe function
   */
  onOrder(callback: OrderCallback): Unsubscribe;
  
  /**
   * Subscribe to balance updates
   * Returns unsubscribe function
   */
  onBalance(callback: BalanceCallback): Unsubscribe;
  
  /**
   * Subscribe to position updates
   * Returns unsubscribe function
   */
  onPosition(callback: PositionCallback): Unsubscribe;
  
  /**
   * Subscribe to connection state changes
   * Returns unsubscribe function
   */
  onConnectionChange(callback: ConnectionCallback): Unsubscribe;
  
  /**
   * Subscribe to errors
   * Returns unsubscribe function
   */
  onError(callback: ErrorCallback): Unsubscribe;
  
  /**
   * Get current cached orders (lock-free read)
   */
  getOrders(): StreamOrder[];
  
  /**
   * Get current cached balance (lock-free read)
   */
  getBalance(): StreamBalance[];
  
  /**
   * Get current cached positions (lock-free read)
   */
  getPositions(): StreamPosition[];
}

// ==================== EVENT TYPES ====================

export type StreamingEventType = 
  | 'order'
  | 'balance'
  | 'position'
  | 'connection'
  | 'error';

export interface StreamingEvent {
  type: StreamingEventType;
  exchange: string;
  accountId: string;
  timestamp: Date;
  data: StreamOrderUpdate | StreamBalanceUpdate | StreamPositionUpdate | ConnectionStatus | Error;
}

// ==================== MANAGER INTERFACE ====================

export interface IStreamingManager {
  /**
   * Connect account to streaming
   */
  connectAccount(credentials: StreamingCredentials): Promise<void>;
  
  /**
   * Disconnect account from streaming
   */
  disconnectAccount(exchangeId: string, accountId: string): Promise<void>;
  
  /**
   * Get streamer for specific account
   */
  getStreamer(exchangeId: string, accountId: string): IExchangeStreamer | undefined;
  
  /**
   * Get all connected accounts
   */
  getConnectedAccounts(): Array<{ exchangeId: string; accountId: string }>;
  
  /**
   * Subscribe to all order updates from all accounts
   */
  onAnyOrder(callback: OrderCallback): Unsubscribe;
  
  /**
   * Subscribe to all balance updates from all accounts
   */
  onAnyBalance(callback: BalanceCallback): Unsubscribe;
  
  /**
   * Subscribe to all position updates from all accounts
   */
  onAnyPosition(callback: PositionCallback): Unsubscribe;
  
  /**
   * Subscribe to connection changes
   */
  onAnyConnectionChange(callback: ConnectionCallback): Unsubscribe;
  
  /**
   * Shutdown all connections
   */
  shutdown(): Promise<void>;
}
