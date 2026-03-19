/**
 * BB Bot Volume Filter
 * 
 * Filters trading signals based on volume criteria to ensure
 * trades are taken during active market conditions.
 * 
 * Features:
 * - Minimum volume ratio threshold
 * - Volume trend detection (increasing/decreasing)
 * - Configurable lookback period
 * - Dynamic threshold adjustment
 * 
 * @created 2025-01 - Task 1-c
 */

import type { Candle } from '@/lib/common-types';

// ==================== TYPES ====================

/**
 * Configuration for volume filter
 */
export interface VolumeFilterConfig {
  /** Whether the filter is enabled */
  enabled: boolean;
  /** Minimum volume ratio required (1.5 = 150% of average) */
  minVolumeRatio: number;
  /** Number of candles to calculate average volume */
  lookbackPeriod: number;
  /** Require volume to be increasing from previous candle */
  requireIncreasingVolume: boolean;
  /** Maximum allowed volume ratio (for spike detection) */
  maxVolumeRatio?: number;
  /** Use weighted average (recent volumes weighted higher) */
  useWeightedAverage?: boolean;
}

/**
 * Result of volume filter check
 */
export interface VolumeFilterResult {
  /** Whether the trade is allowed */
  allowed: boolean;
  /** Current candle volume */
  currentVolume: number;
  /** Calculated average volume */
  avgVolume: number;
  /** Ratio of current to average volume */
  ratio: number;
  /** Volume trend direction */
  volumeTrend: 'INCREASING' | 'DECREASING' | 'STABLE';
  /** Reason for the decision */
  reason: string;
  /** Additional details */
  details?: {
    /** Previous volume */
    prevVolume?: number;
    /** Volume percentile in lookback period */
    percentile?: number;
    /** Is volume spike detected */
    isSpike?: boolean;
  };
}

/**
 * Volume statistics for analysis
 */
export interface VolumeStats {
  /** Average volume over lookback period */
  average: number;
  /** Standard deviation of volume */
  stdDev: number;
  /** Minimum volume in period */
  min: number;
  /** Maximum volume in period */
  max: number;
  /** Median volume */
  median: number;
  /** Volume trend (-1 to 1) */
  trend: number;
}

// ==================== BB VOLUME FILTER ====================

/**
 * Volume filter for validating trading signals.
 * 
 * Ensures trades are executed during periods of sufficient
 * market activity to improve signal reliability.
 * 
 * @example
 * ```typescript
 * const filter = new BBVolumeFilter({
 *   enabled: true,
 *   minVolumeRatio: 1.5,
 *   lookbackPeriod: 20,
 *   requireIncreasingVolume: true
 * });
 * 
 * const result = filter.check(currentCandle, volumeHistory);
 * if (result.allowed) {
 *   // Execute trade
 * } else {
 *   console.log(`Volume filter blocked: ${result.reason}`);
 * }
 * ```
 */
export class BBVolumeFilter {
  /** Filter configuration */
  private config: VolumeFilterConfig;
  
  /** Cached volume statistics */
  private cachedStats: VolumeStats | null = null;
  
  /** Last calculation timestamp for cache invalidation */
  private lastCalculationTime: number = 0;
  
  /** Cache validity duration in ms */
  private readonly cacheValidityMs = 60000; // 1 minute

  /** Default configuration */
  private static readonly DEFAULT_CONFIG: VolumeFilterConfig = {
    enabled: true,
    minVolumeRatio: 1.5,
    lookbackPeriod: 20,
    requireIncreasingVolume: false,
    maxVolumeRatio: 10.0,
    useWeightedAverage: false,
  };

  constructor(config: Partial<VolumeFilterConfig> = {}) {
    this.config = { ...BBVolumeFilter.DEFAULT_CONFIG, ...config };
  }

  /**
   * Check if trading is allowed based on volume criteria.
   * 
   * @param candle - Current candle to check
   * @param volumes - Array of historical volumes (most recent last)
   * @returns Filter result with decision and details
   */
  check(candle: Candle, volumes: number[]): VolumeFilterResult {
    // If filter is disabled, always allow
    if (!this.config.enabled) {
      return {
        allowed: true,
        currentVolume: candle.volume,
        avgVolume: 0,
        ratio: 1,
        volumeTrend: 'STABLE',
        reason: 'Volume filter is disabled',
      };
    }

    // Need enough data for calculation
    const lookback = Math.min(this.config.lookbackPeriod, volumes.length);
    if (lookback < 5) {
      return {
        allowed: true,
        currentVolume: candle.volume,
        avgVolume: 0,
        ratio: 1,
        volumeTrend: 'STABLE',
        reason: 'Insufficient volume history, defaulting to allow',
      };
    }

    // Get relevant volumes
    const relevantVolumes = volumes.slice(-lookback);
    const currentVolume = candle.volume;
    
    // Calculate average volume
    const avgVolume = this.config.useWeightedAverage
      ? this.calculateWeightedAverage(relevantVolumes)
      : this.calculateSimpleAverage(relevantVolumes);

    // Calculate ratio
    const ratio = avgVolume > 0 ? currentVolume / avgVolume : 1;

    // Determine volume trend
    const volumeTrend = this.determineVolumeTrend(currentVolume, relevantVolumes);

    // Calculate percentile
    const percentile = this.calculateVolumePercentile(currentVolume, relevantVolumes);

    // Check if volume spike
    const isSpike = this.config.maxVolumeRatio 
      ? ratio > this.config.maxVolumeRatio 
      : false;

    // Build details
    const details: VolumeFilterResult['details'] = {
      prevVolume: relevantVolumes[relevantVolumes.length - 1],
      percentile,
      isSpike,
    };

    // Check conditions
    const reasons: string[] = [];

    // Check minimum ratio
    if (ratio < this.config.minVolumeRatio) {
      reasons.push(`Volume ratio ${ratio.toFixed(2)} below minimum ${this.config.minVolumeRatio}`);
    }

    // Check increasing volume requirement
    if (this.config.requireIncreasingVolume && volumeTrend === 'DECREASING') {
      reasons.push('Volume is decreasing');
    }

    // Check for volume spike (too high)
    if (isSpike) {
      reasons.push(`Volume spike detected: ratio ${ratio.toFixed(2)}`);
    }

    // Determine if allowed
    const allowed = reasons.length === 0;

    return {
      allowed,
      currentVolume,
      avgVolume,
      ratio,
      volumeTrend,
      reason: allowed 
        ? 'Volume criteria met' 
        : reasons.join('; '),
      details,
    };
  }

  /**
   * Calculate simple average of volumes.
   */
  private calculateSimpleAverage(volumes: number[]): number {
    if (volumes.length === 0) return 0;
    return volumes.reduce((sum, v) => sum + v, 0) / volumes.length;
  }

  /**
   * Calculate weighted average (recent volumes weighted higher).
   */
  private calculateWeightedAverage(volumes: number[]): number {
    if (volumes.length === 0) return 0;
    
    let weightedSum = 0;
    let totalWeight = 0;
    
    for (let i = 0; i < volumes.length; i++) {
      // Linear weighting: most recent = highest weight
      const weight = i + 1;
      weightedSum += volumes[i] * weight;
      totalWeight += weight;
    }
    
    return weightedSum / totalWeight;
  }

  /**
   * Calculate volume trend direction.
   */
  private calculateVolumeTrend(volumes: number[]): number {
    if (volumes.length < 3) return 0;
    
    // Use linear regression to determine trend
    const n = volumes.length;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;
    
    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += volumes[i];
      sumXY += i * volumes[i];
      sumX2 += i * i;
    }
    
    const denominator = n * sumX2 - sumX * sumX;
    if (denominator === 0) return 0;
    
    const slope = (n * sumXY - sumX * sumY) / denominator;
    
    // Normalize slope to -1 to 1 range
    const avgVolume = sumY / n;
    if (avgVolume === 0) return 0;
    
    // Slope as percentage of average per period
    const normalizedSlope = (slope / avgVolume) * n;
    
    // Clamp to -1 to 1
    return Math.max(-1, Math.min(1, normalizedSlope));
  }

  /**
   * Determine volume trend as categorical value.
   */
  private determineVolumeTrend(
    currentVolume: number, 
    volumes: number[]
  ): 'INCREASING' | 'DECREASING' | 'STABLE' {
    const trend = this.calculateVolumeTrend(volumes);
    
    // Also compare current to recent
    const recent = volumes.slice(-3);
    const recentAvg = this.calculateSimpleAverage(recent);
    
    // Use both methods for more robust detection
    const isIncreasing = trend > 0.1 && currentVolume > recentAvg;
    const isDecreasing = trend < -0.1 && currentVolume < recentAvg;
    
    if (isIncreasing) return 'INCREASING';
    if (isDecreasing) return 'DECREASING';
    return 'STABLE';
  }

  /**
   * Calculate percentile of current volume in historical context.
   */
  private calculateVolumePercentile(currentVolume: number, volumes: number[]): number {
    if (volumes.length === 0) return 50;
    
    const sortedVolumes = [...volumes].sort((a, b) => a - b);
    
    // Count how many volumes are below current
    let below = 0;
    for (const v of sortedVolumes) {
      if (v < currentVolume) {
        below++;
      } else {
        break;
      }
    }
    
    return (below / volumes.length) * 100;
  }

  /**
   * Get comprehensive volume statistics.
   */
  getStats(volumes: number[]): VolumeStats {
    const lookback = Math.min(this.config.lookbackPeriod, volumes.length);
    const relevantVolumes = volumes.slice(-lookback);
    
    if (relevantVolumes.length === 0) {
      return {
        average: 0,
        stdDev: 0,
        min: 0,
        max: 0,
        median: 0,
        trend: 0,
      };
    }

    const average = this.calculateSimpleAverage(relevantVolumes);
    
    // Standard deviation
    const squaredDiffs = relevantVolumes.map(v => Math.pow(v - average, 2));
    const variance = squaredDiffs.reduce((sum, v) => sum + v, 0) / relevantVolumes.length;
    const stdDev = Math.sqrt(variance);
    
    // Min/Max
    const sorted = [...relevantVolumes].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    
    // Median
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 !== 0
      ? sorted[mid]
      : (sorted[mid - 1] + sorted[mid]) / 2;
    
    // Trend
    const trend = this.calculateVolumeTrend(relevantVolumes);
    
    return {
      average,
      stdDev,
      min,
      max,
      median,
      trend,
    };
  }

  /**
   * Update filter configuration.
   */
  updateConfig(config: Partial<VolumeFilterConfig>): void {
    this.config = { ...this.config, ...config };
    // Invalidate cache
    this.cachedStats = null;
  }

  /**
   * Get current configuration.
   */
  getConfig(): VolumeFilterConfig {
    return { ...this.config };
  }

  /**
   * Check if filter is enabled.
   */
  isEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Enable or disable the filter.
   */
  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
  }

  /**
   * Set minimum volume ratio.
   */
  setMinVolumeRatio(ratio: number): void {
    if (ratio <= 0) {
      throw new Error('Minimum volume ratio must be positive');
    }
    this.config.minVolumeRatio = ratio;
  }

  /**
   * Set lookback period.
   */
  setLookbackPeriod(period: number): void {
    if (period < 5) {
      throw new Error('Lookback period must be at least 5');
    }
    this.config.lookbackPeriod = period;
  }

  /**
   * Analyze volume profile for a candle.
   * Returns additional analysis metrics for advanced filtering.
   */
  analyzeProfile(candle: Candle, volumes: number[]): {
    /** Volume strength score (0-100) */
    strengthScore: number;
    /** Is this a high-volume candle */
    isHighVolume: boolean;
    /** Is this a low-volume candle */
    isLowVolume: boolean;
    /** Volume z-score */
    zScore: number;
    /** Filter result */
    filterResult: VolumeFilterResult;
  } {
    const result = this.check(candle, volumes);
    const stats = this.getStats(volumes);
    
    // Calculate z-score
    const zScore = stats.stdDev > 0 
      ? (candle.volume - stats.average) / stats.stdDev 
      : 0;
    
    // Calculate strength score (0-100)
    // Based on percentile position
    const percentile = result.details?.percentile ?? 50;
    const strengthScore = percentile;
    
    // Determine high/low volume
    const isHighVolume = percentile >= 75;
    const isLowVolume = percentile <= 25;
    
    return {
      strengthScore,
      isHighVolume,
      isLowVolume,
      zScore,
      filterResult: result,
    };
  }

  /**
   * Batch check multiple candles.
   * Useful for backtesting or historical analysis.
   */
  batchCheck(candles: Candle[]): VolumeFilterResult[] {
    const results: VolumeFilterResult[] = [];
    const volumes: number[] = [];
    
    for (let i = 0; i < candles.length; i++) {
      const candle = candles[i];
      
      // For first few candles, we may not have enough history
      if (i < this.config.lookbackPeriod) {
        results.push({
          allowed: true,
          currentVolume: candle.volume,
          avgVolume: 0,
          ratio: 1,
          volumeTrend: 'STABLE',
          reason: 'Insufficient history for volume filter',
        });
      } else {
        results.push(this.check(candle, volumes));
      }
      
      volumes.push(candle.volume);
    }
    
    return results;
  }

  /**
   * Get volume filter health status.
   * Returns diagnostic information about the filter state.
   */
  getHealthStatus(volumes: number[]): {
    status: 'HEALTHY' | 'WARNING' | 'CRITICAL';
    message: string;
    stats: VolumeStats;
    recommendations: string[];
  } {
    const stats = this.getStats(volumes);
    const recommendations: string[] = [];
    let status: 'HEALTHY' | 'WARNING' | 'CRITICAL' = 'HEALTHY';
    let message = 'Volume filter is operating normally';

    // Check for issues
    if (stats.average === 0) {
      status = 'CRITICAL';
      message = 'No volume data available';
      recommendations.push('Ensure volume data is being collected');
    } else if (stats.trend < -0.5) {
      status = 'WARNING';
      message = 'Volume is trending down significantly';
      recommendations.push('Consider adjusting minVolumeRatio lower during low activity');
    } else if (stats.stdDev > stats.average) {
      status = 'WARNING';
      message = 'High volume volatility detected';
      recommendations.push('Consider using weighted average for more stable filtering');
    }

    // Check ratio feasibility
    const maxRecent = Math.max(...volumes.slice(-this.config.lookbackPeriod));
    if (maxRecent < stats.average * this.config.minVolumeRatio) {
      status = 'WARNING';
      message = 'Min volume ratio may be too high for current market';
      recommendations.push(`Consider lowering minVolumeRatio below ${this.config.minVolumeRatio}`);
    }

    return {
      status,
      message,
      stats,
      recommendations,
    };
  }
}

export default BBVolumeFilter;
