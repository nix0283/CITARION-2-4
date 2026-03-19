/**
 * Binance User Data Stream
 * 
 * Implements real-time streaming for:
 * - Order updates (ORDER_TRADE_UPDATE)
 * - Balance updates (ACCOUNT_UPDATE)
 * - Position updates (ACCOUNT_UPDATE)
 * 
 * Documentation: https://binance-docs.github.io/apidocs/futures/en/#user-data-streams
 * 
 * @module lib/streaming/binance-user-stream
 */

import WebSocket from 'ws';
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

// ==================== BINANCE SPECIFIC TYPES ====================

interface BinanceListenKeyResponse {
  listenKey: string;
}

interface BinanceOrderUpdate {
  e: 'ORDER_TRADE_UPDATE';  // Event type
  E: number;                 // Event time
  T: number;                 // Transaction time
  o: {
    s: string;               // Symbol
    c: string;               // Client order ID
    S: 'BUY' | 'SELL';       // Side
    o: string;               // Order type
    f: string;               // Time in force
    q: string;               // Original quantity
    p: string;               // Original price
    ap: string;              // Average price
    sp: string;              // Stop price
    x: string;               // Execution type
    X: string;               // Order status
    i: number;               // Order ID
    l: string;               // Last filled quantity
    z: string;               // Cumulative filled quantity
    L: string;               // Last filled price
    N: string;               // Commission asset
    n: string;               // Commission
    T: number;               // Trade time
    t: number;               // Trade ID
    r: string;               // Realized profit
    rp: string;              // Realized profit (alias)
    b: string;               // Bid volume (for iceberg)
    a: string;               // Ask volume (for iceberg)
    m: boolean;              // Is maker
    R: boolean;              // Is reduce only
    wt: string;              // Stop price working type
    ot: string;              // Original order type
    ps: 'LONG' | 'SHORT' | 'BOTH'; // Position side
    cp: boolean;             // Close position
    AP: string;              // Activation price
    cr: string;              // Callback rate
    pP: boolean;             // Ignore
    si: number;              // Ignore
    ss: number;              // Ignore
    V: string;               // Cumulative traded volume
  };
}

interface BinanceAccountUpdate {
  e: 'ACCOUNT_UPDATE';       // Event type
  E: number;                 // Event time
  T: number;                 // Transaction time
  a: {
    m: string;               // Margin reason
    B: Array<{
      a: string;             // Asset
      wb: string;            // Wallet balance
      cw: string;            // Cross wallet balance
      bc: string;            // Balance change (negative = withdrawal)
    }>;
    P: Array<{
      s: string;             // Symbol
      pa: string;            // Position amount
      ep: string;            // Entry price
      cr: string;            // Accumulated realized profit
      up: string;            // Unrealized profit
      mt: 'isolated' | 'cross'; // Margin type
      iw: string;            // Isolated wallet balance (if isolated)
      ps: 'LONG' | 'SHORT' | 'BOTH'; // Position side
    }>;
  };
}

interface BinanceMarginCall {
  e: 'MARGIN_CALL';
  E: number;
  cw: string;                // Cross wallet balance
  p: Array<{
    s: string;               // Symbol
    ps: string;              // Position side
    pa: string;              // Position amount
    mm: string;              // Margin required
    ep: string;              // Entry price
    mt: string;              // Margin type
  }>;
}

interface BinanceListenKeyExpired {
  e: 'listenKeyExpired';
  E: number;
}

type BinanceUserDataEvent = 
  | BinanceOrderUpdate 
  | BinanceAccountUpdate 
  | BinanceMarginCall
  | BinanceListenKeyExpired;

// ==================== BINANCE USER STREAM ====================

export class BinanceUserStream extends BaseUserStream {
  readonly exchangeId = 'binance';
  
  // WebSocket connection
  private _ws: WebSocket | null = null;
  private _listenKey: string = '';
  
  // API URLs
  private readonly _baseUrl: string;
  private readonly _wsUrl: string;
  
  // Credentials
  private _apiKey: string = '';
  private _apiSecret: string = '';

  constructor(options?: { 
    testnet?: boolean;
    config?: Partial<StreamingConfig>;
  }) {
    super(options?.config);
    
    if (options?.testnet) {
      this._baseUrl = 'https://testnet.binancefuture.com';
      this._wsUrl = 'wss://stream.binancefuture.com/ws';
    } else {
      this._baseUrl = 'https://fapi.binance.com';
      this._wsUrl = 'wss://fstream.binance.com/ws';
    }
  }

  // ==================== CONNECTION ====================

  protected async doConnect(credentials: StreamingCredentials): Promise<void> {
    this._apiKey = credentials.apiKey;
    this._apiSecret = credentials.apiSecret;
    
    // 1. Get listen key
    this._listenKey = await this.createListenKey();
    
    // 2. Connect WebSocket
    await this.connectWebSocket();
    
    // 3. Start listen key refresh (every 30 minutes)
    this.startListenKeyRefresh();
  }

  protected async doDisconnect(): Promise<void> {
    // Close WebSocket
    if (this._ws) {
      this._ws.close();
      this._ws = null;
    }
    
    // Delete listen key
    if (this._listenKey) {
      try {
        await this.deleteListenKey();
      } catch (error) {
        // Ignore - we're disconnecting anyway
      }
      this._listenKey = '';
    }
    
    // Clear cache
    this.clearCache();
  }

  // ==================== LISTEN KEY MANAGEMENT ====================

  private async createListenKey(): Promise<string> {
    const response = await fetch(`${this._baseUrl}/fapi/v1/listenKey`, {
      method: 'POST',
      headers: {
        'X-MBX-APIKEY': this._apiKey,
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to create listen key: ${JSON.stringify(error)}`);
    }
    
    const data = await response.json() as BinanceListenKeyResponse;
    return data.listenKey;
  }

  private async keepAliveListenKey(): Promise<void> {
    const response = await fetch(`${this._baseUrl}/fapi/v1/listenKey`, {
      method: 'PUT',
      headers: {
        'X-MBX-APIKEY': this._apiKey,
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to keep alive listen key: ${JSON.stringify(error)}`);
    }
  }

  private async deleteListenKey(): Promise<void> {
    const response = await fetch(`${this._baseUrl}/fapi/v1/listenKey`, {
      method: 'DELETE',
      headers: {
        'X-MBX-APIKEY': this._apiKey,
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to delete listen key: ${JSON.stringify(error)}`);
    }
  }

  private startListenKeyRefresh(): void {
    if (this._listenKeyRefreshTimer) {
      clearInterval(this._listenKeyRefreshTimer);
    }
    
    this._listenKeyRefreshTimer = setInterval(async () => {
      if (this._state === 'connected' && this._listenKey) {
        try {
          await this.keepAliveListenKey();
        } catch (error) {
          this.emitError(error instanceof Error ? error : new Error('Listen key refresh failed'), 'listenKey');
        }
      }
    }, this.config.listenKeyRefreshInterval);
  }

  // ==================== WEBSOCKET ====================

  private async connectWebSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
      const url = `${this._wsUrl}/${this._listenKey}`;
      
      this._ws = new WebSocket(url);
      
      // Connection timeout
      const timeout = setTimeout(() => {
        if (this._ws && this._ws.readyState !== WebSocket.OPEN) {
          this._ws.terminate();
          reject(new Error('WebSocket connection timeout'));
        }
      }, this.config.connectionTimeout);
      
      this._ws.on('open', () => {
        clearTimeout(timeout);
        console.log(`[Binance] WebSocket connected`);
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
        console.log(`[Binance] WebSocket closed: ${code} - ${reason.toString()}`);
        this.handleDisconnect();
      });
    });
  }

  // ==================== MESSAGE HANDLING ====================

  private handleMessage(data: WebSocket.RawData): void {
    try {
      const message = JSON.parse(data.toString()) as BinanceUserDataEvent;
      
      switch (message.e) {
        case 'ORDER_TRADE_UPDATE':
          this.handleOrderUpdate(message);
          break;
          
        case 'ACCOUNT_UPDATE':
          this.handleAccountUpdate(message);
          break;
          
        case 'MARGIN_CALL':
          this.handleMarginCall(message);
          break;
          
        case 'listenKeyExpired':
          this.handleListenKeyExpired();
          break;
          
        default:
          // Unknown event type - log for debugging
          console.debug(`[Binance] Unknown event:`, message);
      }
    } catch (error) {
      this.emitError(error instanceof Error ? error : new Error('Message parse error'), 'message');
    }
  }

  private handleOrderUpdate(event: BinanceOrderUpdate): void {
    const o = event.o;
    
    const order: StreamOrder = {
      id: String(o.i),
      clientOrderId: o.c,
      exchange: 'binance',
      accountId: this._accountId,
      symbol: o.s,
      side: this.parseOrderSide(o.S),
      type: this.parseOrderType(o.o),
      status: this.parseOrderStatus(o.X),
      price: parseFloat(o.p) || parseFloat(o.ap),
      avgPrice: parseFloat(o.ap),
      quantity: parseFloat(o.q),
      filledQuantity: parseFloat(o.z),
      remainingQuantity: parseFloat(o.q) - parseFloat(o.z),
      stopPrice: parseFloat(o.sp) || undefined,
      leverage: 1, // Not provided in order update
      positionSide: this.parsePositionSide(o.ps),
      reduceOnly: o.R,
      timeInForce: o.f,
      createdAt: new Date(event.T || event.E),
      updatedAt: new Date(event.T || event.E),
      fee: parseFloat(o.n) || 0,
      feeCurrency: o.N || 'USDT',
      realizedPnl: parseFloat(o.r || o.rp) || undefined,
      _raw: event,
    };
    
    const update: StreamOrderUpdate = {
      type: this.getOrderUpdateType(o.x, o.X),
      order,
      timestamp: new Date(event.E),
      exchange: 'binance',
      accountId: this._accountId,
    };
    
    this.emitOrder(update);
  }

  private handleAccountUpdate(event: BinanceAccountUpdate): void {
    const a = event.a;
    const timestamp = new Date(event.E);
    
    // Handle balance updates
    const balances: StreamBalance[] = a.B.map((b) => ({
      currency: b.a,
      total: parseFloat(b.wb),
      available: parseFloat(b.cw),
      frozen: parseFloat(b.wb) - parseFloat(b.cw),
      usdValue: undefined, // Not provided
      exchange: 'binance',
      accountId: this._accountId,
      updatedAt: timestamp,
    }));
    
    if (balances.length > 0) {
      const balanceUpdate: StreamBalanceUpdate = {
        balances,
        totalEquity: balances.reduce((sum, b) => sum + b.total, 0),
        availableMargin: balances.reduce((sum, b) => sum + b.available, 0),
        timestamp,
        exchange: 'binance',
        accountId: this._accountId,
      };
      
      this.emitBalance(balanceUpdate);
    }
    
    // Handle position updates
    for (const p of a.P) {
      const position: StreamPosition = {
        id: `${p.s}-${p.ps}`,
        exchange: 'binance',
        accountId: this._accountId,
        symbol: p.s,
        side: this.parsePositionSide(p.ps),
        quantity: parseFloat(p.pa),
        entryPrice: parseFloat(p.ep),
        markPrice: 0, // Not provided in account update
        unrealizedPnl: parseFloat(p.up),
        realizedPnl: parseFloat(p.cr),
        leverage: 1, // Not provided
        marginMode: p.mt === 'isolated' ? 'isolated' : 'cross',
        margin: parseFloat(p.iw) || 0,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      
      const positionUpdate: StreamPositionUpdate = {
        type: parseFloat(p.pa) === 0 ? 'close' : 'update',
        position,
        timestamp,
        exchange: 'binance',
        accountId: this._accountId,
      };
      
      this.emitPosition(positionUpdate);
    }
  }

  private handleMarginCall(event: BinanceMarginCall): void {
    // Emit as error for now - could be a separate event type
    this.emitError(new Error(`Margin call received. Cross wallet: ${event.cw}`), 'marginCall');
  }

  private async handleListenKeyExpired(): Promise<void> {
    console.log(`[Binance] Listen key expired`);
    
    this.emitError(new Error('Listen key expired'), 'listenKey');
    
    // Close current connection
    if (this._ws) {
      this._ws.close();
      this._ws = null;
    }
    
    // Get new listen key and reconnect
    try {
      this._listenKey = await this.createListenKey();
      await this.connectWebSocket();
    } catch (error) {
      this.emitError(error instanceof Error ? error : new Error('Listen key renewal failed'), 'listenKey');
      this.handleDisconnect();
    }
  }

  // ==================== PARSERS ====================

  private parseOrderSide(side: 'BUY' | 'SELL'): StreamOrderSide {
    return side.toLowerCase() as StreamOrderSide;
  }

  private parseOrderType(type: string): StreamOrderType {
    const typeMap: Record<string, StreamOrderType> = {
      'LIMIT': 'limit',
      'MARKET': 'market',
      'STOP': 'stop_market',
      'STOP_MARKET': 'stop_market',
      'TAKE_PROFIT': 'take_profit',
      'TAKE_PROFIT_MARKET': 'take_profit',
      'TRAILING_STOP_MARKET': 'trailing_stop',
    };
    return typeMap[type] || 'limit';
  }

  private parseOrderStatus(status: string): StreamOrderStatus {
    const statusMap: Record<string, StreamOrderStatus> = {
      'NEW': 'open',
      'PARTIALLY_FILLED': 'partial',
      'FILLED': 'filled',
      'CANCELED': 'cancelled',
      'EXPIRED': 'expired',
      'NEW_INSURANCE': 'rejected', // Liquidation
      'NEW_ADL': 'rejected', // Auto-deleverage
    };
    return statusMap[status] || 'open';
  }

  private parsePositionSide(side: 'LONG' | 'SHORT' | 'BOTH'): StreamPositionSide {
    return side.toLowerCase() as StreamPositionSide;
  }

  private getOrderUpdateType(
    executionType: string, 
    orderStatus: string
  ): StreamOrderUpdate['type'] {
    if (orderStatus === 'NEW') return 'new';
    if (orderStatus === 'CANCELED') return 'cancel';
    if (orderStatus === 'FILLED') return 'fill';
    if (orderStatus === 'EXPIRED') return 'cancel';
    if (orderStatus === 'PARTIALLY_FILLED') return 'fill';
    return 'update';
  }

  // ==================== PING ====================

  protected sendPing(): void {
    if (this._ws && this._ws.readyState === WebSocket.OPEN) {
      this._ws.ping();
    }
  }
}

// ==================== EXPORT ====================

export default BinanceUserStream;
