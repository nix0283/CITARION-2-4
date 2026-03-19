/**
 * CCXT Unified Client
 * 
 * Wraps CCXT exchange clients to provide:
 * - Unified interface matching BaseExchangeClient
 * - Circuit breaker integration
 * - Rate limiting with our infrastructure
 * - Error mapping to our types
 * - Connection pooling compatibility
 * 
 * Usage:
 * const client = new CCXTUnifiedClient('gate', credentials);
 * const balance = await client.getAccountInfo();
 * 
 * Tier 2 Exchanges (via CCXT):
 * - Gate.io
 * - MEXC
 * - Hyperliquid
 * - Blofin
 * - KuCoin
 * - Any CCXT-supported exchange
 */

import ccxt, { Exchange, Market, Balance as CCXTBalance, Order as CCXTOrder, Trade, Ticker as CCXTTicker, OHLCV, Position as CCXTPosition } from 'ccxt';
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
  ExchangeError,
  OpenOrder,
  OrderHistoryItem,
  BalanceHistoryItem,
  BalanceHistoryParams,
  MarkPrice,
  OpenInterest,
} from './types';
import { circuitBreakerManager, ExchangeCircuitBreaker } from './exchange-circuit-breaker';

// ==================== TYPE MAPPINGS ====================

/**
 * CCXT exchange ID to our exchange ID mapping
 */
const CCXT_TO_OUR_EXCHANGE_ID: Record<string, AllExchangeId> = {
  'gate': 'gate',
  'gateio': 'gate',
  'mexc': 'mexc',
  'hyperliquid': 'hyperliquid',
  'blofin': 'blofin',
  'kucoin': 'kucoin',
  'binance': 'binance',
  'bybit': 'bybit',
  'okx': 'okx',
  'bitget': 'bitget',
  'bingx': 'bingx',
  'huobi': 'huobi',
  'bitmex': 'bitmex',
  'coinbase': 'coinbase',
  'aster': 'aster',
};

/**
 * Our exchange ID to CCXT exchange ID mapping
 */
const OUR_TO_CCXT_EXCHANGE_ID: Record<AllExchangeId, string> = {
  'binance': 'binance',
  'bybit': 'bybit',
  'okx': 'okx',
  'bitget': 'bitget',
  'bingx': 'bingx',
  'kucoin': 'kucoin',
  'coinbase': 'coinbase',
  'huobi': 'huobi',
  'hyperliquid': 'hyperliquid',
  'bitmex': 'bitmex',
  'blofin': 'blofin',
  'aster': 'aster', // May need special handling
  'gate': 'gate',
  'mexc': 'mexc',
};

/**
 * CCXT error codes to our error types mapping
 */
const CCXT_ERROR_MAPPING: Record<string, string> = {
  'InsufficientFunds': 'INSUFFICIENT_BALANCE',
  'InvalidOrder': 'INVALID_ORDER',
  'OrderNotFound': 'ORDER_NOT_FOUND',
  'OrderImmediatelyFillable': 'ORDER_NOT_FOUND',
  'OrderNotCached': 'ORDER_NOT_FOUND',
  'RateLimitExceeded': 'RATE_LIMIT_EXCEEDED',
  'ExchangeNotAvailable': 'SERVICE_UNAVAILABLE',
  'OnMaintenance': 'SERVICE_UNAVAILABLE',
  'DDoSProtection': 'SERVICE_UNAVAILABLE',
  'NetworkError': 'NETWORK_ERROR',
  'RequestTimeout': 'NETWORK_ERROR',
  'ExchangeError': 'EXCHANGE_ERROR',
  'AuthenticationError': 'API_KEY_INVALID',
  'InvalidNonce': 'TIMESTAMP_EXPIRED',
  'BadSymbol': 'INVALID_SYMBOL',
  'BadResponse': 'EXCHANGE_ERROR',
  'NullResponse': 'EXCHANGE_ERROR',
  'ArgumentsRequired': 'INVALID_ORDER',
  'BadRequest': 'INVALID_ORDER',
  'BadStatusCode': 'SERVICE_UNAVAILABLE',
};

// ==================== CCXT CLIENT CONFIG ====================

interface CCXTClientConfig {
  /** Enable rate limiting (CCXT built-in) */
  enableRateLimit?: boolean;
  /** Default timeout for requests */
  timeout?: number;
  /** Sandbox/testnet mode */
  sandbox?: boolean;
  /** Additional options passed to CCXT */
  options?: Record<string, unknown>;
}

// =================--- CCXT UNIFIED CLIENT -------------------//

export class CCXTUnifiedClient extends BaseExchangeClient {
  private ccxtExchange: Exchange;
  private ccxtExchangeId: string;
  private clientConfig: CCXTClientConfig;
  private exchangeCapabilities: Map<string, boolean> = new Map();

  constructor(
    exchangeId: AllExchangeId,
    credentials: ApiCredentials,
    marketType: MarketType = 'futures',
    testnet: boolean = false,
    tradingMode?: TradingMode,
    config?: CCXTClientConfig
  ) {
    super(exchangeId, credentials, marketType, testnet, tradingMode);

    this.ccxtExchangeId = OUR_TO_CCXT_EXCHANGE_ID[exchangeId] || exchangeId;
    this.clientConfig = {
      enableRateLimit: true,
      timeout: 30000,
      sandbox: testnet,
      ...config,
    };

    // Initialize CCXT exchange
    this.ccxtExchange = this.createCCXTExchange();
    
    // Load markets on initialization
    this.loadMarkets().catch(err => {
      console.error(`[CCXT] Failed to load markets for ${exchangeId}:`, err.message);
    });
  }

  // ==================== CCXT EXCHANGE CREATION ====================

  /**
   * Create CCXT exchange instance
   */
  private createCCXTExchange(): Exchange {
    const ExchangeClass = ccxt[this.ccxtExchangeId as keyof typeof ccxt] as typeof Exchange;
    
    if (!ExchangeClass) {
      throw new Error(`CCXT does not support exchange: ${this.ccxtExchangeId}`);
    }

    const config: Record<string, unknown> = {
      apiKey: this.credentials.apiKey,
      secret: this.credentials.apiSecret,
      password: this.credentials.passphrase,
      enableRateLimit: this.clientConfig.enableRateLimit,
      timeout: this.clientConfig.timeout,
      sandbox: this.clientConfig.sandbox,
      options: {
        ...this.clientConfig.options,
        defaultType: this.getDefaultType(),
      },
    };

    // Hyperliquid special handling
    if (this.exchangeId === 'hyperliquid') {
      (config.options as Record<string, unknown>)['walletAddress'] = this.credentials.walletAddress;
      (config.options as Record<string, unknown>)['privateKey'] = this.credentials.walletPrivateKey;
    }

    return new ExchangeClass(config);
  }

  /**
   * Get default market type for CCXT
   */
  private getDefaultType(): 'spot' | 'future' | 'swap' {
    switch (this.marketType) {
      case 'spot':
        return 'spot';
      case 'futures':
        return 'swap'; // Perpetual futures
      case 'inverse':
        return 'future';
      default:
        return 'swap';
    }
  }

  /**
   * Load markets from exchange
   */
  private async loadMarkets(): Promise<void> {
    try {
      await this.ccxtExchange.loadMarkets();
    } catch (error) {
      console.error(`[CCXT] Error loading markets:`, error);
      throw error;
    }
  }

  // ==================== ABSTRACT METHOD IMPLEMENTATIONS ====================

  async createOrder(params: CreateOrderParams): Promise<OrderResult> {
    try {
      // Check circuit breaker
      if (!this.circuitBreaker.canExecute()) {
        return {
          success: false,
          error: 'Circuit breaker is open',
          errorCode: 'CIRCUIT_BREAKER_OPEN',
        };
      }

      const symbol = this.formatSymbol(params.symbol);
      const type = this.mapOrderType(params.type);
      const side = params.side.toUpperCase();
      const amount = params.quantity;

      const orderParams: Record<string, unknown> = {};
      
      // Add price for limit orders
      if (params.type === 'limit' && params.price) {
        orderParams.price = params.price;
      }

      // Add stop price for stop orders
      if ((params.type === 'stop_market' || params.type === 'stop_limit') && params.stopPrice) {
        orderParams.stopPrice = params.stopPrice;
        orderParams.triggerPrice = params.stopPrice;
      }

      // Add reduce only
      if (params.reduceOnly) {
        orderParams.reduceOnly = params.reduceOnly;
      }

      // Add position side for hedge mode
      if (params.positionSide && params.positionSide !== 'both') {
        orderParams.posSide = params.positionSide.toUpperCase();
      }

      // Add client order ID
      if (params.clientOrderId) {
        orderParams.clientOrderId = params.clientOrderId;
      }

      // Add time in force
      if (params.timeInForce) {
        orderParams.timeInForce = params.timeInForce;
      }

      // Add leverage if specified (some exchanges require this on order)
      if (params.leverage) {
        orderParams.leverage = params.leverage;
      }

      const order = await this.ccxtExchange.createOrder(
        symbol,
        type,
        side,
        amount,
        params.price,
        orderParams
      );

      this.circuitBreaker.recordSuccess();

      return {
        success: true,
        order: this.mapCCXTOrder(order),
      };
    } catch (error) {
      this.circuitBreaker.recordFailure();
      return this.handleOrderError(error);
    }
  }

  async cancelOrder(params: CancelOrderParams): Promise<OrderResult> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        return {
          success: false,
          error: 'Circuit breaker is open',
          errorCode: 'CIRCUIT_BREAKER_OPEN',
        };
      }

      const symbol = params.symbol ? this.formatSymbol(params.symbol) : undefined;
      const orderId = params.orderId || params.clientOrderId || '';

      const result = await this.ccxtExchange.cancelOrder(orderId, symbol);

      this.circuitBreaker.recordSuccess();

      return {
        success: true,
        order: result ? this.mapCCXTOrder(result) : undefined,
      };
    } catch (error) {
      this.circuitBreaker.recordFailure();
      return this.handleOrderError(error);
    }
  }

  async closePosition(params: ClosePositionParams): Promise<OrderResult> {
    try {
      const position = await this.getPosition(params.symbol);
      if (!position) {
        return { success: false, error: 'Position not found' };
      }

      const closeSide = position.side === 'long' ? 'sell' : 'buy';
      const quantity = params.quantity || position.quantity;

      return this.createOrder({
        symbol: params.symbol,
        side: closeSide as OrderSide,
        type: 'market',
        quantity,
        positionSide: position.side,
        reduceOnly: true,
      });
    } catch (error) {
      return this.handleOrderError(error);
    }
  }

  async getPosition(symbol: string): Promise<Position | null> {
    const positions = await this.getPositions();
    const formattedSymbol = this.formatSymbol(symbol);
    return positions.find(p => p.symbol === formattedSymbol) || null;
  }

  async getPositions(): Promise<Position[]> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        return [];
      }

      // For futures, fetch positions
      if (this.marketType !== 'spot') {
        const positions = await this.ccxtExchange.fetchPositions();
        
        this.circuitBreaker.recordSuccess();

        return positions
          .filter(p => {
            const contracts = p.contracts ?? 0;
            const contractSize = p.contractSize ?? 0;
            return (typeof contracts === 'number' ? contracts : parseFloat(String(contracts))) !== 0 || 
                   (typeof contractSize === 'number' ? contractSize : parseFloat(String(contractSize))) !== 0;
          })
          .map(p => this.mapCCXTPosition(p));
      }

      return [];
    } catch (error) {
      this.circuitBreaker.recordFailure();
      console.error(`[CCXT] Error fetching positions:`, error);
      return [];
    }
  }

  async getAccountInfo(): Promise<AccountInfo> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        throw new Error('Circuit breaker is open');
      }

      const balance = await this.ccxtExchange.fetchBalance();

      this.circuitBreaker.recordSuccess();

      const balances: Balance[] = [];
      let totalEquity = 0;
      let availableMargin = 0;

      if (balance) {
        for (const [currency, data] of Object.entries(balance)) {
          if (typeof data === 'object' && data !== null && 'total' in data) {
            const total = (data as CCXTBalance).total || 0;
            const free = (data as CCXTBalance).free || 0;
            const used = (data as CCXTBalance).used || 0;

            if (total > 0) {
              balances.push({
                currency,
                total,
                available: free,
                frozen: used,
                isDemo: this.isTestnet(),
              });
              totalEquity += total; // Simplified - should use USD value
            }
          }
        }

        // Get total equity from CCXT if available
        if ('info' in balance) {
          const info = balance.info as Record<string, unknown>;
          if (info.totalEquity) {
            totalEquity = parseFloat(info.totalEquity as string);
          }
          if (info.availableBalance) {
            availableMargin = parseFloat(info.availableBalance as string);
          }
        }
      }

      return {
        exchange: this.exchangeId,
        balances,
        totalEquity,
        availableMargin,
        marginUsed: totalEquity - availableMargin,
        unrealizedPnl: 0, // Would need to fetch positions
        isDemo: this.isTestnet(),
      };
    } catch (error) {
      this.circuitBreaker.recordFailure();
      throw this.mapCCXTError(error);
    }
  }

  async getTicker(symbol: string): Promise<Ticker> {
    try {
      const formattedSymbol = this.formatSymbol(symbol);
      const ticker = await this.ccxtExchange.fetchTicker(formattedSymbol);

      return {
        symbol: ticker.symbol,
        exchange: this.exchangeId,
        bid: ticker.bid || 0,
        ask: ticker.ask || 0,
        last: ticker.last || 0,
        high24h: ticker.high || 0,
        low24h: ticker.low || 0,
        volume24h: ticker.baseVolume || 0,
        change24h: ticker.change || 0,
        changePercent24h: ticker.percentage || 0,
        timestamp: new Date(ticker.timestamp || Date.now()),
      };
    } catch (error) {
      throw this.mapCCXTError(error);
    }
  }

  async getFundingRate(symbol: string): Promise<FundingRate> {
    try {
      const formattedSymbol = this.formatSymbol(symbol);
      
      // Check if exchange supports funding rate
      if (!this.ccxtExchange.has['fetchFundingRate']) {
        throw new Error(`${this.exchangeId} does not support funding rate`);
      }

      const fundingRate = await this.ccxtExchange.fetchFundingRate(formattedSymbol);

      return {
        symbol: fundingRate.symbol,
        exchange: this.exchangeId,
        rate: fundingRate.fundingRate || 0,
        nextFundingTime: new Date(fundingRate.fundingTimestamp || Date.now() + 8 * 60 * 60 * 1000),
        markPrice: fundingRate.markPrice || 0,
        indexPrice: fundingRate.indexPrice,
        timestamp: new Date(fundingRate.timestamp || Date.now()),
      };
    } catch (error) {
      throw this.mapCCXTError(error);
    }
  }

  async getOrderbook(symbol: string, depth: number = 100): Promise<Orderbook> {
    try {
      const formattedSymbol = this.formatSymbol(symbol);
      const orderbook = await this.ccxtExchange.fetchOrderBook(formattedSymbol, depth);

      const bids: OrderbookEntry[] = (orderbook.bids || []).map(([price, qty]) => ({
        price: Number(price),
        quantity: Number(qty),
      }));

      const asks: OrderbookEntry[] = (orderbook.asks || []).map(([price, qty]) => ({
        price: Number(price),
        quantity: Number(qty),
      }));

      return {
        symbol: formattedSymbol,
        exchange: this.exchangeId,
        bids: bids.sort((a, b) => b.price - a.price),
        asks: asks.sort((a, b) => a.price - b.price),
        timestamp: new Date(orderbook.timestamp || Date.now()),
      };
    } catch (error) {
      throw this.mapCCXTError(error);
    }
  }

  async setLeverage(params: SetLeverageParams): Promise<{ success: boolean; leverage: number }> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        throw new Error('Circuit breaker is open');
      }

      const symbol = this.formatSymbol(params.symbol);

      // Check if exchange supports setLeverage
      if (this.ccxtExchange.has['setLeverage']) {
        await this.ccxtExchange.setLeverage(params.leverage, symbol);
      }

      // Set margin mode if specified
      if (params.marginMode && this.ccxtExchange.has['setMarginMode']) {
        await this.ccxtExchange.setMarginMode(params.marginMode, symbol);
      }

      this.circuitBreaker.recordSuccess();

      return { success: true, leverage: params.leverage };
    } catch (error) {
      this.circuitBreaker.recordFailure();
      throw this.mapCCXTError(error);
    }
  }

  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      // Try to fetch server time or ping
      if (this.ccxtExchange.has['fetchTime']) {
        await this.ccxtExchange.fetchTime();
      } else {
        // Try to fetch balance as a connection test
        await this.ccxtExchange.fetchBalance();
      }

      return {
        success: true,
        message: this.isTestnet() ? 'Testnet connection successful' : 'Connection successful',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Connection failed',
      };
    }
  }

  async getFuturesPositions(): Promise<import('../position-sync-service').ExchangePosition[]> {
    const positions = await this.getPositions();
    return positions
      .filter(p => p.quantity > 0)
      .map(p => ({
        symbol: p.symbol,
        direction: p.side === 'long' ? 'LONG' as const : 'SHORT' as const,
        size: p.quantity,
        entryPrice: p.entryPrice,
        markPrice: p.markPrice,
        unrealizedPnl: p.unrealizedPnl,
        leverage: p.leverage,
        marginMode: p.marginMode ? (p.marginMode.toUpperCase() as 'ISOLATED' | 'CROSS') : undefined,
        liquidationPrice: p.liquidationPrice,
        updatedAt: p.updatedAt,
      }));
  }

  async getSpotPositions(): Promise<import('../position-sync-service').ExchangePosition[]> {
    const accountInfo = await this.getAccountInfo();
    const positions: import('../position-sync-service').ExchangePosition[] = [];

    for (const balance of accountInfo.balances) {
      if (balance.total > 0 && balance.currency !== 'USDT') {
        positions.push({
          symbol: `${balance.currency}/USDT`,
          direction: 'LONG',
          size: balance.total,
          entryPrice: 0,
          markPrice: 0,
          unrealizedPnl: 0,
          leverage: 1,
          updatedAt: new Date(),
        });
      }
    }

    return positions;
  }

  async getMarkPrice(symbol: string): Promise<MarkPrice> {
    try {
      const formattedSymbol = this.formatSymbol(symbol);

      // Try to fetch mark price
      if (this.ccxtExchange.has['fetchMarkPrice']) {
        const markPrice = await this.ccxtExchange.fetchMarkPrice(formattedSymbol);
        return {
          symbol: formattedSymbol,
          exchange: this.exchangeId,
          markPrice: markPrice.markPrice || 0,
          indexPrice: markPrice.indexPrice || 0,
          timestamp: new Date(markPrice.timestamp || Date.now()),
        };
      }

      // Fallback to ticker last price
      const ticker = await this.getTicker(symbol);
      return {
        symbol: formattedSymbol,
        exchange: this.exchangeId,
        markPrice: ticker.last,
        indexPrice: ticker.last,
        timestamp: new Date(),
      };
    } catch (error) {
      throw this.mapCCXTError(error);
    }
  }

  async getOpenOrders(symbol?: string): Promise<OpenOrder[]> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        return [];
      }

      const formattedSymbol = symbol ? this.formatSymbol(symbol) : undefined;
      const orders = await this.ccxtExchange.fetchOpenOrders(formattedSymbol);

      this.circuitBreaker.recordSuccess();

      return orders.map(o => {
        const order = this.mapCCXTOrder(o);
        const oExtra = o as unknown as Record<string, unknown>;
        return {
          ...order,
          takeProfitPrice: oExtra.takeProfit as number | undefined,
          stopLossPrice: oExtra.stopLoss as number | undefined,
          activatePrice: undefined,
          priceRate: undefined,
        } as OpenOrder;
      });
    } catch (error) {
      this.circuitBreaker.recordFailure();
      console.error(`[CCXT] Error fetching open orders:`, error);
      return [];
    }
  }

  async getOrderHistory(
    symbol?: string,
    limit: number = 100,
    startTime?: Date,
    endTime?: Date
  ): Promise<OrderHistoryItem[]> {
    try {
      if (!this.circuitBreaker.canExecute()) {
        return [];
      }

      const formattedSymbol = symbol ? this.formatSymbol(symbol) : undefined;
      const params: Record<string, unknown> = { limit };
      
      if (startTime) params.since = startTime.getTime();
      if (endTime) params.until = endTime.getTime();

      const orders = await this.ccxtExchange.fetchOrders(formattedSymbol, undefined, limit, params);

      this.circuitBreaker.recordSuccess();

      return orders.map(o => ({
        id: o.id,
        clientOrderId: o.clientOrderId,
        exchange: this.exchangeId,
        symbol: o.symbol,
        side: o.side as 'buy' | 'sell',
        type: o.type as 'market' | 'limit' | 'stop_market' | 'stop_limit',
        status: this.mapOrderStatus(String(o.status)),
        price: o.price || 0,
        avgPrice: o.average || 0,
        quantity: o.amount,
        filledQuantity: o.filled || 0,
        remainingQuantity: o.remaining || 0,
        fee: o.fee?.cost || 0,
        feeCurrency: o.fee?.currency || 'USDT',
        realizedPnl: undefined,
        createdAt: new Date(o.timestamp || Date.now()),
        updatedAt: new Date(o.lastUpdateTimestamp || o.timestamp || Date.now()),
        reduceOnly: o.reduceOnly,
        positionSide: undefined,
        stopPrice: o.stopPrice,
        timeInForce: o.timeInForce,
        isDemo: this.isTestnet(),
      }));
    } catch (error) {
      this.circuitBreaker.recordFailure();
      console.error(`[CCXT] Error fetching order history:`, error);
      return [];
    }
  }

  async getBalanceHistory(params?: BalanceHistoryParams): Promise<BalanceHistoryItem[]> {
    // CCXT doesn't standardize balance history
    // Most exchanges require specific API calls not covered by CCXT
    return [];
  }

  async getOpenInterest(symbol: string): Promise<OpenInterest> {
    try {
      const formattedSymbol = this.formatSymbol(symbol);

      // Check if exchange supports open interest
      if (!this.ccxtExchange.has['fetchOpenInterest']) {
        throw new Error(`${this.exchangeId} does not support open interest`);
      }

      const openInterest = await this.ccxtExchange.fetchOpenInterest(formattedSymbol);

      return {
        symbol: formattedSymbol,
        exchange: this.exchangeId,
        openInterest: openInterest.openInterestAmount || 0,
        openInterestUsd: openInterest.openInterestValue || undefined,
        timestamp: new Date(openInterest.timestamp || Date.now()),
      };
    } catch (error) {
      throw this.mapCCXTError(error);
    }
  }

  // ==================== HELPER METHODS ====================

  /**
   * Format symbol for CCXT (e.g., BTCUSDT -> BTC/USDT)
   */
  private formatSymbol(symbol: string): string {
    // If already in CCXT format, return as is
    if (symbol.includes('/')) {
      return symbol;
    }

    // Try to find market
    const markets = this.ccxtExchange.markets;
    if (markets && markets[symbol]) {
      return symbol;
    }

    // Convert BTCUSDT to BTC/USDT
    const quoteCurrencies = ['USDT', 'USDC', 'BUSD', 'USD', 'BTC', 'ETH', 'BNB'];
    for (const quote of quoteCurrencies) {
      if (symbol.endsWith(quote)) {
        const base = symbol.slice(0, -quote.length);
        return `${base}/${quote}`;
      }
    }

    return symbol;
  }

  /**
   * Map CCXT order type to our order type
   */
  private mapOrderType(type: string): string {
    const typeMap: Record<string, string> = {
      'market': 'market',
      'limit': 'limit',
      'stop_market': 'stop_market',
      'stop_limit': 'stop_limit',
      'stop': 'stop_market',
      'stopLimit': 'stop_limit',
      'stopMarket': 'stop_market',
      'trigger': 'stop_market',
    };
    return typeMap[type.toLowerCase()] || type;
  }

  /**
   * Map CCXT order status to our status
   */
  private mapOrderStatus(status: string): Order['status'] {
    const statusMap: Record<string, Order['status']> = {
      'open': 'open',
      'pending': 'pending',
      'closed': 'filled',
      'filled': 'filled',
      'canceled': 'cancelled',
      'cancelled': 'cancelled',
      'expired': 'expired',
      'rejected': 'rejected',
    };
    return statusMap[status.toLowerCase()] || 'open';
  }

  /**
   * Map CCXT order to our Order type
   */
  private mapCCXTOrder(order: CCXTOrder): Order {
    return {
      id: order.id,
      clientOrderId: order.clientOrderId,
      exchange: this.exchangeId,
      symbol: order.symbol,
      side: order.side as OrderSide,
      type: order.type as Order['type'],
      status: this.mapOrderStatus(String(order.status)),
      price: order.price || 0,
      averagePrice: order.average,
      quantity: order.amount,
      filledQuantity: order.filled || 0,
      remainingQuantity: order.remaining || 0,
      stopPrice: order.stopPrice,
      leverage: undefined,
      marginMode: undefined,
      positionSide: undefined,
      fee: order.fee?.cost || 0,
      feeCurrency: order.fee?.currency || '',
      createdAt: new Date(order.timestamp || Date.now()),
      updatedAt: new Date(order.lastUpdateTimestamp || order.timestamp || Date.now()),
      reduceOnly: order.reduceOnly,
      isDemo: this.isTestnet(),
    };
  }

  /**
   * Map CCXT position to our Position type
   */
  private mapCCXTPosition(position: CCXTPosition): Position {
    const side = String(position.side || '').toLowerCase() || 
      ((position.contracts ?? 0) > 0 ? 'long' : 'short');

    return {
      id: `${position.symbol}-${side}`,
      exchange: this.exchangeId,
      symbol: position.symbol,
      side: side as PositionSide,
      quantity: Math.abs(position.contracts ?? 0),
      entryPrice: position.entryPrice ?? 0,
      markPrice: position.markPrice ?? 0,
      unrealizedPnl: position.unrealizedPnl ?? 0,
      realizedPnl: 0,
      leverage: position.leverage ?? 1,
      marginMode: (position.marginMode ?? 'cross').toLowerCase() as 'isolated' | 'cross',
      margin: position.initialMargin ?? 0,
      liquidationPrice: position.liquidationPrice,
      stopLoss: position.stopLossPrice,
      takeProfit: position.takeProfitPrice,
      createdAt: new Date(position.timestamp ?? Date.now()),
      updatedAt: new Date(position.lastUpdateTimestamp ?? Date.now()),
    };
  }

  /**
   * Map CCXT error to our error type
   */
  private mapCCXTError(error: unknown): ExchangeError {
    if (error instanceof Error) {
      const errorName = error.constructor.name;
      const errorCode = CCXT_ERROR_MAPPING[errorName] || 'EXCHANGE_ERROR';

      return {
        exchange: this.exchangeId,
        code: errorCode,
        message: error.message,
        timestamp: new Date(),
        retriable: ['RATE_LIMIT_EXCEEDED', 'SERVICE_UNAVAILABLE', 'NETWORK_ERROR'].includes(errorCode),
      };
    }

    return {
      exchange: this.exchangeId,
      code: 'UNKNOWN_ERROR',
      message: String(error),
      timestamp: new Date(),
      retriable: false,
    };
  }

  /**
   * Handle order error
   */
  private handleOrderError(error: unknown): OrderResult {
    const mappedError = this.mapCCXTError(error);
    return {
      success: false,
      error: mappedError.message,
      errorCode: mappedError.code,
    };
  }

  /**
   * Get CCXT exchange instance for direct access
   */
  getCCXTExchange(): Exchange {
    return this.ccxtExchange;
  }

  /**
   * Check if exchange supports a feature
   */
  hasFeature(feature: string): boolean {
    return this.ccxtExchange.has[feature] === true;
  }
}

// =================--- FACTORY FUNCTION -------------------//

/**
 * Create CCXT unified client
 */
export function createCCXTClient(
  exchangeId: AllExchangeId,
  credentials: ApiCredentials,
  marketType: MarketType = 'futures',
  testnet: boolean = false,
  tradingMode?: TradingMode,
  config?: CCXTClientConfig
): CCXTUnifiedClient {
  return new CCXTUnifiedClient(exchangeId, credentials, marketType, testnet, tradingMode, config);
}

// =================--- EXPORTS -------------------//

export { CCXT_TO_OUR_EXCHANGE_ID, OUR_TO_CCXT_EXCHANGE_ID, CCXT_ERROR_MAPPING };
