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
"[project]/src/app/api/account/by-type/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
/**
 * Account by Type API
 * 
 * Fetches accounts filtered by trading mode and market type
 * Used by the Trading page to determine account selection
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-utils.ts [app-route] (ecmascript)");
;
;
;
async function handleGet(request, context) {
    try {
        const { searchParams } = new URL(request.url);
        const mode = searchParams.get("mode");
        const marketType = searchParams.get("marketType");
        if (!mode || !marketType) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Missing required parameters: mode, marketType"
            }, {
                status: 400
            });
        }
        // Use authenticated user or fallback to default
        const userId = context?.userId || (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUser"])()).id;
        // Map mode to account type
        let accountType;
        let isTestnet;
        switch(mode){
            case "LIVE":
                accountType = "REAL";
                isTestnet = false;
                break;
            case "DEMO":
                accountType = "DEMO";
                isTestnet = false;
                break;
            case "PAPER":
                // PAPER accounts are stored as DEMO with special marker
                accountType = "DEMO";
                break;
        }
        // Build query
        const whereClause = {
            userId,
            exchangeType: marketType,
            isActive: true
        };
        if (accountType) {
            whereClause.accountType = accountType;
        }
        if (isTestnet !== undefined) {
            whereClause.isTestnet = isTestnet;
        }
        // For PAPER mode, we look for paper trading accounts
        // These are stored in the PaperAccount table (linked to Account)
        if (mode === "PAPER") {
            // Get PAPER accounts from PaperAccount table
            // Note: exchangeType is on the Account table, not PaperAccount
            const paperAccounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].paperAccount.findMany({
                where: {
                    account: {
                        userId,
                        exchangeType: marketType
                    }
                },
                include: {
                    account: true
                }
            });
            const accounts = paperAccounts.map((pa)=>{
                // Parse balance from currentBalances JSON
                let balance = pa.initialBalanceAmount || 10000;
                let currency = pa.initialBalanceCurrency || "USDT";
                if (pa.currentBalances) {
                    try {
                        const balances = JSON.parse(pa.currentBalances);
                        const currencies = Object.keys(balances);
                        if (currencies.length > 0) {
                            currency = pa.initialBalanceCurrency || currencies[0];
                            balance = balances[currency] || pa.initialBalanceAmount || 10000;
                        }
                    } catch  {
                    // Use defaults if parsing fails
                    }
                }
                return {
                    id: pa.accountId,
                    exchangeId: pa.account?.exchangeId || "binance",
                    exchangeName: pa.account?.exchangeName || pa.account?.exchangeId || "Binance",
                    exchangeType: marketType,
                    accountType: "PAPER",
                    virtualBalance: pa.currentBalances,
                    isActive: true,
                    isTestnet: false,
                    hedgeMode: pa.hedgeMode || false,
                    lastSyncAt: null,
                    balance,
                    currency
                };
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                accounts
            });
        }
        // For LIVE and DEMO modes, fetch from Account table
        const dbAccounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findMany({
            where: whereClause,
            orderBy: {
                createdAt: "asc"
            }
        });
        const accounts = dbAccounts.map((acc)=>{
            // Parse balance from virtualBalance JSON
            let balance = 0;
            let currency = "USDT";
            if (acc.virtualBalance) {
                try {
                    const balances = JSON.parse(acc.virtualBalance);
                    const currencies = Object.keys(balances);
                    if (currencies.length > 0) {
                        currency = currencies[0];
                        balance = balances[currency] || 0;
                    }
                } catch  {
                // Ignore parse errors
                }
            }
            return {
                id: acc.id,
                exchangeId: acc.exchangeId,
                exchangeName: acc.exchangeName,
                exchangeType: acc.exchangeType,
                accountType: acc.accountType,
                virtualBalance: acc.virtualBalance,
                isActive: acc.isActive,
                isTestnet: acc.isTestnet,
                hedgeMode: acc.hedgeMode,
                lastSyncAt: acc.lastSyncAt?.toISOString() || null,
                balance,
                currency
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            accounts
        });
    } catch (error) {
        console.error("Failed to fetch accounts by type:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch accounts"
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    // Fallback to default user for demo mode
    const defaultUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUser"])();
    return handleGet(request, {
        userId: defaultUser.id,
        authType: "session"
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__43033d6e._.js.map