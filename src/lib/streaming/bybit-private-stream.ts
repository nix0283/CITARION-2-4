/**
 * Bybit Private WebSocket Stream
 * 
 * Implements real-time streaming for:
 * - Order updates
 * - Position updates
 * - Execution updates
 * - Wallet updates
 * 
 * Documentation: https://bybit-exchange.github.io/docs/v5/websocket/private
 * 
 * @module lib/streaming/bybit-private-stream
 */

import WebSocket from 'ws';
import * as crypto from 'crypto';
import { BaseUserStream } from './base-user-stream';
import type {
  StreamingConfig,
  StreamingCredentials,
  StreamOrder,
  StreamBalance,
  StreamPosition,
  StreamOrderUpdate,
  StreamBalanceUpdate,
  StreamPositionUpdate,
  StreamOrderStatus,
  StreamOrderType,
  StreamOrderSide,
  StreamPositionSide,
} from './types';

// ==================== BYBIT SPECIFIC TYPES ====================

interface BybitAuthMessage {
  op: 'auth';
  args: [string, number, string]; // [apiKey, expires, signature]
}

interface BybitSubscribeMessage {
  op: 'subscribe';
  args: string[]; // ['order', 'position', 'execution', 'wallet']
}

interface BybitPongMessage {
  op: 'pong';
}

interface BybitOrderMessage {
  topic: string;
  ts: number;
  type: string;
  data: Array<{
    category: string;
    orderId: string;
    orderLinkId: string;
    side: 'Buy' | 'Sell';
    price: string;
    qty: string;
    orderStatus: string;
    leavesQty: string;
    cumExecQty: string;
    cumExecFee: string;
    timeInForce: string;
    orderType: string;
    stopOrderType?: string;
    symbol: string;
    avgPrice?: string;
    createdTime: string;
    updatedTime: string;
    positionIdx?: number;
    reduceOnly?: boolean;
    closeOnTrigger?: boolean;
    triggerPrice?: string;
    takeProfit?: string;
    stopLoss?: string;
  }>;
}

interface BybitPositionMessage {
  topic: string;
  ts: number;
  type: string;
  data: Array<{
    category: string;
    positionIdx: number;
    riskId: number;
    symbol: string;
    side: 'Buy' | 'Sell';
    size: string;
    avgPrice: string;
    positionValue: string;
    entryPrice: string;
    liqPrice: string;
    bustPrice: string;
    markPrice: string;
    unrealisedPnl: string;
    takeProfit: string;
    stopLoss: string;
    trailingStop: string;
    positionStatus: string;
    leverage: string;
    createdTime: string;
    updatedTime: string;
    autoAddMargin: number;
    adlRankIndicator: number;
    positionMM: string;
    positionIM: string;
  }>;
}

interface BybitExecutionMessage {
  topic: string;
  ts: number;
  type: string;
  data: Array<{
    category: string;
    symbol: string;
    side: 'Buy' | 'Sell';
    price: string;
    qty: string;
    execFee: string;
    execId: string;
    orderId: string;
    orderLinkId: string;
    lastLiquidityInd: string;
    isMaker: boolean;
    execType: string;
    execTime: string;
  }>;
}

interface BybitWalletMessage {
  topic: string;
  ts: number;
  type: string;
  data: Array<{
    accountIMRate: string;
    accountMMRate: string;
    totalEquity: string;
    totalWalletBalance: string;
    totalMarginBalance: string;
    totalAvailableBalance: string;
    totalPerpUPL: string;
    totalInitialMargin: string;
    totalMaintenanceMargin: string;
    account: Array<{
      coins: Array<{
        coin: string;
        equity: string;
        usdValue: string;
        walletBalance: string;
        availableToWithdraw: string;
        bonus: string;
        cumRealisedPnl: string;
        locked: string;
        spotHedgingQty: string;
        interest: string;
      }>;
    }>;
  }>;
}

type BybitPrivateMessage = 
  | BybitOrderMessage 
  | BybitPositionMessage 
  | BybitExecutionMessage 
  | BybitWalletMessage;

// ==================== BYBIT PRIVATE STREAM ====================

export class BybitPrivateStream extends BaseUserStream {
  readonly exchangeId = 'bybit';
  
  // WebSocket connection
  private _ws: WebSocket | null = null;
  
  // API URLs
  private readonly _wsUrl: string;
  
  // Credentials
  private _apiKey: string = '';
  private _apiSecret: string = '';
  
  // Ping interval ID
  private _pingIntervalId?: ReturnType<typeof setInterval>;

  constructor(options?: { 
    testnet?: boolean;
    config?: Partial<StreamingConfig>;
  }) {
    super(options?.config);
    
    if (options?.testnet) {
      this._wsUrl = 'wss://stream-testnet.bybit.com/v5/private';
    } else {
      this._wsUrl = 'wss://stream.bybit.com/v5/private';
    }
  }

  // ==================== CONNECTION ====================

  protected async doConnect(credentials: StreamingCredentials): Promise<void> {
    this._apiKey = credentials.apiKey;
    this._apiSecret = credentials.apiSecret;
    
    await this.connectWebSocket();
  }

  protected async doDisconnect(): Promise<void> {
    // Clear ping interval
    if (this._pingIntervalId) {
      clearInterval(this._pingIntervalId);
      this._pingIntervalId = undefined;
    }
    
    // Close WebSocket
    if (this._ws) {
      this._ws.close();
      this._ws = null;
    }
    
    // Clear cache
    this.clearCache();
  }

  // ==================== WEBSOCKET ====================

  private async connectWebSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
      this._ws = new WebSocket(this._wsUrl);
      
      // Connection timeout
      const timeout = setTimeout(() => {
        if (this._ws && this._ws.readyState !== WebSocket.OPEN) {
          this._ws.terminate();
          reject(new Error('WebSocket connection timeout'));
        }
      }, this.config.connectionTimeout);
      
      this._ws.on('open', () => {
        clearTimeout(timeout);
        
        // Authenticate
        this.authenticate();
        
        // Subscribe to private channels
        this.subscribe();
        
        // Start ping interval (Bybit requires ping every 20 seconds)
        this.startPingInterval();
        
        console.log(`[Bybit] WebSocket connected`);
        resolve();
      });
      
      this._ws.on('message', (data: WebSocket.RawData) => {
        this.handleMessage(data);
      });
      
      this._ws.on('error', (error: Error) => {
        clearTimeout(timeout);
        this.emitError(error, 'websocket');
        reject(error);
      });
      
      this._ws.on('close', (code: number, reason: Buffer) => {
        console.log(`[Bybit] WebSocket closed: ${code} - ${reason.toString()}`);
        
        // Clear ping interval
        if (this._pingIntervalId) {
          clearInterval(this._pingIntervalId);
          this._pingIntervalId = undefined;
        }
        
        this.handleDisconnect();
      });
    });
  }

  // ==================== AUTHENTICATION ====================

  private authenticate(): void {
    const expires = Date.now() + 10000; // 10 seconds from now
    const signature = this.generateSignature(expires);
    
    const authMessage: BybitAuthMessage = {
      op: 'auth',
      args: [this._apiKey, expires, signature],
    };
    
    this._ws?.send(JSON.stringify(authMessage));
    console.log(`[Bybit] Sent auth message`);
  }

  private generateSignature(expires: number): string {
    const message = `GET/realtime${expires}`;
    return crypto
      .createHmac('sha256', this._apiSecret)
      .update(message)
      .digest('hex');
  }

  // ==================== SUBSCRIPTION ====================

  private subscribe(): void {
    const subscribeMessage: BybitSubscribeMessage = {
      op: 'subscribe',
      args: ['order', 'position', 'execution', 'wallet'],
    };
    
    this._ws?.send(JSON.stringify(subscribeMessage));
    console.log(`[Bybit] Subscribed to private channels`);
  }

  // ==================== PING ====================

  private startPingInterval(): void {
    this._pingIntervalId = setInterval(() => {
      if (this._ws && this._ws.readyState === WebSocket.OPEN) {
        const pongMessage: BybitPongMessage = { op: 'pong' };
        this._ws.send(JSON.stringify(pongMessage));
      }
    }, 20000); // Bybit requires ping every 20 seconds
  }

  protected sendPing(): void {
    // Bybit uses JSON ping, not WebSocket ping
    if (this._ws && this._ws.readyState === WebSocket.OPEN) {
      const pongMessage: BybitPongMessage = { op: 'pong' };
      this._ws.send(JSON.stringify(pongMessage));
    }
  }

  // ==================== MESSAGE HANDLING ====================

  private handleMessage(data: WebSocket.RawData): void {
    try {
      const message = JSON.parse(data.toString());
      
      // Handle pong response
      if (message.op === 'pong' || message.ret_msg === 'pong') {
        return;
      }
      
      // Handle auth response
      if (message.op === 'auth') {
        if (message.success) {
          console.log(`[Bybit] Authentication successful`);
        } else {
          this.emitError(new Error(`Authentication failed: ${message.ret_msg}`), 'auth');
        }
        return;
      }
      
      // Handle subscription response
      if (message.op === 'subscribe') {
        if (message.success) {
          console.log(`[Bybit] Subscription successful`);
        } else {
          this.emitError(new Error(`Subscription failed: ${message.ret_msg}`), 'subscribe');
        }
        return;
      }
      
      // Handle data messages
      if (message.topic) {
        this.handleDataMessage(message);
      }
    } catch (error) {
      this.emitError(error instanceof Error ? error : new Error('Message parse error'), 'message');
    }
  }

  private handleDataMessage(message: BybitPrivateMessage): void {
    const topic = message.topic;
    
    if (topic.includes('order')) {
      this.handleOrderMessage(message as BybitOrderMessage);
    } else if (topic.includes('position')) {
      this.handlePositionMessage(message as BybitPositionMessage);
    } else if (topic.includes('execution')) {
      this.handleExecutionMessage(message as BybitExecutionMessage);
    } else if (topic.includes('wallet')) {
      this.handleWalletMessage(message as BybitWalletMessage);
    }
  }

  private handleOrderMessage(message: BybitOrderMessage): void {
    for (const order of message.data) {
      const streamOrder: StreamOrder = {
        id: order.orderId,
        clientOrderId: order.orderLinkId,
        exchange: 'bybit',
        accountId: this._accountId,
        symbol: order.symbol,
        side: this.parseOrderSide(order.side),
        type: this.parseOrderType(order.orderType),
        status: this.parseOrderStatus(order.orderStatus),
        price: parseFloat(order.price),
        avgPrice: parseFloat(order.avgPrice || '0'),
        quantity: parseFloat(order.qty),
        filledQuantity: parseFloat(order.cumExecQty),
        remainingQuantity: parseFloat(order.leavesQty),
        stopPrice: parseFloat(order.triggerPrice || '0') || undefined,
        positionSide: order.positionIdx === 0 ? 'both' : order.positionIdx === 1 ? 'long' : 'short',
        reduceOnly: order.reduceOnly,
        timeInForce: order.timeInForce,
        createdAt: new Date(parseInt(order.createdTime)),
        updatedAt: new Date(parseInt(order.updatedTime)),
        fee: parseFloat(order.cumExecFee) || 0,
        feeCurrency: 'USDT',
        _raw: order,
      };
      
      const update: StreamOrderUpdate = {
        type: this.getOrderUpdateType(order.orderStatus),
        order: streamOrder,
        timestamp: new Date(message.ts),
        exchange: 'bybit',
        accountId: this._accountId,
      };
      
      this.emitOrder(update);
    }
  }

  private handlePositionMessage(message: BybitPositionMessage): void {
    for (const pos of message.data) {
      const position: StreamPosition = {
        id: `${pos.symbol}-${pos.side}`,
        exchange: 'bybit',
        accountId: this._accountId,
        symbol: pos.symbol,
        side: this.parsePositionSide(pos.side),
        quantity: parseFloat(pos.size),
        entryPrice: parseFloat(pos.entryPrice),
        markPrice: parseFloat(pos.markPrice),
        liquidationPrice: parseFloat(pos.liqPrice) || undefined,
        unrealizedPnl: parseFloat(pos.unrealisedPnl),
        realizedPnl: 0, // Not provided in this event
        leverage: parseFloat(pos.leverage),
        marginMode: 'cross', // Bybit uses cross by default for v5
        margin: parseFloat(pos.positionIM),
        stopLoss: parseFloat(pos.stopLoss) || undefined,
        takeProfit: parseFloat(pos.takeProfit) || undefined,
        createdAt: new Date(parseInt(pos.createdTime)),
        updatedAt: new Date(parseInt(pos.updatedTime)),
      };
      
      const positionUpdate: StreamPositionUpdate = {
        type: parseFloat(pos.size) === 0 ? 'close' : 'update',
        position,
        timestamp: new Date(message.ts),
        exchange: 'bybit',
        accountId: this._accountId,
      };
      
      this.emitPosition(positionUpdate);
    }
  }

  private handleExecutionMessage(message: BybitExecutionMessage): void {
    // Execution messages provide trade fills
    // We can use them to update order fill status
    for (const exec of message.data) {
      // Create order update from execution
      const streamOrder: StreamOrder = {
        id: exec.orderId,
        clientOrderId: exec.orderLinkId,
        exchange: 'bybit',
        accountId: this._accountId,
        symbol: exec.symbol,
        side: this.parseOrderSide(exec.side),
        type: 'market', // Executions are typically market orders
        status: 'filled',
        price: parseFloat(exec.price),
        avgPrice: parseFloat(exec.price),
        quantity: parseFloat(exec.qty),
        filledQuantity: parseFloat(exec.qty),
        remainingQuantity: 0,
        createdAt: new Date(parseInt(exec.execTime)),
        updatedAt: new Date(parseInt(exec.execTime)),
        fee: parseFloat(exec.execFee) || 0,
        feeCurrency: 'USDT',
        _raw: exec,
      };
      
      const update: StreamOrderUpdate = {
        type: 'fill',
        order: streamOrder,
        timestamp: new Date(message.ts),
        exchange: 'bybit',
        accountId: this._accountId,
      };
      
      this.emitOrder(update);
    }
  }

  private handleWalletMessage(message: BybitWalletMessage): void {
    for (const wallet of message.data) {
      const balances: StreamBalance[] = wallet.account.flatMap((acc) =>
        acc.coins.map((coin) => ({
          currency: coin.coin,
          total: parseFloat(coin.walletBalance),
          available: parseFloat(coin.availableToWithdraw),
          frozen: parseFloat(coin.locked),
          usdValue: parseFloat(coin.usdValue),
          exchange: 'bybit',
          accountId: this._accountId,
          updatedAt: new Date(message.ts),
        }))
      );
      
      if (balances.length > 0) {
        const balanceUpdate: StreamBalanceUpdate = {
          balances,
          totalEquity: parseFloat(wallet.totalEquity),
          availableMargin: parseFloat(wallet.totalAvailableBalance),
          timestamp: new Date(message.ts),
          exchange: 'bybit',
          accountId: this._accountId,
        };
        
        this.emitBalance(balanceUpdate);
      }
    }
  }

  // ==================== PARSERS ====================

  private parseOrderSide(side: 'Buy' | 'Sell'): StreamOrderSide {
    return side.toLowerCase() as StreamOrderSide;
  }

  private parseOrderType(type: string): StreamOrderType {
    const typeMap: Record<string, StreamOrderType> = {
      'Market': 'market',
      'Limit': 'limit',
      'Stop': 'stop_market',
      'StopLimit': 'stop_limit',
      'TakeProfit': 'take_profit',
      'TakeProfitLimit': 'take_profit',
    };
    return typeMap[type] || 'limit';
  }

  private parseOrderStatus(status: string): StreamOrderStatus {
    const statusMap: Record<string, StreamOrderStatus> = {
      'Created': 'open',
      'New': 'open',
      'PartiallyFilled': 'partial',
      'Filled': 'filled',
      'Cancelled': 'cancelled',
      'Rejected': 'rejected',
      'Deactivated': 'cancelled',
    };
    return statusMap[status] || 'open';
  }

  private parsePositionSide(side: 'Buy' | 'Sell'): StreamPositionSide {
    if (side === 'Buy') return 'long';
    return 'short';
  }

  private getOrderUpdateType(status: string): StreamOrderUpdate['type'] {
    if (status === 'Created' || status === 'New') return 'new';
    if (status === 'Cancelled' || status === 'Deactivated') return 'cancel';
    if (status === 'Filled') return 'fill';
    if (status === 'PartiallyFilled') return 'fill';
    return 'update';
  }
}

// ==================== EXPORT ====================

export default BybitPrivateStream;
