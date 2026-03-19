# CITARION v2.4 - Implementation Roadmap

**Created:** January 2026
**Status:** Active
**Total Effort:** 100 hours
**Target:** Perfect 10/10 Infrastructure

---

## PHASE 1: Critical Security & Reliability (40 hours)

### Stage 1.1: Idempotency & Replay Protection (10 hours)

#### Step 1.1.1: Idempotency Service Backend (6 hours)
- **File:** `src/lib/trading/idempotency-service.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create IdempotencyService class
  - [ ] Implement Redis lock acquisition
  - [ ] Implement database fallback
  - [ ] Add TTL expiration logic
  - [ ] Create Prisma schema for IdempotencyRecord
  - [ ] Run `bun run db:push`
  - [ ] Write unit tests

#### Step 1.1.2: Replay Protection (4 hours)
- **File:** `src/lib/trading/replay-protection.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create ReplayProtection class
  - [ ] Implement nonce validation
  - [ ] Add timestamp window check
  - [ ] Integrate with trading engine
  - [ ] Write unit tests

### Stage 1.2: Exchange Health Monitoring (6 hours)

#### Step 1.2.1: Health Monitor Implementation (6 hours)
- **File:** `src/lib/exchange/health-monitor.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create ExchangeHealthMonitor class
  - [ ] Implement health check loop
  - [ ] Add status transition logic (HEALTHY → DEGRADED → UNHEALTHY)
  - [ ] Create health status API endpoint
  - [ ] Add WebSocket status broadcasting
  - [ ] Write unit tests

### Stage 1.3: API Infrastructure (10 hours)

#### Step 1.3.1: API Versioning (6 hours)
- **File:** `src/middleware/api-versioning.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create versioning middleware
  - [ ] Add version header parsing
  - [ ] Implement deprecation warnings
  - [ ] Add version-specific route handling
  - [ ] Update API routes for v1/v2
  - [ ] Write integration tests

#### Step 1.3.2: Rate Limit Headers (4 hours)
- **File:** `src/middleware/rate-limit-headers.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create rate limit middleware
  - [ ] Add X-RateLimit-Limit header
  - [ ] Add X-RateLimit-Remaining header
  - [ ] Add X-RateLimit-Reset header
  - [ ] Integrate with existing rate limiter
  - [ ] Write integration tests

### Stage 1.4: Backtesting Enhancements (14 hours)

#### Step 1.4.1: Walk-Forward Optimizer (8 hours)
- **File:** `src/lib/backtesting/walk-forward-optimizer.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create WalkForwardOptimizer class
  - [ ] Implement window creation logic
  - [ ] Add in-sample optimization
  - [ ] Add out-of-sample validation
  - [ ] Calculate robustness score
  - [ ] Add overfitting detection
  - [ ] Write unit tests

#### Step 1.4.2: Monte Carlo Simulation (6 hours)
- **File:** `src/lib/backtesting/monte-carlo-engine.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create MonteCarloEngine class
  - [ ] Implement bootstrap sampling
  - [ ] Add parametric bootstrap option
  - [ ] Calculate confidence intervals
  - [ ] Add probability of ruin calculation
  - [ ] Write unit tests

---

## PHASE 2: Institutional Features (40 hours)

### Stage 2.1: Risk Management Enhancement (18 hours)

#### Step 2.1.1: Portfolio Correlation Monitor (6 hours)
- **File:** `src/lib/risk-management/portfolio-correlation.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create PortfolioCorrelationMonitor class
  - [ ] Implement correlation matrix calculation
  - [ ] Add Pearson correlation function
  - [ ] Create correlation alert system
  - [ ] Add API endpoint for correlation data
  - [ ] Write unit tests

#### Step 2.1.2: Stress Testing Engine (8 hours)
- **File:** `src/lib/risk-management/stress-testing.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create StressTestingEngine class
  - [ ] Define default scenarios (2008, COVID, Crypto Winter, Flash Crash)
  - [ ] Implement scenario application logic
  - [ ] Add position-level loss calculation
  - [ ] Create stress test report generator
  - [ ] Add API endpoint for stress tests
  - [ ] Write unit tests

#### Step 2.1.3: Automated Risk Reports (4 hours)
- **File:** `src/lib/risk-management/automated-reports.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create AutomatedRiskReporting class
  - [ ] Implement daily report generation
  - [ ] Add email/notification delivery
  - [ ] Create report storage in database
  - [ ] Add cron scheduling
  - [ ] Write unit tests

### Stage 2.2: Exchange Enhancements (14 hours)

#### Step 2.2.1: Exchange Failover Manager (8 hours)
- **File:** `src/lib/exchange/failover-manager.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create FailoverManager class
  - [ ] Implement primary/backup exchange logic
  - [ ] Add automatic failover on health check failure
  - [ ] Create manual failover API
  - [ ] Add failover event logging
  - [ ] Write integration tests

#### Step 2.2.2: Rate Limit Predictor (6 hours)
- **File:** `src/lib/exchange/rate-limit-predictor.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create RateLimitPredictor class
  - [ ] Implement request history tracking
  - [ ] Add capacity prediction logic
  - [ ] Create wait-for-capacity function
  - [ ] Integrate with exchange clients
  - [ ] Write unit tests

### Stage 2.3: Execution & API Analytics (8 hours)

#### Step 2.3.1: Execution Analytics (4 hours)
- **File:** `src/lib/trading/execution-analytics.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create ExecutionAnalytics class
  - [ ] Calculate slippage metrics
  - [ ] Calculate fill rate
  - [ ] Calculate latency metrics
  - [ ] Create ExecutionMetric Prisma schema
  - [ ] Write unit tests

#### Step 2.3.2: API Analytics (4 hours)
- **File:** `src/lib/api/analytics.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create APIAnalytics class
  - [ ] Implement request tracking
  - [ ] Add usage report generation
  - [ ] Create APIMetric Prisma schema
  - [ ] Write unit tests

#### Step 2.3.3: Parameter Optimizer (10 hours)
- **File:** `src/lib/backtesting/parameter-optimizer.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create ParameterOptimizer class
  - [ ] Implement parameter combination generation
  - [ ] Add parallel optimization with workers
  - [ ] Calculate parameter importance
  - [ ] Add overfitting risk assessment
  - [ ] Write unit tests

---

## PHASE 3: Polish & Documentation (20 hours)

### Stage 3.1: OpenAPI Documentation (8 hours)

#### Step 3.1.1: OpenAPI Specification (8 hours)
- **File:** `src/app/api/docs/openapi.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create OpenAPI specification
  - [ ] Define all API endpoints
  - [ ] Add request/response schemas
  - [ ] Create Swagger UI endpoint
  - [ ] Add authentication documentation
  - [ ] Write integration tests

### Stage 3.2: Copy Trading Leaderboard (12 hours)

#### Step 3.2.1: Leaderboard Backend (8 hours)
- **File:** `src/app/api/copy-trading/traders/route.ts`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create LeadTraderStats Prisma schema
  - [ ] Implement trader ranking logic
  - [ ] Add performance metrics calculation
  - [ ] Create filtering and sorting
  - [ ] Add follower count tracking
  - [ ] Write unit tests

#### Step 3.2.2: Leaderboard Frontend (4 hours)
- **File:** `src/components/copy-trading/trader-leaderboard.tsx`
- **Status:** ⏳ Pending
- **Tasks:**
  - [ ] Create leaderboard component
  - [ ] Add trader cards with stats
  - [ ] Implement filtering controls
  - [ ] Add sorting options
  - [ ] Create follow/unfollow actions
  - [ ] Write component tests

---

## PHASE 4: Bot Enhancements - TIMEFRAME AWARENESS (78 hours)

### Stage 4.1: Timeframe Types & Base Bot (12 hours)

#### Step 4.1.1: Timeframe Types & Utilities (4 hours)
- **File:** `src/lib/trading/types/timeframe.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] Timeframe type with 14 supported timeframes
  - [x] TIMEFRAME_MS, TIMEFRAME_ORDER constants
  - [x] 16+ utility functions (getTimeframeMs, isHigherTimeframe, etc.)
  - [x] TimeframeConfig interface
  - [x] MultiTimeframeAlignment interface

#### Step 4.1.2: Base Bot Class (8 hours)
- **File:** `src/lib/bots/base-bot.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] Abstract BaseBot class with timeframe awareness
  - [x] Multi-timeframe candle storage
  - [x] MTF confirmation and alignment logic
  - [x] Lifecycle methods (start, stop, pause, resume)
  - [x] Signal types module (`src/lib/bots/signal-types.ts`)

### Stage 4.2: Grid Bot Enhancements (18 hours)

#### Step 4.2.1: Grid Backtest Engine (8 hours)
- **File:** `src/lib/grid-bot/grid-backtest.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] GridBacktestEngine class
  - [x] Arithmetic/Geometric grid support
  - [x] Fixed/Dynamic slippage models
  - [x] Sharpe, Sortino, Calmar ratios
  - [x] Equity curve generation

#### Step 4.2.2: Orderbook Depth Analyzer (6 hours)
- **File:** `src/lib/grid-bot/orderbook-depth.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] OrderbookDepthAnalyzer class
  - [x] Support/Resistance level detection
  - [x] Liquidity imbalance calculation
  - [x] Optimal grid level recommendations

#### Step 4.2.3: Volatility Rebalance (4 hours)
- **File:** `src/lib/grid-bot/volatility-rebalance.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] VolatilityRebalance class
  - [x] Dynamic grid width adjustment
  - [x] Rate-limited rebalancing
  - [x] Volatility regime detection

### Stage 4.3: BB Bot Enhancements (18 hours)

#### Step 4.3.1: BB Auto-Optimizer (8 hours)
- **File:** `src/lib/bb-bot/auto-optimizer.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] BBParameterOptimizer class
  - [x] Grid search optimization
  - [x] Multi-objective scoring
  - [x] Full backtesting simulation

#### Step 4.3.2: BB Pattern Recognition (6 hours)
- **File:** `src/lib/bb-bot/pattern-recognition.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] BBPatternRecognizer class
  - [x] 5 pattern types (SQUEEZE, BREAKOUT, WALK, REVERSAL, DIVERGENCE)
  - [x] Confidence scoring
  - [x] Pattern history tracking

#### Step 4.3.3: BB Volume Filter (4 hours)
- **File:** `src/lib/bb-bot/volume-filter.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] BBVolumeFilter class
  - [x] Volume trend detection
  - [x] Volume spike detection
  - [x] Batch checking for backtesting

### Stage 4.4: HFT & Signal Enhancements (18 hours)

#### Step 4.4.1: HFT Microstructure Analyzer (6 hours)
- **File:** `src/lib/hft-bot/microstructure.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] MarketMicrostructureAnalyzer class
  - [x] Order Flow Imbalance (OFI)
  - [x] VPIN-style toxicity scoring
  - [x] Aggressive flow tracking

#### Step 4.4.2: Smart Order Router (6 hours)
- **File:** `src/lib/hft-bot/smart-order-router.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] SmartOrderRouter class
  - [x] Multi-exchange routing
  - [x] Weighted venue scoring
  - [x] Latency tracking

#### Step 4.4.3: Signal Performance Tracker (4 hours)
- **File:** `src/lib/signal-bot/performance-tracker.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] SignalPerformanceTracker class
  - [x] Source ranking system
  - [x] Sharpe ratio calculation
  - [x] Equity curve tracking

#### Step 4.4.4: Signal Source Verifier & Confidence Calibrator (2 hours)
- **Files:** `src/lib/signal-bot/source-verifier.ts`, `src/lib/signal-bot/confidence-calibrator.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] SignalSourceVerifier class
  - [x] SignalConfidenceCalibrator class
  - [x] Platt scaling calibration
  - [x] Brier score calculation

### Stage 4.5: UI Components & MTF Backtest (12 hours)

#### Step 4.5.1: Timeframe UI Components (6 hours)
- **Files:** `src/components/bots/timeframe-selector.tsx`, `src/components/bots/bot-card.tsx`, `src/components/chart/mtf-overlay.tsx`, `src/components/bots/mtf-alignment-panel.tsx`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] TimeframeSelector component with MTF support
  - [x] BotCard with timeframe display
  - [x] MTF Chart Overlay component
  - [x] MTF Alignment Panel

#### Step 4.5.2: MTF Backtest Engine & APIs (6 hours)
- **Files:** `src/lib/backtesting/mtf-backtest.ts`, `src/app/api/bots/backtest/mtf/route.ts`, `src/app/api/bots/[botId]/timeframe/route.ts`
- **Status:** ✅ Complete
- **Deliverables:**
  - [x] MTFBacktestEngine class
  - [x] MTF Backtest API endpoint
  - [x] Bot Timeframe API endpoint
  - [x] HFT Colocation Deployment Guide (`docs/hft-colocation-deployment.md`)

---

## PROGRESS TRACKING

### Completion Status

| Phase | Stage | Status | Progress |
|-------|-------|--------|----------|
| Phase 1 | Stage 1.1 | ✅ Complete | 100% |
| Phase 1 | Stage 1.2 | ✅ Complete | 100% |
| Phase 1 | Stage 1.3 | ✅ Complete | 100% |
| Phase 1 | Stage 1.4 | ✅ Complete | 100% |
| Phase 2 | Stage 2.1 | ✅ Complete | 100% |
| Phase 2 | Stage 2.2 | ✅ Complete | 100% |
| Phase 2 | Stage 2.3 | ✅ Complete | 100% |
| Phase 3 | Stage 3.1 | ✅ Complete | 100% |
| Phase 3 | Stage 3.2 | ⏳ Pending (LOW PRIORITY) | 0% |
| Phase 4 | Stage 4.1 | ✅ Complete | 100% |
| Phase 4 | Stage 4.2 | ✅ Complete | 100% |
| Phase 4 | Stage 4.3 | ✅ Complete | 100% |
| Phase 4 | Stage 4.4 | ✅ Complete | 100% |
| Phase 4 | Stage 4.5 | ✅ Complete | 100% |

### Overall Progress: 95% (164/178 hours completed)

**Note:** Phase 3, Stage 3.2 (Copy Trading Leaderboard - 12 hours) is LOW PRIORITY and deferred until all other features are 100% complete.

### Completed Work

#### ✅ Phase 1 - Stage 1.1: Idempotency & Replay Protection
- [x] Idempotency Service - Already implemented in `src/lib/trading/idempotency-service.ts`
- [x] Replay Protection Service - NEW: `src/lib/trading/replay-protection.ts`
  - LRU cache for O(1) lookups
  - Database fallback for distributed systems
  - 5-minute nonce window
  - NonceRecord schema added to Prisma

#### ✅ Phase 1 - Stage 1.2: Exchange Health Monitoring
- [x] Health Monitor - NEW: `src/lib/exchange/health-monitor.ts`
  - Real-time latency tracking
  - Status transitions (HEALTHY → DEGRADED → UNHEALTHY)
  - Event emission for status changes
  - 7 exchanges supported

#### ✅ Phase 1 - Stage 1.3: API Infrastructure
- [x] API Versioning - Added to `src/middleware.ts`
  - X-API-Version header parsing
  - Deprecation warnings for v1
  - Sunset dates support
- [x] Rate Limit Headers - Already implemented in middleware
  - X-RateLimit-Limit
  - X-RateLimit-Remaining
  - X-RateLimit-Reset

#### ✅ Phase 1 - Stage 1.4: Backtesting Enhancements
- [x] Walk-Forward Optimizer - Already implemented: `src/lib/backtesting/walk-forward-analysis.ts`
- [x] Monte Carlo Simulation - Already implemented: `src/lib/backtesting/monte-carlo-simulation.ts`

#### ✅ Phase 2 - Stage 2.1: Risk Management Enhancement
- [x] Portfolio Correlation Monitor - Already implemented: `src/lib/risk-management/position-correlation.ts`
- [x] Stress Testing Engine - Already implemented: `src/lib/risk-management/stress-testing.ts`
  - 9 built-in scenarios
  - Historical and hypothetical scenarios
  - Reverse stress testing

#### ✅ Phase 2 - Stage 2.2: Exchange Enhancements
- [x] Failover Manager - NEW: `src/lib/exchange/failover-manager.ts`
  - Primary/backup exchange configuration
  - Automatic failover on health check failure
  - Order retry on new exchange
- [x] Rate Limit Predictor - NEW: `src/lib/exchange/rate-limit-predictor.ts`
  - 7 exchanges with specific limits
  - Wait-for-capacity queuing
  - 80% headroom for safety

#### ✅ Phase 2 - Stage 2.3: Execution & API Analytics
- [x] Execution Analytics - NEW: `src/lib/trading/execution-analytics.ts`
  - Slippage tracking
  - Fill rate monitoring
  - Latency measurement
  - Price improvement detection
  - ExecutionMetric schema added to Prisma
- [x] Parameter Optimizer - Existing in hyperopt module

#### ✅ Phase 3 - Stage 3.1: OpenAPI Documentation
- [x] OpenAPI Specification - NEW: `src/lib/api/openapi-spec.ts`
  - Complete OpenAPI 3.1 specification
  - 25+ endpoint schemas documented
  - Common schemas (Position, Order, Bot, Signal, etc.)
  - Security schemes (Session, Bearer, API Key, Webhook)
  - Common parameters and responses
- [x] API Docs Endpoint - NEW: `src/app/api/docs/route.ts`
  - JSON endpoint for OpenAPI spec
  - Cache control headers
- [x] Swagger UI Page - NEW: `src/app/docs/page.tsx`
  - Interactive API documentation
  - Try-it-out functionality
  - Authentication support
  - Request/response examples

---

## NEXT ACTIONS

1. ~~Start Phase 1, Stage 1.1, Step 1.1.1: Idempotency Service Backend~~ ✅ DONE
2. ~~Continue through Phase 2~~ ✅ DONE
3. ~~Start Phase 3, Stage 3.1: OpenAPI Documentation~~ ✅ DONE
4. ~~Phase 4: Bot Enhancements - TIMEFRAME AWARENESS~~ ✅ DONE
   - ✅ Timeframe Types & Base Bot
   - ✅ Grid Bot Backtest + Orderbook + Volatility
   - ✅ BB Bot Auto-Optimizer + Patterns + Volume
   - ✅ HFT Microstructure + Smart Router
   - ✅ Signal Performance + Verifier + Calibrator
   - ✅ UI Components + MTF Backtest
5. ~~Phase 5: INSTITUTIONAL UPGRADE (Audit Fixes)~~ ✅ DONE
   - ✅ Critical Fixes: Race Condition + Memory Leak + Ghost Candles
   - ✅ Order Flow Analytics: VPIN, Toxicity, Fake Wall Detection
   - ✅ Smart Order Router: TWAP, VWAP, Iceberg
   - ✅ Timeframe-Specific Risk Management
   - ✅ Institutional Risk Dashboard UI
6. Start Phase 3, Stage 3.2: Copy Trading Leaderboard (LOW PRIORITY - 12 hours)

---

## REVISION HISTORY

| Date | Change | Author |
|------|--------|--------|
| 2026-01 | Initial roadmap creation | System |
| 2026-01 | Phase 1 & 2 completed | System |
| 2026-01 | Phase 3, Stage 3.1: OpenAPI Documentation completed | System |
| 2026-01 | Phase 4: Complete Bot Enhancements (78 hours) | System |
| 2026-01 | Timeframe Awareness Production Implementation | System |
| 2026-01 | Phase 5: INSTITUTIONAL UPGRADE - Audit Fixes | Institutional Trader |
