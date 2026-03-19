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
"[project]/src/lib/signal-processing/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Signal Processing Types
 * Types for double-entry protection and signal deduplication
 */ __turbopack_context__.s([
    "DEFAULT_CACHE_CONFIG",
    ()=>DEFAULT_CACHE_CONFIG,
    "DEFAULT_DEDUPLICATOR_CONFIG",
    ()=>DEFAULT_DEDUPLICATOR_CONFIG,
    "toSignalForDedup",
    ()=>toSignalForDedup
]);
function toSignalForDedup(signal) {
    return {
        symbol: signal.symbol,
        direction: signal.direction,
        entryPrices: signal.entryPrices,
        stopLoss: signal.stopLoss,
        takeProfits: signal.takeProfits,
        marketType: signal.marketType,
        rawText: signal.rawText
    };
}
const DEFAULT_DEDUPLICATOR_CONFIG = {
    defaultTTL: 24 * 60 * 60 * 1000,
    priceSlidingWindow: 0.001,
    enableFuzzyMatching: true,
    duplicateTimeWindow: 60 * 60 * 1000,
    enablePersistence: true,
    maxCacheSize: 10000
};
const DEFAULT_CACHE_CONFIG = {
    defaultTTL: 24 * 60 * 60 * 1000,
    maxEntries: 10000,
    cleanupInterval: 60 * 60 * 1000,
    persistToDatabase: true
};
}),
"[project]/src/lib/signal-processing/signal-cache.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SignalCache",
    ()=>SignalCache,
    "getSignalCache",
    ()=>getSignalCache,
    "resetSignalCache",
    ()=>resetSignalCache
]);
/**
 * Signal Cache
 * In-memory and database persistence for signal deduplication
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/types.ts [app-route] (ecmascript)");
;
;
class SignalCache {
    cache = new Map();
    config;
    cleanupTimer = null;
    initialized = false;
    constructor(config = {}){
        this.config = {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_CACHE_CONFIG"],
            ...config
        };
    }
    /**
   * Initialize the cache, optionally loading from database
   */ async initialize() {
        if (this.initialized) return;
        if (this.config.persistToDatabase) {
            await this.loadFromDatabase();
        }
        this.startCleanup();
        this.initialized = true;
    }
    /**
   * Load recent signals from database into cache
   */ async loadFromDatabase() {
        try {
            const now = new Date();
            const records = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].processedSignalRecord.findMany({
                where: {
                    expiresAt: {
                        gt: now
                    }
                },
                orderBy: {
                    processedAt: 'desc'
                },
                take: this.config.maxEntries
            });
            for (const record of records){
                const entry = {
                    fingerprint: {
                        hash: record.signalHash,
                        symbol: record.symbol,
                        direction: record.direction,
                        entryPrices: JSON.parse(record.entryPrices),
                        timestamp: record.processedAt.getTime()
                    },
                    result: {
                        status: record.status,
                        positionId: record.positionId ?? undefined,
                        tradeId: record.tradeId ?? undefined,
                        signalId: record.signalId ?? undefined,
                        processedAt: record.processedAt
                    },
                    cachedAt: record.createdAt,
                    expiresAt: record.expiresAt,
                    rawTextHash: record.rawTextHash ?? undefined
                };
                this.cache.set(record.signalHash, entry);
            }
            console.log(`[SignalCache] Loaded ${records.length} signals from database`);
        } catch (error) {
            console.error('[SignalCache] Error loading from database:', error);
        }
    }
    /**
   * Start periodic cleanup of expired entries
   */ startCleanup() {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
        }
        this.cleanupTimer = setInterval(()=>{
            this.cleanup();
        }, this.config.cleanupInterval);
    }
    /**
   * Remove expired entries from cache
   */ cleanup() {
        const now = new Date();
        let removed = 0;
        for (const [hash, entry] of this.cache.entries()){
            if (entry.expiresAt <= now) {
                this.cache.delete(hash);
                removed++;
            }
        }
        // Also enforce max entries
        if (this.cache.size > this.config.maxEntries) {
            const entries = Array.from(this.cache.entries()).sort((a, b)=>a[1].cachedAt.getTime() - b[1].cachedAt.getTime());
            const toRemove = entries.slice(0, this.cache.size - this.config.maxEntries);
            for (const [hash] of toRemove){
                this.cache.delete(hash);
                removed++;
            }
        }
        if (removed > 0) {
            console.log(`[SignalCache] Cleaned up ${removed} expired entries`);
        }
    }
    /**
   * Get a cached signal by hash
   */ get(hash) {
        const entry = this.cache.get(hash);
        if (entry && entry.expiresAt <= new Date()) {
            this.cache.delete(hash);
            return undefined;
        }
        return entry;
    }
    /**
   * Check if a signal hash exists in cache
   */ has(hash) {
        const entry = this.get(hash);
        return entry !== undefined;
    }
    /**
   * Set a signal in cache
   */ async set(fingerprint, result, ttl = this.config.defaultTTL, rawTextHash) {
        const now = new Date();
        const expiresAt = new Date(now.getTime() + ttl);
        const entry = {
            fingerprint,
            result,
            cachedAt: now,
            expiresAt,
            rawTextHash
        };
        this.cache.set(fingerprint.hash, entry);
        // Persist to database
        if (this.config.persistToDatabase) {
            await this.persistToDatabase(entry);
        }
    }
    /**
   * Persist a cache entry to database
   */ async persistToDatabase(entry) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].processedSignalRecord.upsert({
                where: {
                    signalHash: entry.fingerprint.hash
                },
                create: {
                    signalHash: entry.fingerprint.hash,
                    symbol: entry.fingerprint.symbol,
                    direction: entry.fingerprint.direction,
                    entryPrices: JSON.stringify(entry.fingerprint.entryPrices),
                    status: entry.result.status,
                    positionId: entry.result.positionId,
                    tradeId: entry.result.tradeId,
                    signalId: entry.result.signalId,
                    processedAt: entry.result.processedAt,
                    expiresAt: entry.expiresAt,
                    rawTextHash: entry.rawTextHash
                },
                update: {
                    status: entry.result.status,
                    positionId: entry.result.positionId,
                    tradeId: entry.result.tradeId,
                    signalId: entry.result.signalId,
                    expiresAt: entry.expiresAt
                }
            });
        } catch (error) {
            console.error('[SignalCache] Error persisting to database:', error);
        }
    }
    /**
   * Find signals by symbol and direction
   */ findBySymbolDirection(symbol, direction) {
        const results = [];
        for (const entry of this.cache.values()){
            if (entry.fingerprint.symbol === symbol && entry.fingerprint.direction === direction && entry.expiresAt > new Date()) {
                results.push(entry);
            }
        }
        return results;
    }
    /**
   * Find signals by raw text hash
   */ findByRawTextHash(rawTextHash) {
        for (const entry of this.cache.values()){
            if (entry.rawTextHash === rawTextHash) {
                return entry;
            }
        }
        return undefined;
    }
    /**
   * Find similar signals within a time window
   */ findSimilar(symbol, direction, entryPrices, timeWindowMs, priceSlidingWindow) {
        const now = new Date();
        const windowStart = new Date(now.getTime() - timeWindowMs);
        const results = [];
        for (const entry of this.cache.values()){
            // Check symbol and direction
            if (entry.fingerprint.symbol !== symbol || entry.fingerprint.direction !== direction) {
                continue;
            }
            // Check time window
            if (entry.cachedAt < windowStart) {
                continue;
            }
            // Check if not expired
            if (entry.expiresAt <= now) {
                continue;
            }
            // Check price similarity
            if (this.arePricesSimilar(entry.fingerprint.entryPrices, entryPrices, priceSlidingWindow)) {
                results.push(entry);
            }
        }
        return results;
    }
    /**
   * Check if two sets of prices are similar within sliding window
   */ arePricesSimilar(prices1, prices2, slidingWindow) {
        if (prices1.length !== prices2.length) {
            return false;
        }
        for(let i = 0; i < prices1.length; i++){
            const p1 = prices1[i];
            const p2 = prices2[i];
            const diff = Math.abs(p1 - p2) / Math.max(p1, p2);
            if (diff > slidingWindow) {
                return false;
            }
        }
        return true;
    }
    /**
   * Get all cache entries (for debugging)
   */ getAll() {
        return Array.from(this.cache.values()).filter((entry)=>entry.expiresAt > new Date());
    }
    /**
   * Get cache statistics
   */ getStats() {
        let oldest = null;
        let newest = null;
        for (const entry of this.cache.values()){
            if (!oldest || entry.cachedAt < oldest) {
                oldest = entry.cachedAt;
            }
            if (!newest || entry.cachedAt > newest) {
                newest = entry.cachedAt;
            }
        }
        return {
            size: this.cache.size,
            maxEntries: this.config.maxEntries,
            oldestEntry: oldest,
            newestEntry: newest
        };
    }
    /**
   * Clear all entries from cache
   */ clear() {
        this.cache.clear();
    }
    /**
   * Stop cleanup timer and cleanup resources
   */ destroy() {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
            this.cleanupTimer = null;
        }
        this.cache.clear();
        this.initialized = false;
    }
    /**
   * Delete a specific entry by hash
   */ delete(hash) {
        return this.cache.delete(hash);
    }
    /**
   * Get recent processed signals (for API)
   */ async getRecentSignals(limit = 50) {
        const entries = this.getAll().sort((a, b)=>b.cachedAt.getTime() - a.cachedAt.getTime()).slice(0, limit);
        return entries.map((entry)=>({
                id: entry.fingerprint.hash,
                fingerprint: entry.fingerprint,
                processedAt: entry.result.processedAt,
                expiresAt: entry.expiresAt,
                positionId: entry.result.positionId,
                tradeId: entry.result.tradeId,
                signalId: entry.result.signalId,
                status: entry.result.status,
                rawTextHash: entry.rawTextHash
            }));
    }
}
// Singleton instance
let cacheInstance = null;
function getSignalCache(config) {
    if (!cacheInstance) {
        cacheInstance = new SignalCache(config);
    }
    return cacheInstance;
}
function resetSignalCache() {
    if (cacheInstance) {
        cacheInstance.destroy();
        cacheInstance = null;
    }
}
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/signal-processing/deduplicator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SignalDeduplicator",
    ()=>SignalDeduplicator,
    "getSignalDeduplicator",
    ()=>getSignalDeduplicator,
    "isSignalProcessed",
    ()=>isSignalProcessed,
    "markSignalProcessed",
    ()=>markSignalProcessed,
    "resetSignalDeduplicator",
    ()=>resetSignalDeduplicator,
    "shouldProcessSignal",
    ()=>shouldProcessSignal
]);
/**
 * Signal Deduplicator
 * Double-entry protection for signal processing
 * 
 * Prevents duplicate positions from the same signal by:
 * - Generating deterministic hashes for signals
 * - Tracking processed signals with TTL
 * - Using sliding window for price matching
 * - Handling signal variations
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$signal$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/signal-cache.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/types.ts [app-route] (ecmascript)");
;
;
;
class SignalDeduplicator {
    cache;
    config;
    initialized = false;
    constructor(config = {}){
        this.config = {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_DEDUPLICATOR_CONFIG"],
            ...config
        };
        this.cache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$signal$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSignalCache"])({
            defaultTTL: this.config.defaultTTL,
            maxEntries: this.config.maxCacheSize,
            persistToDatabase: this.config.enablePersistence
        });
    }
    /**
   * Initialize the deduplicator
   */ async initialize() {
        if (this.initialized) return;
        await this.cache.initialize();
        this.initialized = true;
    }
    /**
   * Generate a deterministic hash for a signal
   * Uses SHA-256 of canonical signal representation
   */ generateHash(signal) {
        // Create canonical representation
        const canonical = this.createCanonicalSignal(signal);
        return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHash"])('sha256').update(canonical).digest('hex');
    }
    /**
   * Generate hash from raw text
   */ generateRawTextHash(rawText) {
        return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHash"])('sha256').update(rawText.trim().toLowerCase()).digest('hex');
    }
    /**
   * Create canonical string representation of a signal
   * This ensures identical signals produce the same hash
   */ createCanonicalSignal(signal) {
        const parts = [
            signal.symbol.toUpperCase(),
            signal.direction,
            // Sort entry prices for consistency
            [
                ...signal.entryPrices
            ].sort((a, b)=>a - b).join(',')
        ];
        // Include stop loss if present
        if (signal.stopLoss !== undefined) {
            parts.push(`SL:${signal.stopLoss}`);
        }
        // Include take profits if present (sorted)
        if (signal.takeProfits && signal.takeProfits.length > 0) {
            const tpPrices = signal.takeProfits.map((tp)=>tp.price).sort((a, b)=>a - b);
            parts.push(`TP:${tpPrices.join(',')}`);
        }
        // Include market type if present
        if (signal.marketType) {
            parts.push(`MT:${signal.marketType}`);
        }
        return parts.join('|');
    }
    /**
   * Create a signal fingerprint
   */ createFingerprint(signal) {
        return {
            hash: this.generateHash(signal),
            symbol: signal.symbol.toUpperCase(),
            direction: signal.direction,
            entryPrices: [
                ...signal.entryPrices
            ].sort((a, b)=>a - b),
            timestamp: Date.now(),
            stopLoss: signal.stopLoss,
            takeProfits: signal.takeProfits?.map((tp)=>tp.price),
            marketType: signal.marketType
        };
    }
    /**
   * Check if a signal has already been processed
   */ async isProcessed(signal) {
        await this.initialize();
        const fingerprint = this.createFingerprint(signal);
        // Check for exact hash match
        const cachedEntry = this.cache.get(fingerprint.hash);
        if (cachedEntry) {
            return {
                isDuplicate: true,
                originalSignal: this.entryToProcessedSignal(cachedEntry.fingerprint, cachedEntry),
                reason: 'EXACT_MATCH'
            };
        }
        // Check for raw text match if available
        if (signal.rawText) {
            const rawTextHash = this.generateRawTextHash(signal.rawText);
            const rawTextEntry = this.cache.findByRawTextHash(rawTextHash);
            if (rawTextEntry) {
                return {
                    isDuplicate: true,
                    originalSignal: this.entryToProcessedSignal(rawTextEntry.fingerprint, rawTextEntry),
                    reason: 'SAME_RAW_TEXT'
                };
            }
        }
        // Check for fuzzy/similar matches if enabled
        if (this.config.enableFuzzyMatching) {
            const similarSignals = this.cache.findSimilar(fingerprint.symbol, fingerprint.direction, fingerprint.entryPrices, this.config.duplicateTimeWindow, this.config.priceSlidingWindow);
            if (similarSignals.length > 0) {
                return {
                    isDuplicate: true,
                    originalSignal: this.entryToProcessedSignal(similarSignals[0].fingerprint, similarSignals[0]),
                    similarSignals: similarSignals.map((e)=>this.entryToProcessedSignal(e.fingerprint, e)),
                    reason: 'FUZZY_MATCH'
                };
            }
        }
        return {
            isDuplicate: false
        };
    }
    /**
   * Mark a signal as processed
   */ async markProcessed(signal, result) {
        await this.initialize();
        const fingerprint = this.createFingerprint(signal);
        const rawTextHash = signal.rawText ? this.generateRawTextHash(signal.rawText) : undefined;
        await this.cache.set(fingerprint, result, this.config.defaultTTL, rawTextHash);
    }
    /**
   * Mark a signal as executed (convenience method)
   */ async markExecuted(signal, positionId, tradeId, signalId) {
        await this.markProcessed(signal, {
            status: 'EXECUTED',
            positionId,
            tradeId,
            signalId,
            processedAt: new Date()
        });
    }
    /**
   * Mark a signal as ignored
   */ async markIgnored(signal, reason) {
        await this.markProcessed(signal, {
            status: 'IGNORED',
            error: reason,
            processedAt: new Date()
        });
    }
    /**
   * Mark a signal as failed
   */ async markFailed(signal, error) {
        await this.markProcessed(signal, {
            status: 'FAILED',
            error,
            processedAt: new Date()
        });
    }
    /**
   * Mark a signal as duplicate
   */ async markDuplicate(signal, originalSignalId) {
        await this.markProcessed(signal, {
            status: 'DUPLICATE',
            error: `Duplicate of ${originalSignalId ?? 'unknown signal'}`,
            processedAt: new Date()
        });
    }
    /**
   * Find similar signals (for debugging)
   */ async findSimilar(signal) {
        await this.initialize();
        const fingerprint = this.createFingerprint(signal);
        const similarEntries = this.cache.findSimilar(fingerprint.symbol, fingerprint.direction, fingerprint.entryPrices, this.config.duplicateTimeWindow * 4, this.config.priceSlidingWindow * 2 // Wider price window for debugging
        );
        return similarEntries.map((e)=>this.entryToProcessedSignal(e.fingerprint, e));
    }
    /**
   * Get all processed signals for a symbol and direction
   */ async getProcessedSignals(symbol, direction) {
        await this.initialize();
        const entries = this.cache.findBySymbolDirection(symbol, direction);
        return entries.map((e)=>this.entryToProcessedSignal(e.fingerprint, e));
    }
    /**
   * Get recent processed signals
   */ async getRecentSignals(limit = 50) {
        await this.initialize();
        return this.cache.getRecentSignals(limit);
    }
    /**
   * Get deduplicator statistics
   */ getStats() {
        const cacheStats = this.cache.getStats();
        return {
            cacheSize: cacheStats.size,
            config: this.config,
            initialized: this.initialized
        };
    }
    /**
   * Clear all cached signals
   */ clear() {
        this.cache.clear();
    }
    /**
   * Convert cache entry to ProcessedSignal
   */ entryToProcessedSignal(fingerprint, entry) {
        return {
            id: fingerprint.hash,
            fingerprint,
            processedAt: entry.result.processedAt,
            expiresAt: entry.expiresAt,
            positionId: entry.result.positionId,
            tradeId: entry.result.tradeId,
            signalId: entry.result.signalId,
            status: entry.result.status,
            rawTextHash: entry.rawTextHash
        };
    }
    /**
   * Check if processing should be allowed for a signal
   * Returns true if the signal can be processed, false if it's a duplicate
   */ async shouldProcess(signal) {
        const duplicateCheck = await this.isProcessed(signal);
        if (duplicateCheck.isDuplicate) {
            return {
                canProcess: false,
                reason: `Signal already processed: ${duplicateCheck.reason}`,
                originalSignal: duplicateCheck.originalSignal
            };
        }
        return {
            canProcess: true
        };
    }
    /**
   * Process a signal with automatic deduplication
   * Returns the processing result or null if duplicate
   */ async processSignal(signal, processor) {
        // Check for duplicate
        const shouldProcess = await this.shouldProcess(signal);
        if (!shouldProcess.canProcess) {
            // Mark as duplicate
            await this.markDuplicate(signal, shouldProcess.originalSignal?.id);
            return {
                processed: false,
                duplicateReason: shouldProcess.reason,
                originalSignal: shouldProcess.originalSignal
            };
        }
        try {
            // Execute the processor
            const result = await processor();
            return {
                processed: true,
                result
            };
        } catch (error) {
            // Mark as failed
            await this.markFailed(signal, error instanceof Error ? error.message : 'Unknown error');
            throw error;
        }
    }
}
// Singleton instance
let deduplicatorInstance = null;
function getSignalDeduplicator(config) {
    if (!deduplicatorInstance) {
        deduplicatorInstance = new SignalDeduplicator(config);
    }
    return deduplicatorInstance;
}
function resetSignalDeduplicator() {
    if (deduplicatorInstance) {
        deduplicatorInstance.clear();
        deduplicatorInstance = null;
    }
}
async function isSignalProcessed(signal) {
    const deduplicator = getSignalDeduplicator();
    return deduplicator.isProcessed(signal);
}
async function markSignalProcessed(signal, result) {
    const deduplicator = getSignalDeduplicator();
    return deduplicator.markProcessed(signal, result);
}
async function shouldProcessSignal(signal) {
    const deduplicator = getSignalDeduplicator();
    return deduplicator.shouldProcess(signal);
}
}),
"[project]/src/lib/signal-processing/stale-signal-detector.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Stale Signal Detector Module
 * Detects and handles signals that have exceeded their TTL (Time To Live)
 * Audit Fix: P1.16 - Implement Stale Signal Detection with 30s TTL
 */ __turbopack_context__.s([
    "StaleSignalDetector",
    ()=>StaleSignalDetector,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getStaleSignalDetector",
    ()=>getStaleSignalDetector
]);
const DEFAULT_CONFIG = {
    defaultTTL: 30000,
    warningThreshold: 0.8,
    checkInterval: 1000,
    maxSignalAge: 300000,
    enableAutoReject: true
};
class StaleSignalDetector {
    signals = new Map();
    config;
    checkInterval;
    handlers = {
        onWarning: new Map(),
        onExpired: new Map(),
        onRejected: new Map()
    };
    metrics = {
        totalTracked: 0,
        activeSignals: 0,
        expiredSignals: 0,
        rejectedSignals: 0,
        averageProcessingTime: 0,
        signalsBySource: {}
    };
    processingTimes = [];
    constructor(config = {}){
        this.config = {
            ...DEFAULT_CONFIG,
            ...config
        };
    }
    /**
   * Track a new signal with TTL
   */ trackSignal(signal) {
        const id = signal.id || this.generateId();
        const ttl = signal.ttl || this.config.defaultTTL;
        const trackedSignal = {
            ...signal,
            id,
            ttl,
            status: 'pending',
            receivedAt: Date.now()
        };
        this.signals.set(id, trackedSignal);
        this.updateMetrics(trackedSignal, 'add');
        console.log(`[StaleDetector] Tracking signal ${id} for ${signal.symbol} with TTL ${ttl}ms`);
        return id;
    }
    /**
   * Mark a signal as processing
   */ markProcessing(id) {
        const signal = this.signals.get(id);
        if (!signal) return false;
        signal.status = 'processing';
        return true;
    }
    /**
   * Mark a signal as executed
   */ markExecuted(id) {
        const signal = this.signals.get(id);
        if (!signal) return false;
        signal.status = 'executed';
        signal.processedAt = Date.now();
        const processingTime = signal.processedAt - signal.receivedAt;
        this.processingTimes.push(processingTime);
        // Keep only last 100 processing times for average calculation
        if (this.processingTimes.length > 100) {
            this.processingTimes.shift();
        }
        this.updateAverageProcessingTime();
        this.updateMetrics(signal, 'execute');
        console.log(`[StaleDetector] Signal ${id} executed in ${processingTime}ms`);
        return true;
    }
    /**
   * Mark a signal as rejected
   */ markRejected(id, reason) {
        const signal = this.signals.get(id);
        if (!signal) return false;
        signal.status = 'rejected';
        signal.processedAt = Date.now();
        signal.rejectionReason = reason;
        this.metrics.rejectedSignals++;
        this.updateMetrics(signal, 'reject');
        console.log(`[StaleDetector] Signal ${id} rejected: ${reason}`);
        return true;
    }
    /**
   * Start monitoring for stale signals
   */ startMonitoring() {
        if (this.checkInterval) {
            console.warn('[StaleDetector] Monitoring already started');
            return;
        }
        this.checkInterval = setInterval(()=>{
            this.checkStaleSignals();
        }, this.config.checkInterval);
        console.log('[StaleDetector] Started monitoring with interval:', this.config.checkInterval);
    }
    /**
   * Stop monitoring
   */ stopMonitoring() {
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
            this.checkInterval = undefined;
            console.log('[StaleDetector] Stopped monitoring');
        }
    }
    /**
   * Check for stale signals
   */ checkStaleSignals() {
        const now = Date.now();
        for (const [id, signal] of this.signals.entries()){
            // Skip non-pending signals
            if (signal.status !== 'pending' && signal.status !== 'processing') continue;
            const age = now - signal.timestamp;
            const elapsed = now - signal.receivedAt;
            const ttlProgress = elapsed / signal.ttl;
            // Check for expiration
            if (elapsed >= signal.ttl || age >= this.config.maxSignalAge) {
                this.handleExpiredSignal(signal);
                continue;
            }
            // Check for warning threshold
            if (ttlProgress >= this.config.warningThreshold && !signal.warningIssued) {
                this.handleWarning(signal);
            }
        }
    }
    /**
   * Handle signal that's about to expire
   */ handleWarning(signal) {
        signal.warningIssued = true;
        const remaining = signal.ttl - (Date.now() - signal.receivedAt);
        console.warn(`[StaleDetector] Signal ${signal.id} approaching expiry. ${remaining}ms remaining.`);
        // Call registered warning handlers
        const handler = this.handlers.onWarning.get(signal.source);
        if (handler) {
            handler(signal);
        }
    }
    /**
   * Handle expired signal
   */ handleExpiredSignal(signal) {
        const age = Date.now() - signal.timestamp;
        if (this.config.enableAutoReject) {
            signal.status = 'expired';
            signal.rejectionReason = `Signal expired (age: ${age}ms, TTL: ${signal.ttl}ms)`;
            this.metrics.expiredSignals++;
            this.metrics.rejectedSignals++;
            console.warn(`[StaleDetector] Signal ${signal.id} auto-rejected. Age: ${age}ms`);
            // Call expired handlers
            const expiredHandler = this.handlers.onExpired.get(signal.source);
            if (expiredHandler) {
                expiredHandler(signal);
            }
            // Call rejected handlers
            const rejectedHandler = this.handlers.onRejected.get(signal.source);
            if (rejectedHandler) {
                rejectedHandler(signal, signal.rejectionReason);
            }
        }
    }
    /**
   * Register event handlers
   */ onWarning(source, handler) {
        this.handlers.onWarning.set(source, handler);
    }
    onExpired(source, handler) {
        this.handlers.onExpired.set(source, handler);
    }
    onRejected(source, handler) {
        this.handlers.onRejected.set(source, handler);
    }
    /**
   * Get signal by ID
   */ getSignal(id) {
        return this.signals.get(id);
    }
    /**
   * Get all active signals
   */ getActiveSignals() {
        return Array.from(this.signals.values()).filter((s)=>s.status === 'pending' || s.status === 'processing');
    }
    /**
   * Get signals by symbol
   */ getSignalsBySymbol(symbol) {
        return Array.from(this.signals.values()).filter((s)=>s.symbol === symbol);
    }
    /**
   * Get signals by bot ID
   */ getSignalsByBot(botId) {
        return Array.from(this.signals.values()).filter((s)=>s.botId === botId);
    }
    /**
   * Check if a signal is still valid
   */ isSignalValid(id) {
        const signal = this.signals.get(id);
        if (!signal) return false;
        const elapsed = Date.now() - signal.receivedAt;
        return elapsed < signal.ttl && signal.status === 'pending';
    }
    /**
   * Get remaining TTL for a signal
   */ getRemainingTTL(id) {
        const signal = this.signals.get(id);
        if (!signal) return 0;
        const elapsed = Date.now() - signal.receivedAt;
        return Math.max(0, signal.ttl - elapsed);
    }
    /**
   * Update metrics
   */ updateMetrics(signal, action) {
        if (action === 'add') {
            this.metrics.totalTracked++;
            this.metrics.activeSignals++;
            this.metrics.signalsBySource[signal.source] = (this.metrics.signalsBySource[signal.source] || 0) + 1;
        } else if (action === 'execute') {
            this.metrics.activeSignals--;
        } else if (action === 'reject') {
            this.metrics.activeSignals--;
        }
    }
    /**
   * Update average processing time
   */ updateAverageProcessingTime() {
        if (this.processingTimes.length === 0) {
            this.metrics.averageProcessingTime = 0;
            return;
        }
        const sum = this.processingTimes.reduce((a, b)=>a + b, 0);
        this.metrics.averageProcessingTime = sum / this.processingTimes.length;
    }
    /**
   * Get current metrics
   */ getMetrics() {
        return {
            ...this.metrics
        };
    }
    /**
   * Clean up old signals
   */ cleanup(maxAge = 3600000) {
        const cutoff = Date.now() - maxAge;
        let cleaned = 0;
        for (const [id, signal] of this.signals.entries()){
            if (signal.status !== 'pending' && signal.status !== 'processing' && signal.receivedAt < cutoff) {
                this.signals.delete(id);
                cleaned++;
            }
        }
        if (cleaned > 0) {
            console.log(`[StaleDetector] Cleaned up ${cleaned} old signals`);
        }
        return cleaned;
    }
    /**
   * Generate unique signal ID
   */ generateId() {
        return `sig_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
   * Get tracked signals count
   */ get size() {
        return this.signals.size;
    }
    /**
   * Graceful shutdown
   */ shutdown() {
        console.log('[StaleDetector] Shutting down...');
        this.stopMonitoring();
        // Auto-reject all pending signals
        for (const signal of this.signals.values()){
            if (signal.status === 'pending') {
                this.handleExpiredSignal(signal);
            }
        }
        console.log('[StaleDetector] Shutdown complete. Final metrics:', this.metrics);
    }
}
// Singleton instance
let detectorInstance = null;
function getStaleSignalDetector(config) {
    if (!detectorInstance) {
        detectorInstance = new StaleSignalDetector(config);
    }
    return detectorInstance;
}
const __TURBOPACK__default__export__ = StaleSignalDetector;
}),
"[project]/src/lib/signal-processing/index.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Signal Processing Module
 * Double-entry protection for signal processing
 * 
 * This module provides deduplication for trading signals to prevent
 * duplicate positions from the same signal (e.g., from Telegram reconnection).
 * 
 * @example
 * ```typescript
 * import {
 *   SignalDeduplicator,
 *   getSignalDeduplicator,
 *   shouldProcessSignal,
 *   markSignalProcessed,
 *   toSignalForDedup,
 * } from '@/lib/signal-processing';
 * 
 * // Using the singleton
 * const deduplicator = getSignalDeduplicator();
 * 
 * // Check if signal was already processed
 * const signal = toSignalForDedup(parsedSignal);
 * const check = await deduplicator.isProcessed(signal);
 * 
 * if (!check.isDuplicate) {
 *   // Process the signal
 *   await processSignal(parsedSignal);
 *   
 *   // Mark as processed
 *   await deduplicator.markExecuted(signal, positionId, tradeId);
 * }
 * ```
 * 
 * @example Using the convenience wrapper
 * ```typescript
 * import { shouldProcessSignal, markSignalProcessed, toSignalForDedup } from '@/lib/signal-processing';
 * 
 * const signal = toSignalForDedup(parsedSignal);
 * const { canProcess, reason } = await shouldProcessSignal(signal);
 * 
 * if (canProcess) {
 *   const positionId = await executeSignal(parsedSignal);
 *   await markSignalProcessed(signal, {
 *     status: 'EXECUTED',
 *     positionId,
 *     processedAt: new Date(),
 *   });
 * }
 * ```
 */ // Types
__turbopack_context__.s([
    "processSignalWithDedup",
    ()=>processSignalWithDedup
]);
// Constants
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/types.ts [app-route] (ecmascript)");
// Signal Cache
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$signal$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/signal-cache.ts [app-route] (ecmascript)");
// Deduplicator
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$deduplicator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/deduplicator.ts [app-route] (ecmascript)");
// Stale Signal Detector
// Audit Fix: P1.16 - Stale Signal Detection with 30s TTL
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$stale$2d$signal$2d$detector$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/stale-signal-detector.ts [app-route] (ecmascript)");
;
;
;
;
async function processSignalWithDedup(signal, processor) {
    const deduplicator = getSignalDeduplicator();
    return deduplicator.processSignal(signal, processor);
}
}),
"[project]/src/lib/signal-parser.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Cornix-Compatible Signal Parser
 * 
 * Based on Cornix documentation: https://help.cornix.io/en/articles/5814956-signal-posting
 * 
 * Signal Format Rules:
 * 1. Keywords can be in ANY order in the text
 * 2. Supports both English and Russian keywords
 * 3. Pair formats: BTCUSDT, BTC/USDT, BTC USDT, BTC (defaults to USDT)
 * 4. SPOT signals contain "spot" or "спот", otherwise FUTURES
 * 
 * Signal Management:
 * - Include direction (long/short) to avoid conflicts when both directions exist
 * - "enter/вход" command for immediate market entry
 */ // ==================== TYPES ====================
/**
 * Entry target with weight for multi-entry DCA strategies
 */ __turbopack_context__.s([
    "determineMarketType",
    ()=>determineMarketType,
    "extractEntryWeights",
    ()=>extractEntryWeights,
    "formatSignal",
    ()=>formatSignal,
    "formatSignalCornix",
    ()=>formatSignalCornix,
    "getSymbolMappings",
    ()=>getSymbolMappings,
    "isManagementCommand",
    ()=>isManagementCommand,
    "isSignalDuplicate",
    ()=>isSignalDuplicate,
    "isSignalUpdateCommand",
    ()=>isSignalUpdateCommand,
    "markSignalAsProcessed",
    ()=>markSignalAsProcessed,
    "normalizeSymbolForExchange",
    ()=>normalizeSymbolForExchange,
    "parseAmountPerTrade",
    ()=>parseAmountPerTrade,
    "parseAndProcessSignal",
    ()=>parseAndProcessSignal,
    "parseBreakoutSignal",
    ()=>parseBreakoutSignal,
    "parseCoinPair",
    ()=>parseCoinPair,
    "parseCornixSignal",
    ()=>parseCornixSignal,
    "parseDirection",
    ()=>parseDirection,
    "parseEntryPrices",
    ()=>parseEntryPrices,
    "parseExchanges",
    ()=>parseExchanges,
    "parseLeverage",
    ()=>parseLeverage,
    "parseManagementCommand",
    ()=>parseManagementCommand,
    "parseMultiEntryWithWeights",
    ()=>parseMultiEntryWithWeights,
    "parseRussianSlang",
    ()=>parseRussianSlang,
    "parseSignal",
    ()=>parseSignal,
    "parseSignalEnhanced",
    ()=>parseSignalEnhanced,
    "parseSignalType",
    ()=>parseSignalType,
    "parseSignalUpdate",
    ()=>parseSignalUpdate,
    "parseSignalWithDedup",
    ()=>parseSignalWithDedup,
    "parseStopLoss",
    ()=>parseStopLoss,
    "parseTakeProfits",
    ()=>parseTakeProfits,
    "parseTrailingConfig",
    ()=>parseTrailingConfig,
    "parseTrailingEntry",
    ()=>parseTrailingEntry,
    "validateMultiEntryConfig",
    ()=>validateMultiEntryConfig,
    "validateSignal",
    ()=>validateSignal
]);
// ==================== SIGNAL DEDUPLICATION ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/index.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$deduplicator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-processing/deduplicator.ts [app-route] (ecmascript)");
// ==================== KEYWORDS (English + Russian) ====================
const KEYWORDS = {
    // Direction
    LONG: [
        "long",
        "лонг",
        "buy",
        "покупка",
        "покупать",
        "buying",
        "longs"
    ],
    SHORT: [
        "short",
        "шорт",
        "sell",
        "продажа",
        "продавать",
        "selling",
        "shorts"
    ],
    // Market type
    SPOT: [
        "spot",
        "спот",
        "спотовая",
        "спотовый",
        "спотовое"
    ],
    FUTURES: [
        "futures",
        "фьючерс",
        "perpetual",
        "перп",
        "фьючерсы"
    ],
    // Entry
    ENTRY: [
        "entry",
        "enter",
        "buy",
        "вход",
        "ent",
        "entrs",
        "войти"
    ],
    ENTRY_ZONE: [
        "entry zone",
        "buy zone",
        "зона входа",
        "зона покупки"
    ],
    // Range/Zone keywords for entry
    RANGE: [
        "range",
        "диапазон",
        "zone",
        "зона"
    ],
    // Take Profit
    TAKE_PROFIT: [
        "take profit",
        "takeprofit",
        "take-profit",
        "tp",
        "target",
        "sell",
        "тейк",
        "тейк профит",
        "цель",
        "таргет",
        "тп"
    ],
    // Stop Loss
    STOP_LOSS: [
        "stop loss",
        "stoploss",
        "stop-loss",
        "stop",
        "sl",
        "стоп",
        "стоп лосс",
        "сл"
    ],
    // Leverage
    LEVERAGE: [
        "leverage",
        "lev",
        "левередж",
        "плечо",
        "лев",
        "lever"
    ],
    ISOLATED: [
        "isolated",
        "изолированная",
        "изолированный",
        "изол",
        "isol"
    ],
    CROSS: [
        "cross",
        "кросс",
        "перекрестная",
        "крос"
    ],
    // Signal Type
    BREAKOUT: [
        "breakout",
        "пробой",
        "above",
        "ниже",
        "below",
        "выше"
    ],
    REGULAR: [
        "regular",
        "обычный",
        "обычная"
    ],
    // Actions
    CLOSE: [
        "close",
        "закрыть",
        "exit",
        "выход",
        "cancel",
        "отмена"
    ],
    // Management commands
    RESET_ID: [
        "id reset",
        "сброс id",
        "reset id",
        "сбросить id"
    ],
    CLEAR_BASE: [
        "clear base",
        "очистить базу",
        "clear database",
        "очистить базу данных"
    ],
    // Market entry
    MARKET_ENTRY: [
        "enter",
        "вход",
        "market",
        "рынок",
        "по рынку"
    ],
    // Exchanges
    EXCHANGES: [
        "exchanges:",
        "exchange:",
        "биржи:",
        "биржа:"
    ]
};
// ==================== HELPER FUNCTIONS ====================
/**
 * Normalize text - lowercase and remove extra spaces
 */ function normalizeText(text) {
    return text.toLowerCase().trim().replace(/\s+/g, ' ');
}
/**
 * Check if text contains any of the keywords
 */ function containsKeyword(text, keywords) {
    const normalized = normalizeText(text);
    return keywords.some((kw)=>{
        const regex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        return regex.test(text);
    });
}
/**
 * Extract all numbers from text
 */ function extractNumbers(text) {
    const numbers = [];
    const regex = /\b(\d+(?:[.,]\d+)?)\b/g;
    let match;
    while((match = regex.exec(text)) !== null){
        const num = parseFloat(match[1].replace(',', '.'));
        if (!isNaN(num) && num > 0) {
            numbers.push(num);
        }
    }
    return numbers;
}
function parseCoinPair(text) {
    const cleanText = text.replace(/[\r\n]+/g, " ");
    // Known quote assets
    const quoteAssets = [
        "USDT",
        "USD",
        "BUSD",
        "USDC",
        "BTC",
        "ETH",
        "BNB"
    ];
    // Pattern 1: BTC/USDT or BTC-USDT or BTC_USDT
    const separatedMatch = cleanText.match(/#?([A-Z]{2,10})\s*[\/\-_]\s*([A-Z]{2,10})/i);
    if (separatedMatch) {
        const base = separatedMatch[1].toUpperCase();
        const quote = separatedMatch[2].toUpperCase();
        return {
            symbol: `${base}${quote}`,
            baseAsset: base,
            quoteAsset: quote
        };
    }
    // Pattern 2: BTC USDT (separated by space)
    // IMPORTANT: Exclude direction/market keywords (short, long, spot, etc.)
    const directionKeywords = [
        "long",
        "short",
        "lonг",
        "шорт",
        "spot",
        "спот",
        "buy",
        "sell",
        "futures"
    ];
    const spaceMatch = cleanText.match(/#?([A-Z]{2,10})\s+([A-Z]{2,10})(?:\s|$)/i);
    if (spaceMatch) {
        const base = spaceMatch[1].toUpperCase();
        const quote = spaceMatch[2].toUpperCase();
        // Skip if second part is a direction/market keyword
        if (!directionKeywords.includes(quote.toLowerCase())) {
            // Verify second part is a quote asset
            if (quoteAssets.includes(quote) || quote.length >= 3) {
                return {
                    symbol: `${base}${quote}`,
                    baseAsset: base,
                    quoteAsset: quote
                };
            }
        }
    }
    // Pattern 3: BTCUSDT (combined)
    const combinedMatch = cleanText.match(/\b([A-Z]{3,10})(USDT|USD|BUSD|USDC)\b/i);
    if (combinedMatch) {
        const base = combinedMatch[1].toUpperCase();
        const quote = combinedMatch[2].toUpperCase();
        return {
            symbol: `${base}${quote}`,
            baseAsset: base,
            quoteAsset: quote
        };
    }
    // Pattern 3.5: BTCUSDT followed by direction (e.g., "btcusdt short leverage...")
    // This handles when the full symbol is followed by direction keyword
    const symbolWithDirection = cleanText.match(/\b([A-Z]{2,10}(?:USDT|USD|BUSD|USDC))\s+(?:long|short|лонг|шорт|buy|sell)/i);
    if (symbolWithDirection) {
        const fullSymbol = symbolWithDirection[1].toUpperCase();
        // Extract base from the symbol
        const quoteMatch = fullSymbol.match(/([A-Z]+)(USDT|USD|BUSD|USDC)$/);
        if (quoteMatch) {
            const base = quoteMatch[1];
            const quote = quoteMatch[2];
            return {
                symbol: fullSymbol,
                baseAsset: base,
                quoteAsset: quote
            };
        }
    }
    // Pattern 4: Just BTC (defaults to USDT)
    const singleMatch = cleanText.match(/(?:^|\s)#?([A-Z]{2,10})(?:\s|$)(?!.*(?:long|short|лонг|шорт|buy|sell))/i);
    if (singleMatch) {
        const base = singleMatch[1].toUpperCase();
        // Check it's not a keyword
        const keywordList = [
            "long",
            "short",
            "spot",
            "entry",
            "stop",
            "tp",
            "sl",
            "buy",
            "sell"
        ];
        if (!keywordList.includes(base.toLowerCase())) {
            return {
                symbol: `${base}USDT`,
                baseAsset: base,
                quoteAsset: "USDT"
            };
        }
    }
    // Pattern 5: Any 2-5 letter token followed by numbers (like SOL at 22)
    const tokenMatch = cleanText.match(/(?:^|\s)([A-Z]{2,5})(?:\s+(?:long|short|лонг|шорт|buy|sell))/i);
    if (tokenMatch) {
        const base = tokenMatch[1].toUpperCase();
        return {
            symbol: `${base}USDT`,
            baseAsset: base,
            quoteAsset: "USDT"
        };
    }
    return null;
}
function determineMarketType(text) {
    if (containsKeyword(text, KEYWORDS.SPOT)) {
        return "SPOT";
    }
    return "FUTURES";
}
function parseDirection(text) {
    const hasLong = containsKeyword(text, KEYWORDS.LONG);
    const hasShort = containsKeyword(text, KEYWORDS.SHORT);
    if (hasLong && !hasShort) return "LONG";
    if (hasShort && !hasLong) return "SHORT";
    // Both or neither - will need to infer from prices later
    return null;
}
function parseLeverage(text) {
    let leverage = 1;
    let type = "ISOLATED";
    // Check for leverage type (check this first)
    if (containsKeyword(text, KEYWORDS.CROSS)) {
        type = "CROSS";
    }
    // Patterns for leverage value
    const patterns = [
        // "leverage 50x" or "lev 50" or "плечо 50"
        /(?:leverage|lev|левередж|плечо|лев)\s*:?\s*(?:isolated|изол|cross|крос)?\s*(\d+)\s*x?/i,
        // "cross 50" or "isolated 50" 
        /(?:isolated|изолированн(?:ая|ый)|isol)\s*\(?\s*(\d+)\s*x?\)?/i,
        /(?:cross|кросс|крос)\s*\(?\s*(\d+)\s*x?\)?/i,
        // "50x" standalone
        /\bx(\d+)\b/i,
        // "x50" standalone
        /\b(\d+)\s*x\b/i
    ];
    for (const pattern of patterns){
        const match = text.match(pattern);
        if (match) {
            const value = parseInt(match[1]);
            if (value > 0 && value <= 1001) {
                leverage = value;
                break;
            }
        }
    }
    return {
        leverage,
        type
    };
}
function parseEntryPrices(text) {
    const prices = [];
    let zone;
    let isBreakout = false;
    let isMarketEntry = false;
    const cleanText = text.replace(/[\r\n]+/g, " ");
    // Check for market entry
    if (containsKeyword(text, KEYWORDS.MARKET_ENTRY)) {
        isMarketEntry = true;
    }
    // Check for breakout
    if (/\b(?:above|below|пробой)\b/i.test(cleanText)) {
        isBreakout = true;
    }
    // ========================================
    // PRIORITY 1: Range/Zone/Диапазон keywords
    // ========================================
    // Pattern: "range 1000 1100" or "range 1000-1100" or "range 1000 - 1100"
    // Pattern: "диапазон 1000 1100" or "диапазон 1000-1100"
    // Pattern: "zone 1000 1100" or "зона 1000-1100"
    // Dash can have any spacing: "1000-1100", "1000- 1100", "1000 -1100", "1000 - 1100"
    const rangePatterns = [
        // "range/диапазон/zone/зона 1000 1100" (space separated)
        /(?:range|диапазон|zone|зона)\s+([\d,.]+)\s+([\d,.]+)(?![\d])/i,
        // "range/диапазон/zone/зона 1000-1100" (dash without/with spaces)
        /(?:range|диапазон|zone|зона)\s+([\d,.]+)\s*[-–]\s*([\d,.]+)/i
    ];
    for (const pattern of rangePatterns){
        const match = cleanText.match(pattern);
        if (match) {
            const min = parseFloat(match[1].replace(/,/g, ""));
            const max = parseFloat(match[2].replace(/,/g, ""));
            if (!isNaN(min) && !isNaN(max) && min > 0 && max > 0) {
                zone = {
                    min: Math.min(min, max),
                    max: Math.max(min, max)
                };
                prices.push(zone.min, zone.max);
                return {
                    prices,
                    zone,
                    isBreakout,
                    isMarketEntry
                };
            }
        }
    }
    // ========================================
    // PRIORITY 2: Entry Zone (classic format)
    // ========================================
    // "Entry Zone: 100-200" or "buy zone 100-200"
    const zoneMatch = cleanText.match(/(?:entry|buy)?\s*zone\s*:?\s*([\d,.]+)\s*[-–to]+\s*([\d,.]+)/i);
    if (zoneMatch) {
        const min = parseFloat(zoneMatch[1].replace(/,/g, ""));
        const max = parseFloat(zoneMatch[2].replace(/,/g, ""));
        if (!isNaN(min) && !isNaN(max) && min > 0 && max > 0) {
            zone = {
                min: Math.min(min, max),
                max: Math.max(min, max)
            };
            prices.push(zone.min, zone.max);
            return {
                prices,
                zone,
                isBreakout,
                isMarketEntry
            };
        }
    }
    // ========================================
    // PRIORITY 3: Entry keyword with prices
    // ========================================
    // "entry 22" or "вход 22" or "entry 22 23 24"
    const entryKeywordMatch = cleanText.match(/(?:entry|enter|buy|вход|ent)\s*:?\s*([\d\s.,]+)/i);
    if (entryKeywordMatch) {
        const numbers = entryKeywordMatch[1].match(/[\d.]+/g);
        if (numbers) {
            for (const num of numbers){
                const price = parseFloat(num);
                if (!isNaN(price) && price > 0 && price < 100000000) {
                    prices.push(price);
                }
            }
        }
    }
    // ========================================
    // PRIORITY 4: Standalone range (no keyword)
    // ========================================
    // "1000-1100" or "1000 - 1100" (if no TP/SL context)
    if (prices.length === 0) {
        // Match range with flexible dash spacing
        const rangeMatch = cleanText.match(/([\d,.]+)\s*[-–]\s*([\d,.]+)/i);
        if (rangeMatch && !cleanText.match(/(?:tp|тп|sl|stop|стоп)/i)) {
            const start = parseFloat(rangeMatch[1].replace(/,/g, ""));
            const end = parseFloat(rangeMatch[2].replace(/,/g, ""));
            if (!isNaN(start) && !isNaN(end) && start > 0 && end > 0) {
                // Check if this looks like a price range (not percentage or small numbers)
                if (start > 1 && end > 1) {
                    zone = {
                        min: Math.min(start, end),
                        max: Math.max(start, end)
                    };
                    prices.push(zone.min, zone.max);
                }
            }
        }
    }
    return {
        prices: [
            ...new Set(prices)
        ].sort((a, b)=>a - b),
        zone,
        isBreakout,
        isMarketEntry
    };
}
function parseMultiEntryWithWeights(text) {
    const cleanText = text.replace(/[\r\n]+/g, " ");
    const targets = [];
    let strategy = "CUSTOM_RATIOS";
    // ========================================
    // FORMAT 1: Indexed with percentage
    // "1) 67000 (50%)" or "1) 67000 - 50%" or "1) 67000: 50%"
    // ========================================
    const indexedWithPercent = cleanText.matchAll(/(?:entry|ent|вход)?\s*(\d+)\s*[\)\.]?\s*:?\s*([\d,.]+)\s*(?:[-:]\s*)?\(?(\d+(?:\.\d+)?)\s*%?\)?/gi);
    const indexedMap = new Map();
    for (const match of indexedWithPercent){
        const index = parseInt(match[1]);
        const price = parseFloat(match[2].replace(/,/g, ""));
        const weight = parseFloat(match[3]);
        if (!isNaN(index) && !isNaN(price) && !isNaN(weight) && index >= 1 && index <= 20 && price > 0 && weight > 0) {
            // Only consider if this looks like an entry (not TP)
            const contextBefore = cleanText.substring(Math.max(0, match.index - 50), match.index);
            if (!/tp|тп|take.?profit|target|цель/i.test(contextBefore)) {
                indexedMap.set(index, {
                    price,
                    weight
                });
            }
        }
    }
    if (indexedMap.size > 1) {
        for (const [index, data] of Array.from(indexedMap.entries()).sort((a, b)=>a[0] - b[0])){
            targets.push({
                index,
                price: data.price,
                weight: data.weight
            });
        }
    }
    // ========================================
    // FORMAT 2: Inline weights "price:weight" or "price weight%"
    // "Entry: 67000:50, 66500:30, 66000:20" or "Entry: 67000 50%, 66500 30%"
    // ========================================
    if (targets.length === 0) {
        // Match entry section
        const entrySectionMatch = cleanText.match(/(?:entry|ent|вход)\s*:?\s*([\d\s,.:;%]+?)(?=(?:tp|тп|take.?profit|stop|sl|стоп|leverage|lev|плечо|$))/i);
        if (entrySectionMatch) {
            const entryText = entrySectionMatch[1];
            // Pattern: "67000:50" or "67000 50%" or "67000:50%"
            const inlineWeightMatches = entryText.matchAll(/([\d,.]+)\s*[:\s]\s*(\d+(?:\.\d+)?)\s*%?/gi);
            const inlineTargets = [];
            for (const match of inlineWeightMatches){
                const price = parseFloat(match[1].replace(/,/g, ""));
                const weight = parseFloat(match[2]);
                if (!isNaN(price) && !isNaN(weight) && price > 0 && weight > 0 && weight <= 100) {
                    inlineTargets.push({
                        price,
                        weight
                    });
                }
            }
            if (inlineTargets.length > 1) {
                inlineTargets.forEach((t, i)=>{
                    targets.push({
                        index: i + 1,
                        price: t.price,
                        weight: t.weight
                    });
                });
            }
        }
    }
    // ========================================
    // FORMAT 3: Separate weights line
    // "Entry: 67000, 66500, 66000"
    // "Weights: 50, 30, 20" or "Entry weights: 50, 30, 20"
    // ========================================
    if (targets.length === 0) {
        const weightsMatch = cleanText.match(/(?:entry\s*)?weights?\s*:?\s*([\d\s,.]+?)(?=(?:tp|тп|take.?profit|stop|sl|стоп|leverage|lev|плечо|entry|вход|$))/i);
        if (weightsMatch) {
            const weightsText = weightsMatch[1];
            const weights = weightsText.match(/[\d.]+/g)?.map((w)=>parseFloat(w)).filter((w)=>!isNaN(w) && w > 0) || [];
            if (weights.length > 1) {
                // Find corresponding entry prices
                const entryResult = parseEntryPrices(text);
                const prices = entryResult.prices;
                if (prices.length === weights.length) {
                    prices.forEach((price, i)=>{
                        targets.push({
                            index: i + 1,
                            price,
                            weight: weights[i]
                        });
                    });
                }
            }
        }
    }
    // ========================================
    // FORMAT 4: DCA notation with multipliers
    // "DCA Entry: 67000 (base), 66500 (1.5x), 66000 (2x)"
    // ========================================
    if (targets.length === 0) {
        const dcaMatch = cleanText.match(/dca\s*(?:entry|ent|вход)?\s*:?\s*([\s\S]+?)(?=(?:tp|тп|take.?profit|stop|sl|стоп|leverage|lev|плечо|$))/i);
        if (dcaMatch) {
            const dcaText = dcaMatch[1];
            // Match: price (multiplier) or price:multiplier
            const dcaEntries = dcaText.matchAll(/([\d,.]+)\s*[\(:]?\s*(\d+(?:\.\d+)?)\s*x\s*\)?/gi);
            const dcaTargets = [];
            for (const match of dcaEntries){
                const price = parseFloat(match[1].replace(/,/g, ""));
                const multiplier = parseFloat(match[2]);
                if (!isNaN(price) && !isNaN(multiplier) && price > 0 && multiplier > 0) {
                    dcaTargets.push({
                        price,
                        multiplier
                    });
                }
            }
            if (dcaTargets.length > 1) {
                // Convert multipliers to weights (normalize to 100%)
                const totalMultiplier = dcaTargets.reduce((sum, t)=>sum + t.multiplier, 0);
                dcaTargets.forEach((t, i)=>{
                    targets.push({
                        index: i + 1,
                        price: t.price,
                        weight: Math.round(t.multiplier / totalMultiplier * 100 * 100) / 100
                    });
                });
                strategy = "DCA";
            }
        }
    }
    // ========================================
    // FORMAT 5: Russian notation
    // "Вход: 67000 (50%), 66500 (30%), 66000 (20%)"
    // ========================================
    if (targets.length === 0) {
        const ruEntryMatch = cleanText.match(/(?:вход|покупка|buy)\s*:?\s*([\d\s,.:%]+?)(?=(?:тп|tp|тейк|stop|sl|стоп|плечо|leverage|$))/i);
        if (ruEntryMatch) {
            const ruText = ruEntryMatch[1];
            // Match: price (percent%) 
            const ruMatches = ruText.matchAll(/([\d,.]+)\s*\((\d+(?:\.\d+)?)\s*%?\)/gi);
            const ruTargets = [];
            for (const match of ruMatches){
                const price = parseFloat(match[1].replace(/,/g, ""));
                const weight = parseFloat(match[2]);
                if (!isNaN(price) && !isNaN(weight) && price > 0 && weight > 0) {
                    ruTargets.push({
                        price,
                        weight
                    });
                }
            }
            if (ruTargets.length > 1) {
                ruTargets.forEach((t, i)=>{
                    targets.push({
                        index: i + 1,
                        price: t.price,
                        weight: t.weight
                    });
                });
            }
        }
    }
    // ========================================
    // VALIDATE AND RETURN
    // ========================================
    if (targets.length < 2) {
        return undefined;
    }
    // Calculate total weight
    const totalWeight = targets.reduce((sum, t)=>sum + t.weight, 0);
    // Validate weights sum to approximately 100%
    if (totalWeight < 95 || totalWeight > 105) {
        // Auto-normalize weights if they don't sum to 100%
        const normalizedTargets = targets.map((t)=>({
                ...t,
                weight: Math.round(t.weight / totalWeight * 100 * 100) / 100
            }));
        return {
            targets: normalizedTargets,
            totalWeight: 100,
            strategy
        };
    }
    // Detect strategy pattern
    if (strategy === "CUSTOM_RATIOS") {
        const weights = targets.map((t)=>t.weight);
        const isEvenlyDivided = weights.every((w)=>Math.abs(w - weights[0]) < 1);
        if (isEvenlyDivided) {
            strategy = "EVENLY_DIVIDED";
        } else {
            // Check if decreasing or increasing
            const isDecreasing = weights.every((w, i)=>i === 0 || w <= weights[i - 1]);
            const isIncreasing = weights.every((w, i)=>i === 0 || w >= weights[i - 1]);
            if (isDecreasing) strategy = "DECREASING";
            if (isIncreasing) strategy = "INCREASING";
        }
    }
    return {
        targets,
        totalWeight: Math.round(totalWeight * 100) / 100,
        strategy
    };
}
function extractEntryWeights(config) {
    return config.targets.map((t)=>t.weight);
}
function validateMultiEntryConfig(config) {
    const errors = [];
    if (config.targets.length < 2) {
        errors.push("At least 2 entry targets required for multi-entry");
    }
    if (config.targets.length > 10) {
        errors.push("Maximum 10 entry targets allowed");
    }
    const totalWeight = config.targets.reduce((sum, t)=>sum + t.weight, 0);
    if (Math.abs(totalWeight - 100) > 1) {
        errors.push(`Weights must sum to 100% (got ${totalWeight.toFixed(2)}%)`);
    }
    for (const target of config.targets){
        if (target.price <= 0) {
            errors.push(`Invalid price at target ${target.index}`);
        }
        if (target.weight <= 0 || target.weight > 100) {
            errors.push(`Invalid weight at target ${target.index} (must be 0-100)`);
        }
    }
    // Check for duplicate prices
    const prices = config.targets.map((t)=>t.price);
    const uniquePrices = new Set(prices);
    if (uniquePrices.size !== prices.length) {
        errors.push("Duplicate entry prices detected");
    }
    return {
        valid: errors.length === 0,
        errors
    };
}
function parseTakeProfits(text) {
    const takeProfits = [];
    const cleanText = text.replace(/[\r\n]+/g, " ");
    // Pattern 1: tp1 20 tp2 30 tp3 40
    const indexedMatches = cleanText.matchAll(/(?:tp|тп|target|цель)\s*(\d+)\s*:?\s*([\d,.]+)/gi);
    const tpMap = new Map();
    for (const match of indexedMatches){
        const index = parseInt(match[1]);
        const price = parseFloat(match[2].replace(/,/g, ""));
        if (!isNaN(price) && price > 0 && index >= 1 && index <= 10) {
            tpMap.set(index, price);
        }
    }
    // If found indexed TPs, convert to array
    if (tpMap.size > 0) {
        const sorted = Array.from(tpMap.entries()).sort((a, b)=>a[0] - b[0]);
        const total = sorted.length;
        for (const [_, price] of sorted){
            takeProfits.push({
                price,
                percentage: Math.round(100 / total)
            });
        }
        return takeProfits;
    }
    // Pattern 2: tp 20 30 40 50 (all TPs after keyword)
    const bulkMatch = cleanText.match(/(?:tp|тп|take\s*profit|target|тейк|цель)\s*:?\s*([\d\s.,]+?)(?=(?:sl|stop|стоп|leverage|lev|плечо|entry|вход|$))/i);
    if (bulkMatch) {
        const numbers = bulkMatch[1].match(/[\d.]+/g);
        if (numbers) {
            const prices = numbers.map((n)=>parseFloat(n)).filter((p)=>!isNaN(p) && p > 0);
            const total = prices.length;
            for (const price of prices){
                takeProfits.push({
                    price,
                    percentage: total > 0 ? Math.round(100 / total) : 100
                });
            }
        }
    }
    return takeProfits;
}
function parseStopLoss(text) {
    const patterns = [
        /(?:stop\s*loss|stoploss|stop-loss|stop|sl|стоп|сл)\s*:?\s*([\d,.]+)/i
    ];
    for (const pattern of patterns){
        const match = text.match(pattern);
        if (match) {
            const price = parseFloat(match[1].replace(/,/g, ""));
            if (!isNaN(price) && price > 0) {
                return price;
            }
        }
    }
    return undefined;
}
function parseTrailingConfig(text) {
    const config = {};
    const cleanText = text.replace(/[\r\n]+/g, " ");
    // Check for "Trailing Configuration:" section
    const trailingSectionMatch = cleanText.match(/Trailing\s*Configuration\s*:?\s*([\s\S]*?)(?=(?:Exchanges|Signal Type|Leverage|Entry|Take-Profit|Stop Targets|$))/i);
    const trailingText = trailingSectionMatch ? trailingSectionMatch[1] : cleanText;
    // Parse Entry trailing
    const entryMatch = trailingText.match(/Entry\s*:\s*(Percentage|Price)\s*\(\s*([\d.]+)\s*%?\s*\)/i);
    if (entryMatch) {
        config.entry = {
            type: entryMatch[1].toLowerCase(),
            value: parseFloat(entryMatch[2])
        };
    }
    // Parse Take-Profit trailing
    const tpMatch = trailingText.match(/Take-Profit\s*:\s*(Percentage|Price)\s*\(\s*([\d.]+)\s*%?\s*\)/i);
    if (tpMatch) {
        config.takeProfit = {
            type: tpMatch[1].toLowerCase(),
            value: parseFloat(tpMatch[2])
        };
    }
    // Parse Stop trailing - 5 types
    // Type 1: Breakeven
    const breakevenMatch = trailingText.match(/Stop\s*:\s*Breakeven\s*(?:-\s*Trigger\s*:\s*(Target|Percent)\s*\(\s*(\d+)\s*%?\s*\))?/i);
    if (breakevenMatch) {
        config.stop = {
            type: "breakeven",
            trigger: breakevenMatch[1] ? {
                type: breakevenMatch[1].toLowerCase(),
                value: parseFloat(breakevenMatch[2])
            } : {
                type: "target",
                value: 1
            }
        };
    }
    // Type 2: Moving Target
    const movingTargetMatch = trailingText.match(/Stop\s*:\s*Moving\s+Target\s*(?:-\s*Trigger\s*:\s*(Target|Percent)\s*\(\s*(\d+)\s*%?\s*\))?/i);
    if (movingTargetMatch) {
        config.stop = {
            type: "moving_target",
            trigger: movingTargetMatch[1] ? {
                type: movingTargetMatch[1].toLowerCase(),
                value: parseFloat(movingTargetMatch[2])
            } : {
                type: "target",
                value: 1
            }
        };
    }
    // Type 3: Moving 2-Target
    const moving2TargetMatch = trailingText.match(/Stop\s*:\s*Moving\s+2-?Target\s*(?:-\s*Trigger\s*:\s*(Target|Percent)\s*\(\s*(\d+)\s*%?\s*\))?/i);
    if (moving2TargetMatch) {
        config.stop = {
            type: "moving_2_target",
            trigger: moving2TargetMatch[1] ? {
                type: moving2TargetMatch[1].toLowerCase(),
                value: parseFloat(moving2TargetMatch[2])
            } : {
                type: "target",
                value: 2
            }
        };
    }
    // Type 4: Percent Below Trigger
    const percentBelowTriggerMatch = trailingText.match(/Stop\s*:\s*Percent\s+Below\s+Trigger\s*(?:-\s*Trigger\s*:\s*(Target|Percent)\s*\(\s*(\d+)\s*%?\s*\))?\s*(?:-\s*Percent\s*\(\s*([\d.]+)\s*%\s*\))?/i);
    if (percentBelowTriggerMatch) {
        config.stop = {
            type: "percent_below_trigger",
            trigger: percentBelowTriggerMatch[1] ? {
                type: percentBelowTriggerMatch[1].toLowerCase(),
                value: parseFloat(percentBelowTriggerMatch[2])
            } : {
                type: "target",
                value: 1
            }
        };
        // Store the trailing percent in entry if needed (for compatibility)
        if (percentBelowTriggerMatch[3]) {
            config.entry = {
                type: "percentage",
                value: parseFloat(percentBelowTriggerMatch[3])
            };
        }
    }
    // Type 5: Percent Below Highest
    const percentBelowHighestMatch = trailingText.match(/Stop\s*:\s*Percent\s+Below\s+Highest\s*(?:-\s*Trigger\s*:\s*(Target|Percent)\s*\(\s*(\d+)\s*%?\s*\))?\s*(?:-\s*Percent\s*\(\s*([\d.]+)\s*%\s*\))?/i);
    if (percentBelowHighestMatch) {
        config.stop = {
            type: "percent_below_highest",
            trigger: percentBelowHighestMatch[1] ? {
                type: percentBelowHighestMatch[1].toLowerCase(),
                value: parseFloat(percentBelowHighestMatch[2])
            } : undefined
        };
        // Store the trailing percent
        if (percentBelowHighestMatch[3]) {
            config.entry = {
                type: "percentage",
                value: parseFloat(percentBelowHighestMatch[3])
            };
        }
    }
    // Return config only if we found something
    if (config.entry || config.takeProfit || config.stop) {
        return config;
    }
    return undefined;
}
function parseAmountPerTrade(text) {
    const result = {};
    // Risk percentage
    const riskMatch = text.match(/(?:risk\s*management|rm|risk|риск)\s*:?\s*(\d+(?:\.\d+)?)\s*%?/i);
    if (riskMatch) {
        result.riskPercentage = parseFloat(riskMatch[1]);
        return result;
    }
    // Regular amount
    const amountMatch = text.match(/(?:amount|invest|max|капитал|сумма)\s*:?\s*(\d+(?:\.\d+)?)\s*%?/i);
    if (amountMatch) {
        result.amount = parseFloat(amountMatch[1]);
    }
    return result;
}
function parseExchanges(text) {
    const exchanges = [];
    const knownExchanges = [
        "binance",
        "bybit",
        "okx",
        "bitget",
        "bingx",
        "huobi",
        "kucoin",
        "gate",
        "mexc",
        "coinbase",
        "бинанс",
        "байбит",
        "окх"
    ];
    const exchangeMatch = text.match(/exchanges?\s*:?\s*([^\n]+)/i);
    if (exchangeMatch) {
        const exchangeText = exchangeMatch[1].toLowerCase();
        for (const exchange of knownExchanges){
            if (exchangeText.includes(exchange)) {
                exchanges.push(exchange.charAt(0).toUpperCase() + exchange.slice(1));
            }
        }
    }
    return exchanges;
}
function parseSignalType(text) {
    if (/signal\s*type\s*:?\s*breakout/i.test(text)) {
        return "BREAKOUT";
    }
    if (/\b(?:above|below|пробой)\b/i.test(text)) {
        return "BREAKOUT";
    }
    return "REGULAR";
}
function parseSignal(text) {
    try {
        const cleanText = text.trim();
        if (!cleanText) return null;
        // Parse coin pair
        const coinPair = parseCoinPair(cleanText);
        if (!coinPair) return null;
        // Determine market type (SPOT vs FUTURES)
        const marketType = determineMarketType(cleanText);
        // Parse direction
        const explicitDirection = parseDirection(cleanText);
        // Parse entry prices
        const entryResult = parseEntryPrices(cleanText);
        const entryPrices = entryResult.prices;
        // Parse multi-entry with weights (DCA strategies)
        const multiEntryConfig = parseMultiEntryWithWeights(cleanText);
        const entryWeights = multiEntryConfig ? extractEntryWeights(multiEntryConfig) : undefined;
        // Parse stop loss
        const stopLoss = parseStopLoss(cleanText);
        // Parse take profits
        const takeProfits = parseTakeProfits(cleanText);
        // Determine direction from prices if not explicit
        let direction;
        if (explicitDirection) {
            direction = explicitDirection;
        } else if (entryPrices.length > 0 && stopLoss) {
            const avgEntry = entryPrices.reduce((a, b)=>a + b, 0) / entryPrices.length;
            direction = stopLoss < avgEntry ? "LONG" : "SHORT";
        } else if (entryPrices.length > 0 && takeProfits.length > 0) {
            const avgEntry = entryPrices.reduce((a, b)=>a + b, 0) / entryPrices.length;
            const avgTP = takeProfits.reduce((a, b)=>a + b.price, 0) / takeProfits.length;
            direction = avgTP > avgEntry ? "LONG" : "SHORT";
        } else {
            direction = "LONG"; // Default
        }
        // Parse leverage (only for futures)
        const { leverage, type: leverageType } = marketType === "FUTURES" ? parseLeverage(cleanText) : {
            leverage: 1,
            type: "ISOLATED"
        };
        // Parse amount
        const { amount: amountPerTrade, riskPercentage } = parseAmountPerTrade(cleanText);
        // Parse exchanges
        const exchanges = parseExchanges(cleanText);
        // Parse signal type
        const signalType = parseSignalType(cleanText);
        // Parse trailing configuration (Cornix-compatible)
        const trailingConfig = parseTrailingConfig(cleanText);
        // Check for close signal
        const isClose = containsKeyword(cleanText, KEYWORDS.CLOSE);
        // Calculate confidence
        let confidence = 0.5;
        if (coinPair) confidence += 0.1;
        if (entryPrices.length > 0) confidence += 0.2;
        if (stopLoss) confidence += 0.1;
        if (takeProfits.length > 0) confidence += 0.1;
        if (explicitDirection) confidence += 0.1;
        if (trailingConfig) confidence += 0.05; // Boost confidence for trailing config
        if (multiEntryConfig) confidence += 0.05; // Boost confidence for multi-entry config
        return {
            symbol: coinPair.symbol,
            baseAsset: coinPair.baseAsset,
            quoteAsset: coinPair.quoteAsset,
            direction,
            action: isClose ? "CLOSE" : entryResult.isMarketEntry ? "BUY" : "BUY",
            marketType,
            entryPrices,
            entryZone: entryResult.zone,
            entryWeights,
            multiEntryConfig,
            stopLoss,
            takeProfits,
            leverage,
            leverageType,
            signalType,
            trailingConfig,
            amountPerTrade,
            riskPercentage,
            exchanges,
            confidence: Math.min(confidence, 1),
            rawText: cleanText
        };
    } catch (error) {
        console.error("Parse signal error:", error);
        return null;
    }
}
function parseManagementCommand(text) {
    const cleanText = text.trim();
    const lowerText = cleanText.toLowerCase();
    // Check for RESET_ID command
    if (containsKeyword(cleanText, KEYWORDS.RESET_ID)) {
        return {
            type: "RESET_ID"
        };
    }
    // Check for CLEAR_BASE command
    if (containsKeyword(cleanText, KEYWORDS.CLEAR_BASE)) {
        return {
            type: "CLEAR_BASE"
        };
    }
    // Parse symbol and direction
    const coinPair = parseCoinPair(cleanText);
    if (!coinPair) return null;
    const marketType = determineMarketType(cleanText);
    const direction = parseDirection(cleanText);
    // Check for market entry: "btcusdt enter" or "btcusdt вход"
    if (containsKeyword(cleanText, KEYWORDS.MARKET_ENTRY) && !containsKeyword(cleanText, KEYWORDS.CLOSE)) {
        return {
            type: "MARKET_ENTRY",
            symbol: coinPair.symbol,
            direction: direction || undefined,
            marketType
        };
    }
    // Check for CLOSE command: "btcusdt long close" or "btcusdt закрыть"
    if (containsKeyword(cleanText, KEYWORDS.CLOSE)) {
        return {
            type: "CLOSE_SIGNAL",
            symbol: coinPair.symbol,
            direction: direction || undefined,
            marketType
        };
    }
    // Check for TP update: "btcusdt long tp2 100" or "тп2 100"
    const tpMatch = cleanText.match(/(?:tp|тп)\s*(\d+)\s+([\d,.]+)/i);
    if (tpMatch) {
        const tpIndex = parseInt(tpMatch[1]);
        const tpPrice = parseFloat(tpMatch[2].replace(/,/g, ""));
        if (!isNaN(tpIndex) && !isNaN(tpPrice) && tpIndex >= 1 && tpIndex <= 10) {
            return {
                type: "UPDATE_TP",
                symbol: coinPair.symbol,
                direction: direction || undefined,
                marketType,
                tpIndex,
                tpPrice
            };
        }
    }
    // Check for SL update: "btcusdt long sl 95" or "стоп 95"
    const slMatch = cleanText.match(/(?:sl|stop|стоп|сл)\s+([\d,.]+)/i);
    if (slMatch) {
        const slPrice = parseFloat(slMatch[1].replace(/,/g, ""));
        if (!isNaN(slPrice) && slPrice > 0) {
            return {
                type: "UPDATE_SL",
                symbol: coinPair.symbol,
                direction: direction || undefined,
                marketType,
                slPrice
            };
        }
    }
    return null;
}
function isManagementCommand(text) {
    const command = parseManagementCommand(text);
    return command !== null && (command.type === "RESET_ID" || command.type === "CLEAR_BASE");
}
function isSignalUpdateCommand(text) {
    const command = parseManagementCommand(text);
    return command !== null && [
        "UPDATE_TP",
        "UPDATE_SL",
        "CLOSE_SIGNAL",
        "MARKET_ENTRY"
    ].includes(command.type);
}
function validateSignal(signal) {
    const errors = [];
    if (!signal.symbol) {
        errors.push("Symbol is required");
    }
    if (!signal.baseAsset || !signal.quoteAsset) {
        errors.push("Base and quote assets are required");
    }
    if (signal.action !== "CLOSE" && signal.action !== "MARKET_ENTRY" && signal.entryPrices.length === 0) {
        errors.push("Entry prices are required for new signals");
    }
    if (signal.entryPrices.length > 10) {
        errors.push("Maximum 10 entry prices allowed");
    }
    if (signal.takeProfits.length > 10) {
        errors.push("Maximum 10 take profit targets allowed");
    }
    if (signal.stopLoss && signal.entryPrices.length > 0) {
        const avgEntry = signal.entryPrices.reduce((a, b)=>a + b, 0) / signal.entryPrices.length;
        if (signal.direction === "LONG" && signal.stopLoss >= avgEntry) {
            errors.push("Stop loss must be below entry price for LONG signals");
        }
        if (signal.direction === "SHORT" && signal.stopLoss <= avgEntry) {
            errors.push("Stop loss must be above entry price for SHORT signals");
        }
    }
    if (signal.leverage < 1 || signal.leverage > 1001) {
        errors.push("Leverage must be between 1 and 1001");
    }
    return {
        valid: errors.length === 0,
        errors
    };
}
function formatSignal(signal) {
    const lines = [];
    const directionIcon = signal.direction === "LONG" ? "🟢" : "🔴";
    lines.push(`${directionIcon} <b>#${signal.symbol}</b> ${signal.marketType}`);
    lines.push("");
    lines.push(`<b>Direction:</b> ${signal.direction}`);
    lines.push(`<b>Signal Type:</b> ${signal.signalType}`);
    if (signal.entryPrices.length > 0) {
        if (signal.entryZone) {
            lines.push(`<b>Entry Zone:</b> ${signal.entryZone.min} - ${signal.entryZone.max}`);
        } else if (signal.entryWeights && signal.entryWeights.length > 0) {
            lines.push(`<b>Entry Targets (Weighted):</b>`);
            signal.entryPrices.forEach((price, i)=>{
                const weight = signal.entryWeights?.[i] || 0;
                lines.push(`  ${i + 1}) ${price} (${weight}%)`);
            });
        } else {
            lines.push(`<b>Entry:</b> ${signal.entryPrices.join(", ")}`);
        }
    }
    // Display multi-entry strategy if available
    if (signal.multiEntryConfig) {
        lines.push(`<b>Entry Strategy:</b> ${signal.multiEntryConfig.strategy}`);
    }
    if (signal.takeProfits.length > 0) {
        lines.push(`<b>Take Profits:</b>`);
        signal.takeProfits.forEach((tp, i)=>{
            lines.push(`  TP${i + 1}: ${tp.price} (${tp.percentage}%)`);
        });
    }
    if (signal.stopLoss) {
        lines.push(`<b>Stop Loss:</b> ${signal.stopLoss}`);
    }
    if (signal.marketType === "FUTURES") {
        lines.push(`<b>Leverage:</b> ${signal.leverageType} (${signal.leverage}x)`);
    }
    if (signal.exchanges.length > 0) {
        lines.push(`<b>Exchanges:</b> ${signal.exchanges.join(", ")}`);
    }
    return lines.join("\n");
}
function formatSignalCornix(signal) {
    const lines = [];
    lines.push(`⚡⚡ #${signal.baseAsset}/${signal.quoteAsset} ⚡⚡`);
    if (signal.exchanges.length > 0) {
        lines.push(`Exchanges: ${signal.exchanges.join(", ")}`);
    }
    lines.push(`Signal Type: ${signal.signalType} (${signal.direction})`);
    if (signal.marketType === "FUTURES") {
        lines.push(`Leverage: ${signal.leverageType} (${signal.leverage}X)`);
    }
    if (signal.entryZone) {
        lines.push(`Entry Zone: ${signal.entryZone.min} - ${signal.entryZone.max}`);
    } else if (signal.entryPrices.length > 0) {
        if (signal.entryPrices.length === 1) {
            lines.push(`Entry: ${signal.entryPrices[0]}`);
        } else {
            lines.push(`Entry Targets:`);
            signal.entryPrices.forEach((price, i)=>{
                lines.push(`${i + 1}) ${price}`);
            });
        }
    }
    if (signal.takeProfits.length > 0) {
        lines.push(`Take-Profit Targets:`);
        signal.takeProfits.forEach((tp, i)=>{
            lines.push(`${i + 1}) ${tp.price}`);
        });
    }
    if (signal.stopLoss) {
        lines.push(`Stop Targets:`);
        lines.push(`1) ${signal.stopLoss}`);
    }
    return lines.join("\n");
}
function parseCornixSignal(text) {
    const signal = parseSignal(text);
    if (!signal) return null;
    const warnings = [];
    // Check for missing critical fields
    if (signal.entryPrices.length === 0 && signal.action !== "CLOSE") {
        warnings.push("No entry prices specified");
    }
    if (!signal.stopLoss && signal.action !== "CLOSE") {
        warnings.push("No stop loss specified");
    }
    if (signal.takeProfits.length === 0 && signal.action !== "CLOSE") {
        warnings.push("No take profit targets specified");
    }
    // Determine breakout direction
    const cleanText = text.toLowerCase();
    let breakoutDirection;
    if (/\babove\b/.test(cleanText)) {
        breakoutDirection = "above";
    } else if (/\bbelow\b/.test(cleanText)) {
        breakoutDirection = "below";
    }
    return {
        ...signal,
        isBreakout: signal.signalType === "BREAKOUT",
        breakoutDirection,
        parseWarnings: warnings
    };
}
;
async function parseSignalWithDedup(text) {
    // Parse the signal first
    const signal = parseSignal(text);
    if (!signal) {
        return {
            signal: null,
            isDuplicate: false
        };
    }
    // Convert to dedup format
    const signalForDedup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSignalForDedup"])(signal);
    // Check if already processed
    const checkResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$deduplicator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["shouldProcessSignal"])(signalForDedup);
    return {
        signal,
        isDuplicate: !checkResult.canProcess,
        duplicateReason: checkResult.reason,
        originalSignalId: checkResult.originalSignal?.id
    };
}
async function markSignalAsProcessed(signal, result) {
    const signalForDedup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSignalForDedup"])(signal);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$deduplicator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["markSignalProcessed"])(signalForDedup, result);
}
async function parseAndProcessSignal(text, processor) {
    // Parse the signal
    const parseResult = await parseSignalWithDedup(text);
    if (!parseResult.signal) {
        return {
            processed: false,
            signal: null,
            isDuplicate: false,
            error: 'Failed to parse signal'
        };
    }
    // Check for duplicate
    if (parseResult.isDuplicate) {
        return {
            processed: false,
            signal: parseResult.signal,
            isDuplicate: true,
            duplicateReason: parseResult.duplicateReason
        };
    }
    try {
        // Execute the processor
        const result = await processor(parseResult.signal);
        // Mark as executed
        await markSignalAsProcessed(parseResult.signal, {
            status: 'EXECUTED',
            processedAt: new Date()
        });
        return {
            processed: true,
            signal: parseResult.signal,
            result,
            isDuplicate: false
        };
    } catch (error) {
        // Mark as failed
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        await markSignalAsProcessed(parseResult.signal, {
            status: 'FAILED',
            error: errorMessage,
            processedAt: new Date()
        });
        return {
            processed: false,
            signal: parseResult.signal,
            isDuplicate: false,
            error: errorMessage
        };
    }
}
async function isSignalDuplicate(signal) {
    const signalForDedup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSignalForDedup"])(signal);
    const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$processing$2f$deduplicator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["shouldProcessSignal"])(signalForDedup);
    return {
        isDuplicate: !result.canProcess,
        reason: result.reason,
        originalSignalId: result.originalSignal?.id
    };
}
function parseBreakoutSignal(text) {
    const cleanText = text.toLowerCase();
    // Pattern: "breakout above/below PRICE"
    const breakoutMatch = cleanText.match(/(?:breakout|пробой)\s+(?:above|выше|below|ниже)\s+([\d,.]+)/i);
    if (breakoutMatch) {
        const price = parseFloat(breakoutMatch[1].replace(/,/g, ''));
        const direction = /above|выше/i.test(cleanText) ? 'above' : 'below';
        return {
            isBreakout: true,
            breakoutLevel: price,
            breakoutDirection: direction,
            triggerPrice: price
        };
    }
    // Pattern: "above PRICE" or "below PRICE" without explicit breakout keyword
    const simpleBreakoutMatch = cleanText.match(/\b(above|below|выше|ниже)\s+([\d,.]+)/i);
    if (simpleBreakoutMatch) {
        const direction = /above|выше/i.test(simpleBreakoutMatch[1]) ? 'above' : 'below';
        const price = parseFloat(simpleBreakoutMatch[2].replace(/,/g, ''));
        return {
            isBreakout: true,
            breakoutLevel: price,
            breakoutDirection: direction,
            triggerPrice: price
        };
    }
    return {
        isBreakout: false
    };
}
function parseTrailingEntry(text) {
    const cleanText = text.toLowerCase();
    // Pattern: "market when drops below/rises above PRICE"
    const trailingMatch = cleanText.match(/(?:market|рынок|по рынку)\s+when\s+(?:drops|falls|упадет|falls?ет)\s+(?:below|ниже)\s+([\d,.]+)/i) || cleanText.match(/(?:market|рынок|по рынку)\s+when\s+(?:rises|goes|поднимет(?:ся)?)\s+(?:above|выше)\s+([\d,.]+)/i);
    if (trailingMatch) {
        const price = parseFloat(trailingMatch[1].replace(/,/g, ''));
        const isBelow = /below|ниже/i.test(cleanText);
        return {
            hasTrailingEntry: true,
            triggerCondition: isBelow ? 'below' : 'above',
            triggerPrice: price,
            entryType: 'market'
        };
    }
    return {
        hasTrailingEntry: false
    };
}
/**
 * RUSSIAN SLANG PATTERNS
 * 
 * Common Russian trading slang patterns:
 * - "БТК/УСДТ ЛОНГ" - BTC/USDT LONG (Cyrillic)
 * - "БТК ЛОНГ ВХОД 67000" - BTC LONG ENTRY 67000
 * - "ПРОДАЖА ЭФИРА" - SELL ETH
 * - "ПОКУПКА БИТКА" - BUY BTC
 */ const RUSSIAN_SYMBOL_MAP = {
    'биткоин': 'BTC',
    'биток': 'BTC',
    'битка': 'BTC',
    'битк': 'BTC',
    'бтк': 'BTC',
    'эфир': 'ETH',
    'эфирик': 'ETH',
    'эфирка': 'ETH',
    'эф': 'ETH',
    'эфи': 'ETH',
    'эфира': 'ETH',
    'соло': 'SOL',
    'сол': 'SOL',
    'солана': 'SOL',
    'крипта': '',
    'альт': '',
    'альтик': ''
};
const RUSSIAN_DIRECTION_MAP = {
    'лонг': 'LONG',
    'лонги': 'LONG',
    'покупка': 'LONG',
    'покупаем': 'LONG',
    'покупать': 'LONG',
    'шорт': 'SHORT',
    'шорты': 'SHORT',
    'продажа': 'SHORT',
    'продаем': 'SHORT',
    'продавать': 'SHORT',
    'продажу': 'SHORT'
};
function parseRussianSlang(text) {
    let normalizedText = text;
    let symbol;
    let direction;
    const lowerText = text.toLowerCase();
    // Check for Russian symbols
    for (const [russian, english] of Object.entries(RUSSIAN_SYMBOL_MAP)){
        if (lowerText.includes(russian) && english) {
            symbol = english;
            normalizedText = normalizedText.replace(new RegExp(russian, 'gi'), english);
            break;
        }
    }
    // Check for Russian directions
    for (const [russian, english] of Object.entries(RUSSIAN_DIRECTION_MAP)){
        if (lowerText.includes(russian)) {
            direction = english;
            normalizedText = normalizedText.replace(new RegExp(russian, 'gi'), english);
            break;
        }
    }
    // Handle "БТК/УСДТ" pattern (Cyrillic)
    const cyrillicPairMatch = normalizedText.match(/([А-Яа-я]+)\s*[\/\s]\s*([А-Яа-я]+)/i);
    if (cyrillicPairMatch) {
        const base = cyrillicPairMatch[1].toUpperCase();
        const quote = cyrillicPairMatch[2].toUpperCase();
        // Convert common Cyrillic symbols to Latin
        const cyrillicToLatin = {
            'БТК': 'BTC',
            'УСДТ': 'USDT',
            'УСД': 'USD',
            'ЭФИР': 'ETH',
            'СОЛ': 'SOL',
            'БНБ': 'BNB'
        };
        const latinBase = cyrillicToLatin[base] || base;
        const latinQuote = cyrillicToLatin[quote] || quote;
        if (latinBase !== base || latinQuote !== quote) {
            normalizedText = normalizedText.replace(cyrillicPairMatch[0], `${latinBase}/${latinQuote}`);
            if (!symbol) symbol = latinBase;
        }
    }
    return {
        symbol,
        direction,
        normalizedText
    };
}
function parseSignalUpdate(text) {
    const cleanText = text.trim();
    const lowerText = cleanText.toLowerCase();
    // Pattern: "UPDATE #1234: Move TP1 to 68000"
    const updateMatch = cleanText.match(/(?:update|обновление|#)(\d+)\s*:?\s*(.+)/i);
    if (updateMatch) {
        const signalId = parseInt(updateMatch[1]);
        const updateContent = updateMatch[2].toLowerCase();
        // Check for TP update
        const tpMatch = updateContent.match(/(?:move\s+)?tp(\d)\s+(?:to\s+)?([\d,.]+)/i);
        if (tpMatch) {
            return {
                type: 'UPDATE_TP',
                signalId,
                tpIndex: parseInt(tpMatch[1]),
                newPrice: parseFloat(tpMatch[2].replace(/,/g, ''))
            };
        }
        // Check for SL update
        const slMatch = updateContent.match(/(?:move\s+)?(?:sl|stop)\s+(?:to\s+)?([\d,.]+)/i);
        if (slMatch) {
            return {
                type: 'UPDATE_SL',
                signalId,
                newPrice: parseFloat(slMatch[1].replace(/,/g, ''))
            };
        }
        // Check for breakeven
        if (/breakeven|безубыток/i.test(updateContent)) {
            return {
                type: 'MOVE_TO_BREAKEVEN',
                signalId
            };
        }
        // Check for cancel
        if (/cancel|отмена/i.test(updateContent)) {
            return {
                type: 'CANCEL_SIGNAL',
                signalId
            };
        }
        // Check for partial close
        const partialMatch = updateContent.match(/close\s+(\d+)%?/i);
        if (partialMatch) {
            return {
                type: 'PARTIAL_CLOSE',
                signalId,
                percentage: parseInt(partialMatch[1])
            };
        }
    }
    // Pattern: "Move stop to breakeven" (without signal ID)
    if (/(?:move\s+)?(?:stop|sl)\s+to\s+breakeven/i.test(lowerText) || /на\s+безубыток/i.test(lowerText)) {
        return {
            type: 'MOVE_TO_BREAKEVEN'
        };
    }
    return null;
}
/**
 * MULTI-EXCHANGE SYMBOL MAPPING
 * 
 * Different exchanges may use different symbol formats:
 * - Binance: BTCUSDT
 * - Bybit: BTCUSDT
 * - OKX: BTC-USDT-SWAP
 * - Bitget: BTCUSDT
 * 
 * This function normalizes symbols across exchanges.
 */ const EXCHANGE_SYMBOL_FORMATS = {
    binance: {
        parsePattern: /^([A-Z]+)(USDT|USD|BUSD|USDC)$/,
        formatTemplate: (base, quote)=>`${base}${quote}`
    },
    bybit: {
        parsePattern: /^([A-Z]+)(USDT|USD)$/,
        formatTemplate: (base, quote)=>`${base}${quote}`
    },
    okx: {
        parsePattern: /^([A-Z]+)-([A-Z]+)(?:-SWAP)?$/,
        formatTemplate: (base, quote)=>`${base}-${quote}`
    },
    bitget: {
        parsePattern: /^([A-Z]+)(USDT|USD)_UMCBL$/,
        formatTemplate: (base, quote)=>`${base}${quote}`
    }
};
function normalizeSymbolForExchange(symbol, targetExchange) {
    // Extract base and quote from symbol
    let base = '';
    let quote = 'USDT';
    // Try to parse existing symbol
    for (const [, config] of Object.entries(EXCHANGE_SYMBOL_FORMATS)){
        const match = symbol.match(config.parsePattern);
        if (match) {
            base = match[1];
            quote = match[2];
            break;
        }
    }
    // Default parsing
    if (!base) {
        const usdtMatch = symbol.match(/^([A-Z]+)(USDT|USD|BUSD|USDC)$/i);
        if (usdtMatch) {
            base = usdtMatch[1].toUpperCase();
            quote = usdtMatch[2].toUpperCase();
        } else {
            base = symbol.toUpperCase();
        }
    }
    // Get format config for target exchange
    const exchangeKey = targetExchange.toLowerCase();
    const formatConfig = EXCHANGE_SYMBOL_FORMATS[exchangeKey];
    if (formatConfig) {
        return formatConfig.formatTemplate(base, quote);
    }
    // Default format (Binance-style)
    return `${base}${quote}`;
}
function getSymbolMappings(symbol) {
    const mappings = {};
    for (const exchange of Object.keys(EXCHANGE_SYMBOL_FORMATS)){
        mappings[exchange] = normalizeSymbolForExchange(symbol, exchange);
    }
    return mappings;
}
function parseSignalEnhanced(text) {
    // First, apply Russian slang normalization
    const { normalizedText, direction: russianDirection } = parseRussianSlang(text);
    // Check for signal updates
    const updateCommand = parseSignalUpdate(normalizedText);
    if (updateCommand) {
        // Return a signal with update action
        const baseSignal = parseSignal(normalizedText);
        if (baseSignal) {
            return {
                ...baseSignal,
                action: 'UPDATE_TP',
                direction: russianDirection || baseSignal.direction,
                updateTpIndex: updateCommand.tpIndex,
                updateTpPrice: updateCommand.newPrice
            };
        }
    }
    // Parse breakout signal
    const breakout = parseBreakoutSignal(normalizedText);
    // Parse trailing entry
    const trailingEntry = parseTrailingEntry(normalizedText);
    // Parse base signal
    const baseSignal = parseSignal(normalizedText);
    if (!baseSignal) return null;
    // Apply enhancements
    if (breakout.isBreakout) {
        baseSignal.signalType = 'BREAKOUT';
        baseSignal.entryPrices = breakout.breakoutLevel ? [
            breakout.breakoutLevel
        ] : baseSignal.entryPrices;
    }
    if (trailingEntry.hasTrailingEntry) {
        baseSignal.isMarketEntry = true;
        baseSignal.trailingConfig = {
            entry: {
                type: 'price',
                value: trailingEntry.triggerPrice || 0
            }
        };
    }
    // Override direction from Russian slang if detected
    if (russianDirection) {
        baseSignal.direction = russianDirection;
    }
    return baseSignal;
}
}),
"[project]/src/lib/default-user.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDefaultUserId",
    ()=>getDefaultUserId,
    "getDefaultUserIdSync",
    ()=>getDefaultUserIdSync
]);
/**
 * Default User Helper
 * 
 * Для личной платформы - обеспечивает наличие дефолтного пользователя
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
;
const DEFAULT_USER_ID = "default-user";
const DEFAULT_USER_EMAIL = "user@citarion.local";
async function getDefaultUserId() {
    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findUnique({
        where: {
            id: DEFAULT_USER_ID
        }
    });
    if (!user) {
        try {
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
                data: {
                    id: DEFAULT_USER_ID,
                    email: DEFAULT_USER_EMAIL,
                    name: "User"
                }
            });
        } catch (error) {
            // Handle race condition - another request may have created the user
            if (error instanceof __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].PrismaClientKnownRequestError && error.code === 'P2002') {
                // Unique constraint violation - user already exists, fetch it
                user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findUnique({
                    where: {
                        id: DEFAULT_USER_ID
                    }
                });
                if (!user) {
                    throw new Error('Failed to get default user after constraint violation');
                }
            } else {
                throw error;
            }
        }
    }
    return user.id;
}
function getDefaultUserIdSync() {
    return DEFAULT_USER_ID;
}
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/punycode [external] (punycode, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("punycode", () => require("punycode"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/lib/telegram-bot-v2.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TelegramBotV2",
    ()=>TelegramBotV2,
    "executeSignal",
    ()=>executeSignal,
    "formatSignalMessage",
    ()=>formatSignalMessage,
    "getNextSignalId",
    ()=>getNextSignalId,
    "getTelegramBotV2",
    ()=>getTelegramBotV2,
    "handleBalanceCommand",
    ()=>handleBalanceCommand,
    "handleClearBaseCommand",
    ()=>handleClearBaseCommand,
    "handleCloseAllCommand",
    ()=>handleCloseAllCommand,
    "handleDeleteSignalsCommand",
    ()=>handleDeleteSignalsCommand,
    "handleHelpCommand",
    ()=>handleHelpCommand,
    "handleMenuCommand",
    ()=>handleMenuCommand,
    "handlePositionsCommand",
    ()=>handlePositionsCommand,
    "handleResetIdCommand",
    ()=>handleResetIdCommand,
    "handleSignalsCommand",
    ()=>handleSignalsCommand,
    "handleStartCommand",
    ()=>handleStartCommand,
    "handleStatusCommand",
    ()=>handleStatusCommand,
    "handleSwitchModeCommand",
    ()=>handleSwitchModeCommand,
    "handleTemplateDetail",
    ()=>handleTemplateDetail,
    "handleTemplatesCommand",
    ()=>handleTemplatesCommand,
    "initializeTelegramBotV2",
    ()=>initializeTelegramBotV2,
    "parseSignalFromMessage",
    ()=>parseSignalFromMessage,
    "sendMessage",
    ()=>sendMessage,
    "verifyTelegramWebhook",
    ()=>verifyTelegramWebhook
]);
/**
 * Telegram Bot V2 for CITARION
 * Full-featured bot with inline keyboards, authorization, and position management
 * 
 * Features:
 * - Inline Keyboards for interactive control
 * - Commands: /start, /help, /status, /positions, /balance, /settings
 * - User authorization via telegramId
 * - Position management via inline buttons
 * - Signal parsing from messages
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/telegraf/lib/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-parser.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/default-user.ts [app-route] (ecmascript)");
;
;
;
;
class TelegramBotV2 {
    bot;
    botInfo;
    isInitialized = false;
    constructor(token){
        const botToken = token || process.env.TELEGRAM_BOT_TOKEN;
        if (!botToken) {
            throw new Error("TELEGRAM_BOT_TOKEN is not configured");
        }
        this.bot = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Telegraf"](botToken);
        this.setupSession();
        this.setupMiddleware();
        this.setupCommands();
        this.setupInlineKeyboards();
        this.setupSignalHandler();
    }
    // ==================== INITIALIZATION ====================
    setupSession() {
        // Simple in-memory session storage
        this.bot.use((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["session"])({
            defaultSession: ()=>({
                    userId: undefined,
                    mode: "DEMO",
                    selectedPositionId: undefined,
                    lastAction: undefined
                })
        }));
    }
    setupMiddleware() {
        // Authorization middleware
        this.bot.use(async (ctx, next)=>{
            const telegramId = ctx.from?.id;
            if (telegramId) {
                const user = await this.authorizeUser(telegramId);
                if (user) {
                    ctx.session.userId = user.id;
                    ctx.session.mode = user.currentMode || "DEMO";
                }
            }
            return next();
        });
        // Logging middleware
        this.bot.use(async (ctx, next)=>{
            const start = Date.now();
            const result = await next();
            const duration = Date.now() - start;
            console.log(`[TelegramBot] ${ctx.updateType} - ${duration}ms`);
            return result;
        });
    }
    // ==================== AUTHORIZATION ====================
    async authorizeUser(telegramId) {
        try {
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst({
                where: {
                    telegramId: String(telegramId)
                },
                select: {
                    id: true,
                    currentMode: true
                }
            });
            return user;
        } catch (error) {
            console.error("[TelegramBot] Authorization error:", error);
            return null;
        }
    }
    async linkTelegramAccount(telegramId, linkCode) {
        try {
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst({
                where: {
                    telegramLinkCode: linkCode,
                    telegramLinkExpiry: {
                        gte: new Date()
                    }
                }
            });
            if (!user) {
                return false;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.update({
                where: {
                    id: user.id
                },
                data: {
                    telegramId: String(telegramId),
                    telegramVerified: true,
                    telegramLinkCode: null,
                    telegramLinkExpiry: null
                }
            });
            return true;
        } catch (error) {
            console.error("[TelegramBot] Link account error:", error);
            return false;
        }
    }
    async generateLinkCode(userId) {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        const expiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.update({
            where: {
                id: userId
            },
            data: {
                telegramLinkCode: code,
                telegramLinkExpiry: expiry
            }
        });
        return code;
    }
    // ==================== COMMANDS ====================
    setupCommands() {
        // /start command
        this.bot.command("start", async (ctx)=>{
            const telegramId = ctx.from.id;
            const args = ctx.message.text.split(" ").slice(1);
            // Check if this is a link attempt
            if (args.length > 0 && args[0].startsWith("link_")) {
                const linkCode = args[0].replace("link_", "");
                const success = await this.linkTelegramAccount(telegramId, linkCode);
                if (success) {
                    await ctx.reply("✅ *Аккаунт успешно привязан!*\n\nТеперь вы можете управлять торговлей через Telegram.", {
                        parse_mode: "Markdown"
                    });
                } else {
                    await ctx.reply("❌ *Ошибка привязки*\n\nКод недействителен или истёк. Попробуйте снова.", {
                        parse_mode: "Markdown"
                    });
                }
                return;
            }
            // Check authorization
            if (!ctx.session.userId) {
                await ctx.reply("⚠️ *Требуется авторизация*\n\nВаш Telegram аккаунт не привязан к CITARION.\n\n" + "Для привязки:\n1. Войдите в систему на сайте\n2. Перейдите в настройки\n3. Нажмите \"Привязать Telegram\"", {
                    parse_mode: "Markdown"
                });
                return;
            }
            const message = `🤖 *Добро пожаловать в CITARION!*

Продвинутая платформа автоматической торговли.

📊 *Основные команды:*
/status — Статус системы
/positions — Открытые позиции
/balance — Баланс аккаунта
/settings — Настройки бота
/help — Справка по командам

⚡ *Управление позициями:*
Используйте inline-кнопки под сообщениями для управления позициями.

📈 *Сигналы:*
Отправьте торговый сигнал в формате Cornix для автоматического парсинга.`;
            await ctx.reply(message, {
                parse_mode: "Markdown"
            });
        });
        // /help command
        this.bot.command("help", async (ctx)=>{
            const message = `📚 *Справка CITARION Bot*

🎮 *Режимы торговли:*
• DEMO — Виртуальная торговля с 10,000 USDT
• REAL — Реальная торговля (требует API ключи)

📝 *Формат сигналов (Cornix):*

\`\`\`
BTCUSDT long leverage 50x cross
entry 67000 66500 66000
tp 70000 71000 72000
sl 65000
\`\`\`

🔹 *Ключевые слова:*
• Направление: long/лонг, short/шорт
• Вход: entry/вход, range/диапазон
• TP: tp/тп, target/цель
• SL: sl, stop/стоп
• Плечо: leverage/плечо, x50

🔹 *Команды управления:*
• BTCUSDT long tp2 100 — Обновить TP2
• BTCUSDT short sl 95 — Обновить SL
• BTCUSDT long close — Закрыть позицию
• BTCUSDT enter — Рыночный вход

⚡ *Inline-кнопки:*
Под каждым сообщением о позиции появляются кнопки:
• 📊 Детали — Полная информация
• ✏️ Изменить SL/TP — Редактирование
• ❌ Закрыть — Закрытие позиции`;
            await ctx.reply(message, {
                parse_mode: "Markdown"
            });
        });
        // /status command
        this.bot.command("status", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.reply("⚠️ Требуется авторизация. Используйте /start");
                return;
            }
            try {
                const [openPositions, activeSignals, currentSignalId, account] = await Promise.all([
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.count({
                        where: {
                            status: "OPEN"
                        }
                    }),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.count({
                        where: {
                            status: {
                                in: [
                                    "PENDING",
                                    "ACTIVE"
                                ]
                            }
                        }
                    }),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.findUnique({
                        where: {
                            id: "signal_counter"
                        }
                    }),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                        where: {
                            accountType: ctx.session.mode || "DEMO"
                        },
                        select: {
                            virtualBalance: true
                        }
                    })
                ]);
                const balance = account?.virtualBalance ? JSON.parse(account.virtualBalance) : {
                    USDT: 0
                };
                const modeEmoji = ctx.session.mode === "DEMO" ? "🎮" : "💰";
                const message = `${modeEmoji} *Статус CITARION*

📊 *Статистика:*
• Режим: *${ctx.session.mode}*
• Открытых позиций: \`${openPositions}\`
• Активных сигналов: \`${activeSignals}\`
• ID последнего сигнала: \`#${currentSignalId?.lastId || 0}\`
• Баланс: \`$${(balance.USDT || 0).toLocaleString()}\`

⚙️ *Система:*
• Парсер: Cornix-совместимый
• Языки: EN + RU
• Рынки: SPOT + FUTURES`;
                await ctx.reply(message, {
                    parse_mode: "Markdown"
                });
            } catch (error) {
                console.error("[TelegramBot] Status error:", error);
                await ctx.reply("❌ Ошибка получения статуса");
            }
        });
        // /positions command
        this.bot.command("positions", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.reply("⚠️ Требуется авторизация. Используйте /start");
                return;
            }
            try {
                const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
                    where: {
                        status: "OPEN"
                    },
                    orderBy: {
                        createdAt: "desc"
                    },
                    take: 10
                });
                if (positions.length === 0) {
                    await ctx.reply("📭 Нет открытых позиций");
                    return;
                }
                for (const pos of positions){
                    const message = this.formatPositionMessage(pos);
                    const keyboard = this.getPositionKeyboard(pos.id);
                    await ctx.reply(message, {
                        parse_mode: "Markdown",
                        ...keyboard
                    });
                }
            } catch (error) {
                console.error("[TelegramBot] Positions error:", error);
                await ctx.reply("❌ Ошибка получения позиций");
            }
        });
        // /balance command
        this.bot.command("balance", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.reply("⚠️ Требуется авторизация. Используйте /start");
                return;
            }
            try {
                const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                    where: {
                        accountType: ctx.session.mode || "DEMO"
                    }
                });
                if (!account) {
                    await ctx.reply("❌ Аккаунт не найден");
                    return;
                }
                const balance = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
                    USDT: 0
                };
                const message = this.formatBalanceMessage(balance);
                await ctx.reply(message, {
                    parse_mode: "Markdown"
                });
            } catch (error) {
                console.error("[TelegramBot] Balance error:", error);
                await ctx.reply("❌ Ошибка получения баланса");
            }
        });
        // /settings command
        this.bot.command("settings", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.reply("⚠️ Требуется авторизация. Используйте /start");
                return;
            }
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(ctx.session.mode === "DEMO" ? "✅ DEMO" : "🎮 DEMO", "mode_demo"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(ctx.session.mode === "REAL" ? "✅ REAL" : "💰 REAL", "mode_real")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Уведомления", "settings_notifications"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("⚙️ Авто-торговля", "settings_autotrade")
                ]
            ]);
            const modeEmoji = ctx.session.mode === "DEMO" ? "🎮" : "💰";
            const message = `${modeEmoji} *Настройки бота*

*Текущий режим:* ${ctx.session.mode}

Выберите действие:`;
            await ctx.reply(message, {
                parse_mode: "Markdown",
                ...keyboard
            });
        });
    }
    // ==================== INLINE KEYBOARDS ====================
    setupInlineKeyboards() {
        // Mode selection handlers
        this.bot.action("mode_demo", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.answerCbQuery("Требуется авторизация");
                return;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.update({
                where: {
                    id: ctx.session.userId
                },
                data: {
                    currentMode: "DEMO"
                }
            });
            ctx.session.mode = "DEMO";
            await ctx.answerCbQuery("Режим изменён на DEMO");
            // Update the message
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("✅ DEMO", "mode_demo"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("💰 REAL", "mode_real")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Уведомления", "settings_notifications"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("⚙️ Авто-торговля", "settings_autotrade")
                ]
            ]);
            await ctx.editMessageText("🎮 *Настройки бота*\n\n*Текущий режим:* DEMO\n\nВыберите действие:", {
                parse_mode: "Markdown",
                ...keyboard
            });
        });
        this.bot.action("mode_real", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.answerCbQuery("Требуется авторизация");
                return;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.update({
                where: {
                    id: ctx.session.userId
                },
                data: {
                    currentMode: "REAL"
                }
            });
            ctx.session.mode = "REAL";
            await ctx.answerCbQuery("⚠️ Режим изменён на REAL");
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("🎮 DEMO", "mode_demo"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("✅ REAL", "mode_real")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Уведомления", "settings_notifications"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("⚙️ Авто-торговля", "settings_autotrade")
                ]
            ]);
            await ctx.editMessageText("💰 *Настройки бота*\n\n*Текущий режим:* REAL\n⚠️ Требуются API ключи!\n\nВыберите действие:", {
                parse_mode: "Markdown",
                ...keyboard
            });
        });
        // Position management handlers
        this.bot.action(/^position_details_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            try {
                const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                    where: {
                        id: positionId
                    }
                });
                if (!position) {
                    await ctx.answerCbQuery("Позиция не найдена");
                    return;
                }
                const message = this.formatDetailedPositionMessage(position);
                await ctx.answerCbQuery();
                await ctx.reply(message, {
                    parse_mode: "Markdown"
                });
            } catch (error) {
                console.error("[TelegramBot] Position details error:", error);
                await ctx.answerCbQuery("Ошибка получения данных");
            }
        });
        this.bot.action(/^position_edit_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            ctx.session.selectedPositionId = positionId;
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📝 Изменить SL", `edit_sl_${positionId}`),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📝 Изменить TP", `edit_tp_${positionId}`)
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("🔙 Назад", `position_back_${positionId}`)
                ]
            ]);
            await ctx.editMessageReplyMarkup(keyboard.reply_markup);
            await ctx.answerCbQuery();
        });
        this.bot.action(/^edit_sl_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            try {
                const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                    where: {
                        id: positionId
                    }
                });
                if (!position) {
                    await ctx.answerCbQuery("Позиция не найдена");
                    return;
                }
                ctx.session.lastAction = `set_sl_${positionId}`;
                await ctx.answerCbQuery();
                await ctx.reply(`📝 *Изменение Stop Loss*\n\nПозиция: ${position.symbol} ${position.direction}\nТекущий SL: ${position.stopLoss || "не установлен"}\n\nВведите новый SL:`, {
                    parse_mode: "Markdown"
                });
            } catch (error) {
                console.error("[TelegramBot] Edit SL error:", error);
                await ctx.answerCbQuery("Ошибка");
            }
        });
        this.bot.action(/^edit_tp_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            try {
                const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                    where: {
                        id: positionId
                    }
                });
                if (!position) {
                    await ctx.answerCbQuery("Позиция не найдена");
                    return;
                }
                ctx.session.lastAction = `set_tp_${positionId}`;
                await ctx.answerCbQuery();
                await ctx.reply(`📝 *Изменение Take Profit*\n\nПозиция: ${position.symbol} ${position.direction}\nТекущий TP: ${position.takeProfit || "не установлен"}\n\nВведите новый TP:`, {
                    parse_mode: "Markdown"
                });
            } catch (error) {
                console.error("[TelegramBot] Edit TP error:", error);
                await ctx.answerCbQuery("Ошибка");
            }
        });
        this.bot.action(/^position_close_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("✅ Да, закрыть", `confirm_close_${positionId}`),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("❌ Отмена", `cancel_close_${positionId}`)
                ]
            ]);
            await ctx.editMessageReplyMarkup(keyboard.reply_markup);
            await ctx.answerCbQuery();
        });
        this.bot.action(/^confirm_close_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            try {
                const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                    where: {
                        id: positionId
                    },
                    data: {
                        status: "CLOSED",
                        closedAt: new Date(),
                        closeReason: "MANUAL"
                    }
                });
                // Update linked signal if exists
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.updateMany({
                    where: {
                        positionId: positionId
                    },
                    data: {
                        status: "CLOSED",
                        closedAt: new Date(),
                        closeReason: "MANUAL"
                    }
                });
                await ctx.editMessageText(`✅ *Позиция закрыта*\n\n${position.symbol} ${position.direction}\nЦена входа: $${position.avgEntryPrice}`, {
                    parse_mode: "Markdown"
                });
                await ctx.answerCbQuery("Позиция закрыта");
            } catch (error) {
                console.error("[TelegramBot] Close position error:", error);
                await ctx.answerCbQuery("Ошибка закрытия");
            }
        });
        this.bot.action(/^cancel_close_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            const keyboard = this.getPositionKeyboard(positionId);
            await ctx.editMessageReplyMarkup(keyboard.reply_markup);
            await ctx.answerCbQuery("Отменено");
        });
        this.bot.action(/^position_back_(.+)$/, async (ctx)=>{
            const positionId = ctx.match[1];
            try {
                const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                    where: {
                        id: positionId
                    }
                });
                if (!position) {
                    await ctx.answerCbQuery("Позиция не найдена");
                    return;
                }
                const message = this.formatPositionMessage(position);
                const keyboard = this.getPositionKeyboard(positionId);
                await ctx.editMessageText(message, {
                    parse_mode: "Markdown",
                    ...keyboard
                });
                await ctx.answerCbQuery();
            } catch (error) {
                console.error("[TelegramBot] Back error:", error);
                await ctx.answerCbQuery("Ошибка");
            }
        });
        // Settings handlers
        this.bot.action("settings_notifications", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.answerCbQuery("Требуется авторизация");
                return;
            }
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.findFirst({
                where: {
                    userId: ctx.session.userId
                }
            });
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(config?.notifyOnEntry ? "✅ Вход" : "⬜ Вход", "notif_entry"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(config?.notifyOnExit ? "✅ Выход" : "⬜ Выход", "notif_exit")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(config?.notifyOnSL ? "✅ SL" : "⬜ SL", "notif_sl"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(config?.notifyOnTP ? "✅ TP" : "⬜ TP", "notif_tp")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("🔙 Назад", "back_settings")
                ]
            ]);
            await ctx.editMessageText("📊 *Настройки уведомлений*\n\nВыберите события для уведомлений:", {
                parse_mode: "Markdown",
                ...keyboard
            });
            await ctx.answerCbQuery();
        });
        this.bot.action("settings_autotrade", async (ctx)=>{
            if (!ctx.session.userId) {
                await ctx.answerCbQuery("Требуется авторизация");
                return;
            }
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.findFirst({
                where: {
                    userId: ctx.session.userId
                }
            });
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(config?.autoExecuteEnabled ? "✅ Включена" : "⬜ Включена", "autotrade_toggle")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("🔙 Назад", "back_settings")
                ]
            ]);
            await ctx.editMessageText("⚙️ *Авто-торговля*\n\nАвтоматическое исполнение сигналов:", {
                parse_mode: "Markdown",
                ...keyboard
            });
            await ctx.answerCbQuery();
        });
        this.bot.action("back_settings", async (ctx)=>{
            const keyboard = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(ctx.session.mode === "DEMO" ? "✅ DEMO" : "🎮 DEMO", "mode_demo"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback(ctx.session.mode === "REAL" ? "✅ REAL" : "💰 REAL", "mode_real")
                ],
                [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Уведомления", "settings_notifications"),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("⚙️ Авто-торговля", "settings_autotrade")
                ]
            ]);
            const modeEmoji = ctx.session.mode === "DEMO" ? "🎮" : "💰";
            await ctx.editMessageText(`${modeEmoji} *Настройки бота*\n\n*Текущий режим:* ${ctx.session.mode}\n\nВыберите действие:`, {
                parse_mode: "Markdown",
                ...keyboard
            });
            await ctx.answerCbQuery();
        });
    }
    // ==================== SIGNAL HANDLER ====================
    setupSignalHandler() {
        // Handle text messages for signal parsing
        this.bot.on("text", async (ctx, next)=>{
            // Skip commands
            if (ctx.message.text.startsWith("/")) {
                return next();
            }
            // Handle SL/TP input if in edit mode
            if (ctx.session.lastAction) {
                const action = ctx.session.lastAction;
                const price = parseFloat(ctx.message.text.replace(/[,\s]/g, ""));
                if (!isNaN(price) && price > 0) {
                    if (action.startsWith("set_sl_")) {
                        const positionId = action.replace("set_sl_", "");
                        await this.updatePositionSL(positionId, price);
                        ctx.session.lastAction = undefined;
                        await ctx.reply(`✅ Stop Loss обновлён: $${price.toLocaleString()}`);
                        return;
                    } else if (action.startsWith("set_tp_")) {
                        const positionId = action.replace("set_tp_", "");
                        await this.updatePositionTP(positionId, price);
                        ctx.session.lastAction = undefined;
                        await ctx.reply(`✅ Take Profit обновлён: $${price.toLocaleString()}`);
                        return;
                    }
                }
            }
            // Try to parse as management command
            const managementCommand = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseManagementCommand"])(ctx.message.text);
            if (managementCommand) {
                const result = await this.handleManagementCommand(managementCommand);
                await ctx.reply(result, {
                    parse_mode: "Markdown"
                });
                return;
            }
            // Try to parse as signal
            const signal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseSignal"])(ctx.message.text);
            if (signal) {
                const result = await this.handleParsedSignal(signal, ctx.session.userId);
                if (result.success) {
                    const message = this.formatSignalMessage(signal, result.signalId);
                    const keyboard = this.getSignalKeyboard(result.signalId, result.positionId);
                    await ctx.reply(message, {
                        parse_mode: "Markdown",
                        ...keyboard
                    });
                } else {
                    await ctx.reply(`❌ *Ошибка сигнала*\n\n${result.error}`, {
                        parse_mode: "Markdown"
                    });
                }
                return;
            }
            return next();
        });
    }
    // ==================== HELPER METHODS ====================
    getPositionKeyboard(positionId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Детали", `position_details_${positionId}`),
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("✏️ Изменить", `position_edit_${positionId}`)
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("❌ Закрыть", `position_close_${positionId}`)
            ]
        ]);
    }
    getSignalKeyboard(signalId, positionId) {
        const buttons = positionId ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Позиция", `position_details_${positionId}`),
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("✏️ Изменить", `position_edit_${positionId}`)
            ],
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("❌ Закрыть", `position_close_${positionId}`)
            ]
        ]) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].inlineKeyboard([
            [
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$telegraf$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Markup"].button.callback("📊 Статус", "signal_status")
            ]
        ]);
        return buttons;
    }
    formatPositionMessage(position) {
        const directionEmoji = position.direction === "LONG" ? "🟢" : "🔴";
        const pnlEmoji = (position.unrealizedPnl || 0) >= 0 ? "📈" : "📉";
        let message = `${directionEmoji} *${position.symbol}* ${position.direction}\n\n`;
        message += `📊 *Детали позиции:*\n`;
        message += `• Размер: \`${position.totalAmount.toFixed(6)}\`\n`;
        message += `• Вход: \`$${position.avgEntryPrice.toLocaleString()}\`\n`;
        message += `• Плечо: \`${position.leverage}x\`\n`;
        if (position.stopLoss) {
            message += `• Stop Loss: \`$${position.stopLoss.toLocaleString()}\`\n`;
        }
        if (position.takeProfit) {
            message += `• Take Profit: \`$${position.takeProfit.toLocaleString()}\`\n`;
        }
        const pnlValue = position.unrealizedPnl.toFixed(2);
        const pnlSign = position.unrealizedPnl >= 0 ? "+" : "";
        message += `• PnL: ${pnlEmoji} \`${pnlSign}$${pnlValue}\`\n`;
        return message;
    }
    formatDetailedPositionMessage(position) {
        const directionEmoji = position.direction === "LONG" ? "🟢" : "🔴";
        let message = `${directionEmoji} *${position.symbol}* ${position.direction}\n\n`;
        message += `📊 *Полная информация:*\n\n`;
        message += `*Размер позиции:*\n• Количество: ${position.totalAmount.toFixed(6)}\n`;
        message += `• Стоимость: $${(position.totalAmount * position.avgEntryPrice).toLocaleString()}\n\n`;
        message += `*Цены:*\n• Вход: $${position.avgEntryPrice.toLocaleString()}\n`;
        if (position.stopLoss) {
            const slPercent = Math.abs((position.stopLoss - position.avgEntryPrice) / position.avgEntryPrice * 100);
            message += `• Stop Loss: $${position.stopLoss.toLocaleString()} (${slPercent.toFixed(2)}%)\n`;
        }
        if (position.takeProfit) {
            const tpPercent = Math.abs((position.takeProfit - position.avgEntryPrice) / position.avgEntryPrice * 100);
            message += `• Take Profit: $${position.takeProfit.toLocaleString()} (${tpPercent.toFixed(2)}%)\n`;
        }
        message += `\n*Риск-менеджмент:*\n• Плечо: ${position.leverage}x\n`;
        return message;
    }
    formatBalanceMessage(balance) {
        let message = "💰 *Баланс аккаунта*\n\n";
        const entries = Object.entries(balance).filter(([_, value])=>value > 0).sort((a, b)=>b[1] - a[1]);
        let totalUsd = 0;
        for (const [asset, amount] of entries){
            if (asset === "USDT" || asset === "USDC") {
                totalUsd += amount;
                message += `💵 *${asset}:* \`${amount.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}\`\n`;
            } else {
                message += `🪙 *${asset}:* \`${amount.toFixed(6)}\`\n`;
            }
        }
        message += `\n💵 *Всего USDT:* \`${totalUsd.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}\``;
        return message;
    }
    formatSignalMessage(signal, signalId) {
        const directionEmoji = signal.direction === "LONG" ? "🟢📈" : "🔴📉";
        const marketEmoji = signal.marketType === "SPOT" ? "💱" : "⚡";
        let message = `${directionEmoji} *#${signalId} ${signal.symbol}* ${signal.direction}\n`;
        message += `${marketEmoji} *Рынок:* ${signal.marketType}\n\n`;
        if (signal.entryZone) {
            message += `📍 *Зона входа:* \`${signal.entryZone.min.toLocaleString()} - ${signal.entryZone.max.toLocaleString()}\`\n`;
        } else if (signal.entryPrices.length > 0) {
            if (signal.entryPrices.length === 1) {
                message += `📍 *Вход:* \`$${signal.entryPrices[0].toLocaleString()}\`\n`;
            } else {
                message += `📍 *Точки входа:*\n`;
                signal.entryPrices.forEach((price, i)=>{
                    message += `  ${i + 1}. \`$${price.toLocaleString()}\`\n`;
                });
            }
        }
        if (signal.takeProfits.length > 0) {
            message += `\n🎯 *Take Profits:*\n`;
            signal.takeProfits.forEach((tp, i)=>{
                message += `  TP${i + 1}: \`$${tp.price.toLocaleString()}\` (${tp.percentage}%)\n`;
            });
        }
        if (signal.stopLoss) {
            message += `\n🛑 *Stop Loss:* \`$${signal.stopLoss.toLocaleString()}\`\n`;
        }
        if (signal.marketType === "FUTURES") {
            message += `\n⚡ *Плечо:* ${signal.leverageType} \`${signal.leverage}x\`\n`;
        }
        return message;
    }
    // ==================== SIGNAL & POSITION MANAGEMENT ====================
    async handleParsedSignal(signal, userId) {
        try {
            const exchangeType = signal.marketType === "SPOT" ? "spot" : "futures";
            // Get or create account
            let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                where: {
                    accountType: "DEMO",
                    exchangeType
                }
            });
            if (!account) {
                const defaultUserId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
                account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                    data: {
                        userId: defaultUserId,
                        accountType: "DEMO",
                        exchangeId: "binance",
                        exchangeType,
                        exchangeName: signal.marketType === "SPOT" ? "Binance Spot" : "Binance Futures",
                        virtualBalance: JSON.stringify({
                            USDT: 10000
                        }),
                        isActive: true
                    }
                });
            }
            // Get next signal ID
            const counter = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
                where: {
                    id: "signal_counter"
                },
                update: {
                    lastId: {
                        increment: 1
                    }
                },
                create: {
                    id: "signal_counter",
                    lastId: 1
                }
            });
            const signalId = counter.lastId;
            // Demo prices for testing
            const DEMO_PRICES = {
                BTCUSDT: 67500,
                ETHUSDT: 3500,
                BNBUSDT: 600,
                SOLUSDT: 175,
                XRPUSDT: 0.52,
                DOGEUSDT: 0.15,
                ADAUSDT: 0.45
            };
            const price = signal.entryPrices[0] || DEMO_PRICES[signal.symbol] || 100;
            const balance = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
                USDT: 10000
            };
            const positionSize = Math.min(balance.USDT * 0.01, 100);
            const leverage = signal.marketType === "SPOT" ? 1 : signal.leverage;
            const quantity = positionSize * leverage / price;
            const fee = positionSize * leverage * 0.0004;
            // Check balance
            if (balance.USDT < positionSize + fee) {
                return {
                    success: false,
                    error: "Недостаточный баланс"
                };
            }
            // Update balance
            balance.USDT -= positionSize + fee;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
                where: {
                    id: account.id
                },
                data: {
                    virtualBalance: JSON.stringify(balance)
                }
            });
            // Create position
            const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
                data: {
                    accountId: account.id,
                    symbol: signal.symbol,
                    direction: signal.direction,
                    status: "OPEN",
                    totalAmount: quantity,
                    filledAmount: quantity,
                    avgEntryPrice: price,
                    currentPrice: price,
                    leverage,
                    stopLoss: signal.stopLoss || null,
                    takeProfit: signal.takeProfits[0]?.price || null,
                    unrealizedPnl: 0,
                    realizedPnl: 0,
                    isDemo: true
                }
            });
            // Create trade record
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].trade.create({
                data: {
                    userId: account.userId,
                    accountId: account.id,
                    symbol: signal.symbol,
                    direction: signal.direction,
                    status: "OPEN",
                    entryPrice: price,
                    entryTime: new Date(),
                    amount: quantity,
                    leverage,
                    stopLoss: signal.stopLoss || null,
                    fee,
                    signalSource: "TELEGRAM",
                    isDemo: true,
                    positionId: position.id
                }
            });
            // Create signal record
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.create({
                data: {
                    signalId,
                    source: "TELEGRAM",
                    sourceMessage: signal.rawText,
                    symbol: signal.symbol,
                    direction: signal.direction,
                    action: signal.action,
                    marketType: signal.marketType,
                    entryPrices: JSON.stringify(signal.entryPrices),
                    takeProfits: JSON.stringify(signal.takeProfits),
                    stopLoss: signal.stopLoss,
                    leverage,
                    status: "ACTIVE",
                    positionId: position.id,
                    processedAt: new Date()
                }
            });
            return {
                success: true,
                signalId,
                positionId: position.id
            };
        } catch (error) {
            console.error("[TelegramBot] Handle signal error:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Неизвестная ошибка"
            };
        }
    }
    async handleManagementCommand(command) {
        try {
            switch(command.type){
                case "RESET_ID":
                    {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
                            where: {
                                id: "signal_counter"
                            },
                            update: {
                                lastId: 0
                            },
                            create: {
                                id: "signal_counter",
                                lastId: 0
                            }
                        });
                        return "🔄 *Счётчик ID сброшен*\n\nСледующий сигнал будет #1";
                    }
                case "CLEAR_BASE":
                    {
                        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.deleteMany({});
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
                            where: {
                                id: "signal_counter"
                            },
                            update: {
                                lastId: 0
                            },
                            create: {
                                id: "signal_counter",
                                lastId: 0
                            }
                        });
                        return `🗑️ *База данных очищена*\n\n• ${result.count} сигналов удалено\n• Счётчик ID сброшен`;
                    }
                case "CLOSE_SIGNAL":
                    {
                        if (!command.symbol) {
                            return "❌ Формат: BTCUSDT long close";
                        }
                        const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                            where: {
                                symbol: command.symbol.toUpperCase(),
                                marketType: command.marketType || "FUTURES",
                                direction: command.direction || undefined,
                                status: {
                                    in: [
                                        "PENDING",
                                        "ACTIVE"
                                    ]
                                }
                            },
                            orderBy: {
                                createdAt: "desc"
                            }
                        });
                        if (!signal) {
                            return `❌ Активный сигнал не найден: ${command.symbol}`;
                        }
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                            where: {
                                id: signal.id
                            },
                            data: {
                                status: "CLOSED",
                                closedAt: new Date(),
                                closeReason: "MANUAL"
                            }
                        });
                        if (signal.positionId) {
                            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                                where: {
                                    id: signal.positionId
                                },
                                data: {
                                    status: "CLOSED"
                                }
                            });
                        }
                        return `✅ *Сигнал #${signal.signalId} закрыт*\n\n${command.symbol} ${command.direction || ""}`;
                    }
                case "UPDATE_SL":
                    {
                        if (!command.symbol || !command.slPrice) {
                            return "❌ Формат: BTCUSDT long sl 95";
                        }
                        const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                            where: {
                                symbol: command.symbol.toUpperCase(),
                                marketType: command.marketType || "FUTURES",
                                direction: command.direction || undefined,
                                status: {
                                    in: [
                                        "PENDING",
                                        "ACTIVE"
                                    ]
                                }
                            },
                            orderBy: {
                                createdAt: "desc"
                            }
                        });
                        if (!signal) {
                            return `❌ Активный сигнал не найден: ${command.symbol}`;
                        }
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                            where: {
                                id: signal.id
                            },
                            data: {
                                stopLoss: command.slPrice
                            }
                        });
                        if (signal.positionId) {
                            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                                where: {
                                    id: signal.positionId
                                },
                                data: {
                                    stopLoss: command.slPrice
                                }
                            });
                        }
                        return `✅ *SL обновлён*\n\n${command.symbol} SL: $${command.slPrice.toLocaleString()}`;
                    }
                case "UPDATE_TP":
                    {
                        if (!command.symbol || !command.tpIndex || !command.tpPrice) {
                            return "❌ Формат: BTCUSDT long tp2 100";
                        }
                        const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                            where: {
                                symbol: command.symbol.toUpperCase(),
                                marketType: command.marketType || "FUTURES",
                                direction: command.direction || undefined,
                                status: {
                                    in: [
                                        "PENDING",
                                        "ACTIVE"
                                    ]
                                }
                            },
                            orderBy: {
                                createdAt: "desc"
                            }
                        });
                        if (!signal) {
                            return `❌ Активный сигнал не найден: ${command.symbol}`;
                        }
                        const takeProfits = signal.takeProfits ? JSON.parse(signal.takeProfits) : [];
                        takeProfits[command.tpIndex - 1] = {
                            price: command.tpPrice,
                            percentage: 100 / Math.max(command.tpIndex, takeProfits.length)
                        };
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                            where: {
                                id: signal.id
                            },
                            data: {
                                takeProfits: JSON.stringify(takeProfits)
                            }
                        });
                        return `✅ *TP${command.tpIndex} обновлён*\n\n${command.symbol} TP${command.tpIndex}: $${command.tpPrice.toLocaleString()}`;
                    }
                case "MARKET_ENTRY":
                    {
                        if (!command.symbol) {
                            return "❌ Формат: BTCUSDT long enter";
                        }
                        // This would be handled similarly to handleParsedSignal
                        return `✅ *Рыночный вход*\n\n${command.symbol} ${command.direction || "LONG"}`;
                    }
                default:
                    return "❌ Неизвестная команда";
            }
        } catch (error) {
            console.error("[TelegramBot] Management command error:", error);
            return "❌ Ошибка выполнения команды";
        }
    }
    async updatePositionSL(positionId, sl) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
            where: {
                id: positionId
            },
            data: {
                stopLoss: sl
            }
        });
        // Update linked signal
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.updateMany({
            where: {
                positionId
            },
            data: {
                stopLoss: sl
            }
        });
    }
    async updatePositionTP(positionId, tp) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
            where: {
                id: positionId
            },
            data: {
                takeProfit: tp
            }
        });
        // Update linked signal
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.updateMany({
            where: {
                positionId
            },
            data: {
                takeProfits: JSON.stringify([
                    {
                        price: tp,
                        percentage: 100
                    }
                ])
            }
        });
    }
    // ==================== WEBHOOK ====================
    async setupWebhook(webhookUrl) {
        try {
            await this.bot.telegram.setWebhook(webhookUrl);
            console.log(`[TelegramBot] Webhook set to: ${webhookUrl}`);
            return true;
        } catch (error) {
            console.error("[TelegramBot] Webhook setup error:", error);
            return false;
        }
    }
    async deleteWebhook() {
        try {
            await this.bot.telegram.deleteWebhook();
            console.log("[TelegramBot] Webhook deleted");
            return true;
        } catch (error) {
            console.error("[TelegramBot] Webhook delete error:", error);
            return false;
        }
    }
    handleUpdate(update) {
        return this.bot.handleUpdate(update);
    }
    // ==================== LIFECYCLE ====================
    async start() {
        try {
            this.botInfo = await this.bot.telegram.getMe();
            this.isInitialized = true;
            // Set up commands
            await this.bot.telegram.setMyCommands([
                {
                    command: "start",
                    description: "Запустить бота"
                },
                {
                    command: "help",
                    description: "Справка по командам"
                },
                {
                    command: "status",
                    description: "Статус системы"
                },
                {
                    command: "positions",
                    description: "Открытые позиции"
                },
                {
                    command: "balance",
                    description: "Баланс аккаунта"
                },
                {
                    command: "settings",
                    description: "Настройки бота"
                }
            ]);
            // Start polling
            await this.bot.launch();
            console.log(`[TelegramBot] Started as @${this.botInfo.username}`);
        } catch (error) {
            console.error("[TelegramBot] Start error:", error);
            throw error;
        }
    }
    async stop() {
        this.bot.stop();
        console.log("[TelegramBot] Stopped");
    }
    getBot() {
        return this.bot;
    }
    isRunning() {
        return this.isInitialized;
    }
}
// ==================== SINGLETON INSTANCE ====================
let botInstance = null;
function getTelegramBotV2() {
    if (!botInstance) {
        botInstance = new TelegramBotV2();
    }
    return botInstance;
}
function initializeTelegramBotV2() {
    const bot = getTelegramBotV2();
    if (!bot.isRunning()) {
        bot.start().catch(console.error);
    }
    return bot;
}
async function sendMessage(chatId, text, options) {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
        console.error("[TelegramBot] No bot token");
        return false;
    }
    try {
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: chatId,
                text,
                parse_mode: options?.parse_mode || "Markdown"
            })
        });
        const data = await response.json();
        if (!data.ok) {
            console.error("[TelegramBot] Send message error:", data.description);
        }
        return data.ok;
    } catch (error) {
        console.error("[TelegramBot] Send message error:", error);
        return false;
    }
}
function parseSignalFromMessage(text) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseSignal"])(text);
}
function formatSignalMessage(signal) {
    const directionEmoji = signal.direction === "LONG" ? "🟢📈" : "🔴📉";
    const marketEmoji = signal.marketType === "SPOT" ? "💱" : "⚡";
    let message = `${directionEmoji} *${signal.symbol}* ${signal.direction}\n`;
    message += `${marketEmoji} *Рынок:* ${signal.marketType}\n\n`;
    if (signal.entryZone) {
        message += `📍 *Зона входа:* \`${signal.entryZone.min.toLocaleString()} - ${signal.entryZone.max.toLocaleString()}\`\n`;
    } else if (signal.entryPrices.length > 0) {
        if (signal.entryPrices.length === 1) {
            message += `📍 *Вход:* \`$${signal.entryPrices[0].toLocaleString()}\`\n`;
        } else {
            message += `📍 *Точки входа:*\n`;
            signal.entryPrices.forEach((price, i)=>{
                message += `  ${i + 1}. \`$${price.toLocaleString()}\`\n`;
            });
        }
    }
    if (signal.takeProfits.length > 0) {
        message += `\n🎯 *Take Profits:*\n`;
        signal.takeProfits.forEach((tp, i)=>{
            message += `  TP${i + 1}: \`$${tp.price.toLocaleString()}\` (${tp.percentage}%)\n`;
        });
    }
    if (signal.stopLoss) {
        message += `\n🛑 *Stop Loss:* \`$${signal.stopLoss.toLocaleString()}\`\n`;
    }
    if (signal.marketType === "FUTURES") {
        message += `\n⚡ *Плечо:* ${signal.leverageType} \`${signal.leverage}x\`\n`;
    }
    return message;
}
function handleStartCommand() {
    return `🤖 *CITARION Trading Bot*

Добро пожаловать! Я помогаю автоматизировать торговлю.

📊 *Команды:*
/status — Статус системы
/positions — Открытые позиции
/balance — Баланс аккаунта
/help — Справка
/menu — Меню управления

📈 *Сигналы:*
Отправьте сигнал в формате Cornix для автоматического парсинга.`;
}
function handleHelpCommand() {
    return `📚 *Справка CITARION Bot*

🎮 *Режимы:*
• DEMO — Виртуальная торговля
• REAL — Реальная торговля

📝 *Формат сигналов:*
\`\`\`
BTCUSDT long leverage 50x cross
entry 67000 66500 66000
tp 70000 71000 72000
sl 65000
\`\`\`

🔹 *Ключевые слова:*
• long/лонг, short/шорт
• entry/вход, tp/тп, sl
• leverage/плечо, x50

🔹 *Команды:*
• BTCUSDT long tp2 100000
• BTCUSDT long sl 95000
• BTCUSDT long close
• BTCUSDT enter`;
}
function handleMenuCommand() {
    return `📱 *Меню CITARION*

*Управление:*
• \`позиции\` — Открытые позиции
• \`сигналы\` — Активные сигналы
• \`баланс\` — Баланс аккаунта
• \`статус\` — Статус системы

*Шаблоны:*
• \`шаблон\` — Список шаблонов
• \`long\` — Шаблон LONG
• \`short\` — Шаблон SHORT

*Админ:*
• \`close all\` — Закрыть всё
• \`очистить базу\` — Очистить БД`;
}
async function handleBalanceCommand() {
    try {
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                accountType: "DEMO"
            }
        });
        const balance = account?.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 10000
        };
        return `💰 *Баланс аккаунта*

💵 *USDT:* \`${balance.USDT?.toLocaleString() || "10,000"}\`
🎮 *Режим:* DEMO`;
    } catch (error) {
        return "❌ Ошибка получения баланса";
    }
}
async function handlePositionsCommand() {
    try {
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: {
                status: "OPEN"
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 10
        });
        if (positions.length === 0) {
            return "📭 *Нет открытых позиций*";
        }
        let message = "📊 *Открытые позиции:*\n\n";
        positions.forEach((pos, i)=>{
            const emoji = pos.direction === "LONG" ? "🟢" : "🔴";
            message += `${emoji} ${pos.symbol} ${pos.direction}\n`;
            message += `   Entry: $${pos.avgEntryPrice.toLocaleString()}\n`;
            message += `   Size: ${pos.totalAmount.toFixed(6)}\n\n`;
        });
        return message;
    } catch (error) {
        return "❌ Ошибка получения позиций";
    }
}
async function handleSignalsCommand() {
    try {
        const signals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findMany({
            where: {
                status: {
                    in: [
                        "PENDING",
                        "ACTIVE"
                    ]
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 10
        });
        if (signals.length === 0) {
            return "📭 *Нет активных сигналов*";
        }
        let message = "📡 *Активные сигналы:*\n\n";
        signals.forEach((sig)=>{
            const emoji = sig.direction === "LONG" ? "🟢" : "🔴";
            message += `${emoji} #${sig.signalId} ${sig.symbol} ${sig.direction}\n`;
            if (sig.stopLoss) {
                message += `   SL: $${sig.stopLoss.toLocaleString()}\n`;
            }
            message += `\n`;
        });
        return message;
    } catch (error) {
        return "❌ Ошибка получения сигналов";
    }
}
async function handleStatusCommand() {
    try {
        const [openPositions, activeSignals, counter] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.count({
                where: {
                    status: "OPEN"
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.count({
                where: {
                    status: {
                        in: [
                            "PENDING",
                            "ACTIVE"
                        ]
                    }
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.findUnique({
                where: {
                    id: "signal_counter"
                }
            })
        ]);
        return `📊 *Статус CITARION*

🎮 *Режим:* DEMO
📍 *Открытых позиций:* \`${openPositions}\`
📡 *Активных сигналов:* \`${activeSignals}\`
🔢 *Последний ID:* \`#${counter?.lastId || 0}\`

✅ *Система:* Активна
⚡ *Парсер:* Cornix-совместимый`;
    } catch (error) {
        return "❌ Ошибка получения статуса";
    }
}
async function handleSwitchModeCommand(args) {
    if (args.length === 0) {
        return "🎮 *Текущий режим:* DEMO\n\nИспользуйте: /mode demo или /mode real";
    }
    const mode = args[0].toUpperCase();
    if (mode === "DEMO" || mode === "REAL") {
        return `✅ *Режим изменён на:* ${mode}`;
    }
    return "❌ Неверный режим. Используйте: demo или real";
}
function handleTemplatesCommand() {
    return `📝 *Шаблоны сигналов*

Выберите шаблон для просмотра:

• \`long\` — Long позиция
• \`short\` — Short позиция
• \`multi-tp\` — Несколько TP
• \`entry-zone\` — Зона входа
• \`market\` — Рыночный вход
• \`scalp\` — Скальпинг`;
}
function handleTemplateDetail(templateId) {
    const templates = {
        long: `🟢 *Шаблон LONG*

\`\`\`
BTCUSDT long
entry 67000 66500
tp 70000 71000
sl 65000
leverage 10x
\`\`\``,
        short: `🔴 *Шаблон SHORT*

\`\`\`
BTCUSDT short
entry 97000 97500
tp 94000 93500
sl 98000
leverage 10x
\`\`\``,
        "multi-tp": `🎯 *Шаблон Multi-TP*

\`\`\`
BTCUSDT long
entry 67000
tp1 68000 25%
tp2 69000 25%
tp3 70000 25%
tp4 71000 25%
sl 65000
\`\`\``,
        "entry-zone": `📍 *Шаблон Entry Zone*

\`\`\`
BTCUSDT long
range 66000-67000
tp 70000 71000
sl 65000
\`\`\``,
        market: `⚡ *Шаблон Market Entry*

\`\`\`
BTCUSDT long market
tp 70000
sl 65000
\`\`\``,
        scalp: `⚡ *Шаблон Scalping*

\`\`\`
BTCUSDT long
entry 67000
tp 67200
sl 66800
leverage 20x
\`\`\``
    };
    return templates[templateId] || "❌ Шаблон не найден";
}
async function handleCloseAllCommand() {
    try {
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.updateMany({
            where: {
                status: "OPEN"
            },
            data: {
                status: "CLOSED",
                closedAt: new Date(),
                closeReason: "MANUAL"
            }
        });
        const signals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.updateMany({
            where: {
                status: {
                    in: [
                        "PENDING",
                        "ACTIVE"
                    ]
                }
            },
            data: {
                status: "CLOSED",
                closedAt: new Date(),
                closeReason: "MANUAL"
            }
        });
        return `✅ *Все позиции закрыты*

• Позиций: ${positions.count}
• Сигналов: ${signals.count}`;
    } catch (error) {
        return "❌ Ошибка закрытия позиций";
    }
}
async function handleDeleteSignalsCommand() {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.deleteMany({});
        return `🗑️ *Сигналы удалены*

• Удалено: ${result.count} сигналов`;
    } catch (error) {
        return "❌ Ошибка удаления сигналов";
    }
}
async function handleClearBaseCommand() {
    try {
        const signals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.deleteMany({});
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.deleteMany({});
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
            where: {
                id: "signal_counter"
            },
            update: {
                lastId: 0
            },
            create: {
                id: "signal_counter",
                lastId: 0
            }
        });
        return `🗑️ *База данных очищена*

• Сигналов: ${signals.count}
• Позиций: ${positions.count}
• ID счётчик: сброшен`;
    } catch (error) {
        return "❌ Ошибка очистки базы";
    }
}
async function handleResetIdCommand() {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
            where: {
                id: "signal_counter"
            },
            update: {
                lastId: 0
            },
            create: {
                id: "signal_counter",
                lastId: 0
            }
        });
        return "🔄 *Счётчик ID сброшен*\n\nСледующий сигнал будет #1";
    } catch (error) {
        return "❌ Ошибка сброса ID";
    }
}
async function executeSignal(signal, chatId, notify) {
    try {
        const exchangeType = signal.marketType === "SPOT" ? "spot" : "futures";
        // Get or create account
        let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                accountType: "DEMO",
                exchangeType
            }
        });
        if (!account) {
            const defaultUserId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
            account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                data: {
                    userId: defaultUserId,
                    accountType: "DEMO",
                    exchangeId: "binance",
                    exchangeType,
                    exchangeName: signal.marketType === "SPOT" ? "Binance Spot" : "Binance Futures",
                    virtualBalance: JSON.stringify({
                        USDT: 10000
                    }),
                    isActive: true
                }
            });
        }
        // Get next signal ID
        const counter = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
            where: {
                id: "signal_counter"
            },
            update: {
                lastId: {
                    increment: 1
                }
            },
            create: {
                id: "signal_counter",
                lastId: 1
            }
        });
        const signalId = counter.lastId;
        // Demo prices
        const DEMO_PRICES = {
            BTCUSDT: 97000,
            ETHUSDT: 3500,
            BNBUSDT: 600,
            SOLUSDT: 175,
            XRPUSDT: 2.5,
            DOGEUSDT: 0.35,
            ADAUSDT: 0.9
        };
        const price = signal.entryPrices[0] || DEMO_PRICES[signal.symbol] || 100;
        const balance = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 10000
        };
        const positionSize = Math.min(balance.USDT * 0.01, 100);
        const leverage = signal.marketType === "SPOT" ? 1 : signal.leverage;
        const quantity = positionSize * leverage / price;
        const fee = positionSize * leverage * 0.0004;
        // Check balance
        if (balance.USDT < positionSize + fee) {
            return {
                success: false,
                error: "Недостаточный баланс"
            };
        }
        // Update balance
        balance.USDT -= positionSize + fee;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: account.id
            },
            data: {
                virtualBalance: JSON.stringify(balance)
            }
        });
        // Create position
        const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
            data: {
                accountId: account.id,
                symbol: signal.symbol,
                direction: signal.direction,
                status: "OPEN",
                totalAmount: quantity,
                filledAmount: quantity,
                avgEntryPrice: price,
                currentPrice: price,
                leverage,
                stopLoss: signal.stopLoss || null,
                takeProfit: signal.takeProfits[0]?.price || null,
                unrealizedPnl: 0,
                realizedPnl: 0,
                isDemo: true
            }
        });
        // Create trade record
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].trade.create({
            data: {
                userId: account.userId,
                accountId: account.id,
                symbol: signal.symbol,
                direction: signal.direction,
                status: "OPEN",
                entryPrice: price,
                entryTime: new Date(),
                amount: quantity,
                leverage,
                stopLoss: signal.stopLoss || null,
                fee,
                signalSource: "TELEGRAM",
                isDemo: true,
                positionId: position.id
            }
        });
        // Create signal record
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.create({
            data: {
                signalId,
                source: "TELEGRAM",
                sourceMessage: signal.rawText,
                symbol: signal.symbol,
                direction: signal.direction,
                action: signal.action,
                marketType: signal.marketType,
                entryPrices: JSON.stringify(signal.entryPrices),
                takeProfits: JSON.stringify(signal.takeProfits),
                stopLoss: signal.stopLoss,
                leverage,
                status: "ACTIVE",
                positionId: position.id,
                processedAt: new Date()
            }
        });
        // Notify if requested
        if (notify && chatId) {
            const emoji = signal.direction === "LONG" ? "🟢" : "🔴";
            await sendMessage(chatId, `${emoji} *Сигнал #${signalId} исполнен*\n\n` + `${signal.symbol} ${signal.direction}\n` + `Entry: $${price.toLocaleString()}\n` + `Size: ${quantity.toFixed(6)}`);
        }
        return {
            success: true,
            signalId,
            positionId: position.id
        };
    } catch (error) {
        console.error("[TelegramBot] Execute signal error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Неизвестная ошибка"
        };
    }
}
async function getNextSignalId() {
    const counter = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
        where: {
            id: "signal_counter"
        },
        update: {
            lastId: {
                increment: 1
            }
        },
        create: {
            id: "signal_counter",
            lastId: 1
        }
    });
    return counter.lastId;
}
function verifyTelegramWebhook(body, token) {
    // Basic validation - check if body exists and has expected structure
    if (!body || typeof body !== "object") {
        return false;
    }
    const update = body;
    // Check for valid update structure
    return "update_id" in update && typeof update.update_id === "number";
}
}),
"[project]/src/lib/telegram-bot.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "executeSignal",
    ()=>executeSignal,
    "formatBalanceMessage",
    ()=>formatBalanceMessage,
    "formatDemoMessage",
    ()=>formatDemoMessage,
    "formatPositionMessage",
    ()=>formatPositionMessage,
    "formatSignalMessage",
    ()=>formatSignalMessage,
    "getCurrentMode",
    ()=>getCurrentMode,
    "getTelegramApiUrl",
    ()=>getTelegramApiUrl,
    "handleBalanceCommand",
    ()=>handleBalanceCommand,
    "handleClearBaseCommand",
    ()=>handleClearBaseCommand,
    "handleHelpCommand",
    ()=>handleHelpCommand,
    "handlePositionsCommand",
    ()=>handlePositionsCommand,
    "handleResetIdCommand",
    ()=>handleResetIdCommand,
    "handleSignalUpdateCommand",
    ()=>handleSignalUpdateCommand,
    "handleStartCommand",
    ()=>handleStartCommand,
    "handleStatusCommand",
    ()=>handleStatusCommand,
    "handleStopCommand",
    ()=>handleStopCommand,
    "handleSwitchModeCommand",
    ()=>handleSwitchModeCommand,
    "parseSignalFromMessage",
    ()=>parseSignalFromMessage,
    "sendMessage",
    ()=>sendMessage,
    "verifyTelegramWebhook",
    ()=>verifyTelegramWebhook
]);
/**
 * Telegram Bot Utilities for CITARION
 * Handles message sending, signal parsing, and command processing
 * 
 * Uses unified Cornix-compatible signal parser with:
 * - Russian keywords support
 * - Arbitrary keyword order
 * - Direction-based signal management
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/signal-parser.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/default-user.ts [app-route] (ecmascript)");
// ==================== TELEGRAM BOT V2 EXPORTS ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$telegram$2d$bot$2d$v2$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/telegram-bot-v2.ts [app-route] (ecmascript)");
;
;
;
// ==================== CONFIGURATION ====================
const TELEGRAM_API_BASE = "https://api.telegram.org/bot";
function getTelegramApiUrl() {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
        throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    }
    return `${TELEGRAM_API_BASE}${botToken}`;
}
// ==================== SIGNAL ID MANAGEMENT ====================
async function getNextSignalId() {
    const counter = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
        where: {
            id: "signal_counter"
        },
        update: {
            lastId: {
                increment: 1
            }
        },
        create: {
            id: "signal_counter",
            lastId: 1
        }
    });
    return counter.lastId;
}
async function getCurrentSignalId() {
    const counter = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.findUnique({
        where: {
            id: "signal_counter"
        }
    });
    return counter?.lastId || 0;
}
async function resetSignalIdCounter() {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signalIdCounter.upsert({
        where: {
            id: "signal_counter"
        },
        update: {
            lastId: 0
        },
        create: {
            id: "signal_counter",
            lastId: 0
        }
    });
}
async function sendMessage(chatId, text, options = {}) {
    try {
        const apiUrl = `${getTelegramApiUrl()}/sendMessage`;
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: chatId,
                text,
                parse_mode: options.parse_mode || "Markdown",
                disable_notification: options.disable_notification || false,
                reply_to_message_id: options.reply_to_message_id,
                reply_markup: options.reply_markup
            })
        });
        const data = await response.json();
        if (!data.ok) {
            console.error("Telegram API error:", data.description);
            return {
                success: false,
                error: data.description
            };
        }
        return {
            success: true,
            messageId: data.result.message_id
        };
    } catch (error) {
        console.error("Send message error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error"
        };
    }
}
function parseSignalFromMessage(text) {
    if (!text || text.trim().length === 0) {
        return null;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$signal$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseSignal"])(text);
}
function formatPositionMessage(position) {
    const directionEmoji = position.direction === "LONG" ? "🟢" : "🔴";
    const pnlEmoji = (position.unrealizedPnl || 0) >= 0 ? "📈" : "📉";
    let message = `${directionEmoji} *${position.symbol}* ${position.direction}\n\n`;
    message += `📊 *Position Details:*\n`;
    message += `• Size: \`${position.totalAmount.toFixed(6)}\`\n`;
    message += `• Entry: \`$${position.avgEntryPrice.toLocaleString()}\`\n`;
    message += `• Leverage: \`${position.leverage}x\`\n`;
    if (position.currentPrice) {
        message += `• Current: \`$${position.currentPrice.toLocaleString()}\`\n`;
    }
    if (position.unrealizedPnl !== undefined) {
        const pnlValue = position.unrealizedPnl.toFixed(2);
        const pnlSign = position.unrealizedPnl >= 0 ? "+" : "";
        message += `• PnL: ${pnlEmoji} \`${pnlSign}$${pnlValue}\`\n`;
    }
    if (position.stopLoss) {
        message += `• Stop Loss: \`$${position.stopLoss.toLocaleString()}\`\n`;
    }
    if (position.takeProfit) {
        message += `• Take Profit: \`$${position.takeProfit.toLocaleString()}\`\n`;
    }
    return message;
}
function formatSignalMessage(signal) {
    const directionEmoji = signal.direction === "LONG" ? "🟢📈" : "🔴📉";
    const marketEmoji = signal.marketType === "SPOT" ? "💱" : "⚡";
    let message = `${directionEmoji} *#${signal.symbol}* ${signal.direction}\n`;
    message += `${marketEmoji} *Market:* ${signal.marketType}\n\n`;
    if (signal.entryZone) {
        message += `📍 *Entry Zone:* \`${signal.entryZone.min.toLocaleString()} - ${signal.entryZone.max.toLocaleString()}\`\n`;
    } else if (signal.entryPrices.length > 0) {
        if (signal.entryPrices.length === 1) {
            message += `📍 *Entry:* \`$${signal.entryPrices[0].toLocaleString()}\`\n`;
        } else {
            message += `📍 *Entries:*\n`;
            signal.entryPrices.forEach((price, i)=>{
                message += `  ${i + 1}. \`$${price.toLocaleString()}\`\n`;
            });
        }
    }
    if (signal.takeProfits.length > 0) {
        message += `\n🎯 *Take Profits:*\n`;
        signal.takeProfits.forEach((tp, i)=>{
            message += `  TP${i + 1}: \`$${tp.price.toLocaleString()}\` (${tp.percentage}%)\n`;
        });
    }
    if (signal.stopLoss) {
        message += `\n🛑 *Stop Loss:* \`$${signal.stopLoss.toLocaleString()}\`\n`;
    }
    if (signal.marketType === "FUTURES") {
        message += `\n⚡ *Leverage:* ${signal.leverageType} \`${signal.leverage}x\`\n`;
    }
    return message;
}
function formatBalanceMessage(balance) {
    let message = "💰 *Account Balance*\n\n";
    const entries = Object.entries(balance).filter(([_, value])=>value > 0).sort((a, b)=>b[1] - a[1]);
    let totalUsd = 0;
    for (const [asset, amount] of entries){
        if (asset === "USDT" || asset === "USDC") {
            totalUsd += amount;
            message += `💵 *${asset}:* \`${amount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}\`\n`;
        } else {
            message += `🪙 *${asset}:* \`${amount.toFixed(6)}\`\n`;
        }
    }
    message += `\n💵 *Total USDT:* \`${totalUsd.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}\`\n`;
    return message;
}
async function handleResetIdCommand() {
    try {
        await resetSignalIdCounter();
        const currentId = await getCurrentSignalId();
        return `🔄 *Signal ID Counter Reset*\n\nNext signal will be #1\nCurrent counter: ${currentId}`;
    } catch (error) {
        console.error("Reset ID error:", error);
        return "❌ Failed to reset signal ID counter.";
    }
}
async function handleClearBaseCommand() {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.deleteMany({});
        await resetSignalIdCounter();
        return `🗑️ *Database Cleared*\n\n• ${result.count} signals removed\n• ID counter reset to 0\n\nNext signal will be #1`;
    } catch (error) {
        console.error("Clear base error:", error);
        return "❌ Failed to clear database.";
    }
}
async function handleSignalUpdateCommand(command) {
    try {
        const marketType = command.marketType || "FUTURES";
        const marketLabel = marketType === "SPOT" ? "SPOT" : "FUTURES";
        const dirText = command.direction ? ` ${command.direction}` : "";
        switch(command.type){
            case "MARKET_ENTRY":
                {
                    if (!command.symbol) {
                        return "❌ Invalid market entry. Format: `BTCUSDT enter` or `BTCUSDT long enter`";
                    }
                    // Find or create signal
                    let signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                        where: {
                            symbol: command.symbol.toUpperCase(),
                            marketType,
                            direction: command.direction || undefined,
                            status: {
                                in: [
                                    "PENDING",
                                    "ACTIVE"
                                ]
                            }
                        },
                        orderBy: {
                            createdAt: "desc"
                        }
                    });
                    if (!signal) {
                        // Create new signal
                        const signalId = await getNextSignalId();
                        signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.create({
                            data: {
                                signalId,
                                source: "MARKET_ENTRY",
                                sourceMessage: `Market entry: ${command.symbol} ${command.direction || "LONG"} ${marketType}`,
                                symbol: command.symbol.toUpperCase(),
                                direction: command.direction || "LONG",
                                action: "BUY",
                                marketType,
                                status: "ACTIVE",
                                processedAt: new Date()
                            }
                        });
                    }
                    // Execute market entry
                    const exchangeType = marketType === "SPOT" ? "spot" : "futures";
                    let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                        where: {
                            accountType: "DEMO",
                            exchangeType
                        }
                    });
                    if (!account) {
                        const userIdForAccount = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
                        account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                            data: {
                                userId: userIdForAccount,
                                accountType: "DEMO",
                                exchangeId: "binance",
                                exchangeType,
                                exchangeName: marketType === "SPOT" ? "Binance Spot" : "Binance Futures",
                                virtualBalance: JSON.stringify({
                                    USDT: 10000
                                }),
                                isActive: true
                            }
                        });
                    }
                    const DEMO_PRICES = {
                        BTCUSDT: 67500,
                        ETHUSDT: 3500,
                        BNBUSDT: 600,
                        SOLUSDT: 175,
                        XRPUSDT: 0.52,
                        DOGEUSDT: 0.15,
                        ADAUSDT: 0.45
                    };
                    const marketPrice = DEMO_PRICES[command.symbol.toUpperCase()] || 100;
                    const leverage = marketType === "SPOT" ? 1 : signal.leverage || 10;
                    const quantity = 100 * leverage / marketPrice;
                    const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
                        data: {
                            accountId: account.id,
                            symbol: command.symbol.toUpperCase(),
                            direction: signal.direction,
                            status: "OPEN",
                            totalAmount: quantity,
                            filledAmount: quantity,
                            avgEntryPrice: marketPrice,
                            currentPrice: marketPrice,
                            leverage,
                            stopLoss: signal.stopLoss,
                            takeProfit: signal.takeProfits ? JSON.parse(signal.takeProfits)[0]?.price : null,
                            unrealizedPnl: 0,
                            realizedPnl: 0,
                            isDemo: true
                        }
                    });
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                        where: {
                            id: signal.id
                        },
                        data: {
                            positionId: position.id,
                            status: "ACTIVE"
                        }
                    });
                    return `✅ *Market Entry Executed*\n\n#${signal.signalId} ${command.symbol.toUpperCase()}${dirText} ${marketLabel}\nEntry: \`$${marketPrice.toLocaleString()}\`\nLeverage: \`${leverage}x\``;
                }
            case "UPDATE_TP":
                {
                    if (!command.symbol || !command.tpIndex || !command.tpPrice) {
                        return "❌ Invalid TP update. Format: `BTCUSDT long tp2 100`";
                    }
                    const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                        where: {
                            symbol: command.symbol.toUpperCase(),
                            marketType,
                            direction: command.direction || undefined,
                            status: {
                                in: [
                                    "PENDING",
                                    "ACTIVE"
                                ]
                            }
                        },
                        orderBy: {
                            createdAt: "desc"
                        }
                    });
                    if (!signal) {
                        return `❌ No active${dirText} ${marketLabel} signal found for ${command.symbol.toUpperCase()}`;
                    }
                    const takeProfits = signal.takeProfits ? JSON.parse(signal.takeProfits) : [];
                    takeProfits[command.tpIndex - 1] = {
                        price: command.tpPrice,
                        percentage: 100 / Math.max(command.tpIndex, takeProfits.length)
                    };
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                        where: {
                            id: signal.id
                        },
                        data: {
                            takeProfits: JSON.stringify(takeProfits)
                        }
                    });
                    return `✅ *Signal #${signal.signalId} Updated*\n\n${command.symbol.toUpperCase()}${dirText} TP${command.tpIndex}: \`$${command.tpPrice.toLocaleString()}\``;
                }
            case "UPDATE_SL":
                {
                    if (!command.symbol || !command.slPrice) {
                        return "❌ Invalid SL update. Format: `BTCUSDT long sl 95`";
                    }
                    const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                        where: {
                            symbol: command.symbol.toUpperCase(),
                            marketType,
                            direction: command.direction || undefined,
                            status: {
                                in: [
                                    "PENDING",
                                    "ACTIVE"
                                ]
                            }
                        },
                        orderBy: {
                            createdAt: "desc"
                        }
                    });
                    if (!signal) {
                        return `❌ No active${dirText} ${marketLabel} signal found for ${command.symbol.toUpperCase()}`;
                    }
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                        where: {
                            id: signal.id
                        },
                        data: {
                            stopLoss: command.slPrice
                        }
                    });
                    return `✅ *Signal #${signal.signalId} Updated*\n\n${command.symbol.toUpperCase()}${dirText} Stop Loss: \`$${command.slPrice.toLocaleString()}\``;
                }
            case "CLOSE_SIGNAL":
                {
                    if (!command.symbol) {
                        return "❌ Invalid close command. Format: `BTCUSDT long close`";
                    }
                    const signal = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.findFirst({
                        where: {
                            symbol: command.symbol.toUpperCase(),
                            marketType,
                            direction: command.direction || undefined,
                            status: {
                                in: [
                                    "PENDING",
                                    "ACTIVE"
                                ]
                            }
                        },
                        orderBy: {
                            createdAt: "desc"
                        }
                    });
                    if (!signal) {
                        return `❌ No active${dirText} ${marketLabel} signal found for ${command.symbol.toUpperCase()}`;
                    }
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.update({
                        where: {
                            id: signal.id
                        },
                        data: {
                            status: "CLOSED",
                            closedAt: new Date(),
                            closeReason: "MANUAL"
                        }
                    });
                    if (signal.positionId) {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                            where: {
                                id: signal.positionId
                            },
                            data: {
                                status: "CLOSED"
                            }
                        });
                    }
                    return `✅ *Signal #${signal.signalId} Closed*\n\n${command.symbol.toUpperCase()}${dirText} ${marketLabel} signal closed`;
                }
            default:
                return "❌ Unknown command type";
        }
    } catch (error) {
        console.error("Signal update error:", error);
        return "❌ Failed to execute command.";
    }
}
function handleStartCommand() {
    return `🤖 *Welcome to CITARION!*

Cornix-compatible signal parser with Russian support.

🔹 *Key Features:*
• Keywords in ANY order
• English + Russian keywords
• SPOT/FUTURES auto-detection
• Direction-based signal management
• Range/Zone entry support
• Demo/Real trading modes

📋 *Commands:*
/start - Show welcome message
/help - Display detailed help
/balance - Check account balance
/positions - View open positions
/signals - Active signals
/status - Bot status
/switch_mode - Toggle DEMO/REAL mode
/stop - Stop auto-trading

💡 *Signal Examples:*

*FUTURES (default):*
\`\`\`
solusdt long leverage 50x cross
stop 20 tp 30 40 50 60 entry 22
\`\`\`

*With Range/Zone:*
\`\`\`
btcusdt long range 1000 1100
tp 1200 sl 900
\`\`\`

*Russian:*
\`\`\`
solusdt лонг диапазон 1000-1100
тп 1200 стоп 900
\`\`\`

*SPOT (add "spot"):*
\`\`\`
eth spot buy 2500
tp 2600 2700 stop 2400
\`\`\`

⚠️ *Key Rules:*
• "spot"/"спот" = SPOT market
• Without = FUTURES
• Specify direction (long/short) for management`;
}
function handleHelpCommand() {
    return `📚 *CITARION Help*

🎮 *Trading Modes:*
• DEMO - Virtual trading with 10,000 USDT
• REAL - Live trading (requires API keys)
• Use /switch_mode to change

🔹 *Signal Keywords (EN/RU):*
• Direction: long/лонг, short/шорт, buy/покупка
• Entry: entry/вход, buy, enter
• Range: range/диапазон, zone/зона
• TP: tp/тп, take profit, target/цель
• SL: sl, stop/стоп, stop loss
• Leverage: leverage/плечо, lev/лев
• Type: cross/крос, isolated/изол

🔹 *Pair Formats:*
• BTCUSDT, BTC/USDT, BTC USDT, BTC
• BTC → defaults to BTCUSDT

🔹 *Range/Zone Formats:*
• range 1000 1100
• range 1000-1100 (any dash spacing)
• диапазон 1000 1100
• zone 1000 1100
• зона 1000-1100

🔹 *Signal Examples:*

*Arbitrary order:*
\`\`\`
solusdt long leverage 50 cross
stop 20 tp 30 40 50 60 entry 22
\`\`\`

*With range:*
\`\`\`
btcusdt long range 67000 68000
tp 70000 sl 66000
\`\`\`

*Russian keywords:*
\`\`\`
solusdt лонг диапазон 1000-1100
тп 1200 стоп 900
\`\`\`

*TP formats:*
\`\`\`
tp 30 40 50 60
tp1 30 tp2 40 tp3 50 tp4 60
\`\`\`

🔹 *Management Commands:*
• \`id reset\` / \`сброс id\` - Reset ID
• \`clear base\` / \`очистить базу\` - Clear all
• \`BTCUSDT long tp2 100\` - Update TP2
• \`BTCUSDT short sl 95\` - Update SL
• \`BTCUSDT long close\` - Close signal
• \`BTCUSDT long enter\` / \`вход\` - Market entry

⚠️ Use direction (long/short) for management commands.`;
}
async function handleBalanceCommand(chatId) {
    try {
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                accountType: "DEMO"
            }
        });
        if (!account) {
            return "❌ No account found.";
        }
        const balance = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 0
        };
        return formatBalanceMessage(balance);
    } catch (error) {
        console.error("Balance command error:", error);
        return "❌ Failed to fetch balance.";
    }
}
async function handlePositionsCommand() {
    try {
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: {
                status: "OPEN"
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 10
        });
        if (positions.length === 0) {
            return "📭 *No open positions*";
        }
        let message = `📊 *Open Positions (${positions.length})*\n\n`;
        for (const pos of positions){
            const directionEmoji = pos.direction === "LONG" ? "🟢" : "🔴";
            message += `${directionEmoji} *${pos.symbol}* ${pos.direction}\n`;
            message += `  Entry: \`$${pos.avgEntryPrice.toLocaleString()}\`\n`;
            message += `  Lev: \`${pos.leverage}x\`\n\n`;
        }
        return message;
    } catch (error) {
        console.error("Positions command error:", error);
        return "❌ Failed to fetch positions.";
    }
}
async function handleStatusCommand() {
    try {
        const activeConfigs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.count({
            where: {
                isActive: true
            }
        });
        const openPositions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.count({
            where: {
                status: "OPEN"
            }
        });
        const activeSignals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.count({
            where: {
                status: {
                    in: [
                        "PENDING",
                        "ACTIVE"
                    ]
                }
            }
        });
        const currentId = await getCurrentSignalId();
        const demoAccount = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                accountType: "DEMO"
            }
        });
        const balance = demoAccount?.virtualBalance ? JSON.parse(demoAccount.virtualBalance) : {
            USDT: 0
        };
        let message = "🤖 *CITARION Status*\n\n";
        message += `📊 *Statistics:*\n`;
        message += `• Open Positions: \`${openPositions}\`\n`;
        message += `• Active Signals: \`${activeSignals}\`\n`;
        message += `• Current Signal ID: \`#${currentId}\`\n`;
        message += `• Demo Balance: \`$${(balance.USDT || 0).toLocaleString()}\`\n\n`;
        message += `⚙️ *Features:*\n`;
        message += `• Format: Cornix Compatible\n`;
        message += `• Languages: EN + RU\n`;
        message += `• SPOT/FUTURES: Auto-detect\n`;
        return message;
    } catch (error) {
        console.error("Status command error:", error);
        return "❌ Failed to fetch status.";
    }
}
async function handleStopCommand() {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.updateMany({
            where: {
                isActive: true
            },
            data: {
                isActive: false
            }
        });
        if (result.count > 0) {
            return `⏸️ *Auto-trading stopped*\n\nDisabled ${result.count} bot(s).`;
        }
        return "ℹ️ No active bots to stop.";
    } catch (error) {
        console.error("Stop command error:", error);
        return "❌ Failed to stop bot.";
    }
}
async function handleSwitchModeCommand(args) {
    try {
        // Get or create a default user for demo purposes
        let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst();
        if (!user) {
            // Create a default demo user
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
                data: {
                    email: "user@citarion.local",
                    name: "User",
                    currentMode: "DEMO"
                }
            });
        }
        // Parse target mode from args
        let targetMode;
        if (args.length > 0) {
            const arg = args[0].toUpperCase();
            if (arg === "DEMO" || arg === "ДЕМО") {
                targetMode = "DEMO";
            } else if (arg === "REAL" || arg === "РЕАЛ") {
                targetMode = "REAL";
            } else {
                return `❌ Invalid mode: ${args[0]}\n\nUsage: /switch_mode demo|real`;
            }
        } else {
            // Toggle current mode
            targetMode = user.currentMode === "DEMO" ? "REAL" : "DEMO";
        }
        // Update user mode
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.update({
            where: {
                id: user.id
            },
            data: {
                currentMode: targetMode
            }
        });
        const modeEmoji = targetMode === "DEMO" ? "🎮" : "💰";
        const warningText = targetMode === "REAL" ? "\n\n⚠️ *Warning:* REAL mode requires configured exchange API keys!" : "\n\n💡 Demo mode uses virtual balance.";
        return `${modeEmoji} *Trading Mode Changed*\n\n` + `Account Type: *${targetMode}*${warningText}`;
    } catch (error) {
        console.error("Switch mode error:", error);
        return "❌ Failed to switch mode.";
    }
}
async function getCurrentMode() {
    try {
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst();
        return user?.currentMode || "DEMO";
    } catch  {
        return "DEMO";
    }
}
function formatDemoMessage(message, isDemo) {
    if (isDemo) {
        return `[DEMO] ${message}`;
    }
    return message;
}
async function executeSignal(signal, isDemo = true) {
    try {
        const exchangeType = signal.marketType === "SPOT" ? "spot" : "futures";
        let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                accountType: "DEMO",
                exchangeType
            }
        });
        if (!account) {
            const userIdForAccount = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
            account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                data: {
                    userId: userIdForAccount,
                    accountType: "DEMO",
                    exchangeId: "binance",
                    exchangeType,
                    exchangeName: signal.marketType === "SPOT" ? "Binance Spot" : "Binance Futures",
                    virtualBalance: JSON.stringify({
                        USDT: 10000
                    }),
                    isActive: true
                }
            });
        }
        const signalId = await getNextSignalId();
        const DEMO_PRICES = {
            BTCUSDT: 67500,
            ETHUSDT: 3500,
            BNBUSDT: 600,
            SOLUSDT: 175
        };
        const price = signal.entryPrices[0] || DEMO_PRICES[signal.symbol] || 100;
        const balance = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 10000
        };
        const positionSize = Math.min(balance.USDT * 0.01, 100);
        const leverage = signal.marketType === "SPOT" ? 1 : signal.leverage;
        const quantity = positionSize * leverage / price;
        const fee = positionSize * leverage * 0.0004;
        if (balance.USDT < positionSize + fee) {
            return {
                success: false,
                error: "Insufficient balance"
            };
        }
        balance.USDT -= positionSize + fee;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: account.id
            },
            data: {
                virtualBalance: JSON.stringify(balance)
            }
        });
        const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
            data: {
                accountId: account.id,
                symbol: signal.symbol,
                direction: signal.direction,
                status: "OPEN",
                totalAmount: quantity,
                filledAmount: quantity,
                avgEntryPrice: price,
                currentPrice: price,
                leverage,
                stopLoss: signal.stopLoss || null,
                takeProfit: signal.takeProfits[0]?.price || null,
                unrealizedPnl: 0,
                realizedPnl: 0,
                isDemo
            }
        });
        const trade = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].trade.create({
            data: {
                userId: account.userId,
                accountId: account.id,
                symbol: signal.symbol,
                direction: signal.direction,
                status: "OPEN",
                entryPrice: price,
                entryTime: new Date(),
                amount: quantity,
                leverage,
                stopLoss: signal.stopLoss || null,
                fee,
                signalSource: "TELEGRAM",
                isDemo,
                positionId: position.id
            }
        });
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.create({
            data: {
                signalId,
                source: "TELEGRAM",
                sourceMessage: signal.rawText,
                symbol: signal.symbol,
                direction: signal.direction,
                action: signal.action,
                marketType: signal.marketType,
                entryPrices: JSON.stringify(signal.entryPrices),
                takeProfits: JSON.stringify(signal.takeProfits),
                stopLoss: signal.stopLoss,
                leverage,
                status: "ACTIVE",
                positionId: position.id,
                processedAt: new Date()
            }
        });
        return {
            success: true,
            signalId,
            trade: {
                id: trade.id,
                symbol: trade.symbol,
                direction: trade.direction,
                entryPrice: trade.entryPrice,
                marketType: signal.marketType,
                positionId: position.id
            }
        };
    } catch (error) {
        console.error("Execute signal error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error"
        };
    }
}
function verifyTelegramWebhook(body, botToken) {
    if (!body || typeof body !== "object") {
        return false;
    }
    const update = body;
    if (typeof update.update_id !== "number") {
        return false;
    }
    return true;
}
;
}),
"[project]/src/lib/notification-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSubscribedChats",
    ()=>getSubscribedChats,
    "notifyAll",
    ()=>notifyAll,
    "notifyError",
    ()=>notifyError,
    "notifyExternalPositionAdopted",
    ()=>notifyExternalPositionAdopted,
    "notifyExternalPositionDetected",
    ()=>notifyExternalPositionDetected,
    "notifyExternalPositionIgnored",
    ()=>notifyExternalPositionIgnored,
    "notifyOrderFilled",
    ()=>notifyOrderFilled,
    "notifyPositionClosed",
    ()=>notifyPositionClosed,
    "notifyPositionOpened",
    ()=>notifyPositionOpened,
    "notifySignalReceived",
    ()=>notifySignalReceived,
    "notifyStopLoss",
    ()=>notifyStopLoss,
    "notifyTakeProfit",
    ()=>notifyTakeProfit,
    "notifyTelegram",
    ()=>notifyTelegram,
    "notifyUI",
    ()=>notifyUI,
    "subscribeTelegramChat",
    ()=>subscribeTelegramChat,
    "subscribeToNotifications",
    ()=>subscribeToNotifications,
    "unsubscribeTelegramChat",
    ()=>unsubscribeTelegramChat
]);
/**
 * Notification Service
 * 
 * Централизованный сервис уведомлений для:
 * - Telegram Bot
 * - UI WebSocket (real-time)
 * - Push notifications (future)
 * 
 * Все события торгового бота проходят через этот сервис
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$telegram$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/telegram-bot.ts [app-route] (ecmascript) <locals>");
;
// ==================== SUBSCRIBERS MANAGEMENT ====================
const subscribers = new Map();
const telegramChatIds = new Set();
function subscribeToNotifications(id, callback, filter) {
    subscribers.set(id, {
        id,
        callback,
        filter
    });
    // Return unsubscribe function
    return ()=>{
        subscribers.delete(id);
    };
}
function subscribeTelegramChat(chatId) {
    telegramChatIds.add(chatId);
}
function unsubscribeTelegramChat(chatId) {
    telegramChatIds.delete(chatId);
}
function getSubscribedChats() {
    return Array.from(telegramChatIds);
}
async function notifyTelegram(event) {
    if (telegramChatIds.size === 0) {
        // Если нет подписанных чатов, пробуем отправить в default чат
        const defaultChatId = process.env.TELEGRAM_CHAT_ID;
        if (defaultChatId) {
            telegramChatIds.add(parseInt(defaultChatId));
        }
    }
    if (telegramChatIds.size === 0) {
        console.log("[NotificationService] No Telegram chats subscribed");
        return;
    }
    const emoji = getEventEmoji(event.type);
    const text = `${emoji} *${escapeMarkdown(event.title)}*\n\n${escapeMarkdown(event.message)}`;
    const promises = Array.from(telegramChatIds).map(async (chatId)=>{
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$telegram$2d$bot$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["sendMessage"])(chatId, text, {
                parse_mode: "Markdown"
            });
        } catch (error) {
            console.error(`[NotificationService] Failed to send to chat ${chatId}:`, error);
        }
    });
    await Promise.allSettled(promises);
}
async function notifyUI(event) {
    // Уведомляем всех подписчиков
    const promises = Array.from(subscribers.values()).map(async (subscriber)=>{
        try {
            // Применяем фильтр если есть
            if (subscriber.filter && !subscriber.filter(event)) {
                return;
            }
            await subscriber.callback(event);
        } catch (error) {
            console.error(`[NotificationService] Subscriber ${subscriber.id} error:`, error);
        }
    });
    await Promise.allSettled(promises);
    // Также сохраняем в базу для истории
    await saveNotificationToHistory(event);
}
async function notifyAll(event) {
    await Promise.all([
        notifyTelegram(event),
        notifyUI(event)
    ]);
}
async function notifySignalReceived(signalId, symbol, direction, source, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    await notifyAll({
        type: "SIGNAL_RECEIVED",
        title: `${modeLabel}📡 New Signal #${signalId}`,
        message: `${directionEmoji} ${symbol} ${direction}\nSource: ${source}`,
        data: {
            signalId,
            symbol,
            direction,
            source,
            isDemo
        },
        priority: "normal"
    });
}
async function notifyPositionOpened(signalId, symbol, direction, entryPrice, leverage, amount, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    await notifyAll({
        type: "POSITION_OPENED",
        title: `${modeLabel}✅ Position Opened`,
        message: `#${signalId} ${directionEmoji} ${symbol} ${direction}\nEntry: $${entryPrice.toLocaleString()}\nSize: ${amount.toFixed(6)}\nLeverage: ${leverage}x`,
        data: {
            signalId,
            symbol,
            direction,
            entryPrice,
            leverage,
            amount,
            isDemo
        },
        priority: "normal"
    });
}
async function notifyOrderFilled(signalId, symbol, direction, entryPrice, fillPercentage, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    const fillText = fillPercentage >= 100 ? "fully filled" : `filled ${fillPercentage.toFixed(0)}%`;
    await notifyAll({
        type: fillPercentage >= 100 ? "ORDER_FILLED" : "ORDER_PARTIAL",
        title: `${modeLabel}📋 Order ${fillText}`,
        message: `#${signalId} ${directionEmoji} ${symbol} ${direction}\nEntry: $${entryPrice.toLocaleString()}\nFill: ${fillPercentage.toFixed(0)}%`,
        data: {
            signalId,
            symbol,
            direction,
            entryPrice,
            fillPercentage,
            isDemo
        },
        priority: "normal"
    });
}
async function notifyTakeProfit(signalId, symbol, direction, tpIndex, tpPrice, pnl, percentage, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    const pnlSign = pnl >= 0 ? "+" : "";
    const fullText = percentage >= 100 ? "" : ` (${percentage}%)`;
    await notifyAll({
        type: percentage >= 100 ? "TP_HIT" : "TP_PARTIAL",
        title: `${modeLabel}🎯 Take Profit ${tpIndex}${fullText}`,
        message: `#${signalId} ${directionEmoji} ${symbol} ${direction}\nTP${tpIndex}: $${tpPrice.toLocaleString()}\nPnL: ${pnlSign}$${pnl.toFixed(2)}`,
        data: {
            signalId,
            symbol,
            direction,
            tpIndex,
            tpPrice,
            pnl,
            percentage,
            isDemo
        },
        priority: "high"
    });
}
async function notifyStopLoss(signalId, symbol, direction, slPrice, pnl, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const directionEmoji = direction === "LONG" ? "🔴" : "🟢";
    const pnlSign = pnl >= 0 ? "+" : "";
    await notifyAll({
        type: "SL_HIT",
        title: `${modeLabel}🛑 Stop Loss Triggered`,
        message: `#${signalId} ${directionEmoji} ${symbol} ${direction}\nSL: $${slPrice.toLocaleString()}\nPnL: ${pnlSign}$${pnl.toFixed(2)}`,
        data: {
            signalId,
            symbol,
            direction,
            slPrice,
            pnl,
            isDemo
        },
        priority: "high"
    });
}
async function notifyPositionClosed(signalId, symbol, direction, exitPrice, pnl, reason, isDemo = true) {
    const modeLabel = isDemo ? "[DEMO] " : "";
    const pnlSign = pnl >= 0 ? "+" : "";
    const pnlEmoji = pnl >= 0 ? "📈" : "📉";
    await notifyAll({
        type: "POSITION_CLOSED",
        title: `${modeLabel}🚪 Position Closed`,
        message: `#${signalId} ${symbol} ${direction}\nExit: $${exitPrice.toLocaleString()}\n${pnlEmoji} PnL: ${pnlSign}$${pnl.toFixed(2)}\nReason: ${reason}`,
        data: {
            signalId,
            symbol,
            direction,
            exitPrice,
            pnl,
            reason,
            isDemo
        },
        priority: "normal"
    });
}
async function notifyError(title, message, error) {
    await notifyAll({
        type: "SYSTEM_ERROR",
        title: `❌ ${title}`,
        message: error ? `${message}\n\nError: ${error.message}` : message,
        data: {
            error: error?.message,
            stack: error?.stack
        },
        priority: "critical"
    });
}
async function notifyExternalPositionDetected(externalPositionId, symbol, direction, exchangeName, exchangeType, entryPrice, amount, amountUsd, leverage, unrealizedPnl, options) {
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    const marketType = exchangeType === "spot" ? "SPOT" : "FUTURES";
    const pnlText = unrealizedPnl ? `\nPnL: ${unrealizedPnl >= 0 ? "+" : ""}$${unrealizedPnl.toFixed(2)}` : "";
    const message = `🔍 *Обнаружена внешняя позиция*\n\n` + `${directionEmoji} *${symbol}* ${direction}\n` + `Exchange: ${exchangeName} (${marketType})\n` + `Entry: $${entryPrice.toLocaleString()}\n` + `Amount: ${amount.toFixed(6)} ($${amountUsd.toFixed(2)})\n` + `Leverage: ${leverage}x${pnlText}\n\n` + `📋 Сопровождать позицию?`;
    // Отправляем в UI
    await notifyUI({
        type: "EXTERNAL_POSITION_DETECTED",
        title: "🔍 External Position Detected",
        message: `${symbol} ${direction} on ${exchangeName}\nEntry: $${entryPrice.toLocaleString()}`,
        data: {
            externalPositionId,
            symbol,
            direction,
            exchangeName,
            requiresAction: true
        },
        priority: "high"
    });
    // Отправляем в Telegram
    if (telegramChatIds.size === 0) {
        const defaultChatId = process.env.TELEGRAM_CHAT_ID;
        if (defaultChatId) {
            telegramChatIds.add(parseInt(defaultChatId));
        }
    }
    if (telegramChatIds.size === 0) {
        return {
            success: false
        };
    }
    const chatIds = Array.from(telegramChatIds);
    let lastMessageId;
    for (const chatId of chatIds){
        try {
            const apiUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
            const body = {
                chat_id: chatId,
                text: message,
                parse_mode: "Markdown"
            };
            if (options?.inlineKeyboard) {
                body.reply_markup = {
                    inline_keyboard: options.inlineKeyboard
                };
            }
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (data.ok) {
                lastMessageId = data.result.message_id;
            }
        } catch (error) {
            console.error(`[NotificationService] Failed to send to chat:`, error);
        }
    }
    return {
        success: true,
        messageId: lastMessageId
    };
}
async function notifyExternalPositionAdopted(symbol, direction, positionId, stopLoss, takeProfit) {
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    let message = `${directionEmoji} *${symbol}* ${direction}\nNow tracking with TP/SL`;
    if (stopLoss) message += `\nSL: $${stopLoss.toLocaleString()}`;
    if (takeProfit) message += `\nTP: $${takeProfit.toLocaleString()}`;
    await notifyAll({
        type: "EXTERNAL_POSITION_ADOPTED",
        title: "✅ Position Adopted",
        message,
        data: {
            positionId,
            symbol,
            direction
        },
        priority: "normal"
    });
}
async function notifyExternalPositionIgnored(symbol, direction) {
    const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
    await notifyAll({
        type: "EXTERNAL_POSITION_IGNORED",
        title: "🚫 Position Ignored",
        message: `${directionEmoji} ${symbol} ${direction}\nNot tracking this position`,
        priority: "low"
    });
}
// ==================== HELPER FUNCTIONS ====================
/**
 * Получить эмодзи для типа события
 */ function getEventEmoji(type) {
    const emojis = {
        SIGNAL_RECEIVED: "📡",
        SIGNAL_PARSED: "📝",
        ORDER_OPENED: "📋",
        ORDER_FILLED: "✅",
        ORDER_PARTIAL: "🔄",
        ORDER_REJECTED: "❌",
        TP_HIT: "🎯",
        TP_PARTIAL: "🎯",
        SL_HIT: "🛑",
        POSITION_OPENED: "✅",
        POSITION_CLOSED: "🚪",
        POSITION_UPDATED: "🔄",
        LIQUIDATION_WARNING: "⚠️",
        BALANCE_LOW: "💰",
        SYSTEM_ERROR: "❌",
        EXTERNAL_POSITION_DETECTED: "🔍",
        EXTERNAL_POSITION_ADOPTED: "✅",
        EXTERNAL_POSITION_IGNORED: "🚫",
        ESCORT_REQUEST: "🔔",
        ESCORT_STARTED: "✅",
        ESCORT_DECLINED: "❌",
        TRACKING_REQUEST: "📍"
    };
    return emojis[type] || "📢";
}
/**
 * Экранировать спецсимволы для Markdown
 */ function escapeMarkdown(text) {
    return text.replace(/[_*[\]()`~>#\+\-=|{}.!]/g, "\\$&");
}
/**
 * Сохранить уведомление в историю
 */ async function saveNotificationToHistory(event) {
    try {
        // Логируем в консоль для истории
        console.log(`[Notification] [${event.type}] ${event.title}: ${event.message}`);
    // Можно добавить сохранение в БД если нужно
    // await db.notification.create({...})
    } catch (error) {
        console.error("[NotificationService] Failed to save history:", error);
    }
}
}),
"[project]/src/app/api/notifications/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Real-time Notifications API
 * 
 * Server-Sent Events (SSE) endpoint для UI
 * Получает уведомления о событиях в реальном времени:
 * - Открытие/закрытие позиций
 * - Исполнение ордеров
 * - TP/SL события
 * - Предупреждения
 */ __turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notification-service.ts [app-route] (ecmascript)");
;
const dynamic = "force-dynamic";
async function GET(request) {
    const encoder = new TextEncoder();
    // Создаем ReadableStream для SSE
    const stream = new ReadableStream({
        start (controller) {
            // Отправляем начальное сообщение
            const sendEvent = (event)=>{
                try {
                    const data = `data: ${JSON.stringify(event)}\n\n`;
                    controller.enqueue(encoder.encode(data));
                } catch (error) {
                    console.error("[SSE] Error sending event:", error);
                }
            };
            // Отправляем heartbeat каждые 30 секунд
            const heartbeat = setInterval(()=>{
                try {
                    controller.enqueue(encoder.encode(": heartbeat\n\n"));
                } catch  {
                    clearInterval(heartbeat);
                }
            }, 30000);
            // Подписываемся на уведомления
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notification$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["subscribeToNotifications"])(`sse-${Date.now()}`, sendEvent);
            // Обработка закрытия соединения
            request.signal.addEventListener("abort", ()=>{
                clearInterval(heartbeat);
                unsubscribe();
                try {
                    controller.close();
                } catch  {
                // Already closed
                }
            });
            // Отправляем начальное сообщение о подключении
            sendEvent({
                type: "POSITION_OPENED",
                title: "Connected",
                message: "Real-time notifications active",
                priority: "low"
            });
        }
    });
    return new Response(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5b931fa5._.js.map