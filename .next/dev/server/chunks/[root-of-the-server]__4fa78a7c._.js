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
"[project]/src/app/api/bot/config/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/default-user.ts [app-route] (ecmascript)");
;
;
;
// Default bot config (Cornix-style with full feature set)
const DEFAULT_BOT_CONFIG = {
    name: "Default Bot",
    description: "Default trading bot configuration",
    isActive: false,
    // Exchange settings
    exchangeId: "binance",
    exchangeType: "futures",
    // Trade amount
    tradeAmount: 100,
    amountType: "FIXED",
    amountOverride: false,
    // Leverage
    leverage: 10,
    leverageOverride: false,
    // Entry strategy
    entryStrategy: "EVENLY_DIVIDED",
    entryZoneTargets: 1,
    // Take-profit
    tpStrategy: "ONE_TARGET",
    tpTargetCount: 1,
    // Stop-loss
    defaultStopLoss: 5,
    slTimeout: 0,
    slTimeoutUnit: "SECONDS",
    slOrderType: "MARKET",
    // Trailing Stop
    trailingEnabled: false,
    trailingType: "BREAKEVEN",
    // Margin
    hedgeMode: false,
    marginMode: "ISOLATED",
    // Filters
    maxOpenTrades: 5,
    minTradeInterval: 5,
    // Notifications
    notifyOnEntry: true,
    notifyOnExit: true,
    notifyOnSL: true,
    notifyOnTP: true,
    notifyOnError: true,
    notifyOnNewSignal: true,
    // ========== CORNIX-COMPATIBLE EXTENDED FEATURES ==========
    // Direction Filter
    directionFilter: "BOTH",
    // Trailing Entry
    trailingEntryEnabled: false,
    trailingEntryPercent: 1,
    trailingEntryActivateDist: 0.5,
    trailingEntryOnlyIfNotInGrp: false,
    // Trailing Take-Profit
    trailingTPEnabled: false,
    trailingTPPercent: 1,
    trailingTPActivateAfterTP: 1,
    trailingTPOnlyIfNotInGrp: false,
    // Moving Take-Profit
    movingTPEnabled: false,
    movingTPBaseline: "AVERAGE_ENTRIES",
    movingTPOnlyIfNotInGrp: false,
    // Limit Price Reduction
    limitPriceReductionEnabled: false,
    limitPriceReductionPercent: 0.1,
    // Operation Hours
    operationHoursEnabled: false,
    operationHoursStart: 0,
    operationHoursEnd: 24,
    operationHoursDays: "[1,2,3,4,5,6,7]",
    // Signal Behavior
    onSignalCancel: "CLOSE",
    onSignalEdit: "UPDATE",
    onlyUseIfNotDef: false
};
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const configId = searchParams.get("id");
        const accountId = searchParams.get("accountId");
        // If specific config ID provided
        if (configId) {
            const config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.findUnique({
                where: {
                    id: configId
                }
            });
            if (!config) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Config not found"
                }, {
                    status: 404
                });
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                config
            });
        }
        // Get all configs for account
        if (accountId) {
            const configs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.findMany({
                where: {
                    accountId
                },
                orderBy: {
                    createdAt: "desc"
                }
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                configs,
                count: configs.length
            });
        }
        // Get all configs (for demo)
        const configs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.findMany({
            orderBy: {
                createdAt: "desc"
            },
            take: 10
        });
        // If no configs exist, return default
        if (configs.length === 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                config: DEFAULT_BOT_CONFIG,
                isDefault: true
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            configs,
            count: configs.length
        });
    } catch (error) {
        console.error("Get bot config error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            config: DEFAULT_BOT_CONFIG,
            isDefault: true,
            error: "Database error, returning default config"
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { id, name = "Trading Bot", description, isActive = false, exchangeId = "binance", exchangeType = "futures", tradeAmount = 100, amountType = "FIXED", amountOverride = false, leverage = 10, leverageOverride = false, entryStrategy = "EVENLY_DIVIDED", entryZoneTargets = 1, tpStrategy = "ONE_TARGET", tpTargetCount = 1, defaultStopLoss, slTimeout = 0, slTimeoutUnit = "SECONDS", slOrderType = "MARKET", trailingEnabled = false, trailingType = "BREAKEVEN", trailingValue, trailingTriggerType, trailingTriggerValue, trailingStopPercent, hedgeMode = false, marginMode = "ISOLATED", maxOpenTrades = 5, minTradeInterval = 5, allowedSymbols, blacklistedSymbols, notifyOnEntry = true, notifyOnExit = true, notifyOnSL = true, notifyOnTP = true, notifyOnError = true, notifyOnNewSignal = true, accountId, // ========== CORNIX-COMPATIBLE EXTENDED FEATURES ==========
        directionFilter = "BOTH", trailingEntryEnabled = false, trailingEntryPercent = 1, trailingEntryActivateDist = 0.5, trailingEntryOnlyIfNotInGrp = false, trailingTPEnabled = false, trailingTPPercent = 1, trailingTPActivateAfterTP = 1, trailingTPOnlyIfNotInGrp = false, movingTPEnabled = false, movingTPBaseline = "AVERAGE_ENTRIES", movingTPOnlyIfNotInGrp = false, limitPriceReductionEnabled = false, limitPriceReductionPercent = 0.1, operationHoursEnabled = false, operationHoursStart = 0, operationHoursEnd = 24, operationHoursDays, onSignalCancel = "CLOSE", onSignalEdit = "UPDATE", onlyUseIfNotDef = false } = body;
        // Prepare data with all fields
        const configData = {
            name,
            description,
            isActive,
            exchangeId,
            exchangeType,
            tradeAmount,
            amountType,
            amountOverride,
            leverage,
            leverageOverride,
            entryStrategy,
            entryZoneTargets,
            tpStrategy,
            tpTargetCount,
            defaultStopLoss,
            slTimeout,
            slTimeoutUnit,
            slOrderType,
            trailingEnabled,
            trailingType,
            trailingValue,
            trailingTriggerType,
            trailingTriggerValue,
            trailingStopPercent,
            hedgeMode,
            marginMode,
            maxOpenTrades,
            minTradeInterval,
            allowedSymbols: allowedSymbols ? JSON.stringify(allowedSymbols) : null,
            blacklistedSymbols: blacklistedSymbols ? JSON.stringify(blacklistedSymbols) : null,
            notifyOnEntry,
            notifyOnExit,
            notifyOnSL,
            notifyOnTP,
            notifyOnError,
            notifyOnNewSignal,
            // Cornix extended features
            directionFilter,
            trailingEntryEnabled,
            trailingEntryPercent,
            trailingEntryActivateDist,
            trailingEntryOnlyIfNotInGrp,
            trailingTPEnabled,
            trailingTPPercent,
            trailingTPActivateAfterTP,
            trailingTPOnlyIfNotInGrp,
            movingTPEnabled,
            movingTPBaseline,
            movingTPOnlyIfNotInGrp,
            limitPriceReductionEnabled,
            limitPriceReductionPercent,
            operationHoursEnabled,
            operationHoursStart,
            operationHoursEnd,
            operationHoursDays: operationHoursDays ? JSON.stringify(operationHoursDays) : "[1,2,3,4,5,6,7]",
            onSignalCancel,
            onSignalEdit,
            onlyUseIfNotDef
        };
        let config;
        if (id) {
            // Update existing config
            config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.update({
                where: {
                    id
                },
                data: configData
            });
        } else {
            // Create new config
            const userId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
            config = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.create({
                data: {
                    userId,
                    ...configData,
                    accountId
                }
            });
        }
        // Log the action
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
            data: {
                level: "INFO",
                category: "SYSTEM",
                message: `Bot config ${id ? 'updated' : 'created'}: ${name}`,
                details: JSON.stringify({
                    configId: config.id,
                    isActive
                })
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            config,
            message: id ? `Конфигурация "${name}" обновлена` : `Конфигурация "${name}" создана`
        });
    } catch (error) {
        console.error("Save bot config error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to save config",
            details: error instanceof Error ? error.message : "Unknown error"
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Config ID is required"
            }, {
                status: 400
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].botConfig.delete({
            where: {
                id
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: "Configuration deleted"
        });
    } catch (error) {
        console.error("Delete bot config error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to delete config"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4fa78a7c._.js.map