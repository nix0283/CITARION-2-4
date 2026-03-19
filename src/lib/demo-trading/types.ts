/**
 * DEMO Trading Types
 * Type definitions for simulated exchange environment
 */

// ============================================
// Order Types
// ============================================

export type OrderSide = 'buy' | 'sell';
export type OrderType = 'market' | 'limit' | 'stop_market' | 'stop_limit' | 'take_profit' | 'take_profit_limit';
export type OrderStatus = 'pending' | 'open' | 'partially_filled' | 'filled' | 'cancelled' | 'rejected' | 'expired';
export type TimeInForce = 'GTC' | 'IOC' | 'FOK' | 'GTX' | 'DAY';

export interface SimulatedOrder {
  id: string;
  clientId?: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  status: OrderStatus;
  price?: number;
  stopPrice?: number;
  quantity: number;
  filledQuantity: number;
  avgFillPrice: number;
  remainingQuantity: number;
  timeInForce: TimeInForce;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
  triggerPrice?: number;
  leverage?: number;
  marginUsed?: number;
  fees: number;
  slippage: number;
  latency: number; // ms
  rejectionReason?: string;
}

// ============================================
// Order Book Types
// ============================================

export interface OrderBookLevel {
  price: number;
  quantity: number;
  orders: number; // Number of orders at this level
}

export interface OrderBookSnapshot {
  symbol: string;
  timestamp: Date;
  bids: OrderBookLevel[]; // Sorted descending by price
  asks: OrderBookLevel[]; // Sorted ascending by price
  spread: number;
  midPrice: number;
}

export interface TradeTick {
  id: string;
  symbol: string;
  price: number;
  quantity: number;
  side: OrderSide;
  timestamp: Date;
  buyerOrderId?: string;
  sellerOrderId?: string;
}

// ============================================
// Market Simulation Types
// ============================================

export interface MarketConditions {
  volatility: number; // 0-1, affects price movements
  liquidity: number; // 0-1, affects slippage
  spreadMultiplier: number; // Multiplier for bid-ask spread
  latencyBase: number; // Base latency in ms
  latencyJitter: number; // Random latency variation
}

export interface SlippageModel {
  type: 'linear' | 'quadratic' | 'volume_weighted' | 'realistic';
  baseSlippage: number; // Base slippage percentage
  volumeImpact: number; // Impact of order size on slippage
  volatilityImpact: number; // Impact of market volatility
}

export interface LatencyConfig {
  baseLatency: number; // ms
  jitterRange: number; // +/- ms
  processingDelay: number; // Exchange processing time
  networkDelay: number; // Network round trip
}

// ============================================
// Position Types
// ============================================

export type PositionSide = 'long' | 'short';

export interface SimulatedPosition {
  id: string;
  symbol: string;
  side: PositionSide;
  size: number;
  entryPrice: number;
  markPrice: number;
  unrealizedPnl: number;
  realizedPnl: number;
  leverage: number;
  margin: number;
  liquidationPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================
// Account Types
// ============================================

export interface SimulatedAccount {
  id: string;
  userId: string;
  balance: number;
  availableBalance: number;
  usedMargin: number;
  unrealizedPnl: number;
  realizedPnl: number;
  totalEquity: number;
  marginLevel: number; // margin ratio for liquidation
  positions: Map<string, SimulatedPosition>;
  openOrders: Map<string, SimulatedOrder>;
  tradeHistory: TradeTick[];
  createdAt: Date;
  lastUpdated: Date;
}

// ============================================
// Market Data Types
// ============================================

export interface Candle {
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Ticker {
  symbol: string;
  lastPrice: number;
  bidPrice: number;
  askPrice: number;
  bidQuantity: number;
  askQuantity: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  priceChange24h: number;
  priceChangePercent24h: number;
  timestamp: Date;
}

// ============================================
// Exchange Events
// ============================================

export type ExchangeEventType = 
  | 'order_created'
  | 'order_filled'
  | 'order_partial'
  | 'order_cancelled'
  | 'order_rejected'
  | 'position_opened'
  | 'position_closed'
  | 'position_updated'
  | 'balance_updated'
  | 'liquidation'
  | 'margin_call'
  | 'market_data';

export interface ExchangeEvent {
  type: ExchangeEventType;
  timestamp: Date;
  data: Record<string, unknown>;
}

export type ExchangeEventHandler = (event: ExchangeEvent) => void;

// ============================================
// Exchange Configuration
// ============================================

export interface SimulatedExchangeConfig {
  exchangeId: string;
  name: string;
  takerFee: number; // e.g., 0.0004 for 0.04%
  makerFee: number;
  slippageModel: SlippageModel;
  latencyConfig: LatencyConfig;
  marketConditions: MarketConditions;
  marginEnabled: boolean;
  maxLeverage: number;
  liquidationThreshold: number; // e.g., 0.8 for 80% margin usage
  initialBalance: number;
  supportedSymbols: string[];
}

// ============================================
// Matching Engine Types
// ============================================

export interface MatchResult {
  orderId: string;
  matches: OrderMatch[];
  totalFilled: number;
  avgPrice: number;
  remainingQuantity: number;
  status: OrderStatus;
}

export interface OrderMatch {
  makerOrderId: string;
  takerOrderId: string;
  price: number;
  quantity: number;
  timestamp: Date;
}

// ============================================
// Market Data Replay Types
// ============================================

export interface ReplayConfig {
  startDate: Date;
  endDate: Date;
  symbols: string[];
  speed: number; // 1 = real-time, 2 = 2x speed, etc.
  includeOrderBook: boolean;
  includeTrades: boolean;
  includeCandles: boolean;
}

export interface ReplayState {
  isPlaying: boolean;
  isPaused: boolean;
  currentPosition: Date;
  speed: number;
  progress: number; // 0-100
}

// ============================================
// Learning Tools Types
// ============================================

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  action: string;
  target?: string;
  hint?: string;
  completed: boolean;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  steps: TutorialStep[];
  rewards: {
    badge?: string;
    points: number;
  };
}

export interface StrategyPlayground {
  id: string;
  name: string;
  description: string;
  presetConfig: Record<string, unknown>;
  targetReturn: number;
  maxDrawdown: number;
  timeframe: string;
}

export interface PerformanceFeedback {
  overallScore: number;
  categories: {
    execution: number;
    riskManagement: number;
    timing: number;
    profitability: number;
  };
  suggestions: string[];
  strengths: string[];
  weaknesses: string[];
}
