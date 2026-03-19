/**
 * Volatility Rebalance Module
 * 
 * Automatically adjusts grid parameters based on market volatility changes.
 * Provides intelligent grid rebalancing to optimize trading performance
 * during varying market conditions.
 * 
 * Features:
 * - Volatility-based grid adjustment
 * - Rate-limited rebalancing to prevent over-trading
 * - Historical rebalance tracking
 * - Configurable thresholds and limits
 * 
 * @module grid-bot/volatility-rebalance
 */

import { GridBotEngine } from './grid-bot-engine';
import { GridLevel, GridBotConfig, GridBotState } from './types';

// ==================== TYPES ====================

/**
 * Configuration for volatility-based rebalancing
 */
export interface RebalanceConfig {
  /** Base volatility level for reference (annualized, e.g., 0.5 for 50%) */
  baseVolatility: number;
  /** Threshold for triggering rebalance (e.g., 0.5 = 50% change in volatility) */
  rebalanceThreshold: number;
  /** Minimum time between rebalances in milliseconds */
  minRebalanceInterval: number;
  /** Maximum number of rebalances per day */
  maxRebalancePerDay: number;
  /** Enable grid widening during high volatility */
  enableGridWidening: boolean;
  /** Maximum grid width multiplier during high volatility */
  maxGridWidthMultiplier: number;
  /** Enable grid narrowing during low volatility */
  enableGridNarrowing: boolean;
  /** Minimum grid width multiplier during low volatility */
  minGridWidthMultiplier: number;
  /** Volatility lookback period for smoothing (number of samples) */
  volatilityLookback: number;
  /** Minimum volatility change to consider (filters noise) */
  minVolatilityChange: number;
}

/**
 * Result of a rebalance operation
 */
export interface RebalanceResult {
  /** Whether rebalancing was performed */
  rebalanced: boolean;
  /** Reason for rebalance or skip */
  reason: string;
  /** Grid levels before rebalance */
  oldLevels: GridLevel[];
  /** Grid levels after rebalance (same as old if not rebalanced) */
  newLevels: GridLevel[];
  /** Timestamp of the rebalance check */
  timestamp: number;
  /** Volatility at time of check */
  volatility: number;
  /** Volatility change percentage */
  volatilityChangePercent: number;
  /** Grid width adjustment applied */
  widthAdjustment: number;
  /** Number of rebalances today */
  rebalancesToday: number;
}

/**
 * Internal record of a rebalance event
 */
interface RebalanceRecord {
  timestamp: number;
  volatility: number;
  oldLevelCount: number;
  newLevelCount: number;
  widthAdjustment: number;
  reason: string;
}

/**
 * Volatility tracking data
 */
interface VolatilityTracker {
  samples: number[];
  lastIndex: number;
  current: number;
  smoothed: number;
}

// ==================== CONSTANTS ====================

const DEFAULT_REBALANCE_CONFIG: RebalanceConfig = {
  baseVolatility: 0.5, // 50% annualized
  rebalanceThreshold: 0.5, // 50% change triggers rebalance
  minRebalanceInterval: 60 * 60 * 1000, // 1 hour
  maxRebalancePerDay: 4,
  enableGridWidening: true,
  maxGridWidthMultiplier: 2.0,
  enableGridNarrowing: true,
  minGridWidthMultiplier: 0.5,
  volatilityLookback: 20,
  minVolatilityChange: 0.05, // 5% minimum change
};

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

// ==================== VOLATILITY REBALANCE CLASS ====================

/**
 * Volatility Rebalance
 * 
 * Manages automatic grid rebalancing based on market volatility changes.
 * Integrates with GridBotEngine to adjust grid parameters dynamically.
 * 
 * @example
 * ```typescript
 * const config: RebalanceConfig = {
 *   baseVolatility: 0.5,
 *   rebalanceThreshold: 0.5,
 *   minRebalanceInterval: 3600000, // 1 hour
 *   maxRebalancePerDay: 4,
 * };
 * 
 * const rebalance = new VolatilityRebalance(config, gridBotEngine);
 * 
 * // Check and potentially rebalance
 * const result = await rebalance.checkAndRebalance(currentVolatility);
 * 
 * if (result.rebalanced) {
 *   console.log('Grid rebalanced:', result.reason);
 * }
 * ```
 */
export class VolatilityRebalance {
  private config: RebalanceConfig;
  private gridEngine: GridBotEngine;
  private rebalanceHistory: RebalanceRecord[] = [];
  private volatilityTracker: VolatilityTracker;
  private lastRebalanceTime: number = 0;
  private rebalancesToday: number = 0;
  private lastDayReset: number = Date.now();

  constructor(config: Partial<RebalanceConfig>, gridEngine: GridBotEngine) {
    this.config = { ...DEFAULT_REBALANCE_CONFIG, ...config };
    this.gridEngine = gridEngine;
    
    // Initialize volatility tracker
    this.volatilityTracker = {
      samples: new Array(this.config.volatilityLookback).fill(this.config.baseVolatility),
      lastIndex: 0,
      current: this.config.baseVolatility,
      smoothed: this.config.baseVolatility,
    };
  }

  // =================--- PUBLIC METHODS -------------------//

  /**
   * Check if rebalancing is needed and perform it if necessary
   * 
   * @param currentVolatility - Current market volatility (annualized)
   * @returns Result of the rebalance check/operation
   */
  async checkAndRebalance(currentVolatility: number): Promise<RebalanceResult> {
    const timestamp = Date.now();
    const state = this.gridEngine.getState();
    const config = this.gridEngine.getConfig();

    // Update volatility tracking
    this.updateVolatilityTracker(currentVolatility);

    // Get current grid levels
    const oldLevels = [...state.gridLevels];

    // Calculate volatility change
    const volatilityChangePercent = this.calculateVolatilityChange();

    // Check if rebalancing is needed
    const shouldRebalance = this.shouldRebalance(currentVolatility, volatilityChangePercent);

    if (!shouldRebalance.needed) {
      return this.createResult(
        false,
        shouldRebalance.reason,
        oldLevels,
        oldLevels,
        timestamp,
        currentVolatility,
        volatilityChangePercent,
        1.0
      );
    }

    // Perform rebalancing
    const { newLevels, widthAdjustment } = await this.rebalanceGrid(
      currentVolatility,
      volatilityChangePercent
    );

    // Record the rebalance
    this.recordRebalance({
      timestamp,
      volatility: currentVolatility,
      oldLevelCount: oldLevels.length,
      newLevelCount: newLevels.length,
      widthAdjustment,
      reason: shouldRebalance.reason,
    });

    return this.createResult(
      true,
      shouldRebalance.reason,
      oldLevels,
      newLevels,
      timestamp,
      currentVolatility,
      volatilityChangePercent,
      widthAdjustment
    );
  }

  /**
   * Get rebalance history
   * 
   * @param limit - Maximum number of records to return
   * @returns Array of rebalance records
   */
  getRebalanceHistory(limit?: number): RebalanceResult[] {
    const history = this.rebalanceHistory.map((record) => ({
      rebalanced: true,
      reason: record.reason,
      oldLevels: [],
      newLevels: [],
      timestamp: record.timestamp,
      volatility: record.volatility,
      volatilityChangePercent: 0,
      widthAdjustment: record.widthAdjustment,
      rebalancesToday: 0,
    }));

    return limit ? history.slice(-limit) : history;
  }

  /**
   * Get current volatility statistics
   */
  getVolatilityStats(): {
    current: number;
    smoothed: number;
    base: number;
    changePercent: number;
  } {
    return {
      current: this.volatilityTracker.current,
      smoothed: this.volatilityTracker.smoothed,
      base: this.config.baseVolatility,
      changePercent: this.calculateVolatilityChange(),
    };
  }

  /**
   * Get current rebalance statistics
   */
  getRebalanceStats(): {
    totalRebalances: number;
    rebalancesToday: number;
    lastRebalanceTime: number | null;
    timeSinceLastRebalance: number | null;
    nextRebalanceAvailable: number | null;
  } {
    const now = Date.now();
    const lastRebalance = this.rebalanceHistory[this.rebalanceHistory.length - 1];

    return {
      totalRebalances: this.rebalanceHistory.length,
      rebalancesToday: this.rebalancesToday,
      lastRebalanceTime: lastRebalance?.timestamp ?? null,
      timeSinceLastRebalance: lastRebalance ? now - lastRebalance.timestamp : null,
      nextRebalanceAvailable: this.getNextRebalanceTime(),
    };
  }

  /**
   * Force a rebalance regardless of conditions
   * Use with caution - this bypasses rate limits
   */
  async forceRebalance(reason: string = 'Manual trigger'): Promise<RebalanceResult> {
    const timestamp = Date.now();
    const state = this.gridEngine.getState();
    const oldLevels = [...state.gridLevels];

    const { newLevels, widthAdjustment } = await this.rebalanceGrid(
      this.volatilityTracker.current,
      0
    );

    this.recordRebalance({
      timestamp,
      volatility: this.volatilityTracker.current,
      oldLevelCount: oldLevels.length,
      newLevelCount: newLevels.length,
      widthAdjustment,
      reason: `FORCED: ${reason}`,
    });

    return this.createResult(
      true,
      `Forced rebalance: ${reason}`,
      oldLevels,
      newLevels,
      timestamp,
      this.volatilityTracker.current,
      0,
      widthAdjustment
    );
  }

  /**
   * Reset daily rebalance counter
   */
  resetDailyCounter(): void {
    this.rebalancesToday = 0;
    this.lastDayReset = Date.now();
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<RebalanceConfig>): void {
    this.config = { ...this.config, ...newConfig };
    
    // Reinitialize volatility tracker if lookback changed
    if (newConfig.volatilityLookback !== undefined) {
      const oldSamples = this.volatilityTracker.samples;
      this.volatilityTracker.samples = new Array(this.config.volatilityLookback)
        .fill(this.config.baseVolatility);
      
      // Copy over existing samples
      const copyCount = Math.min(oldSamples.length, this.config.volatilityLookback);
      for (let i = 0; i < copyCount; i++) {
        this.volatilityTracker.samples[i] = oldSamples[i];
      }
    }
  }

  // =================--- PRIVATE METHODS -------------------//

  /**
   * Update volatility tracker with new sample
   */
  private updateVolatilityTracker(volatility: number): void {
    this.volatilityTracker.current = volatility;
    this.volatilityTracker.samples[this.volatilityTracker.lastIndex] = volatility;
    this.volatilityTracker.lastIndex = 
      (this.volatilityTracker.lastIndex + 1) % this.config.volatilityLookback;

    // Calculate smoothed volatility
    const sum = this.volatilityTracker.samples.reduce((a, b) => a + b, 0);
    this.volatilityTracker.smoothed = sum / this.volatilityTracker.samples.length;
  }

  /**
   * Calculate percentage change from base volatility
   */
  private calculateVolatilityChange(): number {
    if (this.config.baseVolatility === 0) return 0;
    return (this.volatilityTracker.smoothed - this.config.baseVolatility) / this.config.baseVolatility;
  }

  /**
   * Determine if rebalancing is needed
   */
  private shouldRebalance(
    currentVolatility: number,
    volatilityChangePercent: number
  ): { needed: boolean; reason: string } {
    const now = Date.now();

    // Check daily limit
    this.checkDailyReset();
    if (this.rebalancesToday >= this.config.maxRebalancePerDay) {
      return {
        needed: false,
        reason: `Daily rebalance limit reached (${this.config.maxRebalancePerDay})`,
      };
    }

    // Check minimum interval
    const timeSinceLastRebalance = now - this.lastRebalanceTime;
    if (timeSinceLastRebalance < this.config.minRebalanceInterval) {
      const waitTime = this.config.minRebalanceInterval - timeSinceLastRebalance;
      return {
        needed: false,
        reason: `Minimum interval not reached (wait ${Math.round(waitTime / 60000)} minutes)`,
      };
    }

    // Check minimum volatility change (noise filter)
    if (Math.abs(volatilityChangePercent) < this.config.minVolatilityChange) {
      return {
        needed: false,
        reason: 'Volatility change below minimum threshold (noise filter)',
      };
    }

    // Check if change exceeds threshold
    if (Math.abs(volatilityChangePercent) >= this.config.rebalanceThreshold) {
      const direction = volatilityChangePercent > 0 ? 'increased' : 'decreased';
      return {
        needed: true,
        reason: `Volatility ${direction} by ${(Math.abs(volatilityChangePercent) * 100).toFixed(1)}%`,
      };
    }

    return {
      needed: false,
      reason: 'No significant volatility change detected',
    };
  }

  /**
   * Perform grid rebalancing
   */
  private async rebalanceGrid(
    currentVolatility: number,
    volatilityChangePercent: number
  ): Promise<{ newLevels: GridLevel[]; widthAdjustment: number }> {
    const state = this.gridEngine.getState();
    const config = this.gridEngine.getConfig();

    // Calculate width adjustment based on volatility
    const widthAdjustment = this.calculateWidthAdjustment(volatilityChangePercent);

    // Calculate new price range
    const currentSpread = state.currentUpperPrice - state.currentLowerPrice;
    const currentMid = (state.currentUpperPrice + state.currentLowerPrice) / 2;
    const newSpread = currentSpread * widthAdjustment;

    const newLowerPrice = currentMid - newSpread / 2;
    const newUpperPrice = currentMid + newSpread / 2;

    // Generate new grid levels
    const newLevels = this.generateNewLevels(
      newLowerPrice,
      newUpperPrice,
      config.gridLevels,
      config.gridType
    );

    return { newLevels, widthAdjustment };
  }

  /**
   * Calculate grid width adjustment multiplier
   */
  private calculateWidthAdjustment(volatilityChangePercent: number): number {
    // Increase grid width during high volatility
    if (volatilityChangePercent > 0 && this.config.enableGridWidening) {
      const adjustment = 1 + Math.min(volatilityChangePercent, 1);
      return Math.min(adjustment, this.config.maxGridWidthMultiplier);
    }

    // Decrease grid width during low volatility
    if (volatilityChangePercent < 0 && this.config.enableGridNarrowing) {
      const adjustment = 1 + Math.max(volatilityChangePercent, -0.5);
      return Math.max(adjustment, this.config.minGridWidthMultiplier);
    }

    return 1.0; // No adjustment
  }

  /**
   * Generate new grid levels
   */
  private generateNewLevels(
    lowerPrice: number,
    upperPrice: number,
    levelCount: number,
    gridType: string
  ): GridLevel[] {
    const prices: number[] = [];

    if (gridType === 'geometric') {
      const ratio = Math.pow(upperPrice / lowerPrice, 1 / (levelCount - 1));
      for (let i = 0; i < levelCount; i++) {
        prices.push(lowerPrice * Math.pow(ratio, i));
      }
    } else {
      // Arithmetic (default)
      const step = (upperPrice - lowerPrice) / (levelCount - 1);
      for (let i = 0; i < levelCount; i++) {
        prices.push(lowerPrice + step * i);
      }
    }

    return prices.map((price, index) => ({
      index,
      price,
      quantity: 0, // Will be calculated by engine
      filled: false,
    }));
  }

  /**
   * Record a rebalance event
   */
  private recordRebalance(record: RebalanceRecord): void {
    this.rebalanceHistory.push(record);
    this.lastRebalanceTime = record.timestamp;
    this.rebalancesToday++;

    // Keep history manageable
    if (this.rebalanceHistory.length > 1000) {
      this.rebalanceHistory = this.rebalanceHistory.slice(-500);
    }
  }

  /**
   * Check and reset daily counter if needed
   */
  private checkDailyReset(): void {
    const now = Date.now();
    if (now - this.lastDayReset >= MILLISECONDS_PER_DAY) {
      this.resetDailyCounter();
    }
  }

  /**
   * Get time until next rebalance is allowed
   */
  private getNextRebalanceTime(): number | null {
    if (this.rebalancesToday >= this.config.maxRebalancePerDay) {
      // Return time until daily reset
      return this.lastDayReset + MILLISECONDS_PER_DAY - Date.now();
    }

    const timeSinceLastRebalance = Date.now() - this.lastRebalanceTime;
    if (timeSinceLastRebalance < this.config.minRebalanceInterval) {
      return this.config.minRebalanceInterval - timeSinceLastRebalance;
    }

    return 0; // Can rebalance now
  }

  /**
   * Create a rebalance result object
   */
  private createResult(
    rebalanced: boolean,
    reason: string,
    oldLevels: GridLevel[],
    newLevels: GridLevel[],
    timestamp: number,
    volatility: number,
    volatilityChangePercent: number,
    widthAdjustment: number
  ): RebalanceResult {
    return {
      rebalanced,
      reason,
      oldLevels,
      newLevels,
      timestamp,
      volatility,
      volatilityChangePercent,
      widthAdjustment,
      rebalancesToday: this.rebalancesToday,
    };
  }
}

// =================--- HELPER FUNCTIONS -------------------//

/**
 * Calculate annualized volatility from price returns
 */
export function calculateAnnualizedVolatility(
  returns: number[],
  periodsPerYear: number = 365 * 24 // For hourly data
): number {
  if (returns.length < 2) return 0;

  const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length;
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
  const stdDev = Math.sqrt(variance);

  return stdDev * Math.sqrt(periodsPerYear);
}

/**
 * Calculate rolling volatility from price series
 */
export function calculateRollingVolatility(
  prices: number[],
  windowSize: number = 20,
  periodsPerYear: number = 365 * 24
): number[] {
  if (prices.length < windowSize + 1) return [];

  const volatilities: number[] = [];

  for (let i = windowSize; i < prices.length; i++) {
    const windowPrices = prices.slice(i - windowSize, i + 1);
    const returns: number[] = [];

    for (let j = 1; j < windowPrices.length; j++) {
      if (windowPrices[j - 1] > 0) {
        returns.push((windowPrices[j] - windowPrices[j - 1]) / windowPrices[j - 1]);
      }
    }

    volatilities.push(calculateAnnualizedVolatility(returns, periodsPerYear));
  }

  return volatilities;
}

/**
 * Create default rebalance configuration
 */
export function createDefaultRebalanceConfig(): RebalanceConfig {
  return { ...DEFAULT_REBALANCE_CONFIG };
}

/**
 * Determine market regime from volatility
 */
export function determineVolatilityRegime(
  currentVolatility: number,
  baseVolatility: number
): 'LOW' | 'NORMAL' | 'HIGH' | 'EXTREME' {
  const ratio = currentVolatility / baseVolatility;

  if (ratio < 0.5) return 'LOW';
  if (ratio < 1.5) return 'NORMAL';
  if (ratio < 2.5) return 'HIGH';
  return 'EXTREME';
}

/**
 * Calculate suggested grid parameters for volatility regime
 */
export function suggestGridParamsForVolatility(
  volatility: number,
  baseVolatility: number,
  baseGridCount: number
): {
  suggestedGridCount: number;
  suggestedWidthMultiplier: number;
  regime: 'LOW' | 'NORMAL' | 'HIGH' | 'EXTREME';
} {
  const regime = determineVolatilityRegime(volatility, baseVolatility);
  const ratio = volatility / baseVolatility;

  let suggestedGridCount = baseGridCount;
  let suggestedWidthMultiplier = 1.0;

  switch (regime) {
    case 'LOW':
      // More grids, narrower width for ranging market
      suggestedGridCount = Math.round(baseGridCount * 1.3);
      suggestedWidthMultiplier = 0.7;
      break;
    case 'NORMAL':
      // Base parameters
      suggestedGridCount = baseGridCount;
      suggestedWidthMultiplier = 1.0;
      break;
    case 'HIGH':
      // Fewer grids, wider width for volatile market
      suggestedGridCount = Math.round(baseGridCount * 0.8);
      suggestedWidthMultiplier = 1.5;
      break;
    case 'EXTREME':
      // Minimal grids, maximum width
      suggestedGridCount = Math.round(baseGridCount * 0.6);
      suggestedWidthMultiplier = 2.0;
      break;
  }

  return {
    suggestedGridCount,
    suggestedWidthMultiplier,
    regime,
  };
}
