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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/auth-utils.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_RATE_LIMIT",
    ()=>DEFAULT_RATE_LIMIT,
    "TRADE_RATE_LIMIT",
    ()=>TRADE_RATE_LIMIT,
    "authenticateRequest",
    ()=>authenticateRequest,
    "constantTimeCompare",
    ()=>constantTimeCompare,
    "generateApiKey",
    ()=>generateApiKey,
    "getDefaultUser",
    ()=>getDefaultUser,
    "hashApiKey",
    ()=>hashApiKey,
    "listApiKeys",
    ()=>listApiKeys,
    "rateLimiter",
    ()=>rateLimiter,
    "revokeApiKey",
    ()=>revokeApiKey,
    "withAuth",
    ()=>withAuth
]);
/**
 * Authentication Utilities for API Routes
 * 
 * Provides session-based and API key authentication for trade endpoints.
 * Supports NextAuth.js sessions for web users and X-API-Key header for bot/service access.
 * 
 * Features:
 * - Session-based authentication for web users
 * - API key authentication for bots/services
 * - Rate limiting per user/API key
 * - Authentication attempt logging
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
;
;
// ==================== CONSTANTS ====================
const DEFAULT_RATE_LIMIT = {
    maxRequests: 100,
    windowMs: 60 * 1000
};
const TRADE_RATE_LIMIT = {
    maxRequests: 30,
    windowMs: 60 * 1000
};
// ==================== RATE LIMITER ====================
class InMemoryRateLimiter {
    requests = new Map();
    cleanupInterval = null;
    constructor(){
        // Cleanup old entries every 5 minutes
        this.cleanupInterval = setInterval(()=>this.cleanup(), 5 * 60 * 1000);
    }
    cleanup() {
        const now = Date.now();
        for (const [key, timestamps] of this.requests.entries()){
            const validTimestamps = timestamps.filter((t)=>now - t < 60 * 60 * 1000);
            if (validTimestamps.length === 0) {
                this.requests.delete(key);
            } else {
                this.requests.set(key, validTimestamps);
            }
        }
    }
    checkLimit(identifier, config) {
        const now = Date.now();
        const windowStart = now - config.windowMs;
        let timestamps = this.requests.get(identifier) || [];
        timestamps = timestamps.filter((t)=>t > windowStart);
        if (timestamps.length < config.maxRequests) {
            timestamps.push(now);
            this.requests.set(identifier, timestamps);
            return {
                allowed: true,
                remaining: config.maxRequests - timestamps.length,
                resetAt: now + config.windowMs
            };
        }
        const oldestTimestamp = Math.min(...timestamps);
        return {
            allowed: false,
            remaining: 0,
            resetAt: oldestTimestamp + config.windowMs
        };
    }
    reset(identifier) {
        this.requests.delete(identifier);
    }
}
const rateLimiter = new InMemoryRateLimiter();
// ==================== HASH UTILITIES ====================
function hashApiKey(key) {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHash"])("sha256").update(key).digest("hex");
}
function constantTimeCompare(a, b) {
    try {
        return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["timingSafeEqual"])(Buffer.from(a), Buffer.from(b));
    } catch  {
        return false;
    }
}
// ==================== SESSION AUTHENTICATION ====================
/**
 * Validate NextAuth session from request
 */ async function validateSession(request) {
    try {
        // Get session token from cookies
        const sessionToken = request.cookies.get("next-auth.session-token")?.value || request.cookies.get("__Secure-next-auth.session-token")?.value;
        if (!sessionToken) {
            return {
                success: false,
                error: "No session token found",
                statusCode: 401
            };
        }
        // Look up session in database
        const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].session.findUnique({
            where: {
                token: sessionToken
            },
            include: {
                user: true
            }
        });
        if (!session) {
            return {
                success: false,
                error: "Invalid session",
                statusCode: 401
            };
        }
        // Check if session is expired
        if (session.expiresAt < new Date()) {
            // Delete expired session
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].session.delete({
                where: {
                    id: session.id
                }
            });
            return {
                success: false,
                error: "Session expired",
                statusCode: 401
            };
        }
        return {
            success: true,
            userId: session.userId,
            authType: "session",
            rateLimit: {
                remaining: 0,
                resetAt: 0
            }
        };
    } catch (error) {
        console.error("[Auth] Session validation error:", error);
        return {
            success: false,
            error: "Session validation failed",
            statusCode: 500
        };
    }
}
// ==================== API KEY AUTHENTICATION ====================
/**
 * Validate API key from request headers
 * 
 * Header format: X-API-Key: <api_key>
 */ async function validateApiKey(request) {
    try {
        const apiKey = request.headers.get("X-API-Key");
        if (!apiKey) {
            return {
                success: false,
                error: "No API key provided",
                statusCode: 401
            };
        }
        // Validate API key format (ck_xxx)
        if (!apiKey.startsWith("ck_") || apiKey.length < 20) {
            await logAuthAttempt(null, "api_key", false, "Invalid API key format", request);
            return {
                success: false,
                error: "Invalid API key format",
                statusCode: 401
            };
        }
        // Hash the key for lookup
        const keyHash = hashApiKey(apiKey);
        // Look up API key in database
        const storedKey = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.findUnique({
            where: {
                keyHash
            },
            include: {
                user: true
            }
        });
        if (!storedKey) {
            await logAuthAttempt(null, "api_key", false, "API key not found", request);
            return {
                success: false,
                error: "Invalid API key",
                statusCode: 401
            };
        }
        // Check if API key is active
        if (!storedKey.isActive) {
            await logAuthAttempt(storedKey.userId, "api_key", false, "API key inactive", request);
            return {
                success: false,
                error: "API key is inactive",
                statusCode: 401
            };
        }
        // Check if API key is expired
        if (storedKey.expiresAt && storedKey.expiresAt < new Date()) {
            await logAuthAttempt(storedKey.userId, "api_key", false, "API key expired", request);
            return {
                success: false,
                error: "API key has expired",
                statusCode: 401
            };
        }
        // Update last used timestamp
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.update({
            where: {
                id: storedKey.id
            },
            data: {
                lastUsedAt: new Date()
            }
        });
        await logAuthAttempt(storedKey.userId, "api_key", true, "Success", request);
        return {
            success: true,
            userId: storedKey.userId,
            authType: "api_key",
            apiKeyId: storedKey.id,
            rateLimit: {
                remaining: 0,
                resetAt: 0
            }
        };
    } catch (error) {
        console.error("[Auth] API key validation error:", error);
        return {
            success: false,
            error: "API key validation failed",
            statusCode: 500
        };
    }
}
// ==================== AUTHENTICATION LOGGING ====================
async function logAuthAttempt(userId, authType, success, message, request) {
    try {
        const ipAddress = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
        const userAgent = request.headers.get("user-agent") || "unknown";
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
            data: {
                level: success ? "INFO" : "WARNING",
                category: "AUTH",
                message: `Auth attempt: ${authType} - ${message}`,
                userId: userId,
                details: JSON.stringify({
                    authType,
                    success,
                    ipAddress: Array.isArray(ipAddress) ? ipAddress[0] : ipAddress,
                    userAgent: userAgent.slice(0, 200),
                    path: request.nextUrl.pathname,
                    method: request.method
                })
            }
        });
    } catch (error) {
        console.error("[Auth] Failed to log auth attempt:", error);
    }
}
async function authenticateRequest(request, config = {}) {
    const rateLimitConfig = config.rateLimit || TRADE_RATE_LIMIT;
    // Check for API key first
    const apiKeyHeader = request.headers.get("X-API-Key");
    let authResult;
    if (apiKeyHeader) {
        // API key authentication
        authResult = await validateApiKey(request);
    } else if (config.requireApiKey) {
        // API key required but not provided
        return {
            success: false,
            error: "API key required for this endpoint",
            statusCode: 401
        };
    } else {
        // Session authentication
        authResult = await validateSession(request);
    }
    if (!authResult.success) {
        return authResult;
    }
    // Apply rate limiting
    const identifier = authResult.authType === "api_key" ? `api_key:${authResult.apiKeyId}` : `session:${authResult.userId}`;
    const rateLimitResult = rateLimiter.checkLimit(identifier, rateLimitConfig);
    if (!rateLimitResult.allowed && !config.skipRateLimit) {
        await logAuthAttempt(authResult.userId, authResult.authType, false, "Rate limit exceeded", request);
        return {
            success: false,
            error: "Rate limit exceeded. Please try again later.",
            statusCode: 429
        };
    }
    return {
        ...authResult,
        rateLimit: rateLimitResult
    };
}
function withAuth(handler, config = {}) {
    return async (request)=>{
        const authResult = await authenticateRequest(request, config);
        if (!authResult.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: authResult.error
            }, {
                status: authResult.statusCode
            });
        }
        const context = {
            userId: authResult.userId,
            authType: authResult.authType,
            apiKeyId: authResult.apiKeyId
        };
        try {
            return await handler(request, context);
        } catch (error) {
            console.error("[Auth] Handler error:", error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Internal server error"
            }, {
                status: 500
            });
        }
    };
}
async function generateApiKey(userId, name, permissions = [
    "trade:read",
    "trade:write"
], expiresAt) {
    // Generate key and secret
    const keyBytes = new Uint8Array(16);
    const secretBytes = new Uint8Array(32);
    crypto.getRandomValues(keyBytes);
    crypto.getRandomValues(secretBytes);
    const key = `ck_${Buffer.from(keyBytes).toString("hex")}`;
    const secret = `cs_${Buffer.from(secretBytes).toString("hex")}`;
    // Hash for storage
    const keyHash = hashApiKey(key);
    // Store in database
    const apiKey = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.create({
        data: {
            userId,
            name,
            keyHash,
            keyPrefix: key.slice(0, 10),
            permissions: JSON.stringify(permissions),
            isActive: true,
            expiresAt
        }
    });
    return {
        key,
        secret,
        id: apiKey.id
    };
}
async function revokeApiKey(keyId, userId) {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.updateMany({
            where: {
                id: keyId,
                userId
            },
            data: {
                isActive: false
            }
        });
        return result.count > 0;
    } catch (error) {
        console.error("[Auth] Failed to revoke API key:", error);
        return false;
    }
}
async function listApiKeys(userId) {
    const keys = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.findMany({
        where: {
            userId
        },
        select: {
            id: true,
            name: true,
            keyPrefix: true,
            permissions: true,
            isActive: true,
            lastUsedAt: true,
            expiresAt: true,
            createdAt: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    return keys.map((k)=>({
            ...k,
            permissions: JSON.parse(k.permissions || "[]")
        }));
}
async function getDefaultUser() {
    const defaultEmail = "user@citarion.local";
    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst({
        where: {
            email: defaultEmail
        }
    });
    if (!user) {
        user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
            data: {
                email: defaultEmail,
                name: "Default User",
                currentMode: "DEMO"
            }
        });
    }
    return user;
}
;
}),
"[project]/src/lib/price/price-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PriceService",
    ()=>PriceService,
    "getPrice",
    ()=>getPrice,
    "priceService",
    ()=>priceService
]);
/**
 * Price Service - Production-Ready Price Fetching
 * 
 * Replaces static DEMO_PRICES with real-time prices from multiple sources:
 * 1. WebSocket cache (real-time)
 * 2. Database cache (MarketPrice)
 * 3. Exchange REST API (fallback)
 * 
 * Based on Kimi_Solutions.md recommendations
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
class PriceService {
    static instance;
    priceCache = new Map();
    CACHE_TTL = 5000;
    DB_CACHE_TTL = 60000;
    // Exchange API endpoints for fallback
    static EXCHANGE_APIS = {
        binance: {
            url: "https://api.binance.com/api/v3/ticker/price",
            format: 'binance'
        },
        bybit: {
            url: "https://api.bybit.com/v5/market/tickers",
            format: 'bybit'
        },
        okx: {
            url: "https://www.okx.com/api/v5/market/ticker",
            format: 'okx'
        },
        bitget: {
            url: "https://api.bitget.com/api/v2/spot/market/tickers",
            format: 'bitget'
        },
        bingx: {
            url: "https://open-api.bingx.com/openApi/spot/v1/ticker/24hr",
            format: 'bingx'
        }
    };
    constructor(){}
    static getInstance() {
        if (!PriceService.instance) {
            PriceService.instance = new PriceService();
        }
        return PriceService.instance;
    }
    /**
   * Get price for a symbol from multiple sources
   * Priority: WebSocket > Database > Exchange API
   */ async getPrice(symbol, exchange = "binance") {
        const cacheKey = `${exchange}:${symbol}`;
        const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
        // Check memory cache first
        const cached = this.priceCache.get(cacheKey);
        if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
            return cached.price;
        }
        // Try WebSocket price
        const wsPrice = await this.getWebSocketPrice(upperSymbol, exchange);
        if (wsPrice !== null) {
            this.priceCache.set(cacheKey, {
                price: wsPrice,
                timestamp: Date.now(),
                source: 'websocket'
            });
            return wsPrice;
        }
        // Try database cache
        const dbPrice = await this.getDatabasePrice(upperSymbol);
        if (dbPrice !== null) {
            this.priceCache.set(cacheKey, {
                price: dbPrice.price,
                change24h: dbPrice.change24h,
                timestamp: Date.now(),
                source: 'database'
            });
            return dbPrice.price;
        }
        // Fallback to exchange API
        const apiPrice = await this.getExchangePrice(upperSymbol, exchange);
        if (apiPrice !== null) {
            this.priceCache.set(cacheKey, {
                price: apiPrice,
                timestamp: Date.now(),
                source: 'api'
            });
            return apiPrice;
        }
        // Final fallback: return a reasonable default
        console.warn(`[PriceService] Unable to get price for ${symbol} on ${exchange}, using fallback`);
        return this.getFallbackPrice(upperSymbol);
    }
    /**
   * Get price with full data (bid, ask, 24h change)
   */ async getPriceData(symbol, exchange = "binance") {
        const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
        // Try database for full data
        const dbPrice = await this.getDatabasePrice(upperSymbol);
        if (dbPrice) {
            return {
                price: dbPrice.price,
                bid: dbPrice.bid,
                ask: dbPrice.ask,
                change24h: dbPrice.change24h,
                timestamp: Date.now(),
                source: 'database'
            };
        }
        // Get basic price
        const price = await this.getPrice(symbol, exchange);
        return {
            price,
            timestamp: Date.now(),
            source: 'api'
        };
    }
    /**
   * Get price from WebSocket cache
   */ async getWebSocketPrice(symbol, exchange) {
        try {
            // Import from server-safe core module (no React hooks)
            const { getPriceFromWebSocket } = await __turbopack_context__.A("[project]/src/lib/price-websocket-core.ts [app-route] (ecmascript, async loader)");
            return getPriceFromWebSocket(symbol, exchange);
        } catch  {
            // WebSocket module not available or no cached price
            return null;
        }
    }
    /**
   * Get price from database cache
   */ async getDatabasePrice(symbol) {
        try {
            const marketPrice = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].marketPrice.findUnique({
                where: {
                    symbol
                }
            });
            if (marketPrice && Date.now() - marketPrice.lastUpdate.getTime() < this.DB_CACHE_TTL) {
                return {
                    price: marketPrice.price,
                    bid: marketPrice.bidPrice ?? undefined,
                    ask: marketPrice.askPrice ?? undefined,
                    change24h: marketPrice.priceChangePercent ?? undefined
                };
            }
        } catch (error) {
            console.error(`[PriceService] Database error for ${symbol}:`, error);
        }
        return null;
    }
    /**
   * Get price directly from exchange API
   */ async getExchangePrice(symbol, exchange) {
        const config = PriceService.EXCHANGE_APIS[exchange];
        if (!config) return null;
        try {
            const formattedSymbol = this.formatSymbol(symbol, exchange);
            let url;
            switch(config.format){
                case 'binance':
                    url = `${config.url}?symbol=${formattedSymbol}`;
                    break;
                case 'bybit':
                    url = `${config.url}?category=linear&symbol=${formattedSymbol}`;
                    break;
                case 'okx':
                    url = `${config.url}?instId=${formattedSymbol}-SWAP`;
                    break;
                case 'bitget':
                    url = `${config.url}?symbol=${formattedSymbol}`;
                    break;
                case 'bingx':
                    url = `${config.url}?symbol=${formattedSymbol}`;
                    break;
                default:
                    return null;
            }
            const response = await fetch(url, {
                next: {
                    revalidate: 5
                },
                headers: {
                    'Accept': 'application/json'
                }
            });
            if (!response.ok) return null;
            const data = await response.json();
            return this.parsePrice(data, config.format);
        } catch (error) {
            console.error(`[PriceService] API error for ${symbol} on ${exchange}:`, error);
            return null;
        }
    }
    /**
   * Format symbol for specific exchange
   */ formatSymbol(symbol, exchange) {
        const cleanSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/gi, "");
        switch(exchange){
            case "binance":
            case "bybit":
            case "bitget":
            case "bingx":
                return cleanSymbol;
            case "okx":
                // OKX uses format like BTC-USDT-SWAP
                return cleanSymbol.replace(/USDT$/, "-USDT");
            default:
                return cleanSymbol;
        }
    }
    /**
   * Parse price from exchange response
   */ parsePrice(data, format) {
        try {
            switch(format){
                case 'binance':
                    return parseFloat(data.price);
                case 'bybit':
                    return parseFloat(data.result?.list?.[0]?.lastPrice);
                case 'okx':
                    return parseFloat(data.data?.[0]?.last);
                case 'bitget':
                    return parseFloat(data.data?.[0]?.lastPr);
                case 'bingx':
                    return parseFloat(data.data?.lastPrice);
                default:
                    return null;
            }
        } catch  {
            return null;
        }
    }
    /**
   * Fallback prices for demo trading when no price source is available
   * These are reasonable estimates for demo purposes only
   */ fallbackPrices = {
        BTCUSDT: 97000,
        ETHUSDT: 3400,
        BNBUSDT: 620,
        SOLUSDT: 180,
        XRPUSDT: 2.5,
        DOGEUSDT: 0.35,
        ADAUSDT: 0.85,
        AVAXUSDT: 38,
        LINKUSDT: 16,
        DOTUSDT: 6.5,
        MATICUSDT: 0.45,
        LTCUSDT: 95,
        ATOMUSDT: 10,
        UNIUSDT: 12,
        NEARUSDT: 5.5,
        ARBUSDT: 0.85,
        OPUSDT: 1.5,
        APTUSDT: 8,
        SUIUSDT: 3.5,
        SEIUSDT: 0.35
    };
    /**
   * Get fallback price for demo trading
   */ getFallbackPrice(symbol) {
        const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
        // Direct match
        if (this.fallbackPrices[upperSymbol]) {
            return this.fallbackPrices[upperSymbol];
        }
        // Try with USDT suffix
        if (this.fallbackPrices[upperSymbol + "USDT"]) {
            return this.fallbackPrices[upperSymbol + "USDT"];
        }
        // Try removing USDT suffix and re-adding
        const base = upperSymbol.replace("USDT", "");
        if (this.fallbackPrices[base + "USDT"]) {
            return this.fallbackPrices[base + "USDT"];
        }
        // Default fallback
        return 100;
    }
    /**
   * Update price cache manually (called by WebSocket)
   */ updatePrice(symbol, price, exchange = "binance") {
        const cacheKey = `${exchange}:${symbol}`;
        this.priceCache.set(cacheKey, {
            price,
            timestamp: Date.now(),
            source: 'websocket'
        });
    }
    /**
   * Clear price cache
   */ clearCache() {
        this.priceCache.clear();
    }
    /**
   * Get all cached prices
   */ getCachedPrices() {
        return new Map(this.priceCache);
    }
}
const priceService = new PriceService();
const getPrice = (symbol, exchange)=>priceService.getPrice(symbol, exchange);
}),
"[project]/src/app/api/demo/trade/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Demo Trade API Endpoint
 * 
 * Public endpoint for demo trading from chat bot
 * No authentication required - uses default demo user
 * 
 * Trading modes:
 * - DEMO: Virtual trading with simulated positions
 * - No real exchange connection required
 * 
 * Uses PriceService for real-time prices from:
 * - WebSocket cache
 * - Database cache
 * - Exchange REST API fallback
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2f$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/price/price-service.ts [app-route] (ecmascript)");
;
;
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const { symbol, direction, entryPrices = [], takeProfits = [], stopLoss, leverage = 10, marketType = "FUTURES", amount = 100, exchangeId = "binance" } = body;
        // Validate required fields
        if (!symbol) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: "Symbol is required"
            }, {
                status: 400
            });
        }
        if (!direction || ![
            "LONG",
            "SHORT"
        ].includes(direction)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: "Direction must be LONG or SHORT"
            }, {
                status: 400
            });
        }
        // Get or create default demo user
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUser"])();
        // Get or create demo account
        let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                userId: user.id,
                accountType: "DEMO",
                exchangeId
            }
        });
        if (!account) {
            account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                data: {
                    userId: user.id,
                    accountType: "DEMO",
                    exchangeId,
                    exchangeType: "futures",
                    exchangeName: `${exchangeId.toUpperCase()} Demo`,
                    virtualBalance: JSON.stringify({
                        USDT: 10000
                    }),
                    isActive: true
                }
            });
        }
        // Get current price from PriceService (real-time from WebSocket/DB/API)
        const currentPrice = entryPrices[0] || await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2f$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["priceService"].getPrice(symbol, exchangeId);
        const tradeAmount = amount || 100;
        const tradeLeverage = marketType === "SPOT" ? 1 : leverage;
        const quantity = tradeAmount * tradeLeverage / currentPrice;
        const fee = tradeAmount * tradeLeverage * 0.0004;
        // Check balance
        const balanceData = account.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 10000
        };
        const usdtBalance = balanceData.USDT || 0;
        if (usdtBalance < tradeAmount + fee) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: `Insufficient balance. Available: ${usdtBalance.toFixed(2)} USDT`
            }, {
                status: 400
            });
        }
        // Deduct margin and fee
        balanceData.USDT = usdtBalance - tradeAmount - fee;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: account.id
            },
            data: {
                virtualBalance: JSON.stringify(balanceData)
            }
        });
        // Calculate liquidation price
        let liquidationPrice;
        if (direction === "LONG") {
            liquidationPrice = currentPrice * (1 - 1 / tradeLeverage + 0.005);
        } else {
            liquidationPrice = currentPrice * (1 + 1 / tradeLeverage - 0.005);
        }
        // Create position
        const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
            data: {
                accountId: account.id,
                symbol: symbol.toUpperCase(),
                direction,
                status: "OPEN",
                source: "CHAT",
                totalAmount: quantity,
                filledAmount: quantity,
                avgEntryPrice: currentPrice,
                currentPrice,
                leverage: tradeLeverage,
                stopLoss: stopLoss || null,
                takeProfit: takeProfits[0]?.price || null,
                unrealizedPnl: 0,
                realizedPnl: 0,
                isDemo: true
            }
        });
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
        // Create signal record
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].signal.create({
            data: {
                signalId: counter.lastId,
                source: "CHAT_BOT",
                sourceMessage: `${symbol} ${direction}`,
                symbol: symbol.toUpperCase(),
                direction,
                action: direction === "LONG" ? "BUY" : "SELL",
                marketType,
                entryPrices: JSON.stringify(entryPrices.length > 0 ? entryPrices : [
                    currentPrice
                ]),
                takeProfits: JSON.stringify(takeProfits),
                stopLoss,
                leverage: tradeLeverage,
                status: "ACTIVE",
                positionId: position.id,
                processedAt: new Date()
            }
        });
        const directionEmoji = direction === "LONG" ? "🟢" : "🔴";
        const marketEmoji = marketType === "SPOT" ? "💱" : "⚡";
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: `${directionEmoji} **#${counter.lastId} ${symbol}** ${direction}\n${marketEmoji} Market: ${marketType}\n\n📍 Entry: $${currentPrice.toLocaleString()}\n⚡ Leverage: ${tradeLeverage}x\n💰 Margin: $${tradeAmount.toFixed(2)}\n📊 Quantity: ${quantity.toFixed(6)}\n\n✅ Position opened successfully!`,
            position: {
                id: position.id,
                symbol: position.symbol,
                direction: position.direction,
                totalAmount: position.totalAmount,
                avgEntryPrice: position.avgEntryPrice,
                currentPrice: position.currentPrice,
                leverage: position.leverage,
                stopLoss: position.stopLoss,
                takeProfit: position.takeProfit,
                liquidationPrice,
                margin: tradeAmount
            },
            balance: balanceData,
            isDemo: true,
            exchangeId
        });
    } catch (error) {
        console.error("[DemoTrade] Error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : "Unknown error"
        }, {
            status: 500
        });
    }
}
async function GET() {
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUser"])();
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: {
                status: {
                    in: [
                        'OPEN',
                        'ACTIVE'
                    ]
                },
                isDemo: true,
                account: {
                    userId: user.id
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            include: {
                account: {
                    select: {
                        exchangeId: true,
                        exchangeName: true
                    }
                }
            }
        });
        // Update positions with real-time prices
        const updatedPositions = await Promise.all(positions.map(async (position)=>{
            try {
                // Get current price from price service
                const currentPrice = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2f$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["priceService"].getPrice(position.symbol, position.account?.exchangeId || 'binance');
                // Calculate unrealized PnL
                const isLong = position.direction === "LONG";
                const priceChange = isLong ? (currentPrice - position.avgEntryPrice) / position.avgEntryPrice : (position.avgEntryPrice - currentPrice) / position.avgEntryPrice;
                const unrealizedPnl = position.totalAmount * position.avgEntryPrice * priceChange * position.leverage;
                // Update position in database with new price and PnL
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                    where: {
                        id: position.id
                    },
                    data: {
                        currentPrice,
                        unrealizedPnl,
                        highestPrice: position.highestPrice ? Math.max(position.highestPrice, currentPrice) : currentPrice,
                        lowestPrice: position.lowestPrice ? Math.min(position.lowestPrice, currentPrice) : currentPrice
                    }
                });
                return {
                    ...position,
                    currentPrice,
                    unrealizedPnl
                };
            } catch (error) {
                console.error(`[DemoTrade] Error updating price for ${position.symbol}:`, error);
                // Return position without update if price fetch fails
                return position;
            }
        }));
        // Get demo balance
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
            where: {
                userId: user.id,
                accountType: "DEMO"
            }
        });
        const balance = account?.virtualBalance ? JSON.parse(account.virtualBalance) : {
            USDT: 10000
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            positions: updatedPositions,
            count: updatedPositions.length,
            balance,
            isDemo: true
        });
    } catch (error) {
        console.error("[DemoTrade] GET error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: "Failed to fetch positions"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f78dbfac._.js.map