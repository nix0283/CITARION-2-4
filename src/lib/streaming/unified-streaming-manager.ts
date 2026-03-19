/**
 * Unified Streaming Manager
 * 
 * Central manager for all exchange WebSocket connections.
 * Provides:
 * - Single point of connection management
 * - Lock-free event aggregation
 * - Account-based stream routing
 * 
 * @module lib/streaming/unified-streaming-manager
 */

import { EventEmitter } from 'events';
import type {
  IStreamingManager,
  IExchangeStreamer,
  StreamingCredentials,
  StreamOrderUpdate,
  StreamBalanceUpdate,
  StreamPositionUpdate,
  ConnectionStatus,
  OrderCallback,
  BalanceCallback,
  PositionCallback,
  ConnectionCallback,
  Unsubscribe,
} from './types';

// Import exchange streamers
import { BinanceUserStream } from './binance-user-stream';
import { BybitPrivateStream } from './bybit-private-stream';

// ==================== STREAMER FACTORY ====================

type StreamerClass = new (...args: unknown[]) => IExchangeStreamer;

const EXCHANGE_STREAMERS: Record<string, StreamerClass> = {
  binance: BinanceUserStream,
  bybit: BybitPrivateStream,
  // TODO: Add more exchanges
  // okx: OKXPrivateStream,
  // bitget: BitgetPrivateStream,
  // gate: GatePrivateStream,
  // mexc: MEXCPrivateStream,
  // kucoin: KuCoinPrivateStream,
  // hyperliquid: HyperliquidStream,
  // blofin: BlofinPrivateStream,
};

// ==================== UNIFIED STREAMING MANAGER ====================

/**
 * Unified Streaming Manager
 * 
 * Manages WebSocket connections to multiple exchanges.
 * Thread-safe, lock-free event distribution.
 */
export class UnifiedStreamingManager implements IStreamingManager {
  /** Active streamers by account key */
  private _streamers: Map<string, IExchangeStreamer> = new Map();
  
  /** Event emitter for aggregation */
  private readonly _emitter: EventEmitter = new EventEmitter();
  
  /** Shutdown flag */
  private _isShutdown: boolean = false;

  constructor() {
    // Increase max listeners for high-frequency updates
    this._emitter.setMaxListeners(200);
  }

  // ==================== ACCOUNT KEY ====================

  private getAccountKey(exchangeId: string, accountId: string): string {
    return `${exchangeId}:${accountId}`;
  }

  // ==================== CONNECTION MANAGEMENT ====================

  /**
   * Connect account to streaming
   */
  async connectAccount(credentials: StreamingCredentials): Promise<void> {
    if (this._isShutdown) {
      throw new Error('Manager is shut down');
    }

    const key = this.getAccountKey(credentials.exchangeId, credentials.accountId);

    // Check if already connected
    if (this._streamers.has(key)) {
      console.log(`[StreamingManager] Account ${key} already connected`);
      return;
    }

    // Get streamer class for exchange
    const StreamerClass = EXCHANGE_STREAMERS[credentials.exchangeId];
    if (!StreamerClass) {
      throw new Error(`Unsupported exchange: ${credentials.exchangeId}`);
    }

    // Create streamer instance
    const streamer = new StreamerClass({
      testnet: credentials.isTestnet,
    }) as IExchangeStreamer;

    // Set up event forwarding
    this.setupEventForwarding(streamer, credentials.exchangeId, credentials.accountId);

    // Store streamer
    this._streamers.set(key, streamer);

    // Connect
    try {
      await streamer.connect(credentials);
      console.log(`[StreamingManager] Connected to ${key}`);
    } catch (error) {
      // Remove on failure
      this._streamers.delete(key);
      throw error;
    }
  }

  /**
   * Disconnect account from streaming
   */
  async disconnectAccount(exchangeId: string, accountId: string): Promise<void> {
    const key = this.getAccountKey(exchangeId, accountId);
    const streamer = this._streamers.get(key);

    if (streamer) {
      await streamer.disconnect();
      this._streamers.delete(key);
      console.log(`[StreamingManager] Disconnected from ${key}`);
    }
  }

  /**
   * Get streamer for specific account
   */
  getStreamer(exchangeId: string, accountId: string): IExchangeStreamer | undefined {
    return this._streamers.get(this.getAccountKey(exchangeId, accountId));
  }

  /**
   * Get all connected accounts
   */
  getConnectedAccounts(): Array<{ exchangeId: string; accountId: string }> {
    const accounts: Array<{ exchangeId: string; accountId: string }> = [];
    
    this._streamers.forEach((_, key) => {
      const [exchangeId, accountId] = key.split(':');
      accounts.push({ exchangeId, accountId });
    });
    
    return accounts;
  }

  // ==================== EVENT FORWARDING ====================

  private setupEventForwarding(
    streamer: IExchangeStreamer,
    exchangeId: string,
    accountId: string
  ): void {
    // Forward order updates
    streamer.onOrder((update) => {
      this._emitter.emit('order', update);
    });

    // Forward balance updates
    streamer.onBalance((update) => {
      this._emitter.emit('balance', update);
    });

    // Forward position updates
    streamer.onPosition((update) => {
      this._emitter.emit('position', update);
    });

    // Forward connection status
    streamer.onConnectionChange((status) => {
      this._emitter.emit('connection', status);
    });
  }

  // ==================== AGGREGATED SUBSCRIPTIONS ====================

  /**
   * Subscribe to all order updates from all accounts
   */
  onAnyOrder(callback: OrderCallback): Unsubscribe {
    this._emitter.on('order', callback);
    return () => this._emitter.off('order', callback);
  }

  /**
   * Subscribe to all balance updates from all accounts
   */
  onAnyBalance(callback: BalanceCallback): Unsubscribe {
    this._emitter.on('balance', callback);
    return () => this._emitter.off('balance', callback);
  }

  /**
   * Subscribe to all position updates from all accounts
   */
  onAnyPosition(callback: PositionCallback): Unsubscribe {
    this._emitter.on('position', callback);
    return () => this._emitter.off('position', callback);
  }

  /**
   * Subscribe to connection changes
   */
  onAnyConnectionChange(callback: ConnectionCallback): Unsubscribe {
    this._emitter.on('connection', callback);
    return () => this._emitter.off('connection', callback);
  }

  // ==================== SHUTDOWN ====================

  /**
   * Shutdown all connections
   */
  async shutdown(): Promise<void> {
    this._isShutdown = true;

    // Disconnect all streamers
    const disconnectPromises = Array.from(this._streamers.entries()).map(
      async ([key, streamer]) => {
        try {
          await streamer.disconnect();
          console.log(`[StreamingManager] Disconnected from ${key}`);
        } catch (error) {
          console.error(`[StreamingManager] Error disconnecting ${key}:`, error);
        }
      }
    );

    await Promise.allSettled(disconnectPromises);

    // Clear streamers
    this._streamers.clear();

    // Remove all listeners
    this._emitter.removeAllListeners();

    console.log(`[StreamingManager] Shutdown complete`);
  }

  // ==================== UTILITY ====================

  /**
   * Get all cached orders from all accounts
   */
  getAllOrders(): Map<string, ReturnType<IExchangeStreamer['getOrders']>> {
    const orders = new Map<string, ReturnType<IExchangeStreamer['getOrders']>>();
    
    this._streamers.forEach((streamer, key) => {
      orders.set(key, streamer.getOrders());
    });
    
    return orders;
  }

  /**
   * Get all cached balances from all accounts
   */
  getAllBalances(): Map<string, ReturnType<IExchangeStreamer['getBalance']>> {
    const balances = new Map<string, ReturnType<IExchangeStreamer['getBalance']>>();
    
    this._streamers.forEach((streamer, key) => {
      balances.set(key, streamer.getBalance());
    });
    
    return balances;
  }

  /**
   * Get all cached positions from all accounts
   */
  getAllPositions(): Map<string, ReturnType<IExchangeStreamer['getPositions']>> {
    const positions = new Map<string, ReturnType<IExchangeStreamer['getPositions']>>();
    
    this._streamers.forEach((streamer, key) => {
      positions.set(key, streamer.getPositions());
    });
    
    return positions;
  }

  /**
   * Get total connection count
   */
  getConnectionCount(): number {
    return this._streamers.size;
  }

  /**
   * Check if manager is healthy
   */
  isHealthy(): boolean {
    if (this._isShutdown) return false;
    
    // Check if any streamer is in error state
    let healthy = true;
    this._streamers.forEach((streamer) => {
      if (streamer.state === 'error') healthy = false;
    });
    
    return healthy;
  }
}

// ==================== SINGLETON ====================

let _instance: UnifiedStreamingManager | null = null;

/**
 * Get the global streaming manager instance
 */
export function getStreamingManager(): UnifiedStreamingManager {
  if (!_instance) {
    _instance = new UnifiedStreamingManager();
  }
  return _instance;
}

/**
 * Reset the global streaming manager (for testing)
 */
export function resetStreamingManager(): void {
  if (_instance) {
    _instance.shutdown().catch(console.error);
    _instance = null;
  }
}

// ==================== EXPORT ====================

export default UnifiedStreamingManager;
