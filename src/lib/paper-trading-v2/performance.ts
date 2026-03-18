/**
 * Performance Tracker
 * Analytics and comparison for paper trading performance
 */

import { EventEmitter } from 'events';
import {
  PaperPerformanceMetrics,
  PerformanceReport,
  EquityPoint,
  TradeAnalysis,
  RiskAnalysis,
  LiveComparison,
} from './types';

// ============================================
// Performance Calculator
// ============================================

export class PerformanceCalculator {
  /**
   * Calculate comprehensive performance metrics
   */
  calculateMetrics(
    trades: TradeAnalysis[],
    equityCurve: EquityPoint[],
    initialBalance: number
  ): PaperPerformanceMetrics {
    const wins = trades.filter(t => t.pnl > 0);
    const losses = trades.filter(t => t.pnl <= 0);
    
    // Basic metrics
    const totalTrades = trades.length;
    const winningTrades = wins.length;
    const losingTrades = losses.length;
    const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
    
    // PnL metrics
    const totalPnl = trades.reduce((sum, t) => sum + t.pnl, 0);
    const totalPnlPercent = (totalPnl / initialBalance) * 100;
    const avgWin = wins.length > 0 ? wins.reduce((sum, t) => sum + t.pnl, 0) / wins.length : 0;
    const avgLoss = losses.length > 0 ? Math.abs(losses.reduce((sum, t) => sum + t.pnl, 0) / losses.length) : 0;
    const largestWin = wins.length > 0 ? Math.max(...wins.map(t => t.pnl)) : 0;
    const largestLoss = losses.length > 0 ? Math.min(...losses.map(t => t.pnl)) : 0;
    
    // Risk metrics
    const maxDrawdown = this.calculateMaxDrawdown(equityCurve);
    const currentDrawdown = equityCurve.length > 0 
      ? equityCurve[equityCurve.length - 1].drawdownPercent 
      : 0;
    const sharpeRatio = this.calculateSharpeRatio(equityCurve);
    const sortinoRatio = this.calculateSortinoRatio(equityCurve);
    const calmarRatio = this.calculateCalmarRatio(totalPnlPercent, maxDrawdown);
    const profitFactor = this.calculateProfitFactor(wins, losses);
    
    // Execution metrics
    const avgSlippage = trades.length > 0 
      ? trades.reduce((sum, t) => sum + t.slippage, 0) / trades.length 
      : 0;
    const avgHoldingTime = trades.length > 0 
      ? trades.reduce((sum, t) => sum + t.holdingTime, 0) / trades.length 
      : 0;
    
    // Time metrics
    const tradingDays = this.calculateTradingDays(equityCurve);
    
    return {
      totalTrades,
      winningTrades,
      losingTrades,
      winRate,
      totalPnl,
      totalPnlPercent,
      realizedPnl: totalPnl,
      unrealizedPnl: 0,
      avgWin,
      avgLoss,
      largestWin,
      largestLoss,
      maxDrawdown,
      currentDrawdown,
      sharpeRatio,
      sortinoRatio,
      calmarRatio,
      profitFactor,
      avgSlippage,
      avgLatency: 50, // Default
      fillRate: 100,
      partialFillRate: 0,
      avgHoldingTime,
      avgTradeDuration: avgHoldingTime,
      tradingDays
    };
  }

  /**
   * Calculate max drawdown
   */
  private calculateMaxDrawdown(equityCurve: EquityPoint[]): number {
    if (equityCurve.length === 0) return 0;
    
    let maxDrawdown = 0;
    let peak = equityCurve[0].equity;
    
    for (const point of equityCurve) {
      if (point.equity > peak) {
        peak = point.equity;
      }
      const drawdown = ((peak - point.equity) / peak) * 100;
      maxDrawdown = Math.max(maxDrawdown, drawdown);
    }
    
    return maxDrawdown;
  }

  /**
   * Calculate Sharpe ratio (annualized)
   */
  private calculateSharpeRatio(equityCurve: EquityPoint[]): number {
    if (equityCurve.length < 2) return 0;
    
    // Calculate returns
    const returns: number[] = [];
    for (let i = 1; i < equityCurve.length; i++) {
      const prevEquity = equityCurve[i - 1].equity;
      const currEquity = equityCurve[i].equity;
      if (prevEquity > 0) {
        returns.push((currEquity - prevEquity) / prevEquity);
      }
    }
    
    if (returns.length === 0) return 0;
    
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    
    if (stdDev === 0) return 0;
    
    // Annualize (assuming daily returns)
    const riskFreeRate = 0.02 / 252; // ~2% annual risk-free rate
    const sharpe = (avgReturn - riskFreeRate) / stdDev * Math.sqrt(252);
    
    return sharpe;
  }

  /**
   * Calculate Sortino ratio
   */
  private calculateSortinoRatio(equityCurve: EquityPoint[]): number {
    if (equityCurve.length < 2) return 0;
    
    const returns: number[] = [];
    for (let i = 1; i < equityCurve.length; i++) {
      const prevEquity = equityCurve[i - 1].equity;
      const currEquity = equityCurve[i].equity;
      if (prevEquity > 0) {
        returns.push((currEquity - prevEquity) / prevEquity);
      }
    }
    
    if (returns.length === 0) return 0;
    
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    
    // Downside deviation
    const negativeReturns = returns.filter(r => r < 0);
    if (negativeReturns.length === 0) return Infinity;
    
    const downsideVariance = negativeReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / negativeReturns.length;
    const downsideDev = Math.sqrt(downsideVariance);
    
    if (downsideDev === 0) return 0;
    
    const riskFreeRate = 0.02 / 252;
    return (avgReturn - riskFreeRate) / downsideDev * Math.sqrt(252);
  }

  /**
   * Calculate Calmar ratio
   */
  private calculateCalmarRatio(annualReturn: number, maxDrawdown: number): number {
    if (maxDrawdown === 0) return 0;
    return annualReturn / maxDrawdown;
  }

  /**
   * Calculate profit factor
   */
  private calculateProfitFactor(
    wins: TradeAnalysis[],
    losses: TradeAnalysis[]
  ): number {
    const totalWins = wins.reduce((sum, t) => sum + t.pnl, 0);
    const totalLosses = Math.abs(losses.reduce((sum, t) => sum + t.pnl, 0));
    
    if (totalLosses === 0) return totalWins > 0 ? Infinity : 0;
    return totalWins / totalLosses;
  }

  /**
   * Calculate trading days
   */
  private calculateTradingDays(equityCurve: EquityPoint[]): number {
    if (equityCurve.length === 0) return 0;
    
    const dates = new Set<string>();
    for (const point of equityCurve) {
      dates.add(point.timestamp.toDateString());
    }
    
    return dates.size;
  }
}

// ============================================
// Risk Analyzer
// ============================================

export class RiskAnalyzer {
  /**
   * Perform risk analysis
   */
  analyze(equityCurve: EquityPoint[], trades: TradeAnalysis[]): RiskAnalysis {
    const maxDrawdown = this.calculateMaxDrawdown(equityCurve);
    const maxDrawdownDuration = this.calculateMaxDrawdownDuration(equityCurve);
    const avgDrawdown = this.calculateAvgDrawdown(equityCurve);
    const recoveryFactor = this.calculateRecoveryFactor(equityCurve, trades);
    const riskOfRuin = this.calculateRiskOfRuin(trades);
    const valueAtRisk95 = this.calculateVaR(trades, 0.95);
    const expectedShortfall = this.calculateExpectedShortfall(trades, 0.95);
    const concentrationRisk = this.calculateConcentrationRisk(trades);
    
    return {
      maxDrawdown,
      maxDrawdownDuration,
      avgDrawdown,
      recoveryFactor,
      riskOfRuin,
      valueAtRisk95,
      expectedShortfall,
      concentrationRisk
    };
  }

  /**
   * Calculate max drawdown duration
   */
  private calculateMaxDrawdownDuration(equityCurve: EquityPoint[]): number {
    if (equityCurve.length < 2) return 0;
    
    let maxDuration = 0;
    let currentDuration = 0;
    let peak = equityCurve[0].equity;
    let inDrawdown = false;
    
    for (let i = 1; i < equityCurve.length; i++) {
      const point = equityCurve[i];
      
      if (point.equity >= peak) {
        peak = point.equity;
        if (inDrawdown) {
          maxDuration = Math.max(maxDuration, currentDuration);
          currentDuration = 0;
          inDrawdown = false;
        }
      } else {
        if (!inDrawdown) {
          inDrawdown = true;
        }
        currentDuration++;
      }
    }
    
    return maxDuration;
  }

  /**
   * Calculate average drawdown
   */
  private calculateAvgDrawdown(equityCurve: EquityPoint[]): number {
    if (equityCurve.length === 0) return 0;
    
    const drawdowns = equityCurve.map(p => p.drawdownPercent);
    return drawdowns.reduce((sum, d) => sum + d, 0) / drawdowns.length;
  }

  /**
   * Calculate recovery factor
   */
  private calculateRecoveryFactor(equityCurve: EquityPoint[], trades: TradeAnalysis[]): number {
    const totalPnl = trades.reduce((sum, t) => sum + t.pnl, 0);
    const maxDrawdown = this.calculateMaxDrawdown(equityCurve);
    
    if (maxDrawdown === 0) return 0;
    return totalPnl / maxDrawdown;
  }

  /**
   * Calculate risk of ruin (simplified)
   */
  private calculateRiskOfRuin(trades: TradeAnalysis[]): number {
    if (trades.length < 10) return 0.5;
    
    const wins = trades.filter(t => t.pnl > 0).length;
    const winRate = wins / trades.length;
    const avgWin = trades.filter(t => t.pnl > 0).reduce((sum, t) => sum + t.pnl, 0) / wins || 0;
    const avgLoss = Math.abs(trades.filter(t => t.pnl <= 0).reduce((sum, t) => sum + t.pnl, 0) / (trades.length - wins)) || 1;
    
    const r = avgWin / avgLoss;
    const p = winRate;
    
    // Risk of ruin formula
    if (r === 1) {
      return Math.pow((1 - p) / p, 100) || 0.5;
    }
    
    const riskOfRuin = (Math.pow((1 - p) / p, 100 / r) - 1) / (Math.pow(r, 100 / r) - 1);
    return Math.max(0, Math.min(1, riskOfRuin));
  }

  /**
   * Calculate Value at Risk
   */
  private calculateVaR(trades: TradeAnalysis[], confidence: number): number {
    if (trades.length === 0) return 0;
    
    const pnls = trades.map(t => t.pnl).sort((a, b) => a - b);
    const index = Math.floor((1 - confidence) * pnls.length);
    
    return Math.abs(pnls[index] || 0);
  }

  /**
   * Calculate Expected Shortfall (CVaR)
   */
  private calculateExpectedShortfall(trades: TradeAnalysis[], confidence: number): number {
    if (trades.length === 0) return 0;
    
    const pnls = trades.map(t => t.pnl).sort((a, b) => a - b);
    const tailIndex = Math.floor((1 - confidence) * pnls.length);
    const tail = pnls.slice(0, Math.max(1, tailIndex));
    
    return Math.abs(tail.reduce((sum, p) => sum + p, 0) / tail.length);
  }

  /**
   * Calculate concentration risk
   */
  private calculateConcentrationRisk(trades: TradeAnalysis[]): Map<string, number> {
    const riskBySymbol = new Map<string, number>();
    const totalPnl = Math.abs(trades.reduce((sum, t) => sum + t.pnl, 0)) || 1;
    
    const bySymbol = new Map<string, number>();
    for (const trade of trades) {
      const current = bySymbol.get(trade.symbol) || 0;
      bySymbol.set(trade.symbol, current + Math.abs(trade.pnl));
    }
    
    for (const [symbol, pnl] of bySymbol) {
      riskBySymbol.set(symbol, (pnl / totalPnl) * 100);
    }
    
    return riskBySymbol;
  }

  private calculateMaxDrawdown(equityCurve: EquityPoint[]): number {
    if (equityCurve.length === 0) return 0;
    
    let maxDrawdown = 0;
    let peak = equityCurve[0].equity;
    
    for (const point of equityCurve) {
      if (point.equity > peak) {
        peak = point.equity;
      }
      const drawdown = ((peak - point.equity) / peak) * 100;
      maxDrawdown = Math.max(maxDrawdown, drawdown);
    }
    
    return maxDrawdown;
  }
}

// ============================================
// Performance Tracker
// ============================================

export class PerformanceTracker extends EventEmitter {
  private calculator: PerformanceCalculator;
  private riskAnalyzer: RiskAnalyzer;
  private equityCurve: Map<string, EquityPoint[]> = new Map();
  private trades: Map<string, TradeAnalysis[]> = new Map();
  private initialBalances: Map<string, number> = new Map();

  constructor() {
    super();
    this.calculator = new PerformanceCalculator();
    this.riskAnalyzer = new RiskAnalyzer();
  }

  /**
   * Initialize account tracking
   */
  initializeAccount(accountId: string, initialBalance: number): void {
    this.equityCurve.set(accountId, []);
    this.trades.set(accountId, []);
    this.initialBalances.set(accountId, initialBalance);
    
    // Add initial equity point
    this.recordEquityPoint(accountId, initialBalance);
  }

  /**
   * Record equity point
   */
  recordEquityPoint(accountId: string, equity: number, balance?: number): void {
    const curve = this.equityCurve.get(accountId);
    if (!curve) return;
    
    const initialBalance = this.initialBalances.get(accountId) || equity;
    const peak = Math.max(...curve.map(p => p.equity), equity);
    const drawdown = peak - equity;
    const drawdownPercent = (drawdown / peak) * 100;
    
    const point: EquityPoint = {
      timestamp: new Date(),
      balance: balance ?? equity,
      equity,
      drawdown,
      drawdownPercent
    };
    
    curve.push(point);
    this.emit('equity_update', { accountId, point });
  }

  /**
   * Record trade
   */
  recordTrade(accountId: string, trade: TradeAnalysis): void {
    const trades = this.trades.get(accountId);
    if (!trades) return;
    
    trades.push(trade);
    this.emit('trade_recorded', { accountId, trade });
  }

  /**
   * Get current metrics
   */
  getMetrics(accountId: string): PaperPerformanceMetrics | null {
    const equityCurve = this.equityCurve.get(accountId);
    const trades = this.trades.get(accountId);
    const initialBalance = this.initialBalances.get(accountId);
    
    if (!equityCurve || !trades || !initialBalance) return null;
    
    return this.calculator.calculateMetrics(trades, equityCurve, initialBalance);
  }

  /**
   * Get risk analysis
   */
  getRiskAnalysis(accountId: string): RiskAnalysis | null {
    const equityCurve = this.equityCurve.get(accountId);
    const trades = this.trades.get(accountId);
    
    if (!equityCurve || !trades) return null;
    
    return this.riskAnalyzer.analyze(equityCurve, trades);
  }

  /**
   * Generate performance report
   */
  generateReport(accountId: string, period?: { start: Date; end: Date }): PerformanceReport | null {
    const equityCurve = this.equityCurve.get(accountId);
    const trades = this.trades.get(accountId);
    const initialBalance = this.initialBalances.get(accountId);
    
    if (!equityCurve || !trades || !initialBalance) return null;
    
    // Filter by period if specified
    let filteredCurve = equityCurve;
    let filteredTrades = trades;
    
    if (period) {
      filteredCurve = equityCurve.filter(p => 
        p.timestamp >= period.start && p.timestamp <= period.end
      );
      filteredTrades = trades.filter(t => 
        t.exitReason && new Date() >= period.start && new Date() <= period.end
      );
    }
    
    const metrics = this.calculator.calculateMetrics(filteredTrades, filteredCurve, initialBalance);
    const riskAnalysis = this.riskAnalyzer.analyze(filteredCurve, filteredTrades);
    
    return {
      id: `report_${accountId}_${Date.now()}`,
      accountId,
      period: period || {
        start: equityCurve[0]?.timestamp || new Date(),
        end: equityCurve[equityCurve.length - 1]?.timestamp || new Date()
      },
      metrics,
      equityCurve: filteredCurve,
      tradeAnalysis: filteredTrades,
      riskAnalysis,
      generatedAt: new Date()
    };
  }

  /**
   * Compare with live trading results
   */
  compareWithLive(
    paperAccountId: string,
    liveMetrics: Partial<PaperPerformanceMetrics>
  ): LiveComparison | null {
    const paperMetrics = this.getMetrics(paperAccountId);
    if (!paperMetrics) return null;
    
    const recommendations: string[] = [];
    
    if (liveMetrics.winRate !== undefined && liveMetrics.winRate !== null) {
      const winRateDiff = paperMetrics.winRate - liveMetrics.winRate;
      
      if (winRateDiff > 10) {
        recommendations.push('Paper trading shows higher win rate - verify execution conditions match live');
      } else if (winRateDiff < -10) {
        recommendations.push('Live trading outperforms paper - review paper trading setup');
      }
    }
    
    if (liveMetrics.totalPnl !== undefined && liveMetrics.totalPnl !== null) {
      const pnlDiff = paperMetrics.totalPnl - liveMetrics.totalPnl;
      
      if (pnlDiff > 0) {
        recommendations.push('Paper trading more profitable - consider slippage and execution differences');
      }
    }
    
    return {
      paperPnl: paperMetrics.totalPnl,
      livePnl: liveMetrics.totalPnl ?? null,
      pnlDifference: liveMetrics.totalPnl !== undefined && liveMetrics.totalPnl !== null
        ? paperMetrics.totalPnl - liveMetrics.totalPnl 
        : null,
      paperWinRate: paperMetrics.winRate,
      liveWinRate: liveMetrics.winRate ?? null,
      winRateDifference: liveMetrics.winRate !== undefined && liveMetrics.winRate !== null
        ? paperMetrics.winRate - liveMetrics.winRate 
        : null,
      correlationScore: null, // Would need more data
      recommendations
    };
  }

  /**
   * Clear tracking data
   */
  clearAccount(accountId: string): void {
    this.equityCurve.delete(accountId);
    this.trades.delete(accountId);
    this.initialBalances.delete(accountId);
  }
}

// ============================================
// Export Factory Functions
// ============================================

export function createPerformanceTracker(): PerformanceTracker {
  return new PerformanceTracker();
}

export function createPerformanceCalculator(): PerformanceCalculator {
  return new PerformanceCalculator();
}

export function createRiskAnalyzer(): RiskAnalyzer {
  return new RiskAnalyzer();
}
