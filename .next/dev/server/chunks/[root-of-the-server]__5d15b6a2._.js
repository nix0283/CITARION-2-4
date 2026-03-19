module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const db = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]();
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = db;
}),
"[project]/src/lib/funding.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EXCHANGE_FUNDING_CONFIGS",
    ()=>EXCHANGE_FUNDING_CONFIGS,
    "calculateFundingAnalytics",
    ()=>calculateFundingAnalytics,
    "calculateFundingPayment",
    ()=>calculateFundingPayment,
    "calculateFundingROI",
    ()=>calculateFundingROI,
    "calculateFundingStats",
    ()=>calculateFundingStats,
    "calculateHeatLevel",
    ()=>calculateHeatLevel,
    "calculatePnLWithFunding",
    ()=>calculatePnLWithFunding,
    "calculateTotalFunding",
    ()=>calculateTotalFunding,
    "fetchFundingRateHistory",
    ()=>fetchFundingRateHistory,
    "fetchOpenInterest",
    ()=>fetchOpenInterest,
    "generateFundingHeatmap",
    ()=>generateFundingHeatmap,
    "getFundingRateWebSocket",
    ()=>getFundingRateWebSocket,
    "getNextFundingTime",
    ()=>getNextFundingTime,
    "shouldSettleFunding",
    ()=>shouldSettleFunding
]);
/**
 * Funding Rate Module for CITARION
 * 
 * Implements:
 * - Real-time funding rate via WebSocket (Binance, Bybit, OKX)
 * - Historical funding rate via REST API
 * - Funding rate calculation for PnL
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
const EXCHANGE_FUNDING_CONFIGS = {
    binance: {
        name: "Binance",
        wsUrl: "wss://fstream.binance.com/ws",
        restUrl: "https://fapi.binance.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.toLowerCase(),
        wsSubscribe: (symbol)=>JSON.stringify({
                method: "SUBSCRIBE",
                params: [
                    `${symbol.toLowerCase()}@markPrice`
                ],
                id: Date.now()
            }),
        parseWsMessage: (data)=>{
            const msg = data;
            if (msg.e !== "markPriceUpdate" || !msg.s) return null;
            return {
                symbol: msg.s,
                exchange: "binance",
                fundingRate: parseFloat(msg.r || "0"),
                fundingTime: new Date(msg.T || Date.now()),
                markPrice: parseFloat(msg.p || "0"),
                indexPrice: parseFloat(msg.i || "0"),
                timestamp: new Date()
            };
        },
        getHistoryUrl: (symbol, limit)=>`https://fapi.binance.com/fapi/v1/fundingRate?symbol=${symbol}&limit=${limit}`
    },
    bybit: {
        name: "Bybit",
        wsUrl: "wss://stream.bybit.com/v5/public/linear",
        restUrl: "https://api.bybit.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        wsSubscribe: (symbol)=>JSON.stringify({
                op: "subscribe",
                args: [
                    `tickers.${symbol}`
                ]
            }),
        parseWsMessage: (data)=>{
            const msg = data;
            if (!msg.topic?.includes("tickers") || !msg.data) return null;
            const d = msg.data;
            return {
                symbol: d.symbol || "",
                exchange: "bybit",
                fundingRate: parseFloat(d.fundingRate || "0"),
                fundingTime: new Date(parseInt(d.nextFundingTime || "0")),
                markPrice: parseFloat(d.markPrice || "0"),
                indexPrice: parseFloat(d.indexPrice || "0"),
                timestamp: new Date()
            };
        },
        getHistoryUrl: (symbol, limit)=>`https://api.bybit.com/v5/market/funding/history?category=linear&symbol=${symbol}&limit=${limit}`
    },
    okx: {
        name: "OKX",
        wsUrl: "wss://ws.okx.com:8443/ws/v5/public",
        restUrl: "https://www.okx.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USDT-SWAP"),
        wsSubscribe: (symbol)=>JSON.stringify({
                op: "subscribe",
                args: [
                    {
                        channel: "funding-rate",
                        instId: symbol.replace("USDT", "-USDT-SWAP")
                    }
                ]
            }),
        parseWsMessage: (data)=>{
            const msg = data;
            if (msg.arg?.channel !== "funding-rate" || !msg.data?.[0]) return null;
            const d = msg.data[0];
            const symbol = msg.arg.instId.replace("-USDT-SWAP", "USDT");
            return {
                symbol,
                exchange: "okx",
                fundingRate: parseFloat(d.fundingRate || "0"),
                fundingTime: new Date(parseInt(d.fundingTime || "0")),
                markPrice: parseFloat(d.markPx || "0"),
                indexPrice: parseFloat(d.idxPx || "0"),
                timestamp: new Date()
            };
        },
        getHistoryUrl: (symbol, limit)=>`https://www.okx.com/api/v5/public/funding-rate-history?instId=${symbol.replace("USDT", "-USDT-SWAP")}&limit=${limit}`
    },
    bitget: {
        name: "Bitget",
        wsUrl: "wss://ws.bitget.com/v2/ws/public",
        restUrl: "https://api.bitget.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        wsSubscribe: (symbol)=>JSON.stringify({
                op: "subscribe",
                args: [
                    {
                        instType: "USDT-FUTURES",
                        channel: "ticker",
                        instId: symbol.toUpperCase()
                    }
                ]
            }),
        parseWsMessage: (data)=>{
            // Bitget sends funding rate in ticker channel
            const msg = data;
            if (msg.arg?.channel !== "ticker" || !msg.data?.[0]) return null;
            const d = msg.data[0];
            return {
                symbol: msg.arg.instId || "",
                exchange: "bitget",
                fundingRate: parseFloat(d.fundingRate || "0"),
                fundingTime: d.ts ? new Date(parseInt(d.ts)) : new Date(),
                markPrice: parseFloat(d.markPrice || d.lastPr || "0"),
                timestamp: new Date()
            };
        },
        // Bitget returns funding rate in ticker endpoint, not separate funding endpoint
        getHistoryUrl: (symbol, _limit)=>`https://api.bitget.com/api/v2/mix/market/ticker?productType=USDT-FUTURES&symbol=${symbol.toUpperCase()}`
    },
    kucoin: {
        name: "KuCoin",
        wsUrl: "wss://ws-api.kucoin.com",
        restUrl: "https://api-futures.kucoin.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        // KuCoin requires getting a token first via REST, so we'll use REST polling primarily
        wsSubscribe: (_symbol)=>JSON.stringify({
                id: Date.now(),
                type: "subscribe",
                topic: "/contract/fundingRate"
            }),
        parseWsMessage: (data)=>{
            const msg = data;
            if (msg.subject !== "fundingRate.tick" || !msg.data) return null;
            const d = msg.data;
            return {
                symbol: d.symbol || "",
                exchange: "kucoin",
                fundingRate: parseFloat(d.fundingRate || "0"),
                fundingTime: new Date(d.timestamp || Date.now()),
                markPrice: parseFloat(d.markPrice || "0"),
                indexPrice: parseFloat(d.indexPrice || "0"),
                timestamp: new Date()
            };
        },
        getHistoryUrl: (symbol, limit)=>`https://api-futures.kucoin.com/api/v1/funding-history?symbol=${symbol.toUpperCase()}&maxCount=${limit}`
    },
    bingx: {
        name: "BingX",
        wsUrl: "wss://open-api-swap.bingx.com/ws",
        restUrl: "https://open-api.bingx.com",
        fundingInterval: 8,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USDT"),
        wsSubscribe: (symbol)=>JSON.stringify({
                id: Date.now(),
                reqType: "sub",
                dataType: `${symbol.replace("USDT", "-USDT")}@fundingRate`
            }),
        parseWsMessage: (data)=>{
            const msg = data;
            if (!msg.dataType?.includes("fundingRate") || !msg.data) return null;
            const d = msg.data;
            return {
                symbol: d.symbol?.replace("-USDT", "USDT") || "",
                exchange: "bingx",
                fundingRate: parseFloat(d.fundingRate || "0"),
                fundingTime: new Date(d.fundingTime || Date.now()),
                markPrice: parseFloat(d.markPrice || "0"),
                timestamp: new Date()
            };
        },
        getHistoryUrl: (symbol, _limit)=>`https://open-api.bingx.com/openApi/swap/v2/quote/fundingRate?symbol=${symbol.replace("USDT", "-USDT")}`
    }
};
class FundingRateWebSocket {
    sockets = new Map();
    subscribers = new Set();
    fundingRates = new Map();
    symbols = [];
    constructor(symbols = [
        "BTCUSDT",
        "ETHUSDT",
        "SOLUSDT"
    ]){
        this.symbols = symbols;
    }
    connect(exchange = "binance") {
        const config = EXCHANGE_FUNDING_CONFIGS[exchange];
        const key = `${exchange}-funding`;
        if (this.sockets.has(key) && this.sockets.get(key)?.readyState === WebSocket.OPEN) {
            return;
        }
        try {
            const ws = new WebSocket(config.wsUrl);
            ws.onopen = ()=>{
                console.log(`[Funding] ${config.name} WebSocket connected`);
                // Subscribe to symbols
                this.symbols.forEach((symbol)=>{
                    const formattedSymbol = config.formatSymbol(symbol);
                    ws.send(config.wsSubscribe(formattedSymbol));
                });
            };
            ws.onmessage = (event)=>{
                try {
                    const data = JSON.parse(event.data);
                    // Handle ping/pong
                    if (data.ping || data.op === "ping") {
                        ws.send(JSON.stringify({
                            pong: data.ping || Date.now()
                        }));
                        return;
                    }
                    const fundingRate = config.parseWsMessage(data);
                    if (fundingRate) {
                        this.updateFundingRate(fundingRate);
                    }
                } catch (e) {
                // Ignore parse errors
                }
            };
            ws.onclose = ()=>{
                console.log(`[Funding] ${config.name} WebSocket disconnected`);
                this.sockets.delete(key);
                // Reconnect after 5 seconds
                setTimeout(()=>this.connect(exchange), 5000);
            };
            ws.onerror = (error)=>{
                console.error(`[Funding] ${config.name} WebSocket error:`, error);
            };
            this.sockets.set(key, ws);
        } catch (error) {
            console.error(`[Funding] Failed to connect to ${config.name}:`, error);
        }
    }
    updateFundingRate(data) {
        const key = `${data.exchange}-${data.symbol}`;
        this.fundingRates.set(key, data);
        // Notify subscribers
        this.subscribers.forEach((callback)=>callback(data));
        // Store in database
        this.storeFundingRate(data).catch(console.error);
    }
    async storeFundingRate(data) {
        try {
            // Store in FundingRateHistory table for proper tracking
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].fundingRateHistory.create({
                data: {
                    symbol: data.symbol,
                    exchange: data.exchange,
                    fundingRate: data.fundingRate,
                    fundingTime: data.fundingTime,
                    markPrice: data.markPrice,
                    indexPrice: data.indexPrice
                }
            });
        } catch (error) {
        // Ignore duplicate errors - funding rate already stored
        }
    }
    subscribe(callback) {
        this.subscribers.add(callback);
        return ()=>this.subscribers.delete(callback);
    }
    getFundingRate(symbol, exchange = "binance") {
        return this.fundingRates.get(`${exchange}-${symbol}`);
    }
    getAllFundingRates() {
        return Array.from(this.fundingRates.values());
    }
    disconnect() {
        this.sockets.forEach((ws)=>ws.close());
        this.sockets.clear();
    }
    setSymbols(symbols) {
        this.symbols = symbols;
        // Reconnect with new symbols
        this.disconnect();
        this.connect("binance");
    }
}
// Singleton instance
let fundingWsInstance = null;
function getFundingRateWebSocket(symbols) {
    if (!fundingWsInstance) {
        fundingWsInstance = new FundingRateWebSocket(symbols);
    }
    return fundingWsInstance;
}
async function fetchFundingRateHistory(symbol, exchange = "binance", limit = 100) {
    const config = EXCHANGE_FUNDING_CONFIGS[exchange];
    try {
        const url = config.getHistoryUrl(symbol, limit);
        const response = await fetch(url);
        const data = await response.json();
        // Parse based on exchange
        switch(exchange){
            case "binance":
                // Binance returns array directly
                return data.map((item)=>({
                        symbol: item.symbol,
                        exchange: "binance",
                        fundingRate: parseFloat(item.fundingRate),
                        fundingTime: new Date(item.fundingTime),
                        markPrice: item.markPrice ? parseFloat(item.markPrice) : undefined
                    }));
            case "bybit":
                // Bybit returns { result: { list: [...] } }
                const bybitData = data;
                return (bybitData.result?.list || []).map((item)=>({
                        symbol: item.symbol,
                        exchange: "bybit",
                        fundingRate: parseFloat(item.fundingRate),
                        fundingTime: new Date(parseInt(item.fundingRateTimestamp))
                    }));
            case "okx":
                // OKX returns { data: [...] }
                const okxData = data;
                return (okxData.data || []).map((item)=>({
                        symbol: item.instId.replace("-USDT-SWAP", "USDT"),
                        exchange: "okx",
                        fundingRate: parseFloat(item.fundingRate),
                        fundingTime: new Date(parseInt(item.fundingTime))
                    }));
            case "bitget":
                // Bitget returns funding rate in ticker endpoint
                const bitgetData = data;
                const bitgetItem = bitgetData.data?.[0];
                if (bitgetItem) {
                    return [
                        {
                            symbol: symbol,
                            exchange: "bitget",
                            fundingRate: parseFloat(bitgetItem.fundingRate || "0"),
                            fundingTime: bitgetItem.ts ? new Date(parseInt(bitgetItem.ts)) : new Date(),
                            markPrice: bitgetItem.markPrice ? parseFloat(bitgetItem.markPrice) : undefined
                        }
                    ];
                }
                return [];
            case "kucoin":
                // KuCoin returns { data: { dataList: [...] } }
                const kucoinData = data;
                return (kucoinData.data?.dataList || []).map((item)=>({
                        symbol: item.symbol,
                        exchange: "kucoin",
                        fundingRate: parseFloat(item.fundingRate),
                        fundingTime: new Date(item.timepoint)
                    }));
            case "bingx":
                // BingX returns { code: 0, data: [...] }
                const bingxData = data;
                return (bingxData.data || []).map((item)=>({
                        symbol: item.symbol.replace("-USDT", "USDT"),
                        exchange: "bingx",
                        fundingRate: parseFloat(item.fundingRate),
                        fundingTime: new Date(item.fundingTime),
                        markPrice: item.markPrice ? parseFloat(item.markPrice) : undefined
                    }));
            default:
                return [];
        }
    } catch (error) {
        console.error(`[Funding] Failed to fetch history for ${symbol}:`, error);
        return [];
    }
}
function calculateFundingPayment(positionSize, fundingRate, direction) {
    // Base funding payment
    const basePayment = positionSize * fundingRate;
    // LONG pays when funding is positive, receives when negative
    // SHORT receives when funding is positive, pays when negative
    return direction === "LONG" ? -basePayment : basePayment;
}
function calculateTotalFunding(positionSize, fundingRates, direction) {
    let totalFunding = 0;
    for (const rate of fundingRates){
        totalFunding += calculateFundingPayment(positionSize, rate, direction);
    }
    return {
        totalFunding,
        fundingCount: fundingRates.length
    };
}
function shouldSettleFunding(lastSettlement, now = new Date()) {
    const hoursSinceLastSettlement = (now.getTime() - lastSettlement.getTime()) / (1000 * 60 * 60);
    return hoursSinceLastSettlement >= 8;
}
function getNextFundingTime() {
    const now = new Date();
    const hours = now.getUTCHours();
    let nextHour;
    if (hours < 8) {
        nextHour = 8;
    } else if (hours < 16) {
        nextHour = 16;
    } else {
        nextHour = 24; // Next day 00:00 UTC
    }
    const next = new Date(now);
    next.setUTCHours(nextHour, 0, 0, 0);
    if (nextHour === 24) {
        next.setUTCDate(next.getUTCDate() + 1);
        next.setUTCHours(0, 0, 0, 0);
    }
    return next;
}
function calculatePnLWithFunding(params) {
    const { entryPrice, currentPrice, quantity, direction, leverage, openFee, fundingPayments, closeFee = 0 } = params;
    // Calculate unrealized PnL
    const positionValue = quantity * entryPrice;
    let pricePnL;
    if (direction === "LONG") {
        pricePnL = (currentPrice - entryPrice) * quantity;
    } else {
        pricePnL = (entryPrice - currentPrice) * quantity;
    }
    // Calculate funding
    const totalFundingReceived = fundingPayments.filter((p)=>p > 0).reduce((a, b)=>a + b, 0);
    const totalFundingPaid = Math.abs(fundingPayments.filter((p)=>p < 0).reduce((a, b)=>a + b, 0));
    const netFunding = totalFundingReceived - totalFundingPaid;
    // Total fees
    const totalFees = openFee + closeFee;
    // Net PnL
    const netPnL = pricePnL + netFunding - totalFees;
    return {
        unrealizedPnL: pricePnL,
        realizedPnL: 0,
        totalFundingPaid,
        totalFundingReceived,
        netFunding,
        totalFees,
        netPnL
    };
}
function calculateHeatLevel(data) {
    let score = 0;
    const breakdown = {};
    // 1. Funding rate contribution (annualized)
    const annualizedRate = Math.abs(data.fundingRate) * 3 * 365; // 3 fundings per day
    if (annualizedRate > 2.0) {
        score += 4;
        breakdown.fundingRate = 4;
    } else if (annualizedRate > 1.0) {
        score += 3;
        breakdown.fundingRate = 3;
    } else if (annualizedRate > 0.5) {
        score += 2;
        breakdown.fundingRate = 2;
    } else if (annualizedRate > 0.1) {
        score += 1;
        breakdown.fundingRate = 1;
    } else {
        breakdown.fundingRate = 0;
    }
    // 2. Open interest spike detection
    if (data.openInterestUsd) {
        if (data.openInterestUsd > 1e10) {
            score += 3;
            breakdown.openInterest = 3;
        } else if (data.openInterestUsd > 5e9) {
            score += 2;
            breakdown.openInterest = 2;
        } else if (data.openInterestUsd > 1e9) {
            score += 1;
            breakdown.openInterest = 1;
        } else {
            breakdown.openInterest = 0;
        }
    }
    // 3. Volume ratio (liquidity pressure)
    if (data.volume24h && data.openInterestUsd) {
        const volumeRatio = data.volume24h / data.openInterestUsd;
        if (volumeRatio > 0.5) {
            score += 2;
            breakdown.volumeRatio = 2;
        } else if (volumeRatio > 0.3) {
            score += 1;
            breakdown.volumeRatio = 1;
        } else {
            breakdown.volumeRatio = 0;
        }
    }
    // 4. Price deviation (mark vs index)
    if (data.markPrice && data.indexPrice && data.indexPrice > 0) {
        const deviation = Math.abs(data.markPrice - data.indexPrice) / data.indexPrice;
        if (deviation > 0.01) {
            score += 2;
            breakdown.priceDeviation = 2;
        } else if (deviation > 0.005) {
            score += 1;
            breakdown.priceDeviation = 1;
        } else {
            breakdown.priceDeviation = 0;
        }
    }
    // Determine heat level
    let level;
    if (score >= 9) {
        level = "critical";
    } else if (score >= 6) {
        level = "high";
    } else if (score >= 3) {
        level = "medium";
    } else {
        level = "low";
    }
    return {
        level,
        score,
        breakdown
    };
}
function calculateFundingROI(fundingRate, days, fundingsPerDay = 3) {
    const totalFundings = fundingsPerDay * days;
    const roi = fundingRate * totalFundings * 100;
    return roi;
}
function calculateFundingAnalytics(data) {
    // Calculate annualized rate
    const annualizedRate = data.fundingRate * 3 * 365;
    // Calculate hours until next funding
    const now = new Date();
    const hoursUntilNextFunding = Math.max(0, (data.fundingTime.getTime() - now.getTime()) / (1000 * 60 * 60));
    // Calculate heat level
    const { level: heatLevel, score: heatScore } = calculateHeatLevel({
        fundingRate: data.fundingRate,
        openInterestUsd: data.openInterestUsd,
        markPrice: data.markPrice,
        indexPrice: data.indexPrice,
        volume24h: data.volume24h
    });
    // Calculate ROI estimates
    const roiEstimate = {
        daily: calculateFundingROI(data.fundingRate, 1),
        weekly: calculateFundingROI(data.fundingRate, 7),
        monthly: calculateFundingROI(data.fundingRate, 30)
    };
    // Generate recommendation
    let recommendation;
    if (heatLevel === "critical") {
        recommendation = data.fundingRate > 0 ? "⚠️ EXTREME: Consider reducing LONG positions. Funding costs are very high." : "⚠️ EXTREME: Consider reducing SHORT positions. Funding costs are very high.";
    } else if (heatLevel === "high") {
        recommendation = data.fundingRate > 0 ? "🔴 HIGH: LONG positions paying premium. Consider taking profits." : "🔴 HIGH: SHORT positions paying premium. Consider taking profits.";
    } else if (heatLevel === "medium") {
        recommendation = data.fundingRate > 0 ? "🟡 MODERATE: Funding is slightly elevated. Monitor positions." : "🟡 MODERATE: Funding is slightly negative. Monitor positions.";
    } else {
        recommendation = "🟢 NORMAL: Funding rates are within normal range.";
    }
    return {
        symbol: data.symbol,
        exchange: data.exchange,
        currentRate: data.fundingRate,
        annualizedRate,
        nextFundingTime: data.fundingTime,
        hoursUntilNextFunding,
        markPrice: data.markPrice,
        indexPrice: data.indexPrice,
        openInterestUsd: data.openInterestUsd,
        heatLevel,
        heatScore,
        roiEstimate,
        recommendation
    };
}
async function fetchOpenInterest(symbol, exchange = "binance") {
    const urls = {
        binance: `https://fapi.binance.com/fapi/v1/openInterest?symbol=${symbol}`,
        bybit: `https://api.bybit.com/v5/market/open-interest?category=linear&symbol=${symbol}`,
        okx: `https://www.okx.com/api/v5/public/open-interest?instId=${symbol.replace("USDT", "-USDT-SWAP")}`,
        bitget: `https://api.bitget.com/api/v2/mix/market/open-interest?productType=USDT-FUTURES&symbol=${symbol}`,
        kucoin: `https://api-futures.kucoin.com/api/v1/openInterest?symbol=${symbol}`,
        bingx: `https://open-api.bingx.com/openApi/swap/v2/quote/openInterest?symbol=${symbol.replace("USDT", "-USDT")}`
    };
    try {
        const url = urls[exchange];
        const response = await fetch(url);
        const data = await response.json();
        switch(exchange){
            case "binance":
                {
                    const binanceData = data;
                    return {
                        symbol: binanceData.symbol,
                        exchange: "binance",
                        openInterest: parseFloat(binanceData.openInterest),
                        openInterestUsd: parseFloat(binanceData.openInterest),
                        timestamp: new Date(binanceData.time)
                    };
                }
            case "bybit":
                {
                    const bybitData = data;
                    if (bybitData.result?.openInterest) {
                        return {
                            symbol,
                            exchange: "bybit",
                            openInterest: parseFloat(bybitData.result.openInterest),
                            openInterestUsd: parseFloat(bybitData.result.openInterest),
                            timestamp: new Date(bybitData.result.timestamp || Date.now())
                        };
                    }
                    return null;
                }
            case "okx":
                {
                    const okxData = data;
                    if (okxData.data?.[0]) {
                        const item = okxData.data[0];
                        return {
                            symbol: symbol,
                            exchange: "okx",
                            openInterest: parseFloat(item.oi),
                            openInterestUsd: parseFloat(item.oiCcy),
                            timestamp: new Date(parseInt(item.ts))
                        };
                    }
                    return null;
                }
            case "bitget":
                {
                    const bitgetData = data;
                    if (bitgetData.data?.[0]) {
                        const item = bitgetData.data[0];
                        return {
                            symbol,
                            exchange: "bitget",
                            openInterest: parseFloat(item.openInterest),
                            openInterestUsd: parseFloat(item.openInterest),
                            timestamp: new Date(parseInt(item.ts))
                        };
                    }
                    return null;
                }
            case "kucoin":
                {
                    const kucoinData = data;
                    if (kucoinData.data) {
                        return {
                            symbol,
                            exchange: "kucoin",
                            openInterest: parseFloat(kucoinData.data.openInterest),
                            openInterestUsd: parseFloat(kucoinData.data.openInterest),
                            timestamp: new Date(kucoinData.data.timestamp)
                        };
                    }
                    return null;
                }
            case "bingx":
                {
                    const bingxData = data;
                    if (bingxData.data) {
                        return {
                            symbol,
                            exchange: "bingx",
                            openInterest: parseFloat(bingxData.data.openInterest),
                            openInterestUsd: parseFloat(bingxData.data.openInterest),
                            timestamp: new Date(bingxData.data.timestamp)
                        };
                    }
                    return null;
                }
            default:
                return null;
        }
    } catch (error) {
        console.error(`[Funding] Failed to fetch open interest for ${symbol} on ${exchange}:`, error);
        return null;
    }
}
function calculateFundingStats(rates) {
    if (rates.length === 0) {
        return {
            avgRate: 0,
            minRate: 0,
            maxRate: 0,
            totalFundings: 0,
            avgAnnualized: 0,
            trend: "stable"
        };
    }
    const fundingRates = rates.map((r)=>r.fundingRate);
    const avgRate = fundingRates.reduce((a, b)=>a + b, 0) / fundingRates.length;
    const minRate = Math.min(...fundingRates);
    const maxRate = Math.max(...fundingRates);
    // Calculate trend (compare first half vs second half)
    const halfIndex = Math.floor(rates.length / 2);
    const recentRates = fundingRates.slice(0, halfIndex);
    const olderRates = fundingRates.slice(halfIndex);
    const recentAvg = recentRates.reduce((a, b)=>a + b, 0) / recentRates.length;
    const olderAvg = olderRates.reduce((a, b)=>a + b, 0) / olderRates.length;
    let trend;
    const changePercent = Math.abs((recentAvg - olderAvg) / (olderAvg || 1));
    if (changePercent > 0.1) {
        trend = recentAvg > olderAvg ? "increasing" : "decreasing";
    } else {
        trend = "stable";
    }
    return {
        avgRate,
        minRate,
        maxRate,
        totalFundings: rates.length,
        avgAnnualized: avgRate * 3 * 365,
        trend
    };
}
function generateFundingHeatmap(rates) {
    const heatmap = new Map();
    for (const item of rates){
        const { level } = calculateHeatLevel({
            fundingRate: item.rate
        });
        const colors = {
            low: "#22c55e",
            medium: "#eab308",
            high: "#f97316",
            critical: "#ef4444"
        };
        heatmap.set(`${item.exchange}-${item.symbol}`, {
            level,
            color: colors[level]
        });
    }
    return heatmap;
}
;
}),
"[project]/src/app/api/funding/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Funding Rate API Endpoint - Production Ready
 *
 * Features:
 * - Real-time funding rates from WebSocket
 * - Historical funding rate data
 * - Open Interest tracking
 * - Heat level analytics
 * - ROI calculations
 *
 * GET /api/funding - Get current funding rates
 * GET /api/funding?history=true - Get funding rate history
 * GET /api/funding?analytics=true - Get full funding analytics
 * GET /api/funding?stats=true - Get funding statistics
 * GET /api/funding?heatmap=true - Get funding heatmap
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/funding.ts [app-route] (ecmascript)");
;
;
;
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');
    const exchange = searchParams.get('exchange') || 'binance';
    const history = searchParams.get('history');
    const analytics = searchParams.get('analytics');
    const stats = searchParams.get('stats');
    const heatmap = searchParams.get('heatmap');
    const limit = parseInt(searchParams.get('limit') || '50');
    const days = parseInt(searchParams.get('days') || '7');
    try {
        // ========================================
        // HISTORY MODE: Get historical funding rates
        // ========================================
        if (history === 'true') {
            const historyData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].fundingRateHistory.findMany({
                where: symbol ? {
                    symbol
                } : undefined,
                orderBy: {
                    fundingTime: 'desc'
                },
                take: limit
            });
            // Calculate stats
            const statsResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingStats"])(historyData.map((h)=>({
                    symbol: h.symbol,
                    exchange: h.exchange,
                    fundingRate: h.fundingRate,
                    fundingTime: h.fundingTime,
                    markPrice: h.markPrice || undefined
                })));
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                history: historyData,
                stats: statsResult,
                count: historyData.length
            });
        }
        // ========================================
        // STATS MODE: Get funding statistics for symbol
        // ========================================
        if (stats === 'true') {
            if (!symbol) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: 'Symbol parameter required for stats'
                }, {
                    status: 400
                });
            }
            const historyData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].fundingRateHistory.findMany({
                where: {
                    symbol
                },
                orderBy: {
                    fundingTime: 'desc'
                },
                take: limit
            });
            const statsResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingStats"])(historyData.map((h)=>({
                    symbol: h.symbol,
                    exchange: h.exchange,
                    fundingRate: h.fundingRate,
                    fundingTime: h.fundingTime,
                    markPrice: h.markPrice || undefined
                })));
            // Calculate ROI projections
            const roiProjections = {
                daily: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(statsResult.avgRate, 1),
                weekly: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(statsResult.avgRate, 7),
                monthly: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(statsResult.avgRate, 30)
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                symbol,
                stats: statsResult,
                roiProjections,
                dataPoints: historyData.length
            });
        }
        // ========================================
        // HEATMAP MODE: Get funding heatmap
        // ========================================
        if (heatmap === 'true') {
            const fundingWs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFundingRateWebSocket"])();
            const currentRates = fundingWs.getAllFundingRates();
            const heatmapData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateFundingHeatmap"])(currentRates.map((r)=>({
                    symbol: r.symbol,
                    rate: r.fundingRate,
                    exchange: r.exchange
                })));
            // Convert Map to array for JSON response
            const heatmapArray = Array.from(heatmapData.entries()).map(([key, value])=>({
                    key,
                    ...value
                }));
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                heatmap: heatmapArray,
                count: heatmapArray.length
            });
        }
        // ========================================
        // ANALYTICS MODE: Full funding analytics
        // ========================================
        if (analytics === 'true') {
            // Get current rates from WebSocket
            const fundingWs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFundingRateWebSocket"])();
            const currentRates = fundingWs.getAllFundingRates();
            // Filter by symbol/exchange if provided
            let filteredRates = currentRates;
            if (symbol) {
                filteredRates = filteredRates.filter((r)=>r.symbol === symbol);
            }
            if ("TURBOPACK compile-time truthy", 1) {
                filteredRates = filteredRates.filter((r)=>r.exchange === exchange);
            }
            // Build analytics for each rate
            const analyticsResults = [];
            for (const rate of filteredRates.slice(0, limit)){
                try {
                    // Fetch open interest
                    const oiData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchOpenInterest"])(rate.symbol, rate.exchange);
                    // Calculate comprehensive analytics
                    const analyticsData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingAnalytics"])({
                        symbol: rate.symbol,
                        exchange: rate.exchange,
                        fundingRate: rate.fundingRate,
                        fundingTime: rate.fundingTime,
                        markPrice: rate.markPrice || 0,
                        indexPrice: rate.indexPrice || rate.markPrice || 0,
                        openInterestUsd: oiData?.openInterestUsd
                    });
                    analyticsResults.push(analyticsData);
                } catch (error) {
                    console.error(`[Funding] Failed to get analytics for ${rate.symbol}:`, error);
                }
            }
            // Sort by heat level (critical > high > medium > low)
            const heatOrder = {
                critical: 0,
                high: 1,
                medium: 2,
                low: 3
            };
            analyticsResults.sort((a, b)=>heatOrder[a.heatLevel] - heatOrder[b.heatLevel]);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                analytics: analyticsResults,
                count: analyticsResults.length,
                timestamp: new Date().toISOString()
            });
        }
        // ========================================
        // DEFAULT MODE: Get current funding rates
        // ========================================
        const fundingWs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFundingRateWebSocket"])();
        const currentRates = fundingWs.getAllFundingRates();
        // Also try to get recent rates from database
        const dbRates = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].fundingRateHistory.findMany({
            where: symbol ? {
                symbol
            } : undefined,
            orderBy: {
                fundingTime: 'desc'
            },
            distinct: [
                'symbol',
                'exchange'
            ],
            take: 50
        });
        // Merge WebSocket and DB rates
        const allRates = [
            ...currentRates
        ];
        // Add DB rates that aren't already in WebSocket rates
        for (const dbRate of dbRates){
            const exists = allRates.some((r)=>r.symbol === dbRate.symbol && r.exchange === dbRate.exchange);
            if (!exists) {
                allRates.push({
                    symbol: dbRate.symbol,
                    exchange: dbRate.exchange,
                    fundingRate: dbRate.fundingRate,
                    fundingTime: dbRate.fundingTime,
                    markPrice: dbRate.markPrice || undefined,
                    indexPrice: dbRate.indexPrice || undefined,
                    timestamp: dbRate.fundingTime
                });
            }
        }
        // Filter by symbol/exchange if provided
        let filteredRates = allRates;
        if (symbol) {
            filteredRates = filteredRates.filter((r)=>r.symbol === symbol);
        }
        if ("TURBOPACK compile-time truthy", 1) {
            filteredRates = filteredRates.filter((r)=>r.exchange === exchange);
        }
        // Calculate heat levels for each rate
        const ratesWithHeat = filteredRates.map((r)=>{
            const { level: heatLevel, score: heatScore } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateHeatLevel"])({
                fundingRate: r.fundingRate,
                markPrice: r.markPrice,
                indexPrice: r.indexPrice
            });
            return {
                symbol: r.symbol,
                exchange: r.exchange,
                rate: r.fundingRate,
                ratePercent: (r.fundingRate * 100).toFixed(4),
                annualizedRate: r.fundingRate * 3 * 365,
                markPrice: r.markPrice,
                indexPrice: r.indexPrice,
                heatLevel,
                heatScore,
                timestamp: r.timestamp.toISOString()
            };
        });
        // Calculate total funding (mock for demo)
        const totalFunding = filteredRates.reduce((sum, rate)=>{
            const mockPositionSize = 1000; // $1000 position
            return sum + mockPositionSize * rate.fundingRate;
        }, 0);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            rates: ratesWithHeat,
            totalFunding,
            count: ratesWithHeat.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Funding API error:', error);
        // Return mock data if database fails
        const mockRates = [
            {
                symbol: 'BTCUSDT',
                exchange: 'binance',
                rate: 0.0001,
                ratePercent: '0.0100',
                annualizedRate: 10.95,
                markPrice: 97000,
                indexPrice: 97000,
                heatLevel: 'low',
                heatScore: 1,
                timestamp: new Date().toISOString()
            },
            {
                symbol: 'ETHUSDT',
                exchange: 'binance',
                rate: 0.00012,
                ratePercent: '0.0120',
                annualizedRate: 13.14,
                markPrice: 3200,
                indexPrice: 3200,
                heatLevel: 'low',
                heatScore: 1,
                timestamp: new Date().toISOString()
            },
            {
                symbol: 'SOLUSDT',
                exchange: 'binance',
                rate: 0.00005,
                ratePercent: '0.0050',
                annualizedRate: 5.48,
                markPrice: 180,
                indexPrice: 180,
                heatLevel: 'low',
                heatScore: 0,
                timestamp: new Date().toISOString()
            }
        ];
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            rates: mockRates,
            totalFunding: 0,
            count: mockRates.length,
            note: 'Mock data - database unavailable'
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { symbol, positionSize, direction, days = 7 } = body;
        if (!symbol || !positionSize || !direction) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'symbol, positionSize, and direction are required'
            }, {
                status: 400
            });
        }
        // Get funding history for the symbol
        const fundingHistory = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].fundingRateHistory.findMany({
            where: {
                symbol
            },
            orderBy: {
                fundingTime: 'desc'
            },
            take: days * 3
        });
        if (fundingHistory.length === 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'No funding history found for symbol'
            }, {
                status: 404
            });
        }
        // Calculate total funding paid/received
        const rates = fundingHistory.map((h)=>h.fundingRate);
        const avgRate = rates.reduce((a, b)=>a + b, 0) / rates.length;
        // Calculate funding payments
        let totalFundingPaid = 0;
        let totalFundingReceived = 0;
        for (const rate of rates){
            const payment = positionSize * rate;
            if (direction === 'LONG') {
                // LONG pays when funding is positive
                if (rate > 0) {
                    totalFundingPaid += payment;
                } else {
                    totalFundingReceived += Math.abs(payment);
                }
            } else {
                // SHORT receives when funding is positive
                if (rate > 0) {
                    totalFundingReceived += payment;
                } else {
                    totalFundingPaid += Math.abs(payment);
                }
            }
        }
        const netFunding = totalFundingReceived - totalFundingPaid;
        const fundingRoiPercent = netFunding / positionSize * 100;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            symbol,
            positionSize,
            direction,
            analysisPeriod: `${days} days`,
            fundingEvents: fundingHistory.length,
            avgFundingRate: avgRate,
            totalFundingPaid,
            totalFundingReceived,
            netFunding,
            fundingRoiPercent,
            roiProjections: {
                daily: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(avgRate, 1),
                weekly: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(avgRate, 7),
                monthly: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$funding$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateFundingROI"])(avgRate, 30)
            }
        });
    } catch (error) {
        console.error('Funding ROI API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to calculate funding ROI'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5d15b6a2._.js.map