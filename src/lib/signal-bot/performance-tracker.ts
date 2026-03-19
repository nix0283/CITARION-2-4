/**
 * Signal Performance Tracker
 * 
 * Production-ready tracking and analysis of signal performance.
 * Provides comprehensive metrics for evaluating signal quality and source reliability.
 * 
 * Features:
 * - Per-signal tracking with detailed results
 * - Source-based performance aggregation
 * - Win rate and profit factor calculation
 * - Sharpe ratio computation
 * - Confidence calibration
 * - Source ranking system
 * 
 * @created 2025-01 - Task 1-d
 */

// ============================================================================
// TYPES
// ============================================================================

/**
 * Signal being tracked
 */
export interface Signal {
  /** Unique signal identifier */
  id: string;
  /** Source of the signal (e.g., 'tradingview', 'telegram_channel_x') */
  source: string;
  /** Trading symbol */
  symbol: string;
  /** Signal direction */
  direction: 'LONG' | 'SHORT';
  /** Signal confidence (0-100) */
  confidence: number;
  /** Timestamp when signal was generated */
  timestamp: number;
  /** Optional entry price */
  entryPrice?: number;
  /** Optional stop loss price */
  stopLoss?: number;
  /** Optional take profit price */
  takeProfit?: number;
}

/**
 * Result of a signal execution
 */
export interface SignalResult {
  /** ID of the original signal */
  signalId: string;
  /** Source of the signal */
  source: string;
  /** Trading symbol */
  symbol: string;
  /** Direction of the trade */
  direction: 'LONG' | 'SHORT';
  /** Price at which position was entered */
  entryPrice: number;
  /** Price at which position was exited */
  exitPrice: number;
  /** Absolute PnL in quote currency */
  pnl: number;
  /** PnL as percentage */
  pnlPercent: number;
  /** Duration of the trade in milliseconds */
  duration: number;
  /** Timestamp when trade closed */
  timestamp: number;
  /** Whether the trade was profitable */
  success: boolean;
  /** Optional: Risk-reward ratio achieved */
  riskReward?: number;
  /** Optional: Maximum drawdown during trade */
  maxDrawdown?: number;
  /** Optional: Maximum profit during trade */
  maxProfit?: number;
}

/**
 * Aggregated performance metrics
 */
export interface SignalPerformance {
  /** Total number of signals tracked */
  totalSignals: number;
  /** Percentage of winning trades */
  winRate: number;
  /** Average profit on winning trades */
  avgWin: number;
  /** Average loss on losing trades */
  avgLoss: number;
  /** Profit factor (gross profit / gross loss) */
  profitFactor: number;
  /** Sharpe ratio of returns */
  sharpeRatio: number;
  /** Average trade duration in milliseconds */
  avgDuration: number;
  /** Best trade PnL */
  bestTrade: number;
  /** Worst trade PnL */
  worstTrade: number;
  /** Average confidence of signals */
  avgConfidence: number;
  /** Calibrated confidence based on actual performance */
  calibratedConfidence: number;
}

/**
 * Ranking of signal sources
 */
export interface SourceRanking {
  /** Source identifier */
  source: string;
  /** Total signals from this source */
  totalSignals: number;
  /** Win rate percentage */
  winRate: number;
  /** Profit factor */
  profitFactor: number;
  /** Average PnL */
  avgPnl: number;
  /** Sharpe ratio */
  sharpeRatio: number;
  /** Overall ranking score */
  score: number;
  /** Rank position (1 = best) */
  rank: number;
}

/**
 * Configuration for the performance tracker
 */
export interface PerformanceTrackerConfig {
  /** Minimum trades required for performance calculation */
  minTradesForStats: number;
  /** Decay factor for time-weighted performance */
  performanceDecayFactor: number;
  /** Maximum results to keep in memory */
  maxResultsHistory: number;
  /** Risk-free rate for Sharpe calculation (annual) */
  riskFreeRate: number;
}

/**
 * Default configuration
 */
export const DEFAULT_PERFORMANCE_TRACKER_CONFIG: PerformanceTrackerConfig = {
  minTradesForStats: 10,
  performanceDecayFactor: 0.95,
  maxResultsHistory: 10000,
  riskFreeRate: 0.02, // 2% annual
};

// ============================================================================
// SIGNAL PERFORMANCE TRACKER
// ============================================================================

/**
 * Signal Performance Tracker
 * 
 * Tracks and analyzes the performance of trading signals from various sources.
 * Provides comprehensive metrics for evaluating signal quality.
 * 
 * @example
 * ```typescript
 * const tracker = new SignalPerformanceTracker();
 * 
 * // Track a signal result
 * tracker.trackSignal(signal, result);
 * 
 * // Get overall performance
 * const performance = tracker.getPerformance();
 * 
 * // Get performance for a specific source
 * const sourcePerformance = tracker.getPerformance('tradingview');
 * 
 * // Get source rankings
 * const rankings = tracker.getSourceRanking();
 * ```
 */
export class SignalPerformanceTracker {
  private config: PerformanceTrackerConfig;
  
  /** All signal results */
  private results: SignalResult[] = [];
  
  /** Signals awaiting results */
  private pendingSignals: Map<string, Signal> = new Map();
  
  /** Performance cache by source */
  private performanceCache: Map<string | undefined, SignalPerformance> = new Map();
  
  /** Cache invalidation flag */
  private cacheValid = false;

  constructor(config: Partial<PerformanceTrackerConfig> = {}) {
    this.config = { ...DEFAULT_PERFORMANCE_TRACKER_CONFIG, ...config };
  }

  /**
   * Track a signal and its result
   * 
   * @param signal - The original signal
   * @param result - The execution result
   */
  trackSignal(signal: Signal, result: SignalResult): void {
    // Validate result matches signal
    if (result.signalId !== signal.id) {
      console.warn(
        `[PerformanceTracker] Signal ID mismatch: ${result.signalId} vs ${signal.id}`
      );
    }

    // Store the result
    this.results.push(result);
    
    // Remove from pending if present
    this.pendingSignals.delete(signal.id);
    
    // Trim history if needed
    if (this.results.length > this.config.maxResultsHistory) {
      this.results = this.results.slice(-this.config.maxResultsHistory);
    }
    
    // Invalidate cache
    this.cacheValid = false;
  }

  /**
   * Register a signal as pending (awaiting result)
   * 
   * @param signal - The signal to register
   */
  registerPendingSignal(signal: Signal): void {
    this.pendingSignals.set(signal.id, signal);
  }

  /**
   * Get performance metrics, optionally filtered by source
   * 
   * @param source - Optional source filter
   * @returns Performance metrics
   */
  getPerformance(source?: string): SignalPerformance {
    // Check cache
    const cacheKey = source ?? '__ALL__';
    if (this.cacheValid && this.performanceCache.has(cacheKey)) {
      return this.performanceCache.get(cacheKey)!;
    }

    // Filter results by source
    const filteredResults = source
      ? this.results.filter(r => r.source === source)
      : this.results;

    // Calculate performance metrics
    const performance = this.calculatePerformance(filteredResults);
    
    // Cache result
    this.performanceCache.set(cacheKey, performance);
    
    return performance;
  }

  /**
   * Calculate performance metrics from results
   */
  private calculatePerformance(results: SignalResult[]): SignalPerformance {
    const defaultPerformance: SignalPerformance = {
      totalSignals: 0,
      winRate: 0,
      avgWin: 0,
      avgLoss: 0,
      profitFactor: 0,
      sharpeRatio: 0,
      avgDuration: 0,
      bestTrade: 0,
      worstTrade: 0,
      avgConfidence: 0,
      calibratedConfidence: 0,
    };

    if (results.length < this.config.minTradesForStats) {
      return {
        ...defaultPerformance,
        totalSignals: results.length,
      };
    }

    // Separate wins and losses
    const wins = results.filter(r => r.success);
    const losses = results.filter(r => !r.success);

    // Calculate win rate
    const winRate = (wins.length / results.length) * 100;

    // Calculate average win and loss
    const avgWin = wins.length > 0
      ? wins.reduce((sum, r) => sum + r.pnl, 0) / wins.length
      : 0;
    
    const avgLoss = losses.length > 0
      ? Math.abs(losses.reduce((sum, r) => sum + r.pnl, 0) / losses.length)
      : 0;

    // Calculate profit factor
    const grossProfit = wins.reduce((sum, r) => sum + r.pnl, 0);
    const grossLoss = Math.abs(losses.reduce((sum, r) => sum + r.pnl, 0));
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;

    // Calculate Sharpe ratio
    const returns = results.map(r => r.pnlPercent);
    const sharpeRatio = this.calculateSharpeRatio(returns);

    // Calculate average duration
    const avgDuration = results.reduce((sum, r) => sum + r.duration, 0) / results.length;

    // Find best and worst trades
    const pnls = results.map(r => r.pnl);
    const bestTrade = Math.max(...pnls);
    const worstTrade = Math.min(...pnls);

    // Calibrate confidence based on win rate
    const calibratedConfidence = this.calibrateConfidence(winRate, profitFactor);

    return {
      totalSignals: results.length,
      winRate: Math.round(winRate * 100) / 100,
      avgWin: Math.round(avgWin * 100) / 100,
      avgLoss: Math.round(avgLoss * 100) / 100,
      profitFactor: isFinite(profitFactor) ? Math.round(profitFactor * 100) / 100 : profitFactor,
      sharpeRatio: Math.round(sharpeRatio * 100) / 100,
      avgDuration: Math.round(avgDuration),
      bestTrade: Math.round(bestTrade * 100) / 100,
      worstTrade: Math.round(worstTrade * 100) / 100,
      avgConfidence: 0, // Would need original signals to calculate
      calibratedConfidence: Math.round(calibratedConfidence * 100) / 100,
    };
  }

  /**
   * Calculate Sharpe ratio from returns
   */
  private calculateSharpeRatio(returns: number[]): number {
    if (returns.length < 2) return 0;

    const meanReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev === 0) return 0;

    // Annualize (assuming daily returns)
    const annualizedReturn = meanReturn * 252;
    const annualizedStdDev = stdDev * Math.sqrt(252);

    return (annualizedReturn - this.config.riskFreeRate) / annualizedStdDev;
  }

  /**
   * Calibrate confidence based on actual performance
   */
  private calibrateConfidence(winRate: number, profitFactor: number): number {
    // Base confidence on win rate
    let confidence = winRate;

    // Adjust for profit factor
    if (profitFactor > 2) {
      confidence = Math.min(100, confidence * 1.2);
    } else if (profitFactor < 1) {
      confidence = confidence * 0.8;
    }

    return Math.max(0, Math.min(100, confidence));
  }

  /**
   * Get ranking of all sources
   * 
   * @returns Array of source rankings sorted by score
   */
  getSourceRanking(): SourceRanking[] {
    // Get unique sources
    const sources = [...new Set(this.results.map(r => r.source))];

    // Calculate performance for each source
    const rankings: SourceRanking[] = sources.map(source => {
      const sourceResults = this.results.filter(r => r.source === source);
      const performance = this.calculatePerformance(sourceResults);

      // Calculate composite score
      const score = this.calculateSourceScore(performance);

      return {
        source,
        totalSignals: performance.totalSignals,
        winRate: performance.winRate,
        profitFactor: performance.profitFactor,
        avgPnl: sourceResults.reduce((sum, r) => sum + r.pnl, 0) / sourceResults.length,
        sharpeRatio: performance.sharpeRatio,
        score,
        rank: 0, // Will be set after sorting
      };
    });

    // Sort by score (descending)
    rankings.sort((a, b) => b.score - a.score);

    // Assign ranks
    rankings.forEach((ranking, index) => {
      ranking.rank = index + 1;
    });

    return rankings;
  }

  /**
   * Calculate composite score for source ranking
   */
  private calculateSourceScore(performance: SignalPerformance): number {
    // Weight factors for scoring
    const weights = {
      winRate: 0.25,
      profitFactor: 0.30,
      sharpeRatio: 0.25,
      sampleSize: 0.20,
    };

    // Normalize metrics to 0-100 scale
    const winRateScore = performance.winRate;
    const profitFactorScore = Math.min(100, performance.profitFactor * 25);
    const sharpeScore = Math.min(100, Math.max(0, performance.sharpeRatio + 2) * 25);
    
    // Sample size score (max at 100 trades)
    const sampleScore = Math.min(100, (performance.totalSignals / 100) * 100);

    return (
      winRateScore * weights.winRate +
      profitFactorScore * weights.profitFactor +
      sharpeScore * weights.sharpeRatio +
      sampleScore * weights.sampleSize
    );
  }

  /**
   * Get top N sources by performance
   * 
   * @param limit - Maximum number of sources to return
   * @returns Array of top source rankings
   */
  getTopSources(limit: number = 10): SourceRanking[] {
    const rankings = this.getSourceRanking();
    return rankings.slice(0, limit);
  }

  /**
   * Export all results as array
   * 
   * @returns Array of all signal results
   */
  exportHistory(): SignalResult[] {
    return [...this.results];
  }

  /**
   * Export results as CSV string
   * 
   * @returns CSV formatted string
   */
  exportAsCSV(): string {
    const headers = [
      'signalId',
      'source',
      'symbol',
      'direction',
      'entryPrice',
      'exitPrice',
      'pnl',
      'pnlPercent',
      'duration',
      'timestamp',
      'success',
    ];

    const rows = this.results.map(r => [
      r.signalId,
      r.source,
      r.symbol,
      r.direction,
      r.entryPrice,
      r.exitPrice,
      r.pnl,
      r.pnlPercent,
      r.duration,
      r.timestamp,
      r.success,
    ]);

    const csvRows = [headers.join(','), ...rows.map(r => r.join(','))];
    return csvRows.join('\n');
  }

  /**
   * Import results from array
   * 
   * @param results - Array of signal results to import
   */
  importHistory(results: SignalResult[]): void {
    this.results = [...results];
    this.cacheValid = false;
  }

  /**
   * Get results for a specific time range
   * 
   * @param startTime - Start timestamp (ms)
   * @param endTime - End timestamp (ms)
   * @returns Filtered results
   */
  getResultsByTimeRange(startTime: number, endTime: number): SignalResult[] {
    return this.results.filter(r => 
      r.timestamp >= startTime && r.timestamp <= endTime
    );
  }

  /**
   * Get results for a specific symbol
   * 
   * @param symbol - Trading symbol
   * @returns Filtered results
   */
  getResultsBySymbol(symbol: string): SignalResult[] {
    return this.results.filter(r => r.symbol === symbol);
  }

  /**
   * Get pending signals count
   * 
   * @returns Number of signals awaiting results
   */
  getPendingCount(): number {
    return this.pendingSignals.size;
  }

  /**
   * Get pending signals for a source
   * 
   * @param source - Source identifier
   * @returns Array of pending signals
   */
  getPendingSignals(source?: string): Signal[] {
    const pending = Array.from(this.pendingSignals.values());
    return source
      ? pending.filter(s => s.source === source)
      : pending;
  }

  /**
   * Clear old pending signals (timeout)
   * 
   * @param maxAgeMs - Maximum age in milliseconds
   * @returns Number of cleared signals
   */
  clearStalePendingSignals(maxAgeMs: number): number {
    const now = Date.now();
    let cleared = 0;

    for (const [id, signal] of this.pendingSignals) {
      if (now - signal.timestamp > maxAgeMs) {
        this.pendingSignals.delete(id);
        cleared++;
      }
    }

    return cleared;
  }

  /**
   * Get equity curve data
   * 
   * @returns Array of cumulative PnL over time
   */
  getEquityCurve(): Array<{ timestamp: number; cumulativePnl: number }> {
    const sortedResults = [...this.results].sort((a, b) => a.timestamp - b.timestamp);
    
    let cumulativePnl = 0;
    return sortedResults.map(r => {
      cumulativePnl += r.pnl;
      return { timestamp: r.timestamp, cumulativePnl };
    });
  }

  /**
   * Get drawdown history
   * 
   * @returns Array of drawdown data points
   */
  getDrawdownHistory(): Array<{ timestamp: number; drawdown: number; drawdownPercent: number }> {
    const equityCurve = this.getEquityCurve();
    
    if (equityCurve.length === 0) return [];

    let peak = equityCurve[0].cumulativePnl;
    
    return equityCurve.map(point => {
      if (point.cumulativePnl > peak) {
        peak = point.cumulativePnl;
      }
      
      const drawdown = peak - point.cumulativePnl;
      const drawdownPercent = peak > 0 ? (drawdown / peak) * 100 : 0;

      return {
        timestamp: point.timestamp,
        drawdown,
        drawdownPercent,
      };
    });
  }

  /**
   * Get maximum drawdown
   * 
   * @returns Maximum drawdown value and percentage
   */
  getMaxDrawdown(): { drawdown: number; drawdownPercent: number } {
    const drawdownHistory = this.getDrawdownHistory();
    
    if (drawdownHistory.length === 0) {
      return { drawdown: 0, drawdownPercent: 0 };
    }

    const maxDrawdown = drawdownHistory.reduce(
      (max, point) => point.drawdown > max.drawdown ? point : max,
      drawdownHistory[0]
    );

    return {
      drawdown: maxDrawdown.drawdown,
      drawdownPercent: maxDrawdown.drawdownPercent,
    };
  }

  /**
   * Get tracker statistics
   */
  getStats(): {
    totalResults: number;
    uniqueSources: number;
    uniqueSymbols: number;
    pendingSignals: number;
    oldestResult: number | null;
    newestResult: number | null;
  } {
    const sources = new Set(this.results.map(r => r.source));
    const symbols = new Set(this.results.map(r => r.symbol));

    const timestamps = this.results.map(r => r.timestamp);

    return {
      totalResults: this.results.length,
      uniqueSources: sources.size,
      uniqueSymbols: symbols.size,
      pendingSignals: this.pendingSignals.size,
      oldestResult: timestamps.length > 0 ? Math.min(...timestamps) : null,
      newestResult: timestamps.length > 0 ? Math.max(...timestamps) : null,
    };
  }

  /**
   * Clear all data
   */
  reset(): void {
    this.results = [];
    this.pendingSignals.clear();
    this.performanceCache.clear();
    this.cacheValid = false;
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default SignalPerformanceTracker;
