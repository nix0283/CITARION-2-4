# Native WebSocket Update Plan
# План реализации Native WebSocket для Order/Balance Streaming

> **Created**: 2025-01-20
> **Status**: IN PROGRESS
> **Priority**: HIGH
> **Goal**: Бесплатная альтернатива CCXT Pro для real-time order/balance streaming

---

## Executive Summary

### Задача
Реализовать **бесплатный** real-time streaming для:
1. **Orders** - обновления ордеров в реальном времени
2. **Balance** - обновления баланса в реальном времени
3. **Positions** - обновления позиций (futures)

### Текущее состояние
- ✅ `price-websocket-core.ts` - цены для 13+ бирж (УЖЕ РАБОТАЕТ)
- ❌ User Data Streams - НУЖНО РЕАЛИЗОВАТЬ

### Почему не CCXT Pro?
| Фактор | Native WebSocket | CCXT Pro |
|--------|------------------|----------|
| **Цена** | ✅ Бесплатно | ❌ $49-299/мес |
| **JavaScript** | ✅ Работает | ❌ Требует лицензию |
| **Задержка** | ✅ Минимальная | ⚠️ Выше |
| **Контроль** | ✅ Полный | ⚠️ Ограниченный |

---

## Архитектура решения

```
┌─────────────────────────────────────────────────────────────────────┐
│                    Native WebSocket Architecture                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │              UserDataWebSocketManager                          │  │
│  │  ├── connectUserData(exchange, credentials)                   │  │
│  │  ├── subscribeOrders(callback)                                │  │
│  │  ├── subscribeBalance(callback)                               │  │
│  │  └── subscribePositions(callback)                             │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                          │                                           │
│          ┌───────────────┼───────────────┐                          │
│          ▼               ▼               ▼                          │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                   │
│  │   Binance   │ │   Bybit     │ │    OKX      │                   │
│  │ User Stream │ │ User Stream │ │ User Stream │                   │
│  └─────────────┘ └─────────────┘ └─────────────┘                   │
│          │               │               │                          │
│          ▼               ▼               ▼                          │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                    Listen Key Management                     │   │
│  │  ├── Binance: POST /api/v3/userDataStream                    │   │
│  │  ├── Bybit: wss://stream.bybit.com/v5/private                │   │
│  │  ├── OKX: wss://ws.okx.com:8443/ws/v5/private                │   │
│  │  └── ...                                                     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## ФАЗА 1: Исследование и проектирование (1-2 дня)

### 1.1 Сбор документации по User Data Streams

| Биржа | User Data Stream | Auth Method | Events |
|-------|------------------|-------------|--------|
| **Binance** | `wss://fstream.binance.com/ws/<listenKey>` | Listen Key via REST | `ORDER_TRADE_UPDATE`, `ACCOUNT_UPDATE` |
| **Bybit** | `wss://stream.bybit.com/v5/private` | API Key + Signature | `order`, `position`, `wallet` |
| **OKX** | `wss://ws.okx.com:8443/ws/v5/private` | API Key + Signature | `orders`, `account`, `positions` |
| **Bitget** | `wss://ws.bitget.com/v2/ws/private` | API Key + Signature | `orders`, `account` |
| **KuCoin** | Dynamic token + Private channel | Token via REST | `/account/balance`, `/spotMarket/tradeOrders` |
| **Gate.io** | `wss://api.gateio.ws/ws/v4/` | API Key + Signature | `spot.orders`, `spot.balances` |
| **Hyperliquid** | `wss://api.hyperliquid.xyz/ws` | Wallet signature | `orderUpdates`, `userEvents` |

### 1.2 Детальные API спецификации

#### Binance User Data Stream

```typescript
// 1. Получить Listen Key (REST)
POST /fapi/v1/listenKey
Headers: X-MBX-APIKEY: <api_key>
Response: { "listenKey": "pqf91g..." }

// 2. Подключиться к WebSocket
wss://fstream.binance.com/ws/<listenKey>

// 3. События
// Order Update
{
  "e": "ORDER_TRADE_UPDATE",
  "E": 1568879465651,
  "T": 1568879465650,
  "o": {
    "s": "BTCUSDT",           // Symbol
    "c": "TEST",              // Client Order Id
    "S": "BUY",               // Side
    "o": "TRAILING_STOP_MARKET", // Order Type
    "f": "GTC",               // Time in Force
    "q": "0.001",             // Original Quantity
    "p": "0",                 // Original Price
    "ap": "0",                // Average Price
    "sp": "7103.04",          // Stop Price
    "x": "NEW",               // Execution Type
    "X": "NEW",               // Order Status
    "i": 8888888,             // Order Id
    "l": "0",                 // Last Filled Quantity
    "z": "0",                 // Cumulative Filled Quantity
    "L": "0",                 // Last Filled Price
    "N": "USDT",              // Commission Asset
    "n": "0",                 // Commission
    "T": 1568879465650,       // Order Trade Time
    "t": 0,                   // Trade Id
    "b": "0",                 // Bids Notional
    "a": "9.91",              // Ask Notional
    "m": false,               // Is this trade the maker side?
    "R": false,               // Is this reduce only
    "wt": "CONTRACT_PRICE",   // Stop Price Working Type
    "ot": "TRAILING_STOP_MARKET", // Original Order Type
    "ps": "LONG",             // Position Side
    "cp": false,              // If Close-All, push this
    "AP": "7476.89",          // Activation Price
    "cr": "5.0",              // Callback Rate
    "rp": "0"                 // Realized Profit
  }
}

// Balance/Position Update
{
  "e": "ACCOUNT_UPDATE",
  "E": 1564745798939,
  "T": 1564745798938,
  "a": {
    "m": "POSITION",          // Event Reason Type
    "B": [                    // Balances
      {
        "a": "USDT",          // Asset
        "wb": "122624.12345678", // Wallet Balance
        "cw": "100.12345678", // Cross Wallet Balance
        "bc": "50.12345678"   // Balance Change except PnL and Commission
      }
    ],
    "P": [                    // Positions
      {
        "s": "BTCUSDT",       // Symbol
        "pa": "0.5",          // Position Amount
        "ep": "10000",        // Entry Price
        "cr": "200",          // Accumulated Realized Profit
        "up": "100",          // Unrealized Profit
        "mt": "cross",        // Margin Type
        "iw": "0.12345678",   // Isolated Wallet (if isolated)
        "ps": "LONG"          // Position Side
      }
    ]
  }
}
```

#### Bybit V5 Private Stream

```typescript
// WebSocket connection
wss://stream.bybit.com/v5/private

// Auth message (required)
{
  "op": "auth",
  "args": [
    "API_KEY",
    "EXPIRES_TIMESTAMP",
    "SIGNATURE"  // HMAC-SHA256(api_key + expires + recv_window)
  ]
}

// Subscribe to topics
{
  "op": "subscribe",
  "args": ["order", "position", "wallet", "execution"]
}

// Order update event
{
  "topic": "order",
  "action": "create",
  "ts": 1672304484978,
  "data": [
    {
      "symbol": "BTCUSDT",
      "orderId": "order_id",
      "side": "Buy",
      "price": "20000",
      "qty": "1",
      "orderStatus": "Filled",
      "execQty": "1",
      "avgPrice": "20000",
      "orderType": "Market",
      "stopOrderType": "",
      "createTime": 1672304484978,
      "updateTime": 1672304484978
    }
  ]
}

// Position update event
{
  "topic": "position",
  "action": "update",
  "ts": 1672304484978,
  "data": [
    {
      "symbol": "BTCUSDT",
      "side": "Buy",
      "size": 1,
      "entryPrice": "20000",
      "unrealisedPnl": "100",
      "leverage": 10,
      "markPrice": "20100"
    }
  ]
}

// Wallet update event
{
  "topic": "wallet",
  "action": "update",
  "ts": 1672304484978,
  "data": [
    {
      "accountIMRate": "0.1",
      "accountMMRate": "0.05",
      "totalEquity": "10000",
      "totalWalletBalance": "9000",
      "totalMarginBalance": "9500",
      "totalAvailableBalance": "8000",
      "totalPerpUPL": "500",
      "totalInitialMargin": "1500",
      "totalMaintenanceMargin": "800",
      "coin": [
        {
          "coin": "USDT",
          "equity": "10000",
          "walletBalance": "9000",
          "availableToWithdraw": "8000"
        }
      ]
    }
  ]
}
```

#### OKX Private Stream

```typescript
// WebSocket connection
wss://ws.okx.com:8443/ws/v5/private

// Auth message
{
  "op": "login",
  "args": [
    {
      "apiKey": "API_KEY",
      "passphrase": "PASSPHRASE",
      "timestamp": "1538054050",
      "sign": "SIGNATURE"  // HMAC-SHA256(timestamp + method + requestPath + body)
    }
  ]
}

// Subscribe to channels
{
  "op": "subscribe",
  "args": [
    { "channel": "orders", "instType": "FUTURES" },
    { "channel": "account" },
    { "channel": "positions", "instType": "FUTURES" }
  ]
}

// Order event
{
  "arg": { "channel": "orders", "instType": "FUTURES" },
  "data": [
    {
      "instId": "BTC-USDT-SWAP",
      "ordId": "order_id",
      "clOrdId": "client_id",
      "tag": "tag",
      "uTime": "1597026383085",
      "ordType": "market",
      "side": "buy",
      "posSide": "long",
      "px": "20000",
      "sz": "1",
      "ordState": "filled",
      "avgPx": "20000",
      "accFillSz": "1",
      "fillPx": "20000",
      "fillSz": "1",
      "feeCcy": "USDT",
      "fee": "-0.01"
    }
  ]
}

// Account/Balance event
{
  "arg": { "channel": "account" },
  "data": [
    {
      "uTime": "1597026383085",
      "totalEq": "10000",
      "isoEq": "5000",
      "adjEq": "8000",
      "ordFroz": "100",
      "imr": "1500",
      "mmr": "800",
      "mgnRatio": "0.1",
      "notionalUsd": "2000",
      "details": [
        {
          "ccy": "USDT",
          "cashBal": "9000",
          "uTime": "1597026383085",
          "isoUpl": "100",
          "isoUplRatio": "0.01"
        }
      ]
    }
  ]
}
```

---

## ФАЗА 2: Реализация Unified WebSocket Client (3-4 дня)

### 2.1 Структура файлов

```
src/lib/exchange/user-data/
├── types.ts                    # Общие типы
├── user-data-ws-manager.ts     # Главный менеджер
├── auth/
│   ├── auth-utils.ts           # Утилиты для подписей
│   └── signature-builder.ts    # Построение подписей
├── exchanges/
│   ├── binance-user-data.ts    # Binance User Stream
│   ├── bybit-user-data.ts      # Bybit Private Stream
│   ├── okx-user-data.ts        # OKX Private Stream
│   ├── bitget-user-data.ts     # Bitget Private Stream
│   ├── kucoin-user-data.ts     # KuCoin Private Stream
│   └── gate-user-data.ts       # Gate.io Private Stream
├── parsers/
│   ├── order-parser.ts         # Парсинг order events
│   ├── balance-parser.ts       # Парсинг balance events
│   └── position-parser.ts      # Парсинг position events
└── index.ts                    # Экспорты
```

### 2.2 Core Types (types.ts)

```typescript
// ==================== CORE TYPES ====================

export type ExchangeId = 'binance' | 'bybit' | 'okx' | 'bitget' | 'kucoin' | 'gate' | 'hyperliquid';

export type UserDataEventType = 
  | 'order' 
  | 'balance' 
  | 'position' 
  | 'trade'
  | 'margin_call';

export interface UserDataConfig {
  exchange: ExchangeId;
  apiKey: string;
  apiSecret: string;
  passphrase?: string;  // For OKX
  isTestnet?: boolean;
}

export interface UnifiedOrder {
  id: string;
  clientId?: string;
  exchange: ExchangeId;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_LIMIT' | 'STOP_MARKET' | 'TAKE_PROFIT';
  status: 'NEW' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED' | 'REJECTED' | 'EXPIRED';
  price: number;
  avgPrice: number;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  commission: number;
  commissionAsset: string;
  timestamp: number;
  updateTime: number;
  positionSide?: 'LONG' | 'SHORT' | 'BOTH';
  leverage?: number;
  reduceOnly?: boolean;
  stopPrice?: number;
  trailingPercent?: number;
}

export interface UnifiedBalance {
  asset: string;
  total: number;
  available: number;
  locked: number;  // In orders
  unrealizedPnL?: number;
  exchange: ExchangeId;
  timestamp: number;
}

export interface UnifiedPosition {
  id: string;
  exchange: ExchangeId;
  symbol: string;
  side: 'LONG' | 'SHORT';
  size: number;
  entryPrice: number;
  markPrice: number;
  liquidationPrice?: number;
  unrealizedPnL: number;
  realizedPnL: number;
  leverage: number;
  marginType: 'CROSS' | 'ISOLATED';
  margin: number;
  timestamp: number;
}

export interface UserDataEvent {
  type: UserDataEventType;
  exchange: ExchangeId;
  data: UnifiedOrder | UnifiedBalance[] | UnifiedPosition;
  timestamp: number;
}

export type UserDataCallback = (event: UserDataEvent) => void;

// ==================== CONNECTION TYPES ====================

export type ConnectionStatus = 'connecting' | 'connected' | 'authenticated' | 'disconnected' | 'error';

export interface UserDataConnection {
  exchange: ExchangeId;
  status: ConnectionStatus;
  ws: WebSocket | null;
  listenKey?: string;
  keepAliveInterval?: ReturnType<typeof setInterval>;
  reconnectAttempts: number;
  lastPingTime: number;
  lastPongTime: number;
}

// ==================== EXCHANGE CONFIG ====================

export interface ExchangeUserDataConfig {
  name: string;
  wsUrl: string;
  testnetWsUrl: string;
  requiresListenKey: boolean;
  requiresAuth: boolean;
  authMethod: 'listen_key' | 'signature' | 'wallet';
  pingInterval: number;
  pongTimeout: number;
  topics: string[];
}
```

### 2.3 Main Manager (user-data-ws-manager.ts)

```typescript
/**
 * UserDataWebSocketManager
 * 
 * Manages user data streams for multiple exchanges.
 * Provides unified interface for order, balance, and position updates.
 * 
 * Features:
 * - Auto-reconnect with exponential backoff
 * - Listen key management (Binance)
 * - Authentication handling (Bybit, OKX, etc.)
 * - Unified event format
 * - Connection health monitoring
 * 
 * Usage:
 * ```typescript
 * const manager = new UserDataWebSocketManager();
 * 
 * // Connect to Binance
 * await manager.connect({
 *   exchange: 'binance',
 *   apiKey: 'xxx',
 *   apiSecret: 'yyy'
 * });
 * 
 * // Subscribe to events
 * manager.onOrder((order) => console.log('Order:', order));
 * manager.onBalance((balance) => console.log('Balance:', balance));
 * manager.onPosition((position) => console.log('Position:', position));
 * ```
 */
export class UserDataWebSocketManager {
  private connections: Map<ExchangeId, UserDataConnection> = new Map();
  private subscribers: Map<UserDataEventType, Set<UserDataCallback>> = new Map();
  private configs: Map<ExchangeId, UserDataConfig> = new Map();
  
  // ... implementation
}
```

### 2.4 Exchange-Specific Implementations

#### Binance (binance-user-data.ts)

```typescript
/**
 * Binance User Data Stream
 * 
 * Flow:
 * 1. Get Listen Key via REST API
 * 2. Connect to WebSocket with listen key
 * 3. Keep alive listen key every 30 minutes
 * 4. Parse events: ORDER_TRADE_UPDATE, ACCOUNT_UPDATE
 */

export class BinanceUserDataStream {
  private static SPOT_WS_URL = 'wss://stream.binance.com/ws/';
  private static FUTURES_WS_URL = 'wss://fstream.binance.com/ws/';
  private static LISTEN_KEY_URL = '/fapi/v1/listenKey';
  
  async getListenKey(apiKey: string, isFutures: boolean): Promise<string>;
  async keepAliveListenKey(apiKey: string, listenKey: string): Promise<void>;
  parseOrderEvent(data: unknown): UnifiedOrder;
  parseAccountUpdate(data: unknown): UnifiedBalance[];
  parsePositionUpdate(data: unknown): UnifiedPosition[];
}
```

#### Bybit (bybit-user-data.ts)

```typescript
/**
 * Bybit V5 Private Stream
 * 
 * Flow:
 * 1. Connect to WebSocket
 * 2. Send auth message with signature
 * 3. Subscribe to topics: order, position, wallet
 * 4. Parse events
 */

export class BybitUserDataStream {
  private static WS_URL = 'wss://stream.bybit.com/v5/private';
  private static TESTNET_WS_URL = 'wss://stream-testnet.bybit.com/v5/private';
  
  buildAuthMessage(apiKey: string, apiSecret: string): object;
  parseOrderEvent(data: unknown): UnifiedOrder;
  parsePositionEvent(data: unknown): UnifiedPosition;
  parseWalletEvent(data: unknown): UnifiedBalance[];
}
```

---

## ФАЗА 3: API Endpoints (1 день)

### 3.1 REST API

```
POST /api/user-data/connect
  Body: { exchange: string, credentials: {...} }
  Response: { success: boolean, connectionId: string }

POST /api/user-data/disconnect
  Body: { exchange: string }
  Response: { success: boolean }

GET /api/user-data/status
  Response: { exchanges: [{ exchange: string, status: string }] }

GET /api/user-data/orders
  Query: exchange, symbol?
  Response: { orders: UnifiedOrder[] }

GET /api/user-data/balance
  Query: exchange?
  Response: { balances: UnifiedBalance[] }

GET /api/user-data/positions
  Query: exchange?
  Response: { positions: UnifiedPosition[] }
```

### 3.2 WebSocket Events (Socket.io)

```typescript
// Server -> Client
'user_data:order'      // Order update
'user_data:balance'    // Balance update
'user_data:position'   // Position update
'user_data:status'     // Connection status

// Client -> Server
'user_data:subscribe'  // Subscribe to exchange
'user_data:unsubscribe' // Unsubscribe
```

---

## ФАЗА 4: React Integration (1 день)

### 4.1 Hooks

```typescript
// useRealtimeOrders
const { orders, isLoading, error } = useRealtimeOrders({
  exchange: 'binance',
  symbol?: 'BTCUSDT'
});

// useRealtimeBalance
const { balances, isLoading, error } = useRealtimeBalance({
  exchange: 'binance'
});

// useRealtimePositions
const { positions, isLoading, error } = useRealtimePositions({
  exchange: 'binance'
});

// useUserDataStatus
const { status, connect, disconnect } = useUserDataStatus();
```

### 4.2 Context Provider

```typescript
<UserDataProvider>
  <App />
</UserDataProvider>
```

---

## ФАЗА 5: UI Components (1-2 дня)

### 5.1 Order Updates Panel

```typescript
<OrderUpdatesPanel exchange="binance">
  {/* Real-time order updates */}
</OrderUpdatesPanel>
```

### 5.2 Balance Widget

```typescript
<BalanceWidget exchange="binance" />
```

### 5.3 Position Monitor

```typescript
<PositionMonitor exchange="binance" />
```

---

## Временная шкала

| Неделя | Фаза | Задачи | Результат |
|--------|------|--------|-----------|
| **W1 D1-2** | 1 | Исследование | Документация API |
| **W1 D3-5** | 2 | Реализация | WebSocket Manager |
| **W1 D6** | 3 | API | REST endpoints |
| **W2 D1** | 4 | React | Hooks & Provider |
| **W2 D2-3** | 5 | UI | Компоненты |
| **W2 D4-5** | 6 | Тестирование | Production ready |

---

## Обмены - Приоритет реализации

### TIER 1: Основные биржи (обязательно)
1. ✅ **Binance** - самый большой объём
2. ✅ **Bybit** - вторая по популярности
3. ✅ **OKX** - третья по популярности

### TIER 2: Дополнительные биржи
4. **Bitget** - популярна для copy trading
5. **KuCoin** - активное сообщество
6. **Gate.io** - много альткоинов

### TIER 3: При наличии времени
7. **Hyperliquid** - DEX
8. **BingX** - copy trading
9. **BloFin** - новая биржа

---

## Progress Tracking

### Фаза 1: Исследование ✅
- [x] Собрать документацию по Binance User Stream
- [x] Собрать документацию по Bybit Private Stream
- [x] Собрать документацию по OKX Private Stream
- [x] Определить общие паттерны

### Фаза 2: Реализация ✅
- [x] Создать types.ts (520+ lines)
- [x] Реализовать user-data-ws-manager.ts (900+ lines)
- [x] Реализовать auth-utils.ts (400+ lines)
- [x] Реализовать order-parser.ts (350+ lines)
- [x] Реализовать balance-parser.ts (280+ lines)
- [x] Реализовать position-parser.ts (320+ lines)
- [x] Создать index.ts exports

### Фаза 3: API
- [ ] Создать /api/user-data/connect
- [ ] Создать /api/user-data/disconnect
- [ ] Создать /api/user-data/status

### Фаза 4: React ✅
- [x] Создать use-user-data.ts hooks (500+ lines)
- [x] Создать useRealtimeOrders hook
- [x] Создать useRealtimeBalance hook
- [x] Создать useRealtimePositions hook
- [x] Создать useAllUserData hook
- [x] Создать useMultiExchange hook

### Фаза 5: UI
- [ ] Создать OrderUpdatesPanel
- [ ] Создать BalanceWidget
- [ ] Создать PositionMonitor
- [ ] Интегрировать в существующий UI

---

## Записи о выполнении

### [2025-01-20 10:00] Создание плана
- Создан документ native_websocket_update_plan.md
- Определена архитектура решения
- Собрана документация по API бирж (Binance, Bybit, OKX)
- Определена структура файлов
- Определены типы данных

### [2025-01-20 10:30] Реализация ядра
- Создан `src/lib/exchange/user-data/types.ts` (520+ lines)
- Создан `src/lib/exchange/user-data/user-data-ws-manager.ts` (900+ lines)
- Создан `src/lib/exchange/user-data/auth/auth-utils.ts` (400+ lines)
- Создан `src/lib/exchange/user-data/parsers/order-parser.ts` (350+ lines)
- Создан `src/lib/exchange/user-data/parsers/balance-parser.ts` (280+ lines)
- Создан `src/lib/exchange/user-data/parsers/position-parser.ts` (320+ lines)
- Создан `src/lib/exchange/user-data/index.ts` (exports)

### [2025-01-20 11:00] React Hooks
- Создан `src/hooks/use-user-data.ts` (500+ lines)
- Реализованы hooks: useUserData, useRealtimeOrders, useRealtimeBalance, useRealtimePositions, useAllUserData, useMultiExchange

**Следующий шаг**: Создать UI компоненты для отображения live данных

---

*Document by: Senior Developer*
*Date: 2025-01-20*
