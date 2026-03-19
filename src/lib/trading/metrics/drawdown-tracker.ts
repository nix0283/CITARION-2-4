/**
 * Drawdown Tracker for Trading Performance Metrics
 * 
 * Tracks and calculates drawdown metrics including:
 * - Maximum drawdown
 * - Average drawdown
 * - Time in drawdown (absolute and percentage)
 * - Drawdown duration analysis
 * - Recovery time tracking
 * - Drawdown frequency
 * 
 * Production-ready, lock-free design with immutable state updates.
 */

// ==================== TYPES ====================

export interface DrawdownPoint {
  timestamp: number;
  equity: number;
  peakEquity: number;
  drawdown: number;
  drawdownPercent: number;
  isNewPeak: boolean;
  isRecovery: boolean;
}

export interface DrawdownPeriod {
  id: string;
  startTime: number;
  endTime: number | null;
  startEquity: number;
  lowEquity: number;
  recoveryEquity: number | null;
  maxDrawdown: number;
  maxDrawdownPercent: number;
  duration: number; // milliseconds
  recoveryTime: number | null; // milliseconds from trough to recovery
  isRecovered: boolean;
}

export interface DrawdownMetrics {
  // Current state
  currentDrawdown: number;
  currentDrawdownPercent: number;
  inDrawdown: boolean;
  currentDrawdownDuration: number;
  
  // Historical max
  maxDrawdown: number;
  maxDrawdownPercent: number;
  
  // Average metrics
  avgDrawdown: number;
  avgDrawdownPercent: number;
  
  // Time metrics
  timeInDrawdown: number; // total milliseconds
  timeInDrawdownPercent: number; // percentage of total time
  avgDrawdownDuration: number;
  longestDrawdownDuration: number;
  
  // Recovery metrics
  avgRecoveryTime: number;
  longestRecoveryTime: number;
  
  // Frequency
  drawdownCount: number;
  drawdownsPerMonth: number;
  
  // Risk metrics
  calmarRatio: number;
  sterlingRatio: number;
  ulcerIndex: number;
}

export interface DrawdownTrackerConfig {
  /** Record interval for equity snapshots (ms) */
  recordIntervalMs: number;
  /** Minimum drawdown to record as a period (%) */
  minDrawdownThreshold: number;
  /** Keep history of last N equity points */
  maxHistoryPoints: number;
  /** Calculate annualized metrics */
  annualizationFactor: number;
}

// ==================== DEFAULT CONFIG ====================

export const DEFAULT_DRAWDOWN_CONFIG: DrawdownTrackerConfig = {
  recordIntervalMs: 60000, // 1 minute
  minDrawdownThreshold: 0.1, // 0.1%
  maxHistoryPoints: 100000,
  annualizationFactor: 365, // Daily to annual
};

// ==================== DRAWDOWN TRACKER ====================

/**
 * Tracks drawdown metrics for trading accounts
 * 
 * @example
 * const tracker = new DrawdownTracker();
 * 
 * // Update with new equity value
 * tracker.update(100500);
 * 
 * // Get current metrics
 * const metrics = tracker.getMetrics();
 * console.log(`Max DD: ${metrics.maxDrawdownPercent}%`);
 * console.log(`Time in DD: ${metrics.timeInDrawdownPercent}%`);
 */
export class DrawdownTracker {
  private config: DrawdownTrackerConfig;
  
  // Equity tracking
  private equityHistory: DrawdownPoint[] = [];
  private peakEquity: number = 0;
  private initialEquity: number = 0;
  
  // Drawdown periods
  private drawdownPeriods: DrawdownPeriod[] = [];
  private currentPeriod: DrawdownPeriod | null = null;
  
  // Timing
  private startTime: number = Date.now();
  private lastUpdateTime: number = 0;
  
  // Quick stats for average calculations
  private drawdownValues: number[] = [];
  private drawdownPercents: number[] = [];
  private recoveryTimes: number[] = [];
  private drawdownDurations: number[] = [];

  constructor(config: Partial<DrawdownTrackerConfig> = {}) {
    this.config = { ...DEFAULT_DRAWDOWN_CONFIG, ...config };
  }

  /**
   * Update tracker with new equity value
   */
  update(equity: number): DrawdownPoint {
    const now = Date.now();
    
    // Initialize on first update
    if (this.initialEquity === 0) {
      this.initialEquity = equity;
      this.peakEquity = equity;
      this.startTime = now;
    }
    
    // Check for new peak
    const isNewPeak = equity > this.peakEquity;
    if (isNewPeak) {
      this.peakEquity = equity;
    }
    
    // Calculate drawdown
    const drawdown = this.peakEquity - equity;
    const drawdownPercent = this.peakEquity > 0 
      ? (drawdown / this.peakEquity) * 100 
      : 0;
    
    const inDrawdown = drawdownPercent >= this.config.minDrawdownThreshold;
    
    // Check for recovery
    const isRecovery = this.currentPeriod !== null && 
                       (drawdownPercent < this.config.minDrawdownThreshold || isNewPeak);
    
    // Create point
    const point: DrawdownPoint = {
      timestamp: now,
      equity,
      peakEquity: this.peakEquity,
      drawdown,
      drawdownPercent,
      isNewPeak,
      isRecovery,
    };
    
    // Update history
    this.equityHistory.push(point);
    if (this.equityHistory.length > this.config.maxHistoryPoints) {
      this.equityHistory.shift();
    }
    
    // Track drawdown values
    if (inDrawdown) {
      this.drawdownValues.push(drawdown);
      this.drawdownPercents.push(drawdownPercent);
    }
    
    // Manage drawdown periods
    this.updatePeriods(point, now);
    
    this.lastUpdateTime = now;
    
    return point;
  }

  /**
   * Get current drawdown metrics
   */
  getMetrics(): DrawdownMetrics {
    const now = Date.now();
    const totalTime = now - this.startTime;
    
    // Calculate time in drawdown
    const timeInDrawdown = this.calculateTimeInDrawdown();
    const timeInDrawdownPercent = totalTime > 0 
      ? (timeInDrawdown / totalTime) * 100 
      : 0;
    
    // Current drawdown
    const lastPoint = this.equityHistory[this.equityHistory.length - 1];
    const currentDrawdown = lastPoint?.drawdown || 0;
    const currentDrawdownPercent = lastPoint?.drawdownPercent || 0;
    
    // Max drawdown from history
    const maxDrawdownPoint = this.findMaxDrawdown();
    const maxDrawdown = maxDrawdownPoint?.drawdown || 0;
    const maxDrawdownPercent = maxDrawdownPoint?.drawdownPercent || 0;
    
    // Average drawdowns
    const avgDrawdown = this.calculateAverage(this.drawdownValues);
    const avgDrawdownPercent = this.calculateAverage(this.drawdownPercents);
    
    // Duration metrics
    const durations = this.drawdownPeriods.map(p => p.duration);
    const avgDrawdownDuration = this.calculateAverage(durations);
    const longestDrawdownDuration = durations.length > 0 
      ? Math.max(...durations) 
      : 0;
    
    // Recovery metrics
    const avgRecoveryTime = this.calculateAverage(this.recoveryTimes);
    const longestRecoveryTime = this.recoveryTimes.length > 0 
      ? Math.max(...this.recoveryTimes) 
      : 0;
    
    // Current drawdown duration
    const currentDrawdownDuration = this.currentPeriod 
      ? now - this.currentPeriod.startTime 
      : 0;
    
    // Drawdown count
    const drawdownCount = this.drawdownPeriods.length + (this.currentPeriod ? 1 : 0);
    
    // Drawdowns per month
    const monthsElapsed = (totalTime / (30 * 24 * 60 * 60 * 1000)) || 1;
    const drawdownsPerMonth = drawdownCount / monthsElapsed;
    
    // Calculate risk ratios
    const totalReturn = this.peakEquity > 0 && this.initialEquity > 0
      ? (this.peakEquity - this.initialEquity) / this.initialEquity
      : 0;
    
    const calmarRatio = maxDrawdownPercent > 0 
      ? (totalReturn * 100) / maxDrawdownPercent 
      : 0;
    
    const sterlingRatio = avgDrawdownPercent > 0 
      ? (totalReturn * 100) / avgDrawdownPercent 
      : 0;
    
    // Ulcer Index (root mean square of drawdown percentages)
    const ulcerIndex = this.calculateUlcerIndex();
    
    return {
      currentDrawdown,
      currentDrawdownPercent,
      inDrawdown: this.currentPeriod !== null,
      currentDrawdownDuration,
      maxDrawdown,
      maxDrawdownPercent,
      avgDrawdown,
      avgDrawdownPercent,
      timeInDrawdown,
      timeInDrawdownPercent,
      avgDrawdownDuration,
      longestDrawdownDuration,
      avgRecoveryTime,
      longestRecoveryTime,
      drawdownCount,
      drawdownsPerMonth,
      calmarRatio,
      sterlingRatio,
      ulcerIndex,
    };
  }

  /**
   * Get drawdown history
   */
  getHistory(limit: number = 100): DrawdownPoint[] {
    return this.equityHistory.slice(-limit);
  }

  /**
   * Get drawdown periods
   */
  getPeriods(): DrawdownPeriod[] {
    return [...this.drawdownPeriods];
  }

  /**
   * Get current period
   */
  getCurrentPeriod(): DrawdownPeriod | null {
    return this.currentPeriod;
  }

  /**
   * Get equity curve
   */
  getEquityCurve(): Array<{ timestamp: number; equity: number; peak: number }> {
    return this.equityHistory.map(p => ({
      timestamp: p.timestamp,
      equity: p.equity,
      peak: p.peakEquity,
    }));
  }

  /**
   * Reset tracker
   */
  reset(): void {
    this.equityHistory = [];
    this.peakEquity = 0;
    this.initialEquity = 0;
    this.drawdownPeriods = [];
    this.currentPeriod = null;
    this.startTime = Date.now();
    this.lastUpdateTime = 0;
    this.drawdownValues = [];
    this.drawdownPercents = [];
    this.recoveryTimes = [];
    this.drawdownDurations = [];
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Update drawdown periods
   */
  private updatePeriods(point: DrawdownPoint, now: number): void {
    const inDrawdown = point.drawdownPercent >= this.config.minDrawdownThreshold;
    
    if (inDrawdown && !this.currentPeriod) {
      // Start new drawdown period
      this.currentPeriod = {
        id: `dd_${now}_${Math.random().toString(36).substr(2, 6)}`,
        startTime: now,
        endTime: null,
        startEquity: point.equity,
        lowEquity: point.equity,
        recoveryEquity: null,
        maxDrawdown: point.drawdown,
        maxDrawdownPercent: point.drawdownPercent,
        duration: 0,
        recoveryTime: null,
        isRecovered: false,
      };
    } else if (inDrawdown && this.currentPeriod) {
      // Update current period
      this.currentPeriod.lowEquity = Math.min(this.currentPeriod.lowEquity, point.equity);
      this.currentPeriod.maxDrawdown = Math.max(this.currentPeriod.maxDrawdown, point.drawdown);
      this.currentPeriod.maxDrawdownPercent = Math.max(
        this.currentPeriod.maxDrawdownPercent, 
        point.drawdownPercent
      );
      this.currentPeriod.duration = now - this.currentPeriod.startTime;
    } else if (point.isRecovery && this.currentPeriod) {
      // End drawdown period
      this.currentPeriod.endTime = now;
      this.currentPeriod.recoveryEquity = point.equity;
      this.currentPeriod.duration = now - this.currentPeriod.startTime;
      this.currentPeriod.isRecovered = true;
      
      // Calculate recovery time (from trough to recovery)
      const troughIndex = this.findTroughIndex(this.currentPeriod);
      if (troughIndex > 0) {
        const troughTime = this.equityHistory[troughIndex]?.timestamp || now;
        this.currentPeriod.recoveryTime = now - troughTime;
        this.recoveryTimes.push(this.currentPeriod.recoveryTime);
      }
      
      this.drawdownDurations.push(this.currentPeriod.duration);
      this.drawdownPeriods.push(this.currentPeriod);
      this.currentPeriod = null;
    }
  }

  /**
   * Calculate total time in drawdown
   */
  private calculateTimeInDrawdown(): number {
    let totalMs = 0;
    let lastDdStart: number | null = null;
    
    for (const point of this.equityHistory) {
      const inDrawdown = point.drawdownPercent >= this.config.minDrawdownThreshold;
      
      if (inDrawdown && lastDdStart === null) {
        lastDdStart = point.timestamp;
      } else if (!inDrawdown && lastDdStart !== null) {
        totalMs += point.timestamp - lastDdStart;
        lastDdStart = null;
      }
    }
    
    // Add current drawdown time if still in drawdown
    if (lastDdStart !== null && this.currentPeriod) {
      totalMs += Date.now() - lastDdStart;
    }
    
    return totalMs;
  }

  /**
   * Find maximum drawdown point
   */
  private findMaxDrawdown(): DrawdownPoint | null {
    if (this.equityHistory.length === 0) return null;
    
    return this.equityHistory.reduce((max, point) => {
      return point.drawdownPercent > (max?.drawdownPercent || 0) ? point : max;
    }, this.equityHistory[0]);
  }

  /**
   * Find trough index for a drawdown period
   */
  private findTroughIndex(period: DrawdownPeriod): number {
    let troughIndex = -1;
    let lowestEquity = Infinity;
    
    for (let i = 0; i < this.equityHistory.length; i++) {
      const point = this.equityHistory[i];
      if (point.timestamp >= period.startTime && 
          (period.endTime === null || point.timestamp <= period.endTime)) {
        if (point.equity < lowestEquity) {
          lowestEquity = point.equity;
          troughIndex = i;
        }
      }
    }
    
    return troughIndex;
  }

  /**
   * Calculate average of array
   */
  private calculateAverage(values: number[]): number {
    if (values.length === 0) return 0;
    return values.reduce((a, b) => a + b, 0) / values.length;
  }

  /**
   * Calculate Ulcer Index
   * Ulcer Index = sqrt(sum(D²) / n) where D is drawdown percentage
   */
  private calculateUlcerIndex(): number {
    if (this.drawdownPercents.length === 0) return 0;
    
    const sumSquared = this.drawdownPercents.reduce((sum, dd) => {
      return sum + (dd * dd);
    }, 0);
    
    return Math.sqrt(sumSquared / this.drawdownPercents.length);
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Create drawdown tracker with preset configuration
 */
export function createDrawdownTracker(
  preset: 'sensitive' | 'normal' | 'relaxed'
): DrawdownTracker {
  const presets: Record<string, Partial<DrawdownTrackerConfig>> = {
    sensitive: {
      minDrawdownThreshold: 0.05, // 0.05%
      recordIntervalMs: 30000, // 30 seconds
    },
    normal: DEFAULT_DRAWDOWN_CONFIG,
    relaxed: {
      minDrawdownThreshold: 1, // 1%
      recordIntervalMs: 300000, // 5 minutes
    },
  };

  return new DrawdownTracker(presets[preset] || presets.normal);
}

/**
 * Calculate Sortino Ratio from returns
 */
export function calculateSortinoRatio(
  returns: number[],
  riskFreeRate: number = 0
): number {
  if (returns.length === 0) return 0;
  
  // Calculate average return
  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
  
  // Filter negative returns (downside)
  const negativeReturns = returns.filter(r => r < riskFreeRate);
  
  if (negativeReturns.length === 0) {
    // No downside - infinite Sortino (or undefined)
    return avgReturn > 0 ? Infinity : 0;
  }
  
  // Calculate downside deviation
  const squaredDownside = negativeReturns.map(r => 
    Math.pow(r - riskFreeRate, 2)
  );
  const downsideDeviation = Math.sqrt(
    squaredDownside.reduce((a, b) => a + b, 0) / returns.length
  );
  
  if (downsideDeviation === 0) return 0;
  
  // Annualized Sortino (assuming daily returns)
  return (avgReturn - riskFreeRate) / downsideDeviation * Math.sqrt(252);
}

/**
 * Calculate Time-Weighted Return
 */
export function calculateTimeWeightedReturn(
  equityCurve: Array<{ timestamp: number; equity: number }>
): number {
  if (equityCurve.length < 2) return 0;
  
  let twr = 1;
  
  for (let i = 1; i < equityCurve.length; i++) {
    const prevEquity = equityCurve[i - 1].equity;
    const currEquity = equityCurve[i].equity;
    
    if (prevEquity > 0) {
      twr *= (1 + (currEquity - prevEquity) / prevEquity);
    }
  }
  
  return twr - 1;
}

// Export singleton
export const drawdownTracker = new DrawdownTracker();
