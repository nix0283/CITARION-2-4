/**
 * DEMO Trading Module
 * Complete simulated trading environment for risk-free learning
 */

// Types
export * from './types';

// Core Components
export { SimulatedExchange, DEFAULT_DEMO_CONFIG, getDemoExchange } from './simulated-exchange';
export { 
  SlippageCalculator, 
  LatencySimulator, 
  OrderBookSimulator, 
  MatchingEngine 
} from './simulated-exchange';

// Market Data Replay
export { 
  MarketDataReplay, 
  MockDataGenerator, 
  GapHandler,
  createReplayEngine 
} from './market-data-replay';
export type { 
  MarketDataSource, 
  MarketDataSnapshot, 
  HistoricalCandle, 
  HistoricalTrade, 
  HistoricalOrderBook 
} from './market-data-replay';

// Risk-Free Environment
export { 
  RiskFreeEnvironment, 
  VirtualBalanceManager, 
  LiquidationSimulator, 
  MarginCalculator,
  createRiskFreeEnvironment 
} from './risk-free-environment';
export type { 
  VirtualBalance, 
  BalanceHistoryEntry, 
  MarginInfo, 
  LiquidationEvent 
} from './risk-free-environment';

// Learning Tools
export { 
  TutorialManager, 
  StrategyPlayground, 
  PerformanceFeedbackGenerator,
  createTutorialManager,
  createStrategyPlayground,
  createPerformanceFeedbackGenerator
} from './learning-tools';
export type { 
  Tutorial, 
  TutorialStep, 
  TutorialProgress,
  StrategyPreset, 
  PlaygroundScenario, 
  PlaygroundSession,
  PlaygroundObjective,
  PlaygroundTrade,
  PerformanceMetrics, 
  PerformanceFeedback, 
  PerformanceCategory 
} from './learning-tools';
