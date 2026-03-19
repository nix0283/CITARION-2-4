/**
 * Executor Types and Interfaces
 * 
 * Типы для системы исполнения ордеров.
 * Production-ready, lock-free реализация.
 */

// ==================== EXECUTOR BASE TYPES ====================

/**
 * Статус executor'а
 */
export type ExecutorStatus = 
  | 'pending'
  | 'running'
  | 'paused'
  | 'completed'
  | 'cancelled'
  | 'failed';

/**
 * Тип executor'а
 */
export type ExecutorType = 
  | 'order'        // Single order execution
  | 'position'     // Position with TP/SL barriers
  | 'dca'          // Dollar-cost averaging
  | 'twap'         // Time-weighted average price
  | 'grid';        // Grid trading

/**
 * Базовая конфигурация executor'а
 */
export interface ExecutorConfigBase {
  id: string;
  type: ExecutorType;
  symbol: string;
  exchange: string;
  side: 'buy' | 'sell';
  quantity: number;
  leverage?: number;
  createdAt: number;
}

/**
 * Базовое состояние executor'а
 */
export interface ExecutorStateBase {
  id: string;
  status: ExecutorStatus;
  progress: number;          // 0-100
  filledQuantity: number;
  avgPrice: number;
  totalFees: number;
  startedAt?: number;
  completedAt?: number;
  error?: string;
}

// ==================== ORDER EXECUTOR ====================

/**
 * Конфигурация Order Executor
 */
export interface OrderExecutorConfig extends ExecutorConfigBase {
  type: 'order';
  orderType: 'market' | 'limit';
  price?: number;            // For limit orders
  timeInForce: 'GTC' | 'IOC' | 'FOK';
  maxSlippage?: number;      // For market orders
}

/**
 * Состояние Order Executor
 */
export interface OrderExecutorState extends ExecutorStateBase {
  type: 'order';
  orderId?: string;
  fillRecords: FillRecord[];
}

// ==================== POSITION EXECUTOR ====================

/**
 * Triple Barrier конфигурация
 */
export interface TripleBarrierConfig {
  entryPrice?: number;       // Entry price for limit orders
  stopLoss: number;          // Stop loss price
  takeProfit: number;        // Take profit price
  trailingStop?: {
    type: 'percent' | 'fixed';
    value: number;
    activationPercent?: number; // Activate after this % profit
  };
  timeLimit?: number;        // Close after X seconds
}

/**
 * Конфигурация Position Executor
 */
export interface PositionExecutorConfig extends ExecutorConfigBase {
  type: 'position';
  direction: 'long' | 'short';
  barriers: TripleBarrierConfig;
  entryType: 'market' | 'limit';
}

/**
 * Состояние Position Executor
 */
export interface PositionExecutorState extends ExecutorStateBase {
  type: 'position';
  positionId?: string;
  direction: 'long' | 'short';
  entryPrice: number;
  currentPrice: number;
  unrealizedPnl: number;
  highestPrice: number;
  lowestPrice: number;
  trailingActivated: boolean;
  currentStopLoss?: number;
}

// ==================== DCA EXECUTOR ====================

/**
 * Уровень DCA входа
 */
export interface DCALevel {
  price: number;             // Price trigger
  quantity: number;          // Quantity to buy
  pricePercent?: number;     // % from first entry price
  amountMultiplier?: number; // Multiply base amount
  filled: boolean;
  filledAt?: number;
  avgPrice?: number;
}

/**
 * Конфигурация DCA Executor
 */
export interface DCAExecutorConfig extends ExecutorConfigBase {
  type: 'dca';
  direction: 'long' | 'short';
  baseAmount: number;        // Base amount per level
  levels: DCALevel[];
  priceTriggerType: 'percent' | 'price';
  maxLevels?: number;
  takeProfit?: {
    type: 'percent' | 'price';
    value: number;
    closePercent: number;    // % of position to close
  };
}

/**
 * Состояние DCA Executor
 */
export interface DCAExecutorState extends ExecutorStateBase {
  type: 'dca';
  direction: 'long' | 'short';
  totalQuantity: number;
  avgEntryPrice: number;
  currentLevel: number;
  levels: DCALevel[];
  positionId?: string;
}

// ==================== TWAP EXECUTOR ====================

/**
 * Конфигурация TWAP Executor
 */
export interface TWAPExecutorConfig extends ExecutorConfigBase {
  type: 'twap';
  totalQuantity: number;
  durationSeconds: number;   // Total duration
  sliceCount: number;        // Number of slices
  sliceInterval: number;     // Seconds between slices
  randomizePercent?: number; // Randomize timing (0-100)
  limitPriceDelta?: number;  // Use limit orders with this delta
}

/**
 * Состояние TWAP Executor
 */
export interface TWAPExecutorState extends ExecutorStateBase {
  type: 'twap';
  currentSlice: number;
  totalSlices: number;
  sliceQuantities: number[];
  sliceFillPrices: number[];
  nextSliceAt: number;
}

// ==================== GRID EXECUTOR ====================

/**
 * Уровень сетки
 */
export interface GridLevel {
  price: number;
  quantity: number;
  side: 'buy' | 'sell';
  orderId?: string;
  status: 'pending' | 'open' | 'filled' | 'cancelled';
  filledAt?: number;
  fillPrice?: number;
}

/**
 * Конфигурация Grid Executor
 */
export interface GridExecutorConfig extends ExecutorConfigBase {
  type: 'grid';
  upperPrice: number;
  lowerPrice: number;
  gridCount: number;         // Number of levels
  gridType: 'arithmetic' | 'geometric';
  totalInvestment: number;
  quantityPerGrid?: number;
}

/**
 * Состояние Grid Executor
 */
export interface GridExecutorState extends ExecutorStateBase {
  type: 'grid';
  levels: GridLevel[];
  filledBuyLevels: number;
  filledSellLevels: number;
  totalRealizedPnl: number;
}

// ==================== UNION TYPES ====================

/**
 * Union тип для всех конфигураций
 */
export type ExecutorConfig = 
  | OrderExecutorConfig
  | PositionExecutorConfig
  | DCAExecutorConfig
  | TWAPExecutorConfig
  | GridExecutorConfig;

/**
 * Union тип для всех состояний
 */
export type ExecutorState = 
  | OrderExecutorState
  | PositionExecutorState
  | DCAExecutorState
  | TWAPExecutorState
  | GridExecutorState;

// ==================== FILL RECORD ====================

/**
 * Запись об исполнении
 */
export interface FillRecord {
  timestamp: number;
  price: number;
  quantity: number;
  fee: number;
  orderId: string;
  exchangeOrderId?: string;
}

// ==================== CALLBACKS ====================

/**
 * Callback для событий executor'а
 */
export type ExecutorEventCallback = (
  event: ExecutorEvent
) => void;

/**
 * Событие executor'а
 */
export interface ExecutorEvent {
  type: 
    | 'created'
    | 'started'
    | 'progress'
    | 'fill'
    | 'paused'
    | 'resumed'
    | 'completed'
    | 'cancelled'
    | 'failed';
  executorId: string;
  executorType: ExecutorType;
  timestamp: number;
  data?: Record<string, unknown>;
}

// ==================== FACTORY TYPES ====================

/**
 * Конфигурация фабрики executor'ов
 */
export interface ExecutorFactoryConfig {
  maxConcurrentExecutors: number;
  defaultLeverage: number;
  defaultTimeInForce: 'GTC' | 'IOC' | 'FOK';
  enableSlippageProtection: boolean;
  maxSlippagePercent: number;
}

/**
 * Статистика executor'а
 */
export interface ExecutorStats {
  totalExecutors: number;
  activeExecutors: number;
  completedExecutors: number;
  failedExecutors: number;
  totalVolume: number;
  totalFees: number;
  avgExecutionTime: number;
}

// ==================== CONSTANTS ====================

/**
 * Конфигурация по умолчанию
 */
export const DEFAULT_EXECUTOR_FACTORY_CONFIG: ExecutorFactoryConfig = {
  maxConcurrentExecutors: 50,
  defaultLeverage: 1,
  defaultTimeInForce: 'GTC',
  enableSlippageProtection: true,
  maxSlippagePercent: 0.5,
};
