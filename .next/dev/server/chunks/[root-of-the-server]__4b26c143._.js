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
"[project]/src/app/api/bots/bb/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const bots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.findMany({
            where: userId ? {
                userId
            } : undefined,
            include: {
                timeframeConfigs: {
                    orderBy: {
                        timeframe: 'asc'
                    }
                },
                account: {
                    select: {
                        id: true,
                        exchangeId: true,
                        exchangeName: true,
                        accountType: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bots
        });
    } catch (error) {
        console.error('Error fetching BB bots:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to fetch BB bots'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { userId = 'demo-user', accountId, name, description, symbol, exchangeId = 'binance', marketType = 'FUTURES', timeframes = [
            '15m'
        ], direction = 'BOTH', tradeAmount = 100, leverage = 1, marginMode = 'ISOLATED', stopLoss, takeProfit, trailingStop, timeframeConfigs = [], // Manual mode fields
        isManualMode = false, manualEntryPrice, manualTargets, manualStopLoss } = body;
        // Validate market type and direction
        const validMarketType = marketType.toUpperCase();
        let validDirection = direction.toUpperCase();
        // For SPOT, direction is always LONG (buy then sell)
        if (validMarketType === 'SPOT') {
            validDirection = 'LONG';
        }
        // Validate timeframes (max 3)
        const validTimeframes = timeframes.slice(0, 3);
        // Check for existing running bots with same symbol/direction (FUTURES only)
        if (validMarketType === 'FUTURES') {
            const existingActiveBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.findMany({
                where: {
                    symbol,
                    marketType: 'FUTURES',
                    isActive: true
                }
            });
            // Check for direction conflicts
            for (const existingBot of existingActiveBots){
                // If creating BOTH direction bot, conflicts with any active bot
                if (validDirection === 'BOTH') {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        success: false,
                        error: `Cannot create: An active bot for ${symbol} already exists in ${existingBot.direction} direction. Only one bot per direction allowed for futures.`
                    }, {
                        status: 400
                    });
                }
                // If existing bot is BOTH, conflicts with any direction
                if (existingBot.direction === 'BOTH') {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        success: false,
                        error: `Cannot create: An active bot for ${symbol} in BOTH direction already exists.`
                    }, {
                        status: 400
                    });
                }
                // If same direction
                if (existingBot.direction === validDirection) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                        success: false,
                        error: `Cannot create: An active bot for ${symbol} ${validDirection} already exists. Only one bot per direction allowed for futures.`
                    }, {
                        status: 400
                    });
                }
            }
        }
        // Get or create demo account
        let account = accountId ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
            where: {
                id: accountId
            }
        }) : null;
        if (!account) {
            // Find or create demo user
            let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst({
                where: {
                    email: 'user@citarion.local'
                }
            });
            if (!user) {
                user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
                    data: {
                        email: 'user@citarion.local',
                        name: 'User',
                        currentMode: 'DEMO'
                    }
                });
            }
            // Find existing demo account for this exchange
            account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                where: {
                    userId: user.id,
                    accountType: 'DEMO',
                    exchangeId
                }
            });
            if (!account) {
                account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                    data: {
                        userId: user.id,
                        accountType: 'DEMO',
                        exchangeId,
                        exchangeName: exchangeId.charAt(0).toUpperCase() + exchangeId.slice(1),
                        virtualBalance: JSON.stringify({
                            USDT: 10000
                        })
                    }
                });
            }
        }
        // Create bot with timeframe configs
        const bot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.create({
            data: {
                userId: account.userId,
                accountId: account.id,
                name,
                description,
                symbol,
                exchangeId,
                marketType: validMarketType,
                timeframes: JSON.stringify(validTimeframes),
                direction: validDirection,
                tradeAmount,
                leverage: validMarketType === 'SPOT' ? 1 : leverage,
                marginMode: validMarketType === 'SPOT' ? 'CASH' : marginMode,
                stopLoss,
                takeProfit,
                trailingStop,
                isManualMode,
                manualEntryPrice: isManualMode ? manualEntryPrice : null,
                manualTargets: isManualMode && manualTargets ? JSON.stringify(manualTargets) : null,
                manualStopLoss: isManualMode ? manualStopLoss : null,
                timeframeConfigs: {
                    create: validTimeframes.map((tf)=>{
                        const customConfig = timeframeConfigs.find((c)=>c.timeframe === tf) || {};
                        return {
                            timeframe: tf,
                            // Bollinger Bands
                            bbEnabled: customConfig.bbEnabled ?? true,
                            bbInnerPeriod: customConfig.bbInnerPeriod ?? 20,
                            bbInnerDeviation: customConfig.bbInnerDeviation ?? 1.0,
                            bbOuterPeriod: customConfig.bbOuterPeriod ?? 20,
                            bbOuterDeviation: customConfig.bbOuterDeviation ?? 2.0,
                            bbSource: customConfig.bbSource ?? 'close',
                            // Stochastic
                            stochEnabled: customConfig.stochEnabled ?? true,
                            stochKPeriod: customConfig.stochKPeriod ?? 14,
                            stochDPeriod: customConfig.stochDPeriod ?? 3,
                            stochSlowing: customConfig.stochSlowing ?? 3,
                            stochOverbought: customConfig.stochOverbought ?? 80,
                            stochOversold: customConfig.stochOversold ?? 20,
                            // Moving Averages
                            emaEnabled: customConfig.emaEnabled ?? false,
                            emaPeriod: customConfig.emaPeriod ?? 20,
                            emaSource: customConfig.emaSource ?? 'close',
                            smaEnabled: customConfig.smaEnabled ?? false,
                            smaPeriod: customConfig.smaPeriod ?? 50,
                            smaSource: customConfig.smaSource ?? 'close',
                            smmaEnabled: customConfig.smmaEnabled ?? false,
                            smmaPeriod: customConfig.smmaPeriod ?? 20,
                            smmaSource: customConfig.smmaSource ?? 'close'
                        };
                    })
                }
            },
            include: {
                timeframeConfigs: true
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bot
        });
    } catch (error) {
        console.error('Error creating BB bot:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to create BB bot'
        }, {
            status: 500
        });
    }
}
async function PATCH(request) {
    try {
        const body = await request.json();
        const { botId, action } = body;
        const bot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.findUnique({
            where: {
                id: botId
            }
        });
        if (!bot) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Bot not found'
            }, {
                status: 404
            });
        }
        // For start action, check limitations
        if (action === 'start') {
            // For FUTURES: Check if there's already a running bot for this symbol/direction
            if (bot.marketType === 'FUTURES') {
                const checkDirection = bot.direction === 'BOTH' ? 'BOTH' : bot.direction;
                // Check for conflicting running bots
                const existingBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.findMany({
                    where: {
                        symbol: bot.symbol,
                        marketType: 'FUTURES',
                        isActive: true,
                        id: {
                            not: botId
                        }
                    }
                });
                // Check for conflicts
                for (const existingBot of existingBots){
                    // If new bot is BOTH, it conflicts with any existing bot
                    if (checkDirection === 'BOTH') {
                        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                            success: false,
                            error: `Cannot start: A bot for ${bot.symbol} is already running in ${existingBot.direction} direction. Only one bot per direction allowed.`
                        }, {
                            status: 400
                        });
                    }
                    // If existing bot is BOTH, it conflicts with any direction
                    if (existingBot.direction === 'BOTH') {
                        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                            success: false,
                            error: `Cannot start: A bot for ${bot.symbol} is already running in BOTH direction.`
                        }, {
                            status: 400
                        });
                    }
                    // If same direction
                    if (existingBot.direction === checkDirection) {
                        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                            success: false,
                            error: `Cannot start: A bot for ${bot.symbol} ${checkDirection} is already running. Only one bot per direction allowed for futures.`
                        }, {
                            status: 400
                        });
                    }
                }
            }
            // For SPOT: No limitations, multiple bots can run on same symbol
            const updatedBot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.update({
                where: {
                    id: botId
                },
                data: {
                    isActive: true,
                    status: 'RUNNING',
                    startedAt: new Date()
                },
                include: {
                    timeframeConfigs: true
                }
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                bot: updatedBot
            });
        }
        let updateData = {};
        switch(action){
            case 'stop':
                updateData = {
                    isActive: false,
                    status: 'STOPPED',
                    stoppedAt: new Date()
                };
                break;
            case 'pause':
                updateData = {
                    isActive: false,
                    status: 'PAUSED'
                };
                break;
            case 'delete':
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.delete({
                    where: {
                        id: botId
                    }
                });
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: true,
                    message: 'Bot deleted'
                });
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: 'Invalid action'
                }, {
                    status: 400
                });
        }
        const updatedBot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.update({
            where: {
                id: botId
            },
            data: updateData,
            include: {
                timeframeConfigs: true
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bot: updatedBot
        });
    } catch (error) {
        console.error('Error updating BB bot:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to update BB bot'
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const body = await request.json();
        const { botId, config } = body;
        const { name, description, symbol, marketType, timeframes, direction, tradeAmount, leverage, marginMode, stopLoss, takeProfit, trailingStop, timeframeConfigs, isManualMode, manualEntryPrice, manualTargets, manualStopLoss } = config;
        // Validate market type and direction
        let validDirection = direction;
        if (marketType === 'SPOT') {
            validDirection = 'LONG';
        }
        // Update bot basic info
        const updateData = {
            name,
            description,
            symbol,
            marketType,
            timeframes: JSON.stringify(timeframes),
            direction: validDirection,
            tradeAmount,
            leverage: marketType === 'SPOT' ? 1 : leverage,
            marginMode: marketType === 'SPOT' ? 'CASH' : marginMode,
            stopLoss,
            takeProfit,
            trailingStop,
            isManualMode,
            manualEntryPrice: isManualMode ? manualEntryPrice : null,
            manualTargets: isManualMode && manualTargets ? JSON.stringify(manualTargets) : null,
            manualStopLoss: isManualMode ? manualStopLoss : null
        };
        // Update timeframe configs
        if (timeframeConfigs && Array.isArray(timeframeConfigs)) {
            // Delete existing configs
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBotTimeframeConfig.deleteMany({
                where: {
                    bbBotId: botId
                }
            });
            // Create new configs
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBotTimeframeConfig.createMany({
                data: timeframeConfigs.map((tf)=>({
                        bbBotId: botId,
                        timeframe: String(tf.timeframe ?? '15m'),
                        bbEnabled: Boolean(tf.bbEnabled ?? true),
                        bbInnerPeriod: Number(tf.bbInnerPeriod ?? 20),
                        bbInnerDeviation: Number(tf.bbInnerDeviation ?? 1.0),
                        bbOuterPeriod: Number(tf.bbOuterPeriod ?? 20),
                        bbOuterDeviation: Number(tf.bbOuterDeviation ?? 2.0),
                        bbSource: String(tf.bbSource ?? 'close'),
                        stochEnabled: Boolean(tf.stochEnabled ?? true),
                        stochKPeriod: Number(tf.stochKPeriod ?? 14),
                        stochDPeriod: Number(tf.stochDPeriod ?? 3),
                        stochSlowing: Number(tf.stochSlowing ?? 3),
                        stochOverbought: Number(tf.stochOverbought ?? 80),
                        stochOversold: Number(tf.stochOversold ?? 20),
                        emaEnabled: Boolean(tf.emaEnabled ?? false),
                        emaPeriod: Number(tf.emaPeriod ?? 20),
                        emaSource: String(tf.emaSource ?? 'close'),
                        smaEnabled: Boolean(tf.smaEnabled ?? false),
                        smaPeriod: Number(tf.smaPeriod ?? 50),
                        smaSource: String(tf.smaSource ?? 'close'),
                        smmaEnabled: Boolean(tf.smmaEnabled ?? false),
                        smmaPeriod: Number(tf.smmaPeriod ?? 20),
                        smmaSource: String(tf.smmaSource ?? 'close')
                    }))
            });
        }
        const bot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.update({
            where: {
                id: botId
            },
            data: updateData,
            include: {
                timeframeConfigs: true
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bot
        });
    } catch (error) {
        console.error('Error updating BB bot config:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to update BB bot config'
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const botId = searchParams.get('botId');
        if (!botId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Bot ID required'
            }, {
                status: 400
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.delete({
            where: {
                id: botId
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Bot deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting BB bot:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to delete BB bot'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4b26c143._.js.map