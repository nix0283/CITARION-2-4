/**
 * Core Trading Module
 * 
 * Production-ready building blocks for trading systems.
 * Following NautilusTrader design patterns.
 * 
 * Features:
 * - Clock abstraction for deterministic backtesting
 * - Event sourcing for auditability
 * - Order state machine for lifecycle management
 * - Inflight order tracking
 * - Reconciliation for crash recovery
 * - Latency simulation for realistic testing
 * - Event-sourced positions
 * - Matching engine with order book support
 * - Probabilistic fill models
 */

// Clock Abstraction
export {
  Clock,
  LiveClock,
  TestClock,
  ClockFactory,
  InvalidTimeAdvanceError,
  TimeEventLimitError,
  type TimeEventCallback,
  type TimeEvent,
  type ClockConfig,
  msToNs,
  nsToMs,
  secToNs,
  nsToSec,
  getTimestampNs,
  formatNsAsISO,
} from './clock';

// Event Sourcing
export {
  InMemoryEventStore,
  PrismaEventStore,
  EventBus,
  EventFactory,
  AggregateRoot,
  EventVersionConflictError,
  AggregateNotFoundError,
  EventStoreError,
  type IEventStore,
  type BaseEvent,
  type EventId,
  type AggregateId,
  type EventVersion,
  type EventHandler,
  type EventSubscription,
  type Snapshot,
  type EventStoreConfig,
} from './event-sourcing';

// Order State Machine
export {
  OrderStateMachine,
  InvalidStateTransitionError,
  TerminalStateError,
  OrderState,
  OrderEventType,
  type OrderSide,
  type OrderType,
  type TimeInForce,
  type LiquiditySide,
  type OrderEvent,
  type OrderEventData,
  type OrderSnapshot,
} from './order-state-machine';

// Inflight Order Tracker
export {
  InflightOrderTracker,
  InflightStatus,
  InflightLimitExceededError,
  DuplicateOrderError,
  type InflightOrder,
  type InflightTrackerConfig,
  type InflightEvent,
  type InflightSnapshot,
  type Exchange,
} from './inflight-tracker';

// Reconciliation Service
export {
  ReconciliationService,
  ReconciliationEventType,
  type OrderReconciliationResult,
  type PositionReconciliationResult,
  type BalanceReconciliationResult,
  type FullReconciliationResult,
  type IExchangeClient,
  type ExchangeOrder,
  type ExchangePosition,
  type ExchangeAccountInfo,
  type ReconciliationConfig,
  type ReconcilableExchange,
} from './reconciliation-service';

// Latency Model
export {
  LatencyModel,
  NetworkLatencyModel,
  type LatencyDistribution,
  type LatencyModelConfig,
  type LatencyOperation,
  type NetworkCondition,
  formatLatency,
} from './latency-model';

// Event-Sourced Position
export {
  EventSourcedPosition,
  PositionManager,
  PositionEventType,
  InvalidPositionOperationError,
  PositionNotFoundError,
  type PositionSide,
  type PositionState,
  type PositionEventData,
  type PositionEvent,
  type PositionSnapshot,
} from './event-sourced-position';

// Matching Engine
export {
  MatchingEngine,
  OrderBook,
  type PriceLevel,
  type OrderBookSnapshot,
  type MatchingOrder,
  type Fill as MatchingFill,
  type MatchResult,
  type MarketImpact,
  type MatchingEngineConfig,
} from './matching-engine';

// Fill Models
export {
  FillModel,
  ProbabilisticFillModel,
  SizeAwareFillModel,
  TwoTierFillModel,
  MarketHoursFillModel,
  CompositeFillModel,
  type FillOrder,
  type FillResult,
  type SimulatedFill,
  type FillModelConfig,
} from './fill-models';
