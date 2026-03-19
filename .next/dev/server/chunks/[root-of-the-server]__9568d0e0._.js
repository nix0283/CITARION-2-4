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
"[project]/src/app/api/journal/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Trading Journal API - CRUD Operations
 * Professional journal for trade analysis and improvement
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
;
;
// ============================================
// Validation Schemas
// ============================================
const JournalEntrySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1).max(200),
    content: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().max(10000),
    tradeId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    symbol: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    direction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'LONG',
        'SHORT'
    ]).optional(),
    marketCondition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'trending',
        'ranging',
        'volatile',
        'choppy',
        'neutral'
    ]).default('neutral'),
    entryPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    exitPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    size: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    pnl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().default(0),
    pnlPercent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().default(0),
    entryQuality: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(1).default(0),
    exitQuality: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(1).default(0),
    riskManagement: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(1).default(0),
    lessons: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([]),
    mistakes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([]),
    improvements: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([]),
    emotion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'confident',
        'neutral',
        'fearful',
        'greedy',
        'anxious',
        'hopeful'
    ]).default('neutral'),
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).default([]),
    reviewStatus: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending',
        'reviewed',
        'archived'
    ]).default('pending'),
    confidence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(1).optional(),
    signalSource: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    timeInTrade: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    tradeDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const QuerySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().min(1).default(1),
    limit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().min(1).max(100).default(20),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending',
        'reviewed',
        'archived',
        'all'
    ]).optional(),
    symbol: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    emotion: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'confident',
        'neutral',
        'fearful',
        'greedy',
        'anxious',
        'hopeful'
    ]).optional(),
    marketCondition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'trending',
        'ranging',
        'volatile',
        'choppy',
        'neutral'
    ]).optional(),
    direction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'LONG',
        'SHORT'
    ]).optional(),
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    endDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    minPnl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().optional(),
    maxPnl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().optional(),
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    sortBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'tradeDate',
        'pnl',
        'entryQuality',
        'createdAt'
    ]).default('tradeDate'),
    sortOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'asc',
        'desc'
    ]).default('desc')
});
async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const params = Object.fromEntries(searchParams.entries());
        const query = QuerySchema.parse(params);
        // Build filter conditions
        const where = {};
        if (query.status && query.status !== 'all') {
            where.reviewStatus = query.status;
        }
        if (query.symbol) {
            where.symbol = query.symbol.toUpperCase();
        }
        if (query.emotion) {
            where.emotion = query.emotion;
        }
        if (query.marketCondition) {
            where.marketCondition = query.marketCondition;
        }
        if (query.direction) {
            where.direction = query.direction;
        }
        if (query.minPnl !== undefined || query.maxPnl !== undefined) {
            where.pnl = {};
            if (query.minPnl !== undefined) where.pnl.gte = query.minPnl;
            if (query.maxPnl !== undefined) where.pnl.lte = query.maxPnl;
        }
        if (query.startDate || query.endDate) {
            where.tradeDate = {};
            if (query.startDate) where.tradeDate.gte = new Date(query.startDate);
            if (query.endDate) where.tradeDate.lte = new Date(query.endDate);
        }
        if (query.search) {
            where.OR = [
                {
                    title: {
                        contains: query.search
                    }
                },
                {
                    content: {
                        contains: query.search
                    }
                },
                {
                    symbol: {
                        contains: query.search.toUpperCase()
                    }
                }
            ];
        }
        // Execute queries in parallel
        const [entries, total, stats] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalEntry.findMany({
                where,
                skip: (query.page - 1) * query.limit,
                take: query.limit,
                orderBy: {
                    [query.sortBy]: query.sortOrder
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalEntry.count({
                where
            }),
            getAggregatedStats(where)
        ]);
        // Calculate pagination metadata
        const totalPages = Math.ceil(total / query.limit);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: entries.map(parseEntry),
            meta: {
                total,
                page: query.page,
                limit: query.limit,
                totalPages,
                hasNextPage: query.page < totalPages,
                hasPrevPage: query.page > 1
            },
            stats
        });
    } catch (error) {
        console.error('[Journal API] GET error:', error);
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodError) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                errors: error.errors
            }, {
                status: 400
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
async function POST(req) {
    try {
        const body = await req.json();
        const data = JournalEntrySchema.parse(body);
        // TODO: Get userId from session when auth is implemented
        // For now, use a demo user ID
        const userId = 'demo-user';
        const entry = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalEntry.create({
            data: {
                userId,
                title: data.title,
                content: data.content,
                tradeId: data.tradeId,
                symbol: data.symbol?.toUpperCase(),
                direction: data.direction,
                marketCondition: data.marketCondition,
                entryPrice: data.entryPrice,
                exitPrice: data.exitPrice,
                size: data.size,
                pnl: data.pnl,
                pnlPercent: data.pnlPercent,
                entryQuality: data.entryQuality,
                exitQuality: data.exitQuality,
                riskManagement: data.riskManagement,
                lessons: JSON.stringify(data.lessons),
                mistakes: JSON.stringify(data.mistakes),
                improvements: JSON.stringify(data.improvements),
                emotion: data.emotion,
                tags: JSON.stringify(data.tags),
                reviewStatus: data.reviewStatus,
                confidence: data.confidence,
                signalSource: data.signalSource,
                timeInTrade: data.timeInTrade,
                tradeDate: data.tradeDate ? new Date(data.tradeDate) : new Date()
            }
        });
        // Update cached stats
        await updateJournalStats(userId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: parseEntry(entry)
        }, {
            status: 201
        });
    } catch (error) {
        console.error('[Journal API] POST error:', error);
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodError) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                errors: error.errors
            }, {
                status: 400
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
// ============================================
// Helper Functions
// ============================================
function parseEntry(entry) {
    return {
        ...entry,
        lessons: JSON.parse(entry.lessons || '[]'),
        mistakes: JSON.parse(entry.mistakes || '[]'),
        improvements: JSON.parse(entry.improvements || '[]'),
        tags: JSON.parse(entry.tags || '[]')
    };
}
async function getAggregatedStats(where) {
    const entries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalEntry.findMany({
        where
    });
    if (entries.length === 0) {
        return {
            totalTrades: 0,
            winningTrades: 0,
            losingTrades: 0,
            winRate: 0,
            totalPnL: 0,
            avgPnL: 0,
            avgEntryQuality: 0,
            avgExitQuality: 0,
            avgRiskMgmt: 0,
            byCondition: {},
            byEmotion: {}
        };
    }
    const winning = entries.filter((e)=>e.pnl > 0);
    const losing = entries.filter((e)=>e.pnl < 0);
    const byCondition = {};
    const byEmotion = {};
    for (const entry of entries){
        // By condition
        const cond = entry.marketCondition;
        if (!byCondition[cond]) byCondition[cond] = {
            count: 0,
            pnl: 0,
            winRate: 0
        };
        byCondition[cond].count++;
        byCondition[cond].pnl += entry.pnl;
        // By emotion
        const emo = entry.emotion;
        if (!byEmotion[emo]) byEmotion[emo] = {
            count: 0,
            pnl: 0,
            winRate: 0
        };
        byEmotion[emo].count++;
        byEmotion[emo].pnl += entry.pnl;
    }
    // Calculate win rates
    for (const cond of Object.keys(byCondition)){
        const condEntries = entries.filter((e)=>e.marketCondition === cond);
        byCondition[cond].winRate = condEntries.filter((e)=>e.pnl > 0).length / condEntries.length;
    }
    for (const emo of Object.keys(byEmotion)){
        const emoEntries = entries.filter((e)=>e.emotion === emo);
        byEmotion[emo].winRate = emoEntries.filter((e)=>e.pnl > 0).length / emoEntries.length;
    }
    return {
        totalTrades: entries.length,
        winningTrades: winning.length,
        losingTrades: losing.length,
        winRate: entries.length > 0 ? winning.length / entries.length : 0,
        totalPnL: entries.reduce((sum, e)=>sum + e.pnl, 0),
        avgPnL: entries.reduce((sum, e)=>sum + e.pnl, 0) / entries.length,
        avgEntryQuality: entries.reduce((sum, e)=>sum + e.entryQuality, 0) / entries.length,
        avgExitQuality: entries.reduce((sum, e)=>sum + e.exitQuality, 0) / entries.length,
        avgRiskMgmt: entries.reduce((sum, e)=>sum + e.riskManagement, 0) / entries.length,
        byCondition,
        byEmotion
    };
}
async function updateJournalStats(userId) {
    const entries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalEntry.findMany({
        where: {
            userId
        }
    });
    const winning = entries.filter((e)=>e.pnl > 0);
    const losing = entries.filter((e)=>e.pnl < 0);
    const totalPnL = entries.reduce((sum, e)=>sum + e.pnl, 0);
    const totalWins = winning.reduce((sum, e)=>sum + e.pnl, 0);
    const totalLosses = Math.abs(losing.reduce((sum, e)=>sum + e.pnl, 0));
    // Calculate time-based patterns
    const byHour = {};
    const byDayOfWeek = {};
    for (const entry of entries){
        const date = entry.tradeDate;
        const hour = date.getUTCHours();
        const day = date.getUTCDay();
        if (!byHour[hour]) byHour[hour] = {
            count: 0,
            pnl: 0
        };
        byHour[hour].count++;
        byHour[hour].pnl += entry.pnl;
        if (!byDayOfWeek[day]) byDayOfWeek[day] = {
            count: 0,
            pnl: 0
        };
        byDayOfWeek[day].count++;
        byDayOfWeek[day].pnl += entry.pnl;
    }
    // Detect patterns
    const patterns = [];
    const winRate = entries.length > 0 ? winning.length / entries.length : 0;
    if (winRate > 0.6) patterns.push('high_win_rate');
    if (winRate < 0.4) patterns.push('low_win_rate');
    if (totalPnL > 0) patterns.push('profitable');
    if (totalPnL < 0) patterns.push('unprofitable');
    // Best/worst hours
    const sortedHours = Object.entries(byHour).sort((a, b)=>b[1].pnl - a[1].pnl);
    if (sortedHours.length > 0 && sortedHours[0][1].count >= 3) {
        patterns.push(`best_hour_${sortedHours[0][0]}`);
    }
    // Upsert stats
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].journalStats.upsert({
        where: {
            userId
        },
        update: {
            totalEntries: entries.length,
            totalTrades: entries.length,
            winningTrades: winning.length,
            losingTrades: losing.length,
            winRate,
            totalPnL,
            avgPnL: entries.length > 0 ? totalPnL / entries.length : 0,
            avgWin: winning.length > 0 ? totalWins / winning.length : 0,
            avgLoss: losing.length > 0 ? totalLosses / losing.length : 0,
            profitFactor: totalLosses > 0 ? totalWins / totalLosses : totalWins > 0 ? Infinity : 0,
            avgEntryQuality: entries.reduce((sum, e)=>sum + e.entryQuality, 0) / (entries.length || 1),
            avgExitQuality: entries.reduce((sum, e)=>sum + e.exitQuality, 0) / (entries.length || 1),
            avgRiskMgmt: entries.reduce((sum, e)=>sum + e.riskManagement, 0) / (entries.length || 1),
            byCondition: JSON.stringify(await getConditionStats(entries)),
            byEmotion: JSON.stringify(await getEmotionStats(entries)),
            byHour: JSON.stringify(byHour),
            byDayOfWeek: JSON.stringify(byDayOfWeek),
            patterns: JSON.stringify(patterns),
            lastUpdated: new Date()
        },
        create: {
            userId,
            totalEntries: entries.length,
            totalTrades: entries.length,
            winningTrades: winning.length,
            losingTrades: losing.length,
            winRate,
            totalPnL,
            avgPnL: entries.length > 0 ? totalPnL / entries.length : 0,
            avgWin: winning.length > 0 ? totalWins / winning.length : 0,
            avgLoss: losing.length > 0 ? totalLosses / losing.length : 0,
            profitFactor: totalLosses > 0 ? totalWins / totalLosses : totalWins > 0 ? Infinity : 0,
            byCondition: JSON.stringify({}),
            byEmotion: JSON.stringify({}),
            byHour: JSON.stringify(byHour),
            byDayOfWeek: JSON.stringify(byDayOfWeek),
            patterns: JSON.stringify(patterns)
        }
    });
}
async function getConditionStats(entries) {
    const stats = {};
    for (const entry of entries){
        const cond = entry.marketCondition;
        if (!stats[cond]) stats[cond] = {
            count: 0,
            pnl: 0,
            winRate: 0
        };
        stats[cond].count++;
        stats[cond].pnl += entry.pnl;
    }
    for (const cond of Object.keys(stats)){
        const condEntries = entries.filter((e)=>e.marketCondition === cond);
        stats[cond].winRate = condEntries.filter((e)=>e.pnl > 0).length / (condEntries.length || 1);
    }
    return stats;
}
async function getEmotionStats(entries) {
    const stats = {};
    for (const entry of entries){
        const emo = entry.emotion;
        if (!stats[emo]) stats[emo] = {
            count: 0,
            pnl: 0,
            winRate: 0
        };
        stats[emo].count++;
        stats[emo].pnl += entry.pnl;
    }
    for (const emo of Object.keys(stats)){
        const emoEntries = entries.filter((e)=>e.emotion === emo);
        stats[emo].winRate = emoEntries.filter((e)=>e.pnl > 0).length / (emoEntries.length || 1);
    }
    return stats;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9568d0e0._.js.map