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
"[project]/src/lib/news-service/sentiment-analyzer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Sentiment Analyzer for Crypto News
 * Production-ready sentiment analysis using keyword matching and scoring
 */ __turbopack_context__.s([
    "analyzeSentiment",
    ()=>analyzeSentiment,
    "categorizeArticle",
    ()=>categorizeArticle,
    "determineImportance",
    ()=>determineImportance,
    "extractSymbols",
    ()=>extractSymbols
]);
// Bullish keywords with weights
const BULLISH_KEYWORDS = {
    // Strong bullish (0.8-1.0)
    'surge': 0.9,
    'soar': 0.9,
    'skyrocket': 0.95,
    'moon': 0.85,
    'breakout': 0.8,
    'rally': 0.85,
    'bull run': 0.9,
    'all-time high': 0.95,
    'ath': 0.9,
    'record high': 0.9,
    'breaks resistance': 0.8,
    'breaks out': 0.8,
    // Medium bullish (0.5-0.8)
    'gain': 0.6,
    'rise': 0.55,
    'climb': 0.55,
    'jump': 0.65,
    'pump': 0.7,
    'bullish': 0.75,
    'buy': 0.5,
    'accumulate': 0.6,
    'adoption': 0.65,
    'institutional': 0.6,
    'approval': 0.7,
    'launch': 0.55,
    'partnership': 0.55,
    'upgrade': 0.5,
    'support': 0.45,
    'holding': 0.4,
    'hodl': 0.5,
    'whale buying': 0.75,
    'accumulation': 0.6,
    // Mild bullish (0.3-0.5)
    'positive': 0.4,
    'optimistic': 0.45,
    'growth': 0.4,
    'potential': 0.35,
    'opportunity': 0.35,
    'undervalued': 0.45,
    'oversold': 0.5
};
// Bearish keywords with weights
const BEARISH_KEYWORDS = {
    // Strong bearish (0.8-1.0)
    'crash': 0.95,
    'collapse': 0.95,
    'plummet': 0.9,
    'tank': 0.85,
    'dump': 0.85,
    'sell-off': 0.85,
    'bloodbath': 0.95,
    'bear market': 0.9,
    'liquidation': 0.8,
    'bankruptcy': 0.95,
    'fraud': 0.9,
    'scam': 0.9,
    'hack': 0.85,
    'exploit': 0.85,
    // Medium bearish (0.5-0.8)
    'drop': 0.6,
    'fall': 0.55,
    'decline': 0.55,
    'lose': 0.5,
    'loss': 0.55,
    'bearish': 0.75,
    'sell': 0.5,
    'selling': 0.55,
    'dumping': 0.7,
    'rejection': 0.6,
    'ban': 0.7,
    'regulation': 0.5,
    'lawsuit': 0.65,
    'investigation': 0.6,
    'fine': 0.55,
    'penalty': 0.55,
    'breaks support': 0.7,
    'breakdown': 0.65,
    'whale selling': 0.7,
    'distribution': 0.55,
    // Mild bearish (0.3-0.5)
    'negative': 0.4,
    'pessimistic': 0.45,
    'concern': 0.35,
    'risk': 0.35,
    'warning': 0.4,
    'caution': 0.35,
    'overvalued': 0.45,
    'overbought': 0.45,
    'resistance': 0.3,
    'uncertainty': 0.35
};
// Neutral/filler words that reduce sentiment intensity
const NEUTRAL_WORDS = new Set([
    'may',
    'might',
    'could',
    'would',
    'should',
    'potentially',
    'possibly',
    'perhaps',
    'seems',
    'appears',
    'reported',
    'according',
    'suggested',
    'expected',
    'forecast',
    'prediction'
]);
// Crypto symbols for context
const CRYPTO_SYMBOLS = new Set([
    'btc',
    'bitcoin',
    'eth',
    'ethereum',
    'bnb',
    'binance',
    'sol',
    'solana',
    'xrp',
    'ripple',
    'ada',
    'cardano',
    'doge',
    'dogecoin',
    'dot',
    'polkadot',
    'matic',
    'polygon',
    'avax',
    'avalanche',
    'link',
    'chainlink',
    'uni',
    'uniswap',
    'atom',
    'cosmos',
    'ltc',
    'litecoin',
    'near',
    'ftm',
    'fantom',
    'arb',
    'arbitrum',
    'op',
    'optimism',
    'inj',
    'injective',
    'sui',
    'apt',
    'aptos',
    'sei'
]);
function analyzeSentiment(text) {
    if (!text || text.trim().length === 0) {
        return {
            sentiment: 'neutral',
            score: 0,
            confidence: 0.5
        };
    }
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    let bullishScore = 0;
    let bearishScore = 0;
    let bullishCount = 0;
    let bearishCount = 0;
    let neutralCount = 0;
    // Count word matches
    for (const word of words){
        // Check for multi-word phrases first
        let found = false;
        for (const [phrase, weight] of Object.entries(BULLISH_KEYWORDS)){
            if (phrase.includes(' ') && lowerText.includes(phrase)) {
                bullishScore += weight;
                bullishCount++;
                found = true;
                break;
            } else if (!phrase.includes(' ') && word === phrase) {
                bullishScore += weight;
                bullishCount++;
                found = true;
                break;
            }
        }
        if (!found) {
            for (const [phrase, weight] of Object.entries(BEARISH_KEYWORDS)){
                if (phrase.includes(' ') && lowerText.includes(phrase)) {
                    bearishScore += weight;
                    bearishCount++;
                    found = true;
                    break;
                } else if (!phrase.includes(' ') && word === phrase) {
                    bearishScore += weight;
                    bearishCount++;
                    found = true;
                    break;
                }
            }
        }
        // Count neutral words
        if (NEUTRAL_WORDS.has(word)) {
            neutralCount++;
        }
    }
    // Normalize scores
    const totalSignals = bullishCount + bearishCount;
    if (totalSignals === 0) {
        return {
            sentiment: 'neutral',
            score: 0,
            confidence: 0.6
        };
    }
    // Calculate net sentiment
    const avgBullishScore = bullishCount > 0 ? bullishScore / bullishCount : 0;
    const avgBearishScore = bearishCount > 0 ? bearishScore / bearishCount : 0;
    // Weight by count
    const bullishWeight = bullishCount / (totalSignals + neutralCount * 0.5);
    const bearishWeight = bearishCount / (totalSignals + neutralCount * 0.5);
    // Calculate final score (-1 to +1)
    const rawScore = avgBullishScore * bullishWeight - avgBearishScore * bearishWeight;
    const score = Math.max(-1, Math.min(1, rawScore));
    // Calculate confidence based on signal strength and quantity
    const confidence = Math.min(0.95, 0.5 + totalSignals * 0.05 + Math.abs(score) * 0.3);
    // Determine sentiment label
    let sentiment;
    if (score > 0.15) {
        sentiment = 'bullish';
    } else if (score < -0.15) {
        sentiment = 'bearish';
    } else {
        sentiment = 'neutral';
    }
    return {
        sentiment,
        score,
        confidence
    };
}
function extractSymbols(text) {
    const found = new Set();
    const lowerText = text.toLowerCase();
    const words = lowerText.split(/\s+/);
    for (const word of words){
        // Clean word of punctuation
        const cleanWord = word.replace(/[^a-z]/g, '');
        if (CRYPTO_SYMBOLS.has(cleanWord)) {
            // Map to standard symbol
            const symbol = mapToSymbol(cleanWord);
            if (symbol) found.add(symbol);
        }
    }
    // Also check for symbol patterns like BTCUSDT, ETHUSDT
    const symbolPattern = /\b([A-Z]{2,10})USDT?\b/g;
    let match;
    while((match = symbolPattern.exec(text)) !== null){
        found.add(match[1]);
    }
    return Array.from(found);
}
/**
 * Map common names to standard symbols
 */ function mapToSymbol(name) {
    const mapping = {
        'btc': 'BTC',
        'bitcoin': 'BTC',
        'eth': 'ETH',
        'ethereum': 'ETH',
        'bnb': 'BNB',
        'binance': 'BNB',
        'sol': 'SOL',
        'solana': 'SOL',
        'xrp': 'XRP',
        'ripple': 'XRP',
        'ada': 'ADA',
        'cardano': 'ADA',
        'doge': 'DOGE',
        'dogecoin': 'DOGE',
        'dot': 'DOT',
        'polkadot': 'DOT',
        'matic': 'MATIC',
        'polygon': 'MATIC',
        'avax': 'AVAX',
        'avalanche': 'AVAX',
        'link': 'LINK',
        'chainlink': 'LINK',
        'uni': 'UNI',
        'uniswap': 'UNI',
        'atom': 'ATOM',
        'cosmos': 'ATOM',
        'ltc': 'LTC',
        'litecoin': 'LTC',
        'near': 'NEAR',
        'ftm': 'FTM',
        'fantom': 'FTM',
        'arb': 'ARB',
        'arbitrum': 'ARB',
        'op': 'OP',
        'optimism': 'OP',
        'inj': 'INJ',
        'injective': 'INJ',
        'sui': 'SUI',
        'apt': 'APT',
        'aptos': 'APT',
        'sei': 'SEI'
    };
    return mapping[name] || null;
}
function determineImportance(title, summary) {
    const text = (title + ' ' + summary).toLowerCase();
    // Critical importance triggers
    const criticalPatterns = [
        /\b(sec|cftc|fed|treasury)\b.*\b(ban|lawsuit|settlement|fine|investigation)\b/,
        /\b(exchange|platform)\b.*\b(hack|exploit|collapse|bankruptcy)\b/,
        /\b(ethereum|bitcoin)\b.*\b(etf|spot etf)\b.*\b(approved|rejected)\b/,
        /\b(halving|upgrade|fork)\b.*\b(bitcoin|btc|ethereum|eth)\b/,
        /\b(all.time.high|ath|record.high)\b/,
        /\b(crash|collapse|bloodbath)\b/,
        /\b(legal.action|class.action|arrest)\b/
    ];
    // High importance triggers
    const highPatterns = [
        /\b(breakout|breaks? (resistance|support))\b/,
        /\b(partnership|acquisition|merger)\b/,
        /\b(listing|delisting)\b/,
        /\b(upgrade|fork|airdrop)\b/,
        /\b(whale|institutional)\b/,
        /\b(regulation|legislation)\b/,
        /\b(bull.run|bear.market)\b/
    ];
    // Medium importance triggers
    const mediumPatterns = [
        /\b(analysis|prediction|forecast)\b/,
        /\b(market|price|volume)\b/,
        /\b(adoption|integration)\b/,
        /\b(launch|release|update)\b/
    ];
    for (const pattern of criticalPatterns){
        if (pattern.test(text)) return 'critical';
    }
    for (const pattern of highPatterns){
        if (pattern.test(text)) return 'high';
    }
    for (const pattern of mediumPatterns){
        if (pattern.test(text)) return 'medium';
    }
    return 'low';
}
function categorizeArticle(title, summary) {
    const text = (title + ' ' + summary).toLowerCase();
    // Category patterns with priority
    const categories = [
        {
            pattern: /\b(sec|cftc|regulation|legislation|law|court|lawsuit)\b/,
            category: 'regulation'
        },
        {
            pattern: /\b(defi|dex|yield|liquidity|staking|lending)\b/,
            category: 'defi'
        },
        {
            pattern: /\b(nft|collectible|opensea|blur)\b/,
            category: 'nft'
        },
        {
            pattern: /\b(trading|strategy|indicator|analysis)\b/,
            category: 'trading'
        },
        {
            pattern: /\b(bitcoin|btc)\b/,
            category: 'bitcoin'
        },
        {
            pattern: /\b(ethereum|eth)\b/,
            category: 'ethereum'
        },
        {
            pattern: /\b(exchange|binance|coinbase|kraken|bybit|okx)\b/,
            category: 'exchange'
        },
        {
            pattern: /\b(technology|blockchain|protocol|upgrade|fork)\b/,
            category: 'technology'
        },
        {
            pattern: /\b(market|price|rally|crash|surge|drop)\b/,
            category: 'market'
        },
        {
            pattern: /\b(altcoin|altcoins|solana|cardano|xrp|dogecoin)\b/,
            category: 'altcoins'
        }
    ];
    for (const { pattern, category } of categories){
        if (pattern.test(text)) return category;
    }
    return 'general';
}
}),
"[project]/src/lib/news-service/fetchers/rss-fetcher.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * RSS News Fetcher
 * Production-ready RSS feed fetching and parsing
 */ __turbopack_context__.s([
    "NEWS_FETCHERS",
    ()=>NEWS_FETCHERS,
    "RSSFetcher",
    ()=>RSSFetcher,
    "fetchAllSources",
    ()=>fetchAllSources
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$sentiment$2d$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/news-service/sentiment-analyzer.ts [app-route] (ecmascript)");
;
class RSSFetcher {
    config;
    constructor(config){
        this.config = config;
    }
    getName() {
        return this.config.name;
    }
    async fetchArticles(limit = 20) {
        const articles = [];
        const errors = [];
        try {
            const response = await fetch(this.config.rssUrl, {
                headers: {
                    'Accept': 'application/rss+xml, application/xml, text/xml',
                    'User-Agent': 'CITARION-News-Bot/1.0'
                },
                next: {
                    revalidate: 300
                }
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const xmlText = await response.text();
            const items = this.parseRSS(xmlText);
            // Process items up to limit
            const limitedItems = items.slice(0, limit);
            for (const item of limitedItems){
                try {
                    const article = await this.parseItem(item);
                    if (article) {
                        articles.push(article);
                    }
                } catch (err) {
                    const errorMsg = err instanceof Error ? err.message : 'Unknown error parsing item';
                    errors.push(`Item parse error: ${errorMsg}`);
                }
            }
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : 'Unknown error';
            errors.push(`${this.config.name} fetch error: ${errorMsg}`);
        }
        return {
            success: articles.length > 0,
            articles,
            errors,
            source: this.config.name,
            fetchedAt: new Date()
        };
    }
    /**
   * Parse RSS XML into items
   */ parseRSS(xml) {
        const items = [];
        // Simple regex-based parsing (works for most RSS feeds)
        // For production, consider using a proper XML parser
        const itemMatches = xml.match(/<item[^>]*>([\s\S]*?)<\/item>/gi) || [];
        for (const itemXml of itemMatches){
            const item = {
                title: this.extractTag(itemXml, 'title') || '',
                link: this.extractTag(itemXml, 'link') || '',
                description: this.cleanHtml(this.extractTag(itemXml, 'description') || ''),
                pubDate: this.extractTag(itemXml, 'pubDate') || '',
                author: this.extractTag(itemXml, 'dc:creator') || this.extractTag(itemXml, 'author'),
                content: this.cleanHtml(this.extractTag(itemXml, 'content:encoded') || this.extractTag(itemXml, 'content') || '')
            };
            // Extract enclosure image
            const enclosureMatch = itemXml.match(/<enclosure[^>]*url="([^"]+)"[^>]*type="image[^"]*"[^>]*>/i);
            if (enclosureMatch) {
                item.enclosure = {
                    url: enclosureMatch[1],
                    type: 'image'
                };
            }
            if (item.title && item.link) {
                items.push(item);
            }
        }
        return items;
    }
    /**
   * Extract content from XML tag
   */ extractTag(xml, tag) {
        // Handle CDATA
        const cdataPattern = new RegExp(`<${tag}[^>]*><\\!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`, 'i');
        const cdataMatch = xml.match(cdataPattern);
        if (cdataMatch) return cdataMatch[1].trim();
        // Normal tag
        const pattern = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i');
        const match = xml.match(pattern);
        return match ? match[1].trim() : null;
    }
    /**
   * Clean HTML from text
   */ cleanHtml(html) {
        return html.replace(/<[^>]*>/g, '') // Remove HTML tags
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
    }
    /**
   * Parse RSS item into NewsArticle
   */ async parseItem(item) {
        if (!item.title || !item.link) {
            return null;
        }
        const fullText = `${item.title} ${item.description} ${item.content || ''}`;
        // Analyze sentiment
        const sentimentResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$sentiment$2d$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzeSentiment"])(fullText);
        // Extract mentioned symbols
        const symbols = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$sentiment$2d$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractSymbols"])(fullText);
        // Determine importance
        const importance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$sentiment$2d$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["determineImportance"])(item.title, item.description);
        // Categorize
        const category = this.config.category || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$sentiment$2d$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["categorizeArticle"])(item.title, item.description);
        // Generate unique ID
        const id = this.generateId(item.link);
        return {
            id,
            title: item.title,
            summary: item.description.substring(0, 500),
            content: item.content || item.description,
            url: item.link,
            imageUrl: item.enclosure?.url,
            source: this.config.displayName,
            author: item.author,
            category: category,
            tags: [],
            sentiment: sentimentResult.sentiment,
            sentimentScore: sentimentResult.score,
            confidence: sentimentResult.confidence,
            relatedSymbols: symbols,
            importance,
            publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
            fetchedAt: new Date()
        };
    }
    /**
   * Generate unique ID from URL
   */ generateId(url) {
        // Create a simple hash from URL
        let hash = 0;
        for(let i = 0; i < url.length; i++){
            const char = url.charCodeAt(i);
            hash = (hash << 5) - hash + char;
            hash = hash & hash;
        }
        return `${this.config.name}-${Math.abs(hash).toString(36)}`;
    }
}
const NEWS_FETCHERS = [
    new RSSFetcher({
        name: 'coindesk',
        displayName: 'CoinDesk',
        rssUrl: 'https://www.coindesk.com/arc/outboundfeeds/rss/',
        baseUrl: 'https://www.coindesk.com'
    }),
    new RSSFetcher({
        name: 'cointelegraph',
        displayName: 'CoinTelegraph',
        rssUrl: 'https://cointelegraph.com/rss',
        baseUrl: 'https://cointelegraph.com'
    }),
    new RSSFetcher({
        name: 'decrypt',
        displayName: 'Decrypt',
        rssUrl: 'https://decrypt.co/feed',
        baseUrl: 'https://decrypt.co'
    }),
    new RSSFetcher({
        name: 'bitcoinmagazine',
        displayName: 'Bitcoin Magazine',
        rssUrl: 'https://bitcoinmagazine.com/.rss/full/',
        baseUrl: 'https://bitcoinmagazine.com',
        category: 'bitcoin'
    }),
    new RSSFetcher({
        name: 'cryptonews',
        displayName: 'CryptoNews',
        rssUrl: 'https://cryptonews.com/news/feed/',
        baseUrl: 'https://cryptonews.com'
    })
];
async function fetchAllSources(limitPerSource = 10) {
    const allArticles = [];
    const allErrors = [];
    const sourceStats = {};
    // Fetch from all sources in parallel
    const results = await Promise.allSettled(NEWS_FETCHERS.map((fetcher)=>fetcher.fetchArticles(limitPerSource)));
    for(let i = 0; i < results.length; i++){
        const result = results[i];
        const fetcher = NEWS_FETCHERS[i];
        const sourceName = fetcher.getName();
        sourceStats[sourceName] = {
            fetched: 0,
            errors: 0
        };
        if (result.status === 'fulfilled') {
            const { articles, errors } = result.value;
            allArticles.push(...articles);
            allErrors.push(...errors);
            sourceStats[sourceName].fetched = articles.length;
            sourceStats[sourceName].errors = errors.length;
        } else {
            const errorMsg = result.reason?.message || 'Unknown error';
            allErrors.push(`${sourceName}: ${errorMsg}`);
            sourceStats[sourceName].errors = 1;
        }
    }
    // Sort by published date (newest first)
    allArticles.sort((a, b)=>b.publishedAt.getTime() - a.publishedAt.getTime());
    return {
        articles: allArticles,
        errors: allErrors,
        sourceStats
    };
}
}),
"[project]/src/app/api/news/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * News API Route - CRUD Operations
 * Production-ready news management with filtering and aggregation
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$fetchers$2f$rss$2d$fetcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/news-service/fetchers/rss-fetcher.ts [app-route] (ecmascript)");
;
;
;
;
// ============================================
// Validation Schemas
// ============================================
const QuerySchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().min(1).default(1),
    limit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().min(1).max(100).default(20),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    sentiment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'bullish',
        'bearish',
        'neutral'
    ]).optional(),
    importance: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'low',
        'medium',
        'high',
        'critical'
    ]).optional(),
    source: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    symbol: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    startDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    endDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    sortBy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'publishedAt',
        'sentimentScore',
        'importance',
        'source'
    ]).default('publishedAt'),
    sortOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'asc',
        'desc'
    ]).default('desc'),
    refresh: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.boolean().default(false)
});
async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const query = QuerySchema.parse(Object.fromEntries(searchParams.entries()));
        // If refresh is requested, fetch new articles first
        if (query.refresh) {
            const { articles, errors } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$fetchers$2f$rss$2d$fetcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchAllSources"])(10);
            // Store new articles in database
            for (const article of articles){
                await storeArticle(article);
            }
            if (errors.length > 0) {
                console.warn('[News API] Refresh errors:', errors);
            }
        }
        // Build filter conditions
        const where = {
            isActive: true
        };
        if (query.category) {
            where.category = query.category;
        }
        if (query.sentiment) {
            where.sentiment = query.sentiment;
        }
        if (query.importance) {
            where.importance = query.importance;
        }
        if (query.source) {
            where.source = query.source;
        }
        if (query.symbol) {
            // SQLite JSON search workaround
            where.relatedSymbols = {
                contains: query.symbol.toUpperCase()
            };
        }
        if (query.search) {
            where.OR = [
                {
                    title: {
                        contains: query.search
                    }
                },
                {
                    summary: {
                        contains: query.search
                    }
                }
            ];
        }
        if (query.startDate || query.endDate) {
            where.publishedAt = {};
            if (query.startDate) where.publishedAt.gte = new Date(query.startDate);
            if (query.endDate) where.publishedAt.lte = new Date(query.endDate);
        }
        // Build sort mapping
        const sortMapping = {
            publishedAt: 'publishedAt',
            sentimentScore: 'sentimentScore',
            importance: 'publishedAt',
            source: 'source'
        };
        // Execute queries in parallel
        const [articles, total, stats] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.findMany({
                where,
                skip: (query.page - 1) * query.limit,
                take: query.limit,
                orderBy: {
                    [sortMapping[query.sortBy]]: query.sortOrder
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.count({
                where
            }),
            getNewsStats()
        ]);
        // Parse JSON fields
        const parsedArticles = articles.map((article)=>({
                ...article,
                tags: JSON.parse(article.tags || '[]'),
                relatedSymbols: JSON.parse(article.relatedSymbols || '[]')
            }));
        // Sort by importance if requested
        if (query.sortBy === 'importance') {
            const importanceOrder = {
                critical: 0,
                high: 1,
                medium: 2,
                low: 3
            };
            parsedArticles.sort((a, b)=>{
                const diff = importanceOrder[a.importance] - importanceOrder[b.importance];
                return query.sortOrder === 'asc' ? diff : -diff;
            });
        }
        const totalPages = Math.ceil(total / query.limit);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: parsedArticles,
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
        console.error('[News API] GET error:', error);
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
        const body = await req.json().catch(()=>({}));
        const { sources, limitPerSource = 10 } = body;
        // Fetch articles from sources
        const { articles, errors, sourceStats } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$news$2d$service$2f$fetchers$2f$rss$2d$fetcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchAllSources"])(limitPerSource);
        // Store articles in database
        let stored = 0;
        let duplicates = 0;
        for (const article of articles){
            try {
                // Check if article already exists
                const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.findFirst({
                    where: {
                        OR: [
                            {
                                externalId: article.id
                            },
                            {
                                url: article.url
                            }
                        ]
                    }
                });
                if (existing) {
                    duplicates++;
                    continue;
                }
                await storeArticle(article);
                stored++;
            } catch (err) {
                console.error('[News API] Store error:', err);
            }
        }
        // Update source stats
        for (const [sourceName, stats] of Object.entries(sourceStats)){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsSource.upsert({
                where: {
                    name: sourceName
                },
                create: {
                    name: sourceName,
                    displayName: sourceName,
                    url: '',
                    lastFetchedAt: new Date(),
                    totalFetched: stats.fetched,
                    status: stats.errors > 0 ? 'error' : 'active'
                },
                update: {
                    lastFetchedAt: new Date(),
                    totalFetched: {
                        increment: stats.fetched
                    },
                    status: stats.errors > 0 ? 'error' : 'active'
                }
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            fetched: articles.length,
            stored,
            duplicates,
            errors,
            sourceStats
        });
    } catch (error) {
        console.error('[News API] POST error:', error);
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
async function storeArticle(article) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.create({
        data: {
            externalId: article.id,
            title: article.title,
            summary: article.summary || '',
            content: article.content,
            url: article.url,
            imageUrl: article.imageUrl,
            source: article.source,
            author: article.author,
            category: article.category,
            tags: JSON.stringify(article.tags || []),
            sentiment: article.sentiment,
            sentimentScore: article.sentimentScore,
            confidence: article.confidence,
            relatedSymbols: JSON.stringify(article.relatedSymbols || []),
            importance: article.importance,
            publishedAt: article.publishedAt
        }
    });
}
async function getNewsStats() {
    const [total, recentCount, bySentiment, byCategory, bySource] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.count({
            where: {
                isActive: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.count({
            where: {
                isActive: true,
                publishedAt: {
                    gte: new Date(Date.now() - 24 * 60 * 60 * 1000)
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.groupBy({
            by: [
                'sentiment'
            ],
            where: {
                isActive: true
            },
            _count: true
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.groupBy({
            by: [
                'category'
            ],
            where: {
                isActive: true
            },
            _count: true
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].newsArticle.groupBy({
            by: [
                'source'
            ],
            where: {
                isActive: true
            },
            _count: true
        })
    ]);
    const sentimentMap = bySentiment.reduce((acc, s)=>{
        acc[s.sentiment] = s._count;
        return acc;
    }, {});
    const categoryMap = byCategory.reduce((acc, c)=>{
        acc[c.category] = c._count;
        return acc;
    }, {});
    const sourceMap = bySource.reduce((acc, s)=>{
        acc[s.source] = s._count;
        return acc;
    }, {});
    return {
        totalArticles: total,
        recentArticles: recentCount,
        articlesBySentiment: sentimentMap,
        articlesByCategory: categoryMap,
        articlesBySource: sourceMap
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__94663094._.js.map