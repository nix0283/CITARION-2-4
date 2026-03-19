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
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/src/app/api/bots/unified/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Unified Bots API
 * 
 * Production-ready API for managing all bot types through a unified interface.
 * Aggregates bots from all specialized tables (GridBot, DcaBot, BBBot, etc.)
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript)");
;
;
;
// ============================================
// Helper Functions
// ============================================
function mapStatus(status) {
    const statusMap = {
        'RUNNING': 'RUNNING',
        'PAUSED': 'PAUSED',
        'STOPPED': 'STOPPED',
        'IDLE': 'STOPPED',
        'COMPLETED': 'COMPLETED',
        'STOPPED_LOSS': 'ERROR',
        'ERROR': 'ERROR'
    };
    return statusMap[status] || 'STOPPED';
}
function calculateUptime(startedAt) {
    if (!startedAt) return undefined;
    const now = new Date();
    const diff = now.getTime() - new Date(startedAt).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
    const minutes = Math.floor(diff % (1000 * 60 * 60) / (1000 * 60));
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformBot(bot, type) {
    const status = mapStatus(bot.status || 'STOPPED');
    const investedAmount = bot.totalInvestment || bot.baseAmount || bot.tradeAmount || 0;
    const realizedPnL = bot.realizedPnL || bot.totalProfit || 0;
    const roi = investedAmount > 0 ? realizedPnL / investedAmount * 100 : 0;
    const winTrades = bot.winTrades || 0;
    const lossTrades = bot.lossTrades || 0;
    const totalTrades = bot.totalTrades || winTrades + lossTrades;
    const winRate = totalTrades > 0 ? winTrades / totalTrades * 100 : 0;
    return {
        id: bot.id,
        type,
        name: bot.name || `${type} Bot`,
        description: bot.description || undefined,
        status,
        isActive: bot.isActive || status === 'RUNNING',
        symbol: bot.symbol || 'UNKNOWN',
        exchangeId: bot.exchangeId || 'binance',
        direction: bot.direction || 'LONG',
        accountId: bot.accountId || '',
        accountType: bot.account?.accountType || 'DEMO',
        metrics: {
            realizedPnL,
            unrealizedPnL: 0,
            totalProfit: bot.totalProfit || realizedPnL,
            roi,
            winRate,
            profitFactor: 0,
            totalTrades,
            winTrades,
            lossTrades,
            maxDrawdown: bot.drawdown || 0,
            currentDrawdown: 0,
            activePositions: 0,
            openOrders: 0,
            investedAmount
        },
        configSummary: {},
        createdAt: bot.createdAt,
        updatedAt: bot.updatedAt,
        startedAt: bot.startedAt || undefined,
        stoppedAt: bot.stoppedAt || undefined,
        uptime: status === 'RUNNING' ? calculateUptime(bot.startedAt) : undefined,
        lastActivity: bot.updatedAt
    };
}
async function GET(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerSession"])();
        // For demo/development, allow access without session
        // In production, uncomment the auth check:
        // if (!session?.user?.id) {
        //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        // }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userId = session?.user?.id || 'demo-user';
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const status = searchParams.get('status');
        const exchangeId = searchParams.get('exchangeId');
        const allBots = [];
        // Fetch Grid Bots
        if (!type || type === 'grid') {
            try {
                const gridBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].gridBot.findMany({
                    where: {
                        userId
                    },
                    include: {
                        account: {
                            select: {
                                accountType: true,
                                exchangeName: true
                            }
                        }
                    }
                });
                allBots.push(...gridBots.map((b)=>transformBot(b, 'grid')));
            } catch (e) {
                console.error('Error fetching grid bots:', e);
            }
        }
        // Fetch DCA Bots
        if (!type || type === 'dca') {
            try {
                const dcaBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].dcaBot.findMany({
                    where: {
                        userId
                    },
                    include: {
                        account: {
                            select: {
                                accountType: true,
                                exchangeName: true
                            }
                        }
                    }
                });
                allBots.push(...dcaBots.map((b)=>transformBot(b, 'dca')));
            } catch (e) {
                console.error('Error fetching dca bots:', e);
            }
        }
        // Fetch BB Bots
        if (!type || type === 'bb') {
            try {
                const bbBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].bBBot.findMany({
                    where: {
                        userId
                    },
                    include: {
                        account: {
                            select: {
                                accountType: true,
                                exchangeName: true
                            }
                        }
                    }
                });
                allBots.push(...bbBots.map((b)=>transformBot(b, 'bb')));
            } catch (e) {
                console.error('Error fetching bb bots:', e);
            }
        }
        // Fetch Vision Bots
        if (!type || type === 'vision') {
            try {
                // @ts-expect-error - VisionBot may have different schema
                const visionBots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].visionBot.findMany({
                    include: {
                        account: {
                            select: {
                                accountType: true,
                                exchangeName: true
                            }
                        }
                    }
                });
                allBots.push(...visionBots.map((b)=>transformBot(b, 'vision')));
            } catch (e) {
                console.error('Error fetching vision bots:', e);
            }
        }
        // Fetch Institutional Bots
        const institutionalTypes = [
            {
                type: 'spectrum',
                model: 'spectrumBot'
            },
            {
                type: 'reed',
                model: 'reedBot'
            },
            {
                type: 'architect',
                model: 'architectBot'
            },
            {
                type: 'equilibrist',
                model: 'equilibristBot'
            },
            {
                type: 'kron',
                model: 'kronBot'
            }
        ];
        for (const { type: botType, model } of institutionalTypes){
            if (!type || type === botType) {
                try {
                    const bots = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"][model]?.findMany({
                        include: {
                            account: {
                                select: {
                                    accountType: true,
                                    exchangeName: true
                                }
                            }
                        }
                    });
                    if (bots) {
                        allBots.push(...bots.map((b)=>transformBot(b, botType)));
                    }
                } catch (e) {
                    console.error(`Error fetching ${botType} bots:`, e);
                }
            }
        }
        // Filter by status if provided
        let filteredBots = allBots;
        if (status) {
            filteredBots = filteredBots.filter((bot)=>bot.status === status);
        }
        // Filter by exchange if provided
        if (exchangeId) {
            filteredBots = filteredBots.filter((bot)=>bot.exchangeId === exchangeId);
        }
        // Calculate statistics
        const stats = {
            totalBots: filteredBots.length,
            activeBots: filteredBots.filter((b)=>b.status === 'RUNNING').length,
            pausedBots: filteredBots.filter((b)=>b.status === 'PAUSED').length,
            stoppedBots: filteredBots.filter((b)=>b.status === 'STOPPED').length,
            totalInvested: filteredBots.reduce((sum, b)=>sum + (b.metrics?.investedAmount || 0), 0),
            totalPnL: filteredBots.reduce((sum, b)=>sum + (b.metrics?.realizedPnL || 0), 0)
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bots: filteredBots,
            stats
        });
    } catch (error) {
        console.error('Error fetching unified bots:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to fetch bots',
            bots: [],
            stats: null
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerSession"])();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userId = session?.user?.id || 'demo-user';
        const body = await request.json();
        const { botId, botType, action, options } = body;
        if (!botId || !botType || !action) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Missing required fields: botId, botType, action'
            }, {
                status: 400
            });
        }
        // Map bot type to model name
        const modelMap = {
            'grid': 'gridBot',
            'dca': 'dcaBot',
            'bb': 'bBBot',
            'vision': 'visionBot',
            'spectrum': 'spectrumBot',
            'reed': 'reedBot',
            'architect': 'architectBot',
            'equilibrist': 'equilibristBot',
            'kron': 'kronBot'
        };
        const modelName = modelMap[botType];
        if (!modelName) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: `Unknown bot type: ${botType}`
            }, {
                status: 400
            });
        }
        // Determine new status based on action
        const statusMap = {
            'start': 'RUNNING',
            'pause': 'PAUSED',
            'resume': 'RUNNING',
            'stop': 'STOPPED',
            'restart': 'RUNNING'
        };
        const newStatus = statusMap[action];
        if (!newStatus) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: `Unknown action: ${action}`
            }, {
                status: 400
            });
        }
        // Update bot status
        const updateData = {
            status: newStatus,
            isActive: newStatus === 'RUNNING',
            updatedAt: new Date()
        };
        if (action === 'start' || action === 'resume' || action === 'restart') {
            updateData.startedAt = new Date();
            updateData.stoppedAt = null;
        } else if (action === 'stop') {
            updateData.stoppedAt = new Date();
        }
        // Use dynamic model access
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const updatedBot = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"][modelName].update({
            where: {
                id: botId
            },
            data: updateData
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: `Bot ${action} successful`,
            bot: {
                id: updatedBot.id,
                status: newStatus,
                isActive: updateData.isActive
            }
        });
    } catch (error) {
        console.error('Error controlling bot:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to control bot'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__586f4efd._.js.map