/**
 * Paper Trading V2 Module
 * Enhanced paper trading with realistic execution and performance tracking
 */

// Types
export * from './types';

// Price Feed
export { 
  PriceFeedManager, 
  PriceAggregator, 
  MockPriceFeed,
  createPriceFeedManager,
  createMockPriceFeed
} from './price-feed';
export type { ExchangePriceFeed } from './price-feed';

// Execution
export {
  SlippageCalculator,
  FillSimulator,
  OrderExecutionEngine,
  DEFAULT_EXECUTION_CONFIG,
  createSlippageCalculator,
  createFillSimulator,
  createOrderExecutionEngine
} from './execution';

// Performance
export {
  PerformanceTracker,
  PerformanceCalculator,
  RiskAnalyzer,
  createPerformanceTracker,
  createPerformanceCalculator,
  createRiskAnalyzer
} from './performance';

// Transition
export {
  TransitionEvaluator,
  MigrationManager,
  GradualTransition,
  DEFAULT_TRANSITION_CHECKLIST,
  createTransitionEvaluator,
  createMigrationManager,
  createGradualTransition
} from './transition';
