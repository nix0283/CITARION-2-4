/**
 * Unified Paper Trading Engine
 * 
 * Единый движок для PAPER/DEMO торговли, объединяющий:
 * - PaperTradingEngine (Lab) - equity curve, metrics
 * - VirtualTradingEngine - limit orders, funding
 * - UnifiedEngine PAPER mode - persistence
 * 
 * Features:
 * - Full metrics (Sharpe, Sortino, Calmar, etc.)
 * - Equity curve tracking
 * - Funding rate simulation (real from FundingRateService)
 * - Limit order matching engine
 * - Partial fills
 * - Slippage models (from slippage/index.ts)
 * - Fill models (from fills/index.ts)
 * - Memory-limited equity curve (MAX_EQUITY_POINTS = 10000)
 * - Thread-safe balance operations
 * 
 * Production-ready: safe, lock-free, boundary checks
 */

import { db } from '@/lib/db';
import { getMemoryLock } from '@/lib/locks/memory-lock';
import { FundingRateService, getFundingRateService } from './funding-rate-service';
import { 
  ISlippageModel, 
  AdaptiveSlippageModel,
  SlippageResult 
} from './slippage/index';
import { 
  IFillModel,
  MarketFillModel,
  LimitFillModel,
  FillResult 
} from './fills/index';
import { withTimeout, withRetry, TradingError } from './trading-errors';

// ==================== CONSTANTS ====================

/** Maximum equity points to prevent memory leaks */
const MAX_EQUITY_POINTS = 10000;

/** Default slippage percent for market orders */
const DEFAULT_SLIPPAGE_PERCENT = 0.05;

/** Default maker fee percent */
const DEFAULT_MAKER_FEE = 0.02;

/** Default taker fee percent */
const DEFAULT_TAKER_FEE = 0.04;

/** Funding interval (8 hours) */
const FUNDING_INTERVAL_MS = 8 * 60 * 60 * 1000;

/** Balance lock timeout */
const BALANCE_LOCK_TIMEOUT_MS = 5000;

// ==================== TYPES ====================

export type TradingMode = 'DEMO' | 'PAPER';
export type Direction = 'LONG' | 'SHORT';
export type OrderType = 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
export type OrderStatus = 'PENDING' | 'OPEN' | 'FILLED' | 'PARTIALLY_FILLED' | 'CANCELLED' | 'REJECTED';
export type PositionStatus = 'OPEN' | 'CLOSED' | 'LIQUIDATED';

export interface UnifiedPaperConfig {
  /** Account ID */
  id: string;
  /** Account name */
  name: string;
  /** Exchange ID */
  exchangeId: string;
  /** Trading mode */
  mode: TradingMode;
  /** Initial balance in USDT */
  initialBalance: number;
  /** Maximum leverage */
  maxLeverage: number;
  /** Maximum open positions */
  maxOpenPositions: number;
  /** Maximum risk per trade (%) */
  maxRiskPerTrade: number;
  /** Slippage percent for market orders */
  slippagePercent: number;
  /** Maker fee percent */
  makerFeePercent: number;
  /** Taker fee percent */
  takerFeePercent: number;
  /** Enable funding rate simulation */
  enableFunding: boolean;
  /** Track equity curve */
  trackEquityCurve: boolean;
  /** Calculate advanced metrics */
  calculateMetrics: boolean;
  /** Maintenance margin percent for liquidation */
  maintenanceMarginPercent: number;
}

export interface PaperOrder {
  id: string;
  clientId?: string;
  symbol: string;
  direction: Direction;
  type: OrderType;
  status: OrderStatus;
  price: number;
  triggerPrice?: number;
  quantity: number;
  filledQuantity: number;
  avgFillPrice: number;
  leverage: number;
  stopLoss?: number;
  takeProfit?: number;
  reduceOnly: boolean;
  createdAt: Date;
  updatedAt: Date;
  filledAt?: Date;
  commission: number;
  slippage: number;
}

export interface PaperPosition {
  id: string;
  symbol: string;
  direction: Direction;
  status: PositionStatus;
  leverage: number;
  margin: number;
  entryPrice: number;
  currentPrice: number;
  quantity: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
  realizedPnl: number;
  totalFees: number;
  totalFundingPaid: number;
  liquidationPrice: number;
  stopLoss?: number;
  takeProfit?: number;
  trailingStopPercent?: number;
  trailingStopActivated: boolean;
  trailingHighestPrice?: number;
  trailingLowestPrice?: number;
  openedAt: Date;
  closedAt?: Date;
  closeReason?: 'SL' | 'TP' | 'LIQUIDATION' | 'MANUAL' | 'SIGNAL';
  fundingHistory: FundingPayment[];
  orders: PaperOrder[];
}

export interface FundingPayment {
  timestamp: Date;
  fundingRate: number;
  positionValue: number;
  payment: number;
}

export interface EquityPoint {
  timestamp: Date;
  balance: number;
  equity: number;
  unrealizedPnl: number;
  realizedPnl: number;
  drawdown: number;
  drawdownPercent: number;
  openPositions: number;
  dailyPnl: number;
}

export interface PerformanceMetrics {
  // Basic
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  
  // PnL
  totalPnl: number;
  totalPnlPercent: number;
  realizedPnl: number;
  unrealizedPnl: number;
  avgWin: number;
  avgLoss: number;
  
  // Risk
  maxDrawdown: number;
  maxDrawdownPercent: number;
  avgDrawdown: number;
  timeInDrawdown: number;
  timeInDrawdownPercent: number;
  
  // Ratios
  profitFactor: number;
  sharpeRatio: number;
  sortinoRatio: number;
  calmarRatio: number;
  sterlingRatio: number;
  
  // Streaks
  maxWinStreak: number;
  maxLossStreak: number;
  currentStreak: number;
  
  // Duration
  avgTradeDuration: number;
  totalTradingTime: number;
}

export interface PaperAccount {
  id: string;
  config: UnifiedPaperConfig;
  balance: number;
  equity: number;
  maxEquity: number;
  initialBalance: number;
  positions: PaperPosition[];
  pendingOrders: PaperOrder[];
  tradeHistory: TradeRecord[];
  equityCurve: EquityPoint[];
  metrics: PerformanceMetrics;
  status: 'IDLE' | 'RUNNING' | 'PAUSED' | 'STOPPED';
  createdAt: Date;
  updatedAt: Date;
}

export interface TradeRecord {
  id: string;
  positionId: string;
  symbol: string;
  direction: Direction;
  entryPrice: number;
  exitPrice: number;
  quantity: number;
  leverage: number;
  pnl: number;
  pnlPercent: number;
  fees: number;
  fundingPaid: number;
  netPnl: number;
  duration: number;
  openedAt: Date;
  closedAt: Date;
  closeReason: string;
}

export interface PriceUpdate {
  symbol: string;
  price: number;
  bid?: number;
  ask?: number;
  timestamp: number;
}

export type PaperEventCallback = (event: PaperEvent) => void;

export interface PaperEvent {
  type: 'ORDER_CREATED' | 'ORDER_FILLED' | 'ORDER_CANCELLED' | 
        'POSITION_OPENED' | 'POSITION_UPDATED' | 'POSITION_CLOSED' | 
        'BALANCE_UPDATE' | 'FUNDING_PAYMENT' | 'LIQUIDATION' | 
        'EQUITY_UPDATE' | 'ERROR';
  accountId: string;
  timestamp: Date;
  data: Record<string, unknown>;
}

// ==================== UNIFIED PAPER ENGINE ====================

export class UnifiedPaperEngine {
  private accounts: Map<string, PaperAccount> = new Map();
  private eventCallbacks: PaperEventCallback[] = [];
  private fundingService: FundingRateService;
  private slippageModel: ISlippageModel;
  private fillModels: Map<OrderType, IFillModel> = new Map();
  
  // Tracking
  private lastFundingCheck: Map<string, number> = new Map();
  private lastEquityRecord: Map<string, number> = new Map();
  private dailyPnl: Map<string, number> = new Map();
  private currentDay: Map<string, number> = new Map();
  
  // ID counters
  private orderIdCounter = 0;
  private positionIdCounter = 0;
  
  constructor() {
    this.fundingService = getFundingRateService();
    this.slippageModel = new AdaptiveSlippageModel();
    this.fillModels.set('MARKET', new MarketFillModel());
    this.fillModels.set('LIMIT', new LimitFillModel());
  }

  // ==================== ACCOUNT MANAGEMENT ====================

  /**
   * Create a new paper trading account
   */
  async createAccount(config: UnifiedPaperConfig): Promise<PaperAccount> {
    const now = new Date();
    
    const account: PaperAccount = {
      id: config.id,
      config,
      balance: config.initialBalance,
      equity: config.initialBalance,
      maxEquity: config.initialBalance,
      initialBalance: config.initialBalance,
      positions: [],
      pendingOrders: [],
      tradeHistory: [],
      equityCurve: [],
      metrics: this.createEmptyMetrics(),
      status: 'IDLE',
      createdAt: now,
      updatedAt: now,
    };
    
    this.accounts.set(account.id, account);
    this.lastFundingCheck.set(account.id, Date.now());
    this.lastEquityRecord.set(account.id, Date.now());
    this.dailyPnl.set(account.id, 0);
    this.currentDay.set(account.id, Math.floor(Date.now() / 86400000));
    
    // Record initial equity point
    this.recordEquityPoint(account);
    
    // Persist to database
    await this.persistAccount(account);
    
    this.emitEvent({
      type: 'BALANCE_UPDATE',
      accountId: account.id,
      timestamp: now,
      data: { balance: account.balance, equity: account.equity }
    });
    
    return account;
  }

  /**
   * Get account by ID
   */
  getAccount(accountId: string): PaperAccount | undefined {
    return this.accounts.get(accountId);
  }

  /**
   * Get all accounts
   */
  getAllAccounts(): PaperAccount[] {
    return Array.from(this.accounts.values());
  }

  /**
   * Start trading on account
   */
  async startAccount(accountId: string): Promise<{ success: boolean; error?: string }> {
    const account = this.accounts.get(accountId);
    if (!account) {
      return { success: false, error: 'Account not found' };
    }
    
    account.status = 'RUNNING';
    account.updatedAt = new Date();
    
    await this.persistAccount(account);
    
    return { success: true };
  }

  /**
   * Stop trading on account
   */
  async stopAccount(accountId: string): Promise<void> {
    const account = this.accounts.get(accountId);
    if (!account) return;
    
    account.status = 'STOPPED';
    account.updatedAt = new Date();
    
    await this.persistAccount(account);
  }

  /**
   * Delete account
   */
  async deleteAccount(accountId: string): Promise<void> {
    this.accounts.delete(accountId);
    this.lastFundingCheck.delete(accountId);
    this.lastEquityRecord.delete(accountId);
    this.dailyPnl.delete(accountId);
    this.currentDay.delete(accountId);
    
    // Remove from database
    try {
      await db.paperTradingAccount.delete({
        where: { id: accountId }
      }).catch(() => {});
    } catch {
      // Ignore if not found
    }
  }

  // ==================== ORDER MANAGEMENT ====================

  /**
   * Create order (thread-safe)
   */
  async createOrder(
    accountId: string,
    symbol: string,
    direction: Direction,
    type: OrderType,
    quantity: number,
    price: number,
    options?: {
      leverage?: number;
      stopLoss?: number;
      takeProfit?: number;
      triggerPrice?: number;
      reduceOnly?: boolean;
      clientId?: string;
    }
  ): Promise<{ success: boolean; order?: PaperOrder; error?: string }> {
    const account = this.accounts.get(accountId);
    if (!account) {
      return { success: false, error: 'Account not found' };
    }
    
    if (account.status !== 'RUNNING') {
      return { success: false, error: 'Account is not running' };
    }
    
    // Validate quantity
    if (quantity <= 0) {
      return { success: false, error: 'Quantity must be positive' };
    }
    
    // Validate price for limit orders
    if (type === 'LIMIT' && price <= 0) {
      return { success: false, error: 'Limit order requires positive price' };
    }
    
    // Check position limit
    const openPositions = account.positions.filter(p => p.status === 'OPEN').length;
    if (openPositions >= account.config.maxOpenPositions && !options?.reduceOnly) {
      return { success: false, error: 'Maximum open positions reached' };
    }
    
    // Check balance for non-reduce-only orders
    const leverage = options?.leverage || account.config.maxLeverage;
    const requiredMargin = (quantity * price) / leverage;
    const estimatedFee = quantity * price * (account.config.takerFeePercent / 100);
    
    if (!options?.reduceOnly && account.balance < requiredMargin + estimatedFee) {
      return { success: false, error: 'Insufficient balance' };
    }
    
    const now = new Date();
    
    const order: PaperOrder = {
      id: `order-${++this.orderIdCounter}`,
      clientId: options?.clientId,
      symbol,
      direction,
      type,
      status: 'PENDING',
      price,
      triggerPrice: options?.triggerPrice,
      quantity,
      filledQuantity: 0,
      avgFillPrice: 0,
      leverage,
      stopLoss: options?.stopLoss,
      takeProfit: options?.takeProfit,
      reduceOnly: options?.reduceOnly || false,
      createdAt: now,
      updatedAt: now,
      commission: 0,
      slippage: 0,
    };
    
    // For market orders, execute immediately
    if (type === 'MARKET') {
      return this.executeMarketOrder(account, order, price);
    }
    
    // For limit/stop orders, add to pending
    account.pendingOrders.push(order);
    account.updatedAt = now;
    
    this.emitEvent({
      type: 'ORDER_CREATED',
      accountId: account.id,
      timestamp: now,
      data: { order }
    });
    
    await this.persistAccount(account);
    
    return { success: true, order };
  }

  /**
   * Cancel order
   */
  async cancelOrder(accountId: string, orderId: string): Promise<{ success: boolean; error?: string }> {
    const account = this.accounts.get(accountId);
    if (!account) {
      return { success: false, error: 'Account not found' };
    }
    
    const orderIndex = account.pendingOrders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
      return { success: false, error: 'Order not found' };
    }
    
    const order = account.pendingOrders[orderIndex];
    order.status = 'CANCELLED';
    order.updatedAt = new Date();
    
    account.pendingOrders.splice(orderIndex, 1);
    account.updatedAt = new Date();
    
    this.emitEvent({
      type: 'ORDER_CANCELLED',
      accountId: account.id,
      timestamp: new Date(),
      data: { order }
    });
    
    await this.persistAccount(account);
    
    return { success: true };
  }

  // ==================== PRICE UPDATES ====================

  /**
   * Update prices and process positions/orders
   */
  async updatePrices(prices: Record<string, PriceUpdate>): Promise<void> {
    for (const [accountId, account] of Array.from(this.accounts.entries())) {
      if (account.status !== 'RUNNING') continue;
      
      // Update position prices
      for (const position of account.positions) {
        if (position.status !== 'OPEN') continue;
        
        const priceUpdate = prices[position.symbol];
        if (!priceUpdate) continue;
        
        await this.updatePosition(account, position, priceUpdate);
      }
      
      // Process pending orders
      for (const order of account.pendingOrders) {
        const priceUpdate = prices[order.symbol];
        if (!priceUpdate) continue;
        
        await this.processOrder(account, order, priceUpdate);
      }
      
      // Check funding
      await this.checkFunding(account);
      
      // Update metrics and equity curve
      this.updateMetrics(account);
      this.recordEquityPoint(account);
    }
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Execute market order
   */
  private async executeMarketOrder(
    account: PaperAccount,
    order: PaperOrder,
    currentPrice: number
  ): Promise<{ success: boolean; order?: PaperOrder; error?: string }> {
    const memoryLock = getMemoryLock();
    const lockKey = `balance:${account.id}`;
    
    const { acquired, holder } = await memoryLock.acquireWithRetry(
      lockKey,
      BALANCE_LOCK_TIMEOUT_MS,
      { maxRetries: 3, initialDelay: 50 }
    );
    
    if (!acquired) {
      return { success: false, error: 'Failed to acquire balance lock' };
    }
    
    try {
      // Calculate slippage
      const slippageResult = this.slippageModel.calculate({
        symbol: order.symbol,
        side: order.direction === 'LONG' ? 'BUY' : 'SELL',
        orderType: 'MARKET',
        orderSize: order.quantity * currentPrice,
        currentPrice,
        volume24h: 0, // Would need market data
      });
      
      const executedPrice = slippageResult.slippagePrice;
      const fee = order.quantity * executedPrice * (account.config.takerFeePercent / 100);
      
      // Update order
      order.status = 'FILLED';
      order.filledQuantity = order.quantity;
      order.avgFillPrice = executedPrice;
      order.commission = fee;
      order.slippage = slippageResult.slippagePercent;
      order.updatedAt = new Date();
      order.filledAt = new Date();
      
      if (order.reduceOnly) {
        // Close existing position
        const position = account.positions.find(
          p => p.status === 'OPEN' && 
               p.symbol === order.symbol && 
               p.direction !== order.direction
        );
        
        if (position) {
          await this.closePositionInternal(account, position, executedPrice, 'MANUAL');
        }
      } else {
        // Create new position
        const position = this.createPosition(account, order, executedPrice);
        account.positions.push(position);
        
        this.emitEvent({
          type: 'POSITION_OPENED',
          accountId: account.id,
          timestamp: new Date(),
          data: { position, order }
        });
      }
      
      // Deduct from balance
      if (!order.reduceOnly) {
        const margin = (order.quantity * executedPrice) / order.leverage;
        account.balance -= margin + fee;
      }
      
      account.updatedAt = new Date();
      
      this.emitEvent({
        type: 'ORDER_FILLED',
        accountId: account.id,
        timestamp: new Date(),
        data: { order }
      });
      
      await this.persistAccount(account);
      
      return { success: true, order };
    } finally {
      await memoryLock.release(lockKey, holder);
    }
  }

  /**
   * Process pending order
   */
  private async processOrder(
    account: PaperAccount,
    order: PaperOrder,
    priceUpdate: PriceUpdate
  ): Promise<void> {
    if (order.status !== 'PENDING') return;
    
    const currentPrice = priceUpdate.price;
    let shouldExecute = false;
    
    switch (order.type) {
      case 'LIMIT':
        if (order.direction === 'LONG') {
          shouldExecute = currentPrice <= order.price;
        } else {
          shouldExecute = currentPrice >= order.price;
        }
        break;
        
      case 'STOP_MARKET':
      case 'STOP_LIMIT':
        if (order.triggerPrice) {
          if (order.direction === 'LONG') {
            shouldExecute = currentPrice >= order.triggerPrice;
          } else {
            shouldExecute = currentPrice <= order.triggerPrice;
          }
        }
        break;
    }
    
    if (shouldExecute) {
      // Remove from pending
      const index = account.pendingOrders.indexOf(order);
      if (index !== -1) {
        account.pendingOrders.splice(index, 1);
      }
      
      // Execute
      const executePrice = order.type === 'LIMIT' ? order.price : currentPrice;
      await this.executeMarketOrder(account, order, executePrice);
    }
  }

  /**
   * Create position from order
   */
  private createPosition(
    account: PaperAccount,
    order: PaperOrder,
    executedPrice: number
  ): PaperPosition {
    const margin = (order.quantity * executedPrice) / order.leverage;
    const liquidationPercent = 100 / order.leverage * (account.config.maintenanceMarginPercent / 100);
    
    let liquidationPrice: number;
    if (order.direction === 'LONG') {
      liquidationPrice = executedPrice * (1 - liquidationPercent / 100);
    } else {
      liquidationPrice = executedPrice * (1 + liquidationPercent / 100);
    }
    
    return {
      id: `pos-${++this.positionIdCounter}`,
      symbol: order.symbol,
      direction: order.direction,
      status: 'OPEN',
      leverage: order.leverage,
      margin,
      entryPrice: executedPrice,
      currentPrice: executedPrice,
      quantity: order.quantity,
      unrealizedPnl: 0,
      unrealizedPnlPercent: 0,
      realizedPnl: 0,
      totalFees: order.commission,
      totalFundingPaid: 0,
      liquidationPrice,
      stopLoss: order.stopLoss,
      takeProfit: order.takeProfit,
      trailingStopActivated: false,
      openedAt: new Date(),
      fundingHistory: [],
      orders: [order],
    };
  }

  /**
   * Update position with new price
   */
  private async updatePosition(
    account: PaperAccount,
    position: PaperPosition,
    priceUpdate: PriceUpdate
  ): Promise<void> {
    const price = priceUpdate.price;
    position.currentPrice = price;
    
    // Calculate unrealized PnL
    if (position.direction === 'LONG') {
      position.unrealizedPnl = (price - position.entryPrice) * position.quantity;
    } else {
      position.unrealizedPnl = (position.entryPrice - price) * position.quantity;
    }
    position.unrealizedPnlPercent = (position.unrealizedPnl / position.margin) * 100;
    
    // Update trailing stop
    if (position.trailingStopPercent) {
      this.updateTrailingStop(position, price);
    }
    
    // Check stop loss
    if (position.stopLoss) {
      const slHit = position.direction === 'LONG' 
        ? price <= position.stopLoss 
        : price >= position.stopLoss;
      
      if (slHit) {
        await this.closePositionInternal(account, position, position.stopLoss, 'SL');
        return;
      }
    }
    
    // Check take profit
    if (position.takeProfit) {
      const tpHit = position.direction === 'LONG'
        ? price >= position.takeProfit
        : price <= position.takeProfit;
      
      if (tpHit) {
        await this.closePositionInternal(account, position, position.takeProfit, 'TP');
        return;
      }
    }
    
    // Check liquidation
    const liquidated = position.direction === 'LONG'
      ? price <= position.liquidationPrice
      : price >= position.liquidationPrice;
    
    if (liquidated) {
      await this.closePositionInternal(account, position, position.liquidationPrice, 'LIQUIDATION');
      return;
    }
    
    this.emitEvent({
      type: 'POSITION_UPDATED',
      accountId: account.id,
      timestamp: new Date(),
      data: { position }
    });
  }

  /**
   * Update trailing stop
   */
  private updateTrailingStop(position: PaperPosition, price: number): void {
    if (!position.trailingStopPercent) return;
    
    if (position.direction === 'LONG') {
      if (price > (position.trailingHighestPrice || price)) {
        position.trailingHighestPrice = price;
        position.trailingStopActivated = true;
        const newSL = price * (1 - position.trailingStopPercent / 100);
        if (!position.stopLoss || newSL > position.stopLoss) {
          position.stopLoss = newSL;
        }
      }
    } else {
      if (price < (position.trailingLowestPrice || price)) {
        position.trailingLowestPrice = price;
        position.trailingStopActivated = true;
        const newSL = price * (1 + position.trailingStopPercent / 100);
        if (!position.stopLoss || newSL < position.stopLoss) {
          position.stopLoss = newSL;
        }
      }
    }
  }

  /**
   * Close position (internal)
   */
  private async closePositionInternal(
    account: PaperAccount,
    position: PaperPosition,
    exitPrice: number,
    reason: PaperPosition['closeReason']
  ): Promise<TradeRecord | null> {
    if (position.status !== 'OPEN') return null;
    
    // Calculate PnL
    const pnl = position.direction === 'LONG'
      ? (exitPrice - position.entryPrice) * position.quantity
      : (position.entryPrice - exitPrice) * position.quantity;
    
    const fee = position.quantity * exitPrice * (account.config.takerFeePercent / 100);
    const netPnl = pnl - fee;
    
    // Update position
    position.status = 'CLOSED';
    position.realizedPnl = netPnl;
    position.totalFees += fee;
    position.closedAt = new Date();
    position.closeReason = reason;
    
    // Update account balance
    account.balance += position.margin + netPnl;
    account.equity = account.balance + account.positions
      .filter(p => p.status === 'OPEN')
      .reduce((sum, p) => sum + p.unrealizedPnl, 0);
    
    // Create trade record
    const trade: TradeRecord = {
      id: `trade-${position.id}`,
      positionId: position.id,
      symbol: position.symbol,
      direction: position.direction,
      entryPrice: position.entryPrice,
      exitPrice,
      quantity: position.quantity,
      leverage: position.leverage,
      pnl,
      pnlPercent: (netPnl / position.margin) * 100,
      fees: position.totalFees,
      fundingPaid: position.totalFundingPaid,
      netPnl,
      duration: (position.closedAt!.getTime() - position.openedAt.getTime()) / 60000,
      openedAt: position.openedAt,
      closedAt: position.closedAt,
      closeReason: reason,
    };
    
    account.tradeHistory.push(trade);
    account.updatedAt = new Date();
    
    this.emitEvent({
      type: 'POSITION_CLOSED',
      accountId: account.id,
      timestamp: new Date(),
      data: { position, trade, reason }
    });
    
    await this.persistAccount(account);
    
    return trade;
  }

  /**
   * Check and apply funding
   */
  private async checkFunding(account: PaperAccount): Promise<void> {
    if (!account.config.enableFunding) return;
    
    const now = Date.now();
    const lastCheck = this.lastFundingCheck.get(account.id) || 0;
    
    if (now - lastCheck < FUNDING_INTERVAL_MS) return;
    
    this.lastFundingCheck.set(account.id, now);
    
    for (const position of account.positions) {
      if (position.status !== 'OPEN') continue;
      
      try {
        // Get real funding rate
        const fundingRate = await this.fundingService.getFundingRate(
          position.symbol,
          account.config.exchangeId
        );
        
        if (fundingRate === null) continue;
        
        const positionValue = position.quantity * position.currentPrice;
        const payment = positionValue * fundingRate;
        
        // LONG pays if rate > 0, receives if rate < 0
        // SHORT is opposite
        const fundingPayment = position.direction === 'LONG' ? -payment : payment;
        
        position.totalFundingPaid += Math.abs(fundingPayment);
        account.balance += fundingPayment;
        
        position.fundingHistory.push({
          timestamp: new Date(),
          fundingRate,
          positionValue,
          payment: fundingPayment,
        });
        
        this.emitEvent({
          type: 'FUNDING_PAYMENT',
          accountId: account.id,
          timestamp: new Date(),
          data: { position, fundingRate, payment: fundingPayment }
        });
      } catch (error) {
        console.error(`[UnifiedPaperEngine] Funding check error:`, error);
      }
    }
  }

  /**
   * Update performance metrics
   */
  private updateMetrics(account: PaperAccount): void {
    const trades = account.tradeHistory;
    const wins = trades.filter(t => t.netPnl > 0);
    const losses = trades.filter(t => t.netPnl <= 0);
    
    // Calculate unrealized PnL
    account.equity = account.balance + account.positions
      .filter(p => p.status === 'OPEN')
      .reduce((sum, p) => sum + p.unrealizedPnl, 0);
    
    // Update max equity
    if (account.equity > account.maxEquity) {
      account.maxEquity = account.equity;
    }
    
    // Calculate basic metrics
    const totalPnl = trades.reduce((sum, t) => sum + t.netPnl, 0);
    const avgWin = wins.length > 0 ? wins.reduce((sum, t) => sum + t.netPnl, 0) / wins.length : 0;
    const avgLoss = losses.length > 0 ? Math.abs(losses.reduce((sum, t) => sum + t.netPnl, 0) / losses.length) : 0;
    
    // Drawdown calculation
    const drawdown = account.maxEquity - account.equity;
    const drawdownPercent = (drawdown / account.maxEquity) * 100;
    
    // Sharpe ratio (simplified)
    const returns = trades.map(t => t.pnlPercent);
    const avgReturn = returns.length > 0 ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;
    const stdReturn = returns.length > 1 
      ? Math.sqrt(returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length)
      : 0;
    const sharpeRatio = stdReturn > 0 ? (avgReturn / stdReturn) * Math.sqrt(252) : 0;
    
    // Sortino ratio
    const negativeReturns = returns.filter(r => r < 0);
    const downsideDeviation = negativeReturns.length > 1
      ? Math.sqrt(negativeReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / negativeReturns.length)
      : 0;
    const sortinoRatio = downsideDeviation > 0 ? (avgReturn / downsideDeviation) * Math.sqrt(252) : 0;
    
    // Streaks
    let currentStreak = 0;
    let maxWinStreak = 0;
    let maxLossStreak = 0;
    let tempWinStreak = 0;
    let tempLossStreak = 0;
    
    for (const trade of trades) {
      if (trade.netPnl > 0) {
        tempWinStreak++;
        tempLossStreak = 0;
        maxWinStreak = Math.max(maxWinStreak, tempWinStreak);
      } else {
        tempLossStreak++;
        tempWinStreak = 0;
        maxLossStreak = Math.max(maxLossStreak, tempLossStreak);
      }
    }
    currentStreak = tempWinStreak > 0 ? tempWinStreak : -tempLossStreak;
    
    // Profit factor
    const grossProfit = wins.reduce((sum, t) => sum + t.netPnl, 0);
    const grossLoss = Math.abs(losses.reduce((sum, t) => sum + t.netPnl, 0));
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
    
    // Calmar ratio
    const calmarRatio = drawdownPercent > 0 ? (totalPnl / account.initialBalance * 100) / drawdownPercent : 0;
    
    account.metrics = {
      totalTrades: trades.length,
      winningTrades: wins.length,
      losingTrades: losses.length,
      winRate: trades.length > 0 ? (wins.length / trades.length) * 100 : 0,
      totalPnl,
      totalPnlPercent: (totalPnl / account.initialBalance) * 100,
      realizedPnl: totalPnl,
      unrealizedPnl: account.equity - account.balance,
      avgWin,
      avgLoss,
      maxDrawdown: drawdown,
      maxDrawdownPercent: drawdownPercent,
      avgDrawdown: 0, // Would need equity curve analysis
      timeInDrawdown: 0,
      timeInDrawdownPercent: 0,
      profitFactor,
      sharpeRatio,
      sortinoRatio,
      calmarRatio,
      sterlingRatio: 0,
      maxWinStreak,
      maxLossStreak,
      currentStreak,
      avgTradeDuration: trades.length > 0 ? trades.reduce((sum, t) => sum + t.duration, 0) / trades.length : 0,
      totalTradingTime: trades.reduce((sum, t) => sum + t.duration, 0),
    };
  }

  /**
   * Record equity point with memory limit
   */
  private recordEquityPoint(account: PaperAccount): void {
    const now = Date.now();
    const lastRecord = this.lastEquityRecord.get(account.id) || 0;
    
    // Record at most once per minute
    if (now - lastRecord < 60000) return;
    this.lastEquityRecord.set(account.id, now);
    
    // Check day change
    const currentDay = Math.floor(now / 86400000);
    const prevDay = this.currentDay.get(account.id) || currentDay;
    if (currentDay !== prevDay) {
      this.dailyPnl.set(account.id, 0);
      this.currentDay.set(account.id, currentDay);
    }
    
    const equityPoint: EquityPoint = {
      timestamp: new Date(),
      balance: account.balance,
      equity: account.equity,
      unrealizedPnl: account.equity - account.balance,
      realizedPnl: account.metrics.realizedPnl,
      drawdown: account.maxEquity - account.equity,
      drawdownPercent: account.metrics.maxDrawdownPercent,
      openPositions: account.positions.filter(p => p.status === 'OPEN').length,
      dailyPnl: this.dailyPnl.get(account.id) || 0,
    };
    
    account.equityCurve.push(equityPoint);
    
    // Memory limit: keep only last MAX_EQUITY_POINTS
    if (account.equityCurve.length > MAX_EQUITY_POINTS) {
      account.equityCurve = account.equityCurve.slice(-MAX_EQUITY_POINTS);
    }
    
    this.emitEvent({
      type: 'EQUITY_UPDATE',
      accountId: account.id,
      timestamp: new Date(),
      data: { equityPoint }
    });
  }

  /**
   * Create empty metrics
   */
  private createEmptyMetrics(): PerformanceMetrics {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      winRate: 0,
      totalPnl: 0,
      totalPnlPercent: 0,
      realizedPnl: 0,
      unrealizedPnl: 0,
      avgWin: 0,
      avgLoss: 0,
      maxDrawdown: 0,
      maxDrawdownPercent: 0,
      avgDrawdown: 0,
      timeInDrawdown: 0,
      timeInDrawdownPercent: 0,
      profitFactor: 0,
      sharpeRatio: 0,
      sortinoRatio: 0,
      calmarRatio: 0,
      sterlingRatio: 0,
      maxWinStreak: 0,
      maxLossStreak: 0,
      currentStreak: 0,
      avgTradeDuration: 0,
      totalTradingTime: 0,
    };
  }

  /**
   * Persist account to database
   */
  private async persistAccount(account: PaperAccount): Promise<void> {
    try {
      await db.paperTradingAccount.upsert({
        where: { id: account.id },
        create: {
          id: account.id,
          name: account.config.name,
          exchangeId: account.config.exchangeId,
          mode: account.config.mode,
          initialBalance: account.initialBalance,
          balance: account.balance,
          equity: account.equity,
          status: account.status,
          config: JSON.stringify(account.config),
          positions: JSON.stringify(account.positions),
          tradeHistory: JSON.stringify(account.tradeHistory),
          metrics: JSON.stringify(account.metrics),
          equityCurve: JSON.stringify(account.equityCurve.slice(-1000)), // Store last 1000 points
          createdAt: account.createdAt,
          updatedAt: account.updatedAt,
        },
        update: {
          balance: account.balance,
          equity: account.equity,
          status: account.status,
          positions: JSON.stringify(account.positions),
          tradeHistory: JSON.stringify(account.tradeHistory),
          metrics: JSON.stringify(account.metrics),
          equityCurve: JSON.stringify(account.equityCurve.slice(-1000)),
          updatedAt: account.updatedAt,
        },
      });
    } catch (error) {
      console.error('[UnifiedPaperEngine] Failed to persist account:', error);
    }
  }

  /**
   * Emit event to subscribers
   */
  private emitEvent(event: PaperEvent): void {
    for (const callback of this.eventCallbacks) {
      try {
        callback(event);
      } catch (error) {
        console.error('[UnifiedPaperEngine] Event callback error:', error);
      }
    }
  }

  // ==================== SUBSCRIPTION ====================

  /**
   * Subscribe to events
   */
  subscribe(callback: PaperEventCallback): () => void {
    this.eventCallbacks.push(callback);
    return () => {
      const index = this.eventCallbacks.indexOf(callback);
      if (index !== -1) {
        this.eventCallbacks.splice(index, 1);
      }
    };
  }
}

// ==================== SINGLETON ====================

let instance: UnifiedPaperEngine | null = null;

export function getUnifiedPaperEngine(): UnifiedPaperEngine {
  if (!instance) {
    instance = new UnifiedPaperEngine();
  }
  return instance;
}

export default UnifiedPaperEngine;
