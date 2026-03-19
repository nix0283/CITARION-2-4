(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/stores/crypto-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCryptoStore",
    ()=>useCryptoStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
// ==================== INITIAL STATE ====================
const INITIAL_VIRTUAL_BALANCE = {
    USDT: 10000,
    BTC: 0,
    ETH: 0,
    BNB: 0,
    SOL: 0
};
const DEMO_PRICES = {
    BTCUSDT: {
        symbol: "BTCUSDT",
        price: 67432.50,
        change24h: 2.45,
        high24h: 68100,
        low24h: 65800,
        volume24h: 28500000000
    },
    ETHUSDT: {
        symbol: "ETHUSDT",
        price: 3521.80,
        change24h: -0.82,
        high24h: 3600,
        low24h: 3450,
        volume24h: 15200000000
    },
    BNBUSDT: {
        symbol: "BNBUSDT",
        price: 598.45,
        change24h: 1.23,
        high24h: 610,
        low24h: 585,
        volume24h: 1850000000
    },
    SOLUSDT: {
        symbol: "SOLUSDT",
        price: 172.30,
        change24h: 4.56,
        high24h: 178,
        low24h: 162,
        volume24h: 3200000000
    },
    XRPUSDT: {
        symbol: "XRPUSDT",
        price: 0.5234,
        change24h: -1.15,
        high24h: 0.54,
        low24h: 0.51,
        volume24h: 1250000000
    },
    DOGEUSDT: {
        symbol: "DOGEUSDT",
        price: 0.1542,
        change24h: 3.28,
        high24h: 0.16,
        low24h: 0.148,
        volume24h: 890000000
    },
    ADAUSDT: {
        symbol: "ADAUSDT",
        price: 0.4521,
        change24h: -0.45,
        high24h: 0.47,
        low24h: 0.44,
        volume24h: 450000000
    },
    AVAXUSDT: {
        symbol: "AVAXUSDT",
        price: 35.82,
        change24h: 1.89,
        high24h: 37,
        low24h: 34.5,
        volume24h: 380000000
    }
};
const useCryptoStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        // ==================== NAVIGATION ====================
        activeTab: "dashboard",
        setActiveTab: (tab)=>set({
                activeTab: tab
            }),
        sidebarOpen: true,
        setSidebarOpen: (open)=>set({
                sidebarOpen: open
            }),
        // ==================== ACCOUNT ====================
        account: {
            id: "demo-account",
            accountType: "DEMO",
            exchangeId: "binance",
            exchangeType: "futures",
            exchangeName: "Binance",
            virtualBalance: INITIAL_VIRTUAL_BALANCE,
            isActive: true,
            isTestnet: false
        },
        setTradingMode: (mode)=>set((state)=>({
                    account: {
                        ...state.account,
                        accountType: mode
                    }
                })),
        updateVirtualBalance: (balance)=>set((state)=>({
                    account: {
                        ...state.account,
                        virtualBalance: {
                            ...state.account.virtualBalance,
                            ...balance
                        }
                    }
                })),
        resetDemoBalance: ()=>set((state)=>({
                    account: {
                        ...state.account,
                        virtualBalance: INITIAL_VIRTUAL_BALANCE
                    },
                    positions: [],
                    trades: []
                })),
        // ==================== MARKET DATA ====================
        marketPrices: DEMO_PRICES,
        setMarketPrices: (prices)=>set({
                marketPrices: prices
            }),
        updateMarketPrice: (symbol, price)=>set((state)=>({
                    marketPrices: {
                        ...state.marketPrices,
                        [symbol]: price
                    }
                })),
        // ==================== POSITIONS ====================
        positions: [],
        setPositions: (positions)=>set({
                positions
            }),
        addPosition: (position)=>set((state)=>({
                    positions: [
                        ...state.positions,
                        position
                    ]
                })),
        updatePosition: (id, updates)=>set((state)=>({
                    positions: state.positions.map((p)=>p.id === id ? {
                            ...p,
                            ...updates
                        } : p)
                })),
        removePosition: (id)=>set((state)=>({
                    positions: state.positions.filter((p)=>p.id !== id)
                })),
        // ==================== TRADES ====================
        trades: [],
        setTrades: (trades)=>set({
                trades
            }),
        addTrade: (trade)=>set((state)=>({
                    trades: [
                        trade,
                        ...state.trades
                    ].slice(0, 100) // Keep last 100 trades
                })),
        updateTrade: (id, updates)=>set((state)=>({
                    trades: state.trades.map((t)=>t.id === id ? {
                            ...t,
                            ...updates
                        } : t)
                })),
        // ==================== SIGNALS ====================
        signals: [],
        setSignals: (signals)=>set({
                signals
            }),
        addSignal: (signal)=>set((state)=>({
                    signals: [
                        signal,
                        ...state.signals
                    ].slice(0, 50)
                })),
        updateSignal: (id, updates)=>set((state)=>({
                    signals: state.signals.map((s)=>s.id === id ? {
                            ...s,
                            ...updates
                        } : s)
                })),
        // ==================== CHAT ====================
        chatMessages: [],
        addChatMessage: (message)=>set((state)=>({
                    chatMessages: [
                        ...state.chatMessages,
                        message
                    ].slice(-50)
                })),
        clearChat: ()=>set({
                chatMessages: []
            }),
        // ==================== COMPUTED ====================
        getTotalBalance: ()=>{
            const state = get();
            const balance = state.account.virtualBalance;
            if (!balance) return 0;
            let total = balance.USDT || 0;
            // Convert crypto holdings to USDT
            const prices = state.marketPrices;
            if (balance.BTC && prices.BTCUSDT) total += balance.BTC * prices.BTCUSDT.price;
            if (balance.ETH && prices.ETHUSDT) total += balance.ETH * prices.ETHUSDT.price;
            if (balance.BNB && prices.BNBUSDT) total += balance.BNB * prices.BNBUSDT.price;
            if (balance.SOL && prices.SOLUSDT) total += balance.SOL * prices.SOLUSDT.price;
            return total;
        },
        getTotalPnL: ()=>{
            const state = get();
            const closedTrades = state.trades.filter((t)=>t.status === "CLOSED");
            if (closedTrades.length === 0) {
                return {
                    value: 0,
                    percent: 0
                };
            }
            const totalPnL = closedTrades.reduce((sum, t)=>sum + t.pnl, 0);
            const totalInvested = closedTrades.reduce((sum, t)=>sum + (t.entryPrice || 0) * t.amount, 0);
            const percent = totalInvested > 0 ? totalPnL / totalInvested * 100 : 0;
            return {
                value: totalPnL,
                percent
            };
        },
        getOpenPositionsCount: ()=>{
            return get().positions.filter((p)=>p.direction).length;
        },
        getWinRate: ()=>{
            const state = get();
            const closedTrades = state.trades.filter((t)=>t.status === "CLOSED");
            if (closedTrades.length === 0) return 0;
            const wins = closedTrades.filter((t)=>t.pnl > 0).length;
            return wins / closedTrades.length * 100;
        }
    }), {
    name: "crypto-store",
    partialize: (state)=>({
            account: state.account,
            positions: state.positions,
            trades: state.trades,
            signals: state.signals,
            sidebarOpen: state.sidebarOpen
        })
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/stores/trading-config-store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXCHANGE_MODE_SUPPORT",
    ()=>EXCHANGE_MODE_SUPPORT,
    "TRADING_MODE_INFO",
    ()=>TRADING_MODE_INFO,
    "useTradingConfigStore",
    ()=>useTradingConfigStore
]);
/**
 * Trading Configuration Store
 * 
 * Глобальное управление режимами торговли для всей платформы.
 * Поддерживает MIXED режим, при котором разные компоненты могут 
 * работать на разных биржах в разных режимах одновременно.
 * 
 * Note: TESTNET mode has been merged into DEMO mode.
 *       Former TESTNET accounts are now treated as DEMO accounts.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
const EXCHANGE_MODE_SUPPORT = {
    binance: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    bybit: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    kucoin: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    huobi: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    hyperliquid: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    bitmex: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    coinbase: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    aster: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    okx: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    bitget: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    bingx: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    blofin: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    gate: [
        "LIVE",
        "DEMO",
        "PAPER"
    ],
    mexc: [
        "LIVE",
        "DEMO",
        "PAPER"
    ]
};
const TRADING_MODE_INFO = {
    PAPER: {
        label: "PAPER",
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/30",
        description: "Симуляция с реальными ценами, без риска",
        requiresApiKey: false,
        riskLevel: "none"
    },
    DEMO: {
        label: "DEMO",
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
        borderColor: "border-purple-500/30",
        description: "Демо режим с виртуальными средствами",
        requiresApiKey: false,
        riskLevel: "low"
    },
    LIVE: {
        label: "LIVE",
        color: "text-red-500",
        bgColor: "bg-red-500/10",
        borderColor: "border-red-500/30",
        description: "⚠️ Реальная торговля с реальными средствами",
        requiresApiKey: true,
        riskLevel: "high"
    }
};
// ==================== INITIAL STATE ====================
const DEFAULT_EXCHANGE_CONFIGS = {
    "binance-futures": {
        exchangeId: "binance",
        exchangeType: "futures",
        mode: "PAPER",
        isTestnet: false
    },
    "bybit-futures": {
        exchangeId: "bybit",
        exchangeType: "futures",
        mode: "PAPER",
        isTestnet: false
    }
};
const DEFAULT_PRIMARY_EXCHANGE = {
    manual: "binance",
    signal: "binance",
    bot: "binance",
    copy: "binance",
    api: "binance"
};
const DEFAULT_ACTIVE_CONTEXTS = {
    manual: null,
    signal: null,
    bot: null,
    copy: null,
    api: null
};
const useTradingConfigStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        // ==================== GLOBAL MODE ====================
        globalMode: "MIXED",
        setGlobalMode: (mode)=>set({
                globalMode: mode
            }),
        // ==================== EXCHANGE CONFIGS ====================
        exchangeConfigs: DEFAULT_EXCHANGE_CONFIGS,
        setExchangeMode: (exchangeId, type, mode)=>{
            const key = `${exchangeId}-${type}`;
            set((state)=>({
                    exchangeConfigs: {
                        ...state.exchangeConfigs,
                        [key]: {
                            exchangeId,
                            exchangeType: type,
                            mode,
                            isTestnet: false
                        }
                    }
                }));
        },
        getExchangeMode: (exchangeId, type = "futures")=>{
            const key = `${exchangeId}-${type}`;
            return get().exchangeConfigs[key];
        },
        getEffectiveMode: (exchangeId, type = "futures")=>{
            const { globalMode, exchangeConfigs } = get();
            // В MIXED режиме используем конфигурацию конкретной биржи
            if (globalMode === "MIXED") {
                const key = `${exchangeId}-${type}`;
                const config = exchangeConfigs[key];
                return config?.mode || "PAPER";
            }
            // В других режимах - глобальный режим
            return globalMode;
        },
        // ==================== ACTIVE CONTEXTS ====================
        activeContexts: DEFAULT_ACTIVE_CONTEXTS,
        setActiveContext: (source, context)=>{
            set((state)=>({
                    activeContexts: {
                        ...state.activeContexts,
                        [source]: context
                    }
                }));
        },
        getActiveContext: (source)=>{
            return get().activeContexts[source] || undefined;
        },
        // ==================== PRIMARY EXCHANGE ====================
        primaryExchange: DEFAULT_PRIMARY_EXCHANGE,
        setPrimaryExchange: (source, exchangeId)=>{
            set((state)=>({
                    primaryExchange: {
                        ...state.primaryExchange,
                        [source]: exchangeId
                    }
                }));
        },
        // ==================== HELPERS ====================
        getSupportedModes: (exchangeId)=>{
            return EXCHANGE_MODE_SUPPORT[exchangeId] || [
                "LIVE",
                "DEMO",
                "PAPER"
            ];
        },
        isLiveTrading: ()=>{
            const { globalMode, exchangeConfigs } = get();
            if (globalMode === "LIVE") return true;
            if (globalMode === "MIXED") {
                return Object.values(exchangeConfigs).some((config)=>config.mode === "LIVE");
            }
            return false;
        },
        getActiveExchanges: ()=>{
            const { exchangeConfigs, activeContexts } = get();
            const exchanges = new Set();
            // Из конфигураций с LIVE режимом
            Object.values(exchangeConfigs).forEach((config)=>{
                if (config.mode === "LIVE") {
                    exchanges.add(config.exchangeId);
                }
            });
            // Из активных контекстов
            Object.values(activeContexts).forEach((context)=>{
                if (context?.isActive) {
                    exchanges.add(context.exchangeId);
                }
            });
            return Array.from(exchanges);
        },
        resetToDefaults: ()=>{
            set({
                globalMode: "MIXED",
                exchangeConfigs: DEFAULT_EXCHANGE_CONFIGS,
                primaryExchange: DEFAULT_PRIMARY_EXCHANGE,
                activeContexts: DEFAULT_ACTIVE_CONTEXTS
            });
        }
    }), {
    name: "trading-config-store",
    partialize: (state)=>({
            globalMode: state.globalMode,
            exchangeConfigs: state.exchangeConfigs,
            primaryExchange: state.primaryExchange
        })
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-trading-hotkeys.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HOTKEYS_HELP",
    ()=>HOTKEYS_HELP,
    "useTradingHotkeys",
    ()=>useTradingHotkeys
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-hotkeys-hook/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$crypto$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/crypto-store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const DEFAULT_CONFIG = {
    enabled: true,
    buyKey: "b",
    sellKey: "s",
    closeAllKey: "shift+e",
    cancelOrdersKey: "shift+c",
    refreshKey: "r",
    toggleChartKey: "t",
    quickBuy1Percent: "1",
    quickBuy5Percent: "2",
    quickBuy10Percent: "3",
    quickBuy25Percent: "4",
    quickBuy50Percent: "5",
    quickBuy100Percent: "6"
};
function useTradingHotkeys(options = {}) {
    _s();
    const { onBuy, onSell, onCloseAll, onCancelOrders, onRefresh, onToggleChart, onQuickBuy, config: userConfig, scope = "trading" } = options;
    // Memoize config to prevent recreating on every render
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTradingHotkeys.useMemo[config]": ()=>({
                ...DEFAULT_CONFIG,
                ...userConfig
            })
    }["useTradingHotkeys.useMemo[config]"], [
        userConfig
    ]);
    const { activeTab } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$crypto$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCryptoStore"])();
    const [lastAction, setLastAction] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hotkeysPanelOpen, setHotkeysPanelOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isActive = config.enabled && (activeTab === "chart" || activeTab === "trading");
    // Use refs for callbacks to avoid re-creating executeAction
    const onBuyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onBuy);
    const onSellRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onSell);
    const onCloseAllRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onCloseAll);
    const onCancelOrdersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onCancelOrders);
    const onRefreshRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onRefresh);
    const onToggleChartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onToggleChart);
    const onQuickBuyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onQuickBuy);
    // Update refs when callbacks change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTradingHotkeys.useEffect": ()=>{
            onBuyRef.current = onBuy;
            onSellRef.current = onSell;
            onCloseAllRef.current = onCloseAll;
            onCancelOrdersRef.current = onCancelOrders;
            onRefreshRef.current = onRefresh;
            onToggleChartRef.current = onToggleChart;
            onQuickBuyRef.current = onQuickBuy;
        }
    }["useTradingHotkeys.useEffect"]);
    const executeAction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTradingHotkeys.useCallback[executeAction]": (action)=>{
            if (!isActive) return;
            setLastAction(action);
            switch(action.type){
                case "buy":
                    onBuyRef.current?.();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Buy action triggered", {
                        duration: 1500
                    });
                    break;
                case "sell":
                    onSellRef.current?.();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Sell action triggered", {
                        duration: 1500
                    });
                    break;
                case "closeAll":
                    onCloseAllRef.current?.();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Close all positions triggered", {
                        duration: 1500
                    });
                    break;
                case "cancelOrders":
                    onCancelOrdersRef.current?.();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Cancel orders triggered", {
                        duration: 1500
                    });
                    break;
                case "refresh":
                    onRefreshRef.current?.();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Refresh triggered", {
                        duration: 1500
                    });
                    break;
                case "toggleChart":
                    onToggleChartRef.current?.();
                    break;
                case "quickBuy":
                    if (action.percent !== undefined) {
                        onQuickBuyRef.current?.(action.percent);
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success(`Quick buy ${action.percent}% triggered`, {
                            duration: 1500
                        });
                    }
                    break;
            }
        }
    }["useTradingHotkeys.useCallback[executeAction]"], [
        isActive
    ]);
    // Main hotkeys
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.buyKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "buy"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.sellKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "sell"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.closeAllKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "closeAll"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.cancelOrdersKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "cancelOrders"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.refreshKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "refresh"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.toggleChartKey, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "toggleChart"
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    // Quick buy hotkeys
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy1Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 1
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy5Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 5
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy10Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 10
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy25Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 25
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy50Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 50
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])(config.quickBuy100Percent, {
        "useTradingHotkeys.useHotkeys": ()=>executeAction({
                type: "quickBuy",
                percent: 100
            })
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        executeAction,
        isActive
    ]);
    // Help panel toggle
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"])("?", {
        "useTradingHotkeys.useHotkeys": ()=>setHotkeysPanelOpen({
                "useTradingHotkeys.useHotkeys": (prev)=>!prev
            }["useTradingHotkeys.useHotkeys"])
    }["useTradingHotkeys.useHotkeys"], {
        enabled: isActive,
        preventDefault: true,
        scopes: [
            scope
        ]
    }, [
        isActive
    ]);
    // Enable hotkeys scope when component mounts
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTradingHotkeys.useEffect": ()=>{
            if (isActive) {
            // Hotkeys are active when on chart or trading tab
            }
        }
    }["useTradingHotkeys.useEffect"], [
        isActive
    ]);
    return {
        lastAction,
        hotkeysPanelOpen,
        setHotkeysPanelOpen,
        config,
        isActive
    };
}
_s(useTradingHotkeys, "7khZtEN8nNT0ZIiVoPeQP3AqoxY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$crypto$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCryptoStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$hotkeys$2d$hook$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHotkeys"]
    ];
});
const HOTKEYS_HELP = [
    {
        key: "B",
        description: "Open buy dialog"
    },
    {
        key: "S",
        description: "Open sell dialog"
    },
    {
        key: "Shift+E",
        description: "Close all positions"
    },
    {
        key: "Shift+C",
        description: "Cancel all open orders"
    },
    {
        key: "R",
        description: "Refresh chart data"
    },
    {
        key: "T",
        description: "Toggle chart type"
    },
    {
        key: "1",
        description: "Quick buy 1% of balance"
    },
    {
        key: "2",
        description: "Quick buy 5% of balance"
    },
    {
        key: "3",
        description: "Quick buy 10% of balance"
    },
    {
        key: "4",
        description: "Quick buy 25% of balance"
    },
    {
        key: "5",
        description: "Quick buy 50% of balance"
    },
    {
        key: "6",
        description: "Quick buy 100% of balance"
    },
    {
        key: "?",
        description: "Toggle hotkeys help"
    },
    {
        key: "Esc",
        description: "Close dialogs"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-realtime-prices.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActivePriceSource",
    ()=>useActivePriceSource,
    "useAllRealtimePrices",
    ()=>useAllRealtimePrices,
    "useConnectionStatuses",
    ()=>useConnectionStatuses,
    "useExchangeConnectionInfo",
    ()=>useExchangeConnectionInfo,
    "useFormattedChange",
    ()=>useFormattedChange,
    "useFormattedPrice",
    ()=>useFormattedPrice,
    "usePortfolioValue",
    ()=>usePortfolioValue,
    "usePriceChange",
    ()=>usePriceChange,
    "usePriceColor",
    ()=>usePriceColor,
    "usePriceTrend",
    ()=>usePriceTrend,
    "usePricesBySymbols",
    ()=>usePricesBySymbols,
    "usePricesFromExchange",
    ()=>usePricesFromExchange,
    "useRealtimePrice",
    ()=>useRealtimePrice,
    "useStandalonePrices",
    ()=>useStandalonePrices,
    "useTopPerformers",
    ()=>useTopPerformers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/price-provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/price-websocket.ts [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature(), _s8 = __turbopack_context__.k.signature(), _s9 = __turbopack_context__.k.signature(), _s10 = __turbopack_context__.k.signature(), _s11 = __turbopack_context__.k.signature(), _s12 = __turbopack_context__.k.signature(), _s13 = __turbopack_context__.k.signature(), _s14 = __turbopack_context__.k.signature();
;
;
function useRealtimePrice(symbol) {
    _s();
    const { prices } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return prices[symbol] || null;
}
_s(useRealtimePrice, "BZdRrzBcRDMqsj1SnTRocHVcNhY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function useAllRealtimePrices() {
    _s1();
    const { prices } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return prices;
}
_s1(useAllRealtimePrices, "BZdRrzBcRDMqsj1SnTRocHVcNhY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function usePriceChange(symbol) {
    _s2();
    const price = useRealtimePrice(symbol);
    if (!price) {
        return {
            change: 0,
            direction: "neutral"
        };
    }
    return {
        change: price.change24h,
        direction: price.change24h > 0 ? "up" : price.change24h < 0 ? "down" : "neutral"
    };
}
_s2(usePriceChange, "mfJQeMcJUndxi22VR21h4J6lJds=", false, function() {
    return [
        useRealtimePrice
    ];
});
function useFormattedPrice(symbol) {
    _s3();
    const price = useRealtimePrice(symbol);
    if (!price) return "---";
    return price.price.toLocaleString("en-US", {
        minimumFractionDigits: price.price >= 1 ? 2 : 4,
        maximumFractionDigits: price.price >= 1 ? 2 : 6
    });
}
_s3(useFormattedPrice, "mfJQeMcJUndxi22VR21h4J6lJds=", false, function() {
    return [
        useRealtimePrice
    ];
});
function useFormattedChange(symbol) {
    _s4();
    const { change } = usePriceChange(symbol);
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(2)}%`;
}
_s4(useFormattedChange, "laaA9CPykNV3cCHXVRIloqn5jAQ=", false, function() {
    return [
        usePriceChange
    ];
});
function usePricesBySymbols(symbols) {
    _s5();
    const prices = useAllRealtimePrices();
    const result = {};
    symbols.forEach((symbol)=>{
        if (prices[symbol]) {
            result[symbol] = prices[symbol];
        }
    });
    return result;
}
_s5(usePricesBySymbols, "uOHRZvXtyAmYBSGOx/FCqmVoBE8=", false, function() {
    return [
        useAllRealtimePrices
    ];
});
function useTopPerformers(count = 3) {
    _s6();
    const prices = useAllRealtimePrices();
    const sorted = Object.values(prices).sort((a, b)=>b.change24h - a.change24h);
    return {
        best: sorted.slice(0, count),
        worst: sorted.slice(-count).reverse()
    };
}
_s6(useTopPerformers, "uOHRZvXtyAmYBSGOx/FCqmVoBE8=", false, function() {
    return [
        useAllRealtimePrices
    ];
});
function usePortfolioValue(holdings) {
    _s7();
    const prices = useAllRealtimePrices();
    const breakdown = {};
    let total = 0;
    Object.entries(holdings).forEach(([symbol, amount])=>{
        const priceSymbol = symbol === "USDT" ? null : `${symbol}USDT`;
        const price = priceSymbol ? prices[priceSymbol]?.price || 0 : 1;
        const value = amount * price;
        breakdown[symbol] = {
            amount,
            value,
            price
        };
        total += value;
    });
    return {
        total,
        breakdown
    };
}
_s7(usePortfolioValue, "uOHRZvXtyAmYBSGOx/FCqmVoBE8=", false, function() {
    return [
        useAllRealtimePrices
    ];
});
function usePriceTrend(symbol) {
    _s8();
    const { direction } = usePriceChange(symbol);
    return direction;
}
_s8(usePriceTrend, "Ei/jnQN443UNkXh0J+yYegXw6Hk=", false, function() {
    return [
        usePriceChange
    ];
});
function usePriceColor(symbol) {
    _s9();
    const { direction } = usePriceChange(symbol);
    switch(direction){
        case "up":
            return "text-green-500";
        case "down":
            return "text-red-500";
        default:
            return "text-muted-foreground";
    }
}
_s9(usePriceColor, "Ei/jnQN443UNkXh0J+yYegXw6Hk=", false, function() {
    return [
        usePriceChange
    ];
});
function useConnectionStatuses() {
    _s10();
    const { statuses } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return statuses;
}
_s10(useConnectionStatuses, "GFVcZ0F0JS4BiaeCCFc3/uFZxHw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function useActivePriceSource() {
    _s11();
    const { activeSource, setActiveSource } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return {
        source: activeSource,
        setSource: setActiveSource
    };
}
_s11(useActivePriceSource, "ALbryj0aSW/9+2Z2g73b+xBOnW8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function usePricesFromExchange(source) {
    _s12();
    const { getPricesBySource } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return getPricesBySource(source);
}
_s12(usePricesFromExchange, "LYA8LA5U8wj6dlqgHs2Ze7C3WPw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function useExchangeConnectionInfo() {
    _s13();
    const { connectedCount, connectionStatus, statuses, sources, exchangeNames } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    return {
        connectedCount,
        totalCount: sources.length,
        connectionStatus,
        statuses,
        exchangeNames
    };
}
_s13(useExchangeConnectionInfo, "7KMA70AxUQnqDVL/qVAlRYqYRwI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"]
    ];
});
function useStandalonePrices(symbols = [
    "BTCUSDT",
    "ETHUSDT"
]) {
    _s14();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["usePriceWebSocket"])(symbols);
}
_s14(useStandalonePrices, "TEDkJHMZx23GTfaUldmwqBs/S6k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["usePriceWebSocket"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-unified-trading.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXCHANGE_BADGE_COLORS",
    ()=>EXCHANGE_BADGE_COLORS,
    "EXCHANGE_DISPLAY_NAMES",
    ()=>EXCHANGE_DISPLAY_NAMES,
    "getExchangeBadgeColor",
    ()=>getExchangeBadgeColor,
    "getExchangeDisplayName",
    ()=>getExchangeDisplayName,
    "openUnifiedPosition",
    ()=>openUnifiedPosition,
    "useTradingAccounts",
    ()=>useTradingAccounts,
    "useUnifiedPositions",
    ()=>useUnifiedPositions
]);
/**
 * Hook for Unified Trading Engine API
 * Used by Trading UI terminal
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const EXCHANGE_DISPLAY_NAMES = {
    binance: "Binance",
    bybit: "Bybit",
    okx: "OKX",
    bitget: "Bitget",
    bingx: "BingX",
    kucoin: "KuCoin",
    gate: "Gate.io",
    mexc: "MEXC",
    huobi: "Huobi",
    coinbase: "Coinbase",
    hyperliquid: "Hyperliquid",
    bitmex: "BitMEX",
    blofin: "Blofin",
    aster: "Aster"
};
const EXCHANGE_BADGE_COLORS = {
    binance: "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
    bybit: "bg-orange-500/10 text-orange-600 border-orange-500/30",
    okx: "bg-slate-500/10 text-slate-600 border-slate-500/30",
    bitget: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
    bingx: "bg-cyan-500/10 text-cyan-600 border-cyan-500/30",
    kucoin: "bg-green-500/10 text-green-600 border-green-500/30",
    gate: "bg-blue-500/10 text-blue-600 border-blue-500/30",
    mexc: "bg-purple-500/10 text-purple-600 border-purple-500/30",
    huobi: "bg-sky-500/10 text-sky-600 border-sky-500/30",
    coinbase: "bg-indigo-500/10 text-indigo-600 border-indigo-500/30",
    hyperliquid: "bg-rose-500/10 text-rose-600 border-rose-500/30",
    bitmex: "bg-red-500/10 text-red-600 border-red-500/30",
    blofin: "bg-violet-500/10 text-violet-600 border-violet-500/30",
    aster: "bg-amber-500/10 text-amber-600 border-amber-500/30"
};
function getExchangeDisplayName(exchangeId) {
    return EXCHANGE_DISPLAY_NAMES[exchangeId] || exchangeId.toUpperCase();
}
function getExchangeBadgeColor(exchangeId) {
    return EXCHANGE_BADGE_COLORS[exchangeId] || "bg-gray-500/10 text-gray-600 border-gray-500/30";
}
function useTradingAccounts(mode, marketType) {
    _s();
    const [accounts, setAccounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedAccount, setSelectedAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchAccounts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTradingAccounts.useCallback[fetchAccounts]": async ()=>{
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(`/api/account/by-type?mode=${mode}&marketType=${marketType.toLowerCase()}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch accounts");
                }
                const data = await response.json();
                // Map API response to TradingAccount format
                const fetchedAccounts = (data.accounts || []).map({
                    "useTradingAccounts.useCallback[fetchAccounts].fetchedAccounts": (acc)=>({
                            id: acc.id,
                            exchangeId: acc.exchangeId,
                            exchangeName: acc.exchangeName || acc.exchangeId,
                            accountType: acc.accountType === "REAL" ? "LIVE" : acc.accountType,
                            balance: acc.balance || 0,
                            currency: acc.currency || "USDT"
                        })
                }["useTradingAccounts.useCallback[fetchAccounts].fetchedAccounts"]);
                setAccounts(fetchedAccounts);
                // Auto-select first account if only one exists
                if (fetchedAccounts.length === 1 && !selectedAccount) {
                    setSelectedAccount(fetchedAccounts[0]);
                }
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : "Unknown error";
                setError(errorMessage);
            } finally{
                setIsLoading(false);
            }
        }
    }["useTradingAccounts.useCallback[fetchAccounts]"], [
        mode,
        marketType,
        selectedAccount
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTradingAccounts.useEffect": ()=>{
            fetchAccounts();
        }
    }["useTradingAccounts.useEffect"], [
        fetchAccounts
    ]);
    // Clear selected account when mode/marketType changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTradingAccounts.useEffect": ()=>{
            setSelectedAccount(null);
        }
    }["useTradingAccounts.useEffect"], [
        mode,
        marketType
    ]);
    return {
        accounts,
        selectedAccount,
        setSelectedAccount,
        isLoading,
        error,
        refetch: fetchAccounts,
        hasMultipleAccounts: accounts.length > 1,
        hasNoAccount: accounts.length === 0
    };
}
_s(useTradingAccounts, "XvztTEqapBdcUfqgfuppWFHB53c=");
function useUnifiedPositions(mode, accountId, options) {
    _s1();
    const { autoRefresh = true, refreshInterval = 5000 } = options || {};
    const [positions, setPositions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastUpdated, setLastUpdated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const intervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isMountedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    const fetchPositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUnifiedPositions.useCallback[fetchPositions]": async ()=>{
            if (!isMountedRef.current) return;
            setIsLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams();
                params.append("mode", mode);
                if (accountId) {
                    params.append("accountId", accountId);
                }
                const response = await fetch(`/api/trading/unified/positions?${params}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch positions");
                }
                const data = await response.json();
                if (isMountedRef.current) {
                    setPositions(data.positions || []);
                    setLastUpdated(new Date());
                }
            } catch (err) {
                if (isMountedRef.current) {
                    const errorMessage = err instanceof Error ? err.message : "Unknown error";
                    setError(errorMessage);
                }
            } finally{
                if (isMountedRef.current) {
                    setIsLoading(false);
                }
            }
        }
    }["useUnifiedPositions.useCallback[fetchPositions]"], [
        mode,
        accountId
    ]);
    const closePosition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUnifiedPositions.useCallback[closePosition]": async (positionId, reason = "MANUAL")=>{
            try {
                const response = await fetch("/api/trading/unified/close", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        positionId,
                        reason
                    })
                });
                const data = await response.json();
                if (!response.ok || !data.success) {
                    throw new Error(data.error || "Failed to close position");
                }
                await fetchPositions();
                return true;
            } catch (err) {
                console.error("Failed to close position:", err);
                return false;
            }
        }
    }["useUnifiedPositions.useCallback[closePosition]"], [
        fetchPositions
    ]);
    const updatePosition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUnifiedPositions.useCallback[updatePosition]": async (positionId, updates)=>{
            try {
                const response = await fetch("/api/trading/unified/positions", {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        positionId,
                        ...updates
                    })
                });
                if (!response.ok) {
                    const data = await response.json();
                    throw new Error(data.error || "Failed to update position");
                }
                await fetchPositions();
                return true;
            } catch (err) {
                console.error("Failed to update position:", err);
                return false;
            }
        }
    }["useUnifiedPositions.useCallback[updatePosition]"], [
        fetchPositions
    ]);
    // Initial fetch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useUnifiedPositions.useEffect": ()=>{
            fetchPositions();
        }
    }["useUnifiedPositions.useEffect"], [
        fetchPositions
    ]);
    // Auto refresh with polling
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useUnifiedPositions.useEffect": ()=>{
            if (!autoRefresh) return;
            intervalRef.current = setInterval(fetchPositions, refreshInterval);
            return ({
                "useUnifiedPositions.useEffect": ()=>{
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                    }
                }
            })["useUnifiedPositions.useEffect"];
        }
    }["useUnifiedPositions.useEffect"], [
        autoRefresh,
        refreshInterval,
        fetchPositions
    ]);
    // Cleanup
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useUnifiedPositions.useEffect": ()=>{
            return ({
                "useUnifiedPositions.useEffect": ()=>{
                    isMountedRef.current = false;
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                    }
                }
            })["useUnifiedPositions.useEffect"];
        }
    }["useUnifiedPositions.useEffect"], []);
    return {
        positions,
        isLoading,
        error,
        refetch: fetchPositions,
        lastUpdated,
        closePosition,
        updatePosition
    };
}
_s1(useUnifiedPositions, "nF73wdBrFyNykK+wHBspb6HoLfc=");
async function openUnifiedPosition(params, config) {
    try {
        const response = await fetch("/api/trading/unified", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                signal: {
                    symbol: params.symbol,
                    direction: params.direction,
                    entryPrices: params.entryPrice ? [
                        params.entryPrice
                    ] : [],
                    leverage: params.leverage || 10,
                    marginMode: "isolated",
                    marketType: config.marketType,
                    stopLoss: params.stopLoss,
                    takeProfits: params.takeProfit ? [
                        {
                            price: params.takeProfit,
                            percentage: 100
                        }
                    ] : [],
                    trailingConfig: params.trailingStop
                },
                config: {
                    mode: config.mode,
                    exchangeId: config.exchangeId,
                    marketType: config.marketType,
                    accountId: config.accountId,
                    defaultLeverage: params.leverage || 10,
                    defaultAmountPercent: 2
                },
                source: "MANUAL",
                entryOrderType: params.orderType || "MARKET",
                triggerPrice: params.triggerPrice
            })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
            errorCode: "NETWORK_ERROR"
        };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-positions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateLiquidationPrice",
    ()=>calculateLiquidationPrice,
    "calculateUnrealizedPnl",
    ()=>calculateUnrealizedPnl,
    "formatPnlPercent",
    ()=>formatPnlPercent,
    "getPnlColorClass",
    ()=>getPnlColorClass,
    "usePositions",
    ()=>usePositions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function usePositions(options) {
    _s();
    const { mode, marketType, accountId, autoRefresh = true, refreshInterval = 5000 } = options;
    const [positions, setPositions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastUpdated, setLastUpdated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const intervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isMountedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    const fetchPositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePositions.useCallback[fetchPositions]": async ()=>{
            if (!isMountedRef.current) return;
            setIsLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams({
                    mode,
                    marketType
                });
                if (accountId) {
                    params.append("accountId", accountId);
                }
                const response = await fetch(`/api/positions/trading?${params}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch positions");
                }
                const data = await response.json();
                if (isMountedRef.current) {
                    setPositions(data.positions || []);
                    setLastUpdated(new Date());
                }
            } catch (err) {
                if (isMountedRef.current) {
                    const errorMessage = err instanceof Error ? err.message : "Unknown error";
                    setError(errorMessage);
                }
            } finally{
                if (isMountedRef.current) {
                    setIsLoading(false);
                }
            }
        }
    }["usePositions.useCallback[fetchPositions]"], [
        mode,
        marketType,
        accountId
    ]);
    const closePosition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePositions.useCallback[closePosition]": async (positionId, quantity)=>{
            try {
                const response = await fetch("/api/trade/close", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        positionId,
                        closeReason: "MANUAL",
                        quantity
                    })
                });
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(data.error || "Failed to close position");
                }
                // Refetch positions after closing
                await fetchPositions();
                return true;
            } catch (err) {
                console.error("Failed to close position:", err);
                return false;
            }
        }
    }["usePositions.useCallback[closePosition]"], [
        fetchPositions
    ]);
    const updatePosition = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePositions.useCallback[updatePosition]": async (positionId, updates)=>{
            try {
                const response = await fetch("/api/trading/unified/positions", {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        positionId,
                        ...updates
                    })
                });
                if (!response.ok) {
                    const data = await response.json();
                    throw new Error(data.error || "Failed to update position");
                }
                // Refetch positions after update
                await fetchPositions();
                return true;
            } catch (err) {
                console.error("Failed to update position:", err);
                return false;
            }
        }
    }["usePositions.useCallback[updatePosition]"], [
        fetchPositions
    ]);
    // Initial fetch
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePositions.useEffect": ()=>{
            fetchPositions();
        }
    }["usePositions.useEffect"], [
        fetchPositions
    ]);
    // Auto refresh with polling
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePositions.useEffect": ()=>{
            if (!autoRefresh) return;
            intervalRef.current = setInterval(fetchPositions, refreshInterval);
            return ({
                "usePositions.useEffect": ()=>{
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                    }
                }
            })["usePositions.useEffect"];
        }
    }["usePositions.useEffect"], [
        autoRefresh,
        refreshInterval,
        fetchPositions
    ]);
    // Cleanup on unmount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePositions.useEffect": ()=>{
            return ({
                "usePositions.useEffect": ()=>{
                    isMountedRef.current = false;
                    if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                    }
                }
            })["usePositions.useEffect"];
        }
    }["usePositions.useEffect"], []);
    return {
        positions,
        isLoading,
        error,
        refetch: fetchPositions,
        lastUpdated,
        closePosition,
        updatePosition
    };
}
_s(usePositions, "nF73wdBrFyNykK+wHBspb6HoLfc=");
function calculateLiquidationPrice(entryPrice, leverage, direction, maintenanceMarginRate = 0.004) {
    const dir = direction === "LONG" ? 1 : -1;
    const liqPrice = entryPrice * (1 - dir / leverage + dir * maintenanceMarginRate);
    return Math.max(0, liqPrice);
}
function calculateUnrealizedPnl(entryPrice, currentPrice, quantity, direction, leverage) {
    const dir = direction === "LONG" ? 1 : -1;
    return dir * (currentPrice - entryPrice) * quantity * leverage;
}
function getPnlColorClass(pnl) {
    if (pnl > 0) return "text-[#0ECB81]";
    if (pnl < 0) return "text-[#F6465D]";
    return "text-muted-foreground";
}
function formatPnlPercent(percent) {
    const sign = percent >= 0 ? "+" : "";
    return `${sign}${percent.toFixed(2)}%`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-accounts.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getExchangeBadgeColor",
    ()=>getExchangeBadgeColor,
    "getExchangeDisplayName",
    ()=>getExchangeDisplayName,
    "useAccounts",
    ()=>useAccounts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useAccounts(options) {
    _s();
    const { mode, marketType, autoFetch = true } = options;
    const [accounts, setAccounts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedAccount, setSelectedAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fetchAccounts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAccounts.useCallback[fetchAccounts]": async ()=>{
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(`/api/account/by-type?mode=${mode}&marketType=${marketType}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch accounts");
                }
                const data = await response.json();
                const fetchedAccounts = data.accounts || [];
                setAccounts(fetchedAccounts);
                // Auto-select account logic
                if (fetchedAccounts.length === 1) {
                    // Auto-select single account
                    setSelectedAccount(fetchedAccounts[0]);
                } else if (fetchedAccounts.length > 1) {
                    // Select first account or keep existing selection if valid
                    if (!selectedAccount || !fetchedAccounts.find({
                        "useAccounts.useCallback[fetchAccounts]": (a)=>a.id === selectedAccount.id
                    }["useAccounts.useCallback[fetchAccounts]"])) {
                        setSelectedAccount(fetchedAccounts[0]);
                    }
                } else {
                    // No accounts
                    setSelectedAccount(null);
                }
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : "Unknown error";
                setError(errorMessage);
                setAccounts([]);
                setSelectedAccount(null);
            } finally{
                setIsLoading(false);
            }
        }
    }["useAccounts.useCallback[fetchAccounts]"], [
        mode,
        marketType,
        selectedAccount
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAccounts.useEffect": ()=>{
            if (autoFetch) {
                fetchAccounts();
            }
        }
    }["useAccounts.useEffect"], [
        mode,
        marketType,
        autoFetch,
        fetchAccounts
    ]);
    return {
        accounts,
        selectedAccount,
        setSelectedAccount,
        isLoading,
        error,
        refetch: fetchAccounts,
        hasMultipleAccounts: accounts.length > 1,
        hasNoAccount: accounts.length === 0
    };
}
_s(useAccounts, "3vDIow+6eUao8fVYgb98iquGmvo=");
function getExchangeDisplayName(exchangeId) {
    const names = {
        binance: "Binance",
        bybit: "Bybit",
        okx: "OKX",
        bitget: "Bitget",
        bingx: "BingX"
    };
    return names[exchangeId] || exchangeId;
}
function getExchangeBadgeColor(exchangeId) {
    const colors = {
        binance: "bg-[#F0B90B]/10 text-[#F0B90B] border-[#F0B90B]/30",
        bybit: "bg-[#F7A600]/10 text-[#F7A600] border-[#F7A600]/30",
        okx: "bg-[#000000]/10 text-white border-white/30",
        bitget: "bg-[#00D084]/10 text-[#00D084] border-[#00D084]/30",
        bingx: "bg-[#0066FF]/10 text-[#0066FF] border-[#0066FF]/30"
    };
    return colors[exchangeId] || "bg-gray-500/10 text-gray-400 border-gray-500/30";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-risk-monitor.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useRiskMonitor",
    ()=>useRiskMonitor
]);
/**
 * useRiskMonitor Hook
 * 
 * React hook for real-time risk monitoring via WebSocket
 * Connects to the risk-monitor service on port 3004
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm/index.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
;
;
const RISK_MONITOR_PORT = 3004;
function useRiskMonitor() {
    _s();
    const socketRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isConnected, setIsConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [riskState, setRiskState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [killSwitch, setKillSwitch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [botSummary, setBotSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [alerts, setAlerts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Connect to WebSocket
    const connect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[connect]": ()=>{
            if (socketRef.current?.connected) return;
            const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])(`/?XTransformPort=${RISK_MONITOR_PORT}`, {
                transports: [
                    'websocket'
                ],
                reconnection: true,
                reconnectionAttempts: 10,
                reconnectionDelay: 1000
            });
            socketRef.current = socket;
            socket.on('connect', {
                "useRiskMonitor.useCallback[connect]": ()=>{
                    console.log('[RiskMonitor] Connected');
                    setIsConnected(true);
                    socket.emit('subscribe');
                }
            }["useRiskMonitor.useCallback[connect]"]);
            socket.on('disconnect', {
                "useRiskMonitor.useCallback[connect]": ()=>{
                    console.log('[RiskMonitor] Disconnected');
                    setIsConnected(false);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            socket.on('connect_error', {
                "useRiskMonitor.useCallback[connect]": (error)=>{
                    console.error('[RiskMonitor] Connection error:', error);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            // Initial data
            socket.on('initial_data', {
                "useRiskMonitor.useCallback[connect]": (data)=>{
                    setRiskState(data.riskState);
                    setKillSwitch(data.killSwitch);
                    setBotSummary(data.botSummary);
                    setAlerts(data.alerts || []);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            // Risk updates
            socket.on('risk_update', {
                "useRiskMonitor.useCallback[connect]": (state)=>{
                    setRiskState(state);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            // Kill switch updates
            socket.on('killswitch_update', {
                "useRiskMonitor.useCallback[connect]": (state)=>{
                    setKillSwitch(state);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            socket.on('killswitch_triggered', {
                "useRiskMonitor.useCallback[connect]": (data)=>{
                    console.log('[RiskMonitor] Kill switch triggered:', data.reason);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            // Bot summary updates
            socket.on('bot_summary_update', {
                "useRiskMonitor.useCallback[connect]": (summary)=>{
                    setBotSummary(summary);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            // Alerts
            socket.on('risk_alert', {
                "useRiskMonitor.useCallback[connect]": (alert)=>{
                    setAlerts({
                        "useRiskMonitor.useCallback[connect]": (prev)=>[
                                alert,
                                ...prev
                            ].slice(0, 100)
                    }["useRiskMonitor.useCallback[connect]"]);
                }
            }["useRiskMonitor.useCallback[connect]"]);
            socket.on('alert_acknowledged', {
                "useRiskMonitor.useCallback[connect]": (alert)=>{
                    setAlerts({
                        "useRiskMonitor.useCallback[connect]": (prev)=>prev.map({
                                "useRiskMonitor.useCallback[connect]": (a)=>a.id === alert.id ? alert : a
                            }["useRiskMonitor.useCallback[connect]"])
                    }["useRiskMonitor.useCallback[connect]"]);
                }
            }["useRiskMonitor.useCallback[connect]"]);
        }
    }["useRiskMonitor.useCallback[connect]"], []);
    // Disconnect
    const disconnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[disconnect]": ()=>{
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
                setIsConnected(false);
            }
        }
    }["useRiskMonitor.useCallback[disconnect]"], []);
    // Kill switch actions
    const triggerKillSwitch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[triggerKillSwitch]": (reason)=>{
            socketRef.current?.emit('trigger_killswitch', {
                reason
            });
        }
    }["useRiskMonitor.useCallback[triggerKillSwitch]"], []);
    const armKillSwitch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[armKillSwitch]": ()=>{
            socketRef.current?.emit('arm_killswitch');
        }
    }["useRiskMonitor.useCallback[armKillSwitch]"], []);
    const disarmKillSwitch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[disarmKillSwitch]": ()=>{
            socketRef.current?.emit('disarm_killswitch');
        }
    }["useRiskMonitor.useCallback[disarmKillSwitch]"], []);
    const recoverKillSwitch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[recoverKillSwitch]": ()=>{
            socketRef.current?.emit('recover_killswitch');
        }
    }["useRiskMonitor.useCallback[recoverKillSwitch]"], []);
    const acknowledgeAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRiskMonitor.useCallback[acknowledgeAlert]": (alertId)=>{
            socketRef.current?.emit('acknowledge_alert', alertId);
        }
    }["useRiskMonitor.useCallback[acknowledgeAlert]"], []);
    // Auto-connect on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRiskMonitor.useEffect": ()=>{
            connect();
            return ({
                "useRiskMonitor.useEffect": ()=>{
                    disconnect();
                }
            })["useRiskMonitor.useEffect"];
        }
    }["useRiskMonitor.useEffect"], [
        connect,
        disconnect
    ]);
    return {
        riskState,
        killSwitch,
        botSummary,
        alerts,
        isConnected,
        triggerKillSwitch,
        armKillSwitch,
        disarmKillSwitch,
        recoverKillSwitch,
        acknowledgeAlert,
        connect,
        disconnect
    };
}
_s(useRiskMonitor, "69FF3MGNSb6UaSQ8hNzu5rcVv1I=");
const __TURBOPACK__default__export__ = useRiskMonitor;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: "REMOVE_TOAST",
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case "ADD_TOAST":
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case "UPDATE_TOAST":
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case "DISMISS_TOAST":
            {
                const { toastId } = action;
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case "REMOVE_TOAST":
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: "UPDATE_TOAST",
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: "DISMISS_TOAST",
            toastId: id
        });
    dispatch({
        type: "ADD_TOAST",
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: "DISMISS_TOAST",
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-bot-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useBBFilter",
    ()=>useBBFilter,
    "useBotFilter",
    ()=>useBotFilter,
    "useDCAFilter",
    ()=>useDCAFilter,
    "useORIONFilter",
    ()=>useORIONFilter,
    "useVISIONFilter",
    ()=>useVISIONFilter
]);
/**
 * useBotFilter Hook
 *
 * A shared hook for integrating signal filters into bot manager components.
 * Provides filter state management, evaluation, and configuration updates.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$vision$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/vision-signal-filter.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
;
;
function useBotFilter(botType, symbol = 'default', options = {}) {
    _s();
    const { defaultEnabled = true, config = {}, autoEvaluate = false } = options;
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [filterEnabled, setFilterEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultEnabled);
    const [isReady, setIsReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Use ref to store filter for stable access
    const filterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Initialize filter based on bot type
    const initialize = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBotFilter.useCallback[initialize]": ()=>{
            try {
                let filterInstance;
                switch(botType){
                    case 'BB':
                        filterInstance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBotFilter"])('BB', symbol, config);
                        break;
                    case 'DCA':
                        filterInstance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBotFilter"])('DCA', symbol, config);
                        break;
                    case 'VISION':
                        filterInstance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$vision$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getVISIONSignalFilter"])(symbol, config);
                        break;
                    case 'ORION':
                        filterInstance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getBotFilter"])('BB', symbol, config); // ORION uses enhanced filter internally
                        break;
                    default:
                        throw new Error(`Unknown bot type: ${botType}`);
                }
                filterRef.current = filterInstance;
                setFilter(filterInstance);
                setIsReady(true);
            } catch (error) {
                console.error(`Failed to initialize filter for ${botType}:`, error);
                setIsReady(false);
            }
        }
    }["useBotFilter.useCallback[initialize]"], [
        botType,
        symbol,
        config
    ]);
    // Initialize on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBotFilter.useEffect": ()=>{
            initialize();
        }
    }["useBotFilter.useEffect"], [
        initialize
    ]);
    // Evaluate signal through filter
    const evaluate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBotFilter.useCallback[evaluate]": async (signal)=>{
            if (!filterRef.current || !filterEnabled) {
                // Return approved result when filter is disabled
                return {
                    approved: true,
                    confidence: 1,
                    reasons: [
                        'Filter disabled - signal auto-approved'
                    ]
                };
            }
            setLoading(true);
            try {
                const evalResult = await filterRef.current.evaluate(signal);
                setResult(evalResult);
                return evalResult;
            } catch (error) {
                console.error('Filter evaluation error:', error);
                return {
                    approved: false,
                    confidence: 0,
                    reasons: [
                        `Filter error: ${error}`
                    ]
                };
            } finally{
                setLoading(false);
            }
        }
    }["useBotFilter.useCallback[evaluate]"], [
        filterEnabled
    ]);
    // Update filter configuration
    const updateConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBotFilter.useCallback[updateConfig]": (newConfig)=>{
            if (filterRef.current && 'updateConfig' in filterRef.current) {
                filterRef.current.updateConfig(newConfig);
            }
        }
    }["useBotFilter.useCallback[updateConfig]"], []);
    // Reset filter state
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBotFilter.useCallback[reset]": ()=>{
            setResult(null);
            setLoading(false);
            if (filterRef.current && 'clearHistory' in filterRef.current) {
                filterRef.current.clearHistory();
            }
        }
    }["useBotFilter.useCallback[reset]"], []);
    return {
        filter,
        result,
        loading,
        evaluate,
        filterEnabled,
        setFilterEnabled,
        updateConfig,
        reset,
        initialize,
        isReady
    };
}
_s(useBotFilter, "XHMghkZ+JuaUUZ0RcSn3GV8cbj4=");
function useBBFilter(symbol, options) {
    _s1();
    return useBotFilter('BB', symbol, options);
}
_s1(useBBFilter, "kMT1W13o/BfAa85019YBRfHE8uI=", false, function() {
    return [
        useBotFilter
    ];
});
function useDCAFilter(symbol, options) {
    _s2();
    return useBotFilter('DCA', symbol, options);
}
_s2(useDCAFilter, "kMT1W13o/BfAa85019YBRfHE8uI=", false, function() {
    return [
        useBotFilter
    ];
});
function useVISIONFilter(symbol, options) {
    _s3();
    return useBotFilter('VISION', symbol, options);
}
_s3(useVISIONFilter, "kMT1W13o/BfAa85019YBRfHE8uI=", false, function() {
    return [
        useBotFilter
    ];
});
function useORIONFilter(symbol, options) {
    _s4();
    return useBotFilter('ORION', symbol, options);
}
_s4(useORIONFilter, "kMT1W13o/BfAa85019YBRfHE8uI=", false, function() {
    return [
        useBotFilter
    ];
});
const __TURBOPACK__default__export__ = useBotFilter;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-bots.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useBots",
    ()=>useBots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm/index.js [app-client] (ecmascript) <locals>");
var _s = __turbopack_context__.k.signature();
/**
 * useBots Hook
 * 
 * Production-ready React hook for managing unified bots.
 * Provides state management, caching, and real-time updates via WebSocket.
 */ 'use client';
;
;
// ============================================
// Bot Type Metadata
// ============================================
const BOT_TYPE_METADATA = {
    grid: {
        id: 'grid',
        name: 'MESH',
        code: 'Сетка',
        category: 'operational',
        description: 'Grid trading bot',
        icon: 'Grid3X3',
        route: 'grid-bot',
        features: [
            'Grid orders',
            'Trailing grid',
            'Adaptive'
        ]
    },
    dca: {
        id: 'dca',
        name: 'SCALE',
        code: 'DCA',
        category: 'operational',
        description: 'Dollar Cost Averaging',
        icon: 'Layers',
        route: 'dca-bot',
        features: [
            'DCA levels',
            'Position scaling'
        ]
    },
    bb: {
        id: 'bb',
        name: 'BAND',
        code: 'BB',
        category: 'operational',
        description: 'Bollinger Bands strategy',
        icon: 'Activity',
        route: 'bb-bot',
        features: [
            'Double BB',
            'Stochastic'
        ]
    },
    vision: {
        id: 'vision',
        name: 'FCST',
        code: 'Vision',
        category: 'analytical',
        description: 'AI forecasting',
        icon: 'Eye',
        route: 'vision-bot',
        features: [
            'ML predictions',
            'Confidence'
        ]
    },
    argus: {
        id: 'argus',
        name: 'PND',
        code: 'Argus',
        category: 'analytical',
        description: 'Pump detection',
        icon: 'Radar',
        route: 'argus-bot',
        features: [
            'Whale tracking',
            'Alerts'
        ]
    },
    orion: {
        id: 'orion',
        name: 'TRND',
        code: 'Orion',
        category: 'analytical',
        description: 'Trend following',
        icon: 'Target',
        route: 'orion-bot',
        features: [
            'Trend detection',
            'Multi-asset'
        ]
    },
    range: {
        id: 'range',
        name: 'RNG',
        code: 'Range',
        category: 'analytical',
        description: 'Range trading',
        icon: 'Minimize2',
        route: 'range-bot',
        features: [
            'S/R detection',
            'Mean reversion'
        ]
    },
    spectrum: {
        id: 'spectrum',
        name: 'PR',
        code: 'Spectrum',
        category: 'institutional',
        description: 'Portfolio rebalancing',
        icon: 'ArrowLeftRight',
        route: 'spectrum-bot',
        features: [
            'Auto-rebalancing',
            'Risk budgeting'
        ]
    },
    reed: {
        id: 'reed',
        name: 'STA',
        code: 'Reed',
        category: 'institutional',
        description: 'Statistical arbitrage',
        icon: 'Scale',
        route: 'reed-bot',
        features: [
            'Pairs trading',
            'Cointegration'
        ]
    },
    architect: {
        id: 'architect',
        name: 'MM',
        code: 'Architect',
        category: 'institutional',
        description: 'Market making',
        icon: 'Building',
        route: 'architect-bot',
        features: [
            'Liquidity provision',
            'Spread capture'
        ]
    },
    equilibrist: {
        id: 'equilibrist',
        name: 'MR',
        code: 'Equilibrist',
        category: 'institutional',
        description: 'Mean reversion',
        icon: 'Minimize2',
        route: 'equilibrist-bot',
        features: [
            'Dynamic equilibrium',
            'Risk control'
        ]
    },
    kron: {
        id: 'kron',
        name: 'TRF',
        code: 'Kron',
        category: 'institutional',
        description: 'Trend following',
        icon: 'TrendingUp',
        route: 'kron-bot',
        features: [
            'Adaptive filters',
            'Position sizing'
        ]
    },
    hft: {
        id: 'hft',
        name: 'HFT',
        code: 'Helios',
        category: 'frequency',
        description: 'High frequency',
        icon: 'Zap',
        route: 'hft-bot',
        features: [
            'Ultra-low latency',
            'Scalping'
        ]
    },
    mft: {
        id: 'mft',
        name: 'MFT',
        code: 'Selena',
        category: 'frequency',
        description: 'Medium frequency',
        icon: 'Clock',
        route: 'mft-bot',
        features: [
            'Statistical arb',
            'Multi-pair'
        ]
    },
    lft: {
        id: 'lft',
        name: 'LFT',
        code: 'Atlas',
        category: 'frequency',
        description: 'Low frequency',
        icon: 'Compass',
        route: 'lft-bot',
        features: [
            'Swing trading',
            'Macro analysis'
        ]
    },
    wolf: {
        id: 'wolf',
        name: 'WOLF',
        code: 'Wolf',
        category: 'analytical',
        description: 'Whale tracking',
        icon: 'PawPrint',
        route: 'wolfbot',
        features: [
            'Whale detection',
            'Smart money'
        ]
    }
};
function useBots(options = {}) {
    _s();
    const { type, status, exchangeId, refreshInterval = 30000, autoRefresh = true, enableWebSocket = true } = options;
    const [bots, setBots] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [lastUpdated, setLastUpdated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [wsConnected, setWsConnected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const refreshIntervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const abortControllerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const socketRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Convert WS bot to UnifiedBot format
    const convertWSBot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[convertWSBot]": (wsBot)=>({
                id: wsBot.id,
                type: wsBot.type,
                name: wsBot.name,
                status: wsBot.status,
                isActive: wsBot.status === 'RUNNING',
                symbol: wsBot.symbol,
                exchangeId: wsBot.exchangeId,
                direction: 'BOTH',
                accountId: 'default',
                accountType: wsBot.mode === 'LIVE' ? 'REAL' : 'DEMO',
                metrics: {
                    realizedPnL: wsBot.metrics.totalPnL,
                    unrealizedPnL: wsBot.metrics.unrealizedPnL,
                    totalProfit: wsBot.metrics.totalPnL + wsBot.metrics.unrealizedPnL,
                    roi: 0,
                    winRate: wsBot.metrics.winRate,
                    profitFactor: 0,
                    totalTrades: wsBot.metrics.totalTrades,
                    winTrades: 0,
                    lossTrades: 0,
                    maxDrawdown: 0,
                    currentDrawdown: 0,
                    activePositions: 0,
                    openOrders: 0,
                    investedAmount: 0
                },
                configSummary: {},
                createdAt: new Date().toISOString(),
                updatedAt: new Date(wsBot.lastUpdate).toISOString()
            })
    }["useBots.useCallback[convertWSBot]"], []);
    // Fetch bots from API
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[refresh]": async ()=>{
            // Cancel previous request
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
            abortControllerRef.current = new AbortController();
            try {
                setIsLoading(true);
                setError(null);
                const params = new URLSearchParams();
                if (type) params.append('type', type);
                if (status) params.append('status', status);
                if (exchangeId) params.append('exchangeId', exchangeId);
                const response = await fetch(`/api/bots/unified?${params.toString()}`, {
                    signal: abortControllerRef.current.signal
                });
                const data = await response.json();
                if (data.success) {
                    setBots(data.bots || []);
                    setStats(data.stats || null);
                    setLastUpdated(new Date());
                } else {
                    setError(data.error || 'Failed to fetch bots');
                }
            } catch (err) {
                if (err instanceof Error && err.name === 'AbortError') {
                    return; // Ignore abort errors
                }
                console.error('Error fetching bots:', err);
                setError(err instanceof Error ? err.message : 'Failed to fetch bots');
            } finally{
                setIsLoading(false);
            }
        }
    }["useBots.useCallback[refresh]"], [
        type,
        status,
        exchangeId
    ]);
    // Control bot
    const controlBot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[controlBot]": async (botId, botType, action, _options)=>{
            try {
                // Try WebSocket first if connected
                if (wsConnected && socketRef.current) {
                    const actionMap = {
                        'start': 'start_bot',
                        'stop': 'stop_bot',
                        'pause': 'pause_bot',
                        'resume': 'start_bot',
                        'restart': 'stop_bot'
                    };
                    socketRef.current.emit(actionMap[action], {
                        botId
                    });
                    return true;
                }
                // Fallback to HTTP API
                const response = await fetch('/api/bots/unified', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        botId,
                        botType,
                        action
                    })
                });
                const data = await response.json();
                if (data.success) {
                    // Update local state
                    setBots({
                        "useBots.useCallback[controlBot]": (prev)=>prev.map({
                                "useBots.useCallback[controlBot]": (bot)=>bot.id === botId ? {
                                        ...bot,
                                        status: data.bot.status,
                                        isActive: data.bot.isActive
                                    } : bot
                            }["useBots.useCallback[controlBot]"])
                    }["useBots.useCallback[controlBot]"]);
                    return true;
                } else {
                    setError(data.error || `Failed to ${action} bot`);
                    return false;
                }
            } catch (err) {
                console.error(`Error ${action} bot:`, err);
                setError(err instanceof Error ? err.message : `Failed to ${action} bot`);
                return false;
            }
        }
    }["useBots.useCallback[controlBot]"], [
        wsConnected
    ]);
    // Get bot type metadata
    const getBotTypeMetadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[getBotTypeMetadata]": (botType)=>{
            return BOT_TYPE_METADATA[botType];
        }
    }["useBots.useCallback[getBotTypeMetadata]"], []);
    // Filter functions
    const filterByType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[filterByType]": (filterType)=>bots.filter({
                "useBots.useCallback[filterByType]": (bot)=>bot.type === filterType
            }["useBots.useCallback[filterByType]"])
    }["useBots.useCallback[filterByType]"], [
        bots
    ]);
    const filterByStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[filterByStatus]": (filterStatus)=>bots.filter({
                "useBots.useCallback[filterByStatus]": (bot)=>bot.status === filterStatus
            }["useBots.useCallback[filterByStatus]"])
    }["useBots.useCallback[filterByStatus]"], [
        bots
    ]);
    const filterByExchange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBots.useCallback[filterByExchange]": (filterExchange)=>bots.filter({
                "useBots.useCallback[filterByExchange]": (bot)=>bot.exchangeId === filterExchange
            }["useBots.useCallback[filterByExchange]"])
    }["useBots.useCallback[filterByExchange]"], [
        bots
    ]);
    // WebSocket connection effect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBots.useEffect": ()=>{
            if (!enableWebSocket) return;
            // Connect to bot-monitor WebSocket service
            // Using XTransformPort for gateway routing
            const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])('/?XTransformPort=3003', {
                transports: [
                    'websocket',
                    'polling'
                ],
                autoConnect: true,
                reconnection: true,
                reconnectionAttempts: 5,
                reconnectionDelay: 1000
            });
            socketRef.current = socket;
            // Connection handlers
            socket.on('connect', {
                "useBots.useEffect": ()=>{
                    console.log('[Bots] WebSocket connected');
                    setWsConnected(true);
                }
            }["useBots.useEffect"]);
            socket.on('disconnect', {
                "useBots.useEffect": ()=>{
                    console.log('[Bots] WebSocket disconnected');
                    setWsConnected(false);
                }
            }["useBots.useEffect"]);
            socket.on('connect_error', {
                "useBots.useEffect": (err)=>{
                    console.error('[Bots] WebSocket connection error:', err.message);
                    setWsConnected(false);
                }
            }["useBots.useEffect"]);
            // Initial data from WebSocket
            socket.on('initial_data', {
                "useBots.useEffect": (data)=>{
                    if (data.bots && data.bots.length > 0) {
                        const convertedBots = data.bots.map(convertWSBot);
                        setBots(convertedBots);
                        setLastUpdated(new Date());
                        setIsLoading(false);
                        // Calculate stats
                        setStats({
                            totalBots: convertedBots.length,
                            activeBots: convertedBots.filter({
                                "useBots.useEffect": (b)=>b.status === 'RUNNING'
                            }["useBots.useEffect"]).length,
                            pausedBots: convertedBots.filter({
                                "useBots.useEffect": (b)=>b.status === 'PAUSED'
                            }["useBots.useEffect"]).length,
                            stoppedBots: convertedBots.filter({
                                "useBots.useEffect": (b)=>b.status === 'STOPPED'
                            }["useBots.useEffect"]).length,
                            totalInvested: 0,
                            totalPnL: convertedBots.reduce({
                                "useBots.useEffect": (sum, b)=>sum + b.metrics.totalProfit
                            }["useBots.useEffect"], 0)
                        });
                    }
                }
            }["useBots.useEffect"]);
            // Bot status updates
            socket.on('bot_update', {
                "useBots.useEffect": (botData)=>{
                    setBots({
                        "useBots.useEffect": (prev)=>{
                            const existingIndex = prev.findIndex({
                                "useBots.useEffect.existingIndex": (b)=>b.id === botData.id
                            }["useBots.useEffect.existingIndex"]);
                            const convertedBot = convertWSBot(botData);
                            if (existingIndex >= 0) {
                                const updated = [
                                    ...prev
                                ];
                                updated[existingIndex] = convertedBot;
                                return updated;
                            } else {
                                return [
                                    ...prev,
                                    convertedBot
                                ];
                            }
                        }
                    }["useBots.useEffect"]);
                    setLastUpdated(new Date());
                }
            }["useBots.useEffect"]);
            // Bot metrics updates (real-time)
            socket.on('bot_metrics', {
                "useBots.useEffect": (data)=>{
                    setBots({
                        "useBots.useEffect": (prev)=>prev.map({
                                "useBots.useEffect": (bot)=>bot.id === data.botId ? {
                                        ...bot,
                                        metrics: {
                                            ...bot.metrics,
                                            ...data.metrics
                                        },
                                        updatedAt: new Date(data.timestamp).toISOString()
                                    } : bot
                            }["useBots.useEffect"])
                    }["useBots.useEffect"]);
                }
            }["useBots.useEffect"]);
            // Bot events (trades, errors, etc.)
            socket.on('bot_event', {
                "useBots.useEffect": (event)=>{
                    if (event.type === 'status_change') {
                        const statusData = event.data;
                        setBots({
                            "useBots.useEffect": (prev)=>prev.map({
                                    "useBots.useEffect": (bot)=>bot.id === event.botId ? {
                                            ...bot,
                                            status: statusData.status,
                                            isActive: statusData.status === 'RUNNING'
                                        } : bot
                                }["useBots.useEffect"])
                        }["useBots.useEffect"]);
                    }
                    setLastUpdated(new Date());
                }
            }["useBots.useEffect"]);
            return ({
                "useBots.useEffect": ()=>{
                    socket.disconnect();
                    socketRef.current = null;
                }
            })["useBots.useEffect"];
        }
    }["useBots.useEffect"], [
        enableWebSocket,
        convertWSBot
    ]);
    // Initial fetch and auto-refresh (fallback)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBots.useEffect": ()=>{
            // Only use HTTP polling if WebSocket is disabled or not connected
            if (!enableWebSocket || !wsConnected) {
                refresh();
                if (autoRefresh && refreshInterval > 0) {
                    refreshIntervalRef.current = setInterval(refresh, refreshInterval);
                }
            }
            return ({
                "useBots.useEffect": ()=>{
                    if (refreshIntervalRef.current) {
                        clearInterval(refreshIntervalRef.current);
                    }
                    if (abortControllerRef.current) {
                        abortControllerRef.current.abort();
                    }
                }
            })["useBots.useEffect"];
        }
    }["useBots.useEffect"], [
        refresh,
        autoRefresh,
        refreshInterval,
        enableWebSocket,
        wsConnected
    ]);
    // Computed values
    const runningBots = bots.filter((bot)=>bot.status === 'RUNNING');
    const pausedBots = bots.filter((bot)=>bot.status === 'PAUSED');
    const stoppedBots = bots.filter((bot)=>bot.status === 'STOPPED');
    const activeBots = bots.filter((bot)=>bot.isActive);
    return {
        bots,
        stats,
        isLoading,
        error,
        lastUpdated,
        wsConnected,
        refresh,
        controlBot,
        getBotTypeMetadata,
        filterByType,
        filterByStatus,
        filterByExchange,
        activeBots,
        runningBots,
        pausedBots,
        stoppedBots
    };
}
_s(useBots, "gQQYX8OSy/zXRHh6hRBFAq5QAFI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-portfolio-balances.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useBalanceComparison",
    ()=>useBalanceComparison,
    "useExchangeBalance",
    ()=>useExchangeBalance,
    "usePortfolioBalances",
    ()=>usePortfolioBalances,
    "usePortfolioMetrics",
    ()=>usePortfolioMetrics
]);
/**
 * usePortfolioBalances Hook
 * 
 * Production-ready React hook for fetching and managing portfolio balances
 * from multiple exchanges with real-time updates and caching.
 * 
 * Features:
 * - Automatic data fetching on mount
 * - Configurable refresh intervals
 * - Manual refresh capability
 * - Optimistic caching
 * - Error handling with retry
 * - TypeScript type safety
 * 
 * @author CITARION Team
 * @version 1.0.0
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
;
;
// ==================== CONSTANTS ====================
const QUERY_KEY = "portfolio-balances";
const DEFAULT_REFRESH_INTERVAL = 60_000; // 1 minute
const STALE_TIME = 30_000; // 30 seconds
// ==================== HELPER FUNCTIONS ====================
async function fetchBalances(force = false, exchanges, accountType) {
    const params = new URLSearchParams();
    if (force) params.set("force", "true");
    if (exchanges?.length) params.set("exchanges", exchanges.join(","));
    if (accountType) params.set("accountType", accountType);
    const url = `/api/portfolio/balances${params.toString() ? `?${params}` : ""}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to fetch balances: ${response.status}`);
    }
    return response.json();
}
async function refreshBalances(exchanges) {
    const response = await fetch("/api/portfolio/balances", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            exchanges
        })
    });
    if (!response.ok) {
        throw new Error(`Failed to refresh balances: ${response.status}`);
    }
    return response.json();
}
function usePortfolioBalances(options = {}) {
    _s();
    const { enabled = true, refreshInterval = DEFAULT_REFRESH_INTERVAL, exchanges, accountType, onUpdate, onError } = options;
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const refreshIntervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Query for fetching balances
    const { data, isLoading, error, isFetching, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            QUERY_KEY,
            {
                exchanges,
                accountType
            }
        ],
        queryFn: {
            "usePortfolioBalances.useQuery": ()=>fetchBalances(false, exchanges, accountType)
        }["usePortfolioBalances.useQuery"],
        enabled,
        staleTime: STALE_TIME,
        refetchOnWindowFocus: false,
        refetchOnMount: true
    });
    // Mutation for force refresh
    const refreshMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "usePortfolioBalances.useMutation[refreshMutation]": (force)=>fetchBalances(force, exchanges, accountType)
        }["usePortfolioBalances.useMutation[refreshMutation]"],
        onSuccess: {
            "usePortfolioBalances.useMutation[refreshMutation]": (newData)=>{
                queryClient.setQueryData([
                    QUERY_KEY,
                    {
                        exchanges,
                        accountType
                    }
                ], newData);
                onUpdate?.(newData);
            }
        }["usePortfolioBalances.useMutation[refreshMutation]"],
        onError: {
            "usePortfolioBalances.useMutation[refreshMutation]": (err)=>{
                onError?.(err);
            }
        }["usePortfolioBalances.useMutation[refreshMutation]"]
    });
    // Mutation for refreshing specific exchanges
    const refreshExchangesMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "usePortfolioBalances.useMutation[refreshExchangesMutation]": (exchangeList)=>refreshBalances(exchangeList)
        }["usePortfolioBalances.useMutation[refreshExchangesMutation]"],
        onSuccess: {
            "usePortfolioBalances.useMutation[refreshExchangesMutation]": (newData)=>{
                queryClient.setQueryData([
                    QUERY_KEY,
                    {
                        exchanges,
                        accountType
                    }
                ], newData);
                onUpdate?.(newData);
            }
        }["usePortfolioBalances.useMutation[refreshExchangesMutation]"],
        onError: {
            "usePortfolioBalances.useMutation[refreshExchangesMutation]": (err)=>{
                onError?.(err);
            }
        }["usePortfolioBalances.useMutation[refreshExchangesMutation]"]
    });
    // Auto-refresh interval
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePortfolioBalances.useEffect": ()=>{
            if (!enabled || refreshInterval <= 0) return;
            refreshIntervalRef.current = setInterval({
                "usePortfolioBalances.useEffect": ()=>{
                    refetch();
                }
            }["usePortfolioBalances.useEffect"], refreshInterval);
            return ({
                "usePortfolioBalances.useEffect": ()=>{
                    if (refreshIntervalRef.current) {
                        clearInterval(refreshIntervalRef.current);
                    }
                }
            })["usePortfolioBalances.useEffect"];
        }
    }["usePortfolioBalances.useEffect"], [
        enabled,
        refreshInterval,
        refetch
    ]);
    // Callbacks
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[refresh]": async ()=>{
            await refetch();
        }
    }["usePortfolioBalances.useCallback[refresh]"], [
        refetch
    ]);
    const forceRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[forceRefresh]": async ()=>{
            await refreshMutation.mutateAsync(true);
        }
    }["usePortfolioBalances.useCallback[forceRefresh]"], [
        refreshMutation
    ]);
    const refreshExchangesCallback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[refreshExchangesCallback]": async (exchangeList)=>{
            await refreshExchangesMutation.mutateAsync(exchangeList);
        }
    }["usePortfolioBalances.useCallback[refreshExchangesCallback]"], [
        refreshExchangesMutation
    ]);
    // Computed values
    const balances = data?.balances ?? [];
    const summary = data?.summary ?? null;
    const isCached = data?.cached ?? false;
    const lastUpdated = data?.timestamp ? new Date(data.timestamp) : null;
    const connectedCount = summary?.connectedExchanges ?? 0;
    const errorCount = summary?.errorExchanges ?? 0;
    const totalBalance = summary?.totalBalanceUSDT ?? 0;
    const totalPnL = summary?.totalUnrealizedPnl ?? 0;
    // Helper functions
    const getExchangeBalance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[getExchangeBalance]": (exchange)=>{
            return balances.find({
                "usePortfolioBalances.useCallback[getExchangeBalance]": (b)=>b.exchange === exchange
            }["usePortfolioBalances.useCallback[getExchangeBalance]"]);
        }
    }["usePortfolioBalances.useCallback[getExchangeBalance]"], [
        balances
    ]);
    const getAllAssets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[getAllAssets]": ()=>{
            return balances.flatMap({
                "usePortfolioBalances.useCallback[getAllAssets]": (b)=>b.assets
            }["usePortfolioBalances.useCallback[getAllAssets]"]);
        }
    }["usePortfolioBalances.useCallback[getAllAssets]"], [
        balances
    ]);
    const getAggregatedAssets = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePortfolioBalances.useCallback[getAggregatedAssets]": ()=>{
            const aggregated = new Map();
            for (const balance of balances){
                for (const asset of balance.assets){
                    const existing = aggregated.get(asset.symbol);
                    if (existing) {
                        existing.total += asset.total;
                        existing.valueUSDT += asset.valueUSDT;
                    } else {
                        aggregated.set(asset.symbol, {
                            total: asset.total,
                            valueUSDT: asset.valueUSDT
                        });
                    }
                }
            }
            return aggregated;
        }
    }["usePortfolioBalances.useCallback[getAggregatedAssets]"], [
        balances
    ]);
    return {
        balances,
        summary,
        isLoading,
        error: error,
        isCached,
        lastUpdated,
        refresh,
        forceRefresh,
        refreshExchanges: refreshExchangesCallback,
        isRefreshing: isFetching || refreshMutation.isPending || refreshExchangesMutation.isPending,
        connectedCount,
        errorCount,
        totalBalance,
        totalPnL,
        getExchangeBalance,
        getAllAssets,
        getAggregatedAssets
    };
}
_s(usePortfolioBalances, "phgXV5pm+4DKGPuQhPOXWup1mP4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
function useExchangeBalance(exchange, options) {
    _s1();
    const { balances, isLoading, error, refresh } = usePortfolioBalances({
        ...options,
        exchanges: [
            exchange
        ]
    });
    return {
        balance: balances.find((b)=>b.exchange === exchange),
        isLoading,
        error,
        refresh
    };
}
_s1(useExchangeBalance, "o9FgCuSLyln743/AqYQCgCTq7wQ=", false, function() {
    return [
        usePortfolioBalances
    ];
});
function usePortfolioMetrics() {
    _s2();
    const { summary, getAllAssets, isLoading } = usePortfolioBalances();
    const assets = getAllAssets();
    return {
        totalBalance: summary?.totalBalanceUSDT ?? 0,
        totalPnL: summary?.totalUnrealizedPnl ?? 0,
        totalAssets: assets.length,
        winRate: 0,
        isLoading
    };
}
_s2(usePortfolioMetrics, "0ErD0JGDJkdjnS/elbPdOJtlgMk=", false, function() {
    return [
        usePortfolioBalances
    ];
});
function useBalanceComparison() {
    _s3();
    const { balances, isLoading } = usePortfolioBalances();
    const demoBalance = balances.filter((b)=>b.accountType === "DEMO").reduce((sum, b)=>sum + b.totalBalanceUSDT, 0);
    const realBalance = balances.filter((b)=>b.accountType === "REAL").reduce((sum, b)=>sum + b.totalBalanceUSDT, 0);
    const totalBalance = demoBalance + realBalance;
    return {
        demoBalance,
        realBalance,
        totalBalance,
        demoPercent: totalBalance > 0 ? demoBalance / totalBalance * 100 : 0,
        isLoading
    };
}
_s3(useBalanceComparison, "ICQo6OADFq5d4pQG/hKdvAakKkE=", false, function() {
    return [
        usePortfolioBalances
    ];
});
const __TURBOPACK__default__export__ = usePortfolioBalances;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_e462dd63._.js.map