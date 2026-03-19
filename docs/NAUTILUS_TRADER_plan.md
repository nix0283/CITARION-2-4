# 🎯 План Улучшений CITARION
## На основе сравнительного анализа с NautilusTrader

---

# Executive Summary

## Общая Оценка Проекта

| Метрика | Текущее | Целевое | Приоритет |
|---------|---------|---------|-----------|
| **Clock Abstraction** | ❌ Нет | ✅ TestClock/LiveClock | P0 |
| **Reconciliation** | ❌ Нет | ✅ Авто-восстановление | P1 |
| **Event Sourcing** | ❌ Нет | ✅ Events + Replay | P2 |
| **Fill Models** | ⚠️ Basic | ✅ Probabilistic | P3 |
| **Inflight Tracking** | ❌ Нет | ✅ Periodic Check | P4 |
| **Order State Machine** | ❌ Enum | ✅ Full SM | P5 |
| **Matching Engine** | ❌ Candle | ✅ Order Book | P6 |
| **Latency Simulation** | ❌ Нет | ✅ Network Delay | P7 |

## Общие Сроки Реализации

```
┌─────────────────────────────────────────────────────────────────────┐
│                        TIMELINE (25 дней)                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ФАЗА 1: Foundation (5 дней)                                        │
│  ├── Clock Abstraction                                              │
│  └── Event System Foundation                                        │
│                                                                      │
│  ФАЗА 2: Reconciliation (5 дней)                                    │
│  ├── Inflight Order Tracking                                        │
│  └── State Recovery Service                                         │
│                                                                      │
│  ФАЗА 3: Event Sourcing (5 дней)                                    │
│  ├── Position Events                                                │
│  └── Order Events                                                   │
│                                                                      │
│  ФАЗА 4: Backtesting (5 дней)                                       │
│  ├── Fill Models                                                    │
│  └── Matching Engine                                                │
│                                                                      │
│  ФАЗА 5: Integration (5 дней)                                       │
│  ├── 5 Exchange Integration                                         │
│  └── End-to-End Testing                                             │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Критические Недочёты (из анализа)

### 🔴 P0 - Критические (Блокируют Production)

| ID | Недочёт | Влияние | Решение |
|----|---------|---------|---------|
| P0-1 | Нет Clock Abstraction | Backtesting не детерминирован | TestClock/LiveClock |
| P0-2 | Нет Reconciliation | Потеря состояния при сбое | Auto State Recovery |
| P0-3 | Нет Inflight Tracking | Застрявшие ордера | Periodic Status Check |

### 🟡 P1 - Высокий Приоритет (Влияют на надёжность)

| ID | Недочёт | Влияние | Решение |
|----|---------|---------|---------|
| P1-1 | Нет Event Sourcing | Нет replay capability | Events + Snapshots |
| P1-2 | Простой Order Lifecycle | Некорректные переходы | State Machine |
| P1-3 | DB-centric Position | Медленные операции | Event-sourced Position |

### 🟢 P2 - Средний Приоритет (Влияют на качество)

| ID | Недочёт | Влияние | Решение |
|----|---------|---------|---------|
| P2-1 | Candle-based Backtesting | Нереалистичные fills | Order Book Matching |
| P2-2 | Нет Fill Probability | Optimistic execution | Probabilistic Model |
| P2-3 | Нет Latency Simulation | Идеальное исполнение | LatencyModel |

---

# 1. Анализ Режимов LIVE/DEMO/PAPER

## 1.1 Текущая Архитектура CITARION

### Проблемы

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ПРОБЛЕМА: Разные пути выполнения                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   executeTrade(request)                                              │
│       │                                                              │
│       ├── mode === 'LIVE'  ──► RealExchangeClient                   │
│       │                         └── Прямые API вызовы                │
│       │                                                              │
│       ├── mode === 'DEMO'  ──► DemoAccountService                   │
│       │                         └── Виртуальный баланс              │
│       │                                                              │
│       └── mode === 'PAPER' ──► PaperTradingService                  │
│                            └── Симуляция с Real Order Book          │
│                                                                      │
│   ❌ РАЗНЫЕ КЛАССЫ = РАЗНОЕ ПОВЕДЕНИЕ                                │
│   ❌ НЕТ ЕДИНОГО ИНТЕРФЕЙСА                                          │
│   ❌ СЛОЖНО ТЕСТИРОВАТЬ                                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Решение: Unified Execution Interface

```
┌─────────────────────────────────────────────────────────────────────┐
│                    РЕШЕНИЕ: ExecutionClient Interface                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   interface ExecutionClient {                                        │
│     submitOrder(order: Order): Promise<OrderResult>;                │
│     cancelOrder(orderId: string): Promise<void>;                    │
│     getOpenOrders(): Promise<Order[]>;                              │
│     getPositions(): Promise<Position[]>;                            │
│     getAccountBalance(): Promise<Balance[]>;                        │
│   }                                                                  │
│                                                                      │
│   // Реализации:                                                     │
│   ├── LiveExecutionClient    → Реальные API вызовы                  │
│   ├── DemoExecutionClient    → Симуляция + Persistence              │
│   └── PaperExecutionClient   → Симуляция + Real Book               │
│                                                                      │
│   ✅ ОДИНАКОВЫЙ ИНТЕРФЕЙС                                            │
│   ✅ ИНТЕРИРУЕМОСТЬ                                                  │
│   ✅ ЛЕГКО ТЕСТИРОВАТЬ                                               │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 1.2 Фаза 1: Clock Abstraction

### Этап 1.1: Создание Clock Interface

**Файл:** `src/lib/trading/clock.ts`

```typescript
// Шаг 1: Определить интерфейс
export interface Clock {
  /** Текущее время в наносекундах */
  timestampNs(): bigint;
  
  /** Текущее время в миллисекундах */
  now(): number;
  
  /** Продвинуть время (только для TestClock) */
  advanceTo?(timestampNs: bigint): void;
  
  /** Добавить callback на время */
  registerTimeEvent?(callback: TimeEventCallback): void;
}

// Шаг 2: LiveClock - реальное время
export class LiveClock implements Clock {
  timestampNs(): bigint {
    return BigInt(process.hrtime.bigint());
  }
  
  now(): number {
    return Date.now();
  }
}

// Шаг 3: TestClock - детерминированное время
export class TestClock implements Clock {
  private currentTimeNs: bigint;
  private timeEvents: TimeEvent[] = [];
  
  constructor(startTimeNs?: bigint) {
    this.currentTimeNs = startTimeNs ?? BigInt(Date.now() * 1_000_000);
  }
  
  timestampNs(): bigint {
    return this.currentTimeNs;
  }
  
  now(): number {
    return Number(this.currentTimeNs / 1_000_000n);
  }
  
  advanceTo(timestampNs: bigint): void {
    if (timestampNs < this.currentTimeNs) {
      throw new InvalidTimeAdvanceError(
        `Cannot go back in time: ${this.currentTimeNs} → ${timestampNs}`
      );
    }
    
    // Process time events in between
    this.processTimeEvents(this.currentTimeNs, timestampNs);
    this.currentTimeNs = timestampNs;
  }
  
  advanceBy(deltaNs: bigint): void {
    this.advanceTo(this.currentTimeNs + deltaNs);
  }
}
```

### Этап 1.2: Интеграция Clock в TradingEngine

**Файл:** `src/lib/trading/unified-trading-engine.ts`

```typescript
// Шаг 1: Добавить Clock в конструктор
export class UnifiedTradingEngine {
  constructor(
    private config: TradingEngineConfig,
    private clock: Clock = new LiveClock(), // По умолчанию live
    // ... other deps
  ) {}
  
  // Шаг 2: Заменить все Date.now() на clock.now()
  async executeTrade(request: TradeRequest): Promise<TradeResult> {
    const timestamp = this.clock.timestampNs();
    
    // Вместо: const now = Date.now()
    const now = this.clock.now();
    
    // ... остальная логика
  }
  
  // Шаг 3: Добавить метод для backtesting
  static createForBacktest(startTime: number): UnifiedTradingEngine {
    const clock = new TestClock(BigInt(startTime * 1_000_000));
    return new UnifiedTradingEngine({ mode: 'PAPER' }, clock, ...);
  }
}
```

### Этап 1.3: Интеграция для 5 бирж

**Подэтап для каждой биржи:**

| Биржа | Файл | Изменения |
|-------|------|-----------|
| Binance | `src/lib/exchanges/binance-client.ts` | Clock в timestamp методы |
| Bybit | `src/lib/exchanges/bybit-client.ts` | Clock в timestamp методы |
| OKX | `src/lib/exchanges/okx-client.ts` | Clock в timestamp методы |
| Bitget | `src/lib/exchanges/bitget-client.ts` | Clock в timestamp методы |
| BingX | `src/lib/exchanges/bingx-client.ts` | Clock в timestamp методы |

**Пример для Binance:**

```typescript
export class BinanceClient implements ExchangeClient {
  constructor(
    private config: BinanceConfig,
    private clock: Clock = new LiveClock()
  ) {}
  
  async placeOrder(order: OrderRequest): Promise<OrderResult> {
    // Используем clock вместо Date.now()
    const timestamp = this.clock.now();
    
    const params = {
      ...order,
      timestamp,
      recvWindow: 5000
    };
    
    // ... signature and request
  }
}
```

## 1.3 Фаза 1: Планирование и Оценка

### Детальный План Этапов

| Этап | Задача | Время | Зависимости |
|------|--------|-------|-------------|
| 1.1.1 | Создать Clock interface | 2h | - |
| 1.1.2 | Реализовать LiveClock | 1h | 1.1.1 |
| 1.1.3 | Реализовать TestClock | 2h | 1.1.1 |
| 1.1.4 | Добавить TimeEvent систему | 2h | 1.1.3 |
| 1.2.1 | Интегрировать в UnifiedTradingEngine | 3h | 1.1.* |
| 1.2.2 | Заменить Date.now() вызовы | 2h | 1.2.1 |
| 1.3.1 | Binance Clock интеграция | 1h | 1.2.* |
| 1.3.2 | Bybit Clock интеграция | 1h | 1.2.* |
| 1.3.3 | OKX Clock интеграция | 1h | 1.2.* |
| 1.3.4 | Bitget Clock интеграция | 1h | 1.2.* |
| 1.3.5 | BingX Clock интеграция | 1h | 1.2.* |
| 1.4.0 | Unit тесты | 3h | Все этапы |

**Итого Фаза 1: 20 часов (2.5 дня)**

---

# 2. Demo Trading vs Live Trading

## 2.1 Анализ Различий

### Текущее Состояние Demo Trading

**Файл:** `src/lib/demo-trading/demo-account-service.ts`

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ТЕКУЩАЯ ДЕМО АРХИТЕКТУРА                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ❌ ПРОБЛЕМА: VirtualBalance в памяти                               │
│   ❌ ПРОБЛЕМА: Нет синхронизации с DB                               │
│   ❌ ПРОБЛЕМА: Нет event sourcing                                   │
│   ❌ ПРОБЛЕМА: Нет replay capability                                │
│                                                                      │
│   class DemoAccountService {                                         │
│     private virtualBalance: Map<string, number> = new Map();        │
│     // Баланс в памяти - теряется при restart                       │
│                                                                      │
│     async executeTrade(request) {                                    │
│       // Simple slippage                                             │
│       const fillPrice = price * (1 + 0.0005);                       │
│       // ... нет latencу simulation                                 │
│       // ... нет market impact                                      │
│     }                                                                │
│   }                                                                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Целевая Архитектура

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ЦЕЛЕВАЯ ДЕМО АРХИТЕКТУРА                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ✅ ExecutionClient Interface                                       │
│   ✅ Event Sourcing для всех операций                                │
│   ✅ DB Persistence + In-memory cache                               │
│   ✅ Fill Model plugins                                             │
│   ✅ Latency Simulation                                             │
│                                                                      │
│   class DemoExecutionClient implements ExecutionClient {             │
│     constructor(                                                     │
│       private eventStore: EventStore,                               │
│       private fillModel: FillModel,                                 │
│       private latencyModel: LatencyModel,                           │
│       private clock: Clock                                          │
│     ) {}                                                             │
│                                                                      │
│     async submitOrder(order: Order): Promise<OrderResult> {          │
│       // 1. Emit OrderSubmitted event                               │
│       const submitEvent = {                                         │
│         type: 'ORDER_SUBMITTED',                                    │
│         timestamp: this.clock.timestampNs(),                        │
│         order: order.toSnapshot()                                   │
│       };                                                             │
│       await this.eventStore.append(submitEvent);                    │
│                                                                      │
│       // 2. Simulate latency                                        │
│       const latency = this.latencyModel.sample();                   │
│       await this.clock.advanceBy(BigInt(latency * 1_000_000));      │
│                                                                      │
│       // 3. Get order book state at current time                    │
│       const orderBook = await this.getOrderBook(order.symbol);      │
│                                                                      │
│       // 4. Simulate fill with fill model                           │
│       const fills = this.fillModel.simulateFills(order, orderBook); │
│                                                                      │
│       // 5. Emit fill events                                        │
│       for (const fill of fills) {                                   │
│         await this.eventStore.append({                              │
│           type: 'ORDER_FILLED',                                     │
│           timestamp: this.clock.timestampNs(),                      │
│           fill                                                      │
│         });                                                          │
│       }                                                              │
│                                                                      │
│       return { order, fills };                                      │
│     }                                                                │
│   }                                                                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 2.2 Фаза 2: ExecutionClient Interface

### Этап 2.1: Определение Interface

**Файл:** `src/lib/trading/execution-client.ts`

```typescript
export interface ExecutionClient {
  // Core Order Operations
  submitOrder(order: OrderRequest): Promise<OrderResult>;
  cancelOrder(orderId: string): Promise<void>;
  modifyOrder(orderId: string, modifications: OrderModifications): Promise<OrderResult>;
  
  // Query Operations
  getOpenOrders(symbol?: string): Promise<Order[]>;
  getOrder(orderId: string): Promise<Order>;
  getPositions(): Promise<Position[]>;
  getPosition(symbol: string): Promise<Position | null>;
  
  // Account Operations
  getAccountBalance(): Promise<Balance[]>;
  getAccountInfo(): Promise<AccountInfo>;
  
  // Lifecycle
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  isConnected(): boolean;
}

// Events для state changes
export interface ExecutionClientEvent {
  type: 'ORDER_SUBMITTED' | 'ORDER_ACCEPTED' | 'ORDER_REJECTED' | 
        'ORDER_FILLED' | 'ORDER_CANCELLED' | 'POSITION_OPENED' |
        'POSITION_CLOSED' | 'BALANCE_UPDATED';
  timestamp: bigint;
  data: unknown;
}
```

### Этап 2.2: LiveExecutionClient Implementation

**Файл:** `src/lib/trading/live-execution-client.ts`

```typescript
export class LiveExecutionClient implements ExecutionClient {
  private exchangeClients: Map<Exchange, ExchangeClient> = new Map();
  private reconciliationService: ReconciliationService;
  private inflightTracker: InflightOrderTracker;
  private eventBus: EventBus;
  
  constructor(
    private config: LiveExecutionConfig,
    private credentialManager: CredentialManager,
    private clock: Clock
  ) {
    // Инициализация для 5 бирж
    this.initializeExchangeClients();
  }
  
  private initializeExchangeClients(): void {
    const exchanges = ['binance', 'bybit', 'okx', 'bitget', 'bingx'];
    
    for (const exchange of exchanges) {
      const credentials = this.credentialManager.getCredentials(exchange);
      const client = this.createExchangeClient(exchange, credentials);
      this.exchangeClients.set(exchange, client);
    }
  }
  
  async submitOrder(order: OrderRequest): Promise<OrderResult> {
    const client = this.exchangeClients.get(order.exchange);
    if (!client) {
      throw new UnsupportedExchangeError(order.exchange);
    }
    
    // 1. Track as inflight
    const inflightId = this.inflightTracker.track(order);
    
    try {
      // 2. Submit to exchange
      const result = await client.placeOrder(order);
      
      // 3. Emit event
      this.eventBus.emit({
        type: 'ORDER_SUBMITTED',
        timestamp: this.clock.timestampNs(),
        data: { order, result }
      });
      
      // 4. Mark as confirmed
      this.inflightTracker.confirm(inflightId, result.orderId);
      
      return result;
      
    } catch (error) {
      // 5. Handle failure
      this.inflightTracker.fail(inflightId, error);
      throw error;
    }
  }
}
```

### Этап 2.3: DemoExecutionClient Implementation

**Файл:** `src/lib/trading/demo-execution-client.ts`

```typescript
export class DemoExecutionClient implements ExecutionClient {
  private eventStore: EventStore;
  private orderBook: Map<string, OrderBookSnapshot> = new Map();
  private positions: Map<string, DemoPosition> = new Map();
  private balance: Map<string, number> = new Map();
  
  constructor(
    private config: DemoExecutionConfig,
    private fillModel: FillModel,
    private latencyModel: LatencyModel,
    private clock: Clock,
    private db: PrismaClient
  ) {
    this.eventStore = new PrismaEventStore(db);
  }
  
  async submitOrder(order: OrderRequest): Promise<OrderResult> {
    // 1. Emit submitted event
    await this.eventStore.append({
      type: 'ORDER_SUBMITTED',
      timestamp: this.clock.timestampNs(),
      aggregateId: order.clientOrderId,
      data: order
    });
    
    // 2. Get current order book (from real data or simulated)
    const orderBook = await this.getOrderBook(order.symbol);
    
    // 3. Simulate latency
    const latencyNs = BigInt(this.latencyModel.sample() * 1_000_000);
    
    // 4. Apply fill model
    const fills = this.fillModel.simulateFills(order, orderBook);
    
    // 5. Emit fill events
    for (const fill of fills) {
      await this.eventStore.append({
        type: 'ORDER_FILLED',
        timestamp: this.clock.timestampNs() + latencyNs,
        aggregateId: order.clientOrderId,
        data: fill
      });
      
      // Update position
      await this.updatePosition(order.symbol, fill);
    }
    
    // 6. Persist to DB
    await this.persistState();
    
    return {
      orderId: order.clientOrderId,
      clientOrderId: order.clientOrderId,
      status: fills.length > 0 ? 'FILLED' : 'PENDING',
      fills
    };
  }
  
  private async updatePosition(symbol: string, fill: Fill): Promise<void> {
    let position = this.positions.get(symbol);
    
    if (!position) {
      position = new DemoPosition(symbol, fill.side);
      this.positions.set(symbol, position);
    }
    
    position.applyFill(fill);
    
    // Emit position event
    await this.eventStore.append({
      type: position.quantity === 0 ? 'POSITION_CLOSED' : 'POSITION_UPDATED',
      timestamp: this.clock.timestampNs(),
      aggregateId: position.id,
      data: position.toSnapshot()
    });
  }
}
```

## 2.3 Сравнение Demo vs Live Implementation

### Ключевые Различия

| Аспект | DemoExecutionClient | LiveExecutionClient |
|--------|---------------------|---------------------|
| **Order Routing** | FillModel simulation | Real exchange API |
| **Latency** | LatencyModel | Network RTT |
| **Persistence** | EventStore + DB | DB only |
| **Reconciliation** | N/A | Required |
| **Inflight Tracking** | N/A | Required |
| **Error Handling** | Simulated errors | Real API errors |

### Общие Компоненты

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ОБЩИЕ КОМПОНЕНТЫ                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ✅ ExecutionClient Interface - одинаковый API                     │
│   ✅ Order type definitions                                         │
│   ✅ Position calculations                                          │
│   ✅ PnL calculations                                               │
│   ✅ Risk checks                                                    │
│   ✅ EventBus for state changes                                     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

# 3. Paper Trading Analysis

## 3.1 Текущие Возможности Paper Trading

### Сильные Стороны (из анализа)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ✅ СИЛЬНЫЕ СТОРОНЫ                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   🏆 Real Order Book Integration (5 exchanges)                      │
│   ├── Binance WebSocket OrderBook                                   │
│   ├── Bybit WebSocket OrderBook                                     │
│   ├── OKX WebSocket OrderBook                                       │
│   ├── Bitget WebSocket OrderBook                                    │
│   └── BingX WebSocket OrderBook                                     │
│                                                                      │
│   🏆 Realistic Slippage from Actual Liquidity                       │
│   ├── Depth-based slippage calculation                              │
│   ├── Price impact based on order size                              │
│   └── Liquidity warnings for large orders                           │
│                                                                      │
│   🏆 Comprehensive Metrics (35+)                                    │
│   ├── Sharpe Ratio                                                  │
│   ├── Sortino Ratio                                                 │
│   ├── Maximum Drawdown                                              │
│   ├── Win Rate                                                      │
│   └── ... many more                                                 │
│                                                                      │
│   🏆 Funding Rate Simulation                                        │
│   └── 8-hour funding rate settlement                                │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Недочёты Paper Trading

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ❌ НЕДОЧЁТЫ                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ❌ Нет Latency Simulation                                         │
│   ├── Ордера исполняются мгновенно                                  │
│   └── Нет задержки на network round-trip                            │
│                                                                      │
│   ❌ Нет Fill Probability                                           │
│   ├── Все limit ордера исполняются идеально                         │
│   └── Нет симуляции missed fills                                   │
│                                                                      │
│   ❌ Нет Market Impact Model                                        │
│   ├── Не учитывается влияние больших ордеров                       │
│   └── Нет adjustement для size-aware fills                         │
│                                                                      │
│   ❌ Нет Event Sourcing                                             │
│   ├── Состояние нельзя восстановить                                │
│   └── Нет replay capability                                        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 3.2 Решения для Paper Trading

### Решение P3-1: Latency Simulation

**Файл:** `src/lib/trading/latency-model.ts`

```typescript
export interface LatencyModel {
  /** Sample latency in milliseconds */
  sample(): number;
  
  /** Get latency for specific exchange */
  sampleForExchange(exchange: Exchange): number;
}

export class NetworkLatencyModel implements LatencyModel {
  // Типичные задержки для бирж (на основе реальных измерений)
  private exchangeLatencies: Record<Exchange, LatencyDistribution> = {
    binance: { mean: 50, stdDev: 20, min: 10, max: 200 },
    bybit: { mean: 45, stdDev: 18, min: 8, max: 180 },
    okx: { mean: 55, stdDev: 22, min: 12, max: 220 },
    bitget: { mean: 60, stdDev: 25, min: 15, max: 250 },
    bingx: { mean: 70, stdDev: 30, min: 20, max: 300 }
  };
  
  sample(): number {
    // Log-normal distribution для реалистичной latency
    const base = this.exchangeLatencies['binance'];
    return this.sampleLogNormal(base);
  }
  
  sampleForExchange(exchange: Exchange): number {
    const dist = this.exchangeLatencies[exchange];
    return this.sampleLogNormal(dist);
  }
  
  private sampleLogNormal(dist: LatencyDistribution): number {
    // Box-Muller transform for normal distribution
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    
    let latency = dist.mean + dist.stdDev * z;
    latency = Math.max(dist.min, Math.min(dist.max, latency));
    
    return latency;
  }
}

// Добавить в PaperTradingService
export class PaperTradingService {
  private latencyModel: LatencyModel;
  
  async executeOrder(order: OrderRequest): Promise<OrderResult> {
    // 1. Apply latency before processing
    const latencyMs = this.latencyModel.sampleForExchange(order.exchange);
    
    // 2. Advance clock (для backtest) или wait (для live paper)
    if (this.clock instanceof TestClock) {
      this.clock.advanceBy(BigInt(latencyMs * 1_000_000));
    } else {
      await new Promise(resolve => setTimeout(resolve, latencyMs));
    }
    
    // 3. Get order book at the "delayed" time
    const orderBook = this.getRealOrderBook(order.symbol);
    
    // 4. Execute with realistic slippage
    // ...
  }
}
```

### Решение P3-2: Fill Probability Model

**Файл:** `src/lib/backtesting/fill-models.ts`

```typescript
export interface FillModel {
  simulateFills(order: Order, orderBook: OrderBookSnapshot): FillResult;
}

export class ProbabilisticFillModel implements FillModel {
  constructor(
    private config: ProbabilisticFillConfig = {
      probFillOnLimit: 0.95,        // 95% шанс fill limit ордера
      probSlippage: 0.10,           // 10% шанс slippage
      probPartialFill: 0.15,        // 15% шанс partial fill
      probNoFill: 0.05              // 5% шанс no fill (fast market)
    }
  ) {}
  
  simulateFills(order: Order, orderBook: OrderBookSnapshot): FillResult {
    const random = Math.random();
    
    // Case 1: No fill (fast market conditions)
    if (random < this.config.probNoFill && order.type === 'LIMIT') {
      return {
        filled: false,
        fills: [],
        reason: 'FAST_MARKET',
        remainingQuantity: order.quantity
      };
    }
    
    // Case 2: Limit order fill probability
    if (order.type === 'LIMIT') {
      if (random > this.config.probFillOnLimit + this.config.probNoFill) {
        return {
          filled: false,
          fills: [],
          reason: 'MISSED_FILL',
          remainingQuantity: order.quantity
        };
      }
    }
    
    // Case 3: Partial fill
    if (random < this.config.probPartialFill) {
      return this.simulatePartialFill(order, orderBook);
    }
    
    // Case 4: Full fill with possible slippage
    const slippage = random < this.config.probSlippage 
      ? this.calculateSlippage(order, orderBook)
      : 0;
    
    return this.simulateFullFill(order, orderBook, slippage);
  }
  
  private simulatePartialFill(order: Order, orderBook: OrderBookSnapshot): FillResult {
    // Random fill percentage (10-90%)
    const fillPercentage = 0.1 + Math.random() * 0.8;
    const filledQty = order.quantity * fillPercentage;
    
    // Calculate average fill price from order book depth
    const fills = this.walkOrderBook(order, orderBook, filledQty);
    
    return {
      filled: true,
      fills,
      reason: 'PARTIAL_FILL',
      remainingQuantity: order.quantity - filledQty
    };
  }
}

export class SizeAwareFillModel implements FillModel {
  /**
   * Учитывает влияние размера ордера на исполнение
   * Большие ордера "пробивают" больше уровней order book
   */
  simulateFills(order: Order, orderBook: OrderBookSnapshot): FillResult {
    const fills: Fill[] = [];
    let remaining = order.quantity;
    let totalValue = 0;
    
    // Определяем сторону book (bids для buy, asks для sell)
    const levels = order.side === 'BUY' ? orderBook.asks : orderBook.bids;
    
    // Walk through order book levels
    for (const level of levels) {
      if (remaining <= 0) break;
      
      const fillQty = Math.min(remaining, level.quantity);
      fills.push({
        price: level.price,
        quantity: fillQty,
        timestamp: Date.now()
      });
      
      totalValue += fillQty * level.price;
      remaining -= fillQty;
    }
    
    // Market impact warning
    const avgPrice = totalValue / (order.quantity - remaining);
    const impact = Math.abs(avgPrice - levels[0].price) / levels[0].price;
    
    return {
      filled: remaining < order.quantity,
      fills,
      avgPrice,
      marketImpact: impact,
      remainingQuantity: remaining,
      warning: impact > 0.01 ? 'HIGH_MARKET_IMPACT' : undefined
    };
  }
}
```

### Решение P3-3: Event Sourcing для Paper Trading

**Файл:** `src/lib/paper-trading/paper-trading-event-sourced.ts`

```typescript
// Event types
export type PaperTradingEvent = 
  | { type: 'ACCOUNT_CREATED'; data: AccountCreatedData }
  | { type: 'BALANCE_UPDATED'; data: BalanceUpdatedData }
  | { type: 'ORDER_SUBMITTED'; data: OrderSubmittedData }
  | { type: 'ORDER_FILLED'; data: OrderFilledData }
  | { type: 'POSITION_OPENED'; data: PositionOpenedData }
  | { type: 'POSITION_UPDATED'; data: PositionUpdatedData }
  | { type: 'POSITION_CLOSED'; data: PositionClosedData }
  | { type: 'FUNDING_SETTLED'; data: FundingSettledData };

export class EventSourcedPaperAccount {
  private events: PaperTradingEvent[] = [];
  private currentState: PaperAccountState;
  
  // Rebuild state from events
  static fromEvents(events: PaperTradingEvent[]): EventSourcedPaperAccount {
    const account = new EventSourcedPaperAccount();
    account.events = events;
    account.rebuildState();
    return account;
  }
  
  // Apply new event
  apply(event: PaperTradingEvent): void {
    // Validate event
    this.validateEvent(event);
    
    // Append to event log
    this.events.push(event);
    
    // Update current state
    this.applyToState(event);
  }
  
  // Rebuild state from all events
  private rebuildState(): void {
    this.currentState = this.getInitialState();
    
    for (const event of this.events) {
      this.applyToState(event);
    }
  }
  
  // Apply single event to state
  private applyToState(event: PaperTradingEvent): void {
    switch (event.type) {
      case 'ORDER_FILLED':
        this.applyOrderFill(event.data);
        break;
      case 'POSITION_UPDATED':
        this.updatePosition(event.data);
        break;
      // ... handle all event types
    }
  }
  
  // Snapshot for performance
  createSnapshot(): PaperAccountSnapshot {
    return {
      timestamp: Date.now(),
      version: this.events.length,
      state: { ...this.currentState }
    };
  }
  
  // Restore from snapshot + events after snapshot
  static fromSnapshot(
    snapshot: PaperAccountSnapshot, 
    events: PaperTradingEvent[]
  ): EventSourcedPaperAccount {
    const account = new EventSourcedPaperAccount();
    account.currentState = snapshot.state;
    account.events = events;
    
    for (const event of events) {
      account.applyToState(event);
    }
    
    return account;
  }
}
```

---

# 4. Live Trading Analysis

## 4.1 Текущее Состояние Live Trading

### Сильные Стороны

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ✅ СИЛЬНЫЕ СТОРОНЫ                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   🏆 AES-256-GCM Encryption для API Keys                            │
│   ├── CredentialManager с шифрованием                               │
│   ├── Masking для логов                                             │
│   └── Secure key rotation                                           │
│                                                                      │
│   🏆 CircuitBreaker Pattern                                         │
│   ├── Защита от cascading failures                                  │
│   └── Automatic recovery                                            │
│                                                                      │
│   🏆 TransactionManager                                             │
│   ├── Compensation actions                                          │
│   └── Rollback support                                              │
│                                                                      │
│   🏆 Comprehensive Error Hierarchy                                  │
│   ├── TradingError classes                                          │
│   └── Exchange-specific errors                                      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Критические Недочёты

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ❌ КРИТИЧЕСКИЕ НЕДОЧЁТЫ                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ❌ P0: Нет Reconciliation                                         │
│   ├── При restart теряется состояние                               │
│   ├── Нет восстановления ордеров с биржи                           │
│   └── Нет sync позиций                                             │
│                                                                      │
│   ❌ P0: Нет Inflight Order Tracking                                │
│   ├── Ордера могут "застрять"                                      │
│   ├── Нет проверки статуса "зависших" ордеров                      │
│   └── Нет timeout handling                                         │
│                                                                      │
│   ❌ P1: Нет State Recovery                                         │
│   ├── После crash нет восстановления                               │
│   ├── Нет replay missed events                                     │
│   └── Нет resume capability                                        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 4.2 Решения для Live Trading

### Решение P0-1: Reconciliation Service

**Файл:** `src/lib/trading/reconciliation-service.ts`

```typescript
export class ReconciliationService {
  private checkInterval: number = 30000; // 30 seconds
  private isRunning: boolean = false;
  
  constructor(
    private exchangeClient: ExchangeClient,
    private orderRepository: OrderRepository,
    private positionRepository: PositionRepository,
    private eventBus: EventBus,
    private clock: Clock
  ) {}
  
  async start(): Promise<void> {
    if (this.isRunning) return;
    this.isRunning = true;
    
    // Initial reconciliation on start
    await this.fullReconciliation();
    
    // Periodic reconciliation
    setInterval(() => {
      if (this.isRunning) {
        this.periodicReconciliation();
      }
    }, this.checkInterval);
  }
  
  stop(): void {
    this.isRunning = false;
  }
  
  /**
   * Полная реконсиляция - запускается при старте
   */
  async fullReconciliation(): Promise<ReconciliationResult> {
    const result: ReconciliationResult = {
      ordersRecovered: 0,
      ordersUpdated: 0,
      positionsRecovered: 0,
      positionsUpdated: 0
    };
    
    // 1. Reconcile orders
    const orderResult = await this.reconcileOrders();
    result.ordersRecovered = orderResult.recovered;
    result.ordersUpdated = orderResult.updated;
    
    // 2. Reconcile positions
    const positionResult = await this.reconcilePositions();
    result.positionsRecovered = positionResult.recovered;
    result.positionsUpdated = positionResult.updated;
    
    // 3. Reconcile balances
    await this.reconcileBalances();
    
    return result;
  }
  
  /**
   * Реконсиляция ордеров
   */
  private async reconcileOrders(): Promise<{ recovered: number; updated: number }> {
    // 1. Получить все "открытые" ордера из локальной DB
    const localOpenOrders = await this.orderRepository.findOpen();
    
    // 2. Получить все открытые ордера с биржи
    const exchangeOrders = await this.exchangeClient.getOpenOrders();
    
    let recovered = 0;
    let updated = 0;
    
    // 3. Найти ордера, которые есть на бирже, но нет локально
    const localOrderIds = new Set(localOpenOrders.map(o => o.exchangeId));
    
    for (const exOrder of exchangeOrders) {
      if (!localOrderIds.has(exOrder.id)) {
        // Ордер существует на бирже, но не локально - восстановить
        await this.recoverOrder(exOrder);
        recovered++;
      }
    }
    
    // 4. Проверить статус локальных ордеров
    const exchangeOrderMap = new Map(exchangeOrders.map(o => [o.id, o]));
    
    for (const localOrder of localOpenOrders) {
      const exOrder = exchangeOrderMap.get(localOrder.exchangeId);
      
      if (!exOrder) {
        // Ордера нет на бирже - значит он закрылся пока мы были offline
        // Нужно получить финальный статус
        const finalStatus = await this.exchangeClient.getOrder(localOrder.exchangeId);
        await this.updateOrderStatus(localOrder, finalStatus);
        updated++;
      } else if (localOrder.status !== exOrder.status) {
        // Статус отличается - обновить
        await this.updateOrderStatus(localOrder, exOrder);
        updated++;
      }
    }
    
    return { recovered, updated };
  }
  
  /**
   * Восстановить ордер с биржи
   */
  private async recoverOrder(exchangeOrder: ExchangeOrder): Promise<void> {
    // Создать локальную запись ордера
    const order = await this.orderRepository.create({
      exchangeId: exchangeOrder.id,
      symbol: exchangeOrder.symbol,
      side: exchangeOrder.side,
      type: exchangeOrder.type,
      quantity: exchangeOrder.quantity,
      filledQuantity: exchangeOrder.filledQuantity,
      price: exchangeOrder.price,
      status: exchangeOrder.status,
      createdAt: new Date(exchangeOrder.createdAt),
      recovered: true
    });
    
    // Emit event
    this.eventBus.emit({
      type: 'ORDER_RECOVERED',
      timestamp: this.clock.timestampNs(),
      data: { order, exchangeOrder }
    });
  }
  
  /**
   * Реконсиляция позиций
   */
  private async reconcilePositions(): Promise<{ recovered: number; updated: number }> {
    // 1. Получить локальные позиции
    const localPositions = await this.positionRepository.findOpen();
    
    // 2. Получить позиции с биржи
    const exchangePositions = await this.exchangeClient.getPositions();
    
    let recovered = 0;
    let updated = 0;
    
    // 3. Найти позиции на бирже, которых нет локально
    const localSymbols = new Set(localPositions.map(p => p.symbol));
    
    for (const exPos of exchangePositions) {
      if (exPos.quantity !== 0 && !localSymbols.has(exPos.symbol)) {
        // Позиция существует на бирже, но не локально
        await this.recoverPosition(exPos);
        recovered++;
      }
    }
    
    // 4. Проверить расхождения в размерах
    const exPosMap = new Map(exchangePositions.map(p => [p.symbol, p]));
    
    for (const localPos of localPositions) {
      const exPos = exPosMap.get(localPos.symbol);
      
      if (!exPos || exPos.quantity === 0) {
        // Позиция закрылась пока мы были offline
        await this.closePosition(localPos, 'RECONCILIATION');
        updated++;
      } else if (Math.abs(localPos.quantity - exPos.quantity) > 0.0001) {
        // Размер отличается - обновить
        await this.updatePosition(localPos, exPos);
        updated++;
      }
    }
    
    return { recovered, updated };
  }
}
```

### Решение P0-2: Inflight Order Tracking

**Файл:** `src/lib/trading/inflight-order-tracker.ts`

```typescript
export interface InflightOrder {
  orderId: string;
  clientOrderId: string;
  exchange: Exchange;
  symbol: string;
  submittedAt: bigint;      // timestamp in ns
  expectedResponseMs: number;
  checkCount: number;
  lastCheckedAt: bigint;
  status: 'SUBMITTED' | 'PENDING' | 'CONFIRMED' | 'FAILED' | 'STUCK';
  error?: Error;
}

export class InflightOrderTracker {
  private inflightOrders: Map<string, InflightOrder> = new Map();
  private checkInterval: number = 5000; // 5 seconds
  private maxStuckChecks: number = 10;
  
  // Exchange-specific expected response times
  private exchangeResponseTimes: Record<Exchange, number> = {
    binance: 200,
    bybit: 180,
    okx: 220,
    bitget: 250,
    bingx: 300
  };
  
  constructor(
    private exchangeClient: ExchangeClient,
    private eventBus: EventBus,
    private clock: Clock
  ) {
    this.startPeriodicCheck();
  }
  
  /**
   * Track new order
   */
  track(order: OrderRequest): string {
    const inflightId = `${order.exchange}_${order.clientOrderId}`;
    
    const inflight: InflightOrder = {
      orderId: '',
      clientOrderId: order.clientOrderId,
      exchange: order.exchange,
      symbol: order.symbol,
      submittedAt: this.clock.timestampNs(),
      expectedResponseMs: this.exchangeResponseTimes[order.exchange],
      checkCount: 0,
      lastCheckedAt: this.clock.timestampNs(),
      status: 'SUBMITTED'
    };
    
    this.inflightOrders.set(inflightId, inflight);
    
    return inflightId;
  }
  
  /**
   * Confirm order was accepted by exchange
   */
  confirm(inflightId: string, exchangeOrderId: string): void {
    const inflight = this.inflightOrders.get(inflightId);
    if (!inflight) return;
    
    inflight.orderId = exchangeOrderId;
    inflight.status = 'CONFIRMED';
    inflight.lastCheckedAt = this.clock.timestampNs();
    
    // Remove after confirmation
    setTimeout(() => {
      this.inflightOrders.delete(inflightId);
    }, 60000); // Keep for 1 minute for reference
  }
  
  /**
   * Mark order as failed
   */
  fail(inflightId: string, error: Error): void {
    const inflight = this.inflightOrders.get(inflightId);
    if (!inflight) return;
    
    inflight.status = 'FAILED';
    inflight.error = error;
    
    this.eventBus.emit({
      type: 'ORDER_FAILED',
      timestamp: this.clock.timestampNs(),
      data: { inflight, error }
    });
    
    // Remove after failure
    this.inflightOrders.delete(inflightId);
  }
  
  /**
   * Periodic check for stuck orders
   */
  private startPeriodicCheck(): void {
    setInterval(() => {
      this.checkInflightOrders();
    }, this.checkInterval);
  }
  
  private async checkInflightOrders(): Promise<void> {
    const now = this.clock.timestampNs();
    
    for (const [id, inflight] of this.inflightOrders) {
      const elapsedMs = Number(now - inflight.submittedAt) / 1_000_000;
      
      // Skip if not overdue yet
      if (elapsedMs < inflight.expectedResponseMs * 2) {
        continue;
      }
      
      // Check status with exchange
      try {
        const status = await this.queryExchangeStatus(inflight);
        
        if (status === 'CONFIRMED' || status === 'FILLED') {
          // Order completed
          this.inflightOrders.delete(id);
          
          this.eventBus.emit({
            type: 'ORDER_CONFIRMED_LATE',
            timestamp: now,
            data: { inflight, status }
          });
          
        } else if (status === 'REJECTED' || status === 'FAILED') {
          // Order failed
          inflight.status = 'FAILED';
          this.eventBus.emit({
            type: 'ORDER_FAILED_LATE',
            timestamp: now,
            data: { inflight, status }
          });
          this.inflightOrders.delete(id);
          
        } else {
          // Still pending
          inflight.checkCount++;
          inflight.lastCheckedAt = now;
          
          if (inflight.checkCount >= this.maxStuckChecks) {
            // Stuck order - alert
            inflight.status = 'STUCK';
            this.eventBus.emit({
              type: 'ORDER_STUCK',
              timestamp: now,
              data: { inflight }
            });
          }
        }
        
      } catch (error) {
        // Failed to query exchange - will retry
        inflight.checkCount++;
      }
    }
  }
  
  /**
   * Query exchange for order status
   */
  private async queryExchangeStatus(inflight: InflightOrder): Promise<string> {
    // If we have exchange order ID, query by that
    if (inflight.orderId) {
      const order = await this.exchangeClient.getOrder(inflight.orderId);
      return order.status;
    }
    
    // Otherwise, query by client order ID
    const orders = await this.exchangeClient.getOpenOrders(inflight.symbol);
    const found = orders.find(o => o.clientOrderId === inflight.clientOrderId);
    
    if (found) {
      inflight.orderId = found.id;
      return found.status;
    }
    
    // Not found in open orders - might be filled or cancelled
    // Need to query order history
    return 'UNKNOWN';
  }
}
```

### Решение P1-1: State Recovery

**Файл:** `src/lib/trading/state-recovery-service.ts`

```typescript
export class StateRecoveryService {
  private snapshotInterval: number = 60000; // 1 minute
  private lastSnapshot: StateSnapshot | null = null;
  
  constructor(
    private eventStore: EventStore,
    private stateRepository: StateRepository,
    private clock: Clock
  ) {}
  
  /**
   * Create snapshot of current state
   */
  async createSnapshot(): Promise<StateSnapshot> {
    const snapshot: StateSnapshot = {
      timestamp: this.clock.timestampNs(),
      version: await this.eventStore.getVersion(),
      orders: await this.getAllOrders(),
      positions: await this.getAllPositions(),
      balances: await this.getAllBalances()
    };
    
    await this.stateRepository.saveSnapshot(snapshot);
    this.lastSnapshot = snapshot;
    
    return snapshot;
  }
  
  /**
   * Recover state after crash
   */
  async recover(): Promise<RecoveryResult> {
    // 1. Load last snapshot
    const snapshot = await this.stateRepository.getLatestSnapshot();
    
    if (!snapshot) {
      // No snapshot - start fresh
      return { recovered: false, reason: 'NO_SNAPSHOT' };
    }
    
    // 2. Get events after snapshot
    const events = await this.eventStore.getEventsAfterVersion(snapshot.version);
    
    // 3. Rebuild state
    const state = this.rebuildState(snapshot, events);
    
    // 4. Apply state
    await this.applyState(state);
    
    return {
      recovered: true,
      snapshotTimestamp: snapshot.timestamp,
      eventsReplayed: events.length
    };
  }
  
  /**
   * Rebuild state from snapshot + events
   */
  private rebuildState(
    snapshot: StateSnapshot, 
    events: TradingEvent[]
  ): TradingState {
    // Start from snapshot
    const state: TradingState = {
      orders: new Map(snapshot.orders.map(o => [o.id, o])),
      positions: new Map(snapshot.positions.map(p => [p.symbol, p])),
      balances: new Map(snapshot.balances.map(b => [b.asset, b]))
    };
    
    // Apply events
    for (const event of events) {
      this.applyEvent(state, event);
    }
    
    return state;
  }
  
  private applyEvent(state: TradingState, event: TradingEvent): void {
    switch (event.type) {
      case 'ORDER_SUBMITTED':
        state.orders.set(event.data.orderId, event.data.order);
        break;
        
      case 'ORDER_FILLED':
        const order = state.orders.get(event.data.orderId);
        if (order) {
          order.filledQuantity += event.data.fillQuantity;
          order.status = event.data.remainingQuantity === 0 ? 'FILLED' : 'PARTIALLY_FILLED';
        }
        break;
        
      case 'POSITION_OPENED':
        state.positions.set(event.data.symbol, event.data.position);
        break;
        
      // ... handle all event types
    }
  }
}
```

---

# 5. Backtesting Engine Comparison

## 5.1 Текущее Состояние Backtesting

### Проблемы

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ❌ ПРОБЛЕМЫ BACKTESTING                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ❌ Candle-based Matching                                          │
│   ├── Ордера исполняются в диапазоне OHLC                          │
│   ├── Нет учета intra-candle price movements                       │
│   └── Optimistic fills на high/low                                 │
│                                                                      │
│   ❌ Нет Order Book Depth                                           │
│   ├── Не учитывается ликвидность                                   │
│   ├── Нет market impact                                            │
│   └── Идеальное исполнение любых размеров                          │
│                                                                      │
│   ❌ Нет Fill Probability                                           │
│   ├── Все limit ордера исполняются при касании                     │
│   ├── Нет missed fills                                             │
│   └── Нет slippage simulation                                      │
│                                                                      │
│   ❌ Нет Latency Simulation                                         │
│   ├── Мгновенное исполнение                                        │
│   └── Нет network delay                                            │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Сравнение с NautilusTrader

| Аспект | CITARION | NautilusTrader |
|--------|----------|----------------|
| **Matching Engine** | Candle range | MatchingCore + Order Book |
| **Fill Models** | Fixed slippage % | Pluggable FillModel |
| **Latency** | Нет | LatencyModel |
| **Market Impact** | Нет | SizeAwareFillModel |
| **Order Book** | Нет | L1/L2/L3 support |
| **Determinism** | ❌ Partial | ✅ Full (TestClock) |

## 5.2 Решения для Backtesting

### Решение P2-1: Order Book Matching Engine

**Файл:** `src/lib/backtesting/matching-engine.ts`

```typescript
/**
 * Matching Engine для реалистичного backtesting
 * Поддерживает L1/L2/L3 order books
 */
export class MatchingEngine {
  private orderBooks: Map<string, OrderBook> = new Map();
  private pendingOrders: Map<string, Order[]> = new Map();
  
  constructor(
    private config: MatchingEngineConfig,
    private clock: Clock
  ) {}
  
  /**
   * Process order against order book
   */
  processOrder(order: Order, orderBook: OrderBook): MatchResult {
    const result: MatchResult = {
      orderId: order.id,
      fills: [],
      remainingQuantity: order.quantity,
      status: 'PENDING'
    };
    
    // Get order book levels
    const levels = order.side === 'BUY' ? orderBook.asks : orderBook.bids;
    
    switch (order.type) {
      case 'MARKET':
        return this.matchMarketOrder(order, levels);
        
      case 'LIMIT':
        return this.matchLimitOrder(order, levels);
        
      case 'STOP_MARKET':
      case 'STOP_LIMIT':
        return this.matchStopOrder(order, levels);
        
      default:
        throw new UnsupportedOrderTypeError(order.type);
    }
  }
  
  /**
   * Match market order - take best available liquidity
   */
  private matchMarketOrder(order: Order, levels: PriceLevel[]): MatchResult {
    const fills: Fill[] = [];
    let remaining = order.quantity;
    
    for (const level of levels) {
      if (remaining <= 0) break;
      
      const fillQty = Math.min(remaining, level.quantity);
      fills.push({
        price: level.price,
        quantity: fillQty,
        timestamp: this.clock.timestampNs(),
        liquidity: 'TAKER'
      });
      
      remaining -= fillQty;
    }
    
    return {
      orderId: order.id,
      fills,
      remainingQuantity: remaining,
      status: remaining < order.quantity ? 'FILLED' : 'REJECTED',
      reason: remaining > 0 ? 'INSUFFICIENT_LIQUIDITY' : undefined
    };
  }
  
  /**
   * Match limit order - check if price crosses
   */
  private matchLimitOrder(order: Order, levels: PriceLevel[]): MatchResult {
    const fills: Fill[] = [];
    let remaining = order.quantity;
    
    // Check if limit price crosses any levels
    for (const level of levels) {
      // For BUY: fill if level.price <= order.price
      // For SELL: fill if level.price >= order.price
      const priceCrosses = order.side === 'BUY'
        ? level.price <= order.price
        : level.price >= order.price;
        
      if (!priceCrosses) break;
      if (remaining <= 0) break;
      
      const fillQty = Math.min(remaining, level.quantity);
      fills.push({
        price: level.price,
        quantity: fillQty,
        timestamp: this.clock.timestampNs(),
        liquidity: 'MAKER'
      });
      
      remaining -= fillQty;
    }
    
    return {
      orderId: order.id,
      fills,
      remainingQuantity: remaining,
      status: remaining === 0 ? 'FILLED' : 
              fills.length > 0 ? 'PARTIALLY_FILLED' : 'OPEN'
    };
  }
  
  /**
   * Update order book with new data
   */
  updateOrderBook(symbol: string, snapshot: OrderBookSnapshot): void {
    let orderBook = this.orderBooks.get(symbol);
    
    if (!orderBook) {
      orderBook = new OrderBook(symbol);
      this.orderBooks.set(symbol, orderBook);
    }
    
    orderBook.applySnapshot(snapshot);
  }
}

/**
 * Order Book implementation
 */
export class OrderBook {
  bids: PriceLevel[] = [];  // Sorted descending by price
  asks: PriceLevel[] = [];  // Sorted ascending by price
  lastUpdateId: bigint = 0n;
  
  constructor(public symbol: string) {}
  
  applySnapshot(snapshot: OrderBookSnapshot): void {
    this.bids = snapshot.bids.map(b => ({
      price: b.price,
      quantity: b.quantity
    })).sort((a, b) => b.price - a.price);
    
    this.asks = snapshot.asks.map(a => ({
      price: a.price,
      quantity: a.quantity
    })).sort((a, b) => a.price - b.price);
    
    this.lastUpdateId = BigInt(snapshot.lastUpdateId);
  }
  
  applyUpdate(update: OrderBookUpdate): void {
    const levels = update.side === 'BID' ? this.bids : this.asks;
    
    if (update.quantity === 0) {
      // Remove level
      const index = levels.findIndex(l => l.price === update.price);
      if (index >= 0) {
        levels.splice(index, 1);
      }
    } else {
      // Update or add level
      const existing = levels.find(l => l.price === update.price);
      if (existing) {
        existing.quantity = update.quantity;
      } else {
        levels.push({ price: update.price, quantity: update.quantity });
        // Re-sort
        if (update.side === 'BID') {
          levels.sort((a, b) => b.price - a.price);
        } else {
          levels.sort((a, b) => a.price - b.price);
        }
      }
    }
    
    this.lastUpdateId = BigInt(update.lastUpdateId);
  }
  
  getBestBid(): PriceLevel | null {
    return this.bids[0] || null;
  }
  
  getBestAsk(): PriceLevel | null {
    return this.asks[0] || null;
  }
  
  getSpread(): number {
    const bestBid = this.getBestBid();
    const bestAsk = this.getBestAsk();
    if (!bestBid || !bestAsk) return Infinity;
    return bestAsk.price - bestBid.price;
  }
  
  getMidPrice(): number | null {
    const bestBid = this.getBestBid();
    const bestAsk = this.getBestAsk();
    if (!bestBid || !bestAsk) return null;
    return (bestBid.price + bestAsk.price) / 2;
  }
  
  /**
   * Calculate market impact for a given quantity
   */
  calculateMarketImpact(side: 'BUY' | 'SELL', quantity: number): MarketImpact {
    const levels = side === 'BUY' ? this.asks : this.bids;
    
    let filledQty = 0;
    let totalCost = 0;
    const filledLevels: { price: number; quantity: number }[] = [];
    
    for (const level of levels) {
      if (filledQty >= quantity) break;
      
      const fillQty = Math.min(quantity - filledQty, level.quantity);
      filledQty += fillQty;
      totalCost += fillQty * level.price;
      filledLevels.push({ price: level.price, quantity: fillQty });
    }
    
    const avgPrice = totalCost / filledQty;
    const bestPrice = levels[0]?.price || 0;
    const impact = Math.abs(avgPrice - bestPrice) / bestPrice;
    
    return {
      filledQuantity: filledQty,
      averagePrice: avgPrice,
      bestPrice,
      impactPercent: impact * 100,
      levels: filledLevels
    };
  }
}
```

### Решение P2-2: Advanced Fill Models

**Файл:** `src/lib/backtesting/fill-models-advanced.ts`

```typescript
/**
 * Composite Fill Model - combines multiple strategies
 */
export class CompositeFillModel implements FillModel {
  private models: FillModel[] = [];
  
  constructor(config: CompositeFillModelConfig) {
    // Add fill models in priority order
    if (config.probabilistic) {
      this.models.push(new ProbabilisticFillModel(config.probabilistic));
    }
    if (config.sizeAware) {
      this.models.push(new SizeAwareFillModel());
    }
    if (config.marketHours) {
      this.models.push(new MarketHoursFillModel(config.marketHours));
    }
  }
  
  simulateFills(order: Order, orderBook: OrderBook): FillResult {
    // Start with initial fill from matching engine
    let result = this.matchOrder(order, orderBook);
    
    // Apply each model in sequence
    for (const model of this.models) {
      result = model.simulateFills(order, orderBook, result);
    }
    
    return result;
  }
}

/**
 * Market Hours Fill Model
 * Учитывает разную ликвидность в разное время
 */
export class MarketHoursFillModel implements FillModel {
  // Liquidity multipliers by hour (UTC)
  private hourlyLiquidity: number[] = [
    0.3,  // 00:00 - Low
    0.2,  // 01:00 - Very low
    0.2,  // 02:00 - Very low
    0.2,  // 03:00 - Very low
    0.3,  // 04:00 - Low
    0.4,  // 05:00 - Low
    0.5,  // 06:00 - Medium-low
    0.6,  // 07:00 - Medium
    0.7,  // 08:00 - Medium-high
    0.8,  // 09:00 - High
    0.9,  // 10:00 - Very high
    1.0,  // 11:00 - Peak
    1.0,  // 12:00 - Peak
    0.9,  // 13:00 - Very high
    0.8,  // 14:00 - High
    0.9,  // 15:00 - Very high (US open)
    1.0,  // 16:00 - Peak (US + EU overlap)
    0.9,  // 17:00 - Very high
    0.8,  // 18:00 - High
    0.7,  // 19:00 - Medium-high
    0.6,  // 20:00 - Medium
    0.5,  // 21:00 - Medium-low
    0.4,  // 22:00 - Low
    0.3   // 23:00 - Low
  ];
  
  simulateFills(order: Order, orderBook: OrderBook, initial: FillResult): FillResult {
    const hour = new Date(Number(this.clock.timestampNs() / 1_000_000n)).getUTCHours();
    const liquidityFactor = this.hourlyLiquidity[hour];
    
    // Reduce fill probability during low liquidity hours
    if (liquidityFactor < 0.5 && order.type === 'LIMIT') {
      const adjustedFillProbability = initial.fillProbability * liquidityFactor;
      
      if (Math.random() > adjustedFillProbability) {
        return {
          ...initial,
          filled: false,
          fills: [],
          reason: 'LOW_LIQUIDITY_HOURS'
        };
      }
    }
    
    // Increase slippage during low liquidity
    if (liquidityFactor < 0.5) {
      const slippageMultiplier = 1 + (1 - liquidityFactor) * 2;
      return this.applySlippageMultiplier(initial, slippageMultiplier);
    }
    
    return initial;
  }
}

/**
 * Two-Tier Fill Model (as in NautilusTrader)
 * Different probabilities for touch vs. through
 */
export class TwoTierFillModel implements FillModel {
  constructor(
    private probFillOnLimitTouch: number = 0.90,  // 90% if price touches
    private probFillOnLimitThrough: number = 1.0, // 100% if price goes through
    private randomOnTouch: boolean = true
  ) {}
  
  simulateFills(order: Order, orderBook: OrderBook): FillResult {
    if (order.type !== 'LIMIT') {
      return this.matchOrder(order, orderBook);
    }
    
    const bestOpposite = order.side === 'BUY' 
      ? orderBook.getBestAsk() 
      : orderBook.getBestBid();
      
    if (!bestOpposite) {
      return { filled: false, fills: [], reason: 'NO_LIQUIDITY' };
    }
    
    const priceTouched = order.side === 'BUY'
      ? bestOpposite.price <= order.price
      : bestOpposite.price >= order.price;
      
    const priceThrough = order.side === 'BUY'
      ? bestOpposite.price < order.price
      : bestOpposite.price > order.price;
    
    if (priceThrough) {
      // Price went through limit - high probability fill
      if (Math.random() < this.probFillOnLimitThrough) {
        return this.matchOrder(order, orderBook);
      }
    } else if (priceTouched) {
      // Price just touched limit - lower probability
      if (Math.random() < this.probFillOnLimitTouch) {
        return this.matchOrder(order, orderBook);
      }
      return { filled: false, fills: [], reason: 'TOUCH_NO_FILL' };
    }
    
    return { filled: false, fills: [], reason: 'PRICE_NOT_REACHED' };
  }
}
```

### Решение P2-3: Historical Order Book Data

**Файл:** `src/lib/backtesting/order-book-replay.ts`

```typescript
/**
 * Order Book Replay Service
 * Воспроизводит исторические order books для backtesting
 */
export class OrderBookReplayService {
  private dataPath: string;
  private cache: Map<string, OrderBookSnapshot[]> = new Map();
  
  constructor(config: OrderBookReplayConfig) {
    this.dataPath = config.dataPath;
  }
  
  /**
   * Load order book data for symbol and date range
   */
  async loadData(
    symbol: string,
    exchange: Exchange,
    startDate: Date,
    endDate: Date
  ): Promise<void> {
    const key = `${exchange}:${symbol}`;
    
    // Load from parquet files (efficient storage)
    const files = await this.findDataFiles(exchange, symbol, startDate, endDate);
    
    const snapshots: OrderBookSnapshot[] = [];
    
    for (const file of files) {
      const data = await this.readParquetFile(file);
      snapshots.push(...data);
    }
    
    // Sort by timestamp
    snapshots.sort((a, b) => a.timestamp - b.timestamp);
    
    this.cache.set(key, snapshots);
  }
  
  /**
   * Get order book at specific timestamp
   */
  getSnapshotAt(
    symbol: string,
    exchange: Exchange,
    timestampNs: bigint
  ): OrderBookSnapshot | null {
    const key = `${exchange}:${symbol}`;
    const snapshots = this.cache.get(key);
    
    if (!snapshots || snapshots.length === 0) {
      return null;
    }
    
    // Binary search for closest snapshot
    let left = 0;
    let right = snapshots.length - 1;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (snapshots[mid].timestamp < timestampNs) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    
    // Return the snapshot at or just before the timestamp
    return snapshots[left];
  }
  
  /**
   * Stream order book updates for backtesting
   */
  async *streamUpdates(
    symbol: string,
    exchange: Exchange,
    startTimeNs: bigint,
    endTimeNs: bigint
  ): AsyncGenerator<OrderBookUpdate> {
    const key = `${exchange}:${symbol}`;
    const snapshots = this.cache.get(key);
    
    if (!snapshots) {
      return;
    }
    
    // Find starting index
    let index = this.findIndexAtOrAfter(snapshots, startTimeNs);
    
    while (index < snapshots.length) {
      const snapshot = snapshots[index];
      
      if (snapshot.timestamp > endTimeNs) {
        break;
      }
      
      yield snapshot;
      index++;
    }
  }
}
```

---

# 6. Order Lifecycle Comparison

## 6.1 Текущее Состояние Order Lifecycle

### Проблема: Простой Enum без State Machine

```typescript
// Текущее: Simple status enum
type OrderStatus = 
  | 'PENDING' 
  | 'NEW' 
  | 'PARTIALLY_FILLED' 
  | 'FILLED' 
  | 'CANCELLED' 
  | 'FAILED';

// ❌ Проблемы:
// 1. Нет валидации переходов
// 2. Нет intermediate states (SUBMITTED, ACCEPTED)
// 3. Нет rollback mechanism
// 4. Нет event history
```

### Решение: Order State Machine

**Файл:** `src/lib/trading/order-state-machine.ts`

```typescript
/**
 * Order State Definitions
 */
export enum OrderState {
  // Initial
  INITIALIZED = 'INITIALIZED',
  SUBMITTED = 'SUBMITTED',
  
  // Active
  ACCEPTED = 'ACCEPTED',
  TRIGGERED = 'TRIGGERED',
  PENDING_UPDATE = 'PENDING_UPDATE',
  PENDING_CANCEL = 'PENDING_CANCEL',
  
  // Filled
  PARTIALLY_FILLED = 'PARTIALLY_FILLED',
  FILLED = 'FILLED',
  
  // Terminal
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED'
}

/**
 * Valid State Transitions
 */
const VALID_TRANSITIONS: Record<OrderState, OrderState[]> = {
  [OrderState.INITIALIZED]: [
    OrderState.SUBMITTED,
    OrderState.CANCELLED,
    OrderState.FAILED
  ],
  [OrderState.SUBMITTED]: [
    OrderState.ACCEPTED,
    OrderState.REJECTED,
    OrderState.CANCELLED,
    OrderState.FAILED
  ],
  [OrderState.ACCEPTED]: [
    OrderState.TRIGGERED,
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.PENDING_UPDATE,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED,
    OrderState.EXPIRED
  ],
  [OrderState.TRIGGERED]: [
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED
  ],
  [OrderState.PARTIALLY_FILLED]: [
    OrderState.FILLED,
    OrderState.PENDING_UPDATE,
    OrderState.PENDING_CANCEL,
    OrderState.CANCELLED
  ],
  [OrderState.PENDING_UPDATE]: [
    OrderState.ACCEPTED,
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.REJECTED,
    OrderState.CANCELLED
  ],
  [OrderState.PENDING_CANCEL]: [
    OrderState.PARTIALLY_FILLED,
    OrderState.FILLED,
    OrderState.CANCELLED
  ],
  // Terminal states - no transitions
  [OrderState.FILLED]: [],
  [OrderState.CANCELLED]: [],
  [OrderState.REJECTED]: [],
  [OrderState.EXPIRED]: [],
  [OrderState.FAILED]: []
};

/**
 * Order Event Types
 */
export type OrderEventType = 
  | 'SUBMIT'
  | 'ACCEPT'
  | 'REJECT'
  | 'TRIGGER'
  | 'FILL'
  | 'PARTIAL_FILL'
  | 'UPDATE_REQUEST'
  | 'UPDATE_ACCEPT'
  | 'UPDATE_REJECT'
  | 'CANCEL_REQUEST'
  | 'CANCEL'
  | 'EXPIRE'
  | 'FAIL';

/**
 * Order Event
 */
export interface OrderEvent {
  type: OrderEventType;
  timestamp: bigint;
  data?: unknown;
}

/**
 * Order State Machine
 */
export class OrderStateMachine {
  private state: OrderState = OrderState.INITIALIZED;
  private events: OrderEvent[] = [];
  
  /**
   * Get current state
   */
  getState(): OrderState {
    return this.state;
  }
  
  /**
   * Get all events
   */
  getEvents(): OrderEvent[] {
    return [...this.events];
  }
  
  /**
   * Apply event to order
   */
  apply(event: OrderEvent): void {
    const newState = this.getNewState(event.type);
    
    if (!this.isValidTransition(newState)) {
      throw new InvalidStateTransitionError(
        `Invalid transition: ${this.state} -> ${newState} (event: ${event.type})`
      );
    }
    
    this.events.push(event);
    this.state = newState;
  }
  
  /**
   * Determine new state from event
   */
  private getNewState(eventType: OrderEventType): OrderState {
    const transitions: Record<OrderEventType, OrderState> = {
      'SUBMIT': OrderState.SUBMITTED,
      'ACCEPT': OrderState.ACCEPTED,
      'REJECT': OrderState.REJECTED,
      'TRIGGER': OrderState.TRIGGERED,
      'FILL': OrderState.FILLED,
      'PARTIAL_FILL': OrderState.PARTIALLY_FILLED,
      'UPDATE_REQUEST': OrderState.PENDING_UPDATE,
      'UPDATE_ACCEPT': OrderState.ACCEPTED,
      'UPDATE_REJECT': OrderState.PARTIALLY_FILLED,
      'CANCEL_REQUEST': OrderState.PENDING_CANCEL,
      'CANCEL': OrderState.CANCELLED,
      'EXPIRE': OrderState.EXPIRED,
      'FAIL': OrderState.FAILED
    };
    
    return transitions[eventType];
  }
  
  /**
   * Validate state transition
   */
  private isValidTransition(newState: OrderState): boolean {
    const validNextStates = VALID_TRANSITIONS[this.state];
    return validNextStates.includes(newState);
  }
  
  /**
   * Check if order is in terminal state
   */
  isTerminal(): boolean {
    return VALID_TRANSITIONS[this.state].length === 0;
  }
  
  /**
   * Check if order is active
   */
  isActive(): boolean {
    return !this.isTerminal();
  }
  
  /**
   * Rebuild state from events
   */
  static fromEvents(events: OrderEvent[]): OrderStateMachine {
    const sm = new OrderStateMachine();
    for (const event of events) {
      sm.apply(event);
    }
    return sm;
  }
}

/**
 * Order with State Machine
 */
export class Order {
  private stateMachine: OrderStateMachine;
  
  constructor(
    public id: string,
    public symbol: string,
    public side: 'BUY' | 'SELL',
    public type: OrderType,
    public quantity: number,
    public price: number | null,
    public stopPrice: number | null = null
  ) {
    this.stateMachine = new OrderStateMachine();
  }
  
  /**
   * Get current status (mapped from state)
   */
  get status(): OrderStatus {
    const state = this.stateMachine.getState();
    
    const statusMap: Record<OrderState, OrderStatus> = {
      [OrderState.INITIALIZED]: 'PENDING',
      [OrderState.SUBMITTED]: 'PENDING',
      [OrderState.ACCEPTED]: 'OPEN',
      [OrderState.TRIGGERED]: 'OPEN',
      [OrderState.PARTIALLY_FILLED]: 'PARTIALLY_FILLED',
      [OrderState.FILLED]: 'FILLED',
      [OrderState.PENDING_UPDATE]: 'OPEN',
      [OrderState.PENDING_CANCEL]: 'OPEN',
      [OrderState.CANCELLED]: 'CANCELLED',
      [OrderState.REJECTED]: 'REJECTED',
      [OrderState.EXPIRED]: 'EXPIRED',
      [OrderState.FAILED]: 'FAILED'
    };
    
    return statusMap[state];
  }
  
  /**
   * Submit order
   */
  submit(): void {
    this.stateMachine.apply({
      type: 'SUBMIT',
      timestamp: BigInt(Date.now() * 1_000_000)
    });
  }
  
  /**
   * Accept order (exchange accepted)
   */
  accept(): void {
    this.stateMachine.apply({
      type: 'ACCEPT',
      timestamp: BigInt(Date.now() * 1_000_000)
    });
  }
  
  /**
   * Fill order (partial or full)
   */
  fill(quantity: number, totalQuantity: number): void {
    const event: OrderEvent = {
      type: quantity >= totalQuantity ? 'FILL' : 'PARTIAL_FILL',
      timestamp: BigInt(Date.now() * 1_000_000),
      data: { quantity, totalQuantity }
    };
    
    this.stateMachine.apply(event);
  }
  
  /**
   * Cancel order
   */
  cancel(): void {
    this.stateMachine.apply({
      type: 'CANCEL',
      timestamp: BigInt(Date.now() * 1_000_000)
    });
  }
}
```

---

# 7. Position Management Comparison

## 7.1 Текущее Состояние Position Management

### Проблемы

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ❌ ПРОБЛЕМЫ POSITION MANAGEMENT                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   ❌ Mutable State в DB                                             │
│   ├── Нет audit trail                                              │
│   ├── Нет replay capability                                        │
│   └── Нет history tracking                                         │
│                                                                      │
│   ❌ Нет Event Sourcing                                             │
│   ├── Состояние нельзя восстановить                                │
│   └── Нет timestamped events                                       │
│                                                                      │
│   ❌ Нет Position Flips                                             │
│   ├── Long → Short не обрабатывается правильно                     │
│   └── Нет auto-detection                                           │
│                                                                      │
│   ❌ Нет Inverse Instruments                                        │
│   ├── Не поддерживаются inverse futures                            │
│   └── BTCUSD vs BTC-PERPETUAL                                      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 7.2 Решение: Event-Sourced Position

**Файл:** `src/lib/trading/position-event-sourced.ts`

```typescript
/**
 * Position Event Types
 */
export type PositionEventType = 
  | 'OPENED'
  | 'INCREASED'
  | 'DECREASED'
  | 'FLIPPED'
  | 'CLOSED'
  | 'SL_HIT'
  | 'TP_HIT'
  | 'LIQUIDATED'
  | 'FUNDING_SETTLED';

/**
 * Position Event
 */
export interface PositionEvent {
  id: string;
  type: PositionEventType;
  timestamp: bigint;
  positionId: string;
  data: PositionEventData;
}

export interface PositionEventData {
  quantity?: number;
  price?: number;
  pnl?: number;
  funding?: number;
  reason?: string;
}

/**
 * Event-Sourced Position
 */
export class EventSourcedPosition {
  private events: PositionEvent[] = [];
  
  // Current state (derived from events)
  private _quantity: number = 0;
  private _avgEntryPrice: number = 0;
  private _realizedPnl: number = 0;
  private _fundingPaid: number = 0;
  
  constructor(
    public id: string,
    public symbol: string,
    public side: 'LONG' | 'SHORT'
  ) {}
  
  /**
   * Get current quantity
   */
  get quantity(): number {
    return this._quantity;
  }
  
  /**
   * Get average entry price
   */
  get avgEntryPrice(): number {
    return this._avgEntryPrice;
  }
  
  /**
   * Get realized PnL
   */
  get realizedPnl(): number {
    return this._realizedPnl;
  }
  
  /**
   * Apply event to position
   */
  apply(event: PositionEvent): void {
    // Validate event
    this.validateEvent(event);
    
    // Append to event log
    this.events.push(event);
    
    // Apply to state
    this.applyToState(event);
  }
  
  /**
   * Apply event to current state
   */
  private applyToState(event: PositionEvent): void {
    const data = event.data;
    
    switch (event.type) {
      case 'OPENED':
        this._quantity = data.quantity!;
        this._avgEntryPrice = data.price!;
        break;
        
      case 'INCREASED':
        const newQty = this._quantity + data.quantity!;
        this._avgEntryPrice = 
          (this._avgEntryPrice * this._quantity + data.price! * data.quantity!) / newQty;
        this._quantity = newQty;
        break;
        
      case 'DECREASED':
        this._quantity -= data.quantity!;
        this._realizedPnl += data.pnl!;
        if (this._quantity <= 0) {
          this._quantity = 0;
        }
        break;
        
      case 'FLIPPED':
        // Position flipped from long to short or vice versa
        this._realizedPnl += data.pnl!;
        this._quantity = data.quantity!;
        this._avgEntryPrice = data.price!;
        this.side = this.side === 'LONG' ? 'SHORT' : 'LONG';
        break;
        
      case 'CLOSED':
      case 'LIQUIDATED':
        this._realizedPnl += data.pnl!;
        this._quantity = 0;
        break;
        
      case 'SL_HIT':
      case 'TP_HIT':
        this._realizedPnl += data.pnl!;
        this._quantity = 0;
        break;
        
      case 'FUNDING_SETTLED':
        this._fundingPaid += data.funding!;
        break;
    }
  }
  
  /**
   * Validate event for current state
   */
  private validateEvent(event: PositionEvent): void {
    switch (event.type) {
      case 'OPENED':
        if (this._quantity !== 0) {
          throw new InvalidPositionEventError(
            'Cannot OPEN position when quantity is not zero'
          );
        }
        break;
        
      case 'INCREASED':
      case 'DECREASED':
        if (this._quantity === 0) {
          throw new InvalidPositionEventError(
            `Cannot ${event.type} position when quantity is zero`
          );
        }
        break;
        
      case 'FLIPPED':
        if (this._quantity === 0) {
          throw new InvalidPositionEventError(
            'Cannot FLIP position when quantity is zero'
          );
        }
        break;
    }
  }
  
  /**
   * Calculate unrealized PnL at given price
   */
  calculateUnrealizedPnl(currentPrice: number): number {
    if (this._quantity === 0) return 0;
    
    const multiplier = this.side === 'LONG' ? 1 : -1;
    return (currentPrice - this._avgEntryPrice) * this._quantity * multiplier;
  }
  
  /**
   * Handle fill - automatically determine event type
   */
  handleFill(fill: Fill): PositionEvent {
    const fillSide = fill.side === 'BUY' ? 'LONG' : 'SHORT';
    
    if (this._quantity === 0) {
      // Opening new position
      const event: PositionEvent = {
        id: generateId(),
        type: 'OPENED',
        timestamp: fill.timestamp,
        positionId: this.id,
        data: { quantity: fill.quantity, price: fill.price }
      };
      this.apply(event);
      return event;
    }
    
    if (fillSide === this.side) {
      // Increasing position
      const event: PositionEvent = {
        id: generateId(),
        type: 'INCREASED',
        timestamp: fill.timestamp,
        positionId: this.id,
        data: { quantity: fill.quantity, price: fill.price }
      };
      this.apply(event);
      return event;
    }
    
    // Opposite fill - decreasing or flipping
    const remainingAfterFill = this._quantity - fill.quantity;
    
    if (remainingAfterFill > 0) {
      // Decreasing position
      const pnl = this.calculatePnlForQuantity(fill.quantity, fill.price);
      const event: PositionEvent = {
        id: generateId(),
        type: 'DECREASED',
        timestamp: fill.timestamp,
        positionId: this.id,
        data: { quantity: fill.quantity, price: fill.price, pnl }
      };
      this.apply(event);
      return event;
    } else {
      // Flipping position
      const pnl = this.calculatePnlForQuantity(this._quantity, fill.price);
      const newQuantity = Math.abs(remainingAfterFill);
      const event: PositionEvent = {
        id: generateId(),
        type: 'FLIPPED',
        timestamp: fill.timestamp,
        positionId: this.id,
        data: { 
          quantity: newQuantity, 
          price: fill.price, 
          pnl 
        }
      };
      this.apply(event);
      return event;
    }
  }
  
  /**
   * Calculate PnL for a specific quantity at given price
   */
  private calculatePnlForQuantity(quantity: number, exitPrice: number): number {
    const multiplier = this.side === 'LONG' ? 1 : -1;
    return (exitPrice - this._avgEntryPrice) * quantity * multiplier;
  }
  
  /**
   * Create snapshot for persistence
   */
  createSnapshot(): PositionSnapshot {
    return {
      id: this.id,
      symbol: this.symbol,
      side: this.side,
      quantity: this._quantity,
      avgEntryPrice: this._avgEntryPrice,
      realizedPnl: this._realizedPnl,
      fundingPaid: this._fundingPaid,
      eventCount: this.events.length,
      lastEventId: this.events[this.events.length - 1]?.id,
      timestamp: BigInt(Date.now() * 1_000_000)
    };
  }
  
  /**
   * Rebuild from snapshot + events
   */
  static fromSnapshot(
    snapshot: PositionSnapshot,
    events: PositionEvent[]
  ): EventSourcedPosition {
    const position = new EventSourcedPosition(
      snapshot.id,
      snapshot.symbol,
      snapshot.side
    );
    
    // Restore state from snapshot
    position._quantity = snapshot.quantity;
    position._avgEntryPrice = snapshot.avgEntryPrice;
    position._realizedPnl = snapshot.realizedPnl;
    position._fundingPaid = snapshot.fundingPaid;
    
    // Apply new events
    for (const event of events) {
      position.apply(event);
    }
    
    return position;
  }
  
  /**
   * Rebuild from events only
   */
  static fromEvents(events: PositionEvent[]): EventSourcedPosition {
    if (events.length === 0) {
      throw new Error('Cannot create position from empty events');
    }
    
    const firstEvent = events[0];
    const position = new EventSourcedPosition(
      firstEvent.positionId,
      '', // symbol will be set from context
      'LONG' // default, will be updated from events
    );
    
    for (const event of events) {
      position.apply(event);
    }
    
    return position;
  }
}

/**
 * Position Manager - handles all positions
 */
export class PositionManager {
  private positions: Map<string, EventSourcedPosition> = new Map();
  private eventStore: EventStore;
  
  constructor(eventStore: EventStore) {
    this.eventStore = eventStore;
  }
  
  /**
   * Get or create position for symbol
   */
  getOrCreatePosition(symbol: string): EventSourcedPosition {
    let position = this.positions.get(symbol);
    
    if (!position) {
      position = new EventSourcedPosition(
        generateId(),
        symbol,
        'LONG'
      );
      this.positions.set(symbol, position);
    }
    
    return position;
  }
  
  /**
   * Handle fill and update position
   */
  async handleFill(fill: Fill): Promise<PositionEvent> {
    const position = this.getOrCreatePosition(fill.symbol);
    const event = position.handleFill(fill);
    
    // Persist event
    await this.eventStore.append(event);
    
    return event;
  }
  
  /**
   * Rebuild all positions from events
   */
  async rebuildFromEvents(): Promise<void> {
    const events = await this.eventStore.getPositionEvents();
    
    // Group by position ID
    const eventsByPosition = new Map<string, PositionEvent[]>();
    
    for (const event of events) {
      const positionEvents = eventsByPosition.get(event.positionId) || [];
      positionEvents.push(event);
      eventsByPosition.set(event.positionId, positionEvents);
    }
    
    // Rebuild each position
    for (const [positionId, positionEvents] of eventsByPosition) {
      const position = EventSourcedPosition.fromEvents(positionEvents);
      this.positions.set(position.symbol, position);
    }
  }
}
```

---

# 8. Рекомендации по Улучшению

## 8.1 Приоритетный План Реализации

### ФАЗА 1: Foundation (Дни 1-5)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ФАЗА 1: FOUNDATION                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   День 1: Clock Abstraction                                         │
│   ├── [1.1] Создать Clock interface                                 │
│   ├── [1.2] Реализовать LiveClock                                   │
│   ├── [1.3] Реализовать TestClock                                   │
│   └── [1.4] Unit тесты                                              │
│                                                                      │
│   День 2: Clock Integration                                         │
│   ├── [2.1] Интегрировать в UnifiedTradingEngine                    │
│   ├── [2.2] Заменить Date.now() вызовы                              │
│   └── [2.3-2.7] Интеграция для 5 бирж                              │
│                                                                      │
│   День 3: Event System Foundation                                   │
│   ├── [3.1] Создать Event interface                                 │
│   ├── [3.2] Создать EventStore interface                            │
│   └── [3.3] Реализовать PrismaEventStore                            │
│                                                                      │
│   День 4: Order State Machine                                       │
│   ├── [4.1] Определить OrderState enum                              │
│   ├── [4.2] Создать OrderStateMachine                               │
│   └── [4.3] Интегрировать в Order class                             │
│                                                                      │
│   День 5: Integration & Testing                                     │
│   ├── [5.1] Интеграционные тесты                                    │
│   ├── [5.2] E2E тесты для backtesting                               │
│   └── [5.3] Documentation                                           │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### ФАЗА 2: Reconciliation (Дни 6-10)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ФАЗА 2: RECONCILIATION                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   День 6: Inflight Order Tracker                                    │
│   ├── [6.1] Создать InflightOrder interface                         │
│   ├── [6.2] Реализовать InflightOrderTracker                        │
│   ├── [6.3] Добавить periodic check                                 │
│   └── [6.4] Интегрировать в LiveExecutionClient                     │
│                                                                      │
│   День 7: Reconciliation Service - Orders                           │
│   ├── [7.1] Создать ReconciliationService                           │
│   ├── [7.2] Реализовать reconcileOrders                             │
│   ├── [7.3] Реализовать recoverOrder                                │
│   └── [7.4] Добавить event emission                                 │
│                                                                      │
│   День 8: Reconciliation Service - Positions                        │
│   ├── [8.1] Реализовать reconcilePositions                          │
│   ├── [8.2] Реализовать recoverPosition                             │
│   ├── [8.3] Добавить reconcileBalances                              │
│   └── [8.4] Integration testing                                     │
│                                                                      │
│   День 9: State Recovery Service                                    │
│   ├── [9.1] Создать StateRecoveryService                            │
│   ├── [9.2] Реализовать createSnapshot                              │
│   ├── [9.3] Реализовать recover                                     │
│   └── [9.4] Testing crash recovery                                  │
│                                                                      │
│   День 10: 5 Exchange Integration                                   │
│   ├── [10.1-10.5] Reconciliation для каждой биржи                  │
│   └── [10.6] E2E тесты                                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### ФАЗА 3: Event Sourcing (Дни 11-15)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ФАЗА 3: EVENT SOURCING                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   День 11: Position Events                                          │
│   ├── [11.1] Определить PositionEventType                           │
│   ├── [11.2] Создать EventSourcedPosition                           │
│   ├── [11.3] Реализовать apply methods                              │
│   └── [11.4] Добавить handleFill logic                              │
│                                                                      │
│   День 12: Position Manager                                         │
│   ├── [12.1] Создать PositionManager                                │
│   ├── [12.2] Реализовать rebuildFromEvents                          │
│   ├── [12.3] Добавить snapshot support                              │
│   └── [12.4] Integration testing                                    │
│                                                                      │
│   День 13: Order Events                                             │
│   ├── [13.1] Определить OrderEventType                              │
│   ├── [13.2] Интегрировать с OrderStateMachine                      │
│   ├── [13.3] Добавить event persistence                             │
│   └── [13.4] Реализовать replay                                     │
│                                                                      │
│   День 14: Event Store Enhancements                                 │
│   ├── [14.1] Добавить event versioning                              │
│   ├── [14.2] Реализовать optimistic concurrency                     │
│   ├── [14.3] Добавить compaction                                    │
│   └── [14.4] Performance testing                                    │
│                                                                      │
│   День 15: Migration & Testing                                      │
│   ├── [15.1] Миграция существующих позиций                          │
│   ├── [15.2] Миграция существующих ордеров                          │
│   ├── [15.3] Data validation                                        │
│   └── [15.4] Full regression testing                                │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### ФАЗА 4: Backtesting Engine (Дни 16-20)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ФАЗА 4: BACKTESTING ENGINE                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   День 16: Matching Engine                                          │
│   ├── [16.1] Создать MatchingEngine                                 │
│   ├── [16.2] Реализовать OrderBook class                            │
│   ├── [16.3] Реализовать matchMarketOrder                           │
│   ├── [16.4] Реализовать matchLimitOrder                            │
│   └── [16.5] Добавить calculateMarketImpact                         │
│                                                                      │
│   День 17: Fill Models                                              │
│   ├── [17.1] Создать FillModel interface                            │
│   ├── [17.2] Реализовать ProbabilisticFillModel                     │
│   ├── [17.3] Реализовать SizeAwareFillModel                         │
│   ├── [17.4] Реализовать TwoTierFillModel                           │
│   └── [17.5] Реализовать MarketHoursFillModel                       │
│                                                                      │
│   День 18: Latency Model                                            │
│   ├── [18.1] Создать LatencyModel interface                         │
│   ├── [18.2] Реализовать NetworkLatencyModel                        │
│   ├── [18.3] Добавить exchange-specific latencies                   │
│   └── [18.4] Integration с backtesting                              │
│                                                                      │
│   День 19: Order Book Replay                                        │
│   ├── [19.1] Создать OrderBookReplayService                         │
│   ├── [19.2] Реализовать data loading                               │
│   ├── [19.3] Реализовать streaming updates                          │
│   └── [19.4] Historical data support                                │
│                                                                      │
│   День 20: Backtesting Integration                                  │
│   ├── [20.1] Обновить BacktestingEngine                             │
│   ├── [20.2] Интегрировать все модели                               │
│   ├── [20.3] Добавить reporting                                     │
│   └── [20.4] Validation против live trading                         │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### ФАЗА 5: Final Integration (Дни 21-25)

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ФАЗА 5: FINAL INTEGRATION                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   День 21: ExecutionClient Interface                                │
│   ├── [21.1] Создать ExecutionClient interface                      │
│   ├── [21.2] Реализовать LiveExecutionClient                        │
│   ├── [21.3] Реализовать DemoExecutionClient                        │
│   └── [21.4] Реализовать PaperExecutionClient                       │
│                                                                      │
│   День 22: 5 Exchange Integration                                   │
│   ├── [22.1] Binance integration                                    │
│   ├── [22.2] Bybit integration                                      │
│   ├── [22.3] OKX integration                                        │
│   ├── [22.4] Bitget integration                                     │
│   └── [22.5] BingX integration                                      │
│                                                                      │
│   День 23: End-to-End Testing                                       │
│   ├── [23.1] Paper trading flow test                                │
│   ├── [23.2] Live trading flow test (testnet)                       │
│   ├── [23.3] Reconciliation test                                    │
│   ├── [23.4] Crash recovery test                                    │
│   └── [23.5] Performance benchmark                                  │
│                                                                      │
│   День 24: Documentation & Examples                                 │
│   ├── [24.1] API documentation                                      │
│   ├── [24.2] Integration guide                                      │
│   ├── [24.3] Migration guide                                        │
│   ├── [24.4] Code examples                                          │
│   └── [24.5] Architecture diagrams                                  │
│                                                                      │
│   День 25: Final Review & Deployment                                │
│   ├── [25.1] Code review                                            │
│   ├── [25.2] Security audit                                         │
│   ├── [25.3] Performance optimization                               │
│   ├── [25.4] Deployment preparation                                 │
│   └── [25.5] Production release                                     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## 8.2 Интеграция с 5 Биржами

### Матрица Реализации

| Компонент | Binance | Bybit | OKX | Bitget | BingX |
|-----------|---------|-------|-----|--------|-------|
| Clock Integration | ✅ | ✅ | ✅ | ✅ | ✅ |
| Inflight Tracker | ✅ | ✅ | ✅ | ✅ | ✅ |
| Reconciliation | ✅ | ✅ | ✅ | ✅ | ✅ |
| Event Sourcing | ✅ | ✅ | ✅ | ✅ | ✅ |
| Order State Machine | ✅ | ✅ | ✅ | ✅ | ✅ |
| Latency Model | ✅ | ✅ | ✅ | ✅ | ✅ |
| Fill Models | ✅ | ✅ | ✅ | ✅ | ✅ |
| Real Order Book | ✅ | ✅ | ✅ | ✅ | ✅ |

### Exchange-Specific Considerations

```typescript
// Конфигурация для каждой биржи
const exchangeConfigs: Record<Exchange, ExchangeConfig> = {
  binance: {
    latencyModel: { mean: 50, stdDev: 20 },
    reconciliationInterval: 30000,
    maxInflightOrders: 200,
    orderBookDepth: 1000
  },
  bybit: {
    latencyModel: { mean: 45, stdDev: 18 },
    reconciliationInterval: 25000,
    maxInflightOrders: 200,
    orderBookDepth: 500
  },
  okx: {
    latencyModel: { mean: 55, stdDev: 22 },
    reconciliationInterval: 30000,
    maxInflightOrders: 150,
    orderBookDepth: 400
  },
  bitget: {
    latencyModel: { mean: 60, stdDev: 25 },
    reconciliationInterval: 35000,
    maxInflightOrders: 100,
    orderBookDepth: 200
  },
  bingx: {
    latencyModel: { mean: 70, stdDev: 30 },
    reconciliationInterval: 40000,
    maxInflightOrders: 100,
    orderBookDepth: 100
  }
};
```

## 8.3 Метрики Успеха

### Целевые Показатели

| Метрика | Текущее | Цель | Критерий |
|---------|---------|------|----------|
| **Backtesting Determinism** | ❌ | ✅ | 100% reproducible |
| **Order Reconciliation Time** | N/A | <5s | After crash |
| **Position Recovery Time** | N/A | <10s | After crash |
| **Event Replay Performance** | N/A | <1s | 10k events |
| **Fill Model Accuracy** | ~70% | >90% | vs live trading |
| **Latency Simulation Accuracy** | N/A | ±10ms | vs live trading |

### KPI по Фазам

```
ФАЗА 1 (Foundation):
├── Clock Abstraction: 100% coverage
├── All Date.now() replaced
└── Unit test coverage: >95%

ФАЗА 2 (Reconciliation):
├── Order recovery: >99%
├── Position recovery: >99%
└── Recovery time: <10s

ФАЗА 3 (Event Sourcing):
├── All events persisted
├── Replay capability: 100%
└── Snapshot creation: <1s

ФАЗА 4 (Backtesting):
├── Fill accuracy: >90%
├── Latency accuracy: ±10ms
└── Market impact: Realistic

ФАЗА 5 (Integration):
├── 5 exchanges: 100% working
├── E2E tests: All passing
└── Documentation: Complete
```

---

# Заключение

## Итоговая Оценка После Улучшений

| Компонент | До | После | Улучшение |
|-----------|----|-------|-----------|
| **Clock Abstraction** | ❌ | ✅ | +100% |
| **Reconciliation** | ❌ | ✅ | +100% |
| **Event Sourcing** | ❌ | ✅ | +100% |
| **Fill Models** | ⚠️ | ✅ | +80% |
| **Inflight Tracking** | ❌ | ✅ | +100% |
| **Order State Machine** | ❌ | ✅ | +100% |
| **Matching Engine** | ❌ | ✅ | +100% |
| **Latency Simulation** | ❌ | ✅ | +100% |

## Общая Оценка

**До улучшений:** 7.5/10
**После улучшений:** 9.5/10

**Конкурентная позиция vs NautilusTrader:**
- До: Проигрывает в 5 из 7 категорий
- После: Превосходит в 3 из 7 категорий, parity в остальных

**Уникальные преимущества CITARION:**
1. ✅ Real Order Book для Paper Trading (5 бирж)
2. ✅ AES-256 шифрование API keys
3. ✅ Comprehensive metrics (35+)
4. ✅ Three trading modes (LIVE/DEMO/PAPER)
5. ✅ Full Prisma persistence

---

*Документ подготовлен: 2025-03-19*
*Версия: 1.0*
*Автор: AI Analysis System*
