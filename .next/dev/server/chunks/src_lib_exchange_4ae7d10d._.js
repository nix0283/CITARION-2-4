module.exports = [
"[project]/src/lib/exchange/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Exchange Client Types
 * 
 * Common types for all exchange implementations
 * Updated with 2026 testnet/demo configurations for all exchanges
 * 
 * ACTIVE EXCHANGES: Binance, Bybit, OKX, Bitget, BingX
 * DISABLED (commented): KuCoin, Coinbase, Huobi, HyperLiquid, BitMEX, BloFin, Aster, Gate.io
 */ // ==================== COMMON TYPES ====================
/**
 * Active exchange IDs - only these are shown in UI
 */ __turbopack_context__.s([
    "CURRENT_API_VERSIONS",
    ()=>CURRENT_API_VERSIONS,
    "EXCHANGE_CONFIGS",
    ()=>EXCHANGE_CONFIGS,
    "EXCHANGE_ERROR_CODES",
    ()=>EXCHANGE_ERROR_CODES,
    "EXCHANGE_RATE_LIMITS",
    ()=>EXCHANGE_RATE_LIMITS,
    "fromDemoSymbol",
    ()=>fromDemoSymbol,
    "getActiveExchangeIds",
    ()=>getActiveExchangeIds,
    "getDemoCurrency",
    ()=>getDemoCurrency,
    "getTestnetUrl",
    ()=>getTestnetUrl,
    "hasDemoMode",
    ()=>hasDemoMode,
    "hasTestnetSupport",
    ()=>hasTestnetSupport,
    "isDemoSymbol",
    ()=>isDemoSymbol,
    "toDemoSymbol",
    ()=>toDemoSymbol
]);
const EXCHANGE_RATE_LIMITS = {
    // === ACTIVE EXCHANGES ===
    binance: {
        // Testnet has stricter limits - check X-MBX-USED-WEIGHT-1M header
        general: {
            maxRequests: 1200,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 50,
            windowMs: 10000,
            cost: 1
        },
        ordersWeight: 1,
        defaultWeight: 1
    },
    bybit: {
        general: {
            maxRequests: 120,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 100,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    okx: {
        general: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        orders: {
            maxRequests: 60,
            windowMs: 2000,
            cost: 1
        },
        defaultWeight: 1
    },
    bitget: {
        general: {
            maxRequests: 15,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 30,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    bingx: {
        // 10 requests per second for orders (2026)
        general: {
            maxRequests: 10,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 10,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    // === DISABLED EXCHANGES (kept for future use) ===
    // KuCoin - Sandbox often has stricter limits
    kucoin: {
        general: {
            maxRequests: 2000,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 180,
            windowMs: 3000,
            cost: 1
        },
        defaultWeight: 1
    },
    // Coinbase - Sandbox: ~5 requests per second
    coinbase: {
        general: {
            maxRequests: 5,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 5,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    // Huobi - Testnet: 10-50 requests per minute (stricter than main)
    huobi: {
        general: {
            maxRequests: 50,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    // HyperLiquid
    hyperliquid: {
        general: {
            maxRequests: 1200,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    // BitMEX - Uses "points" system, check x-ratelimit-remaining header
    bitmex: {
        general: {
            maxRequests: 120,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 300,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    // BloFin
    blofin: {
        general: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        orders: {
            maxRequests: 60,
            windowMs: 2000,
            cost: 1
        },
        defaultWeight: 1
    },
    // Gate.io V4 API
    gate: {
        general: {
            maxRequests: 1000,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 100,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    // Aster DEX via Orderly Network
    aster: {
        general: {
            maxRequests: 100,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 50,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    }
};
const CURRENT_API_VERSIONS = {
    // Active
    binance: "v3",
    bybit: "v5",
    okx: "v5",
    bitget: "v2",
    bingx: "v2",
    // Disabled
    kucoin: "v2",
    coinbase: "v3",
    huobi: "v2",
    hyperliquid: "v1",
    bitmex: "v1",
    blofin: "v1",
    aster: "v1",
    gate: "v4"
};
const EXCHANGE_CONFIGS = {
    // ============================================================
    // ACTIVE EXCHANGES (Binance, Bybit, OKX, Bitget, BingX)
    // ============================================================
    binance: {
        id: "binance",
        name: "Binance",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v3",
        spotUrl: "https://api.binance.com",
        futuresUrl: "https://fapi.binance.com",
        inverseUrl: "https://dapi.binance.com",
        spotTestnetUrl: "https://testnet.binance.vision",
        futuresTestnetUrl: "https://testnet.binancefuture.com",
        wsUrl: "wss://stream.binance.com",
        wsTestnetUrl: "wss://stream.binancefuture.com",
        testnetConfig: {
            supported: true,
            separateRegistration: true,
            registrationUrl: "https://testnet.binancefuture.com",
            initialBalance: 15000,
            balanceCurrency: "USDT",
            hasFaucet: true
        },
        docsUrl: "https://binance-docs.github.io/apidocs/",
        rateLimits: EXCHANGE_RATE_LIMITS.binance
    },
    bybit: {
        id: "bybit",
        name: "Bybit",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v5",
        spotUrl: "https://api.bybit.com",
        futuresUrl: "https://api.bybit.com",
        inverseUrl: "https://api.bybit.com",
        spotTestnetUrl: "https://api-testnet.bybit.com",
        futuresTestnetUrl: "https://api-testnet.bybit.com",
        wsUrl: "wss://stream.bybit.com",
        wsTestnetUrl: "wss://stream-testnet.bybit.com",
        testnetConfig: {
            supported: true,
            separateRegistration: true,
            registrationUrl: "https://testnet.bybit.com",
            initialBalance: 50000,
            balanceCurrency: "USDT",
            hasFaucet: true
        },
        docsUrl: "https://bybit-exchange.github.io/docs/",
        rateLimits: EXCHANGE_RATE_LIMITS.bybit
    },
    okx: {
        id: "okx",
        name: "OKX",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v5",
        spotUrl: "https://www.okx.com",
        futuresUrl: "https://www.okx.com",
        inverseUrl: "https://www.okx.com",
        wsUrl: "wss://wspap.okx.com",
        demoConfig: {
            supported: true,
            type: "simulation",
            demoCurrency: "USDT",
            initialBalance: 10000,
            specialHeader: {
                name: "x-simulated-trading",
                value: "1"
            },
            demoApiKeyRequired: true
        },
        docsUrl: "https://www.okx.com/docs-v5/",
        rateLimits: EXCHANGE_RATE_LIMITS.okx
    },
    bitget: {
        id: "bitget",
        name: "Bitget",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v2",
        spotUrl: "https://api.bitget.com",
        futuresUrl: "https://api.bitget.com",
        inverseUrl: "https://api.bitget.com",
        // Bitget Demo: Uses S-prefix symbols (SBTCUSDT, SETHUSDT)
        demoConfig: {
            supported: true,
            type: "simulation",
            symbolPrefix: "S",
            demoCurrency: "SUSDT",
            initialBalance: 50000,
            rechargeCooldownHours: 72
        },
        docsUrl: "https://bitgetlimited.github.io/apidoc/",
        rateLimits: EXCHANGE_RATE_LIMITS.bitget
    },
    bingx: {
        id: "bingx",
        name: "BingX",
        markets: [
            "spot",
            "futures"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: false,
        apiVersion: "v2",
        spotUrl: "https://open-api.bingx.com",
        futuresUrl: "https://open-api.bingx.com",
        // BingX Demo: Uses VST (Virtual Simulation Token)
        demoConfig: {
            supported: true,
            type: "simulation",
            demoCurrency: "VST",
            initialBalance: 100000,
            minBalanceForRecharge: 20000,
            rechargeCooldownHours: 168
        },
        docsUrl: "https://bingx-api.github.io/docs/",
        rateLimits: EXCHANGE_RATE_LIMITS.bingx
    }
};
const EXCHANGE_ERROR_CODES = {
    // Common error codes
    INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE",
    INVALID_SYMBOL: "INVALID_SYMBOL",
    INVALID_QUANTITY: "INVALID_QUANTITY",
    ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
    POSITION_NOT_FOUND: "POSITION_NOT_FOUND",
    RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
    API_KEY_INVALID: "API_KEY_INVALID",
    API_KEY_EXPIRED: "API_KEY_EXPIRED",
    PERMISSION_DENIED: "PERMISSION_DENIED",
    SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
    DEMO_MODE_REQUIRED: "DEMO_MODE_REQUIRED",
    SYMBOL_NOT_IN_DEMO: "SYMBOL_NOT_IN_DEMO",
    TIMESTAMP_EXPIRED: "TIMESTAMP_EXPIRED",
    // Exchange-specific
    BINANCE_NEW_ORDER_REJECTED: "NEW_ORDER_REJECTED",
    BYBIT_REQUEST_EXPIRED: "10002",
    BYBIT_INSUFFICIENT_MARGIN: "110007",
    OKX_ORDER_FAILED: "51000",
    BITGET_ORDER_FAIL: "40001",
    KUCOIN_ORDER_FAILED: "200000",
    BINGX_DEMO_BALANCE_LOW: "100501",
    BITMEX_RATE_LIMIT: "429"
};
function toDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix && !symbol.startsWith(config.demoConfig.symbolPrefix)) {
        return config.demoConfig.symbolPrefix + symbol;
    }
    return symbol;
}
function fromDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix && symbol.startsWith(config.demoConfig.symbolPrefix)) {
        return symbol.slice(config.demoConfig.symbolPrefix.length);
    }
    return symbol;
}
function isDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix) {
        return symbol.startsWith(config.demoConfig.symbolPrefix);
    }
    return false;
}
function getDemoCurrency(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.demoConfig?.demoCurrency;
}
function hasDemoMode(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.hasDemo ?? false;
}
function hasTestnetSupport(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.hasTestnet ?? false;
}
function getTestnetUrl(exchangeId, marketType) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (!config) return undefined;
    switch(marketType){
        case "spot":
            return config.spotTestnetUrl;
        case "futures":
            return config.futuresTestnetUrl;
        case "inverse":
            return config.inverseTestnetUrl;
    }
}
function getActiveExchangeIds() {
    return Object.keys(EXCHANGE_CONFIGS);
}
}),
"[project]/src/lib/exchange/exchange-circuit-breaker.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Exchange Circuit Breaker
 * 
 * Implements the circuit breaker pattern for exchange API calls to prevent
 * flooding a failing exchange with retry attempts.
 * 
 * States:
 * - CLOSED: Normal operation, all requests pass through
 * - OPEN: All requests are blocked, waiting for timeout
 * - HALF_OPEN: Limited requests allowed to test if exchange recovered
 * 
 * Features:
 * - Per-exchange circuit breaker instances
 * - Configurable failure/success thresholds
 * - Half-open state for recovery testing
 * - Automatic state transitions
 */ __turbopack_context__.s([
    "CircuitBreakerOpenError",
    ()=>CircuitBreakerOpenError,
    "ExchangeCircuitBreaker",
    ()=>ExchangeCircuitBreaker,
    "circuitBreakerManager",
    ()=>circuitBreakerManager
]);
/**
 * Default configuration
 */ const DEFAULT_CONFIG = {
    failureThreshold: 5,
    successThreshold: 1,
    openTimeout: 30000,
    halfOpenMaxCalls: 3,
    enableLogging: true
};
class ExchangeCircuitBreaker {
    exchangeId;
    config;
    state;
    constructor(exchangeId, config = {}){
        this.exchangeId = exchangeId;
        this.config = {
            ...DEFAULT_CONFIG,
            ...config
        };
        this.state = {
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0,
            totalFailures: 0,
            totalSuccesses: 0,
            totalCalls: 0
        };
    }
    /**
   * Get current circuit breaker state
   */ getState() {
        this.checkStateTransition();
        return this.state.state;
    }
    /**
   * Check if a request can be executed
   * Returns true if the circuit is CLOSED or HALF_OPEN (with available test calls)
   */ canExecute() {
        this.checkStateTransition();
        this.state.totalCalls++;
        switch(this.state.state){
            case "CLOSED":
                return true;
            case "OPEN":
                return false;
            case "HALF_OPEN":
                // Allow limited test calls in half-open state
                if (this.state.halfOpenCalls < this.config.halfOpenMaxCalls) {
                    this.state.halfOpenCalls++;
                    return true;
                }
                return false;
            default:
                return false;
        }
    }
    /**
   * Record a successful request
   * Transitions HALF_OPEN -> CLOSED after successThreshold successes
   */ recordSuccess() {
        this.state.lastSuccessTime = new Date();
        this.state.totalSuccesses++;
        switch(this.state.state){
            case "CLOSED":
                // Reset failure count on success
                this.state.failureCount = 0;
                break;
            case "HALF_OPEN":
                this.state.successCount++;
                if (this.state.successCount >= this.config.successThreshold) {
                    this.transitionToClosed();
                }
                break;
            case "OPEN":
                // Should not happen, but handle gracefully
                this.log("Unexpected success in OPEN state");
                break;
        }
    }
    /**
   * Record a failed request
   * Transitions CLOSED -> OPEN after failureThreshold failures
   * Transitions HALF_OPEN -> OPEN on any failure
   */ recordFailure() {
        this.state.lastFailureTime = new Date();
        this.state.totalFailures++;
        this.state.failureCount++;
        switch(this.state.state){
            case "CLOSED":
                if (this.state.failureCount >= this.config.failureThreshold) {
                    this.transitionToOpen();
                }
                break;
            case "HALF_OPEN":
                // Any failure in half-open immediately opens the circuit
                this.transitionToOpen();
                break;
            case "OPEN":
                break;
        }
    }
    /**
   * Force the circuit breaker to OPEN state
   * Use for manual intervention or external signals
   */ forceOpen() {
        if (this.state.state !== "OPEN") {
            this.transitionToOpen();
            this.log("Circuit breaker forced OPEN");
        }
    }
    /**
   * Force the circuit breaker to CLOSED state
   * Use for manual reset after fixing issues
   */ forceClose() {
        if (this.state.state !== "CLOSED") {
            this.transitionToClosed();
            this.log("Circuit breaker forced CLOSED");
        }
    }
    /**
   * Get detailed statistics about the circuit breaker
   */ getStats() {
        return {
            exchangeId: this.exchangeId,
            state: this.state.state,
            failureCount: this.state.failureCount,
            successCount: this.state.successCount,
            lastFailureTime: this.state.lastFailureTime,
            lastSuccessTime: this.state.lastSuccessTime,
            openedAt: this.state.openedAt,
            halfOpenCalls: this.state.halfOpenCalls,
            totalFailures: this.state.totalFailures,
            totalSuccesses: this.state.totalSuccesses,
            totalCalls: this.state.totalCalls,
            config: {
                ...this.config
            }
        };
    }
    /**
   * Reset all counters and state
   */ reset() {
        this.state = {
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0,
            totalFailures: 0,
            totalSuccesses: 0,
            totalCalls: 0
        };
        this.log("Circuit breaker reset");
    }
    /**
   * Update configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    // ==================== PRIVATE METHODS ====================
    /**
   * Check if state should transition (OPEN -> HALF_OPEN based on timeout)
   */ checkStateTransition() {
        if (this.state.state === "OPEN" && this.state.openedAt) {
            const elapsed = Date.now() - this.state.openedAt.getTime();
            if (elapsed >= this.config.openTimeout) {
                this.transitionToHalfOpen();
            }
        }
    }
    /**
   * Transition to CLOSED state
   */ transitionToClosed() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> CLOSED`);
    }
    /**
   * Transition to OPEN state
   */ transitionToOpen() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "OPEN",
            openedAt: new Date(),
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> OPEN (failures: ${this.state.failureCount})`);
    }
    /**
   * Transition to HALF_OPEN state
   */ transitionToHalfOpen() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "HALF_OPEN",
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> HALF_OPEN`);
    }
    /**
   * Log message if logging is enabled
   */ log(message) {
        if (this.config.enableLogging) {
            console.log(`[CircuitBreaker:${this.exchangeId}] ${message}`);
        }
    }
}
// ==================== CIRCUIT BREAKER MANAGER ====================
/**
 * Manages circuit breaker instances per exchange
 * Singleton pattern for global access
 */ class CircuitBreakerManager {
    instances = new Map();
    defaultConfig = {};
    /**
   * Get or create circuit breaker for an exchange
   */ get(exchangeId, config) {
        const key = exchangeId;
        if (!this.instances.has(key)) {
            this.instances.set(key, new ExchangeCircuitBreaker(exchangeId, {
                ...this.defaultConfig,
                ...config
            }));
        }
        return this.instances.get(key);
    }
    /**
   * Get all circuit breaker instances
   */ getAll() {
        return new Map(this.instances);
    }
    /**
   * Get statistics for all circuit breakers
   */ getAllStats() {
        return Array.from(this.instances.values()).map((cb)=>cb.getStats());
    }
    /**
   * Set default configuration for new circuit breakers
   */ setDefaultConfig(config) {
        this.defaultConfig = config;
    }
    /**
   * Reset all circuit breakers
   */ resetAll() {
        this.instances.forEach((cb)=>cb.reset());
    }
    /**
   * Remove circuit breaker instance
   */ remove(exchangeId) {
        return this.instances.delete(exchangeId);
    }
    /**
   * Clear all instances
   */ clear() {
        this.instances.clear();
    }
}
const circuitBreakerManager = new CircuitBreakerManager();
class CircuitBreakerOpenError extends Error {
    exchangeId;
    state;
    stats;
    constructor(circuitBreaker){
        const stats = circuitBreaker.getStats();
        super(("TURBOPACK compile-time truthy", 1) ? `Open since: ${stats.openedAt.toISOString()}` : "TURBOPACK unreachable");
        this.name = "CircuitBreakerOpenError";
        this.exchangeId = stats.exchangeId;
        this.state = stats.state;
        this.stats = stats;
    }
}
}),
"[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseExchangeClient",
    ()=>BaseExchangeClient,
    "RateLimiter",
    ()=>RateLimiter
]);
/**
 * Base Exchange Client
 * 
 * Provides common functionality for all exchange implementations:
 * - Rate limiting with request queues
 * - Request signing and authentication
 * - Error handling and retries
 * - Logging of all operations
 * - Support for LIVE, TESTNET, and DEMO trading modes
 * - Circuit breaker pattern to prevent flooding failing exchanges
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/exchange-circuit-breaker.ts [app-route] (ecmascript)");
;
;
;
;
class RateLimiter {
    requests = [];
    config;
    exchangeId;
    constructor(exchangeId){
        this.exchangeId = exchangeId;
        this.config = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EXCHANGE_RATE_LIMITS"][exchangeId];
    }
    /**
   * Check if we can make a request, wait if necessary
   */ async acquire(cost = 1, isOrder = false) {
        const now = Date.now();
        const limit = isOrder && this.config.orders ? this.config.orders : this.config.general;
        // Clean old entries
        this.requests = this.requests.filter((r)=>now - r.timestamp < limit.windowMs);
        // Calculate current usage
        const currentUsage = this.requests.reduce((sum, r)=>sum + r.cost, 0);
        // Check if we need to wait
        if (currentUsage + cost > limit.maxRequests) {
            const oldestRequest = this.requests[0];
            const waitTime = oldestRequest ? oldestRequest.timestamp + limit.windowMs - now : limit.windowMs;
            if (waitTime > 0) {
                console.log(`[RateLimit] ${this.exchangeId} waiting ${waitTime}ms`);
                await this.sleep(waitTime);
            }
        }
        // Record this request
        this.requests.push({
            timestamp: Date.now(),
            cost
        });
    }
    sleep(ms) {
        return new Promise((resolve)=>setTimeout(resolve, ms));
    }
    /**
   * Get current rate limit status
   */ getStatus() {
        const now = Date.now();
        this.requests = this.requests.filter((r)=>now - r.timestamp < this.config.general.windowMs);
        const used = this.requests.reduce((sum, r)=>sum + r.cost, 0);
        const oldestRequest = this.requests[0];
        const resetIn = oldestRequest ? Math.max(0, oldestRequest.timestamp + this.config.general.windowMs - now) : 0;
        return {
            used,
            limit: this.config.general.maxRequests,
            resetIn
        };
    }
}
class BaseExchangeClient {
    exchangeId;
    credentials;
    marketType;
    testnet;
    tradingMode;
    rateLimiter;
    /** Circuit breaker instance for this exchange */ circuitBreaker;
    constructor(exchangeId, credentials, marketType = "futures", testnet = false, tradingMode, circuitBreakerConfig){
        this.exchangeId = exchangeId;
        this.credentials = credentials;
        this.marketType = marketType;
        this.testnet = testnet;
        // Determine trading mode
        if (tradingMode) {
            this.tradingMode = tradingMode;
        } else if (testnet) {
            this.tradingMode = "TESTNET";
        } else {
            this.tradingMode = "LIVE";
        }
        this.rateLimiter = new RateLimiter(exchangeId);
        // Initialize circuit breaker from manager or create new instance
        this.circuitBreaker = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["circuitBreakerManager"].get(exchangeId, circuitBreakerConfig);
        // Validate credentials
        this.validateCredentials();
    }
    // ==================== EARN / SAVINGS METHODS ====================
    /**
   * Check if exchange supports Earn/Savings products
   * Default: false (override in subclass if supported)
   */ supportsEarn() {
        return false;
    }
    /**
   * Get available earn products for subscription
   * Default implementation throws error - override in subclass
   */ async getEarnProducts(asset, type) {
        throw new Error(`Earn products not supported on ${this.exchangeId}`);
    }
    /**
   * Get user's active earn positions
   * Default implementation throws error - override in subclass
   */ async getEarnPositions(asset) {
        throw new Error(`Earn positions not supported on ${this.exchangeId}`);
    }
    /**
   * Subscribe to an earn product
   * Default implementation throws error - override in subclass
   */ async subscribeEarn(params) {
        throw new Error(`Earn subscription not supported on ${this.exchangeId}`);
    }
    /**
   * Redeem from an earn position
   * Default implementation throws error - override in subclass
   */ async redeemEarn(params) {
        throw new Error(`Earn redemption not supported on ${this.exchangeId}`);
    }
    /**
   * Get earn transaction history
   * Default implementation returns empty array
   */ async getEarnHistory(limit) {
        return [];
    }
    // ==================== COPY TRADING METHODS ====================
    /**
   * Get Lead/Master Trader status for the authenticated account
   * Default implementation returns inactive status
   */ async getLeadTraderStatus() {
        return {
            isLeadTrader: false
        };
    }
    /**
   * Get list of top traders for copy trading (public data)
   * Default implementation returns empty array
   */ async getCopyTraderList(limit, sortBy) {
        return [];
    }
    /**
   * Get statistics for a specific trader
   * Default implementation throws error
   */ async getCopyTraderStats(traderId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get current positions of a master trader
   * Default implementation returns empty array
   */ async getCopyTraderPositions(traderId) {
        return [];
    }
    /**
   * Get trade history of a master trader
   * Default implementation returns empty array
   */ async getCopyTraderTradeHistory(traderId, limit, startTime) {
        return [];
    }
    /**
   * Subscribe to copy a trader (as follower)
   * Default implementation throws error
   */ async copyTraderSubscribe(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Unsubscribe from a trader (as follower)
   * Default implementation throws error
   */ async copyTraderUnsubscribe(traderId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get follower's copy trading settings
   * Default implementation returns empty array
   */ async getCopyFollowerSettings(traderId) {
        return [];
    }
    /**
   * Update follower's copy trading settings
   * Default implementation throws error
   */ async updateCopyFollowerSettings(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get list of followers (for master trader)
   * Default implementation returns empty array
   */ async getCopyFollowers(limit) {
        return [];
    }
    /**
   * Remove a follower (as master trader)
   * Default implementation throws error
   */ async removeCopyFollower(followerId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get profit summary for master trader
   * Default implementation returns empty array
   */ async getCopyTraderProfitSummary(startDate, endDate) {
        return [];
    }
    /**
   * Get symbols available for copy trading
   * Default implementation returns empty array
   */ async getCopyTradingSymbols() {
        return [];
    }
    /**
   * Close position (for master trader, broadcasts to followers)
   * Default implementation throws error
   */ async copyClosePosition(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Modify TP/SL for position (for master trader)
   * Default implementation throws error
   */ async copyModifyTpsl(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    // ==================== MASTER TRADER METHODS ====================
    /**
   * Apply to become a Master/Lead Trader
   * Default implementation throws error
   */ async applyAsMasterTrader(application) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get Master Trader settings
   * Default implementation returns null
   */ async getMasterTraderSettings() {
        return null;
    }
    /**
   * Update Master Trader settings
   * Default implementation throws error
   */ async updateMasterTraderSettings(settings) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get list of followers (for Master Trader)
   * Default implementation returns empty array
   */ async getMasterFollowers(limit) {
        return [];
    }
    /**
   * Remove a follower (for Master Trader)
   * Default implementation throws error
   */ async removeMasterFollower(followerId) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get profit summary (for Master Trader)
   * Default implementation returns empty array
   */ async getMasterProfitSummary(startDate, endDate) {
        return [];
    }
    /**
   * Get Master Trader positions with follower info
   * Default implementation returns empty array
   */ async getMasterPositions() {
        return [];
    }
    // ==================== COMMON METHODS ====================
    validateCredentials() {
        if (!this.credentials.apiKey || !this.credentials.apiSecret) {
            throw new Error(`${this.exchangeId}: API Key and Secret are required`);
        }
    }
    /**
   * Get base URL based on market type and trading mode
   * Override in subclass for exchange-specific URLs
   */ getBaseUrl() {
        // Override in subclasses
        return "";
    }
    /**
   * Get additional headers for demo mode
   * Override in subclass for exchange-specific headers
   */ getDemoHeaders() {
        return {};
    }
    /**
   * Get trading mode
   */ getTradingMode() {
        return this.tradingMode;
    }
    /**
   * Set trading mode
   */ setTradingMode(mode) {
        this.tradingMode = mode;
        if (mode === "TESTNET") {
            this.testnet = true;
        }
    }
    async rateLimit(cost = 1, isOrder = false) {
        await this.rateLimiter.acquire(cost, isOrder);
    }
    // ==================== HTTP METHODS ====================
    /**
   * Make an HTTP request to the exchange API
   * 
   * This method implements:
   * 1. Circuit breaker check - blocks requests if exchange is failing
   * 2. Rate limiting - prevents exceeding API rate limits
   * 3. Retry logic - retries retriable errors with exponential backoff
   * 4. Request logging - logs all requests for audit trail
   * 
   * @throws CircuitBreakerOpenError if circuit breaker is open
   */ async request(method, endpoint, params = {}, isSigned = true, isOrder = false) {
        // Check circuit breaker before making request
        if (!this.circuitBreaker.canExecute()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CircuitBreakerOpenError"](this.circuitBreaker);
        }
        const startTime = Date.now();
        let lastError = null;
        const maxRetries = 3;
        for(let attempt = 1; attempt <= maxRetries; attempt++){
            try {
                await this.rateLimit(1, isOrder);
                const url = new URL(endpoint, this.getBaseUrl());
                let body;
                const headers = {
                    "Content-Type": "application/json",
                    ...this.getDemoHeaders()
                };
                if (method === "GET" && Object.keys(params).length > 0) {
                    Object.entries(params).forEach(([key, value])=>{
                        if (value !== undefined && value !== null) {
                            url.searchParams.append(key, String(value));
                        }
                    });
                }
                if (isSigned) {
                    const signedHeaders = this.signRequest(method, url.pathname + url.search, params);
                    Object.assign(headers, signedHeaders);
                }
                if (method !== "GET" && Object.keys(params).length > 0) {
                    body = JSON.stringify(params);
                }
                const response = await fetch(url.toString(), {
                    method,
                    headers,
                    body
                });
                const data = await response.json();
                const duration = Date.now() - startTime;
                // Log the request
                await this.logRequest({
                    operation: isOrder ? "create_order" : "api_call",
                    params: {
                        method,
                        endpoint,
                        ...params
                    },
                    result: response.ok ? "success" : "failure",
                    response: response.ok ? data : undefined,
                    error: response.ok ? undefined : JSON.stringify(data),
                    duration
                });
                if (!response.ok) {
                    const error = this.parseError(data);
                    // Record failure in circuit breaker
                    this.circuitBreaker.recordFailure();
                    throw error;
                }
                // Record success in circuit breaker
                this.circuitBreaker.recordSuccess();
                return {
                    data,
                    headers: response.headers
                };
            } catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));
                // Record failure in circuit breaker for network/connection errors
                if (this.isNetworkError(lastError)) {
                    this.circuitBreaker.recordFailure();
                }
                // Check if error is retriable
                if (this.isRetriable(lastError) && attempt < maxRetries) {
                    const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
                    console.log(`[Exchange] ${this.exchangeId} retry ${attempt}/${maxRetries} after ${delay}ms`);
                    await new Promise((r)=>setTimeout(r, delay));
                    continue;
                }
                throw lastError;
            }
        }
        // All retries failed
        throw lastError;
    }
    /**
   * Check if an error is a network/connection error
   */ isNetworkError(error) {
        const message = error.message.toLowerCase();
        return message.includes("econnrefused") || message.includes("enotfound") || message.includes("etimedout") || message.includes("network") || message.includes("socket hang up") || message.includes("fetch failed");
    }
    // ==================== SIGNING ====================
    signRequest(method, path, params) {
        // Default HMAC-SHA256 signing (used by most exchanges)
        // Override in subclasses for exchange-specific signing
        const timestamp = Date.now();
        const queryString = Object.entries(params).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        const message = method === "GET" ? `${path}?${queryString}` : JSON.stringify(params);
        const signature = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(message).digest("hex");
        return {
            "X-MBX-APIKEY": this.credentials.apiKey,
            "X-MBX-SIGNATURE": signature,
            "X-MBX-TIMESTAMP": String(timestamp)
        };
    }
    // ==================== ERROR HANDLING ====================
    parseError(response) {
        const error = response;
        const code = String(error.code || "UNKNOWN");
        const message = error.msg || error.message || "Unknown error";
        return {
            exchange: this.exchangeId,
            code,
            message,
            timestamp: new Date(),
            retriable: this.isRetriableByCode(code)
        };
    }
    isRetriable(error) {
        const message = error.message.toLowerCase();
        return message.includes("rate limit") || message.includes("timeout") || message.includes("econnrefused") || message.includes("503") || message.includes("502") || message.includes("500");
    }
    isRetriableByCode(code) {
        const retriableCodes = [
            "429",
            "500",
            "502",
            "503",
            "504",
            "ETIMEDOUT",
            "10002"
        ];
        return retriableCodes.includes(code);
    }
    // ==================== LOGGING ====================
    async logRequest(log) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
                data: {
                    level: log.result === "success" ? "INFO" : "WARNING",
                    category: "TRADE",
                    message: `[${this.exchangeId.toUpperCase()}] ${log.operation || "api_call"}: ${log.result}`,
                    details: JSON.stringify({
                        exchange: this.exchangeId,
                        marketType: this.marketType,
                        tradingMode: this.tradingMode,
                        testnet: this.testnet,
                        ...log
                    })
                }
            });
        } catch (error) {
            console.error("Failed to log request:", error);
        }
    }
    // ==================== UTILITY METHODS ====================
    getSymbolFormatted(symbol) {
        // Override in subclasses for exchange-specific formatting
        return symbol.toUpperCase();
    }
    getSideFormatted(side) {
        return side.toUpperCase();
    }
    getRateLimitStatus() {
        return this.rateLimiter.getStatus();
    }
    getExchangeInfo() {
        return {
            id: this.exchangeId,
            marketType: this.marketType,
            testnet: this.testnet,
            tradingMode: this.tradingMode
        };
    }
    /**
   * Check if current mode is demo
   */ isDemo() {
        return this.tradingMode === "DEMO";
    }
    /**
   * Check if current mode is testnet
   */ isTestnet() {
        return this.tradingMode === "TESTNET" || this.testnet;
    }
    // ==================== CIRCUIT BREAKER METHODS ====================
    /**
   * Get circuit breaker state
   */ getCircuitBreakerState() {
        return this.circuitBreaker.getState();
    }
    /**
   * Get circuit breaker statistics
   */ getCircuitBreakerStats() {
        return this.circuitBreaker.getStats();
    }
    /**
   * Force open the circuit breaker (stop all requests)
   */ forceCircuitBreakerOpen() {
        this.circuitBreaker.forceOpen();
    }
    /**
   * Force close the circuit breaker (allow all requests)
   */ forceCircuitBreakerClose() {
        this.circuitBreaker.forceClose();
    }
    /**
   * Reset circuit breaker
   */ resetCircuitBreaker() {
        this.circuitBreaker.reset();
    }
    // ==================== ORPHANED ORDER DETECTION ====================
    /**
   * Detect orphaned orders - orders that exist locally but not on exchange
   * 
   * Orphaned orders can occur when:
   * - Network issues cause local state to be out of sync
   * - Exchange API returns incomplete data
   * - System crashes before state is updated
   * 
   * @param localOrders - Orders from local database/state
   * @param symbols - Symbols to check (optional, checks all if not provided)
   * @returns Orphaned orders that need reconciliation
   */ async detectOrphanedOrders(localOrders, symbols) {
        const result = {
            orphaned: [],
            confirmed: [],
            errors: [],
            timestamp: new Date()
        };
        try {
            // Get all open orders from exchange
            const symbolsToCheck = symbols || [
                ...new Set(localOrders.map((o)=>o.symbol))
            ];
            for (const symbol of symbolsToCheck){
                try {
                    const exchangeOrders = await this.getOpenOrders(symbol);
                    const exchangeOrderIds = new Set(exchangeOrders.map((o)=>o.id));
                    // Find local orders not on exchange
                    for (const localOrder of localOrders.filter((o)=>o.symbol === symbol)){
                        // Only check orders that should be open
                        if (![
                            'open',
                            'pending',
                            'partial'
                        ].includes(localOrder.status.toLowerCase())) {
                            continue;
                        }
                        if (!exchangeOrderIds.has(localOrder.orderId)) {
                            result.orphaned.push({
                                localId: localOrder.id,
                                orderId: localOrder.orderId,
                                symbol: localOrder.symbol,
                                reason: 'NOT_FOUND_ON_EXCHANGE',
                                detectedAt: new Date()
                            });
                        } else {
                            result.confirmed.push({
                                localId: localOrder.id,
                                orderId: localOrder.orderId,
                                symbol: localOrder.symbol
                            });
                        }
                    }
                } catch (error) {
                    result.errors.push({
                        symbol,
                        error: error instanceof Error ? error.message : 'Unknown error'
                    });
                }
            }
            console.log(`[BaseClient] Orphan detection: ${result.orphaned.length} orphaned, ${result.confirmed.length} confirmed, ${result.errors.length} errors`);
        } catch (error) {
            console.error('[BaseClient] Error detecting orphaned orders:', error);
            result.errors.push({
                symbol: 'ALL',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
        return result;
    }
    /**
   * Reconcile orphaned orders with exchange state
   * 
   * @param orphanedOrders - List of orphaned orders to reconcile
   * @param reconciliationStrategy - How to handle orphaned orders
   * @returns Reconciliation result
   */ async reconcileOrphanedOrders(orphanedOrders, reconciliationStrategy = 'CHECK_HISTORY') {
        const result = {
            reconciled: [],
            failed: [],
            strategy: reconciliationStrategy
        };
        for (const orphan of orphanedOrders){
            try {
                let finalStatus = 'CANCELLED'; // Default assumption
                let filledQuantity = 0;
                let avgPrice = 0;
                if (reconciliationStrategy === 'CHECK_HISTORY') {
                    // Try to find order in history to determine actual final state
                    try {
                        const history = await this.getOrderHistory(orphan.symbol, 100);
                        const historicalOrder = history.find((o)=>o.id === orphan.orderId);
                        if (historicalOrder) {
                            finalStatus = historicalOrder.status.toUpperCase();
                            filledQuantity = historicalOrder.filledQuantity;
                            avgPrice = historicalOrder.avgPrice;
                        }
                    } catch (historyError) {
                        console.warn(`[BaseClient] Could not fetch history for ${orphan.orderId}:`, historyError);
                    }
                }
                result.reconciled.push({
                    localId: orphan.localId,
                    orderId: orphan.orderId,
                    symbol: orphan.symbol,
                    finalStatus,
                    filledQuantity,
                    avgPrice,
                    reconciledAt: new Date()
                });
                console.log(`[BaseClient] Reconciled order ${orphan.orderId} as ${finalStatus}`);
            } catch (error) {
                result.failed.push({
                    localId: orphan.localId,
                    orderId: orphan.orderId,
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        }
        return result;
    }
    /**
   * Schedule periodic orphan detection
   * 
   * @param intervalMs - Interval in milliseconds (default: 5 minutes)
   * @param localOrdersProvider - Function to get local orders
   * @param onOrphaned - Callback when orphaned orders are detected
   * @returns Cleanup function to stop periodic checks
   */ scheduleOrphanDetection(intervalMs, localOrdersProvider, onOrphaned) {
        const interval = setInterval(async ()=>{
            try {
                const localOrders = await localOrdersProvider();
                const result = await this.detectOrphanedOrders(localOrders);
                if (result.orphaned.length > 0 && onOrphaned) {
                    await onOrphaned(result);
                }
            } catch (error) {
                console.error('[BaseClient] Periodic orphan detection error:', error);
            }
        }, intervalMs);
        console.log(`[BaseClient] Scheduled orphan detection every ${intervalMs}ms`);
        return ()=>{
            clearInterval(interval);
            console.log('[BaseClient] Stopped periodic orphan detection');
        };
    }
}
;
}),
"[project]/src/lib/exchange/binance-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BinanceClient",
    ()=>BinanceClient
]);
/**
 * Binance Exchange Client
 * 
 * Supports:
 * - Spot Trading (api.binance.com)
 * - USDT-M Futures (fapi.binance.com)
 * - Coin-M Inverse (dapi.binance.com)
 * - Testnet for all markets
 * 
 * Testnet Details:
 * - Futures: testnet.binancefuture.com (15,000 USDT initial balance)
 * - Spot: testnet.binance.vision
 * - Requires separate registration on testnet
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
;
;
class BinanceClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    recvWindow = 5000;
    constructor(credentials, marketType = "futures", testnet = false, tradingMode){
        super("binance", credentials, marketType, testnet, tradingMode);
    }
    // ==================== SIGNING ====================
    async signedRequest(method, endpoint, params = {}, isOrder = false) {
        const timestamp = Date.now();
        const allParams = {
            ...params,
            timestamp,
            recvWindow: this.recvWindow
        };
        const queryString = Object.entries(allParams).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        const signature = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(queryString).digest("hex");
        const signedParams = {
            ...allParams,
            signature
        };
        const url = new URL(endpoint, this.getBaseUrl());
        if (method === "GET") {
            Object.entries(signedParams).forEach(([key, value])=>{
                url.searchParams.append(key, String(value));
            });
        }
        await this.rateLimit(1, isOrder);
        const response = await fetch(url.toString(), {
            method,
            headers: {
                "X-MBX-APIKEY": this.credentials.apiKey,
                "Content-Type": "application/json"
            },
            body: method !== "GET" ? JSON.stringify(signedParams) : undefined
        });
        const data = await response.json();
        // Check for rate limit in headers (important for testnet)
        const usedWeight = response.headers.get("X-MBX-USED-WEIGHT-1M");
        if (usedWeight && parseInt(usedWeight) > 1000) {
            console.warn(`[Binance] Rate limit usage: ${usedWeight}/1200`);
        }
        if (!response.ok) {
            throw this.parseError(data);
        }
        return data;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = "/api/v3/account";
        } else if (this.marketType === "futures") {
            endpoint = "/fapi/v2/account";
        } else {
            endpoint = "/dapi/v2/account";
        }
        const data = await this.signedRequest("GET", endpoint);
        const balances = [];
        if (this.marketType === "spot" && data.balances) {
            for (const b of data.balances){
                const total = parseFloat(b.free) + parseFloat(b.locked);
                if (total > 0) {
                    balances.push({
                        currency: b.asset,
                        total,
                        available: parseFloat(b.free),
                        frozen: parseFloat(b.locked),
                        isDemo: this.isTestnet()
                    });
                }
            }
        } else if (data.assets) {
            for (const a of data.assets){
                const total = parseFloat(a.walletBalance);
                if (total > 0) {
                    balances.push({
                        currency: a.asset,
                        total,
                        available: parseFloat(a.availableBalance),
                        frozen: total - parseFloat(a.availableBalance),
                        isDemo: this.isTestnet()
                    });
                }
            }
        }
        return {
            exchange: "binance",
            balances,
            totalEquity: parseFloat(data.totalWalletBalance || "0"),
            availableMargin: parseFloat(data.totalAvailableBalance || "0"),
            marginUsed: 0,
            unrealizedPnl: parseFloat(data.totalUnrealizedProfit || "0"),
            isDemo: this.isTestnet()
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            let endpoint;
            const orderParams = {
                symbol: params.symbol,
                side: params.side.toUpperCase(),
                type: params.type.toUpperCase(),
                quantity: params.quantity
            };
            if (this.marketType === "spot") {
                endpoint = "/api/v3/order";
                if (params.type === "limit") {
                    orderParams.timeInForce = params.timeInForce || "GTC";
                    orderParams.price = params.price;
                }
            } else {
                endpoint = this.marketType === "futures" ? "/fapi/v1/order" : "/dapi/v1/order";
                if (params.positionSide && params.positionSide !== "both") {
                    orderParams.positionSide = params.positionSide.toUpperCase();
                }
                if (params.reduceOnly) {
                    orderParams.reduceOnly = true;
                }
                // Stop orders
                if (params.type === "stop_market" || params.type === "stop_limit") {
                    orderParams.stopPrice = params.stopPrice;
                }
            }
            if (params.clientOrderId) {
                orderParams.newClientOrderId = params.clientOrderId;
            }
            if (params.price && params.type !== "market") {
                orderParams.price = params.price;
            }
            const data = await this.signedRequest("POST", endpoint, orderParams, true);
            return {
                success: true,
                order: {
                    id: String(data.orderId),
                    clientOrderId: data.clientOrderId,
                    exchange: "binance",
                    symbol: data.symbol,
                    side: data.side.toLowerCase(),
                    type: data.type.toLowerCase(),
                    status: this.parseOrderStatus(data.status),
                    price: parseFloat(data.price) || parseFloat(data.avgPrice || "0"),
                    averagePrice: parseFloat(data.avgPrice || "0"),
                    quantity: parseFloat(data.origQty),
                    filledQuantity: parseFloat(data.executedQty),
                    remainingQuantity: parseFloat(data.origQty) - parseFloat(data.executedQty),
                    createdAt: new Date(),
                    updatedAt: new Date(data.updateTime),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    async cancelOrder(params) {
        try {
            let endpoint;
            const cancelParams = {
                symbol: params.symbol
            };
            if (this.marketType === "spot") {
                endpoint = "/api/v3/order";
            } else {
                endpoint = this.marketType === "futures" ? "/fapi/v1/order" : "/dapi/v1/order";
            }
            if (params.orderId) {
                cancelParams.orderId = params.orderId;
            }
            if (params.clientOrderId) {
                cancelParams.origClientOrderId = params.clientOrderId;
            }
            const data = await this.signedRequest("DELETE", endpoint, cancelParams);
            return {
                success: true,
                order: {
                    id: String(data.orderId),
                    exchange: "binance",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Positions are not available for spot trading");
        }
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.marketType === "spot") {
            return [];
        }
        const endpoint = this.marketType === "futures" ? "/fapi/v2/positionRisk" : "/dapi/v2/positionRisk";
        const data = await this.signedRequest("GET", endpoint);
        return data.filter((p)=>parseFloat(p.positionAmt) !== 0).map((p)=>({
                id: `${p.symbol}-${p.positionSide}`,
                exchange: "binance",
                symbol: p.symbol,
                side: p.positionSide.toLowerCase(),
                quantity: Math.abs(parseFloat(p.positionAmt)),
                entryPrice: parseFloat(p.entryPrice),
                markPrice: parseFloat(p.markPrice),
                unrealizedPnl: parseFloat(p.unRealizedProfit),
                realizedPnl: 0,
                leverage: parseInt(p.leverage),
                marginMode: p.marginType.toLowerCase() === "isolated" ? "isolated" : "cross",
                margin: parseFloat(p.positionInitialMargin),
                liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                createdAt: new Date(),
                updatedAt: new Date(p.updateTime)
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "sell" : "buy";
        const quantity = params.quantity || position.quantity;
        return this.createOrder({
            symbol: params.symbol,
            side: closeSide,
            type: "market",
            quantity,
            positionSide: position.side,
            reduceOnly: true
        });
    }
    async setLeverage(params) {
        if (this.marketType === "spot") {
            throw new Error("Leverage is not available for spot trading");
        }
        const endpoint = this.marketType === "futures" ? "/fapi/v1/leverage" : "/dapi/v1/leverage";
        await this.signedRequest("POST", endpoint, {
            symbol: params.symbol,
            leverage: params.leverage
        });
        // Set margin mode if specified
        if (params.marginMode) {
            const marginEndpoint = this.marketType === "futures" ? "/fapi/v1/marginType" : "/dapi/v1/marginType";
            try {
                await this.signedRequest("POST", marginEndpoint, {
                    symbol: params.symbol,
                    marginType: params.marginMode === "isolated" ? "ISOLATED" : "CROSSED"
                });
            } catch  {
            // Ignore if already set
            }
        }
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== POSITION MODE ====================
    /**
   * Get current position mode (One-Way or Hedge)
   */ async getPositionMode() {
        const endpoint = this.marketType === "futures" ? "/fapi/v1/positionSide/dual" : "/dapi/v1/positionSide/dual";
        const data = await this.signedRequest("GET", endpoint);
        return data;
    }
    /**
   * Set position mode
   */ async setPositionMode(hedgeMode) {
        const endpoint = this.marketType === "futures" ? "/fapi/v1/positionSide/dual" : "/dapi/v1/positionSide/dual";
        await this.signedRequest("POST", endpoint, {
            dualSidePosition: hedgeMode
        });
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = `/api/v3/ticker/24hr?symbol=${symbol}`;
        } else if (this.marketType === "futures") {
            endpoint = `/fapi/v1/ticker/24hr?symbol=${symbol}`;
        } else {
            endpoint = `/dapi/v1/ticker/24hr?symbol=${symbol}`;
        }
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        return {
            symbol: data.symbol,
            exchange: "binance",
            bid: parseFloat(data.bidPrice),
            ask: parseFloat(data.askPrice),
            last: parseFloat(data.lastPrice),
            high24h: parseFloat(data.highPrice),
            low24h: parseFloat(data.lowPrice),
            volume24h: parseFloat(data.volume),
            change24h: parseFloat(data.priceChange),
            changePercent24h: parseFloat(data.priceChangePercent),
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        if (this.marketType !== "futures") {
            throw new Error("Funding rate is only available for futures");
        }
        const response = await fetch(`${this.getBaseUrl()}/fapi/v1/premiumIndex?symbol=${symbol}`);
        const data = await response.json();
        return {
            symbol: data.symbol,
            exchange: "binance",
            rate: parseFloat(data.lastFundingRate),
            nextFundingTime: new Date(data.nextFundingTime),
            markPrice: parseFloat(data.markPrice),
            indexPrice: parseFloat(data.indexPrice),
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = `/api/v3/depth?symbol=${symbol}&limit=${depth}`;
        } else if (this.marketType === "futures") {
            endpoint = `/fapi/v1/depth?symbol=${symbol}&limit=${depth}`;
        } else {
            endpoint = `/dapi/v1/depth?symbol=${symbol}&limit=${depth}`;
        }
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        const bids = (data.bids || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        const asks = (data.asks || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        return {
            symbol,
            exchange: "binance",
            bids: bids.sort((a, b)=>b.price - a.price),
            asks: asks.sort((a, b)=>a.price - b.price),
            timestamp: new Date()
        };
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            const endpoint = this.marketType === "spot" ? "/api/v3/ping" : this.marketType === "futures" ? "/fapi/v1/ping" : "/dapi/v1/ping";
            const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
            const data = await response.json();
            if (data) {
                // Test API key
                await this.getAccountInfo();
                return {
                    success: true,
                    message: this.isTestnet() ? "Testnet connection successful" : "Connection successful"
                };
            }
            return {
                success: false,
                message: "Invalid response"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== HELPERS ====================
    parseOrderStatus(status) {
        const statusMap = {
            NEW: "open",
            PARTIALLY_FILLED: "partial",
            FILLED: "filled",
            CANCELED: "cancelled",
            EXPIRED: "expired",
            REJECTED: "rejected"
        };
        return statusMap[status] || "open";
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        if (this.marketType !== "futures") {
            // Temporarily switch to futures
            const originalMarketType = this.marketType;
            this.marketType = "futures";
            try {
                const positions = await this.getPositions();
                return positions.filter((p)=>p.quantity > 0).map((p)=>({
                        symbol: p.symbol,
                        direction: p.side === "long" ? "LONG" : "SHORT",
                        size: p.quantity,
                        entryPrice: p.entryPrice,
                        markPrice: p.markPrice,
                        unrealizedPnl: p.unrealizedPnl,
                        leverage: p.leverage,
                        marginMode: p.marginMode ? p.marginMode.toUpperCase() : undefined,
                        liquidationPrice: p.liquidationPrice,
                        updatedAt: p.updatedAt
                    }));
            } finally{
                this.marketType = originalMarketType;
            }
        }
        const positions = await this.getPositions();
        return positions.filter((p)=>p.quantity > 0).map((p)=>({
                symbol: p.symbol,
                direction: p.side === "long" ? "LONG" : "SHORT",
                size: p.quantity,
                entryPrice: p.entryPrice,
                markPrice: p.markPrice,
                unrealizedPnl: p.unrealizedPnl,
                leverage: p.leverage,
                marginMode: p.marginMode ? p.marginMode.toUpperCase() : undefined,
                liquidationPrice: p.liquidationPrice,
                updatedAt: p.updatedAt
            }));
    }
    async getSpotPositions() {
        // For spot, we get balances and treat non-zero balances as "positions"
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            if (balance.total > 0 && balance.currency !== "USDT" && !balance.currency.startsWith("LD")) {
                // Get current price (approximate - in production you'd want to fetch actual prices)
                const symbol = `${balance.currency}USDT`;
                try {
                    const ticker = await this.getTicker(symbol);
                    const currentValue = balance.total * ticker.last;
                    positions.push({
                        symbol,
                        direction: "LONG",
                        size: balance.total,
                        entryPrice: 0,
                        markPrice: ticker.last,
                        unrealizedPnl: 0,
                        leverage: 1,
                        updatedAt: new Date()
                    });
                } catch  {
                // Skip if we can't get price
                }
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        const endpoint = this.marketType === "spot" ? `/api/v3/ticker/24hr?symbol=${symbol}` : this.marketType === "futures" ? `/fapi/v1/premiumIndex?symbol=${symbol}` : `/dapi/v1/premiumIndex?symbol=${symbol}`;
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Failed to get mark price: ${JSON.stringify(data)}`);
        }
        return {
            symbol,
            exchange: "binance",
            markPrice: parseFloat(data.markPrice || data.lastPrice || "0"),
            indexPrice: parseFloat(data.indexPrice || "0"),
            estimatedSettlePrice: data.estimatedSettlePrice ? parseFloat(data.estimatedSettlePrice) : undefined,
            timestamp: new Date(data.time || data.closeTime || Date.now())
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const endpoint = this.marketType === "spot" ? "/api/v3/openOrders" : this.marketType === "futures" ? "/fapi/v1/openOrders" : "/dapi/v1/openOrders";
        const params = {};
        if (symbol) params.symbol = symbol;
        const data = await this.signedRequest("GET", endpoint, params);
        return data.map((o)=>({
                id: String(o.orderId),
                clientOrderId: o.clientOrderId,
                exchange: "binance",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty),
                fee: 0,
                feeCurrency: "",
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.isTestnet()
            }));
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const endpoint = this.marketType === "spot" ? "/api/v3/allOrders" : this.marketType === "futures" ? "/fapi/v1/allOrders" : "/dapi/v1/allOrders";
        const params = {
            limit
        };
        if (symbol) params.symbol = symbol;
        if (startTime) params.startTime = startTime.getTime();
        if (endTime) params.endTime = endTime.getTime();
        // Binance requires symbol for spot orders
        if (this.marketType === "spot" && !symbol) {
            // Return empty for spot without symbol - Binance limitation
            return [];
        }
        const data = await this.signedRequest("GET", endpoint, params);
        return data.map((o)=>({
                id: String(o.orderId),
                clientOrderId: o.clientOrderId,
                exchange: "binance",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty),
                fee: parseFloat(o.commission || "0"),
                feeCurrency: o.commissionAsset || "USDT",
                realizedPnl: o.realizedProfit ? parseFloat(o.realizedProfit) : undefined,
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.isTestnet()
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // Binance doesn't have a direct balance history API
        // We can use /sapi/v1/asset/getFundingAsset or /sapi/v1/capital/deposit/hisrec
        // For now, return empty as this requires special permissions
        // Alternative: Use income history for futures
        if (this.marketType === "futures") {
            try {
                const data = await this.signedRequest("GET", "/fapi/v1/income", {
                    limit: params?.limit || 100,
                    startTime: params?.startTime?.getTime(),
                    endTime: params?.endTime?.getTime()
                });
                return data.map((item, index)=>({
                        id: `binance-income-${index}`,
                        exchange: "binance",
                        accountId: "",
                        currency: item.asset,
                        changeType: this.mapIncomeTypeToChangeType(item.type),
                        amount: parseFloat(item.income),
                        balanceBefore: 0,
                        balanceAfter: 0,
                        relatedId: item.tranId ? String(item.tranId) : undefined,
                        relatedType: item.type.includes("REALIZED_PNL") ? "TRADE" : "FUNDING",
                        timestamp: new Date(item.time),
                        description: item.info || item.type
                    }));
            } catch  {
                return [];
            }
        }
        return [];
    }
    mapIncomeTypeToChangeType(type) {
        switch(type){
            case "TRANSFER":
                return "TRANSFER";
            case "WELCOME_BONUS":
            case "REALIZED_PNL":
                return "TRADE";
            case "FUNDING_FEE":
                return "FUNDING";
            case "COMMISSION":
            case "COMMISSION_REBATE":
                return "FEE";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        const endpoint = this.marketType === "futures" ? `/fapi/v1/openInterest?symbol=${symbol}` : `/dapi/v1/openInterest?symbol=${symbol}`;
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Failed to get open interest: ${JSON.stringify(data)}`);
        }
        // Get current price for USD calculation
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        const openInterest = parseFloat(data.openInterest);
        return {
            symbol,
            exchange: "binance",
            openInterest,
            openInterestUsd: price > 0 ? openInterest * price : undefined,
            timestamp: new Date(data.time),
            price
        };
    }
    // ==================== EARN / SAVINGS ====================
    /**
   * Binance supports Simple Earn (Flexible + Locked)
   */ supportsEarn() {
        return true;
    }
    /**
   * Get available earn products
   */ async getEarnProducts(asset, type) {
        const products = [];
        // Fetch flexible products
        if (!type || type === "FLEXIBLE") {
            try {
                const flexibleData = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/list", {
                    asset,
                    size: 100
                });
                if (flexibleData.rows) {
                    for (const row of flexibleData.rows){
                        products.push({
                            productId: row.productId,
                            exchange: "binance",
                            type: "FLEXIBLE",
                            asset: row.asset,
                            apy: parseFloat(row.apy),
                            minAmount: parseFloat(row.minPurchaseAmount),
                            maxAmount: row.maxPurchaseAmount ? parseFloat(row.maxPurchaseAmount) : undefined,
                            remainingQuota: row.remainingQuota ? parseFloat(row.remainingQuota) : undefined,
                            status: this.mapEarnStatus(row.status),
                            timestamp: new Date()
                        });
                    }
                }
            } catch (error) {
                console.error("[Binance] Error fetching flexible products:", error);
            }
        }
        // Fetch locked products
        if (!type || type === "LOCKED") {
            try {
                const lockedData = await this.signedRequest("GET", "/sapi/v1/simple-earn/locked/list", {
                    asset,
                    size: 100
                });
                if (lockedData.rows) {
                    for (const row of lockedData.rows){
                        products.push({
                            productId: row.projectId,
                            exchange: "binance",
                            type: "LOCKED",
                            asset: row.asset,
                            apy: parseFloat(row.apy),
                            minAmount: parseFloat(row.minPurchaseAmount),
                            maxAmount: row.maxPurchaseAmount ? parseFloat(row.maxPurchaseAmount) : undefined,
                            remainingQuota: row.remainingQuota ? parseFloat(row.remainingQuota) : undefined,
                            lockDuration: row.duration,
                            status: this.mapEarnStatus(row.status),
                            timestamp: new Date()
                        });
                    }
                }
            } catch (error) {
                console.error("[Binance] Error fetching locked products:", error);
            }
        }
        return {
            exchange: "binance",
            products,
            hasMore: false,
            timestamp: new Date()
        };
    }
    /**
   * Get user's active earn positions
   */ async getEarnPositions(asset) {
        const positions = [];
        let totalFlexible = 0;
        let totalLocked = 0;
        // Fetch flexible positions
        try {
            const flexibleData = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/position", {
                asset,
                size: 100
            });
            if (flexibleData.rows) {
                for (const row of flexibleData.rows){
                    const principal = parseFloat(row.amount);
                    const pendingInterest = parseFloat(row.totalAmount) - principal;
                    positions.push({
                        positionId: row.positionId,
                        exchange: "binance",
                        productId: row.productId,
                        type: "FLEXIBLE",
                        asset: row.asset,
                        principal,
                        pendingInterest,
                        totalInterest: parseFloat(row.totalInterest),
                        totalValue: parseFloat(row.totalAmount),
                        apy: parseFloat(row.apy),
                        subscribeTime: new Date(row.subscribeTime),
                        canRedeem: row.status === "PURCHASE_SUCCESS",
                        timestamp: new Date()
                    });
                    totalFlexible += parseFloat(row.totalAmount);
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching flexible positions:", error);
        }
        // Fetch locked positions
        try {
            const lockedData = await this.signedRequest("GET", "/sapi/v1/simple-earn/locked/position", {
                asset,
                size: 100
            });
            if (lockedData.rows) {
                for (const row of lockedData.rows){
                    const principal = parseFloat(row.amount);
                    positions.push({
                        positionId: row.positionId,
                        exchange: "binance",
                        productId: row.projectId,
                        type: "LOCKED",
                        asset: row.asset,
                        principal,
                        pendingInterest: 0,
                        totalInterest: parseFloat(row.totalInterest),
                        totalValue: principal + parseFloat(row.totalInterest),
                        apy: parseFloat(row.apy),
                        subscribeTime: new Date(row.subscribeTime),
                        maturityTime: row.maturityTime ? new Date(row.maturityTime) : undefined,
                        lockDuration: row.duration,
                        canRedeem: row.status === "MATURITY",
                        autoRenew: row.autoRenew,
                        timestamp: new Date()
                    });
                    totalLocked += principal + parseFloat(row.totalInterest);
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching locked positions:", error);
        }
        const totalPrincipal = positions.reduce((sum, p)=>sum + p.principal, 0);
        const totalPendingInterest = positions.reduce((sum, p)=>sum + p.pendingInterest, 0);
        const totalInterestEarned = positions.reduce((sum, p)=>sum + p.totalInterest, 0);
        return {
            exchange: "binance",
            totalPrincipal,
            totalPendingInterest,
            totalInterestEarned,
            totalValue: totalPrincipal + totalPendingInterest + totalInterestEarned,
            totalFlexible,
            totalLocked,
            positionCount: positions.length,
            positions,
            timestamp: new Date()
        };
    }
    /**
   * Subscribe to earn product
   */ async subscribeEarn(params) {
        try {
            const endpoint = params.type === "FLEXIBLE" ? "/sapi/v1/simple-earn/flexible/subscribe" : "/sapi/v1/simple-earn/locked/subscribe";
            const requestParams = {
                amount: params.amount
            };
            if (params.type === "FLEXIBLE") {
                requestParams.productId = params.productId;
            } else {
                requestParams.projectId = params.productId;
                if (params.autoRenew !== undefined) {
                    requestParams.autoRenew = params.autoRenew;
                }
            }
            const data = await this.signedRequest("POST", endpoint, requestParams);
            return {
                success: true,
                transactionId: data.purchaseId
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    /**
   * Redeem from earn position
   */ async redeemEarn(params) {
        try {
            const endpoint = params.type === "FLEXIBLE" ? "/sapi/v1/simple-earn/flexible/redeem" : "/sapi/v1/simple-earn/locked/redeem";
            const requestParams = {
                positionId: params.positionId
            };
            if (params.amount) {
                requestParams.amount = params.amount;
            }
            if (params.earlyRedemption && params.type === "LOCKED") {
                requestParams.destAccount = "SPOT";
            }
            const data = await this.signedRequest("POST", endpoint, requestParams);
            return {
                success: true,
                transactionId: data.redemptionId
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    /**
   * Get earn history
   */ async getEarnHistory(limit = 100) {
        const history = [];
        // Fetch flexible history
        try {
            const data = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/history/subscriptionRecord", {
                size: limit
            });
            if (data.rows) {
                for (const row of data.rows){
                    history.push({
                        id: row.id,
                        exchange: "binance",
                        productId: row.productId,
                        asset: row.asset,
                        type: "FLEXIBLE",
                        operation: this.mapHistoryOperation(row.type),
                        amount: parseFloat(row.amount),
                        timestamp: new Date(row.time),
                        status: this.mapHistoryStatus(row.status)
                    });
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching flexible history:", error);
        }
        return history.sort((a, b)=>b.timestamp.getTime() - a.timestamp.getTime()).slice(0, limit);
    }
    mapEarnStatus(status) {
        const statusMap = {
            PURCHASE_SUCCESS: "SUBSCRIBABLE",
            SUBSCRIBABLE: "SUBSCRIBABLE",
            UNSUBSCRIBABLE: "UNSUBSCRIBABLE",
            SOLD_OUT: "SOLD_OUT",
            PAUSED: "PAUSED"
        };
        return statusMap[status] || "UNSUBSCRIBABLE";
    }
    mapHistoryOperation(type) {
        const opMap = {
            SUBSCRIPTION: "SUBSCRIBE",
            REDEMPTION: "REDEEM",
            INTEREST: "INTEREST_CREDIT",
            AUTO_RENEW: "AUTO_RENEW"
        };
        return opMap[type] || "SUBSCRIBE";
    }
    mapHistoryStatus(status) {
        const statusMap = {
            PENDING: "PENDING",
            SUCCESS: "SUCCESS",
            FAILED: "FAILED",
            CONFIRMED: "SUCCESS"
        };
        return statusMap[status] || "PENDING";
    }
    // ==================== BASE URL ====================
    getBaseUrl() {
        if (this.testnet) {
            return this.marketType === "spot" ? "https://testnet.binance.vision" : "https://testnet.binancefuture.com";
        }
        switch(this.marketType){
            case "spot":
                return "https://api.binance.com";
            case "futures":
                return "https://fapi.binance.com";
            case "inverse":
                return "https://dapi.binance.com";
        }
    }
}
}),
];

//# sourceMappingURL=src_lib_exchange_4ae7d10d._.js.map