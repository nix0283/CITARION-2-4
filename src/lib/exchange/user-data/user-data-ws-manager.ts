/**
 * User Data WebSocket Manager
 * 
 * Main manager for user data streaming across multiple exchanges.
 * Provides unified interface for order, balance, and position updates.
 * 
 * Features:
 * - Multi-exchange support (Binance, Bybit, OKX, Bitget, Gate.io, KuCoin)
 * - Auto-reconnect with exponential backoff
 * - Listen key management (Binance)
 * - Authentication handling (Bybit, OKX, etc.)
 * - Unified event format
 * - Connection health monitoring
 * 
 * @module user-data/user-data-ws-manager
 */

import type {
  UserDataExchangeId,
  UserDataConfig,
  UserDataConnection,
  UserDataConnectionStatus,
  UserDataEvent,
  UserDataEventType,
  UserDataCallback,
  ConnectionStatusCallback,
  UnifiedOrder,
  UnifiedBalance,
  UnifiedPosition,
} from './types';

import { EXCHANGE_USER_DATA_CONFIGS } from './types';

import { parseOrder } from './parsers/order-parser';
import { parseBalance } from './parsers/balance-parser';
import { parsePosition } from './parsers/position-parser';

import {
  buildBybitAuthMessage,
  buildBybitSubscribeMessage,
  buildOKXAuthMessage,
  buildOKXSubscribeMessage,
  buildBitgetAuthMessage,
  buildBitgetSubscribeMessage,
  buildGateAuthMessage,
  buildKuCoinTokenRequest,
  buildKuCoinSubscribeMessage,
  buildBingXAuthMessage,
  buildBloFinAuthMessage,
} from './auth/auth-utils';

// ==================== TYPE IMPORTS ====================

type ConnectionStatus = UserDataConnectionStatus;
type ExchangeId = UserDataExchangeId;

// ==================== MANAGER CLASS ====================

/**
 * UserDataWebSocketManager
 * 
 * Singleton manager for user data streaming
 */
export class UserDataWebSocketManager {
  private static instance: UserDataWebSocketManager | null = null;
  
  // Connections state
  private connections: Map<ExchangeId, UserDataConnection> = new Map();
  
  // Subscribers
  private subscribers: Map<UserDataEventType, Set<UserDataCallback>> = new Map();
  private statusSubscribers: Set<ConnectionStatusCallback> = new Set();
  
  // Configurations
  private configs: Map<ExchangeId, UserDataConfig> = new Map();
  
  // Cached data
  private orders: Map<ExchangeId, Map<string, UnifiedOrder>> = new Map();
  private balances: Map<ExchangeId, Map<string, UnifiedBalance>> = new Map();
  private positions: Map<ExchangeId, Map<string, UnifiedPosition>> = new Map();
  
  // Settings
  private maxReconnectAttempts = 10;
  private baseReconnectDelay = 1000;
  private maxReconnectDelay = 60000;

  private constructor() {
    // Private constructor for singleton
  }

  /**
   * Get singleton instance
   */
  static getInstance(): UserDataWebSocketManager {
    if (!UserDataWebSocketManager.instance) {
      UserDataWebSocketManager.instance = new UserDataWebSocketManager();
    }
    return UserDataWebSocketManager.instance;
  }

  // ==================== CONNECTION MANAGEMENT ====================

  /**
   * Connect to exchange user data stream
   */
  async connect(config: UserDataConfig): Promise<boolean> {
    const { exchange, credentials } = config;
    
    // Check if already connected
    const existing = this.connections.get(exchange);
    if (existing?.status === 'authenticated') {
      console.log(`[${exchange}] Already connected`);
      return true;
    }

    // Store config
    this.configs.set(exchange, config);
    
    // Initialize connection state
    this.connections.set(exchange, {
      exchange,
      status: 'connecting',
      ws: null,
      reconnectAttempts: 0,
      lastPingTime: 0,
      lastPongTime: 0,
      lastMessageTime: 0,
    });

    try {
      // Get WebSocket URL based on exchange
      const wsUrl = await this.getWebSocketUrl(exchange, credentials);
      
      if (!wsUrl) {
        throw new Error(`Failed to get WebSocket URL for ${exchange}`);
      }

      console.log(`[${exchange}] Connecting to ${wsUrl}`);
      
      // Create WebSocket
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => this.handleOpen(exchange);
      ws.onmessage = (event) => this.handleMessage(exchange, event);
      ws.onclose = (event) => this.handleClose(exchange, event);
      ws.onerror = () => this.handleError(exchange);
      
      // Store WebSocket
      const connection = this.connections.get(exchange);
      if (connection) {
        connection.ws = ws;
      }

      return true;
    } catch (error) {
      console.error(`[${exchange}] Connection failed:`, error);
      this.updateStatus(exchange, 'error', String(error));
      return false;
    }
  }

  /**
   * Disconnect from exchange
   */
  disconnect(exchange: ExchangeId): void {
    const connection = this.connections.get(exchange);
    if (!connection) return;

    // Clear intervals
    if (connection.keepAliveInterval) {
      clearInterval(connection.keepAliveInterval);
    }
    if (connection.pingInterval) {
      clearInterval(connection.pingInterval);
    }
    if (connection.reconnectTimeout) {
      clearTimeout(connection.reconnectTimeout);
    }

    // Close WebSocket
    if (connection.ws) {
      connection.ws.close(1000, 'Manual disconnect');
    }

    // Update state
    this.connections.delete(exchange);
    this.configs.delete(exchange);
    this.orders.delete(exchange);
    this.balances.delete(exchange);
    this.positions.delete(exchange);

    this.updateStatus(exchange, 'disconnected', 'Manual disconnect');
  }

  /**
   * Disconnect all exchanges
   */
  disconnectAll(): void {
    for (const exchange of this.connections.keys()) {
      this.disconnect(exchange);
    }
  }

  // ==================== WEBSOCKET URL GENERATION ====================

  /**
   * Get WebSocket URL for exchange
   */
  private async getWebSocketUrl(
    exchange: ExchangeId,
    credentials: UserDataConfig['credentials']
  ): Promise<string | null> {
    const config = EXCHANGE_USER_DATA_CONFIGS[exchange];
    const isTestnet = credentials.isTestnet;

    switch (exchange) {
      case 'binance': {
        // Binance requires listen key
        const listenKey = await this.getBinanceListenKey(credentials);
        if (!listenKey) return null;
        return `${isTestnet ? config.testnetWsUrl : config.wsUrl}${listenKey}`;
      }

      case 'kucoin': {
        // KuCoin requires dynamic token
        const tokenData = await this.getKuCoinToken(credentials);
        if (!tokenData) return null;
        return `${tokenData.endpoint}?token=${tokenData.token}`;
      }

      default:
        return isTestnet ? config.testnetWsUrl : config.wsUrl;
    }
  }

  /**
   * Get Binance listen key via REST API
   */
  private async getBinanceListenKey(
    credentials: UserDataConfig['credentials']
  ): Promise<string | null> {
    try {
      const baseUrl = credentials.isTestnet 
        ? 'https://testnet.binancefuture.com'
        : 'https://fapi.binance.com';

      const response = await fetch(`${baseUrl}/fapi/v1/listenKey`, {
        method: 'POST',
        headers: {
          'X-MBX-APIKEY': credentials.apiKey,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json() as { listenKey?: string };
      
      if (data.listenKey) {
        // Store listen key for keep-alive
        const connection = this.connections.get('binance');
        if (connection) {
          connection.listenKey = data.listenKey;
          connection.listenKeyExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
          
          // Start keep-alive interval
          this.startBinanceKeepAlive(credentials);
        }
        return data.listenKey;
      }

      return null;
    } catch (error) {
      console.error('[Binance] Failed to get listen key:', error);
      return null;
    }
  }

  /**
   * Start Binance listen key keep-alive
   */
  private startBinanceKeepAlive(credentials: UserDataConfig['credentials']): void {
    const connection = this.connections.get('binance');
    if (!connection) return;

    // Clear existing interval
    if (connection.keepAliveInterval) {
      clearInterval(connection.keepAliveInterval);
    }

    // Keep alive every 25 minutes (listen key expires in 30)
    connection.keepAliveInterval = setInterval(async () => {
      try {
        const baseUrl = credentials.isTestnet 
          ? 'https://testnet.binancefuture.com'
          : 'https://fapi.binance.com';

        await fetch(`${baseUrl}/fapi/v1/listenKey`, {
          method: 'PUT',
          headers: {
            'X-MBX-APIKEY': credentials.apiKey,
          },
        });
        
        console.log('[Binance] Listen key keep-alive sent');
      } catch (error) {
        console.error('[Binance] Listen key keep-alive failed:', error);
      }
    }, 25 * 60 * 1000);
  }

  /**
   * Get KuCoin WebSocket token
   */
  private async getKuCoinToken(
    credentials: UserDataConfig['credentials']
  ): Promise<{ token: string; endpoint: string } | null> {
    try {
      const { url, headers, body } = buildKuCoinTokenRequest(
        credentials.apiKey,
        credentials.apiSecret,
        credentials.passphrase || ''
      );

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json() as {
        code?: string;
        data?: {
          token: string;
          instanceServers: Array<{ endpoint: string }>;
        };
      };

      if (data.code === '200000' && data.data) {
        return {
          token: data.data.token,
          endpoint: data.data.instanceServers[0]?.endpoint || '',
        };
      }

      return null;
    } catch (error) {
      console.error('[KuCoin] Failed to get token:', error);
      return null;
    }
  }

  // ==================== WEBSOCKET EVENT HANDLERS ====================

  /**
   * Handle WebSocket open
   */
  private handleOpen(exchange: ExchangeId): void {
    console.log(`[${exchange}] WebSocket connected`);
    this.updateStatus(exchange, 'connected');
    
    // Send authentication for exchanges that require it
    this.sendAuthentication(exchange);
  }

  /**
   * Handle WebSocket message
   */
  private handleMessage(exchange: ExchangeId, event: MessageEvent): void {
    try {
      // Update last message time
      const connection = this.connections.get(exchange);
      if (connection) {
        connection.lastMessageTime = Date.now();
      }

      // Parse message
      const data = JSON.parse(event.data);

      // Handle ping/pong
      if (this.handlePingPong(exchange, data)) {
        return;
      }

      // Handle subscription confirmation
      if (this.handleSubscriptionConfirm(exchange, data)) {
        return;
      }

      // Parse and emit user data events
      this.processUserData(exchange, data);
    } catch (error) {
      console.error(`[${exchange}] Failed to parse message:`, error);
    }
  }

  /**
   * Handle WebSocket close
   */
  private handleClose(exchange: ExchangeId, event: CloseEvent): void {
    console.log(`[${exchange}] WebSocket closed: ${event.code} ${event.reason}`);
    
    const connection = this.connections.get(exchange);
    if (connection) {
      connection.status = 'disconnected';
      connection.ws = null;
    }

    this.updateStatus(exchange, 'disconnected', event.reason);

    // Attempt reconnect
    this.handleReconnect(exchange);
  }

  /**
   * Handle WebSocket error
   */
  private handleError(exchange: ExchangeId): void {
    console.error(`[${exchange}] WebSocket error`);
    this.updateStatus(exchange, 'error', 'WebSocket error');
  }

  /**
   * Handle ping/pong
   */
  private handlePingPong(exchange: ExchangeId, data: unknown): boolean {
    const connection = this.connections.get(exchange);
    if (!connection) return false;

    // Exchange-specific ping handling
    switch (exchange) {
      case 'bybit':
        if ((data as { op?: string }).op === 'pong') {
          connection.lastPongTime = Date.now();
          return true;
        }
        break;

      case 'okx':
      case 'bitget':
      case 'blofin':
        if (data === 'pong') {
          connection.lastPongTime = Date.now();
          return true;
        }
        break;

      case 'binance':
        // Binance server sends ping, we respond with pong
        if ((data as { ping?: number }).ping) {
          connection.ws?.send(JSON.stringify({ pong: (data as { ping: number }).ping }));
          return true;
        }
        break;

      case 'kucoin':
        if ((data as { type?: string }).type === 'ping') {
          connection.ws?.send(JSON.stringify({ type: 'pong' }));
          return true;
        }
        break;

      case 'gate':
        if ((data as { channel?: string }).channel === 'pong') {
          connection.lastPongTime = Date.now();
          return true;
        }
        break;
    }

    return false;
  }

  /**
   * Handle subscription confirmation
   */
  private handleSubscriptionConfirm(exchange: ExchangeId, data: unknown): boolean {
    const msg = data as { op?: string; event?: string; type?: string };
    
    if (msg.op === 'subscribe' || msg.event === 'subscribe' || msg.type === 'welcome') {
      console.log(`[${exchange}] Subscription confirmed:`, data);
      return true;
    }

    return false;
  }

  /**
   * Send authentication for exchanges that require it
   */
  private sendAuthentication(exchange: ExchangeId): void {
    const connection = this.connections.get(exchange);
    const config = this.configs.get(exchange);
    if (!connection?.ws || !config) return;

    const { credentials } = config;

    switch (exchange) {
      case 'bybit': {
        const authMsg = buildBybitAuthMessage(
          credentials.apiKey,
          credentials.apiSecret,
          5000
        );
        connection.ws.send(JSON.stringify(authMsg));

        // Subscribe to topics after auth
        setTimeout(() => {
          const subMsg = buildBybitSubscribeMessage(['order', 'position', 'wallet']);
          connection.ws?.send(JSON.stringify(subMsg));
        }, 1000);
        break;
      }

      case 'okx': {
        if (!credentials.passphrase) {
          console.error('[OKX] Passphrase required');
          return;
        }
        const authMsg = buildOKXAuthMessage(
          credentials.apiKey,
          credentials.apiSecret,
          credentials.passphrase
        );
        connection.ws.send(JSON.stringify(authMsg));

        // Subscribe to topics after auth
        setTimeout(() => {
          const subMsg = buildOKXSubscribeMessage('orders', 'FUTURES');
          connection.ws?.send(JSON.stringify(subMsg));
          const subMsg2 = buildOKXSubscribeMessage('account');
          connection.ws?.send(JSON.stringify(subMsg2));
          const subMsg3 = buildOKXSubscribeMessage('positions', 'FUTURES');
          connection.ws?.send(JSON.stringify(subMsg3));
        }, 1000);
        break;
      }

      case 'bitget': {
        if (!credentials.passphrase) {
          console.error('[Bitget] Passphrase required');
          return;
        }
        const authMsg = buildBitgetAuthMessage(
          credentials.apiKey,
          credentials.apiSecret,
          credentials.passphrase
        );
        connection.ws.send(JSON.stringify(authMsg));
        break;
      }

      case 'gate': {
        const authMsg = buildGateAuthMessage(
          credentials.apiKey,
          credentials.apiSecret,
          'spot.orders'
        );
        connection.ws.send(JSON.stringify(authMsg));
        break;
      }

      case 'bingx': {
        const authMsg = buildBingXAuthMessage(
          credentials.apiKey,
          credentials.apiSecret
        );
        connection.ws.send(JSON.stringify(authMsg));
        break;
      }

      case 'blofin': {
        if (!credentials.passphrase) {
          console.error('[BloFin] Passphrase required');
          return;
        }
        const authMsg = buildBloFinAuthMessage(
          credentials.apiKey,
          credentials.apiSecret,
          credentials.passphrase
        );
        connection.ws.send(JSON.stringify(authMsg));
        break;
      }

      case 'kucoin': {
        // KuCoin uses token-based auth, already in URL
        // Subscribe to topics
        setTimeout(() => {
          const subMsg = buildKuCoinSubscribeMessage('/contractAccount/position');
          connection.ws?.send(JSON.stringify(subMsg));
        }, 1000);
        break;
      }

      case 'binance':
        // Binance uses listen key, already in URL
        // No additional auth needed
        this.updateStatus(exchange, 'authenticated');
        break;
    }
  }

  /**
   * Process user data from exchange
   */
  private processUserData(exchange: ExchangeId, data: unknown): void {
    // Parse orders
    const orders = parseOrder(exchange, data);
    for (const order of orders) {
      this.emitOrder(order);
    }

    // Parse balances
    const balances = parseBalance(exchange, data);
    if (balances.length > 0) {
      this.emitBalance(balances);
    }

    // Parse positions
    const positions = parsePosition(exchange, data);
    for (const position of positions) {
      this.emitPosition(position);
    }
  }

  // ==================== RECONNECTION ====================

  /**
   * Handle reconnection
   */
  private handleReconnect(exchange: ExchangeId): void {
    const connection = this.connections.get(exchange);
    const config = this.configs.get(exchange);
    
    if (!connection || !config) return;
    if (!config.autoReconnect && connection.reconnectAttempts > 0) return;

    if (connection.reconnectAttempts < this.maxReconnectAttempts) {
      // Exponential backoff
      const delay = Math.min(
        this.baseReconnectDelay * Math.pow(2, connection.reconnectAttempts),
        this.maxReconnectDelay
      );

      console.log(`[${exchange}] Reconnecting in ${delay}ms (attempt ${connection.reconnectAttempts + 1})`);

      connection.reconnectTimeout = setTimeout(() => {
        connection.reconnectAttempts++;
        this.connect(config);
      }, delay);
    } else {
      console.error(`[${exchange}] Max reconnection attempts reached`);
      this.updateStatus(exchange, 'error', 'Max reconnection attempts reached');
    }
  }

  // ==================== EVENT EMISSION ====================

  /**
   * Emit order event
   */
  private emitOrder(order: UnifiedOrder): void {
    // Cache order
    if (!this.orders.has(order.exchange)) {
      this.orders.set(order.exchange, new Map());
    }
    this.orders.get(order.exchange)?.set(order.id, order);

    // Emit event
    const event: UserDataEvent = {
      type: 'order',
      exchange: order.exchange,
      data: order,
      timestamp: Date.now(),
    };

    this.emitEvent(event);
  }

  /**
   * Emit balance event
   */
  private emitBalance(balances: UnifiedBalance[]): void {
    if (balances.length === 0) return;

    const exchange = balances[0].exchange;

    // Cache balances
    if (!this.balances.has(exchange)) {
      this.balances.set(exchange, new Map());
    }
    for (const balance of balances) {
      this.balances.get(exchange)?.set(balance.asset, balance);
    }

    // Emit event
    const event: UserDataEvent = {
      type: 'balance',
      exchange,
      data: balances,
      timestamp: Date.now(),
    };

    this.emitEvent(event);
  }

  /**
   * Emit position event
   */
  private emitPosition(position: UnifiedPosition): void {
    // Cache position
    if (!this.positions.has(position.exchange)) {
      this.positions.set(position.exchange, new Map());
    }
    this.positions.get(position.exchange)?.set(position.id, position);

    // Emit event
    const event: UserDataEvent = {
      type: 'position',
      exchange: position.exchange,
      data: position,
      timestamp: Date.now(),
    };

    this.emitEvent(event);
  }

  /**
   * Emit event to subscribers
   */
  private emitEvent(event: UserDataEvent): void {
    const subscribers = this.subscribers.get(event.type);
    if (subscribers) {
      subscribers.forEach(callback => {
        try {
          callback(event);
        } catch (error) {
          console.error('[UserData] Callback error:', error);
        }
      });
    }
  }

  /**
   * Update connection status
   */
  private updateStatus(
    exchange: ExchangeId,
    status: ConnectionStatus,
    message?: string
  ): void {
    const connection = this.connections.get(exchange);
    if (connection) {
      connection.status = status;
      if (message) {
        connection.lastError = message;
        connection.lastErrorTime = Date.now();
      }
    }

    // Notify status subscribers
    this.statusSubscribers.forEach(callback => {
      try {
        callback({
          exchange,
          status,
          message,
          timestamp: Date.now(),
        });
      } catch (error) {
        console.error('[UserData] Status callback error:', error);
      }
    });
  }

  // ==================== PUBLIC API ====================

  /**
   * Subscribe to user data events
   */
  subscribe(type: UserDataEventType, callback: UserDataCallback): () => void {
    if (!this.subscribers.has(type)) {
      this.subscribers.set(type, new Set());
    }
    this.subscribers.get(type)?.add(callback);

    // Return unsubscribe function
    return () => {
      this.subscribers.get(type)?.delete(callback);
    };
  }

  /**
   * Subscribe to connection status
   */
  subscribeStatus(callback: ConnectionStatusCallback): () => void {
    this.statusSubscribers.add(callback);
    return () => {
      this.statusSubscribers.delete(callback);
    };
  }

  /**
   * Subscribe to orders
   */
  onOrder(callback: (order: UnifiedOrder) => void): () => void {
    return this.subscribe('order', (event) => {
      callback(event.data as UnifiedOrder);
    });
  }

  /**
   * Subscribe to balance updates
   */
  onBalance(callback: (balances: UnifiedBalance[]) => void): () => void {
    return this.subscribe('balance', (event) => {
      callback(event.data as UnifiedBalance[]);
    });
  }

  /**
   * Subscribe to position updates
   */
  onPosition(callback: (position: UnifiedPosition) => void): () => void {
    return this.subscribe('position', (event) => {
      callback(event.data as UnifiedPosition);
    });
  }

  /**
   * Get cached orders
   */
  getOrders(exchange?: ExchangeId): UnifiedOrder[] {
    if (exchange) {
      return Array.from(this.orders.get(exchange)?.values() || []);
    }
    const all: UnifiedOrder[] = [];
    for (const orders of this.orders.values()) {
      all.push(...orders.values());
    }
    return all;
  }

  /**
   * Get cached balances
   */
  getBalances(exchange?: ExchangeId): UnifiedBalance[] {
    if (exchange) {
      return Array.from(this.balances.get(exchange)?.values() || []);
    }
    const all: UnifiedBalance[] = [];
    for (const balances of this.balances.values()) {
      all.push(...balances.values());
    }
    return all;
  }

  /**
   * Get cached positions
   */
  getPositions(exchange?: ExchangeId): UnifiedPosition[] {
    if (exchange) {
      return Array.from(this.positions.get(exchange)?.values() || []);
    }
    const all: UnifiedPosition[] = [];
    for (const positions of this.positions.values()) {
      all.push(...positions.values());
    }
    return all;
  }

  /**
   * Get connection status
   */
  getStatus(exchange: ExchangeId): ConnectionStatus {
    return this.connections.get(exchange)?.status || 'disconnected';
  }

  /**
   * Get all connection statuses
   */
  getAllStatuses(): Record<ExchangeId, ConnectionStatus> {
    const statuses: Partial<Record<ExchangeId, ConnectionStatus>> = {};
    
    for (const [exchange, connection] of this.connections) {
      statuses[exchange] = connection.status;
    }
    
    return statuses as Record<ExchangeId, ConnectionStatus>;
  }
}

// ==================== SINGLETON EXPORT ====================

export const userDataManager = UserDataWebSocketManager.getInstance();
