/**
 * CITARION Trading Platform - Signal Types
 * 
 * Production-ready signal type definitions for trading bot operations.
 * Provides comprehensive signal types for buy, sell, exit, and hold actions.
 * 
 * @module bots/signal-types
 * @created 2025-01 - Timeframe Awareness Implementation
 */

import type { Timeframe } from '@/lib/trading/types/timeframe';

// =============================================================================
// SIGNAL TYPE ENUMERATION
// =============================================================================

/**
 * Enumeration of all possible signal types.
 * 
 * @remarks
 * - BUY: Signal to open a long position or add to an existing one
 * - SELL: Signal to open a short position or add to an existing one
 * - EXIT: Signal to close an existing position
 * - HOLD: No action recommended, maintain current position
 */
export enum SignalType {
  /** Signal to open a long position or add to existing long */
  BUY = 'BUY',
  /** Signal to open a short position or add to existing short */
  SELL = 'SELL',
  /** Signal to close an existing position */
  EXIT = 'EXIT',
  /** No action recommended */
  HOLD = 'HOLD',
}

// =============================================================================
// SIGNAL INTERFACES
// =============================================================================

/**
 * Base signal interface for all trading signals.
 * 
 * @property type - The type of signal (BUY, SELL, EXIT, HOLD)
 * @property symbol - Trading pair symbol (e.g., 'BTCUSDT')
 * @property timeframe - Timeframe the signal was generated on
 * @property price - Price at which the signal was generated
 * @property quantity - Optional position size recommendation
 * @property confidence - Signal confidence score (0-1)
 * @property metadata - Optional additional signal metadata
 * @property timestamp - Unix timestamp in milliseconds
 */
export interface Signal {
  /** The type of trading signal */
  type: SignalType;
  /** Trading pair symbol (e.g., 'BTCUSDT', 'ETHUSDT') */
  symbol: string;
  /** Timeframe the signal was generated on */
  timeframe: Timeframe;
  /** Price at signal generation time */
  price: number;
  /** Optional recommended position size */
  quantity?: number;
  /** Signal confidence score from 0 to 1 */
  confidence: number;
  /** Additional metadata for the signal */
  metadata?: SignalMetadata;
  /** Unix timestamp in milliseconds when signal was generated */
  timestamp: number;
}

/**
 * Extended metadata that can be attached to a signal.
 * Provides additional context for signal analysis and execution.
 */
export interface SignalMetadata {
  /** Strategy or indicator that generated the signal */
  source?: string;
  /** Indicator values at signal time */
  indicators?: Record<string, number>;
  /** Multi-timeframe analysis data */
  mtfData?: MultiTimeframeSignalData;
  /** Risk parameters for the signal */
  riskParams?: SignalRiskParams;
  /** Custom strategy-specific data */
  custom?: Record<string, unknown>;
  /** Reason for the signal generation */
  reason?: string;
  /** Signal tags for filtering and categorization */
  tags?: string[];
}

/**
 * Multi-timeframe data for signal confirmation.
 */
export interface MultiTimeframeSignalData {
  /** Trend direction on each timeframe */
  trends: Record<Timeframe, 'BULLISH' | 'BEARISH' | 'NEUTRAL'>;
  /** Overall MTF alignment score (0-1) */
  alignmentScore: number;
  /** Whether all timeframes are aligned */
  isAligned: boolean;
  /** Primary timeframe */
  primaryTimeframe: Timeframe;
  /** Higher timeframes used for confirmation */
  confirmationTimeframes: Timeframe[];
}

/**
 * Risk parameters associated with a signal.
 */
export interface SignalRiskParams {
  /** Suggested stop loss price */
  stopLoss?: number;
  /** Suggested take profit price */
  takeProfit?: number;
  /** Suggested stop loss percentage from entry */
  stopLossPercent?: number;
  /** Suggested take profit percentage from entry */
  takeProfitPercent?: number;
  /** Suggested leverage for the position */
  leverage?: number;
  /** Maximum position size as percentage of portfolio */
  positionSizePercent?: number;
  /** Risk-reward ratio */
  riskRewardRatio?: number;
  /** Trailing stop percentage */
  trailingStopPercent?: number;
}

// =============================================================================
// SIGNAL RESULT TYPES
// =============================================================================

/**
 * Result of signal generation.
 */
export interface SignalGenerationResult {
  /** Whether signal generation was successful */
  success: boolean;
  /** The generated signal (if successful) */
  signal?: Signal;
  /** Error message (if unsuccessful) */
  error?: string;
  /** Additional context about the generation */
  context?: Record<string, unknown>;
}

/**
 * History of signals for a bot or symbol.
 */
export interface SignalHistory {
  /** Symbol for the signal history */
  symbol: string;
  /** Bot ID that generated the signals */
  botId?: string;
  /** Array of historical signals */
  signals: Signal[];
  /** Total count of signals */
  total: number;
  /** Statistics about the signal history */
  stats: SignalHistoryStats;
}

/**
 * Statistics about signal history.
 */
export interface SignalHistoryStats {
  /** Total signals generated */
  totalSignals: number;
  /** Count of each signal type */
  byType: Record<SignalType, number>;
  /** Average confidence */
  avgConfidence: number;
  /** Time range of signals */
  timeRange: {
    start: number;
    end: number;
  };
  /** Signals by timeframe */
  byTimeframe: Record<string, number>;
}

// =============================================================================
// SIGNAL HELPER FUNCTIONS
// =============================================================================

/**
 * Creates a new Signal with defaults.
 * 
 * @param type - Signal type
 * @param symbol - Trading symbol
 * @param timeframe - Signal timeframe
 * @param price - Signal price
 * @param options - Additional options
 * @returns A Signal object
 * 
 * @example
 * ```typescript
 * const signal = createSignal(
 *   SignalType.BUY,
 *   'BTCUSDT',
 *   '1h',
 *   50000,
 *   { confidence: 0.85, quantity: 0.1 }
 * );
 * ```
 */
export function createSignal(
  type: SignalType,
  symbol: string,
  timeframe: Timeframe,
  price: number,
  options: {
    quantity?: number;
    confidence?: number;
    metadata?: SignalMetadata;
    timestamp?: number;
  } = {}
): Signal {
  return {
    type,
    symbol,
    timeframe,
    price,
    quantity: options.quantity,
    confidence: options.confidence ?? 0.5,
    metadata: options.metadata,
    timestamp: options.timestamp ?? Date.now(),
  };
}

/**
 * Validates a signal object.
 * 
 * @param signal - Signal to validate
 * @returns True if valid, throws error otherwise
 * @throws Error if signal is invalid
 */
export function validateSignal(signal: Signal): boolean {
  if (!Object.values(SignalType).includes(signal.type)) {
    throw new Error(`Invalid signal type: ${signal.type}`);
  }
  
  if (!signal.symbol || typeof signal.symbol !== 'string') {
    throw new Error('Signal must have a valid symbol');
  }
  
  if (typeof signal.price !== 'number' || signal.price <= 0) {
    throw new Error('Signal must have a valid positive price');
  }
  
  if (typeof signal.confidence !== 'number' || signal.confidence < 0 || signal.confidence > 1) {
    throw new Error('Signal confidence must be between 0 and 1');
  }
  
  if (signal.quantity !== undefined && signal.quantity <= 0) {
    throw new Error('Signal quantity must be positive if specified');
  }
  
  if (typeof signal.timestamp !== 'number' || signal.timestamp <= 0) {
    throw new Error('Signal must have a valid timestamp');
  }
  
  return true;
}

/**
 * Checks if a signal is actionable (not HOLD).
 * 
 * @param signal - Signal to check
 * @returns True if signal requires action
 */
export function isActionableSignal(signal: Signal): boolean {
  return signal.type !== SignalType.HOLD;
}

/**
 * Checks if a signal is an entry signal (BUY or SELL).
 * 
 * @param signal - Signal to check
 * @returns True if signal is an entry signal
 */
export function isEntrySignal(signal: Signal): boolean {
  return signal.type === SignalType.BUY || signal.type === SignalType.SELL;
}

/**
 * Checks if a signal is an exit signal.
 * 
 * @param signal - Signal to check
 * @returns True if signal is an exit signal
 */
export function isExitSignal(signal: Signal): boolean {
  return signal.type === SignalType.EXIT;
}

/**
 * Gets the position side for a signal.
 * 
 * @param signal - Signal to get side for
 * @returns 'LONG' for BUY, 'SHORT' for SELL, null for other signals
 */
export function getSignalPositionSide(signal: Signal): 'LONG' | 'SHORT' | null {
  switch (signal.type) {
    case SignalType.BUY:
      return 'LONG';
    case SignalType.SELL:
      return 'SHORT';
    default:
      return null;
  }
}

/**
 * Calculates risk-reward ratio for a signal with risk parameters.
 * 
 * @param signal - Signal with risk parameters
 * @returns Risk-reward ratio or null if not calculable
 */
export function calculateSignalRiskReward(signal: Signal): number | null {
  const { metadata } = signal;
  if (!metadata?.riskParams) return null;
  
  const { stopLossPercent, takeProfitPercent } = metadata.riskParams;
  if (!stopLossPercent || !takeProfitPercent) return null;
  
  if (stopLossPercent <= 0) return null;
  
  return takeProfitPercent / stopLossPercent;
}

/**
 * Serializes a signal to JSON.
 * 
 * @param signal - Signal to serialize
 * @returns JSON string representation
 */
export function serializeSignal(signal: Signal): string {
  return JSON.stringify({
    ...signal,
    type: signal.type.toString(),
  });
}

/**
 * Deserializes a signal from JSON.
 * 
 * @param json - JSON string to deserialize
 * @returns Signal object
 * @throws Error if JSON is invalid or signal is malformed
 */
export function deserializeSignal(json: string): Signal {
  const parsed = JSON.parse(json);
  
  // Convert type string back to enum
  const typeMap: Record<string, SignalType> = {
    'BUY': SignalType.BUY,
    'SELL': SignalType.SELL,
    'EXIT': SignalType.EXIT,
    'HOLD': SignalType.HOLD,
  };
  
  const signal: Signal = {
    ...parsed,
    type: typeMap[parsed.type] ?? SignalType.HOLD,
  };
  
  validateSignal(signal);
  return signal;
}

/**
 * Creates a HOLD signal.
 * 
 * @param symbol - Trading symbol
 * @param timeframe - Timeframe
 * @param price - Current price
 * @param reason - Reason for holding
 * @returns HOLD signal
 */
export function createHoldSignal(
  symbol: string,
  timeframe: Timeframe,
  price: number,
  reason?: string
): Signal {
  return createSignal(SignalType.HOLD, symbol, timeframe, price, {
    confidence: 1,
    metadata: { reason: reason ?? 'No actionable signal' },
  });
}

/**
 * Filters signals by minimum confidence.
 * 
 * @param signals - Signals to filter
 * @param minConfidence - Minimum confidence threshold
 * @returns Filtered signals
 */
export function filterSignalsByConfidence(
  signals: Signal[],
  minConfidence: number
): Signal[] {
  return signals.filter(s => s.confidence >= minConfidence);
}

/**
 * Filters signals by type.
 * 
 * @param signals - Signals to filter
 * @param types - Signal types to include
 * @returns Filtered signals
 */
export function filterSignalsByType(
  signals: Signal[],
  types: SignalType[]
): Signal[] {
  return signals.filter(s => types.includes(s.type));
}

/**
 * Gets the most recent signal from a list.
 * 
 * @param signals - List of signals
 * @returns Most recent signal or undefined if empty
 */
export function getMostRecentSignal(signals: Signal[]): Signal | undefined {
  if (signals.length === 0) return undefined;
  
  return signals.reduce((latest, current) => 
    current.timestamp > latest.timestamp ? current : latest
  );
}

/**
 * Groups signals by timeframe.
 * 
 * @param signals - Signals to group
 * @returns Map of timeframe to signals
 */
export function groupSignalsByTimeframe(signals: Signal[]): Map<Timeframe, Signal[]> {
  const grouped = new Map<Timeframe, Signal[]>();
  
  for (const signal of signals) {
    const existing = grouped.get(signal.timeframe) ?? [];
    existing.push(signal);
    grouped.set(signal.timeframe, existing);
  }
  
  return grouped;
}
