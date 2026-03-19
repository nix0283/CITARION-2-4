/**
 * Risk-Free Environment
 * Virtual balance management, margin simulation, and liquidation simulation
 * for DEMO trading without real financial risk
 */

import { EventEmitter } from 'events';
import {
  SimulatedAccount,
  SimulatedPosition,
  SimulatedOrder,
  PositionSide,
  OrderSide,
  TradeTick,
  ExchangeEvent,
  ExchangeEventType,
} from './types';

// ============================================
// Virtual Balance Types
// ============================================

export interface VirtualBalance {
  total: number;
  available: number;
  locked: number;
  unrealizedPnl: number;
  realizedPnl: number;
  equity: number;
  marginLevel: number;
}

export interface BalanceHistoryEntry {
  timestamp: Date;
  type: 'deposit' | 'withdrawal' | 'trade' | 'fee' | 'pnl' | 'liquidation' | 'reset';
  amount: number;
  balance: number;
  description: string;
}

export interface MarginInfo {
  usedMargin: number;
  freeMargin: number;
  marginLevel: number; // Percentage
  marginCallLevel: number; // Percentage
  liquidationLevel: number; // Percentage
  isMarginCall: boolean;
  isLiquidation: boolean;
}

export interface LiquidationEvent {
  positionId: string;
  symbol: string;
  side: PositionSide;
  size: number;
  entryPrice: number;
  liquidationPrice: number;
  currentPrice: number;
  pnl: number;
  marginLost: number;
  timestamp: Date;
}

// ============================================
// Margin Calculator
// ============================================

export class MarginCalculator {
  private maxLeverage: number;
  private marginCallThreshold: number;
  private liquidationThreshold: number;

  constructor(
    maxLeverage: number = 20,
    marginCallThreshold: number = 80,
    liquidationThreshold: number = 50
  ) {
    this.maxLeverage = maxLeverage;
    this.marginCallThreshold = marginCallThreshold;
    this.liquidationThreshold = liquidationThreshold;
  }

  /**
   * Calculate required margin for a position
   */
  calculateRequiredMargin(
    quantity: number,
    price: number,
    leverage: number
  ): number {
    const effectiveLeverage = Math.min(leverage, this.maxLeverage);
    return (quantity * price) / effectiveLeverage;
  }

  /**
   * Calculate liquidation price for a position
   */
  calculateLiquidationPrice(
    entryPrice: number,
    leverage: number,
    side: PositionSide,
    maintenanceMargin: number = 0.5 // 50% maintenance margin
  ): number {
    const effectiveLeverage = Math.min(leverage, this.maxLeverage);
    
    // For longs: liquidate when price drops enough to wipe out margin
    // For shorts: liquidate when price rises enough to wipe out margin
    
    const marginRatio = maintenanceMargin / effectiveLeverage;
    
    if (side === 'long') {
      return entryPrice * (1 - marginRatio);
    } else {
      return entryPrice * (1 + marginRatio);
    }
  }

  /**
   * Calculate margin info for an account
   */
  calculateMarginInfo(account: SimulatedAccount): MarginInfo {
    const usedMargin = account.usedMargin;
    const freeMargin = account.availableBalance;
    const totalEquity = account.totalEquity;
    
    // Margin level = (Equity / Used Margin) * 100
    const marginLevel = usedMargin > 0 ? (totalEquity / usedMargin) * 100 : 100;
    
    return {
      usedMargin,
      freeMargin,
      marginLevel,
      marginCallLevel: this.marginCallThreshold,
      liquidationLevel: this.liquidationThreshold,
      isMarginCall: marginLevel <= this.marginCallThreshold && marginLevel > this.liquidationThreshold,
      isLiquidation: marginLevel <= this.liquidationThreshold
    };
  }

  /**
   * Calculate PnL for a position
   */
  calculatePnL(
    position: SimulatedPosition,
    currentPrice: number
  ): { unrealizedPnl: number; pnlPercent: number } {
    let pnl: number;
    
    if (position.side === 'long') {
      pnl = (currentPrice - position.entryPrice) * position.size;
    } else {
      pnl = (position.entryPrice - currentPrice) * position.size;
    }
    
    const pnlPercent = (pnl / position.margin) * 100;
    
    return {
      unrealizedPnl: pnl,
      pnlPercent
    };
  }

  /**
   * Calculate ROE (Return on Equity)
   */
  calculateROE(
    pnl: number,
    margin: number
  ): number {
    return margin > 0 ? (pnl / margin) * 100 : 0;
  }
}

// ============================================
// Virtual Balance Manager
// ============================================

export class VirtualBalanceManager extends EventEmitter {
  private accounts: Map<string, SimulatedAccount> = new Map();
  private balanceHistory: Map<string, BalanceHistoryEntry[]> = new Map();
  private marginCalculator: MarginCalculator;
  private defaultInitialBalance: number;

  constructor(
    defaultInitialBalance: number = 10000,
    marginCalculator?: MarginCalculator
  ) {
    super();
    this.defaultInitialBalance = defaultInitialBalance;
    this.marginCalculator = marginCalculator || new MarginCalculator();
  }

  /**
   * Create a new virtual account
   */
  createAccount(userId: string, initialBalance?: number): SimulatedAccount {
    const balance = initialBalance ?? this.defaultInitialBalance;
    
    const account: SimulatedAccount = {
      id: `demo_${userId}`,
      userId,
      balance,
      availableBalance: balance,
      usedMargin: 0,
      unrealizedPnl: 0,
      realizedPnl: 0,
      totalEquity: balance,
      marginLevel: 100,
      positions: new Map(),
      openOrders: new Map(),
      tradeHistory: [],
      createdAt: new Date(),
      lastUpdated: new Date()
    };
    
    this.accounts.set(userId, account);
    this.balanceHistory.set(userId, [{
      timestamp: new Date(),
      type: 'deposit',
      amount: balance,
      balance,
      description: 'Initial virtual balance'
    }]);
    
    this.emit('account_created', { userId, balance });
    
    return account;
  }

  /**
   * Get account
   */
  getAccount(userId: string): SimulatedAccount | undefined {
    return this.accounts.get(userId);
  }

  /**
   * Get balance info
   */
  getBalance(userId: string): VirtualBalance | undefined {
    const account = this.accounts.get(userId);
    if (!account) return undefined;
    
    return {
      total: account.balance,
      available: account.availableBalance,
      locked: account.usedMargin,
      unrealizedPnl: account.unrealizedPnl,
      realizedPnl: account.realizedPnl,
      equity: account.totalEquity,
      marginLevel: account.marginLevel
    };
  }

  /**
   * Get balance history
   */
  getBalanceHistory(userId: string): BalanceHistoryEntry[] {
    return this.balanceHistory.get(userId) || [];
  }

  /**
   * Deposit virtual funds
   */
  deposit(userId: string, amount: number, description?: string): VirtualBalance | undefined {
    const account = this.accounts.get(userId);
    if (!account) return undefined;
    
    account.balance += amount;
    account.availableBalance += amount;
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.lastUpdated = new Date();
    
    this.addHistoryEntry(userId, 'deposit', amount, account.balance, description || 'Virtual deposit');
    this.emit('balance_updated', { userId, type: 'deposit', amount, balance: account.balance });
    
    return this.getBalance(userId);
  }

  /**
   * Withdraw virtual funds
   */
  withdraw(userId: string, amount: number, description?: string): VirtualBalance | undefined {
    const account = this.accounts.get(userId);
    if (!account) return undefined;
    
    if (amount > account.availableBalance) {
      throw new Error('Insufficient available balance');
    }
    
    account.balance -= amount;
    account.availableBalance -= amount;
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.lastUpdated = new Date();
    
    this.addHistoryEntry(userId, 'withdrawal', -amount, account.balance, description || 'Virtual withdrawal');
    this.emit('balance_updated', { userId, type: 'withdrawal', amount, balance: account.balance });
    
    return this.getBalance(userId);
  }

  /**
   * Reset account to initial balance
   */
  resetAccount(userId: string, newBalance?: number): VirtualBalance | undefined {
    const account = this.accounts.get(userId);
    if (!account) return undefined;
    
    const balance = newBalance ?? this.defaultInitialBalance;
    
    // Close all positions
    account.positions.clear();
    account.openOrders.clear();
    
    // Reset balances
    account.balance = balance;
    account.availableBalance = balance;
    account.usedMargin = 0;
    account.unrealizedPnl = 0;
    account.realizedPnl = 0;
    account.totalEquity = balance;
    account.marginLevel = 100;
    account.lastUpdated = new Date();
    
    this.addHistoryEntry(userId, 'reset', balance - account.balance, balance, 'Account reset');
    this.emit('account_reset', { userId, balance });
    
    return this.getBalance(userId);
  }

  /**
   * Lock margin for a position
   */
  lockMargin(
    userId: string,
    positionId: string,
    amount: number
  ): boolean {
    const account = this.accounts.get(userId);
    if (!account) return false;
    
    if (amount > account.availableBalance) {
      return false;
    }
    
    account.availableBalance -= amount;
    account.usedMargin += amount;
    account.lastUpdated = new Date();
    
    this.emit('margin_locked', { userId, positionId, amount });
    
    return true;
  }

  /**
   * Unlock margin
   */
  unlockMargin(
    userId: string,
    positionId: string,
    amount: number
  ): void {
    const account = this.accounts.get(userId);
    if (!account) return;
    
    account.usedMargin = Math.max(0, account.usedMargin - amount);
    account.availableBalance += amount;
    account.lastUpdated = new Date();
    
    this.emit('margin_unlocked', { userId, positionId, amount });
  }

  /**
   * Update unrealized PnL
   */
  updateUnrealizedPnL(userId: string, pnl: number): void {
    const account = this.accounts.get(userId);
    if (!account) return;
    
    account.unrealizedPnl = pnl;
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.marginLevel = account.usedMargin > 0
      ? (account.totalEquity / account.usedMargin) * 100
      : 100;
    account.lastUpdated = new Date();
  }

  /**
   * Realize PnL (on position close)
   */
  realizePnL(
    userId: string,
    positionId: string,
    pnl: number,
    margin: number
  ): void {
    const account = this.accounts.get(userId);
    if (!account) return;
    
    // Add to realized PnL
    account.realizedPnl += pnl;
    
    // Update balance
    account.balance += pnl;
    
    // Unlock margin
    this.unlockMargin(userId, positionId, margin);
    
    // Update equity
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.lastUpdated = new Date();
    
    const type = pnl >= 0 ? 'pnl' : 'trade';
    this.addHistoryEntry(userId, type, pnl, account.balance, `Position ${positionId} closed`);
    this.emit('pnl_realized', { userId, positionId, pnl, balance: account.balance });
  }

  /**
   * Deduct fee
   */
  deductFee(userId: string, fee: number, description?: string): void {
    const account = this.accounts.get(userId);
    if (!account) return;
    
    account.balance -= fee;
    account.totalEquity = account.balance + account.unrealizedPnl;
    account.lastUpdated = new Date();
    
    this.addHistoryEntry(userId, 'fee', -fee, account.balance, description || 'Trading fee');
    this.emit('fee_deducted', { userId, fee, balance: account.balance });
  }

  /**
   * Get margin info
   */
  getMarginInfo(userId: string): MarginInfo | undefined {
    const account = this.accounts.get(userId);
    if (!account) return undefined;
    
    return this.marginCalculator.calculateMarginInfo(account);
  }

  /**
   * Check for margin call
   */
  checkMarginCall(userId: string): { isMarginCall: boolean; positions: SimulatedPosition[] } {
    const account = this.accounts.get(userId);
    if (!account) return { isMarginCall: false, positions: [] };
    
    const marginInfo = this.marginCalculator.calculateMarginInfo(account);
    
    if (marginInfo.isMarginCall) {
      this.emit('margin_call', { userId, marginInfo });
    }
    
    return {
      isMarginCall: marginInfo.isMarginCall,
      positions: Array.from(account.positions.values())
    };
  }

  /**
   * Add history entry
   */
  private addHistoryEntry(
    userId: string,
    type: BalanceHistoryEntry['type'],
    amount: number,
    balance: number,
    description: string
  ): void {
    const history = this.balanceHistory.get(userId) || [];
    history.push({
      timestamp: new Date(),
      type,
      amount,
      balance,
      description
    });
    this.balanceHistory.set(userId, history);
  }
}

// ============================================
// Liquidation Simulator
// ============================================

export class LiquidationSimulator extends EventEmitter {
  private balanceManager: VirtualBalanceManager;
  private marginCalculator: MarginCalculator;
  private liquidationThreshold: number;
  private marginCallThreshold: number;

  constructor(
    balanceManager: VirtualBalanceManager,
    liquidationThreshold: number = 50,
    marginCallThreshold: number = 80
  ) {
    super();
    this.balanceManager = balanceManager;
    this.marginCalculator = new MarginCalculator(20, marginCallThreshold, liquidationThreshold);
    this.liquidationThreshold = liquidationThreshold;
    this.marginCallThreshold = marginCallThreshold;
  }

  /**
   * Check positions for liquidation
   */
  checkLiquidations(
    userId: string,
    prices: Map<string, number>
  ): LiquidationEvent[] {
    const account = this.balanceManager.getAccount(userId);
    if (!account) return [];
    
    const liquidations: LiquidationEvent[] = [];
    const marginInfo = this.marginCalculator.calculateMarginInfo(account);
    
    // Check margin level
    if (marginInfo.marginLevel <= this.liquidationThreshold) {
      // Liquidate all positions
      for (const [positionId, position] of account.positions) {
        const currentPrice = prices.get(position.symbol);
        if (!currentPrice) continue;
        
        const liquidation = this.createLiquidationEvent(position, currentPrice);
        liquidations.push(liquidation);
        
        // Process liquidation
        this.processLiquidation(userId, position, currentPrice);
      }
    } else {
      // Check individual positions
      for (const [positionId, position] of account.positions) {
        const currentPrice = prices.get(position.symbol);
        if (!currentPrice) continue;
        
        const liqPrice = this.marginCalculator.calculateLiquidationPrice(
          position.entryPrice,
          position.leverage,
          position.side
        );
        
        const shouldLiquidate = 
          (position.side === 'long' && currentPrice <= liqPrice) ||
          (position.side === 'short' && currentPrice >= liqPrice);
        
        if (shouldLiquidate) {
          const liquidation = this.createLiquidationEvent(position, currentPrice);
          liquidations.push(liquidation);
          
          this.processLiquidation(userId, position, currentPrice);
        }
      }
    }
    
    return liquidations;
  }

  /**
   * Create liquidation event
   */
  private createLiquidationEvent(
    position: SimulatedPosition,
    currentPrice: number
  ): LiquidationEvent {
    const liqPrice = this.marginCalculator.calculateLiquidationPrice(
      position.entryPrice,
      position.leverage,
      position.side
    );
    
    const pnl = position.side === 'long'
      ? (currentPrice - position.entryPrice) * position.size
      : (position.entryPrice - currentPrice) * position.size;
    
    return {
      positionId: position.id,
      symbol: position.symbol,
      side: position.side,
      size: position.size,
      entryPrice: position.entryPrice,
      liquidationPrice: liqPrice,
      currentPrice,
      pnl,
      marginLost: position.margin,
      timestamp: new Date()
    };
  }

  /**
   * Process liquidation
   */
  private processLiquidation(
    userId: string,
    position: SimulatedPosition,
    currentPrice: number
  ): void {
    const account = this.balanceManager.getAccount(userId);
    if (!account) return;
    
    // Calculate final PnL
    const pnl = position.side === 'long'
      ? (currentPrice - position.entryPrice) * position.size
      : (position.entryPrice - currentPrice) * position.size;
    
    // Realize PnL (typically a loss)
    this.balanceManager.realizePnL(userId, position.id, pnl, position.margin);
    
    // Remove position
    account.positions.delete(`${position.symbol}_${position.side}`);
    
    // Emit liquidation event
    this.emit('liquidation', {
      userId,
      position,
      currentPrice,
      pnl,
      remainingBalance: account.balance
    });
  }

  /**
   * Get liquidation prices for positions
   */
  getLiquidationPrices(
    positions: SimulatedPosition[]
  ): Map<string, number> {
    const prices = new Map<string, number>();
    
    for (const position of positions) {
      const liqPrice = this.marginCalculator.calculateLiquidationPrice(
        position.entryPrice,
        position.leverage,
        position.side
      );
      prices.set(position.id, liqPrice);
    }
    
    return prices;
  }

  /**
   * Calculate liquidation risk
   */
  calculateLiquidationRisk(
    position: SimulatedPosition,
    currentPrice: number
  ): {
    distanceToLiquidation: number;
    riskPercentage: number;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
  } {
    const liqPrice = this.marginCalculator.calculateLiquidationPrice(
      position.entryPrice,
      position.leverage,
      position.side
    );
    
    const distanceToLiquidation = position.side === 'long'
      ? ((currentPrice - liqPrice) / currentPrice) * 100
      : ((liqPrice - currentPrice) / currentPrice) * 100;
    
    let riskLevel: 'low' | 'medium' | 'high' | 'critical';
    if (distanceToLiquidation > 20) {
      riskLevel = 'low';
    } else if (distanceToLiquidation > 10) {
      riskLevel = 'medium';
    } else if (distanceToLiquidation > 5) {
      riskLevel = 'high';
    } else {
      riskLevel = 'critical';
    }
    
    return {
      distanceToLiquidation,
      riskPercentage: Math.max(0, 100 - distanceToLiquidation * 5),
      riskLevel
    };
  }

  /**
   * Get margin call warning
   */
  getMarginCallWarning(
    userId: string,
    prices: Map<string, number>
  ): {
    isWarning: boolean;
    marginLevel: number;
    atRiskPositions: SimulatedPosition[];
    suggestedActions: string[];
  } {
    const account = this.balanceManager.getAccount(userId);
    if (!account) {
      return {
        isWarning: false,
        marginLevel: 100,
        atRiskPositions: [],
        suggestedActions: []
      };
    }
    
    const marginInfo = this.marginCalculator.calculateMarginInfo(account);
    const atRiskPositions: SimulatedPosition[] = [];
    const suggestedActions: string[] = [];
    
    // Find positions at risk
    for (const position of account.positions.values()) {
      const currentPrice = prices.get(position.symbol);
      if (!currentPrice) continue;
      
      const risk = this.calculateLiquidationRisk(position, currentPrice);
      if (risk.riskLevel === 'high' || risk.riskLevel === 'critical') {
        atRiskPositions.push(position);
      }
    }
    
    // Generate suggestions
    if (marginInfo.isMarginCall) {
      suggestedActions.push('Deposit additional funds immediately');
      suggestedActions.push('Reduce position sizes');
      suggestedActions.push('Close losing positions');
    } else if (marginInfo.marginLevel < this.marginCallThreshold) {
      suggestedActions.push('Consider reducing position sizes');
      suggestedActions.push('Monitor positions closely');
    }
    
    return {
      isWarning: marginInfo.isMarginCall || marginInfo.marginLevel < this.marginCallThreshold,
      marginLevel: marginInfo.marginLevel,
      atRiskPositions,
      suggestedActions
    };
  }
}

// ============================================
// Risk-Free Environment Manager
// ============================================

export class RiskFreeEnvironment extends EventEmitter {
  private balanceManager: VirtualBalanceManager;
  private liquidationSimulator: LiquidationSimulator;
  private marginCalculator: MarginCalculator;

  constructor(
    initialBalance: number = 10000,
    maxLeverage: number = 20,
    marginCallThreshold: number = 80,
    liquidationThreshold: number = 50
  ) {
    super();
    
    this.marginCalculator = new MarginCalculator(maxLeverage, marginCallThreshold, liquidationThreshold);
    this.balanceManager = new VirtualBalanceManager(initialBalance, this.marginCalculator);
    this.liquidationSimulator = new LiquidationSimulator(
      this.balanceManager,
      liquidationThreshold,
      marginCallThreshold
    );
    
    // Forward events
    this.balanceManager.on('margin_call', (data) => this.emit('margin_call', data));
    this.liquidationSimulator.on('liquidation', (data) => this.emit('liquidation', data));
  }

  /**
   * Create new demo account
   */
  createAccount(userId: string, initialBalance?: number): SimulatedAccount {
    return this.balanceManager.createAccount(userId, initialBalance);
  }

  /**
   * Get account info
   */
  getAccount(userId: string): SimulatedAccount | undefined {
    return this.balanceManager.getAccount(userId);
  }

  /**
   * Get balance
   */
  getBalance(userId: string): VirtualBalance | undefined {
    return this.balanceManager.getBalance(userId);
  }

  /**
   * Reset account
   */
  resetAccount(userId: string, newBalance?: number): VirtualBalance | undefined {
    return this.balanceManager.resetAccount(userId, newBalance);
  }

  /**
   * Calculate position margin
   */
  calculatePositionMargin(
    quantity: number,
    price: number,
    leverage: number
  ): number {
    return this.marginCalculator.calculateRequiredMargin(quantity, price, leverage);
  }

  /**
   * Calculate liquidation price
   */
  calculateLiquidationPrice(
    entryPrice: number,
    leverage: number,
    side: PositionSide
  ): number {
    return this.marginCalculator.calculateLiquidationPrice(entryPrice, leverage, side);
  }

  /**
   * Update positions with current prices
   */
  updatePrices(userId: string, prices: Map<string, number>): void {
    const account = this.balanceManager.getAccount(userId);
    if (!account) return;
    
    let totalUnrealizedPnl = 0;
    
    for (const position of account.positions.values()) {
      const currentPrice = prices.get(position.symbol);
      if (!currentPrice) continue;
      
      const { unrealizedPnl } = this.marginCalculator.calculatePnL(position, currentPrice);
      totalUnrealizedPnl += unrealizedPnl;
      
      // Update position
      position.markPrice = currentPrice;
      position.unrealizedPnl = unrealizedPnl;
      position.liquidationPrice = this.marginCalculator.calculateLiquidationPrice(
        position.entryPrice,
        position.leverage,
        position.side
      );
    }
    
    this.balanceManager.updateUnrealizedPnL(userId, totalUnrealizedPnl);
    
    // Check for liquidations
    this.liquidationSimulator.checkLiquidations(userId, prices);
  }

  /**
   * Open position
   */
  openPosition(
    userId: string,
    symbol: string,
    side: PositionSide,
    size: number,
    price: number,
    leverage: number
  ): SimulatedPosition | null {
    const account = this.balanceManager.getAccount(userId);
    if (!account) return null;
    
    const margin = this.marginCalculator.calculateRequiredMargin(size, price, leverage);
    
    // Lock margin
    const locked = this.balanceManager.lockMargin(
      userId,
      `pos_${symbol}_${side}`,
      margin
    );
    
    if (!locked) return null;
    
    const position: SimulatedPosition = {
      id: `pos_${symbol}_${side}_${Date.now()}`,
      symbol,
      side,
      size,
      entryPrice: price,
      markPrice: price,
      unrealizedPnl: 0,
      realizedPnl: 0,
      leverage,
      margin,
      liquidationPrice: this.marginCalculator.calculateLiquidationPrice(price, leverage, side),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    account.positions.set(`${symbol}_${side}`, position);
    
    this.emit('position_opened', { userId, position });
    
    return position;
  }

  /**
   * Close position
   */
  closePosition(
    userId: string,
    symbol: string,
    side: PositionSide,
    closePrice: number
  ): { pnl: number; position: SimulatedPosition } | null {
    const account = this.balanceManager.getAccount(userId);
    if (!account) return null;
    
    const position = account.positions.get(`${symbol}_${side}`);
    if (!position) return null;
    
    const { unrealizedPnl } = this.marginCalculator.calculatePnL(position, closePrice);
    
    // Realize PnL
    this.balanceManager.realizePnL(userId, position.id, unrealizedPnl, position.margin);
    
    // Remove position
    account.positions.delete(`${symbol}_${side}`);
    
    this.emit('position_closed', { userId, position, pnl: unrealizedPnl });
    
    return { pnl: unrealizedPnl, position };
  }

  /**
   * Get margin info
   */
  getMarginInfo(userId: string): MarginInfo | undefined {
    return this.balanceManager.getMarginInfo(userId);
  }

  /**
   * Get liquidation risk
   */
  getLiquidationRisk(
    position: SimulatedPosition,
    currentPrice: number
  ): ReturnType<LiquidationSimulator['calculateLiquidationRisk']> {
    return this.liquidationSimulator.calculateLiquidationRisk(position, currentPrice);
  }

  /**
   * Get margin call warning
   */
  getMarginCallWarning(
    userId: string,
    prices: Map<string, number>
  ): ReturnType<LiquidationSimulator['getMarginCallWarning']> {
    return this.liquidationSimulator.getMarginCallWarning(userId, prices);
  }

  /**
   * Get balance history
   */
  getBalanceHistory(userId: string): BalanceHistoryEntry[] {
    return this.balanceManager.getBalanceHistory(userId);
  }

  /**
   * Get statistics
   */
  getStatistics(userId: string): {
    totalTrades: number;
    winRate: number;
    totalPnL: number;
    maxDrawdown: number;
    sharpeRatio: number;
    averageWin: number;
    averageLoss: number;
    profitFactor: number;
  } {
    const history = this.balanceManager.getBalanceHistory(userId);
    const tradeHistory = history.filter(h => h.type === 'trade' || h.type === 'pnl');
    
    const wins = tradeHistory.filter(h => h.amount > 0);
    const losses = tradeHistory.filter(h => h.amount < 0);
    
    const totalPnL = tradeHistory.reduce((sum, h) => sum + h.amount, 0);
    const totalWins = wins.reduce((sum, h) => sum + h.amount, 0);
    const totalLosses = Math.abs(losses.reduce((sum, h) => sum + h.amount, 0));
    
    // Calculate max drawdown
    let maxBalance = 0;
    let maxDrawdown = 0;
    for (const entry of history) {
      maxBalance = Math.max(maxBalance, entry.balance);
      const drawdown = (maxBalance - entry.balance) / maxBalance * 100;
      maxDrawdown = Math.max(maxDrawdown, drawdown);
    }
    
    return {
      totalTrades: tradeHistory.length,
      winRate: tradeHistory.length > 0 ? (wins.length / tradeHistory.length) * 100 : 0,
      totalPnL,
      maxDrawdown,
      sharpeRatio: 0, // Would need more data for accurate calculation
      averageWin: wins.length > 0 ? totalWins / wins.length : 0,
      averageLoss: losses.length > 0 ? totalLosses / losses.length : 0,
      profitFactor: totalLosses > 0 ? totalWins / totalLosses : totalWins > 0 ? Infinity : 0
    };
  }
}

// ============================================
// Export
// ============================================

export function createRiskFreeEnvironment(
  initialBalance?: number,
  maxLeverage?: number
): RiskFreeEnvironment {
  return new RiskFreeEnvironment(initialBalance, maxLeverage);
}
