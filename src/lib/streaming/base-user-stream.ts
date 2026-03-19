/**
 * Base User Stream - Abstract Base Class for Exchange Streamers
 * 
 * Provides common functionality:
 * - Connection management with exponential backoff
 * - Event emission (lock-free)
 * - Auto-reconnection
 * - Graceful shutdown
 * 
 * @module lib/streaming/base-user-stream
 */

import { EventEmitter } from 'events';
import {
  DEFAULT_STREAMING_CONFIG,
} from './types';
import type {
  IExchangeStreamer,
  StreamingCredentials,
  StreamingConfig,
  ConnectionState,
  ConnectionStatus,
  StreamOrder,
  StreamBalance,
  StreamPosition,
  StreamOrderUpdate,
  StreamBalanceUpdate,
  StreamPositionUpdate,
  OrderCallback,
  BalanceCallback,
  PositionCallback,
  ConnectionCallback,
  ErrorCallback,
  Unsubscribe,
} from './types';

// ==================== ABSTRACT BASE CLASS ====================

export abstract class BaseUserStream implements IExchangeStreamer {
  // Configuration
  protected readonly config: StreamingConfig;
  
  // Identity
  public abstract readonly exchangeId: string;
  protected _accountId: string = '';
  
  // Connection state (using primitive for atomic read)
  protected _state: ConnectionState = 'disconnected';
  protected _reconnectAttempts: number = 0;
  protected _lastConnected?: Date;
  protected _lastDisconnected?: Date;
  protected _errorMessage?: string;
  
  // Shutdown flag for graceful termination
  protected _isShuttingDown: boolean = false;
  
  // Reconnection timer
  protected _reconnectTimer?: ReturnType<typeof setTimeout>;
  
  // Ping timer
  protected _pingTimer?: ReturnType<typeof setInterval>;
  
  // Listen key refresh timer (for Binance-style exchanges)
  protected _listenKeyRefreshTimer?: ReturnType<typeof setInterval>;
  
  // Event emitter (lock-free publish)
  protected readonly _emitter: EventEmitter = new EventEmitter();
  
  // Cached data (using Map for O(1) access, lock-free reads)
  protected _orders: Map<string, StreamOrder> = new Map();
  protected _balances: Map<string, StreamBalance> = new Map();
  protected _positions: Map<string, StreamPosition> = new Map();
  
  // Credentials (stored for reconnection)
  protected _credentials?: StreamingCredentials;

  constructor(config?: Partial<StreamingConfig>) {
    this.config = { ...DEFAULT_STREAMING_CONFIG, ...config };
    
    // Increase max listeners for high-frequency updates
    this._emitter.setMaxListeners(100);
  }

  // ==================== PUBLIC GETTERS ====================

  get accountId(): string {
    return this._accountId;
  }

  get state(): ConnectionState {
    return this._state; // Atomic read
  }

  // ==================== CONNECTION MANAGEMENT ====================

  /**
   * Connect to exchange
   * Template method pattern - subclasses implement doConnect()
   */
  async connect(credentials: StreamingCredentials): Promise<void> {
    // Idempotency check
    if (this._state === 'connected') {
      console.log(`[${this.exchangeId}] Already connected`);
      return;
    }

    if (this._state === 'connecting') {
      console.log(`[${this.exchangeId}] Connection in progress`);
      return;
    }

    this._credentials = credentials;
    this._accountId = credentials.accountId;
    this._isShuttingDown = false;
    this._state = 'connecting';
    this.emitConnectionStatus();

    try {
      await this.doConnect(credentials);
      this._state = 'connected';
      this._lastConnected = new Date();
      this._reconnectAttempts = 0;
      this._errorMessage = undefined;
      this.emitConnectionStatus();
      
      // Start keepalive
      this.startPing();
      
      console.log(`[${this.exchangeId}] Connected successfully`);
    } catch (error) {
      this._state = 'error';
      this._errorMessage = error instanceof Error ? error.message : 'Connection failed';
      this.emitConnectionStatus();
      this.emitError(error instanceof Error ? error : new Error('Connection failed'), 'connect');
      
      // Schedule reconnect
      this.scheduleReconnect();
    }
  }

  /**
   * Disconnect from exchange
   */
  async disconnect(): Promise<void> {
    this._isShuttingDown = true;
    
    // Clear timers
    this.clearTimers();
    
    try {
      await this.doDisconnect();
    } catch (error) {
      // Log but don't throw - we're disconnecting anyway
      console.error(`[${this.exchangeId}] Disconnect error:`, error);
    }
    
    this._state = 'disconnected';
    this._lastDisconnected = new Date();
    this.emitConnectionStatus();
    
    console.log(`[${this.exchangeId}] Disconnected`);
  }

  // ==================== ABSTRACT METHODS ====================

  /**
   * Subclass-specific connection logic
   */
  protected abstract doConnect(credentials: StreamingCredentials): Promise<void>;

  /**
   * Subclass-specific disconnection logic
   */
  protected abstract doDisconnect(): Promise<void>;

  /**
   * Subclass-specific ping logic
   */
  protected abstract sendPing(): void;

  // ==================== EVENT SUBSCRIPTIONS ====================

  onOrder(callback: OrderCallback): Unsubscribe {
    this._emitter.on('order', callback);
    return () => this._emitter.off('order', callback);
  }

  onBalance(callback: BalanceCallback): Unsubscribe {
    this._emitter.on('balance', callback);
    return () => this._emitter.off('balance', callback);
  }

  onPosition(callback: PositionCallback): Unsubscribe {
    this._emitter.on('position', callback);
    return () => this._emitter.off('position', callback);
  }

  onConnectionChange(callback: ConnectionCallback): Unsubscribe {
    this._emitter.on('connection', callback);
    return () => this._emitter.off('connection', callback);
  }

  onError(callback: ErrorCallback): Unsubscribe {
    this._emitter.on('error', callback);
    return () => this._emitter.off('error', callback);
  }

  // ==================== CACHED DATA ACCESS (LOCK-FREE) ====================

  getOrders(): StreamOrder[] {
    // Return copy to prevent mutation
    return Array.from(this._orders.values());
  }

  getBalance(): StreamBalance[] {
    return Array.from(this._balances.values());
  }

  getPositions(): StreamPosition[] {
    return Array.from(this._positions.values());
  }

  // ==================== PROTECTED HELPERS ====================

  /**
   * Emit order update (lock-free publish)
   */
  protected emitOrder(update: StreamOrderUpdate): void {
    // Update cache
    if (update.order.status === 'filled' || update.order.status === 'cancelled') {
      this._orders.delete(update.order.id);
    } else {
      this._orders.set(update.order.id, update.order);
    }
    
    // Emit (lock-free for subscribers)
    this._emitter.emit('order', update);
  }

  /**
   * Emit balance update (lock-free publish)
   */
  protected emitBalance(update: StreamBalanceUpdate): void {
    // Update cache
    for (const balance of update.balances) {
      if (balance.total === 0 && balance.available === 0 && balance.frozen === 0) {
        this._balances.delete(balance.currency);
      } else {
        this._balances.set(balance.currency, balance);
      }
    }
    
    this._emitter.emit('balance', update);
  }

  /**
   * Emit position update (lock-free publish)
   */
  protected emitPosition(update: StreamPositionUpdate): void {
    // Update cache
    if (update.type === 'close' || update.position.quantity === 0) {
      this._positions.delete(update.position.id);
    } else {
      this._positions.set(update.position.id, update.position);
    }
    
    this._emitter.emit('position', update);
  }

  /**
   * Emit connection status
   */
  protected emitConnectionStatus(): void {
    const status: ConnectionStatus = {
      exchangeId: this.exchangeId,
      accountId: this._accountId,
      state: this._state,
      lastConnected: this._lastConnected,
      lastDisconnected: this._lastDisconnected,
      reconnectAttempts: this._reconnectAttempts,
      errorMessage: this._errorMessage,
    };
    
    this._emitter.emit('connection', status);
  }

  /**
   * Emit error
   */
  protected emitError(error: Error, context: string): void {
    this._emitter.emit('error', error, context);
  }

  // ==================== RECONNECTION ====================

  /**
   * Schedule reconnection with exponential backoff
   */
  protected scheduleReconnect(): void {
    if (this._isShuttingDown) return;
    
    this._reconnectAttempts++;
    
    if (this._reconnectAttempts > this.config.maxReconnectAttempts) {
      console.error(`[${this.exchangeId}] Max reconnect attempts reached`);
      this._state = 'error';
      this._errorMessage = 'Max reconnect attempts reached';
      this.emitConnectionStatus();
      return;
    }
    
    // Exponential backoff with jitter
    const baseDelay = this.config.reconnectBaseDelay;
    const maxDelay = this.config.reconnectMaxDelay;
    const delay = Math.min(
      baseDelay * Math.pow(2, this._reconnectAttempts - 1),
      maxDelay
    );
    // Add jitter (±10%)
    const jitter = delay * 0.1 * (Math.random() * 2 - 1);
    const finalDelay = Math.round(delay + jitter);
    
    console.log(`[${this.exchangeId}] Reconnecting in ${finalDelay}ms (attempt ${this._reconnectAttempts})`);
    
    this._state = 'reconnecting';
    this.emitConnectionStatus();
    
    this._reconnectTimer = setTimeout(() => {
      if (this._credentials && !this._isShuttingDown) {
        this.connect(this._credentials);
      }
    }, finalDelay);
  }

  /**
   * Handle unexpected disconnect
   */
  protected handleDisconnect(): void {
    if (this._isShuttingDown) return;
    
    console.log(`[${this.exchangeId}] Unexpected disconnect`);
    
    this._state = 'disconnected';
    this._lastDisconnected = new Date();
    this.emitConnectionStatus();
    
    this.clearTimers();
    this.scheduleReconnect();
  }

  // ==================== KEEPALIVE ====================

  /**
   * Start ping interval
   */
  protected startPing(): void {
    this.stopPing();
    this._pingTimer = setInterval(() => {
      if (this._state === 'connected') {
        this.sendPing();
      }
    }, this.config.pingInterval);
  }

  /**
   * Stop ping interval
   */
  protected stopPing(): void {
    if (this._pingTimer) {
      clearInterval(this._pingTimer);
      this._pingTimer = undefined;
    }
  }

  // ==================== CLEANUP ====================

  /**
   * Clear all timers
   */
  protected clearTimers(): void {
    this.stopPing();
    
    if (this._reconnectTimer) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = undefined;
    }
    
    if (this._listenKeyRefreshTimer) {
      clearInterval(this._listenKeyRefreshTimer);
      this._listenKeyRefreshTimer = undefined;
    }
  }

  /**
   * Clear cached data
   */
  protected clearCache(): void {
    this._orders.clear();
    this._balances.clear();
    this._positions.clear();
  }
}
