/**
 * Order Flow Analytics Module
 * 
 * Institutional-grade order flow analytics for CITARION trading platform.
 * 
 * @module lib/trading/order-flow
 */

export {
  OrderFlowAnalyzer,
  quickLiquidityAnalysis,
  quickVPINCalculation,
  DEFAULT_ORDER_FLOW_CONFIG,
  type OrderBookLevel,
  type OrderBookSnapshot,
  type Trade,
  type LiquidityWall,
  type HiddenLiquidity,
  type LiquidityAnalysis,
  type VPINBucket,
  type VPINMetrics,
  type ExecutionRecommendation,
  type AggressiveFlowResult,
  type PriceMovementPrediction,
  type OrderFlowAnalyzerConfig,
} from './analytics';

export { default } from './analytics';
