/**
 * Real Order Book Types
 * 
 * Типы для работы с реальными order books с бирж.
 * Production-ready, lock-free implementation.
 */

// ==================== ORDER BOOK TYPES ====================

/**
 * Уровень стакана
 */
export interface OrderBookLevel {
  price: number;
  quantity: number;
  orders?: number;      // Количество ордеров на уровне
  timestamp?: number;   // Время обновления уровня
}

/**
 * Снапшот order book
 */
export interface OrderBookSnapshot {
  exchange: string;
  symbol: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: number;
  sequence?: number;    // Для отслеживания порядка обновлений
  checksum?: number;    // Для валидации (если поддерживается биржей)
}

/**
 * Инкрементальное обновление order book
 */
export interface OrderBookUpdate {
  exchange: string;
  symbol: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: number;
  sequence: number;
  type: 'snapshot' | 'update';
}

/**
 * Состояние order book (локальное)
 */
export interface OrderBookState {
  exchange: string;
  symbol: string;
  bids: Map<number, OrderBookLevel>;  // price -> level (sorted desc)
  asks: Map<number, OrderBookLevel>;  // price -> level (sorted asc)
  lastUpdateId: number;
  lastTimestamp: number;
  isValid: boolean;
}

// ==================== EXECUTION TYPES ====================

/**
 * Результат симуляции исполнения
 */
export interface ExecutionResult {
  success: boolean;
  filledQuantity: number;
  avgPrice: number;
  slippage: number;
  slippagePercent: number;
  priceImpact: number;
  fills: FillRecord[];
  remainingQuantity: number;
  wouldTriggerLiquidation: boolean;
  timestamp: number;
}

/**
 * Запись об исполнении
 */
export interface FillRecord {
  price: number;
  quantity: number;
  level: number;        // Уровень в стакане
  timestamp: number;
  liquidityAvailable: number;
}

/**
 * Параметры исполнения ордера
 */
export interface ExecutionParams {
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  type: 'market' | 'limit';
  limitPrice?: number;
  timeInForce?: 'GTC' | 'IOC' | 'FOK';
  maxSlippagePercent?: number;
  leverage?: number;
}

/**
 * Информация о ликвидности
 */
export interface LiquidityInfo {
  symbol: string;
  side: 'buy' | 'sell';
  availableLiquidity: number;   // Доступная ликвидность до уровня цены
  avgPrice: number;             // Средняя цена при полном исполнении
  worstPrice: number;           // Худшая цена исполнения
  priceImpact: number;          // Влияние на цену (%)
  depth: number;                // Глубина стакана
  spread: number;               // Спред
  spreadPercent: number;        // Спред в %
}

// ==================== WEBSOCKET TYPES ====================

/**
 * Состояние WebSocket соединения
 */
export type WSConnectionState = 
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'error';

/**
 * Конфигурация WebSocket для order book
 */
export interface OrderBookWSConfig {
  exchange: string;
  symbols: string[];
  depth?: number;           // Глубина стакана (по умолчанию 20)
  updateSpeed?: '100ms' | '1000ms';  // Скорость обновлений
  reconnectAttempts?: number;
  reconnectDelay?: number;
  pingInterval?: number;
}

/**
 * Событие WebSocket
 */
export interface OrderBookWSEvent {
  type: 'connected' | 'disconnected' | 'snapshot' | 'update' | 'error' | 'reconnecting';
  exchange: string;
  symbol?: string;
  data?: OrderBookSnapshot | OrderBookUpdate | Error;
  timestamp: number;
}

/**
 * Callback для обработки обновлений order book
 */
export type OrderBookCallback = (update: OrderBookUpdate) => void;

// ==================== MANAGER TYPES ====================

/**
 * Конфигурация менеджера order books
 */
export interface OrderBookManagerConfig {
  maxBooks: number;          // Максимальное количество отслеживаемых книг
  snapshotInterval: number;  // Интервал сохранения снапшотов (мс)
  staleThreshold: number;    // Порог устаревания данных (мс)
  enablePersistence: boolean;
  persistencePath?: string;
}

/**
 * Статистика order book
 */
export interface OrderBookStats {
  exchange: string;
  symbol: string;
  updatesReceived: number;
  lastUpdateAge: number;     // мс с последнего обновления
  avgUpdateLatency: number;  // Средняя задержка обновления
  bidAskSpread: number;
  bidAskSpreadPercent: number;
  totalBidLiquidity: number;
  totalAskLiquidity: number;
  imbalanceRatio: number;    // (bidLiquidity - askLiquidity) / total
}

/**
 * Состояние менеджера order books
 */
export interface OrderBookManagerState {
  connectedExchanges: string[];
  activeSymbols: string[];
  totalUpdates: number;
  startTime: number;
  memoryUsage: number;
  errors: ErrorRecord[];
}

/**
 * Запись об ошибке
 */
export interface ErrorRecord {
  exchange: string;
  symbol?: string;
  error: string;
  timestamp: number;
  recovered: boolean;
}

// ==================== EXCHANGE ADAPTER TYPES ====================

/**
 * Интерфейс адаптера биржи для order book
 */
export interface ExchangeOrderBookAdapter {
  readonly exchangeId: string;
  readonly wsUrl: string;
  
  connect(symbols: string[]): Promise<void>;
  disconnect(): Promise<void>;
  getState(): WSConnectionState;
  subscribe(callback: OrderBookCallback): () => void;
  getBook(symbol: string): OrderBookSnapshot | null;
  getSupportedSymbols(): string[];
}

/**
 * Конфигурация адаптера биржи
 */
export interface ExchangeAdapterConfig {
  exchangeId: string;
  wsUrl: string;
  restUrl?: string;
  symbols: string[];
  depth?: number;
  apiKey?: string;
  apiSecret?: string;
}

// ==================== UTILITY TYPES ====================

/**
 * Параметры расчёта slippage
 */
export interface SlippageCalcParams {
  quantity: number;
  side: 'buy' | 'sell';
  book: OrderBookSnapshot;
  volatilityFactor?: number;
}

/**
 * Результат расчёта slippage
 */
export interface SlippageCalcResult {
  expectedSlippage: number;
  expectedSlippagePercent: number;
  avgExecutionPrice: number;
  worstPrice: number;
  liquidityConsumed: number;
  priceImpactLevels: number;
}

/**
 * Конфигурация исполнения
 */
export interface ExecutionConfig {
  defaultMaxSlippagePercent: number;
  defaultTimeInForce: 'GTC' | 'IOC' | 'FOK';
  enableSlippageProtection: boolean;
  slippageWarningThreshold: number;
  maxPriceImpact: number;
}

// ==================== CONSTANTS ====================

/**
 * Конфигурация по умолчанию
 */
export const DEFAULT_ORDERBOOK_CONFIG: OrderBookManagerConfig = {
  maxBooks: 100,
  snapshotInterval: 60000,    // 1 минута
  staleThreshold: 10000,      // 10 секунд
  enablePersistence: false,
};

/**
 * Конфигурация исполнения по умолчанию
 */
export const DEFAULT_EXECUTION_CONFIG: ExecutionConfig = {
  defaultMaxSlippagePercent: 0.5,
  defaultTimeInForce: 'GTC',
  enableSlippageProtection: true,
  slippageWarningThreshold: 0.1,
  maxPriceImpact: 5,
};

/**
 * Поддерживаемые биржи
 */
export const SUPPORTED_EXCHANGES = [
  'binance',
  'bybit',
  'okx',
  'bitget',
  'kucoin',
  'gate',
  'bingx',
  'hyperliquid',
  'blofin',
] as const;

export type SupportedExchange = typeof SUPPORTED_EXCHANGES[number];
