# CITARION Trading Platform - Comprehensive Development Plan

> **Created**: 2026-03-18
> **Status**: ACTIVE DEVELOPMENT
> **Focus**: Cornix-compatible Auto-Trading + TradingView Analog + PineScript Converter

---

## Executive Summary

CITARION aims to be a comprehensive self-hosted trading platform combining:
1. **Cornix-compatible Auto-Trading** - Full implementation of Cornix features
2. **TradingView Analog** - Complete charting solution with PineScript support
3. **Own Signals System** - Personal signals via Telegram/Chat (no third-party signal feeds)
4. **Trading Journal** - Complete trade logging and analysis
5. **Unified Trading Engine** - Backend suitable for all trading operations

---

## Current Implementation Status

### ✅ Already Implemented (Cornix-compatible)

| Component | File | Status |
|-----------|------|--------|
| First Entry as Market | `src/lib/auto-trading/first-entry-market.ts` | ✅ Complete |
| TP Grace | `src/lib/auto-trading/tp-grace.ts` | ✅ Complete |
| Trailing Stop | `src/lib/auto-trading/trailing-stop.ts` | ✅ Complete |
| Trailing Entry | `src/lib/auto-trading/trailing-entry.ts` | ✅ Complete |
| Trailing TP | `src/lib/auto-trading/trailing-tp.ts` | ✅ Complete |
| Moving TP | `src/lib/auto-trading/moving-tp.ts` | ✅ Complete |
| Entry Strategy | `src/lib/auto-trading/entry-strategy.ts` | ✅ Complete |
| TP Strategy | `src/lib/auto-trading/tp-strategy.ts` | ✅ Complete |
| Signal Filter | `src/lib/auto-trading/signal-filter.ts` | ✅ Complete |
| Position Monitor | `src/lib/auto-trading/position-monitor.ts` | ✅ Complete |
| Order Fill Tracker | `src/lib/auto-trading/order-fill-tracker.ts` | ✅ Complete |
| Exchange Order | `src/lib/auto-trading/exchange-order.ts` | ✅ Complete |

### ✅ Market Making (OctoBot-inspired)

| Component | File | Status |
|-----------|------|--------|
| Order Book Distribution | `src/lib/trading/market-making/order-book-distribution.ts` | ✅ Complete |
| Reference Price Manager | `src/lib/trading/market-making/reference-price-manager.ts` | ✅ Complete |
| Orders Update Plan | `src/lib/trading/market-making/orders-update-plan.ts` | ✅ Complete |
| Market Making Engine | `src/lib/trading/market-making/market-making-engine.ts` | ✅ Complete |

### ✅ Unified Trading Engine

| Component | File | Status |
|-----------|------|--------|
| Order State Machine | `src/lib/trading/order-state-machine.ts` | ✅ Complete |
| Portfolio Manager | `src/lib/trading/portfolio-manager.ts` | ✅ Complete |
| Position Calculator | `src/lib/trading/position-calculator.ts` | ✅ Complete |
| WebSocket Manager | `src/lib/exchange/websocket-manager.ts` | ✅ Complete |
| Exchange Adapters | `src/lib/exchange/adapters/*.ts` | ✅ Complete |

### ⚠️ Partially Implemented

| Component | Status | Notes |
|-----------|--------|-------|
| Journal | ⚠️ Partial | Basic UI exists, needs enhancement |
| PineScript Parser | ⚠️ Partial | `src/lib/tradingview-parser.ts` exists |
| Chart Components | ⚠️ Partial | Basic charts exist |
| Telegram Bot | ⚠️ Partial | `src/lib/telegram-bot.ts` exists |

### ❌ Not Implemented

| Component | Priority | Notes |
|-----------|----------|-------|
| PineScript v5/v6 Converter | HIGH | Core feature for TradingView compatibility |
| Advanced Charting Library | HIGH | TradingView-like charting |
| Own Signal System | MEDIUM | Send signals to self via Telegram |
| Complete Journal System | MEDIUM | Trade logging and analysis |
| Advanced Risk Management UI | MEDIUM | Visual configuration |
| Backtesting Engine Integration | MEDIUM | Strategy testing |

---

## Phase 12: TradingView Analog with PineScript Converter

### 12.1 PineScript v5/v6 Converter

**Objective**: Convert PineScript indicators and strategies to CITARION-compatible JavaScript/TypeScript

**Key Features**:
- Parse PineScript v5 and v6 syntax
- Convert to equivalent TypeScript functions
- Support for:
  - Technical analysis functions (`ta.*` namespace)
  - Math functions (`math.*` namespace)
  - String functions (`str.*` namespace)
  - Drawing functions (`plot()`, `hline()`, etc.)
  - Strategy functions (`strategy.*`)
  - Alert functions
  - Multi-timeframe support

**Files to Create**:
```
src/lib/pinescript/
├── index.ts                    # Main exports
├── lexer.ts                    # Tokenizer
├── parser.ts                   # AST Parser
├── converter.ts                # PineScript → TypeScript converter
├── runtime.ts                  # Runtime execution engine
├── builtins/
│   ├── ta.ts                   # Technical analysis functions
│   ├── math.ts                 # Math functions
│   ├── str.ts                  # String functions
│   ├── strategy.ts             # Strategy functions
│   └── drawing.ts              # Drawing functions
├── types.ts                    # TypeScript types
└── utils.ts                    # Utility functions
```

### 12.2 Advanced Charting

**Objective**: Create TradingView-like charting experience

**Components**:
- Candlestick/Bar/Line charts
- Multiple timeframes (1m to 1M)
- Drawing tools (lines, channels, fibs)
- Indicators overlay
- Multi-chart layouts
- Real-time data streaming

**Files to Enhance**:
```
src/components/chart/
├── price-chart.tsx             # Main chart component
├── chart-toolbar.tsx           # Chart controls
├── drawing-tools.tsx           # Drawing tools panel
├── indicator-list.tsx          # Applied indicators
├── timeframe-selector.tsx      # TF selection
├── multi-chart-panel.tsx       # Multi-chart layout
└── chart-settings.tsx          # Chart configuration
```

---

## Phase 13: Own Signal System

### 13.1 Signal Sender

**Objective**: Send trading signals to yourself via Telegram or Chat

**Features**:
- Manual signal creation UI
- Signal templates
- Telegram bot integration
- Chat bot integration
- Signal validation
- Signal history

**Files to Create**:
```
src/lib/signals/
├── index.ts                    # Exports
├── signal-creator.ts           # Signal creation logic
├── signal-validator.ts         # Signal validation
├── signal-sender.ts            # Send signals
├── telegram-sender.ts          # Telegram integration
├── types.ts                    # Types

src/components/signals/
├── signal-creator-panel.tsx    # UI for creating signals
├── signal-templates.tsx        # Template management
├── signal-history.tsx          # Signal history
└── signal-preview.tsx          # Preview before sending
```

---

## Phase 14: Enhanced Journal System

### 14.1 Trading Journal

**Objective**: Complete trade logging and analysis system

**Features**:
- Automatic trade logging
- Manual trade entry
- Trade notes and tags
- Performance analytics
- Export to CSV/PDF
- Trade screenshots

**Files to Enhance**:
```
src/lib/journal/
├── index.ts                    # Exports
├── journal-service.ts          # Journal service
├── trade-logger.ts             # Automatic logging
├── analytics.ts                # Performance analytics
├── exporter.ts                 # Export functionality
└── types.ts                    # Types

src/components/journal/
├── journal-panel.tsx           # Main journal UI
├── trade-entry-form.tsx        # Manual entry
├── trade-detail.tsx            # Trade details
├── analytics-dashboard.tsx     # Analytics view
└── export-dialog.tsx           # Export dialog
```

---

## Phase 15: Backend Architecture Decision

### Go Backend Considerations

**Pros**:
- Better performance for high-frequency operations
- Strong concurrency support
- Lower memory footprint
- Better for microservices

**Cons**:
- Need to rewrite existing TypeScript code
- Additional complexity
- Learning curve for team

### Recommended Approach

**Hybrid Architecture**:
1. **Keep Next.js for**: UI, API routes, WebSocket handling
2. **Add Go microservices for**: 
   - High-frequency trading execution
   - Real-time data processing
   - Order book management
   - Risk calculations

```
Architecture:
┌─────────────────────────────────────────────────────────┐
│                    Next.js Frontend                      │
│  (React Components, UI, User Interactions)              │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    Next.js API Routes                    │
│  (REST API, WebSocket, Session Management)              │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    Go Microservices                      │
│  (HFT Engine, Order Book, Risk Calculator)              │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    Exchange APIs                         │
│  (Binance, Bybit, OKX, etc.)                            │
└─────────────────────────────────────────────────────────┘
```

---

## Phase 16: UI Consolidation

### Auto-Trading Settings Panel

Create unified UI for all Cornix-compatible settings:

```
src/components/auto-trading/
├── auto-trading-panel.tsx      # Main panel
├── sections/
│   ├── entries-section.tsx     # Entry configuration
│   ├── take-profits-section.tsx # TP configuration
│   ├── stop-loss-section.tsx   # SL configuration
│   ├── trailing-section.tsx    # Trailing settings
│   ├── advanced-section.tsx    # Advanced settings
│   └── risk-section.tsx        # Risk management
├── bot-config/
│   ├── bot-list.tsx            # List of bots
│   ├── bot-editor.tsx          # Edit bot settings
│   └── bot-preview.tsx         # Preview bot config
└── shared/
    ├── toggle-field.tsx        # Toggle with Channel/Personal
    ├── percent-input.tsx       # Percentage input
    └── target-list.tsx         # Entry/TP target list
```

---

## Implementation Priority

| Phase | Feature | Priority | Estimated Time |
|-------|---------|----------|----------------|
| 12 | PineScript Converter | HIGH | 2-3 weeks |
| 12 | Advanced Charting | HIGH | 1-2 weeks |
| 13 | Own Signal System | MEDIUM | 1 week |
| 14 | Enhanced Journal | MEDIUM | 1 week |
| 15 | Go Backend (optional) | LOW | 2-3 weeks |
| 16 | UI Consolidation | HIGH | 1 week |

---

## Next Steps

1. **Start with PineScript Converter** - Most impactful feature
2. **Enhance Chart Components** - TradingView-like experience
3. **Create Auto-Trading Settings UI** - Cornix-compatible interface
4. **Implement Own Signal System** - Self-signaling capability
5. **Complete Journal System** - Trade analysis

---

## Technical Notes

### PineScript Conversion Example

```typescript
// PineScript v5
//@version=5
indicator("My RSI", overlay=false)
rsiValue = ta.rsi(close, 14)
plot(rsiValue, color=color.blue)

// Converted to TypeScript
import { rsi } from '@/lib/indicators';
import { plot } from '@/lib/chart';

export function myRSI(candles: Candle[]) {
  const closePrices = candles.map(c => c.close);
  const rsiValue = rsi(closePrices, 14);
  plot(rsiValue, { color: 'blue' });
}
```

### Signal Format

```typescript
interface Signal {
  symbol: string;           // BTC/USDT
  direction: 'LONG' | 'SHORT';
  type: 'REGULAR' | 'DCA' | 'GRID';
  entries: Target[];
  takeProfits: Target[];
  stopLoss?: Target;
  leverage?: number;
  trailingStop?: TrailingConfig;
  trailingEntry?: TrailingConfig;
  notes?: string;
  createdAt: Date;
}
```

---

## Conclusion

CITARION already has a strong foundation with:
- ✅ Complete auto-trading logic (Cornix-compatible)
- ✅ Market making engine (OctoBot-inspired)
- ✅ Unified trading engine
- ✅ Exchange integrations

The next development phases focus on:
1. PineScript v5/v6 converter for TradingView compatibility
2. Advanced charting with drawing tools
3. Own signal system (Telegram/Chat)
4. Enhanced trading journal
5. Unified UI for all settings
