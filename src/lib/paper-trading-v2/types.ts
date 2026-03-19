/**
 * Paper Trading V2 - Types
 * Enhanced types for realistic paper trading
 */

// ============================================
// Price Feed Types
// ============================================

export type PriceFeedStatus = 'connected' | 'disconnected' | 'connecting' | 'error';

export interface PriceFeedConfig {
  exchange: string;
  symbols: string[];
  reconnectInterval: number; // ms
  maxReconnectAttempts: number;
  pingInterval: number; // ms
  updateThrottle: number; // ms
}

export interface PriceUpdate {
  symbol: string;
  exchange: string;
  bid: number;
  ask: number;
  last: number;
  volume24h?: number;
  timestamp: Date;
  sequence: number;
}

export interface PriceFeedState {
  status: PriceFeedStatus;
  lastUpdate: Date | null;
  reconnectAttempts: number;
  messagesReceived: number;
  errors: string[];
}

// ============================================
// Execution Types
// ============================================

export type OrderType = 'market' | 'limit' | 'stop_market' | 'stop_limit';
export type OrderSide = 'buy' | 'sell';
export type OrderStatus = 'pending' | 'open' | 'filled' | 'partially_filled' | 'cancelled' | 'rejected';
export type FillType = 'full' | 'partial' | 'none';

export interface ExecutionConfig {
  defaultSlippageModel: 'fixed' | 'volume_weighted' | 'market_impact';
  baseSlippagePercent: number;
  volumeImpactFactor: number;
  marketImpactFactor: number;
  partialFillProbability: number; // 0-1
  minFillPercent: number; // Minimum fill percentage
  latencySimulation: number; // ms
  latencyJitter: number; // ms
}

export interface FillSimulation {
  orderId: string;
  symbol: string;
  side: OrderSide;
  requestedQuantity: number;
  requestedPrice: number;
  fillType: FillType;
  filledQuantity: number;
  avgFillPrice: number;
  slippage: number;
  slippagePercent: number;
  marketImpact: number;
  latency: number;
  fees: number;
  timestamp: Date;
}

export interface SlippageContext {
  symbol: string;
  side: OrderSide;
  quantity: number;
  price: number;
  orderBookDepth: number;
  volatility: number;
  volume24h: number;
}

// ============================================
// Performance Analytics Types
// ============================================

export interface PaperPerformanceMetrics {
  // Basic metrics
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  
  // PnL metrics
  totalPnl: number;
  totalPnlPercent: number;
  realizedPnl: number;
  unrealizedPnl: number;
  avgWin: number;
  avgLoss: number;
  largestWin: number;
  largestLoss: number;
  
  // Risk metrics
  maxDrawdown: number;
  currentDrawdown: number;
  sharpeRatio: number;
  sortinoRatio: number;
  calmarRatio: number;
  profitFactor: number;
  
  // Execution metrics
  avgSlippage: number;
  avgLatency: number;
  fillRate: number;
  partialFillRate: number;
  
  // Time metrics
  avgHoldingTime: number; // minutes
  avgTradeDuration: number;
  tradingDays: number;
  
  // Comparison with live (if available)
  liveComparison?: LiveComparison;
}

export interface LiveComparison {
  paperPnl: number;
  livePnl: number | null;
  pnlDifference: number | null;
  paperWinRate: number;
  liveWinRate: number | null;
  winRateDifference: number | null;
  correlationScore: number | null; // How similar are the results
  recommendations: string[];
}

export interface PerformanceReport {
  id: string;
  accountId: string;
  period: {
    start: Date;
    end: Date;
  };
  metrics: PaperPerformanceMetrics;
  equityCurve: EquityPoint[];
  tradeAnalysis: TradeAnalysis[];
  riskAnalysis: RiskAnalysis;
  generatedAt: Date;
}

export interface EquityPoint {
  timestamp: Date;
  balance: number;
  equity: number;
  drawdown: number;
  drawdownPercent: number;
}

export interface TradeAnalysis {
  tradeId: string;
  symbol: string;
  direction: 'long' | 'short';
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  pnlPercent: number;
  fees: number;
  slippage: number;
  holdingTime: number; // minutes
  entrySignal: string;
  exitReason: string;
  tags: string[];
}

export interface RiskAnalysis {
  maxDrawdown: number;
  maxDrawdownDuration: number; // days
  avgDrawdown: number;
  recoveryFactor: number;
  riskOfRuin: number;
  valueAtRisk95: number;
  expectedShortfall: number;
  concentrationRisk: Map<string, number>; // symbol -> risk %
}

// ============================================
// Transition Types
// ============================================

export type TransitionStatus = 'not_ready' | 'ready' | 'validated' | 'in_progress' | 'completed' | 'failed';

export interface TransitionChecklist {
  minTrades: number;
  minWinRate: number;
  maxDrawdown: number;
  minProfitFactor: number;
  minTradingDays: number;
  emotionalControl: boolean; // User self-assessment
}

export interface TransitionReadiness {
  status: TransitionStatus;
  score: number; // 0-100
  passed: string[];
  failed: string[];
  warnings: string[];
  recommendations: string[];
  checklist: TransitionChecklist;
  checklistResults: Map<string, boolean>;
}

export interface MigrationConfig {
  sourceAccountId: string;
  targetExchange: string;
  targetApiKey: string;
  positionSizeMultiplier: number; // e.g., 0.1 for 10% of paper size
  riskReductionFactor: number;
  symbols: string[];
  migrateOpenPositions: boolean;
  migrateSettings: boolean;
}

export interface MigrationResult {
  success: boolean;
  migratedPositions: number;
  migratedSettings: boolean;
  errors: string[];
  warnings: string[];
  newAccountId?: string;
}

// ============================================
// Paper Trading V2 Config
// ============================================

export interface PaperTradingV2Config {
  id: string;
  name: string;
  initialBalance: number;
  
  // Price feed
  priceFeed: PriceFeedConfig;
  
  // Execution
  execution: ExecutionConfig;
  
  // Risk
  maxRiskPerTrade: number; // %
  maxOpenPositions: number;
  maxLeverage: number;
  maxDrawdown: number; // %
  
  // Strategy
  strategyId?: string;
  autoTrading: boolean;
  
  // Persistence
  persistInterval: number; // ms
  equityRecordInterval: number; // ms
  
  // Comparison
  compareWithLive?: {
    enabled: boolean;
    liveAccountId?: string;
  };
}

// ============================================
// Event Types
// ============================================

export type PaperTradingV2EventType =
  | 'price_update'
  | 'order_submitted'
  | 'order_filled'
  | 'order_rejected'
  | 'position_opened'
  | 'position_closed'
  | 'position_updated'
  | 'balance_updated'
  | 'drawdown_alert'
  | 'performance_update'
  | 'transition_ready'
  | 'error';

export interface PaperTradingV2Event {
  type: PaperTradingV2EventType;
  timestamp: Date;
  accountId: string;
  data: Record<string, unknown>;
}
