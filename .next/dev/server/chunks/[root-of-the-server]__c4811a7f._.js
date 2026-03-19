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
"[project]/src/lib/ohlcv-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BinanceDataFetcher",
    ()=>BinanceDataFetcher,
    "BybitDataFetcher",
    ()=>BybitDataFetcher,
    "EXCHANGES",
    ()=>EXCHANGES,
    "MultiExchangeFetcher",
    ()=>MultiExchangeFetcher,
    "OhlcvService",
    ()=>OhlcvService,
    "OkxDataFetcher",
    ()=>OkxDataFetcher
]);
/**
 * Multi-Exchange OHLCV Service
 *
 * Manages historical candlestick data storage and retrieval.
 * Supports Binance, Bybit, OKX with automatic data synchronization.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
const EXCHANGES = {
    binance: {
        name: 'Binance',
        restApiSpot: 'https://api.binance.com/api/v3/klines',
        restApiFutures: 'https://fapi.binance.com/fapi/v1/klines',
        wsApiSpot: 'wss://stream.binance.com:9443/ws',
        wsApiFutures: 'wss://fstream.binance.com/ws',
        supportsSpot: true,
        supportsFutures: true
    },
    bybit: {
        name: 'Bybit',
        restApiSpot: 'https://api.bybit.com/v5/market/kline',
        restApiFutures: 'https://api.bybit.com/v5/market/kline',
        wsApiSpot: 'wss://stream.bybit.com/v5/public/spot',
        wsApiFutures: 'wss://stream.bybit.com/v5/public/linear',
        supportsSpot: true,
        supportsFutures: true
    },
    okx: {
        name: 'OKX',
        restApiSpot: 'https://www.okx.com/api/v5/market/candles',
        restApiFutures: 'https://www.okx.com/api/v5/market/candles',
        wsApiSpot: 'wss://ws.okx.com:8443/ws/v5/public',
        wsApiFutures: 'wss://ws.okx.com:8443/ws/v5/public',
        supportsSpot: true,
        supportsFutures: true
    }
};
// Timeframe mappings for different exchanges
const TIMEFRAME_MAP = {
    binance: {
        '1m': '1m',
        '3m': '3m',
        '5m': '5m',
        '15m': '15m',
        '30m': '30m',
        '1h': '1h',
        '2h': '2h',
        '4h': '4h',
        '6h': '6h',
        '8h': '8h',
        '12h': '12h',
        '1d': '1d',
        '3d': '3d',
        '1w': '1w',
        '1M': '1M'
    },
    bybit: {
        '1m': '1',
        '3m': '3',
        '5m': '5',
        '15m': '15',
        '30m': '30',
        '1h': '60',
        '2h': '120',
        '4h': '240',
        '6h': '360',
        '12h': '720',
        '1d': 'D',
        '1w': 'W',
        '1M': 'M'
    },
    okx: {
        '1m': '1m',
        '3m': '3m',
        '5m': '5m',
        '15m': '15m',
        '30m': '30m',
        '1h': '1H',
        '2h': '2H',
        '4h': '4H',
        '6h': '6H',
        '12h': '12H',
        '1d': '1D',
        '3d': '3D',
        '1w': '1W',
        '1M': '1M'
    }
};
class OhlcvService {
    /**
   * Store a single candle
   */ static async storeCandle(candle) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].ohlcvCandle.upsert({
            where: {
                symbol_exchange_timeframe_openTime: {
                    symbol: candle.symbol,
                    exchange: candle.exchange,
                    timeframe: candle.timeframe,
                    openTime: candle.openTime
                }
            },
            update: {
                open: candle.open,
                high: candle.high,
                low: candle.low,
                close: candle.close,
                volume: candle.volume,
                quoteVolume: candle.quoteVolume,
                trades: candle.trades,
                takerBuyQuoteVolume: candle.takerBuyVolume,
                isFinal: candle.isFinal
            },
            create: {
                symbol: candle.symbol,
                exchange: candle.exchange,
                marketType: candle.marketType,
                timeframe: candle.timeframe,
                openTime: candle.openTime,
                closeTime: candle.closeTime,
                open: candle.open,
                high: candle.high,
                low: candle.low,
                close: candle.close,
                volume: candle.volume,
                quoteVolume: candle.quoteVolume,
                trades: candle.trades,
                takerBuyQuoteVolume: candle.takerBuyVolume,
                isFinal: candle.isFinal
            }
        });
    }
    /**
   * Store multiple candles in batch
   */ static async storeCandles(candles) {
        if (candles.length === 0) return 0;
        let stored = 0;
        const batchSize = 100;
        for(let i = 0; i < candles.length; i += batchSize){
            const batch = candles.slice(i, i + batchSize);
            for (const candle of batch){
                try {
                    await this.storeCandle(candle);
                    stored++;
                } catch (error) {
                    console.error(`Failed to store candle: ${candle.symbol} ${candle.openTime}`, error);
                }
            }
        }
        return stored;
    }
    /**
   * Get candles from database
   */ static async getCandles(params) {
        const where = {
            symbol: params.symbol,
            timeframe: params.timeframe
        };
        if (params.exchange) where.exchange = params.exchange;
        if (params.marketType) where.marketType = params.marketType;
        if (params.startTime || params.endTime) {
            where.openTime = {};
            if (params.startTime) where.openTime.gte = params.startTime;
            if (params.endTime) where.openTime.lte = params.endTime;
        }
        const candles = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].ohlcvCandle.findMany({
            where,
            orderBy: {
                openTime: 'asc'
            },
            take: params.limit || 500
        });
        return candles.map((c)=>({
                symbol: c.symbol,
                exchange: c.exchange,
                marketType: c.marketType,
                timeframe: c.timeframe,
                openTime: c.openTime,
                closeTime: c.closeTime,
                open: c.open,
                high: c.high,
                low: c.low,
                close: c.close,
                volume: c.volume,
                quoteVolume: c.quoteVolume ?? undefined,
                trades: c.trades ?? undefined,
                takerBuyVolume: c.takerBuyQuoteVolume ?? undefined,
                isFinal: c.isFinal
            }));
    }
    /**
   * Get latest candle for a symbol
   */ static async getLatestCandle(params) {
        const candle = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].ohlcvCandle.findFirst({
            where: {
                symbol: params.symbol,
                exchange: params.exchange,
                marketType: params.marketType,
                timeframe: params.timeframe
            },
            orderBy: {
                openTime: 'desc'
            }
        });
        if (!candle) return null;
        return {
            symbol: candle.symbol,
            exchange: candle.exchange,
            marketType: candle.marketType,
            timeframe: candle.timeframe,
            openTime: candle.openTime,
            closeTime: candle.closeTime,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close,
            volume: candle.volume,
            quoteVolume: candle.quoteVolume ?? undefined,
            trades: candle.trades ?? undefined,
            takerBuyVolume: candle.takerBuyQuoteVolume ?? undefined,
            isFinal: candle.isFinal
        };
    }
    /**
   * Get sync status
   */ static async getSyncStatus(params) {
        const status = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].exchangeSyncStatus.findUnique({
            where: {
                exchange_symbol_marketType_timeframe: {
                    exchange: params.exchange,
                    symbol: params.symbol,
                    marketType: params.marketType,
                    timeframe: params.timeframe
                }
            }
        });
        if (!status) return null;
        return {
            exchange: status.exchange,
            symbol: status.symbol,
            marketType: status.marketType,
            timeframe: status.timeframe,
            lastSyncTime: status.lastSyncTime,
            lastCandleTime: status.lastCandleTime,
            candlesCount: status.candlesCount,
            isSyncing: status.isSyncing,
            lastError: status.lastError ?? undefined
        };
    }
    /**
   * Update sync status
   */ static async updateSyncStatus(params) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].exchangeSyncStatus.upsert({
            where: {
                exchange_symbol_marketType_timeframe: {
                    exchange: params.exchange,
                    symbol: params.symbol,
                    marketType: params.marketType,
                    timeframe: params.timeframe
                }
            },
            update: {
                lastSyncTime: params.lastSyncTime,
                lastCandleTime: params.lastCandleTime,
                candlesCount: params.candlesCount,
                isSyncing: params.isSyncing ?? false,
                lastError: params.error
            },
            create: {
                exchange: params.exchange,
                symbol: params.symbol,
                marketType: params.marketType,
                timeframe: params.timeframe,
                lastSyncTime: params.lastSyncTime,
                lastCandleTime: params.lastCandleTime,
                candlesCount: params.candlesCount ?? 0,
                isSyncing: params.isSyncing ?? false,
                lastError: params.error
            }
        });
    }
    /**
   * Count candles in database
   */ static async countCandles(params) {
        const where = {};
        if (params.symbol) where.symbol = params.symbol;
        if (params.exchange) where.exchange = params.exchange;
        if (params.timeframe) where.timeframe = params.timeframe;
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].ohlcvCandle.count({
            where
        });
    }
    /**
   * Delete old candles (cleanup)
   */ static async deleteOldCandles(params) {
        const where = {
            openTime: {
                lt: params.before
            }
        };
        if (params.symbol) where.symbol = params.symbol;
        if (params.exchange) where.exchange = params.exchange;
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].ohlcvCandle.deleteMany({
            where
        });
        return result.count;
    }
}
class BinanceDataFetcher {
    static REST_API_SPOT = 'https://api.binance.com';
    static REST_API_FUTURES = 'https://fapi.binance.com';
    static async fetchKlines(params) {
        const isFutures = params.marketType === 'futures';
        const baseUrl = isFutures ? `${this.REST_API_FUTURES}/fapi/v1/klines` : `${this.REST_API_SPOT}/api/v3/klines`;
        const url = new URL(baseUrl);
        url.searchParams.set('symbol', params.symbol);
        url.searchParams.set('interval', params.interval);
        if (params.limit) url.searchParams.set('limit', params.limit.toString());
        if (params.startTime) url.searchParams.set('startTime', params.startTime.toString());
        if (params.endTime) url.searchParams.set('endTime', params.endTime.toString());
        const response = await fetch(url.toString());
        if (!response.ok) throw new Error(`Binance API error: ${response.status}`);
        const data = await response.json();
        return data.map((k)=>({
                symbol: params.symbol,
                exchange: 'binance',
                marketType: params.marketType || 'spot',
                timeframe: params.interval,
                openTime: new Date(k[0]),
                closeTime: new Date(k[6]),
                open: parseFloat(k[1]),
                high: parseFloat(k[2]),
                low: parseFloat(k[3]),
                close: parseFloat(k[4]),
                volume: parseFloat(k[5]),
                quoteVolume: parseFloat(k[7]),
                trades: k[8],
                takerBuyVolume: parseFloat(k[10]),
                isFinal: true
            }));
    }
    static async syncHistory(params) {
        const { symbol, interval, marketType = 'futures', daysBack = 30 } = params;
        const status = await OhlcvService.getSyncStatus({
            exchange: 'binance',
            symbol,
            marketType,
            timeframe: interval
        });
        if (status?.isSyncing) {
            throw new Error('Sync already in progress');
        }
        await OhlcvService.updateSyncStatus({
            exchange: 'binance',
            symbol,
            marketType,
            timeframe: interval,
            isSyncing: true
        });
        try {
            const now = Date.now();
            const startTime = now - daysBack * 24 * 60 * 60 * 1000;
            let fetched = 0;
            let stored = 0;
            let currentStartTime = startTime;
            while(currentStartTime < now){
                const candles = await this.fetchKlines({
                    symbol,
                    interval,
                    limit: 1000,
                    startTime: currentStartTime,
                    marketType
                });
                if (candles.length === 0) break;
                const batchStored = await OhlcvService.storeCandles(candles);
                fetched += candles.length;
                stored += batchStored;
                params.onProgress?.(fetched, stored);
                const lastCandle = candles[candles.length - 1];
                currentStartTime = lastCandle.closeTime.getTime() + 1;
                await new Promise((r)=>setTimeout(r, 100));
            }
            await OhlcvService.updateSyncStatus({
                exchange: 'binance',
                symbol,
                marketType,
                timeframe: interval,
                lastSyncTime: new Date(),
                lastCandleTime: new Date(currentStartTime),
                candlesCount: stored,
                isSyncing: false
            });
            return {
                fetched,
                stored
            };
        } catch (error) {
            await OhlcvService.updateSyncStatus({
                exchange: 'binance',
                symbol,
                marketType,
                timeframe: interval,
                isSyncing: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
}
class BybitDataFetcher {
    static REST_API = 'https://api.bybit.com';
    static async fetchKlines(params) {
        const category = params.marketType === 'spot' ? 'spot' : 'linear';
        const url = new URL(`${this.REST_API}/v5/market/kline`);
        url.searchParams.set('category', category);
        url.searchParams.set('symbol', params.symbol);
        url.searchParams.set('interval', TIMEFRAME_MAP.bybit[params.interval] || params.interval);
        if (params.limit) url.searchParams.set('limit', params.limit.toString());
        if (params.startTime) url.searchParams.set('start', params.startTime.toString());
        if (params.endTime) url.searchParams.set('end', params.endTime.toString());
        const response = await fetch(url.toString());
        if (!response.ok) throw new Error(`Bybit API error: ${response.status}`);
        const data = await response.json();
        if (data.retCode !== 0) throw new Error(`Bybit API error: ${data.retMsg}`);
        // Bybit returns data in reverse order [time, open, high, low, close, volume, turnover]
        const klines = data.result.list.reverse();
        return klines.map((k)=>({
                symbol: params.symbol,
                exchange: 'bybit',
                marketType: params.marketType || 'futures',
                timeframe: params.interval,
                openTime: new Date(parseInt(k[0])),
                closeTime: new Date(parseInt(k[0]) + this.getIntervalMs(params.interval)),
                open: parseFloat(k[1]),
                high: parseFloat(k[2]),
                low: parseFloat(k[3]),
                close: parseFloat(k[4]),
                volume: parseFloat(k[5]),
                quoteVolume: parseFloat(k[6]),
                isFinal: true
            }));
    }
    static getIntervalMs(interval) {
        const ms = {
            '1m': 60000,
            '3m': 180000,
            '5m': 300000,
            '15m': 900000,
            '30m': 1800000,
            '1h': 3600000,
            '2h': 7200000,
            '4h': 14400000,
            '6h': 21600000,
            '12h': 43200000,
            '1d': 86400000,
            '1w': 604800000,
            '1M': 2592000000
        };
        return ms[interval] || 3600000;
    }
    static async syncHistory(params) {
        const { symbol, interval, marketType = 'futures', daysBack = 30 } = params;
        const status = await OhlcvService.getSyncStatus({
            exchange: 'bybit',
            symbol,
            marketType,
            timeframe: interval
        });
        if (status?.isSyncing) {
            throw new Error('Sync already in progress');
        }
        await OhlcvService.updateSyncStatus({
            exchange: 'bybit',
            symbol,
            marketType,
            timeframe: interval,
            isSyncing: true
        });
        try {
            const now = Date.now();
            const startTime = now - daysBack * 24 * 60 * 60 * 1000;
            let fetched = 0;
            let stored = 0;
            let currentStartTime = startTime;
            while(currentStartTime < now){
                const candles = await this.fetchKlines({
                    symbol,
                    interval,
                    limit: 200,
                    startTime: currentStartTime,
                    marketType
                });
                if (candles.length === 0) break;
                const batchStored = await OhlcvService.storeCandles(candles);
                fetched += candles.length;
                stored += batchStored;
                params.onProgress?.(fetched, stored);
                const lastCandle = candles[candles.length - 1];
                currentStartTime = lastCandle.closeTime.getTime() + 1;
                await new Promise((r)=>setTimeout(r, 100));
            }
            await OhlcvService.updateSyncStatus({
                exchange: 'bybit',
                symbol,
                marketType,
                timeframe: interval,
                lastSyncTime: new Date(),
                lastCandleTime: new Date(currentStartTime),
                candlesCount: stored,
                isSyncing: false
            });
            return {
                fetched,
                stored
            };
        } catch (error) {
            await OhlcvService.updateSyncStatus({
                exchange: 'bybit',
                symbol,
                marketType,
                timeframe: interval,
                isSyncing: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
}
class OkxDataFetcher {
    static REST_API = 'https://www.okx.com';
    static async fetchKlines(params) {
        // OKX uses instId format: BTC-USDT for spot, BTC-USDT-SWAP for futures
        let instId = params.symbol;
        if (params.marketType === 'futures') {
            instId = params.symbol.replace('USDT', '-USDT-SWAP');
        } else {
            instId = params.symbol.replace('USDT', '-USDT');
        }
        const url = new URL(`${this.REST_API}/api/v5/market/candles`);
        url.searchParams.set('instId', instId);
        url.searchParams.set('bar', TIMEFRAME_MAP.okx[params.interval] || params.interval);
        if (params.limit) url.searchParams.set('limit', params.limit.toString());
        if (params.startTime) url.searchParams.set('before', params.startTime.toString());
        if (params.endTime) url.searchParams.set('after', params.endTime.toString());
        const response = await fetch(url.toString(), {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if (!response.ok) throw new Error(`OKX API error: ${response.status}`);
        const data = await response.json();
        if (data.code !== '0') throw new Error(`OKX API error: ${data.msg}`);
        // OKX returns data in reverse order [time, open, high, low, close, volume, volCcy, volCcyQuote, confirm]
        const klines = data.data.reverse();
        return klines.map((k)=>({
                symbol: params.symbol,
                exchange: 'okx',
                marketType: params.marketType || 'spot',
                timeframe: params.interval,
                openTime: new Date(parseInt(k[0])),
                closeTime: new Date(parseInt(k[0]) + this.getIntervalMs(params.interval)),
                open: parseFloat(k[1]),
                high: parseFloat(k[2]),
                low: parseFloat(k[3]),
                close: parseFloat(k[4]),
                volume: parseFloat(k[5]),
                quoteVolume: parseFloat(k[6]),
                isFinal: k[8] === '1'
            }));
    }
    static getIntervalMs(interval) {
        const ms = {
            '1m': 60000,
            '3m': 180000,
            '5m': 300000,
            '15m': 900000,
            '30m': 1800000,
            '1h': 3600000,
            '2h': 7200000,
            '4h': 14400000,
            '6h': 21600000,
            '12h': 43200000,
            '1d': 86400000,
            '3d': 259200000,
            '1w': 604800000,
            '1M': 2592000000
        };
        return ms[interval] || 3600000;
    }
    static async syncHistory(params) {
        const { symbol, interval, marketType = 'futures', daysBack = 30 } = params;
        const status = await OhlcvService.getSyncStatus({
            exchange: 'okx',
            symbol,
            marketType,
            timeframe: interval
        });
        if (status?.isSyncing) {
            throw new Error('Sync already in progress');
        }
        await OhlcvService.updateSyncStatus({
            exchange: 'okx',
            symbol,
            marketType,
            timeframe: interval,
            isSyncing: true
        });
        try {
            const now = Date.now();
            const startTime = now - daysBack * 24 * 60 * 60 * 1000;
            let fetched = 0;
            let stored = 0;
            let currentEndTime = now;
            // OKX uses before/after differently - we go backwards from now
            while(currentEndTime > startTime){
                const candles = await this.fetchKlines({
                    symbol,
                    interval,
                    limit: 300,
                    endTime: currentEndTime,
                    startTime,
                    marketType
                });
                if (candles.length === 0) break;
                const batchStored = await OhlcvService.storeCandles(candles);
                fetched += candles.length;
                stored += batchStored;
                params.onProgress?.(fetched, stored);
                // Move back in time
                const firstCandle = candles[0];
                currentEndTime = firstCandle.openTime.getTime() - 1;
                await new Promise((r)=>setTimeout(r, 100));
            }
            await OhlcvService.updateSyncStatus({
                exchange: 'okx',
                symbol,
                marketType,
                timeframe: interval,
                lastSyncTime: new Date(),
                lastCandleTime: new Date(currentEndTime),
                candlesCount: stored,
                isSyncing: false
            });
            return {
                fetched,
                stored
            };
        } catch (error) {
            await OhlcvService.updateSyncStatus({
                exchange: 'okx',
                symbol,
                marketType,
                timeframe: interval,
                isSyncing: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
}
class MultiExchangeFetcher {
    static async fetchKlines(params) {
        switch(params.exchange){
            case 'binance':
                return BinanceDataFetcher.fetchKlines(params);
            case 'bybit':
                return BybitDataFetcher.fetchKlines(params);
            case 'okx':
                return OkxDataFetcher.fetchKlines(params);
            default:
                throw new Error(`Unsupported exchange: ${params.exchange}`);
        }
    }
    static async syncHistory(params) {
        switch(params.exchange){
            case 'binance':
                return BinanceDataFetcher.syncHistory(params);
            case 'bybit':
                return BybitDataFetcher.syncHistory(params);
            case 'okx':
                return OkxDataFetcher.syncHistory(params);
            default:
                throw new Error(`Unsupported exchange: ${params.exchange}`);
        }
    }
}
}),
"[project]/src/app/api/ohlcv/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * OHLCV API Endpoint
 *
 * GET /api/ohlcv - Get candlestick data
 * POST /api/ohlcv - Sync historical data
 *
 * Priority: Database (if fresh) → Exchange API fallback
 * Supports: Binance, Bybit, OKX
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ohlcv-service.ts [app-route] (ecmascript)");
;
;
// Timeframe mappings
const TIMEFRAME_MAP = {
    '1m': '1m',
    '3m': '3m',
    '5m': '5m',
    '15m': '15m',
    '30m': '30m',
    '1h': '1h',
    '2h': '2h',
    '4h': '4h',
    '6h': '6h',
    '8h': '8h',
    '12h': '12h',
    '1d': '1d',
    '3d': '3d',
    '1w': '1w',
    '1M': '1M'
};
// Timeframe durations in milliseconds
const TIMEFRAME_DURATIONS = {
    '1m': 60000,
    '3m': 180000,
    '5m': 300000,
    '15m': 900000,
    '30m': 1800000,
    '1h': 3600000,
    '2h': 7200000,
    '4h': 14400000,
    '6h': 21600000,
    '8h': 28800000,
    '12h': 43200000,
    '1d': 86400000,
    '3d': 259200000,
    '1w': 604800000,
    '1M': 2592000000
};
// Supported exchanges
const SUPPORTED_EXCHANGES = [
    'binance',
    'bybit',
    'okx'
];
// Maximum age for cached data (in ms) - 2x the timeframe
const getMaxDataAge = (timeframe)=>{
    const duration = TIMEFRAME_DURATIONS[timeframe] || 3600000;
    return duration * 2;
};
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const symbol = searchParams.get('symbol') || 'BTCUSDT';
        const interval = searchParams.get('interval') || '1h';
        const limit = Math.min(parseInt(searchParams.get('limit') || '500'), 1500);
        const exchange = searchParams.get('exchange') || 'binance';
        const marketType = searchParams.get('marketType') || 'futures';
        const forceFetch = searchParams.get('forceFetch') === 'true';
        const binanceInterval = TIMEFRAME_MAP[interval] || '1h';
        const maxDataAge = getMaxDataAge(interval);
        // Try to get from database first (unless force fetch)
        if (!forceFetch) {
            try {
                const dbCandles = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OhlcvService"].getCandles({
                    symbol,
                    exchange,
                    marketType,
                    timeframe: binanceInterval,
                    limit
                });
                if (dbCandles.length > 0) {
                    // Check if data is fresh enough
                    const lastCandleTime = dbCandles[dbCandles.length - 1].openTime.getTime();
                    const now = Date.now();
                    const dataAge = now - lastCandleTime;
                    // If data is fresh, return it
                    if (dataAge <= maxDataAge) {
                        const ohlcv = dbCandles.map((c)=>[
                                c.openTime.getTime(),
                                c.open,
                                c.high,
                                c.low,
                                c.close,
                                c.volume
                            ]);
                        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                            success: true,
                            source: 'database',
                            symbol,
                            interval: binanceInterval,
                            exchange,
                            marketType,
                            count: ohlcv.length,
                            ohlcv
                        });
                    }
                    // Data is stale - log and fall through to API
                    console.log(`[OHLCV] Database data is stale (age: ${Math.round(dataAge / 60000)}min, max: ${Math.round(maxDataAge / 60000)}min), fetching fresh data`);
                }
            } catch (dbError) {
                console.warn('Database query failed, falling back to API:', dbError);
            }
        }
        // Fallback to exchange API
        if (!SUPPORTED_EXCHANGES.includes(exchange)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: `Exchange '${exchange}' not supported. Use: ${SUPPORTED_EXCHANGES.join(', ')}`,
                ohlcv: []
            }, {
                status: 400
            });
        }
        try {
            const candles = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MultiExchangeFetcher"].fetchKlines({
                exchange,
                symbol,
                interval: binanceInterval,
                limit,
                marketType: marketType
            });
            const ohlcv = candles.map((c)=>[
                    c.openTime.getTime(),
                    c.open,
                    c.high,
                    c.low,
                    c.close,
                    c.volume
                ]);
            // Store in database in background
            storeCandlesInBackground(candles).catch(console.error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                source: 'api',
                symbol,
                interval: binanceInterval,
                exchange,
                marketType,
                count: ohlcv.length,
                ohlcv
            });
        } catch (apiError) {
            console.error(`Failed to fetch from ${exchange}:`, apiError);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: apiError instanceof Error ? apiError.message : 'Failed to fetch data',
                ohlcv: []
            }, {
                status: 500
            });
        }
    } catch (error) {
        console.error('OHLCV API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : 'Failed to fetch OHLCV data',
            ohlcv: []
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { action, symbol = 'BTCUSDT', interval = '1h', marketType = 'futures', daysBack = 30, exchange = 'binance' } = body;
        if (action === 'sync') {
            // Validate exchange
            if (!SUPPORTED_EXCHANGES.includes(exchange)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: `Exchange '${exchange}' not supported. Use: ${SUPPORTED_EXCHANGES.join(', ')}`
                }, {
                    status: 400
                });
            }
            // Start sync in background
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MultiExchangeFetcher"].syncHistory({
                exchange,
                symbol,
                interval: TIMEFRAME_MAP[interval] || interval,
                marketType,
                daysBack
            }).catch(console.error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                message: 'Sync started in background',
                symbol,
                interval,
                exchange,
                marketType,
                daysBack
            });
        }
        if (action === 'status') {
            const status = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OhlcvService"].getSyncStatus({
                exchange,
                symbol,
                marketType,
                timeframe: interval
            });
            const count = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OhlcvService"].countCandles({
                symbol,
                exchange,
                timeframe: interval
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                symbol,
                interval,
                exchange,
                marketType,
                status,
                totalCandles: count
            });
        }
        if (action === 'cleanup') {
            const daysOld = body.daysOld || 365;
            const before = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
            const deleted = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OhlcvService"].deleteOldCandles({
                before
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                message: `Deleted ${deleted} old candles`,
                deleted,
                before: before.toISOString()
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Unknown action. Use: sync, status, or cleanup'
        }, {
            status: 400
        });
    } catch (error) {
        console.error('OHLCV POST error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : 'Failed to process request'
        }, {
            status: 500
        });
    }
}
/**
 * Store candles in database in background
 */ async function storeCandlesInBackground(candles) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ohlcv$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OhlcvService"].storeCandles(candles);
    } catch (error) {
        console.error('Failed to store candles in background:', error);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c4811a7f._.js.map