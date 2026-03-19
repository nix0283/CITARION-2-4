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
"[project]/src/lib/trading/trading-notifications.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Cornix-style Trading Notifications System
 * 
 * Implements notification templates and formatting similar to Cornix:
 * - Trade opened/closed notifications
 * - Order filled/status notifications
 * - Take-profit and stop-loss hit notifications
 * - Trailing stop activation and updates
 * - Signal parsing errors
 * - Position status updates
 */ // ==================== TYPES ====================
__turbopack_context__.s([
    "TradingNotificationBuilder",
    ()=>TradingNotificationBuilder,
    "default",
    ()=>__TURBOPACK__default__export__,
    "formatNotification",
    ()=>formatNotification,
    "formatPeriod",
    ()=>formatPeriod,
    "generateNotificationId",
    ()=>generateNotificationId,
    "getNotificationEmoji",
    ()=>getNotificationEmoji,
    "getNotificationPriority",
    ()=>getNotificationPriority
]);
function formatNotification(n) {
    const parts = [];
    // Demo prefix
    if (n.isDemo) {
        parts.push('**[Demo Trading]**');
    }
    // Main content based on type
    switch(n.type){
        case 'TRADE_OPENED':
            parts.push(formatTradeOpened(n));
            break;
        case 'TRADE_CLOSED':
            parts.push(formatTradeClosed(n));
            break;
        case 'ORDER_FILLED':
            parts.push(formatOrderFilled(n));
            break;
        case 'ORDER_UPDATED':
            parts.push(formatOrderUpdated(n));
            break;
        case 'TP_HIT':
        case 'TP_TARGET_HIT':
            parts.push(formatTPHit(n));
            break;
        case 'ALL_TP_HIT':
            parts.push(formatAllTPHit(n));
            break;
        case 'SL_HIT':
            parts.push(formatSLHit(n));
            break;
        case 'TRAILING_STOP_HIT':
            parts.push(formatTrailingStopHit(n));
            break;
        case 'TRAILING_ACTIVATED':
            parts.push(formatTrailingActivated(n));
            break;
        case 'TRAILING_TP_UPDATED':
        case 'TRAILING_SL_UPDATED':
            parts.push(formatTrailingUpdate(n));
            break;
        case 'BREAKEVEN_ACTIVATED':
            parts.push(formatBreakevenActivated(n));
            break;
        case 'ENTRY_FILLED':
            parts.push(formatEntryFilled(n));
            break;
        case 'ALL_ENTRIES_FILLED':
            parts.push(formatAllEntriesFilled(n));
            break;
        case 'SIGNAL_PARSE_ERROR':
            parts.push(formatSignalParseError(n));
            break;
        case 'SIGNAL_PUBLISHED':
            parts.push(formatSignalPublished(n));
            break;
        case 'TRADE_EDITED':
            parts.push(formatTradeEdited(n));
            break;
        case 'ORDER_REJECTED':
            parts.push(formatOrderRejected(n));
            break;
        case 'RISK_ALERT':
            parts.push(formatRiskAlert(n));
            break;
        // Cornix-style exit reasons
        case 'CANCELLED_TARGET_ACHIEVED':
            parts.push(formatCancelledTargetAchieved(n));
            break;
        case 'CLOSED_OPPOSITE_SIGNAL':
            parts.push(formatClosedOppositeSignal(n));
            break;
        case 'CLOSED_TRAILING_AFTER_TP':
            parts.push(formatClosedTrailingAfterTP(n));
            break;
        case 'CLOSED_STOP_AFTER_TP':
            parts.push(formatClosedStopAfterTP(n));
            break;
        case 'MANUALLY_CANCELLED':
            parts.push(formatManuallyCancelled(n));
            break;
        case 'PLAN_LIMIT_REACHED':
            parts.push(formatPlanLimitReached(n));
            break;
        case 'TRADE_STATUS_UPDATE':
            parts.push(formatTradeStatusUpdate(n));
            break;
        default:
            parts.push(formatDefault(n));
    }
    return parts.join(' ');
}
// ==================== SPECIFIC FORMATTERS ====================
function formatTradeOpened(n) {
    const dir = n.direction === 'LONG' ? '🟢' : '🔴';
    const lines = [];
    // Header with client/bot info
    if (n.channelName || n.signalBotName) {
        lines.push(`**Client: ${n.exchange}**`);
        if (n.signalBotName) lines.push(`**Signal Bot: ${n.signalBotName}**`);
        if (n.channelName) lines.push(`**Channel: ${n.channelName}**`);
    }
    lines.push(`**Symbol: ${n.symbol}**`);
    lines.push('The following trade was opened successfully:');
    // Trade details
    lines.push(`⚡⚡ ${n.symbol} ⚡⚡`);
    lines.push(`Exchange: ${n.exchange}`);
    lines.push(`Trade Type: Regular (${n.direction?.toLowerCase()})`);
    // Leverage
    if (n.leverage) {
        lines.push(`Leverage: Cross (${n.leverage}.0X)`);
    }
    // Entry targets
    if (n.entryTargets && n.entryTargets.length > 0) {
        lines.push('Entry Orders:');
        n.entryTargets.forEach((t, i)=>{
            const check = t.filled ? '✅' : '';
            lines.push(`  ${i + 1}) ${t.price} - ${t.percentage}%${check} (${t.amount?.toFixed(2) || 'N/A'} USDT)`);
        });
    } else if (n.entryPrice) {
        lines.push(`Entry Orders: 1) ${n.entryPrice} - 100.0% (${n.amountUsd?.toFixed(2) || 'N/A'} USDT)`);
    }
    // Take-profit targets
    if (n.tpTargets && n.tpTargets.length > 0) {
        lines.push('Take-Profit Orders:');
        n.tpTargets.forEach((t, i)=>{
            lines.push(`  ${i + 1}) ${t.price} - ${t.percentage}%`);
        });
    }
    // Stop-loss
    if (n.stopLoss) {
        lines.push('Stop-loss Orders:');
        lines.push(`  1) ${n.stopLoss} - 100.0%`);
    }
    // Trailing config
    if (n.trailingType) {
        lines.push(`Trailing Configuration: ${n.trailingType}`);
    }
    return lines.join('\n');
}
function formatTradeClosed(n) {
    const lines = [];
    // Header
    lines.push(`${n.exchange} #${n.symbol}`);
    // Close reason and PnL
    if (n.pnl !== undefined && n.pnlPercent !== undefined) {
        if (n.pnl >= 0) {
            lines.push(`All take-profit targets achieved 😎 Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
        } else {
            lines.push(`Stop Target Hit ⛔ Loss: ${Math.abs(n.pnlPercent).toFixed(4)}% 📉`);
        }
    }
    // Period
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatOrderFilled(n) {
    const lines = [];
    lines.push(`Entity: Order`);
    lines.push(`Exchange: ${n.exchange}`);
    lines.push(`Client: ${n.channelName || 'N/A'}`);
    if (n.signalBotName) lines.push(`Signal Bot: ${n.signalBotName}`);
    lines.push(`Symbol: **${n.symbol}**`);
    lines.push(`Status: **Fulfilled**`);
    lines.push(`Reason:`);
    lines.push(`Type: ${n.orderType === 'MARKET' ? 'Take-Profit Market' : n.orderType}`);
    if (n.orderTarget) lines.push(`Target: ${n.orderTarget}`);
    lines.push(`Amount: ${n.amountUsd?.toFixed(4) || 'N/A'} USDT`);
    lines.push(`Price: ${n.currentPrice || n.exitPrice}`);
    return lines.join('\n');
}
function formatOrderUpdated(n) {
    const lines = [];
    lines.push(`Entity: Order`);
    lines.push(`Exchange: ${n.exchange}`);
    lines.push(`Client: ${n.channelName || 'N/A'}`);
    if (n.signalBotName) lines.push(`Signal Bot: ${n.signalBotName}`);
    lines.push(`Symbol: **${n.symbol}**`);
    lines.push(`Status: **Updated**`);
    lines.push(`Reason:`);
    lines.push(`Type: ${n.orderType || 'Stop'}`);
    if (n.orderTarget) lines.push(`Target: ${n.orderTarget}`);
    lines.push(`Amount: ${n.amountUsd?.toFixed(4) || 'N/A'} USDT`);
    lines.push(`Price: ${n.trailingPrice || n.stopLoss}`);
    return lines.join('\n');
}
function formatTPHit(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    if (n.orderTarget) {
        lines.push(`Take-Profit target ${n.orderTarget.split('/')[0]} ✅`);
    } else {
        lines.push('Take-Profit hit ✅');
    }
    if (n.pnlPercent !== undefined) {
        lines.push(`Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
    }
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatAllTPHit(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('All take-profit targets achieved 😎');
    if (n.pnlPercent !== undefined) {
        lines.push(`Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
    }
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatSLHit(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Stop Target Hit ⛔');
    if (n.pnlPercent !== undefined) {
        lines.push(`Loss: ${Math.abs(n.pnlPercent).toFixed(4)}% 📉`);
    }
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatTrailingStopHit(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Closed at trailing stoploss after reaching take profit ⚠');
    if (n.pnlPercent !== undefined) {
        lines.push(`Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
    }
    return lines.join('\n');
}
function formatTrailingActivated(n) {
    const lines = [];
    lines.push(`**Client: ${n.channelName || 'N/A'}**`);
    lines.push(`**Signal Bot: ${n.signalBotName || 'N/A'}**`);
    lines.push(`**Symbol: ${n.symbol}**`);
    lines.push('');
    lines.push(`Trailing stop activated`);
    if (n.trailingType) {
        lines.push(`Type: ${n.trailingType}`);
    }
    return lines.join('\n');
}
function formatTrailingUpdate(n) {
    const lines = [];
    lines.push(`Entity: Order`);
    lines.push(`Exchange: ${n.exchange}`);
    lines.push(`Client: ${n.channelName || 'N/A'}`);
    if (n.signalBotName) lines.push(`Signal Bot: ${n.signalBotName}`);
    lines.push(`Symbol: **${n.symbol}**`);
    lines.push(`Status: **Updated**`);
    lines.push(`Reason:`);
    if (n.type === 'TRAILING_TP_UPDATED') {
        lines.push(`Type: Trailing Take-Profit`);
        if (n.orderTarget) lines.push(`Target: ${n.orderTarget}`);
        lines.push(`Price: ${n.trailingPrice}`);
    } else {
        lines.push(`Type: Stop`);
        if (n.orderTarget) lines.push(`Target: ${n.orderTarget}`);
        lines.push(`Amount: ${n.amountUsd?.toFixed(4) || 'N/A'} USDT`);
        lines.push(`Price: ${n.stopLoss}`);
    }
    return lines.join('\n');
}
function formatBreakevenActivated(n) {
    const lines = [];
    lines.push(`**Symbol: ${n.symbol}**`);
    lines.push('');
    lines.push(`Breakeven stop activated after TP${n.triggerTarget || 1}`);
    return lines.join('\n');
}
function formatEntryFilled(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push(`Entry target ${n.orderTarget?.split('/')[0] || '1'} achieved`);
    lines.push(`Entry Price: ${n.entryPrice} 💵`);
    return lines.join('\n');
}
function formatAllEntriesFilled(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('All entry targets achieved');
    lines.push(`Average Entry Price: ${n.entryPrice} 💵`);
    return lines.join('\n');
}
function formatSignalParseError(n) {
    const lines = [];
    if (n.channelName) lines.push(`**Channel: ${n.channelName}**`);
    lines.push(`**Symbol: ${n.symbol}**`);
    lines.push(`**Exchanges: ${n.exchange}**`);
    lines.push(`The signal you've just posted was not parsed properly:`);
    lines.push(`**${n.errorMessage}**`);
    return lines.join('\n');
}
function formatTradeEdited(n) {
    const lines = [];
    lines.push('The trade was edited successfully:');
    lines.push(`**Client:** ${n.channelName || 'N/A'}`);
    lines.push(`⚡⚡ ${n.symbol} ⚡⚡`);
    lines.push(`Exchange: ${n.exchange}`);
    lines.push(`Trade Type: Regular (${n.direction?.toLowerCase()})`);
    if (n.leverage) {
        lines.push(`Leverage: Cross (${n.leverage}.0X)`);
    }
    // Entry targets with checkmarks
    if (n.entryTargets && n.entryTargets.length > 0) {
        lines.push('Entry Orders:');
        n.entryTargets.forEach((t, i)=>{
            const check = t.filled ? '✅' : '';
            lines.push(`  ${i + 1}) ${t.price} - ${t.percentage}%${check}`);
        });
    }
    // Take-profit targets with checkmarks
    if (n.tpTargets && n.tpTargets.length > 0) {
        lines.push('Take-Profit Orders:');
        n.tpTargets.forEach((t, i)=>{
            const check = t.hit ? '✅' : '';
            lines.push(`  ${i + 1}) ${t.price} - ${t.percentage}%${check}`);
        });
    }
    // Stop-loss
    if (n.stopLoss) {
        lines.push('Stop-loss Orders:');
        lines.push(`  1) ${n.stopLoss} - 100.0%`);
    }
    return lines.join('\n');
}
function formatOrderRejected(n) {
    const lines = [];
    lines.push(`**Client: ${n.exchange}**`);
    if (n.signalBotName) lines.push(`**Signal Bot: ${n.signalBotName}**`);
    if (n.channelName) lines.push(`**Channel: ${n.channelName}**`);
    lines.push(`**Symbol: ${n.symbol}**`);
    lines.push(`**The trade could not be opened** - ${n.errorMessage}`);
    return lines.join('\n');
}
function formatRiskAlert(n) {
    const lines = [];
    lines.push('⚠️ **Risk Alert**');
    lines.push('');
    lines.push(`Symbol: ${n.symbol}`);
    lines.push(`Alert: ${n.errorMessage}`);
    return lines.join('\n');
}
// ==================== CORNIX-STYLE NEW FORMATTERS ====================
function formatSignalPublished(n) {
    const lines = [];
    lines.push(`⚡⚡ #${n.symbol} ⚡⚡`);
    lines.push(`Exchanges: ${n.exchange}`);
    lines.push(`Signal Type: Regular (${n.direction?.toLowerCase()})`);
    if (n.leverage) {
        lines.push(`Leverage: ${n.leverage}X`);
    }
    // Entry targets
    if (n.entryTargets && n.entryTargets.length > 0) {
        lines.push('Entry Targets:');
        n.entryTargets.forEach((t, i)=>{
            const check = t.filled ? ' ✅' : '';
            lines.push(`  ${i + 1}) ${t.price}${check}`);
        });
    }
    // Take-profit targets
    if (n.tpTargets && n.tpTargets.length > 0) {
        lines.push('Take-Profit Targets:');
        n.tpTargets.forEach((t, i)=>{
            lines.push(`  ${i + 1}) ${t.price}`);
        });
    }
    // Stop-loss
    if (n.stopLoss) {
        lines.push('Stop Targets:');
        lines.push(`  1) ${n.stopLoss}`);
    }
    // Trailing config
    if (n.trailingType) {
        lines.push(`Trailing Configuration: ${n.trailingType}`);
    }
    if (n.signalBotName) {
        lines.push(`Published By: ${n.signalBotName}`);
    }
    return lines.join('\n');
}
function formatCancelledTargetAchieved(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Cancelled ❌ Target achieved before entering the entry zone');
    return lines.join('\n');
}
function formatClosedOppositeSignal(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Closed due to opposite direction signal ⚠');
    if (n.pnlPercent !== undefined) {
        const sign = n.pnlPercent >= 0 ? '' : '';
        const emoji = n.pnlPercent >= 0 ? '📈' : '📉';
        lines.push(`${n.pnlPercent >= 0 ? 'Profit' : 'Loss'}: ${Math.abs(n.pnlPercent).toFixed(4)}% ${emoji}`);
    }
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatClosedTrailingAfterTP(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Closed at trailing stoploss after reaching take profit ⚠');
    if (n.pnlPercent !== undefined) {
        lines.push(`Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
    }
    return lines.join('\n');
}
function formatClosedStopAfterTP(n) {
    const lines = [];
    lines.push(`${n.exchange} #${n.symbol}`);
    lines.push('Closed at stoploss after reaching take profit ⚠');
    if (n.pnlPercent !== undefined) {
        lines.push(`Profit: ${n.pnlPercent.toFixed(4)}% 📈`);
    }
    return lines.join('\n');
}
function formatManuallyCancelled(n) {
    const lines = [];
    lines.push(`#${n.symbol} Manually Cancelled`);
    if (n.pnlPercent !== undefined) {
        const emoji = n.pnlPercent >= 0 ? '📈' : '📉';
        const label = n.pnlPercent >= 0 ? 'Profit' : 'Loss';
        lines.push(`${label}: ${Math.abs(n.pnlPercent).toFixed(4)}% ${emoji}`);
    }
    if (n.period) {
        lines.push(`Period: ${n.period} ⏰`);
    }
    return lines.join('\n');
}
function formatPlanLimitReached(n) {
    const lines = [];
    if (n.isDemo) {
        lines.push('**[Demo Trading]**');
    }
    lines.push(`**Client: ${n.exchange}**`);
    if (n.signalBotName) lines.push(`**Signal Bot: ${n.signalBotName}**`);
    if (n.channelName) lines.push(`**Channel: ${n.channelName}**`);
    lines.push(`**Symbol: ${n.symbol}**`);
    if (n.data?.activeTrades) {
        lines.push(`You've already reached the plan limit of ${n.data.activeTrades} active trades. Upgrade your plan to increase the limit.`);
    } else {
        lines.push("You've already reached the plan limit of active trades. Upgrade your plan to increase the limit.");
    }
    return lines.join('\n');
}
function formatTradeStatusUpdate(n) {
    const lines = [];
    lines.push(`Entity: Trade`);
    lines.push(`Exchange: ${n.exchange}`);
    if (n.channelName) lines.push(`Client: ${n.channelName}`);
    if (n.signalBotName) lines.push(`Signal Bot: ${n.signalBotName}`);
    lines.push(`Symbol: **${n.symbol}**`);
    lines.push(`Status: **In Progress**`);
    lines.push(`Reason: **${n.errorMessage || 'TPs Updated'}**`);
    return lines.join('\n');
}
function formatDefault(n) {
    const lines = [];
    lines.push(`**${n.type}**`);
    if (n.symbol) lines.push(`Symbol: ${n.symbol}`);
    if (n.errorMessage) lines.push(`Message: ${n.errorMessage}`);
    return lines.join('\n');
}
function getNotificationEmoji(type) {
    const emojis = {
        TRADE_OPENED: '🟢',
        TRADE_CLOSED: '🔴',
        TRADE_CANCELLED: '❌',
        TRADE_EDITED: '✏️',
        ORDER_PLACED: '📝',
        ORDER_FILLED: '✅',
        ORDER_CANCELLED: '❌',
        ORDER_REJECTED: '⚠️',
        ORDER_UPDATED: '🔄',
        TP_HIT: '🎯',
        TP_TARGET_HIT: '✅',
        ALL_TP_HIT: '😎',
        SL_HIT: '⛔',
        TRAILING_STOP_HIT: '📈',
        LIQUIDATION: '💥',
        // Cornix-style exit reasons
        CANCELLED_TARGET_ACHIEVED: '❌',
        CLOSED_OPPOSITE_SIGNAL: '⚠️',
        CLOSED_TRAILING_AFTER_TP: '📈',
        CLOSED_STOP_AFTER_TP: '⚠️',
        MANUALLY_CANCELLED: '🚫',
        PLAN_LIMIT_REACHED: '⚠️',
        TRADE_STATUS_UPDATE: '📊',
        // Trailing events
        TRAILING_ACTIVATED: '📈',
        TRAILING_TP_UPDATED: '🔄',
        TRAILING_SL_UPDATED: '🔄',
        BREAKEVEN_ACTIVATED: '⚖️',
        // Entry events
        ENTRY_FILLED: '✅',
        ALL_ENTRIES_FILLED: '💵',
        ENTRY_MISSED: '❌',
        // Signal events
        SIGNAL_RECEIVED: '📡',
        SIGNAL_PARSED: '📊',
        SIGNAL_REJECTED: '🚫',
        SIGNAL_PARSE_ERROR: '⚠️',
        SIGNAL_PUBLISHED: '⚡',
        // Risk events
        RISK_ALERT: '🚨',
        MARGIN_WARNING: '💸',
        POSITION_LIMIT_REACHED: '⚠️',
        // System events
        BOT_STARTED: '🤖',
        BOT_STOPPED: '⏹️',
        BOT_ERROR: '⚠️',
        SYNC_COMPLETE: '🔄'
    };
    return emojis[type] || '📢';
}
function getNotificationPriority(type) {
    const critical = [
        'LIQUIDATION',
        'RISK_ALERT',
        'MARGIN_WARNING'
    ];
    const high = [
        'SL_HIT',
        'ORDER_REJECTED',
        'BOT_ERROR',
        'SIGNAL_PARSE_ERROR',
        'CLOSED_OPPOSITE_SIGNAL',
        'PLAN_LIMIT_REACHED'
    ];
    const low = [
        'ORDER_PLACED',
        'TRAILING_ACTIVATED',
        'BOT_STARTED',
        'BOT_STOPPED',
        'SYNC_COMPLETE',
        'SIGNAL_RECEIVED',
        'SIGNAL_PARSED',
        'TRADE_STATUS_UPDATE'
    ];
    if (critical.includes(type)) return 'critical';
    if (high.includes(type)) return 'high';
    if (low.includes(type)) return 'low';
    return 'medium';
}
function formatPeriod(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const parts = [];
    if (months > 0) {
        parts.push(`${months} Month${months > 1 ? 's' : ''}`);
    }
    if (days % 30 > 0) {
        parts.push(`${days % 30} Day${days % 30 > 1 ? 's' : ''}`);
    }
    if (hours % 24 > 0) {
        parts.push(`${hours % 24} Hour${hours % 24 > 1 ? 's' : ''}`);
    }
    if (minutes % 60 > 0 && days === 0) {
        parts.push(`${minutes % 60} Minute${minutes % 60 > 1 ? 's' : ''}`);
    }
    return parts.join(' ') || '0 Minutes';
}
function generateNotificationId() {
    return `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
class TradingNotificationBuilder {
    notification;
    constructor(type){
        this.notification = {
            id: generateNotificationId(),
            type,
            priority: getNotificationPriority(type),
            timestamp: new Date()
        };
    }
    symbol(symbol) {
        this.notification.symbol = symbol;
        return this;
    }
    direction(direction) {
        this.notification.direction = direction;
        return this;
    }
    exchange(exchange) {
        this.notification.exchange = exchange;
        return this;
    }
    demo(isDemo = true) {
        this.notification.isDemo = isDemo;
        return this;
    }
    position(positionId) {
        this.notification.positionId = positionId;
        return this;
    }
    entry(price, amountUsd) {
        this.notification.entryPrice = price;
        this.notification.amountUsd = amountUsd;
        return this;
    }
    exit(price) {
        this.notification.exitPrice = price;
        return this;
    }
    currentPrice(price) {
        this.notification.currentPrice = price;
        return this;
    }
    stopLoss(sl) {
        this.notification.stopLoss = sl;
        return this;
    }
    takeProfit(tp) {
        this.notification.takeProfit = tp;
        return this;
    }
    leverage(lev) {
        this.notification.leverage = lev;
        return this;
    }
    pnl(pnl, percent) {
        this.notification.pnl = pnl;
        this.notification.pnlPercent = percent;
        return this;
    }
    amount(amount, usd) {
        this.notification.amount = amount;
        this.notification.amountUsd = usd;
        return this;
    }
    orderTarget(target) {
        this.notification.orderTarget = target;
        return this;
    }
    orderType(type) {
        this.notification.orderType = type;
        return this;
    }
    trailing(type, price) {
        this.notification.trailingType = type;
        this.notification.trailingPrice = price;
        return this;
    }
    trigger(target) {
        this.notification.triggerTarget = target;
        return this;
    }
    channel(name) {
        this.notification.channelName = name;
        return this;
    }
    bot(name) {
        this.notification.signalBotName = name;
        return this;
    }
    error(code, message) {
        this.notification.errorCode = code;
        this.notification.errorMessage = message;
        return this;
    }
    period(period) {
        this.notification.period = period;
        return this;
    }
    entryTargets(targets) {
        this.notification.entryTargets = targets;
        return this;
    }
    tpTargets(targets) {
        this.notification.tpTargets = targets;
        return this;
    }
    data(data) {
        this.notification.data = data;
        return this;
    }
    build() {
        return {
            ...this.notification
        };
    }
    format() {
        return formatNotification(this.notification);
    }
}
const __TURBOPACK__default__export__ = {
    formatNotification,
    getNotificationEmoji,
    getNotificationPriority,
    formatPeriod,
    generateNotificationId,
    TradingNotificationBuilder
};
}),
"[project]/src/lib/trading/trading-notifications-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "tradingNotificationsService",
    ()=>tradingNotificationsService
]);
/**
 * Trading Notifications Service
 * 
 * Service for managing and sending trading notifications in Cornix-style format.
 * Integrates with:
 * - Chat service (WebSocket)
 * - Notification service (Telegram, In-App)
 * - Position monitoring
 * - Signal execution
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/trading-notifications.ts [app-route] (ecmascript)");
;
// ==================== NOTIFICATION STORE ====================
class NotificationStore {
    notifications = [];
    maxStored = 100;
    listeners = new Set();
    add(notification) {
        this.notifications.unshift(notification);
        if (this.notifications.length > this.maxStored) {
            this.notifications.pop();
        }
        this.notifyListeners(notification);
    }
    getRecent(count = 20) {
        return this.notifications.slice(0, count);
    }
    getBySymbol(symbol) {
        return this.notifications.filter((n)=>n.symbol === symbol);
    }
    getByPosition(positionId) {
        return this.notifications.filter((n)=>n.positionId === positionId);
    }
    subscribe(listener) {
        this.listeners.add(listener);
        return ()=>this.listeners.delete(listener);
    }
    notifyListeners(notification) {
        this.listeners.forEach((listener)=>{
            try {
                listener(notification);
            } catch (error) {
                console.error('[NotificationStore] Listener error:', error);
            }
        });
    }
}
// ==================== HELPER: CREATE NOTIFICATION ====================
function createNotification(type, options = {}) {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateNotificationId"])(),
        type,
        priority: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNotificationPriority"])(type),
        timestamp: new Date(),
        ...options
    };
}
// ==================== TRADING NOTIFICATIONS SERVICE ====================
class TradingNotificationsService {
    store = new NotificationStore();
    mainApiUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    /**
   * Subscribe to notification updates
   */ subscribe(listener) {
        return this.store.subscribe(listener);
    }
    /**
   * Get recent notifications
   */ getRecent(count = 20) {
        return this.store.getRecent(count);
    }
    /**
   * Notify trade opened (Cornix-style)
   */ async notifyTradeOpened(event) {
        const notification = createNotification('TRADE_OPENED', {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            entryPrice: event.avgEntryPrice || event.entryPrice,
            stopLoss: event.stopLoss,
            leverage: event.leverage || 1,
            channelName: event.channelName,
            signalBotName: event.signalBotName,
            entryTargets: event.entryTargets,
            tpTargets: event.tpTargets
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify trade closed with PnL (Cornix-style)
   */ async notifyTradeClosed(event, closeReason, periodMs) {
        let type;
        switch(closeReason){
            case 'TP':
                type = 'ALL_TP_HIT';
                break;
            case 'SL':
                type = 'SL_HIT';
                break;
            case 'TRAILING':
                type = 'TRAILING_STOP_HIT';
                break;
            case 'LIQUIDATION':
                type = 'LIQUIDATION';
                break;
            default:
                type = 'TRADE_CLOSED';
        }
        const notification = createNotification(type, {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            exitPrice: event.currentPrice,
            currentPrice: event.currentPrice,
            pnl: event.pnl,
            pnlPercent: event.pnlPercent,
            period: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatPeriod"])(periodMs)
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify TP target hit (Cornix-style)
   */ async notifyTPHit(event, targetIndex, totalTargets, pnl, pnlPercent, periodMs) {
        const isLastTarget = targetIndex === totalTargets;
        const type = isLastTarget ? 'ALL_TP_HIT' : 'TP_TARGET_HIT';
        const notification = createNotification(type, {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            currentPrice: event.currentPrice,
            exitPrice: event.currentPrice,
            pnl,
            pnlPercent,
            orderTarget: `${targetIndex}/${totalTargets}`,
            period: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatPeriod"])(periodMs)
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify SL hit (Cornix-style)
   */ async notifySLHit(event, pnl, pnlPercent, periodMs) {
        const notification = createNotification('SL_HIT', {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            currentPrice: event.currentPrice,
            exitPrice: event.currentPrice,
            pnl,
            pnlPercent,
            period: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatPeriod"])(periodMs)
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify order filled (Cornix-style)
   */ async notifyOrderFilled(event) {
        const notification = createNotification('ORDER_FILLED', {
            symbol: event.symbol,
            exchange: event.exchange,
            orderType: event.orderType,
            orderTarget: event.target,
            currentPrice: event.price,
            amountUsd: event.amount
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify order updated (trailing, SL move, etc.)
   */ async notifyOrderUpdated(event, updateType) {
        let type;
        switch(updateType){
            case 'TRAILING_TP':
                type = 'TRAILING_TP_UPDATED';
                break;
            case 'TRAILING_SL':
                type = 'TRAILING_SL_UPDATED';
                break;
            default:
                type = 'ORDER_UPDATED';
        }
        const notification = createNotification(type, {
            symbol: event.symbol,
            exchange: event.exchange,
            orderType: event.orderType,
            orderTarget: event.target,
            stopLoss: event.price,
            trailingPrice: event.price
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify entry filled (Cornix-style)
   */ async notifyEntryFilled(event, targetIndex, totalTargets) {
        const isLastTarget = targetIndex === totalTargets;
        const type = isLastTarget ? 'ALL_ENTRIES_FILLED' : 'ENTRY_FILLED';
        const notification = createNotification(type, {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            entryPrice: event.currentPrice,
            orderTarget: `${targetIndex}/${totalTargets}`
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify trailing stop activated (Cornix-style)
   */ async notifyTrailingActivated(event, triggerTarget) {
        const notification = createNotification('TRAILING_ACTIVATED', {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            trailingType: event.trailingType,
            trailingPrice: event.trailingPrice,
            triggerTarget: triggerTarget,
            channelName: event.channelName,
            signalBotName: event.signalBotName
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify breakeven activated (Cornix-style)
   */ async notifyBreakevenActivated(event, triggerTarget) {
        const notification = createNotification('BREAKEVEN_ACTIVATED', {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            triggerTarget: triggerTarget,
            stopLoss: event.avgEntryPrice || event.entryPrice
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify trade edited (Cornix-style)
   */ async notifyTradeEdited(event) {
        const notification = createNotification('TRADE_EDITED', {
            symbol: event.symbol,
            direction: event.direction,
            exchange: event.exchange,
            isDemo: event.isDemo,
            positionId: event.positionId,
            entryPrice: event.avgEntryPrice || event.entryPrice,
            stopLoss: event.stopLoss,
            leverage: event.leverage || 1,
            channelName: event.channelName,
            entryTargets: event.entryTargets,
            tpTargets: event.tpTargets
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify signal parse error (Cornix-style)
   */ async notifySignalParseError(symbol, channelName, exchanges, errorMessage) {
        const notification = createNotification('SIGNAL_PARSE_ERROR', {
            symbol,
            exchange: exchanges.join(', '),
            channelName,
            errorCode: 'PARSE_ERROR',
            errorMessage
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify order rejected (Cornix-style)
   */ async notifyOrderRejected(event, errorCode, errorMessage) {
        const notification = createNotification('ORDER_REJECTED', {
            symbol: event.symbol,
            exchange: event.exchange,
            errorCode,
            errorMessage
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Notify risk alert (Cornix-style)
   */ async notifyRiskAlert(symbol, alertMessage, data) {
        const notification = createNotification('RISK_ALERT', {
            symbol,
            errorCode: 'RISK_ALERT',
            errorMessage: alertMessage,
            data
        });
        this.store.add(notification);
        await this.broadcastNotification(notification);
        return notification;
    }
    /**
   * Broadcast notification to chat service and notification service
   */ async broadcastNotification(notification) {
        try {
            // Send to chat service (WebSocket)
            await fetch(`${this.mainApiUrl}/?XTransformPort=3005`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    event: 'trading_notification',
                    data: {
                        ...notification,
                        formatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotification"])(notification)
                    }
                })
            });
        } catch (error) {
            console.error('[TradingNotifications] Failed to broadcast:', error);
        }
    }
    /**
   * Format notification for display
   */ format(notification) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotification"])(notification);
    }
}
const tradingNotificationsService = new TradingNotificationsService();
const __TURBOPACK__default__export__ = tradingNotificationsService;
}),
"[project]/src/app/api/trading/notifications/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Trading Notifications API
 * 
 * API endpoints for:
 * - Getting trading notifications
 * - Creating notifications for trade events
 * - SSE stream for real-time notifications
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/trading-notifications-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/trading-notifications.ts [app-route] (ecmascript)");
;
;
;
async function GET(request) {
    const searchParams = request.nextUrl.searchParams;
    const count = parseInt(searchParams.get('count') || '20');
    const symbol = searchParams.get('symbol');
    const positionId = searchParams.get('positionId');
    // SSE stream for real-time notifications
    const accept = request.headers.get('accept') || '';
    if (accept.includes('text/event-stream')) {
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            start (controller) {
                // Send initial connection message
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({
                    type: 'connected'
                })}\n\n`));
                // Subscribe to notifications
                const unsubscribe = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].subscribe((notification)=>{
                    try {
                        const data = JSON.stringify({
                            ...notification,
                            formatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotification"])(notification),
                            emoji: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNotificationEmoji"])(notification.type)
                        });
                        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
                    } catch (error) {
                        console.error('[SSE] Error sending notification:', error);
                    }
                });
                // Heartbeat every 30 seconds
                const heartbeat = setInterval(()=>{
                    try {
                        controller.enqueue(encoder.encode(`: heartbeat\n\n`));
                    } catch  {
                        clearInterval(heartbeat);
                        unsubscribe();
                    }
                }, 30000);
                // Cleanup on close
                request.signal.addEventListener('abort', ()=>{
                    clearInterval(heartbeat);
                    unsubscribe();
                    controller.close();
                });
            }
        });
        return new Response(stream, {
            headers: {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive'
            }
        });
    }
    // Regular JSON response
    try {
        const notifications = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].getRecent(count);
        // Add formatted messages
        const formattedNotifications = notifications.map((n)=>({
                ...n,
                formatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotification"])(n),
                emoji: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNotificationEmoji"])(n.type)
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            count: formattedNotifications.length,
            notifications: formattedNotifications
        });
    } catch (error) {
        console.error('[API] Error getting notifications:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to get notifications'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { eventType, data } = body;
        if (!eventType || !data) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Missing eventType or data'
            }, {
                status: 400
            });
        }
        let notification;
        // Route to appropriate notification method
        switch(eventType){
            case 'TRADE_OPENED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyTradeOpened({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    avgEntryPrice: data.avgEntryPrice,
                    stopLoss: data.stopLoss,
                    leverage: data.leverage,
                    channelName: data.channelName,
                    signalBotName: data.signalBotName,
                    entryTargets: data.entryTargets,
                    tpTargets: data.tpTargets,
                    currentPrice: data.currentPrice || data.entryPrice
                });
                break;
            case 'TP_HIT':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyTPHit({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    currentPrice: data.currentPrice
                }, data.targetIndex || 1, data.totalTargets || 1, data.pnl || 0, data.pnlPercent || 0, data.periodMs || 0);
                break;
            case 'SL_HIT':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifySLHit({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    currentPrice: data.currentPrice
                }, data.pnl || 0, data.pnlPercent || 0, data.periodMs || 0);
                break;
            case 'TRADE_CLOSED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyTradeClosed({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    currentPrice: data.currentPrice,
                    pnl: data.pnl,
                    pnlPercent: data.pnlPercent
                }, data.closeReason || 'MANUAL', data.periodMs || 0);
                break;
            case 'ENTRY_FILLED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyEntryFilled({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    currentPrice: data.currentPrice
                }, data.targetIndex || 1, data.totalTargets || 1);
                break;
            case 'TRAILING_ACTIVATED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyTrailingActivated({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    currentPrice: data.currentPrice,
                    trailingType: data.trailingType,
                    trailingPrice: data.trailingPrice,
                    channelName: data.channelName,
                    signalBotName: data.signalBotName
                }, data.triggerTarget || 1);
                break;
            case 'BREAKEVEN_ACTIVATED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyBreakevenActivated({
                    symbol: data.symbol,
                    direction: data.direction,
                    exchange: data.exchange || 'binance',
                    isDemo: data.isDemo ?? true,
                    positionId: data.positionId,
                    entryPrice: data.entryPrice,
                    avgEntryPrice: data.avgEntryPrice,
                    currentPrice: data.currentPrice
                }, data.triggerTarget || 1);
                break;
            case 'ORDER_FILLED':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyOrderFilled({
                    symbol: data.symbol,
                    exchange: data.exchange || 'binance',
                    orderType: data.orderType || 'MARKET',
                    target: data.target,
                    price: data.price,
                    amount: data.amount,
                    type: 'FILLED'
                });
                break;
            case 'SIGNAL_PARSE_ERROR':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifySignalParseError(data.symbol || 'UNKNOWN', data.channelName || 'Unknown', data.exchanges || [
                    'binance'
                ], data.errorMessage || 'Unknown error');
                break;
            case 'RISK_ALERT':
                notification = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["tradingNotificationsService"].notifyRiskAlert(data.symbol || 'SYSTEM', data.message || 'Risk alert', data.data);
                break;
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: `Unknown event type: ${eventType}`
                }, {
                    status: 400
                });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            notification: {
                ...notification,
                formatted: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatNotification"])(notification),
                emoji: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$notifications$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getNotificationEmoji"])(notification.type)
            }
        });
    } catch (error) {
        console.error('[API] Error creating notification:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Failed to create notification'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d3ac9325._.js.map