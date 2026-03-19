(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__8978dbac._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
/**
 * CITARION API Middleware
 * 
 * Production-ready middleware for API requests:
 * - Rate limiting for critical endpoints
 * - API versioning with deprecation warnings
 * - Rate limit headers for client awareness
 * - DDoS and abuse protection
 * 
 * Rate Limits by Endpoint Category:
 * - Trading: 10 requests/minute (high-value operations)
 * - Auth: 5 requests/minute (security-sensitive)
 * - API Keys: 3 requests/minute (credential operations)
 * - Public: 100 requests/minute (general access)
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
;
const VERSION_CONFIG = {
    defaultVersion: 'v2',
    supportedVersions: [
        'v1',
        'v2'
    ],
    deprecatedVersions: new Map([
        [
            'v1',
            {
                sunsetDate: '2026-12-31',
                message: 'API v1 is deprecated. Please migrate to v2 by adding X-API-Version: v2 header.'
            }
        ]
    ])
};
function parseAPIVersion(request) {
    const versionHeader = request.headers.get('X-API-Version');
    if (versionHeader && VERSION_CONFIG.supportedVersions.includes(versionHeader)) {
        return versionHeader;
    }
    return VERSION_CONFIG.defaultVersion;
}
function getDeprecationInfo(version) {
    return VERSION_CONFIG.deprecatedVersions.get(version);
}
// ============================================================================
// RATE LIMIT CONFIGURATION
// ============================================================================
const RATE_LIMITS = {
    // Trading endpoints - stricter limits
    "/api/trade": {
        windowMs: 60000,
        maxRequests: 10,
        message: "Too many trade requests. Please wait."
    },
    "/api/trade/open": {
        windowMs: 60000,
        maxRequests: 10,
        message: "Too many trade open requests."
    },
    "/api/trade/close": {
        windowMs: 60000,
        maxRequests: 10,
        message: "Too many trade close requests."
    },
    "/api/trade/close-all": {
        windowMs: 60000,
        maxRequests: 5,
        message: "Too many close-all requests."
    },
    // Authentication - very strict
    "/api/auth": {
        windowMs: 60000,
        maxRequests: 5,
        message: "Too many auth attempts. Please wait."
    },
    "/api/auth/2fa": {
        windowMs: 60000,
        maxRequests: 3,
        message: "Too many 2FA attempts."
    },
    // Exchange operations - moderate
    "/api/exchange": {
        windowMs: 60000,
        maxRequests: 20,
        message: "Too many exchange requests."
    },
    "/api/exchange/verify": {
        windowMs: 60000,
        maxRequests: 5,
        message: "Too many verification attempts."
    },
    // Bot operations - moderate
    "/api/bots": {
        windowMs: 60000,
        maxRequests: 30,
        message: "Too many bot requests."
    },
    "/api/bots/grid": {
        windowMs: 60000,
        maxRequests: 20,
        message: "Too many grid bot requests."
    },
    "/api/bots/dca": {
        windowMs: 60000,
        maxRequests: 20,
        message: "Too many DCA bot requests."
    },
    // Auto-trading - strict
    "/api/auto-trading": {
        windowMs: 60000,
        maxRequests: 15,
        message: "Too many auto-trading requests."
    },
    "/api/auto-trading/execute": {
        windowMs: 60000,
        maxRequests: 10,
        message: "Too many execution requests."
    },
    // Signal parsing - moderate
    "/api/signal": {
        windowMs: 60000,
        maxRequests: 30,
        message: "Too many signal requests."
    },
    "/api/chat/parse-signal": {
        windowMs: 60000,
        maxRequests: 20,
        message: "Too many signal parse requests."
    },
    // Webhooks - strict (external input)
    "/api/webhook": {
        windowMs: 60000,
        maxRequests: 30,
        message: "Too many webhook requests."
    },
    "/api/telegram/webhook": {
        windowMs: 60000,
        maxRequests: 60,
        message: "Too many Telegram webhooks."
    },
    // Default for unlisted endpoints
    "default": {
        windowMs: 60000,
        maxRequests: 100,
        message: "Too many requests."
    }
};
// ============================================================================
// IN-MEMORY RATE LIMITER
// ============================================================================
// Use a Map for storing rate limit counters
// In production, this should be Redis for distributed systems
const rateLimitStore = new Map();
// Cleanup interval to prevent memory leaks
const CLEANUP_INTERVAL = 60000; // 1 minute
let lastCleanup = Date.now();
function cleanupStore() {
    const now = Date.now();
    if (now - lastCleanup > CLEANUP_INTERVAL) {
        for (const [key, entry] of rateLimitStore){
            if (entry.resetAt < now) {
                rateLimitStore.delete(key);
            }
        }
        lastCleanup = now;
    }
}
function getRateLimitKey(request) {
    // Try to get user ID from headers (set by auth)
    const userId = request.headers.get("x-user-id");
    if (userId) {
        return `user:${userId}`;
    }
    // Fall back to IP address
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : request.headers.get("x-real-ip") || "anonymous";
    return `ip:${ip}`;
}
function findMatchingConfig(pathname) {
    // Check for exact match first
    if (RATE_LIMITS[pathname]) {
        return RATE_LIMITS[pathname];
    }
    // Check for prefix match
    for (const [pattern, config] of Object.entries(RATE_LIMITS)){
        if (pattern !== "default" && pathname.startsWith(pattern)) {
            return config;
        }
    }
    return RATE_LIMITS["default"];
}
function checkRateLimit(identifier, pathname) {
    // Cleanup old entries periodically
    cleanupStore();
    const config = findMatchingConfig(pathname);
    const key = `${pathname}:${identifier}`;
    const now = Date.now();
    let entry = rateLimitStore.get(key);
    if (!entry || entry.resetAt < now) {
        // Create new window
        entry = {
            count: 0,
            resetAt: now + config.windowMs
        };
        rateLimitStore.set(key, entry);
    }
    entry.count++;
    const remaining = Math.max(0, config.maxRequests - entry.count);
    const allowed = entry.count <= config.maxRequests;
    return {
        allowed,
        remaining,
        resetAt: entry.resetAt,
        config
    };
}
function middleware(request) {
    const { pathname } = request.nextUrl;
    // Skip rate limiting for non-API routes
    if (!pathname.startsWith("/api/")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Skip for health checks and static assets
    if (pathname === "/api/health" || pathname === "/api/metrics" || pathname.startsWith("/api/public/")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    // Parse API version
    const apiVersion = parseAPIVersion(request);
    const deprecationInfo = getDeprecationInfo(apiVersion);
    const identifier = getRateLimitKey(request);
    const result = checkRateLimit(identifier, pathname);
    // Add rate limit headers
    const headers = new Headers({
        "X-RateLimit-Limit": result.config.maxRequests.toString(),
        "X-RateLimit-Remaining": result.remaining.toString(),
        "X-RateLimit-Reset": result.resetAt.toString(),
        "X-API-Version": apiVersion,
        "X-API-Supported-Versions": VERSION_CONFIG.supportedVersions.join(", ")
    });
    // Add deprecation headers if applicable
    if (deprecationInfo) {
        headers.set("X-API-Deprecated", "true");
        headers.set("X-API-Sunset", deprecationInfo.sunsetDate);
        headers.set("X-API-Deprecation-Message", deprecationInfo.message);
        headers.set("Warning", `299 - "API ${apiVersion} is deprecated. Sunset: ${deprecationInfo.sunsetDate}"`);
    }
    if (!result.allowed) {
        const retryAfter = Math.ceil((result.resetAt - Date.now()) / 1000);
        headers.set("Retry-After", retryAfter.toString());
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: result.config.message || "Rate limit exceeded",
            retryAfter
        }, {
            status: 429,
            headers
        });
    }
    const response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    // Copy headers to response
    response.headers.set("X-RateLimit-Limit", result.config.maxRequests.toString());
    response.headers.set("X-RateLimit-Remaining", result.remaining.toString());
    response.headers.set("X-RateLimit-Reset", result.resetAt.toString());
    response.headers.set("X-API-Version", apiVersion);
    response.headers.set("X-API-Supported-Versions", VERSION_CONFIG.supportedVersions.join(", "));
    // Add deprecation headers if applicable
    if (deprecationInfo) {
        response.headers.set("X-API-Deprecated", "true");
        response.headers.set("X-API-Sunset", deprecationInfo.sunsetDate);
        response.headers.set("X-API-Deprecation-Message", deprecationInfo.message);
        response.headers.set("Warning", `299 - "API ${apiVersion} is deprecated. Sunset: ${deprecationInfo.sunsetDate}"`);
    }
    return response;
}
const config = {
    matcher: [
        /*
     * Match all API routes:
     * - /api/trade/*
     * - /api/bots/*
     * - /api/auth/*
     * - /api/exchange/*
     * - etc.
     */ "/api/:path*"
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__8978dbac._.js.map