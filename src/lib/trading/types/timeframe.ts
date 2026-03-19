/**
 * CITARION Trading Platform - Enhanced Timeframe Types
 * 
 * Production-ready timeframe awareness system for multi-timeframe trading.
 * Provides comprehensive type definitions, constants, and utility functions.
 * 
 * @module trading/types/timeframe
 * @created 2025-01 - Timeframe Awareness Implementation
 */

// =============================================================================
// TIMEFRAME TYPE DEFINITIONS
// =============================================================================

/**
 * Supported timeframe identifiers for trading operations.
 * Ordered from smallest to largest granularity.
 * 
 * @remarks
 * - Minute timeframes: 1m, 3m, 5m, 15m, 30m
 * - Hour timeframes: 1h, 2h, 4h, 6h, 12h
 * - Day timeframes: 1d, 3d
 * - Week/Month: 1w, 1M
 */
export type Timeframe = '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '12h' | '1d' | '3d' | '1w' | '1M';

/**
 * Configuration for timeframe-aware bot operations.
 * 
 * @property timeframe - Primary trading timeframe
 * @property timeframeMs - Duration in milliseconds
 * @property candleCount - Number of candles to maintain in history
 * @property multiTimeframe - Optional array of additional timeframes for MTF analysis
 */
export interface TimeframeConfig {
  /** Primary trading timeframe */
  timeframe: Timeframe;
  /** Duration of one candle in milliseconds */
  timeframeMs: number;
  /** Number of candles to maintain in buffer */
  candleCount: number;
  /** Additional timeframes for multi-timeframe analysis */
  multiTimeframe?: Timeframe[];
}

/**
 * Multi-timeframe alignment data for trend confirmation.
 * 
 * @property primaryTrend - Trend direction on primary timeframe
 * @property confirmations - Trend confirmations from other timeframes
 * @property alignmentScore - Overall alignment score (0-1)
 * @property isAligned - Whether all timeframes are aligned
 */
export interface MultiTimeframeAlignment {
  /** Primary timeframe trend direction */
  primaryTrend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  /** Confirmations from each configured timeframe */
  confirmations: Map<Timeframe, {
    trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
    strength: number;
    timestamp: number;
  }>;
  /** Overall alignment score (0 = no alignment, 1 = perfect alignment) */
  alignmentScore: number;
  /** True if all timeframes show the same trend direction */
  isAligned: boolean;
  /** Timestamp of the alignment calculation */
  timestamp: number;
}

// =============================================================================
// TIMEFRAME CONSTANTS
// =============================================================================

/**
 * Duration of each timeframe in milliseconds.
 * Used for candle period calculations and time-based operations.
 */
export const TIMEFRAME_MS: Record<Timeframe, number> = {
  '1m': 60 * 1000,                    // 60,000 ms
  '3m': 3 * 60 * 1000,                // 180,000 ms
  '5m': 5 * 60 * 1000,                // 300,000 ms
  '15m': 15 * 60 * 1000,              // 900,000 ms
  '30m': 30 * 60 * 1000,              // 1,800,000 ms
  '1h': 60 * 60 * 1000,               // 3,600,000 ms
  '2h': 2 * 60 * 60 * 1000,           // 7,200,000 ms
  '4h': 4 * 60 * 60 * 1000,           // 14,400,000 ms
  '6h': 6 * 60 * 60 * 1000,           // 21,600,000 ms
  '12h': 12 * 60 * 60 * 1000,         // 43,200,000 ms
  '1d': 24 * 60 * 60 * 1000,          // 86,400,000 ms
  '3d': 3 * 24 * 60 * 60 * 1000,      // 259,200,000 ms
  '1w': 7 * 24 * 60 * 60 * 1000,      // 604,800,000 ms
  '1M': 30 * 24 * 60 * 60 * 1000,     // 2,592,000,000 ms (30 days)
} as const;

/**
 * Timeframes ordered from smallest to largest granularity.
 * Used for multi-timeframe analysis and comparisons.
 */
export const TIMEFRAME_ORDER: Timeframe[] = [
  '1m', '3m', '5m', '15m', '30m',
  '1h', '2h', '4h', '6h', '12h',
  '1d', '3d', '1w', '1M'
] as const;

/**
 * Human-readable labels for each timeframe.
 */
export const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  '1m': '1 Minute',
  '3m': '3 Minutes',
  '5m': '5 Minutes',
  '15m': '15 Minutes',
  '30m': '30 Minutes',
  '1h': '1 Hour',
  '2h': '2 Hours',
  '4h': '4 Hours',
  '6h': '6 Hours',
  '12h': '12 Hours',
  '1d': '1 Day',
  '3d': '3 Days',
  '1w': '1 Week',
  '1M': '1 Month',
} as const;

/**
 * Short display names for each timeframe.
 */
export const TIMEFRAME_SHORT_LABELS: Record<Timeframe, string> = {
  '1m': '1m',
  '3m': '3m',
  '5m': '5m',
  '15m': '15m',
  '30m': '30m',
  '1h': '1H',
  '2h': '2H',
  '4h': '4H',
  '6h': '6H',
  '12h': '12H',
  '1d': '1D',
  '3d': '3D',
  '1w': '1W',
  '1M': '1M',
} as const;

/**
 * Default candle count to maintain for each timeframe.
 * Higher timeframes typically need fewer candles.
 */
export const DEFAULT_CANDLE_COUNTS: Record<Timeframe, number> = {
  '1m': 500,
  '3m': 400,
  '5m': 300,
  '15m': 200,
  '30m': 150,
  '1h': 150,
  '2h': 100,
  '4h': 100,
  '6h': 80,
  '12h': 60,
  '1d': 50,
  '3d': 30,
  '1w': 20,
  '1M': 12,
} as const;

// =============================================================================
// TIMEFRAME UTILITY FUNCTIONS
// =============================================================================

/**
 * Gets the duration of a timeframe in milliseconds.
 * 
 * @param timeframe - The timeframe to convert
 * @returns Duration in milliseconds
 * @throws Error if timeframe is not valid
 * 
 * @example
 * ```typescript
 * const ms = getTimeframeMs('1h'); // 3600000
 * ```
 */
export function getTimeframeMs(timeframe: Timeframe): number {
  const ms = TIMEFRAME_MS[timeframe];
  if (ms === undefined) {
    throw new Error(`Invalid timeframe: ${timeframe}`);
  }
  return ms;
}

/**
 * Gets the index of a timeframe in the ordered list.
 * Lower index = smaller timeframe.
 * 
 * @param timeframe - The timeframe to find
 * @returns Index in TIMEFRAME_ORDER array
 * @throws Error if timeframe is not valid
 * 
 * @example
 * ```typescript
 * const index = getTimeframeIndex('1h'); // 5
 * const isSmaller = getTimeframeIndex('15m') < getTimeframeIndex('1h'); // true
 * ```
 */
export function getTimeframeIndex(timeframe: Timeframe): number {
  const index = TIMEFRAME_ORDER.indexOf(timeframe);
  if (index === -1) {
    throw new Error(`Invalid timeframe: ${timeframe}`);
  }
  return index;
}

/**
 * Determines if one timeframe is higher (larger) than another.
 * 
 * @param tf1 - First timeframe to compare
 * @param tf2 - Second timeframe to compare against
 * @returns True if tf1 is a higher timeframe than tf2
 * 
 * @example
 * ```typescript
 * isHigherTimeframe('1h', '15m'); // true
 * isHigherTimeframe('5m', '15m'); // false
 * ```
 */
export function isHigherTimeframe(tf1: Timeframe, tf2: Timeframe): boolean {
  return getTimeframeIndex(tf1) > getTimeframeIndex(tf2);
}

/**
 * Determines if one timeframe is lower (smaller) than another.
 * 
 * @param tf1 - First timeframe to compare
 * @param tf2 - Second timeframe to compare against
 * @returns True if tf1 is a lower timeframe than tf2
 * 
 * @example
 * ```typescript
 * isLowerTimeframe('5m', '15m'); // true
 * isLowerTimeframe('1h', '15m'); // false
 * ```
 */
export function isLowerTimeframe(tf1: Timeframe, tf2: Timeframe): boolean {
  return getTimeframeIndex(tf1) < getTimeframeIndex(tf2);
}

/**
 * Type guard to check if a string is a valid timeframe.
 * 
 * @param tf - String to validate
 * @returns True if the string is a valid Timeframe
 * 
 * @example
 * ```typescript
 * if (isValidTimeframe('1h')) {
 *   // TypeScript knows tf is Timeframe
 * }
 * ```
 */
export function isValidTimeframe(tf: string): tf is Timeframe {
  return tf in TIMEFRAME_MS;
}

/**
 * Parses a string to a Timeframe, returning null if invalid.
 * 
 * @param tf - String to parse
 * @returns The Timeframe if valid, null otherwise
 * 
 * @example
 * ```typescript
 * const tf = parseTimeframe('1h'); // '1h'
 * const invalid = parseTimeframe('2m'); // null
 * ```
 */
export function parseTimeframe(tf: string): Timeframe | null {
  if (isValidTimeframe(tf)) {
    return tf;
  }
  return null;
}

/**
 * Converts a timeframe to a human-readable string.
 * 
 * @param timeframe - The timeframe to convert
 * @returns Human-readable string representation
 * 
 * @example
 * ```typescript
 * timeframeToString('1h'); // '1 Hour'
 * ```
 */
export function timeframeToString(timeframe: Timeframe): string {
  return TIMEFRAME_LABELS[timeframe];
}

/**
 * Gets the short display name for a timeframe.
 * 
 * @param timeframe - The timeframe to convert
 * @returns Short display name
 * 
 * @example
 * ```typescript
 * timeframeToShortString('1h'); // '1H'
 * ```
 */
export function timeframeToShortString(timeframe: Timeframe): string {
  return TIMEFRAME_SHORT_LABELS[timeframe];
}

/**
 * Gets all timeframes higher than the specified one.
 * Useful for multi-timeframe confirmation analysis.
 * 
 * @param timeframe - The reference timeframe
 * @returns Array of higher timeframes in ascending order
 * 
 * @example
 * ```typescript
 * getHigherTimeframes('15m'); // ['30m', '1h', '2h', '4h', '6h', '12h', '1d', '3d', '1w', '1M']
 * ```
 */
export function getHigherTimeframes(timeframe: Timeframe): Timeframe[] {
  const index = getTimeframeIndex(timeframe);
  return TIMEFRAME_ORDER.slice(index + 1);
}

/**
 * Gets all timeframes lower than the specified one.
 * Useful for finding entry signals on lower timeframes.
 * 
 * @param timeframe - The reference timeframe
 * @returns Array of lower timeframes in ascending order
 * 
 * @example
 * ```typescript
 * getLowerTimeframes('1h'); // ['1m', '3m', '5m', '15m', '30m']
 * ```
 */
export function getLowerTimeframes(timeframe: Timeframe): Timeframe[] {
  const index = getTimeframeIndex(timeframe);
  return TIMEFRAME_ORDER.slice(0, index);
}

/**
 * Gets the next higher timeframe.
 * Returns null if already at the highest timeframe.
 * 
 * @param timeframe - The reference timeframe
 * @returns The next higher timeframe or null
 * 
 * @example
 * ```typescript
 * getNextTimeframe('15m'); // '30m'
 * getNextTimeframe('1M'); // null
 * ```
 */
export function getNextTimeframe(timeframe: Timeframe): Timeframe | null {
  const index = getTimeframeIndex(timeframe);
  if (index >= TIMEFRAME_ORDER.length - 1) {
    return null;
  }
  return TIMEFRAME_ORDER[index + 1];
}

/**
 * Gets the next lower timeframe.
 * Returns null if already at the lowest timeframe.
 * 
 * @param timeframe - The reference timeframe
 * @returns The next lower timeframe or null
 * 
 * @example
 * ```typescript
 * getPreviousTimeframe('1h'); // '30m'
 * getPreviousTimeframe('1m'); // null
 * ```
 */
export function getPreviousTimeframe(timeframe: Timeframe): Timeframe | null {
  const index = getTimeframeIndex(timeframe);
  if (index <= 0) {
    return null;
  }
  return TIMEFRAME_ORDER[index - 1];
}

/**
 * Calculates the candle open time for a given timestamp and timeframe.
 * 
 * @param timestamp - Unix timestamp in milliseconds
 * @param timeframe - The timeframe to calculate for
 * @returns The candle open timestamp
 * 
 * @example
 * ```typescript
 * // Get the start of the current 1h candle
 * const candleOpen = getCandleOpenTime(Date.now(), '1h');
 * ```
 */
export function getCandleOpenTime(timestamp: number, timeframe: Timeframe): number {
  const ms = getTimeframeMs(timeframe);
  return Math.floor(timestamp / ms) * ms;
}

/**
 * Calculates the candle close time for a given timestamp and timeframe.
 * 
 * @param timestamp - Unix timestamp in milliseconds
 * @param timeframe - The timeframe to calculate for
 * @returns The candle close timestamp (exclusive)
 * 
 * @example
 * ```typescript
 * const candleClose = getCandleCloseTime(Date.now(), '1h');
 * ```
 */
export function getCandleCloseTime(timestamp: number, timeframe: Timeframe): number {
  const ms = getTimeframeMs(timeframe);
  return (Math.floor(timestamp / ms) + 1) * ms;
}

/**
 * Gets the recommended higher timeframes for multi-timeframe analysis.
 * Returns commonly used combinations for trading signals.
 * 
 * @param timeframe - The primary trading timeframe
 * @returns Array of recommended higher timeframes for confirmation
 * 
 * @example
 * ```typescript
 * getRecommendedHigherTimeframes('15m'); // ['1h', '4h']
 * getRecommendedHigherTimeframes('1h'); // ['4h', '1d']
 * ```
 */
export function getRecommendedHigherTimeframes(timeframe: Timeframe): Timeframe[] {
  const index = getTimeframeIndex(timeframe);
  const recommendations: Timeframe[] = [];
  
  // Get the next 1-2 significant higher timeframes
  const significantSteps = [1, 2, 3]; // Skip pattern for higher timeframes
  
  for (const step of significantSteps) {
    const higherIndex = index + step * 2; // Skip one timeframe level
    if (higherIndex < TIMEFRAME_ORDER.length) {
      recommendations.push(TIMEFRAME_ORDER[higherIndex]);
    }
  }
  
  // Always include daily if not already included and timeframe is lower
  if (index < getTimeframeIndex('1d') && !recommendations.includes('1d')) {
    recommendations.push('1d');
  }
  
  return recommendations.slice(0, 2); // Max 2 higher timeframes
}

/**
 * Converts timeframe to minutes.
 * 
 * @param timeframe - The timeframe to convert
 * @returns Duration in minutes
 * 
 * @example
 * ```typescript
 * timeframeToMinutes('1h'); // 60
 * timeframeToMinutes('1d'); // 1440
 * ```
 */
export function timeframeToMinutes(timeframe: Timeframe): number {
  return Math.floor(getTimeframeMs(timeframe) / (60 * 1000));
}

/**
 * Converts timeframe to hours.
 * 
 * @param timeframe - The timeframe to convert
 * @returns Duration in hours
 * 
 * @example
 * ```typescript
 * timeframeToHours('1d'); // 24
 * timeframeToHours('4h'); // 4
 * ```
 */
export function timeframeToHours(timeframe: Timeframe): number {
  return Math.floor(getTimeframeMs(timeframe) / (60 * 60 * 1000));
}

/**
 * Creates a default TimeframeConfig for a given timeframe.
 * 
 * @param timeframe - The primary timeframe
 * @param candleCount - Optional custom candle count
 * @returns A TimeframeConfig object
 * 
 * @example
 * ```typescript
 * const config = createTimeframeConfig('1h');
 * // { timeframe: '1h', timeframeMs: 3600000, candleCount: 150, multiTimeframe: ['4h', '1d'] }
 * ```
 */
export function createTimeframeConfig(
  timeframe: Timeframe,
  candleCount?: number
): TimeframeConfig {
  return {
    timeframe,
    timeframeMs: getTimeframeMs(timeframe),
    candleCount: candleCount ?? DEFAULT_CANDLE_COUNTS[timeframe],
    multiTimeframe: getRecommendedHigherTimeframes(timeframe),
  };
}

/**
 * Validates a TimeframeConfig object.
 * 
 * @param config - The config to validate
 * @returns True if valid, throws error otherwise
 * @throws Error if config is invalid
 */
export function validateTimeframeConfig(config: TimeframeConfig): boolean {
  if (!isValidTimeframe(config.timeframe)) {
    throw new Error(`Invalid primary timeframe: ${config.timeframe}`);
  }
  
  if (config.timeframeMs !== TIMEFRAME_MS[config.timeframe]) {
    throw new Error(
      `Timeframe ms mismatch: expected ${TIMEFRAME_MS[config.timeframe]}, got ${config.timeframeMs}`
    );
  }
  
  if (config.candleCount < 1) {
    throw new Error(`Candle count must be at least 1, got ${config.candleCount}`);
  }
  
  if (config.multiTimeframe) {
    for (const tf of config.multiTimeframe) {
      if (!isValidTimeframe(tf)) {
        throw new Error(`Invalid timeframe in multiTimeframe: ${tf}`);
      }
      if (!isHigherTimeframe(tf, config.timeframe)) {
        throw new Error(
          `MultiTimeframe must be higher than primary timeframe: ${tf} is not higher than ${config.timeframe}`
        );
      }
    }
  }
  
  return true;
}

/**
 * Gets the default candle count for a timeframe.
 * 
 * @param timeframe - The timeframe to get defaults for
 * @returns Default number of candles to maintain
 */
export function getDefaultCandleCount(timeframe: Timeframe): number {
  return DEFAULT_CANDLE_COUNTS[timeframe];
}

/**
 * Calculates how many candles of a lower timeframe fit into one candle of a higher timeframe.
 * 
 * @param higherTf - The higher timeframe
 * @param lowerTf - The lower timeframe
 * @returns Number of lower timeframe candles per higher timeframe candle
 * 
 * @example
 * ```typescript
 * getCandleRatio('1h', '15m'); // 4
 * getCandleRatio('1d', '1h'); // 24
 * ```
 */
export function getCandleRatio(higherTf: Timeframe, lowerTf: Timeframe): number {
  const higherMs = getTimeframeMs(higherTf);
  const lowerMs = getTimeframeMs(lowerTf);
  return Math.floor(higherMs / lowerMs);
}

/**
 * Finds the closest matching timeframe from a list of available timeframes.
 * Useful when an exchange doesn't support the exact requested timeframe.
 * 
 * @param requested - The requested timeframe
 * @param available - Array of available timeframes
 * @returns The closest matching timeframe or null if none available
 * 
 * @example
 * ```typescript
 * const closest = findClosestTimeframe('2h', ['1h', '4h', '1d']);
 * // Returns '1h' (closest lower timeframe)
 * ```
 */
export function findClosestTimeframe(
  requested: Timeframe,
  available: Timeframe[]
): Timeframe | null {
  if (available.length === 0) {
    return null;
  }
  
  if (available.includes(requested)) {
    return requested;
  }
  
  const requestedIndex = getTimeframeIndex(requested);
  
  // Find closest lower timeframe (preferred for trading signals)
  const lowerTimeframes = available
    .filter(tf => getTimeframeIndex(tf) < requestedIndex)
    .sort((a, b) => getTimeframeIndex(b) - getTimeframeIndex(a));
  
  if (lowerTimeframes.length > 0) {
    return lowerTimeframes[0];
  }
  
  // If no lower timeframe, return the lowest available higher timeframe
  const higherTimeframes = available
    .filter(tf => getTimeframeIndex(tf) > requestedIndex)
    .sort((a, b) => getTimeframeIndex(a) - getTimeframeIndex(b));
  
  return higherTimeframes[0] ?? null;
}
