/**
 * BB Bot Module Exports
 * 
 * Comprehensive Bollinger Bands trading bot module including:
 * - Core trading engine
 * - Multi-timeframe confirmation
 * - Parameter optimization
 * - Pattern recognition
 * - Volume filtering
 */

export * from "./mtf-confirmation";
export * from "./engine";
export * from "./auto-optimizer";
export * from "./pattern-recognition";
export * from "./volume-filter";

// Re-export main types from engine
export type {
  BBBotConfig,
  BBBotState,
  BBPosition,
  BBSignal,
  BBIndicators,
  BBAdapter,
} from './engine';

// Re-export main classes
export { BBBotEngine } from './engine';

// Re-export optimizer types and class
export type {
  BBOptimizedParams,
  BBTestResult,
  BBValues as OptimizerBBValues,
  Trade,
  BacktestMetrics,
  OptimizationOptions,
  ExchangeClient,
} from './auto-optimizer';
export { BBParameterOptimizer } from './auto-optimizer';

// Re-export pattern recognition types and class
export type {
  BBPatternType,
  BBPattern,
  BBValues as PatternBBValues,
  PatternRecognitionConfig,
} from './pattern-recognition';
export { BBPatternRecognizer } from './pattern-recognition';

// Re-export volume filter types and class
export type {
  VolumeFilterConfig,
  VolumeFilterResult,
  VolumeStats,
} from './volume-filter';
export { BBVolumeFilter } from './volume-filter';
