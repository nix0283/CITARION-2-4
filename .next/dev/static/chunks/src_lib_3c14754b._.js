(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-moving-averages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Moving Average Indicators
 * 
 * SMA, EMA, WMA, HMA, VWMA, DEMA, TEMA, KAMA, etc.
 */ __turbopack_context__.s([
    "MOVING_AVERAGE_INDICATORS",
    ()=>MOVING_AVERAGE_INDICATORS
]);
const MOVING_AVERAGE_INDICATORS = [
    {
        id: 'sma',
        name: 'Simple Moving Average',
        category: 'moving_average',
        description: 'Simple Moving Average - среднее арифметическое цен за указанный период',
        pineCode: `//@version=5
indicator("SMA", overlay=true)
length = input.int(20, "Length", minval=1)
src = close
out = ta.sma(src, length)
plot(out, color=color.blue, title="SMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'sma',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'ema',
        name: 'Exponential Moving Average',
        category: 'moving_average',
        description: 'EMA быстрее реагирует на последние цены, чем SMA',
        pineCode: `//@version=5
indicator("EMA", overlay=true)
length = input.int(20, "Length", minval=1)
src = close
out = ta.ema(src, length)
plot(out, color=color.green, title="EMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'ema',
                type: 'line',
                color: '#00C853'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'ema_cross',
        name: 'EMA Cross',
        category: 'moving_average',
        description: 'Две EMA для определения тренда и точек входа/выхода',
        pineCode: `//@version=5
indicator("EMA Cross", overlay=true)
fastLength = input.int(9, "Fast Length", minval=1)
slowLength = input.int(21, "Slow Length", minval=1)
fastEMA = ta.ema(close, fastLength)
slowEMA = ta.ema(close, slowLength)
plot(fastEMA, color=color.green, title="Fast EMA")
plot(slowEMA, color=color.red, title="Slow EMA")`,
        inputSchema: [
            {
                name: 'fastLength',
                type: 'int',
                default: 9,
                min: 1,
                max: 200
            },
            {
                name: 'slowLength',
                type: 'int',
                default: 21,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'fast',
                type: 'line',
                color: '#00C853'
            },
            {
                name: 'slow',
                type: 'line',
                color: '#F6465D'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'wma',
        name: 'Weighted Moving Average',
        category: 'moving_average',
        description: 'WMA придаёт больший вес недавним ценам, обеспечивая более быструю реакцию на изменения цены',
        pineCode: `//@version=5
indicator("WMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.wma(close, length)
plot(out, color=color.blue, title="WMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'wma',
                type: 'line',
                color: '#2196F3'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'hma',
        name: 'Hull Moving Average',
        category: 'moving_average',
        description: 'HMA - быстрая и сглаженная скользящая средняя, разработанная Аланом Халлом для уменьшения лага',
        pineCode: `//@version=5
indicator("HMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.hma(close, length)
plot(out, color=color.orange, title="HMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'hma',
                type: 'line',
                color: '#FF9800'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'vwma',
        name: 'Volume Weighted Moving Average',
        category: 'moving_average',
        description: 'VWMA взвешивает цены по объёму, что даёт более точное представление о тренде с учётом торговой активности',
        pineCode: `//@version=5
indicator("VWMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.vwma(close, length)
plot(out, color=color.purple, title="VWMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'vwma',
                type: 'line',
                color: '#9C27B0'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'smma',
        name: 'Smoothed Moving Average',
        category: 'moving_average',
        description: 'SMMA (Wilder\'s MA) - сглаженная скользящая средняя, используемая в RSI и ATR для уменьшения шума',
        pineCode: `//@version=5
indicator("SMMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.rma(close, length)
plot(out, color=color.teal, title="SMMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'smma',
                type: 'line',
                color: '#009688'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'lsma',
        name: 'Linear Regression MA',
        category: 'moving_average',
        description: 'LSMA - скользящая средняя на основе линейной регрессии, предсказывает будущее значение цены',
        pineCode: `//@version=5
indicator("LSMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.linreg(close, length, 0)
plot(out, color=color.cyan, title="LSMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'lsma',
                type: 'line',
                color: '#00BCD4'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'dema',
        name: 'Double EMA',
        category: 'moving_average',
        description: 'DEMA - двойная экспоненциальная скользящая средняя с меньшим лагом, чем обычная EMA',
        pineCode: `//@version=5
indicator("DEMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.dema(close, length)
plot(out, color=color.lime, title="DEMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'dema',
                type: 'line',
                color: '#CDDC39'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'tema',
        name: 'Triple EMA',
        category: 'moving_average',
        description: 'TEMA - тройная экспоненциальная скользящая средняя с ещё меньшим лагом, чем DEMA',
        pineCode: `//@version=5
indicator("TEMA", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.tema(close, length)
plot(out, color=color.yellow, title="TEMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'tema',
                type: 'line',
                color: '#FFEB3B'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'kama',
        name: 'Kaufman Adaptive MA',
        category: 'moving_average',
        description: 'KAMA - адаптивная скользящая средняя Перри Кауфмана, автоматически регулирует скорость в зависимости от волатильности',
        pineCode: `//@version=5
indicator("KAMA", overlay=true)
length = input.int(10, "Length", minval=1)
fast = input.int(2, "Fast Length", minval=1)
slow = input.int(30, "Slow Length", minval=1)
out = ta.kama(close, length, fast, slow)
plot(out, color=color.fuchsia, title="KAMA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 10,
                min: 1,
                max: 200
            },
            {
                name: 'fastLength',
                type: 'int',
                default: 2,
                min: 1,
                max: 50
            },
            {
                name: 'slowLength',
                type: 'int',
                default: 30,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'kama',
                type: 'line',
                color: '#E91E63'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'vidya',
        name: 'Variable Index DYMA',
        category: 'moving_average',
        description: 'VIDYA - переменная индексная динамическая скользящая средняя, адаптируется к волатильности через CMO',
        pineCode: `//@version=5
indicator("VIDYA", overlay=true)
length = input.int(20, "Length", minval=1)
cmoPeriod = input.int(10, "CMO Period", minval=1)
out = ta.vidya(close, length, cmoPeriod)
plot(out, color=color.maroon, title="VIDYA")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            },
            {
                name: 'cmoPeriod',
                type: 'int',
                default: 10,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'vidya',
                type: 'line',
                color: '#7B1FA2'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'mcginley',
        name: 'McGinley Dynamic',
        category: 'moving_average',
        description: 'McGinley Dynamic - адаптивная скользящая средняя, автоматически подстраивается под скорость рынка',
        pineCode: `//@version=5
indicator("McGinley Dynamic", overlay=true)
length = input.int(10, "Length", minval=1)
out = 0.0
out := nz(out[1]) + (close - nz(out[1])) / (length * math.pow(close / nz(out[1]), 4))
plot(out, color=color.olive, title="McGinley")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 10,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'mcginley',
                type: 'line',
                color: '#8BC34A'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'rolling_vwap',
        name: 'Rolling VWAP',
        category: 'moving_average',
        description: 'Rolling VWAP - скользящая VWAP за указанный период, комбинирует средневзвешенную цену с ограниченным периодом',
        pineCode: `//@version=5
indicator("Rolling VWAP", overlay=true)
length = input.int(20, "Length", minval=1)
out = ta.vwap(close, length)
plot(out, color=color.navy, title="Rolling VWAP")`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 500
            }
        ],
        outputConfig: [
            {
                name: 'rolling_vwap',
                type: 'line',
                color: '#3F51B5'
            }
        ],
        overlay: true,
        author: 'CITARION'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-oscillators.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Oscillator Indicators
 * 
 * RSI, MACD, StochRSI, CCI, MFI, Williams %R, etc.
 */ __turbopack_context__.s([
    "OSCILLATOR_INDICATORS",
    ()=>OSCILLATOR_INDICATORS
]);
const OSCILLATOR_INDICATORS = [
    {
        id: 'rsi',
        name: 'Relative Strength Index',
        category: 'oscillator',
        description: 'RSI измеряет скорость и изменение ценовых движений. Значения 0-100',
        pineCode: `//@version=5
indicator("RSI", overlay=false)
length = input.int(14, "Length", minval=1)
src = close
rsi = ta.rsi(src, length)
plot(rsi, color=color.purple, title="RSI")
hline(70, "Overbought", color=color.red)
hline(30, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'rsi',
                type: 'line',
                color: '#D500F9'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'macd',
        name: 'MACD',
        category: 'oscillator',
        description: 'Moving Average Convergence Divergence - трендовый индикатор',
        pineCode: `//@version=5
indicator("MACD", overlay=false)
fastLength = input.int(12, "Fast Length")
slowLength = input.int(26, "Slow Length")
signalLength = input.int(9, "Signal Length")
fastMA = ta.ema(close, fastLength)
slowMA = ta.ema(close, slowLength)
macd = fastMA - slowMA
signal = ta.ema(macd, signalLength)
hist = macd - signal
plot(macd, "MACD", color=color.blue)
plot(signal, "Signal", color=color.orange)
plot(hist, "Histogram", style=plot.style_histogram, color=color.green)`,
        inputSchema: [
            {
                name: 'fastLength',
                type: 'int',
                default: 12,
                min: 1,
                max: 100
            },
            {
                name: 'slowLength',
                type: 'int',
                default: 26,
                min: 1,
                max: 200
            },
            {
                name: 'signalLength',
                type: 'int',
                default: 9,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'macd',
                type: 'line',
                color: '#2962FF'
            },
            {
                name: 'signal',
                type: 'line',
                color: '#FF6D00'
            },
            {
                name: 'histogram',
                type: 'histogram',
                color: '#26a69a'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'stochrsi',
        name: 'Stochastic RSI',
        category: 'oscillator',
        description: 'StochRSI - стохастический осциллятор, применённый к RSI. Более чувствителен к изменениям цены, чем обычный RSI',
        pineCode: `//@version=5
indicator("StochRSI", overlay=false)
rsiPeriod = input.int(14, "RSI Period")
stochPeriod = input.int(14, "Stochastic Period")
kPeriod = input.int(3, "%K Smooth")
dPeriod = input.int(3, "%D Smooth")
rsiVal = ta.rsi(close, rsiPeriod)
k = ta.sma(ta.stoch(rsiVal, rsiVal, rsiVal, stochPeriod), kPeriod)
d = ta.sma(k, dPeriod)
plot(k, "%K", color=color.blue)
plot(d, "%D", color=color.orange)`,
        inputSchema: [
            {
                name: 'rsiPeriod',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            },
            {
                name: 'stochPeriod',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            },
            {
                name: 'kPeriod',
                type: 'int',
                default: 3,
                min: 1,
                max: 50
            },
            {
                name: 'dPeriod',
                type: 'int',
                default: 3,
                min: 1,
                max: 50
            }
        ],
        outputConfig: [
            {
                name: 'k',
                type: 'line',
                color: '#2962FF'
            },
            {
                name: 'd',
                type: 'line',
                color: '#FF6D00'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'ppo',
        name: 'PPO',
        category: 'oscillator',
        description: 'Percentage Price Oscillator - процентная версия MACD, показывает разницу между двумя EMA в процентах',
        pineCode: `//@version=5
indicator("PPO", overlay=false)
fastLength = input.int(12, "Fast Length")
slowLength = input.int(26, "Slow Length")
signalLength = input.int(9, "Signal Length")
ppo = ta.ema(close, fastLength) - ta.ema(close, slowLength)
signal = ta.ema(ppo, signalLength)
histogram = ppo - signal
plot(ppo, "PPO", color=color.blue)
plot(signal, "Signal", color=color.orange)
plot(histogram, "Histogram", style=plot.style_histogram, color=color.green)`,
        inputSchema: [
            {
                name: 'fastLength',
                type: 'int',
                default: 12,
                min: 1,
                max: 100
            },
            {
                name: 'slowLength',
                type: 'int',
                default: 26,
                min: 1,
                max: 200
            },
            {
                name: 'signalLength',
                type: 'int',
                default: 9,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'ppo',
                type: 'line',
                color: '#2962FF'
            },
            {
                name: 'signal',
                type: 'line',
                color: '#FF6D00'
            },
            {
                name: 'histogram',
                type: 'histogram',
                color: '#26a69a'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'williams_r',
        name: 'Williams %R',
        category: 'oscillator',
        description: 'Williams %R - моментум-индикатор, показывающий уровень закрытия относительно максимума за период. Диапазон от -100 до 0',
        pineCode: `//@version=5
indicator("Williams %R", overlay=false)
length = input.int(14, "Length")
wr = ta.wpr(length)
plot(wr, "%R", color=color.purple)
hline(-20, "Overbought", color=color.red)
hline(-80, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'williams_r',
                type: 'line',
                color: '#9C27B0'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'cci',
        name: 'Commodity Channel Index',
        category: 'oscillator',
        description: 'CCI измеряет текущую цену относительно средней за период. Значения >+100 = перекупленность, <-100 = перепроданность',
        pineCode: `//@version=5
indicator("CCI", overlay=false)
length = input.int(20, "Length")
cci = ta.cci(close, high, low, length)
plot(cci, "CCI", color=color.blue)
hline(100, "Overbought", color=color.red)
hline(-100, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'cci',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'mfi',
        name: 'Money Flow Index',
        category: 'oscillator',
        description: 'MFI - осциллятор, использующий цену и объём для измерения давления покупки/продажи. RSI с учётом объёма',
        pineCode: `//@version=5
indicator("MFI", overlay=false)
length = input.int(14, "Length")
mfi = ta.mfi(close, high, low, volume, length)
plot(mfi, "MFI", color=color.green)
hline(80, "Overbought", color=color.red)
hline(20, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'mfi',
                type: 'line',
                color: '#26A69A'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'roc',
        name: 'Rate of Change',
        category: 'oscillator',
        description: 'ROC измеряет процентное изменение цены за период. Положительные значения = рост, отрицательные = падение',
        pineCode: `//@version=5
indicator("ROC", overlay=false)
length = input.int(10, "Length")
roc = ta.roc(close, length)
plot(roc, "ROC", color=color.blue)
hline(0, "Zero", color=color.gray)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 10,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'roc',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'momentum',
        name: 'Momentum',
        category: 'oscillator',
        description: 'Momentum - разница между текущей ценой и ценой N периодов назад. Показывает скорость движения цены',
        pineCode: `//@version=5
indicator("Momentum", overlay=false)
length = input.int(10, "Length")
mom = close - close[length]
plot(mom, "Momentum", color=color.purple)
hline(0, "Zero", color=color.gray)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 10,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'momentum',
                type: 'line',
                color: '#9C27B0'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'cmo',
        name: 'Chande Momentum Oscillator',
        category: 'oscillator',
        description: 'CMO - осциллятор моментума Чанде, измеряет силу тренда. Диапазон от -100 до +100',
        pineCode: `//@version=5
indicator("CMO", overlay=false)
length = input.int(14, "Length")
cmo = ta.cmo(close, length)
plot(cmo, "CMO", color=color.teal)
hline(50, "Overbought", color=color.red)
hline(-50, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'cmo',
                type: 'line',
                color: '#009688'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'ultimate_osc',
        name: 'Ultimate Oscillator',
        category: 'oscillator',
        description: 'Ultimate Oscillator - взвешенный осциллятор Ларри Вильямса, использует три разных таймфрейма',
        pineCode: `//@version=5
indicator("Ultimate Oscillator", overlay=false)
period1 = input.int(7, "Period 1")
period2 = input.int(14, "Period 2")
period3 = input.int(28, "Period 3")
uo = ta.uo(close, high, low, period1, period2, period3)
plot(uo, "UO", color=color.blue)
hline(70, "Overbought", color=color.red)
hline(30, "Oversold", color=color.green)`,
        inputSchema: [
            {
                name: 'period1',
                type: 'int',
                default: 7,
                min: 1,
                max: 100
            },
            {
                name: 'period2',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            },
            {
                name: 'period3',
                type: 'int',
                default: 28,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'ultimate_osc',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'ao',
        name: 'Awesome Oscillator',
        category: 'oscillator',
        description: 'AO Билла Вильямса - разница между 5 и 34-периодной SMA медианной цены. Показывает силу тренда',
        pineCode: `//@version=5
indicator("Awesome Oscillator", overlay=false)
ao = ta.ao(high, low, close)
plot(ao, "AO", style=plot.style_histogram, color=ao >= 0 ? ao >= ao[1] ? color.green : color.lime : ao <= ao[1] ? color.red : color.maroon)`,
        inputSchema: [
            {
                name: 'fastPeriod',
                type: 'int',
                default: 5,
                min: 1,
                max: 50
            },
            {
                name: 'slowPeriod',
                type: 'int',
                default: 34,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'ao',
                type: 'histogram',
                color: '#26A69A'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'ac',
        name: 'Accelerator Oscillator',
        category: 'oscillator',
        description: 'AC Билла Вильямса - разница между AO и его 5-периодной SMA. Показывает ускорение моментума',
        pineCode: `//@version=5
indicator("Accelerator Oscillator", overlay=false)
ao = ta.ao(high, low, close)
ac = ao - ta.sma(ao, 5)
plot(ac, "AC", style=plot.style_histogram, color=ac >= 0 ? ac >= ac[1] ? color.green : color.lime : ac <= ac[1] ? color.red : color.maroon)`,
        inputSchema: [],
        outputConfig: [
            {
                name: 'ac',
                type: 'histogram',
                color: '#4CAF50'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'tsi',
        name: 'True Strength Index',
        category: 'oscillator',
        description: 'TSI - индекс истинной силы, сглаженный моментум с двойным сглаживанием. Показывает силу тренда',
        pineCode: `//@version=5
indicator("TSI", overlay=false)
longLength = input.int(25, "Long Length")
shortLength = input.int(13, "Short Length")
tsi = 100 * ta.ema(ta.ema(close - close[1], longLength), shortLength) / ta.ema(ta.ema(math.abs(close - close[1]), longLength), shortLength)
plot(tsi, "TSI", color=color.blue)`,
        inputSchema: [
            {
                name: 'longLength',
                type: 'int',
                default: 25,
                min: 1,
                max: 100
            },
            {
                name: 'shortLength',
                type: 'int',
                default: 13,
                min: 1,
                max: 50
            }
        ],
        outputConfig: [
            {
                name: 'tsi',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'vortex',
        name: 'Vortex Indicator',
        category: 'oscillator',
        description: 'Vortex Indicator - определяет начало тренда через положительные и отрицательные вихревые движения',
        pineCode: `//@version=5
indicator("Vortex Indicator", overlay=false)
length = input.int(14, "Length")
[plusVI, minusVI] = ta.vortex(high, low, close, length)
plot(plusVI, "+VI", color=color.green)
plot(minusVI, "-VI", color=color.red)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'plusVI',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 'minusVI',
                type: 'line',
                color: '#EF5350'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'aroon',
        name: 'Aroon',
        category: 'oscillator',
        description: 'Aroon - определяет силу тренда и его направление через время с последнего максимума/минимума',
        pineCode: `//@version=5
indicator("Aroon", overlay=false)
length = input.int(14, "Length")
[aroonUp, aroonDown] = ta.aroon(high, low, length)
oscillator = aroonUp - aroonDown
plot(aroonUp, "Aroon Up", color=color.green)
plot(aroonDown, "Aroon Down", color=color.red)
plot(oscillator, "Oscillator", style=plot.style_histogram, color=color.blue)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'aroon_up',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 'aroon_down',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 'oscillator',
                type: 'histogram',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-volatility.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Volatility Indicators
 * 
 * Bollinger Bands, ATR, Keltner, Donchian, Standard Deviation, etc.
 */ __turbopack_context__.s([
    "VOLATILITY_INDICATORS",
    ()=>VOLATILITY_INDICATORS
]);
const VOLATILITY_INDICATORS = [
    {
        id: 'bb',
        name: 'Bollinger Bands',
        category: 'volatility',
        description: 'Bollinger Bands показывают волатильность и потенциальные развороты',
        pineCode: `//@version=5
indicator("Bollinger Bands", overlay=true)
length = input.int(20, "Length", minval=1)
mult = input.float(2.0, "Multiplier", minval=0.1, step=0.1)
src = close
basis = ta.sma(src, length)
dev = mult * ta.stdev(src, length)
upper = basis + dev
lower = basis - dev
plot(basis, "Basis", color=color.orange)
p1 = plot(upper, "Upper", color=color.blue)
p2 = plot(lower, "Lower", color=color.blue)
fill(p1, p2, color=color.blue, transp=90)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            },
            {
                name: 'mult',
                type: 'float',
                default: 2.0,
                min: 0.1,
                max: 5.0
            }
        ],
        outputConfig: [
            {
                name: 'upper',
                type: 'line',
                color: '#2962FF'
            },
            {
                name: 'middle',
                type: 'line',
                color: '#FF6D00'
            },
            {
                name: 'lower',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'atr',
        name: 'Average True Range',
        category: 'volatility',
        description: 'ATR измеряет волатильность рынка',
        pineCode: `//@version=5
indicator("ATR", overlay=false)
length = input.int(14, "Length", minval=1)
atr = ta.atr(length)
plot(atr, "ATR", color=color.orange)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'atr',
                type: 'line',
                color: '#FF6D00'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'true_range',
        name: 'True Range',
        category: 'volatility',
        description: 'True Range - истинный диапазон, измеряет волатильность одного периода с учётом гэпов',
        pineCode: `//@version=5
indicator("True Range", overlay=false)
tr = ta.tr
plot(tr, "TR", color=color.orange)`,
        inputSchema: [],
        outputConfig: [
            {
                name: 'true_range',
                type: 'line',
                color: '#FF6D00'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'donchian',
        name: 'Donchian Channels',
        category: 'volatility',
        description: 'Donchian Channels - канал из максимума и минимума за период, показывает границы ценового диапазона',
        pineCode: `//@version=5
indicator("Donchian Channels", overlay=true)
length = input.int(20, "Length")
upper = ta.highest(high, length)
lower = ta.lowest(low, length)
middle = (upper + lower) / 2
plot(upper, "Upper", color=color.blue)
plot(middle, "Middle", color=color.orange)
plot(lower, "Lower", color=color.blue)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'upper',
                type: 'line',
                color: '#2962FF'
            },
            {
                name: 'middle',
                type: 'line',
                color: '#FF6D00'
            },
            {
                name: 'lower',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'stddev',
        name: 'Standard Deviation',
        category: 'volatility',
        description: 'Standard Deviation - стандартное отклонение цены, измеряет разброс цен относительно средней',
        pineCode: `//@version=5
indicator("Standard Deviation", overlay=false)
length = input.int(20, "Length")
std = ta.stdev(close, length)
plot(std, "StdDev", color=color.purple)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'stddev',
                type: 'line',
                color: '#9C27B0'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'hist_vol',
        name: 'Historical Volatility',
        category: 'volatility',
        description: 'Historical Volatility - историческая волатильность, годовое стандартное отклонение доходности',
        pineCode: `//@version=5
indicator("Historical Volatility", overlay=false)
length = input.int(20, "Length")
annualize = input.bool(true, "Annualize")
returns = ta.log(close / close[1])
std = ta.stdev(returns, length)
hv = annualize ? std * math.sqrt(252) * 100 : std * 100
plot(hv, "HV", color=color.teal)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            },
            {
                name: 'annualize',
                type: 'bool',
                default: true
            }
        ],
        outputConfig: [
            {
                name: 'hist_vol',
                type: 'line',
                color: '#009688'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'natr',
        name: 'Normalized ATR',
        category: 'volatility',
        description: 'NATR - нормализованный ATR в процентах от цены, позволяет сравнивать волатильность разных активов',
        pineCode: `//@version=5
indicator("NATR", overlay=false)
length = input.int(14, "Length")
natr = ta.atr(length) / close * 100
plot(natr, "NATR", color=color.orange)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'natr',
                type: 'line',
                color: '#FF6D00'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'psar',
        name: 'Parabolic SAR',
        category: 'volatility',
        description: 'Parabolic SAR - Stop And Reverse, показывает уровни стоп-лосс и направление тренда',
        pineCode: `//@version=5
indicator("Parabolic SAR", overlay=true)
start = input.float(0.02, "Start")
increment = input.float(0.02, "Increment")
maximum = input.float(0.2, "Maximum")
sar = ta.sar(start, increment, maximum)
plot(sar, "SAR", style=plot.style_circles, color=color.red)`,
        inputSchema: [
            {
                name: 'start',
                type: 'float',
                default: 0.02,
                min: 0.001,
                max: 0.1
            },
            {
                name: 'increment',
                type: 'float',
                default: 0.02,
                min: 0.001,
                max: 0.1
            },
            {
                name: 'maximum',
                type: 'float',
                default: 0.2,
                min: 0.01,
                max: 0.5
            }
        ],
        outputConfig: [
            {
                name: 'psar',
                type: 'line',
                color: '#EF5350'
            }
        ],
        overlay: true,
        author: 'CITARION'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-volume.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Volume Indicators
 * 
 * Volume SMA, OBV, CMF, ADL, Volume Oscillator, EMV
 */ __turbopack_context__.s([
    "VOLUME_INDICATORS",
    ()=>VOLUME_INDICATORS
]);
const VOLUME_INDICATORS = [
    {
        id: 'vol_sma',
        name: 'Volume SMA',
        category: 'volume',
        description: 'SMA объёма показывает средний объём торгов',
        pineCode: `//@version=5
indicator("Volume SMA", overlay=false)
length = input.int(20, "Length", minval=1)
vol = volume
volSMA = ta.sma(vol, length)
plot(vol, "Volume", style=plot.style_columns, color=color.new(color.blue, 50))
plot(volSMA, "Volume SMA", color=color.orange)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'volume',
                type: 'histogram',
                color: '#2962FF'
            },
            {
                name: 'volSMA',
                type: 'line',
                color: '#FF6D00'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'obv',
        name: 'On-Balance Volume',
        category: 'volume',
        description: 'OBV - кумулятивный индикатор объёма, добавляет объём при росте цены и вычитает при падении',
        pineCode: `//@version=5
indicator("OBV", overlay=false)
obv = ta.obv
plot(obv, "OBV", color=color.blue)`,
        inputSchema: [],
        outputConfig: [
            {
                name: 'obv',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'cmf',
        name: 'Chaikin Money Flow',
        category: 'volume',
        description: 'CMF - индикатор денежного потока Чайкина, измеряет давление покупки/продажи на основе объёма',
        pineCode: `//@version=5
indicator("CMF", overlay=false)
length = input.int(20, "Length")
cmf = ta.cmf(close, high, low, volume, length)
plot(cmf, "CMF", color=color.green)
hline(0, "Zero", color=color.gray)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 20,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'cmf',
                type: 'line',
                color: '#26A69A'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'adl',
        name: 'Accumulation/Distribution Line',
        category: 'volume',
        description: 'ADL - линия накопления/распределения, кумулятивный индикатор на основе позиции закрытия в диапазоне',
        pineCode: `//@version=5
indicator("ADL", overlay=false)
ad = ta.ad
plot(ad, "ADL", color=color.blue)`,
        inputSchema: [],
        outputConfig: [
            {
                name: 'adl',
                type: 'line',
                color: '#2962FF'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'vol_osc',
        name: 'Volume Oscillator',
        category: 'volume',
        description: 'Volume Oscillator - разница между двумя MA объёма, показывает тренд объёма',
        pineCode: `//@version=5
indicator("Volume Oscillator", overlay=false)
fastLength = input.int(5, "Fast Length")
slowLength = input.int(10, "Slow Length")
volOsc = ta.sma(volume, fastLength) - ta.sma(volume, slowLength)
plot(volOsc, "Volume Osc", style=plot.style_histogram, color=volOsc >= 0 ? color.green : color.red)`,
        inputSchema: [
            {
                name: 'fastLength',
                type: 'int',
                default: 5,
                min: 1,
                max: 100
            },
            {
                name: 'slowLength',
                type: 'int',
                default: 10,
                min: 1,
                max: 200
            }
        ],
        outputConfig: [
            {
                name: 'vol_osc',
                type: 'histogram',
                color: '#26A69A'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'emv',
        name: 'Ease of Movement',
        category: 'volume',
        description: 'EMV - индикатор лёгкости движения, показывает связь между ценой и объёмом',
        pineCode: `//@version=5
indicator("Ease of Movement", overlay=false)
length = input.int(14, "Length")
divisor = input.int(10000, "Divisor")
emv = ta.emv(close, high, low, volume, divisor)
plot(ta.sma(emv, length), "EMV", color=color.teal)
hline(0, "Zero", color=color.gray)`,
        inputSchema: [
            {
                name: 'length',
                type: 'int',
                default: 14,
                min: 1,
                max: 100
            },
            {
                name: 'divisor',
                type: 'int',
                default: 10000,
                min: 100,
                max: 100000
            }
        ],
        outputConfig: [
            {
                name: 'emv',
                type: 'line',
                color: '#009688'
            }
        ],
        overlay: false,
        author: 'CITARION'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-pivot.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Pivot Point Indicators
 * 
 * Standard, Fibonacci, Camarilla, Woodie, Demark Pivot Points
 */ __turbopack_context__.s([
    "PIVOT_INDICATORS",
    ()=>PIVOT_INDICATORS
]);
const PIVOT_INDICATORS = [
    {
        id: 'pivot_standard',
        name: 'Pivot Points (Standard)',
        category: 'pivot',
        description: 'Standard Floor Pivot Points - наиболее распространённый тип пивотов на основе HLC предыдущего периода',
        pineCode: `//@version=5
indicator("Pivot Points Standard", overlay=true)
// Standard Pivot Points
// PP = (High + Low + Close) / 3
// R1 = 2*PP - Low, S1 = 2*PP - High
// R2 = PP + (High - Low), S2 = PP - (High - Low)
// R3 = High + 2*(PP - Low), S3 = Low - 2*(High - PP)`,
        inputSchema: [
            {
                name: 'type',
                type: 'string',
                default: 'standard',
                options: [
                    'standard',
                    'fibonacci',
                    'camarilla',
                    'woodie',
                    'demark'
                ]
            },
            {
                name: 'useWeekly',
                type: 'bool',
                default: false
            },
            {
                name: 'useMonthly',
                type: 'bool',
                default: false
            }
        ],
        outputConfig: [
            {
                name: 'pivot',
                type: 'line',
                color: '#FFD700'
            },
            {
                name: 'r1',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 'r2',
                type: 'line',
                color: '#E91E63'
            },
            {
                name: 'r3',
                type: 'line',
                color: '#CE93D8'
            },
            {
                name: 's1',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 's2',
                type: 'line',
                color: '#66BB6A'
            },
            {
                name: 's3',
                type: 'line',
                color: '#A5D6A7'
            }
        ],
        overlay: true,
        author: 'ai-technicals'
    },
    {
        id: 'pivot_fibonacci',
        name: 'Pivot Points (Fibonacci)',
        category: 'pivot',
        description: 'Fibonacci Pivot Points - используют уровни Фибоначчи для расчёта поддержки и сопротивления',
        pineCode: `//@version=5
indicator("Pivot Points Fibonacci", overlay=true)
// Fibonacci Pivot Points
// PP = (High + Low + Close) / 3
// R1 = PP + 0.382*(High-Low), S1 = PP - 0.382*(High-Low)
// R2 = PP + 0.618*(High-Low), S2 = PP - 0.618*(High-Low)
// R3 = PP + 1.000*(High-Low), S3 = PP - 1.000*(High-Low)`,
        inputSchema: [
            {
                name: 'type',
                type: 'string',
                default: 'fibonacci',
                options: [
                    'standard',
                    'fibonacci',
                    'camarilla',
                    'woodie',
                    'demark'
                ]
            },
            {
                name: 'useWeekly',
                type: 'bool',
                default: false
            },
            {
                name: 'useMonthly',
                type: 'bool',
                default: false
            }
        ],
        outputConfig: [
            {
                name: 'pivot',
                type: 'line',
                color: '#FFD700'
            },
            {
                name: 'r1',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 'r2',
                type: 'line',
                color: '#E91E63'
            },
            {
                name: 'r3',
                type: 'line',
                color: '#CE93D8'
            },
            {
                name: 's1',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 's2',
                type: 'line',
                color: '#66BB6A'
            },
            {
                name: 's3',
                type: 'line',
                color: '#A5D6A7'
            }
        ],
        overlay: true,
        author: 'ai-technicals'
    },
    {
        id: 'pivot_camarilla',
        name: 'Pivot Points (Camarilla)',
        category: 'pivot',
        description: 'Camarilla Pivot Points - разработаны Ником Стоттом, используют особую формулу с фактором диапазона',
        pineCode: `//@version=5
indicator("Pivot Points Camarilla", overlay=true)
// Camarilla Pivot Points
// R1 = Close + (High-Low)*1.1/12
// S1 = Close - (High-Low)*1.1/12
// R4 = Close + (High-Low)*1.1/2
// S4 = Close - (High-Low)*1.1/2`,
        inputSchema: [
            {
                name: 'type',
                type: 'string',
                default: 'camarilla',
                options: [
                    'standard',
                    'fibonacci',
                    'camarilla',
                    'woodie',
                    'demark'
                ]
            },
            {
                name: 'useWeekly',
                type: 'bool',
                default: false
            },
            {
                name: 'useMonthly',
                type: 'bool',
                default: false
            }
        ],
        outputConfig: [
            {
                name: 'pivot',
                type: 'line',
                color: '#FFD700'
            },
            {
                name: 'r1',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 'r2',
                type: 'line',
                color: '#E91E63'
            },
            {
                name: 'r3',
                type: 'line',
                color: '#CE93D8'
            },
            {
                name: 'r4',
                type: 'line',
                color: '#AB47BC'
            },
            {
                name: 's1',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 's2',
                type: 'line',
                color: '#66BB6A'
            },
            {
                name: 's3',
                type: 'line',
                color: '#A5D6A7'
            },
            {
                name: 's4',
                type: 'line',
                color: '#81C784'
            }
        ],
        overlay: true,
        author: 'ai-technicals'
    },
    {
        id: 'pivot_woodie',
        name: 'Pivot Points (Woodie)',
        category: 'pivot',
        description: 'Woodie Pivot Points - придают больший вес цене закрытия в расчётах',
        pineCode: `//@version=5
indicator("Pivot Points Woodie", overlay=true)
// Woodie Pivot Points
// PP = (High + Low + 2*Close) / 4
// R1 = 2*PP - Low, S1 = 2*PP - High
// R2 = PP + High - Low, S2 = PP - High + Low`,
        inputSchema: [
            {
                name: 'type',
                type: 'string',
                default: 'woodie',
                options: [
                    'standard',
                    'fibonacci',
                    'camarilla',
                    'woodie',
                    'demark'
                ]
            },
            {
                name: 'useWeekly',
                type: 'bool',
                default: false
            },
            {
                name: 'useMonthly',
                type: 'bool',
                default: false
            }
        ],
        outputConfig: [
            {
                name: 'pivot',
                type: 'line',
                color: '#FFD700'
            },
            {
                name: 'r1',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 'r2',
                type: 'line',
                color: '#E91E63'
            },
            {
                name: 's1',
                type: 'line',
                color: '#26A69A'
            },
            {
                name: 's2',
                type: 'line',
                color: '#66BB6A'
            }
        ],
        overlay: true,
        author: 'ai-technicals'
    },
    {
        id: 'pivot_demark',
        name: 'Pivot Points (Demark)',
        category: 'pivot',
        description: 'Demark Pivot Points - используют формулу Тома Демарка с учётом отношения Open и Close',
        pineCode: `//@version=5
indicator("Pivot Points Demark", overlay=true)
// Demark Pivot Points
// If Close < Open: X = High + 2*Low + Close
// If Close > Open: X = 2*High + Low + Close
// If Close = Open: X = High + Low + 2*Close
// PP = X / 4
// R1 = X / 2 - Low, S1 = X / 2 - High`,
        inputSchema: [
            {
                name: 'type',
                type: 'string',
                default: 'demark',
                options: [
                    'standard',
                    'fibonacci',
                    'camarilla',
                    'woodie',
                    'demark'
                ]
            },
            {
                name: 'useWeekly',
                type: 'bool',
                default: false
            },
            {
                name: 'useMonthly',
                type: 'bool',
                default: false
            }
        ],
        outputConfig: [
            {
                name: 'pivot',
                type: 'line',
                color: '#FFD700'
            },
            {
                name: 'r1',
                type: 'line',
                color: '#EF5350'
            },
            {
                name: 's1',
                type: 'line',
                color: '#26A69A'
            }
        ],
        overlay: true,
        author: 'ai-technicals'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-depth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Depth Indicators
 *
 * Order book analysis indicators for market microstructure insights.
 * Ported from ai-technicals (https://github.com/sanzol-tech/ai-technicals)
 *
 * Indicators:
 * - DepthDelta: Bid/Ask volume imbalance histogram
 * - DepthMiddlePrice: Volume-weighted mid-price overlay
 * - DepthImbalance: Order book imbalance oscillator
 */ __turbopack_context__.s([
    "DEPTH_INDICATORS",
    ()=>DEPTH_INDICATORS,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getDepthIndicators",
    ()=>getDepthIndicators,
    "isDepthIndicator",
    ()=>isDepthIndicator
]);
const DEPTH_INDICATORS = [
    {
        id: 'depth_delta',
        name: 'Depth Delta',
        category: 'volume',
        subcategory: 'depth',
        description: 'Order book delta (bid volume - ask volume). Shows buy/sell pressure from order book depth. Positive = buy pressure, Negative = sell pressure.',
        pineCode: `
// Depth Delta Indicator
// Shows bid/ask volume imbalance from order book
//@version=5
indicator("Depth Delta", overlay=false, format.volume)
depth = input.int(20, "Depth Levels")
showCumulative = input.bool(false, "Show Cumulative")

// This requires order book data from exchange
// Placeholder for display - actual data from API
delta = close - open
color deltaColor = delta >= 0 ? color.new(#26A69A, 0) : color.new(#EF5350, 0)
plot(delta, "Delta", color=deltaColor, style=plot.style_columns)
`,
        inputSchema: [
            {
                name: 'levels',
                type: 'int',
                default: 20,
                min: 5,
                max: 100
            }
        ],
        outputConfig: [
            {
                name: 'delta',
                type: 'histogram',
                color: '#26A69A'
            }
        ],
        overlay: false,
        author: 'CITARION'
    },
    {
        id: 'depth_middle_price',
        name: 'Depth Mid Price',
        category: 'trend',
        subcategory: 'depth',
        description: 'Volume-weighted mid-price from order book. Shows the true market price considering order book imbalance. Compare with simple mid-price for market direction.',
        pineCode: `
// Depth Middle Price Indicator
// Shows volume-weighted vs simple mid-price
//@version=5
indicator("Depth Middle Price", overlay=true)
depth = input.int(20, "Depth Levels")
showSimple = input.bool(true, "Show Simple Mid")

// Volume-weighted mid calculation
vwap = ta.vwap(hlc3)
midPrice = (high + low) / 2

plot(vwap, "Weighted Mid", color=color.new(#00BCD4, 0), linewidth=2)
plot(showSimple ? midPrice : na, "Simple Mid", color=color.new(#FFD700, 0), linewidth=1)
`,
        inputSchema: [
            {
                name: 'levels',
                type: 'int',
                default: 20,
                min: 5,
                max: 100
            },
            {
                name: 'showSimple',
                type: 'bool',
                default: true
            }
        ],
        outputConfig: [
            {
                name: 'weighted_mid',
                type: 'line',
                color: '#00BCD4'
            },
            {
                name: 'simple_mid',
                type: 'line',
                color: '#FFD700'
            }
        ],
        overlay: true,
        author: 'CITARION'
    },
    {
        id: 'depth_imbalance',
        name: 'Depth Imbalance',
        category: 'oscillator',
        subcategory: 'depth',
        description: 'Order book imbalance oscillator (-1 to 1). Values near 1 indicate strong bid pressure (bullish), near -1 indicate ask pressure (bearish). Extreme readings often precede reversals.',
        pineCode: `
// Depth Imbalance Oscillator
// Shows order book imbalance as oscillator
//@version=5
indicator("Depth Imbalance", overlay=false)
depth = input.int(20, "Depth Levels")
overbought = input.float(0.5, "Overbought Level", minval=-1, maxval=1)
oversold = input.float(-0.5, "Oversold Level", minval=-1, maxval=1)

// Approximate from volume data
imbalance = (volume - ta.sma(volume, 20)) / ta.sma(volume, 20)
imbalance := math.max(-1, math.min(1, imbalance))

hline(0, "Zero", color=color.new(color.gray, 50))
hline(overbought, "Overbought", color=color.new(color.red, 50), linestyle=hline.style_dashed)
hline(oversold, "Oversold", color=color.new(color.green, 50), linestyle=hline.style_dashed)

color imbColor = imbalance >= 0 ? color.new(#9C27B0, 0) : color.new(#E91E63, 0)
plot(imbalance, "Imbalance", color=imbColor, linewidth=2)
`,
        inputSchema: [
            {
                name: 'levels',
                type: 'int',
                default: 20,
                min: 5,
                max: 100
            },
            {
                name: 'overbought',
                type: 'float',
                default: 0.5,
                min: 0,
                max: 1
            },
            {
                name: 'oversold',
                type: 'float',
                default: -0.5,
                min: -1,
                max: 0
            }
        ],
        outputConfig: [
            {
                name: 'imbalance',
                type: 'line',
                color: '#9C27B0'
            }
        ],
        overlay: false,
        author: 'CITARION'
    }
];
function getDepthIndicators() {
    return DEPTH_INDICATORS;
}
function isDepthIndicator(id) {
    return DEPTH_INDICATORS.some((ind)=>ind.id === id);
}
const __TURBOPACK__default__export__ = DEPTH_INDICATORS;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin-index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Built-in Indicators - Main Export
 *
 * Aggregates all indicator categories into a single export
 */ __turbopack_context__.s([
    "BUILTIN_INDICATORS",
    ()=>BUILTIN_INDICATORS,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getIndicatorById",
    ()=>getIndicatorById,
    "getIndicatorCategories",
    ()=>getIndicatorCategories,
    "getIndicatorsByCategory",
    ()=>getIndicatorsByCategory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$moving$2d$averages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-moving-averages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$oscillators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-oscillators.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$volatility$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-volatility.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$volume$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-volume.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$pivot$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-pivot.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$depth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-depth.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
const BUILTIN_INDICATORS = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$moving$2d$averages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOVING_AVERAGE_INDICATORS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$oscillators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OSCILLATOR_INDICATORS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$volatility$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOLATILITY_INDICATORS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$volume$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOLUME_INDICATORS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$pivot$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PIVOT_INDICATORS"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$depth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPTH_INDICATORS"]
];
function getIndicatorsByCategory(category) {
    return BUILTIN_INDICATORS.filter((ind)=>ind.category === category);
}
function getIndicatorById(id) {
    return BUILTIN_INDICATORS.find((ind)=>ind.id === id);
}
function getIndicatorCategories() {
    return [
        ...new Set(BUILTIN_INDICATORS.map((ind)=>ind.category))
    ];
}
const __TURBOPACK__default__export__ = BUILTIN_INDICATORS;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/builtin.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
/**
 * Built-in Indicators Library
 * 
 * Re-exports from modular indicator files for backward compatibility.
 * 
 * @module builtin-indicators
 * @see builtin-moving-averages.ts - Moving average indicators
 * @see builtin-oscillators.ts - Oscillator indicators
 * @see builtin-volatility.ts - Volatility indicators
 * @see builtin-volume.ts - Volume indicators
 * @see builtin-pivot.ts - Pivot point indicators
 */ // Re-export everything from modular files
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$builtin$2d$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/indicators/builtin-index.ts [app-client] (ecmascript) <locals>");
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/pivot.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Pivot Points Indicators
 * Ported from ai-technicals (https://github.com/sanzol-tech/ai-technicals)
 *
 * Pivot Points are significant price levels used by traders to determine
 * potential support and resistance levels.
 *
 * Supported Types:
 * 1. Standard (Floor) - Most common, based on previous day's HLC
 * 2. Fibonacci - Uses Fibonacci retracements
 * 3. Camarilla - Developed by Nick Stott, uses different formula
 * 4. Woodie - Gives more weight to close price
 * 5. Demark - Created by Tom Demark, uses open price
 */ __turbopack_context__.s([
    "calculateAllPivotTypes",
    ()=>calculateAllPivotTypes,
    "calculateCurrentPivots",
    ()=>calculateCurrentPivots,
    "calculatePivotPoints",
    ()=>calculatePivotPoints,
    "findNearestLevel",
    ()=>findNearestLevel,
    "formatPivotPoints",
    ()=>formatPivotPoints
]);
// ==================== HELPER FUNCTIONS ====================
/**
 * Get period boundaries (daily, weekly, monthly)
 */ function getPeriodBoundaries(candles, useWeekly, useMonthly) {
    const periods = new Map();
    for(let i = 0; i < candles.length; i++){
        const candle = candles[i];
        const date = new Date(candle.time * 1000);
        let periodKey;
        if (useMonthly) {
            periodKey = date.getFullYear() * 100 + date.getMonth();
        } else if (useWeekly) {
            // Get week number
            const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
            const days = Math.floor((date.getTime() - firstDayOfYear.getTime()) / (24 * 60 * 60 * 1000));
            const weekNumber = Math.ceil((days + firstDayOfYear.getDay() + 1) / 7);
            periodKey = date.getFullYear() * 100 + weekNumber;
        } else {
            periodKey = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
        }
        const existing = periods.get(periodKey);
        if (existing) {
            existing.high = Math.max(existing.high, candle.high);
            existing.low = Math.min(existing.low, candle.low);
            existing.close = candle.close; // Last close of period
        } else {
            periods.set(periodKey, {
                high: candle.high,
                low: candle.low,
                close: candle.close,
                open: candle.open
            });
        }
    }
    return periods;
}
/**
 * Get previous period data for a given time
 */ function getPreviousPeriodData(time, periods, useWeekly, useMonthly) {
    const date = new Date(time * 1000);
    let currentPeriodKey;
    let prevPeriodKey;
    if (useMonthly) {
        currentPeriodKey = date.getFullYear() * 100 + date.getMonth();
        // Previous month
        const prevDate = new Date(date.getFullYear(), date.getMonth() - 1, 1);
        prevPeriodKey = prevDate.getFullYear() * 100 + prevDate.getMonth();
    } else if (useWeekly) {
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const days = Math.floor((date.getTime() - firstDayOfYear.getTime()) / (24 * 60 * 60 * 1000));
        const weekNumber = Math.ceil((days + firstDayOfYear.getDay() + 1) / 7);
        currentPeriodKey = date.getFullYear() * 100 + weekNumber;
        // Previous week
        prevPeriodKey = date.getFullYear() * 100 + weekNumber - 1;
    } else {
        currentPeriodKey = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
        // Previous day
        const prevDate = new Date(date.getTime() - 24 * 60 * 60 * 1000);
        prevPeriodKey = prevDate.getFullYear() * 10000 + (prevDate.getMonth() + 1) * 100 + prevDate.getDate();
    }
    return periods.get(prevPeriodKey) || null;
}
// ==================== PIVOT POINT CALCULATIONS ====================
/**
 * Standard (Floor) Pivot Points
 * Most commonly used by traders
 *
 * Pivot = (High + Low + Close) / 3
 * R1 = 2 * Pivot - Low
 * S1 = 2 * Pivot - High
 * R2 = Pivot + (High - Low)
 * S2 = Pivot - (High - Low)
 * R3 = High + 2 * (Pivot - Low)
 * S3 = Low - 2 * (High - Pivot)
 */ function calculateStandardPivot(high, low, close) {
    const pivot = (high + low + close) / 3;
    const r1 = 2 * pivot - low;
    const s1 = 2 * pivot - high;
    const r2 = pivot + (high - low);
    const s2 = pivot - (high - low);
    const r3 = high + 2 * (pivot - low);
    const s3 = low - 2 * (high - pivot);
    const r4 = r3 + (high - low);
    const s4 = s3 - (high - low);
    return {
        time: 0,
        pivot,
        r1,
        r2,
        r3,
        r4,
        s1,
        s2,
        s3,
        s4
    };
}
/**
 * Fibonacci Pivot Points
 * Uses Fibonacci retracements to calculate levels
 *
 * Pivot = (High + Low + Close) / 3
 * R1 = Pivot + 0.382 * (High - Low)
 * S1 = Pivot - 0.382 * (High - Low)
 * R2 = Pivot + 0.618 * (High - Low)
 * S2 = Pivot - 0.618 * (High - Low)
 * R3 = Pivot + 1.000 * (High - Low)
 * S3 = Pivot - 1.000 * (High - Low)
 */ function calculateFibonacciPivot(high, low, close) {
    const pivot = (high + low + close) / 3;
    const range = high - low;
    const r1 = pivot + 0.382 * range;
    const s1 = pivot - 0.382 * range;
    const r2 = pivot + 0.618 * range;
    const s2 = pivot - 0.618 * range;
    const r3 = pivot + 1.000 * range;
    const s3 = pivot - 1.000 * range;
    const r4 = pivot + 1.618 * range;
    const s4 = pivot - 1.618 * range;
    return {
        time: 0,
        pivot,
        r1,
        r2,
        r3,
        r4,
        s1,
        s2,
        s3,
        s4
    };
}
/**
 * Camarilla Pivot Points
 * Developed by Nick Stott, similar to Woodie but different formula
 * Uses a factor of the range to calculate levels
 *
 * R1 = Close + (High - Low) * 1.1 / 12
 * S1 = Close - (High - Low) * 1.1 / 12
 * R2 = Close + (High - Low) * 1.1 / 6
 * S2 = Close - (High - Low) * 1.1 / 6
 * R3 = Close + (High - Low) * 1.1 / 4
 * S3 = Close - (High - Low) * 1.1 / 4
 * R4 = Close + (High - Low) * 1.1 / 2
 * S4 = Close - (High - Low) * 1.1 / 2
 */ function calculateCamarillaPivot(high, low, close) {
    const range = high - low;
    const r1 = close + range * 1.1 / 12;
    const s1 = close - range * 1.1 / 12;
    const r2 = close + range * 1.1 / 6;
    const s2 = close - range * 1.1 / 6;
    const r3 = close + range * 1.1 / 4;
    const s3 = close - range * 1.1 / 4;
    const r4 = close + range * 1.1 / 2;
    const s4 = close - range * 1.1 / 2;
    // Camarilla doesn't use traditional pivot, use HLC/3
    const pivot = (high + low + close) / 3;
    return {
        time: 0,
        pivot,
        r1,
        r2,
        r3,
        r4,
        s1,
        s2,
        s3,
        s4
    };
}
/**
 * Woodie Pivot Points
 * Gives more weight to the closing price
 *
 * Pivot = (High + Low + 2 * Close) / 4
 * R1 = 2 * Pivot - Low
 * S1 = 2 * Pivot - High
 * R2 = Pivot + High - Low
 * S2 = Pivot - High + Low
 * R3 = High + 2 * (Pivot - Low)
 * S3 = Low - 2 * (High - Pivot)
 */ function calculateWoodiePivot(high, low, close) {
    const pivot = (high + low + 2 * close) / 4;
    const r1 = 2 * pivot - low;
    const s1 = 2 * pivot - high;
    const r2 = pivot + high - low;
    const s2 = pivot - high + low;
    const r3 = high + 2 * (pivot - low);
    const s3 = low - 2 * (high - pivot);
    const r4 = r3 + (high - low);
    const s4 = s3 - (high - low);
    return {
        time: 0,
        pivot,
        r1,
        r2,
        r3,
        r4,
        s1,
        s2,
        s3,
        s4
    };
}
/**
 * Demark Pivot Points
 * Created by Tom DeMark, uses open price to determine calculation
 *
 * If Close < Open: X = High + 2 * Low + Close
 * If Close > Open: X = 2 * High + Low + Close
 * If Close = Open: X = High + Low + 2 * Close
 *
 * Pivot = X / 4
 * R1 = X / 2 - Low
 * S1 = X / 2 - High
 */ function calculateDemarkPivot(high, low, close, open) {
    let x;
    if (close < open) {
        x = high + 2 * low + close;
    } else if (close > open) {
        x = 2 * high + low + close;
    } else {
        x = high + low + 2 * close;
    }
    const pivot = x / 4;
    const r1 = x / 2 - low;
    const s1 = x / 2 - high;
    // Demark only has R1 and S1, fill others with standard formula
    const r2 = pivot + (high - low);
    const s2 = pivot - (high - low);
    const r3 = r1 + (high - low);
    const s3 = s1 - (high - low);
    const r4 = r2 + (high - low);
    const s4 = s2 - (high - low);
    return {
        time: 0,
        pivot,
        r1,
        r2,
        r3,
        r4,
        s1,
        s2,
        s3,
        s4
    };
}
// ==================== MAIN CALCULATION FUNCTIONS ====================
/**
 * Calculate pivot points for a given type
 */ function calculatePivot(type, high, low, close, open) {
    switch(type){
        case 'fibonacci':
            return calculateFibonacciPivot(high, low, close);
        case 'camarilla':
            return calculateCamarillaPivot(high, low, close);
        case 'woodie':
            return calculateWoodiePivot(high, low, close);
        case 'demark':
            return calculateDemarkPivot(high, low, close, open);
        case 'standard':
        default:
            return calculateStandardPivot(high, low, close);
    }
}
function calculatePivotPoints(candles, config) {
    const type = config.type || 'standard';
    const useWeekly = config.useWeekly || false;
    const useMonthly = config.useMonthly || false;
    // Get period boundaries
    const periods = getPeriodBoundaries(candles, useWeekly, useMonthly);
    // Calculate pivot points for each candle
    const pivotData = [];
    const r1Data = [];
    const r2Data = [];
    const r3Data = [];
    const s1Data = [];
    const s2Data = [];
    const s3Data = [];
    for (const candle of candles){
        const prevPeriod = getPreviousPeriodData(candle.time, periods, useWeekly, useMonthly);
        if (prevPeriod) {
            const pivot = calculatePivot(type, prevPeriod.high, prevPeriod.low, prevPeriod.close, prevPeriod.open);
            pivotData.push(pivot.pivot);
            r1Data.push(pivot.r1);
            r2Data.push(pivot.r2);
            r3Data.push(pivot.r3);
            s1Data.push(pivot.s1);
            s2Data.push(pivot.s2);
            s3Data.push(pivot.s3);
        } else {
            pivotData.push(null);
            r1Data.push(null);
            r2Data.push(null);
            r3Data.push(null);
            s1Data.push(null);
            s2Data.push(null);
            s3Data.push(null);
        }
    }
    // Build line data
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: `pivot_${type}`,
        overlay: true,
        lines: [
            {
                name: 'pivot',
                data: buildLineData(pivotData),
                color: '#FFD700'
            },
            {
                name: 'r1',
                data: buildLineData(r1Data),
                color: '#EF5350'
            },
            {
                name: 'r2',
                data: buildLineData(r2Data),
                color: '#E91E63'
            },
            {
                name: 'r3',
                data: buildLineData(r3Data),
                color: '#CE93D8'
            },
            {
                name: 's1',
                data: buildLineData(s1Data),
                color: '#26A69A'
            },
            {
                name: 's2',
                data: buildLineData(s2Data),
                color: '#66BB6A'
            },
            {
                name: 's3',
                data: buildLineData(s3Data),
                color: '#A5D6A7'
            }
        ],
        histograms: []
    };
}
function calculateAllPivotTypes(candles, useWeekly = false, useMonthly = false) {
    const results = new Map();
    const types = [
        'standard',
        'fibonacci',
        'camarilla',
        'woodie',
        'demark'
    ];
    for (const type of types){
        results.set(type, calculatePivotPoints(candles, {
            type,
            useWeekly,
            useMonthly
        }));
    }
    return results;
}
function calculateCurrentPivots(high, low, close, open) {
    const results = new Map();
    const types = [
        'standard',
        'fibonacci',
        'camarilla',
        'woodie',
        'demark'
    ];
    for (const type of types){
        results.set(type, calculatePivot(type, high, low, close, open));
    }
    return results;
}
function formatPivotPoints(pivots) {
    let output = '=== Pivot Points ===\n\n';
    pivots.forEach((pivot, type)=>{
        output += `${type.toUpperCase()}:\n`;
        output += `  R3: ${pivot.r3.toFixed(2)}\n`;
        output += `  R2: ${pivot.r2.toFixed(2)}\n`;
        output += `  R1: ${pivot.r1.toFixed(2)}\n`;
        output += `  PP: ${pivot.pivot.toFixed(2)}\n`;
        output += `  S1: ${pivot.s1.toFixed(2)}\n`;
        output += `  S2: ${pivot.s2.toFixed(2)}\n`;
        output += `  S3: ${pivot.s3.toFixed(2)}\n\n`;
    });
    return output;
}
function findNearestLevel(price, pivot) {
    const levels = [
        {
            level: pivot.r3,
            type: 'resistance',
            name: 'R3'
        },
        {
            level: pivot.r2,
            type: 'resistance',
            name: 'R2'
        },
        {
            level: pivot.r1,
            type: 'resistance',
            name: 'R1'
        },
        {
            level: pivot.pivot,
            type: 'resistance',
            name: 'PP'
        },
        {
            level: pivot.s1,
            type: 'support',
            name: 'S1'
        },
        {
            level: pivot.s2,
            type: 'support',
            name: 'S2'
        },
        {
            level: pivot.s3,
            type: 'support',
            name: 'S3'
        }
    ];
    let nearest = levels[0];
    let minDistance = Math.abs(price - nearest.level);
    for (const l of levels){
        const distance = Math.abs(price - l.level);
        if (distance < minDistance) {
            minDistance = distance;
            nearest = l;
        }
    }
    return nearest;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/ichimoku.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Ichimoku Cloud (Ichimoku Kinko Hyo) Indicator
 * Ported from ai-technicals (https://github.com/sanzol-tech/ai-technicals)
 *
 * Ichimoku Cloud is a comprehensive indicator that defines support and resistance,
 * identifies trend direction, measures momentum, and provides trading signals.
 *
 * Components:
 * 1. Tenkan-sen (Conversion Line): (9-period high + 9-period low) / 2
 * 2. Kijun-sen (Base Line): (26-period high + 26-period low) / 2
 * 3. Senkou Span A (Leading Span A): (Tenkan + Kijun) / 2, plotted 26 periods ahead
 * 4. Senkou Span B (Leading Span B): (52-period high + 52-period low) / 2, plotted 26 periods ahead
 * 5. Chikou Span (Lagging Span): Close plotted 26 periods back
 *
 * The "cloud" (Kumo) is formed between Senkou Span A and B
 */ __turbopack_context__.s([
    "analyzeIchimokuMarket",
    ()=>analyzeIchimokuMarket,
    "calculateIchimoku",
    ()=>calculateIchimoku,
    "calculateIchimokuWithFuture",
    ()=>calculateIchimokuWithFuture,
    "detectIchimokuSignals",
    ()=>detectIchimokuSignals,
    "formatIchimoku",
    ()=>formatIchimoku,
    "getIchimokuAtCandle",
    ()=>getIchimokuAtCandle
]);
// ==================== HELPER FUNCTIONS ====================
/**
 * Calculate the midpoint between high and low over a period
 */ function calculateMidpoint(candles, period, offset = 0) {
    const result = new Array(candles.length).fill(null);
    for(let i = period - 1 + offset; i < candles.length; i++){
        let highestHigh = -Infinity;
        let lowestLow = Infinity;
        for(let j = i - period + 1; j <= i; j++){
            highestHigh = Math.max(highestHigh, candles[j].high);
            lowestLow = Math.min(lowestLow, candles[j].low);
        }
        result[i] = (highestHigh + lowestLow) / 2;
    }
    return result;
}
/**
 * Get highest high over period
 */ function getHighestHigh(candles, period, endIndex) {
    let highest = -Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        highest = Math.max(highest, candles[i].high);
    }
    return highest;
}
/**
 * Get lowest low over period
 */ function getLowestLow(candles, period, endIndex) {
    let lowest = Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        lowest = Math.min(lowest, candles[i].low);
    }
    return lowest;
}
// ==================== ICHIMOKU CALCULATIONS ====================
/**
 * Calculate Tenkan-sen (Conversion Line)
 * Formula: (9-period high + 9-period low) / 2
 */ function calculateTenkan(candles, period = 9) {
    return calculateMidpoint(candles, period);
}
/**
 * Calculate Kijun-sen (Base Line)
 * Formula: (26-period high + 26-period low) / 2
 */ function calculateKijun(candles, period = 26) {
    return calculateMidpoint(candles, period);
}
/**
 * Calculate Senkou Span A (Leading Span A)
 * Formula: (Tenkan + Kijun) / 2, displaced forward 26 periods
 */ function calculateSenkouA(tenkan, kijun, displacement = 26) {
    const result = new Array(tenkan.length).fill(null);
    for(let i = 0; i < tenkan.length; i++){
        if (tenkan[i] !== null && kijun[i] !== null) {
            // Senkou A is plotted displacement periods ahead
            const targetIndex = i + displacement;
            if (targetIndex < tenkan.length) {
                result[targetIndex] = (tenkan[i] + kijun[i]) / 2;
            } else {
                // Extend array for future values
                result[targetIndex] = (tenkan[i] + kijun[i]) / 2;
            }
        }
    }
    return result;
}
/**
 * Calculate Senkou Span B (Leading Span B)
 * Formula: (52-period high + 52-period low) / 2, displaced forward 26 periods
 */ function calculateSenkouB(candles, period = 52, displacement = 26) {
    const midpoint = calculateMidpoint(candles, period);
    const result = new Array(candles.length).fill(null);
    for(let i = 0; i < midpoint.length; i++){
        if (midpoint[i] !== null) {
            const targetIndex = i + displacement;
            if (targetIndex < candles.length) {
                result[targetIndex] = midpoint[i];
            } else {
                result[targetIndex] = midpoint[i];
            }
        }
    }
    return result;
}
/**
 * Calculate Chikou Span (Lagging Span)
 * Formula: Close displaced backward 26 periods
 */ function calculateChikou(candles, displacement = 26) {
    const result = new Array(candles.length).fill(null);
    for(let i = 0; i < candles.length - displacement; i++){
        // Chikou is the close plotted displacement periods back
        result[i] = candles[i + displacement].close;
    }
    return result;
}
function calculateIchimoku(candles, config = {}) {
    const tenkanPeriod = config.tenkanPeriod ?? 9;
    const kijunPeriod = config.kijunPeriod ?? 26;
    const senkouBPeriod = config.senkouBPeriod ?? 52;
    const displacement = config.displacement ?? 26;
    // Calculate components
    const tenkan = calculateTenkan(candles, tenkanPeriod);
    const kijun = calculateKijun(candles, kijunPeriod);
    const senkouA = calculateSenkouA(tenkan, kijun, displacement);
    const senkouB = calculateSenkouB(candles, senkouBPeriod, displacement);
    const chikou = calculateChikou(candles, displacement);
    // Build line data
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'ichimoku',
        overlay: true,
        lines: [
            {
                name: 'tenkan',
                data: buildLineData(tenkan),
                color: '#2962FF'
            },
            {
                name: 'kijun',
                data: buildLineData(kijun),
                color: '#FF6D00'
            },
            {
                name: 'senkouA',
                data: buildLineData(senkouA),
                color: '#26A69A'
            },
            {
                name: 'senkouB',
                data: buildLineData(senkouB),
                color: '#EF5350'
            },
            {
                name: 'chikou',
                data: buildLineData(chikou),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateIchimokuWithFuture(candles, config = {}) {
    const tenkanPeriod = config.tenkanPeriod ?? 9;
    const kijunPeriod = config.kijunPeriod ?? 26;
    const senkouBPeriod = config.senkouBPeriod ?? 52;
    const displacement = config.displacement ?? 26;
    const result = calculateIchimoku(candles, config);
    // Calculate future cloud (26 periods ahead)
    const futureCloud = [];
    // Get the last available values
    const lastCandle = candles[candles.length - 1];
    const lastTenkan = calculateMidpoint(candles.slice(-tenkanPeriod), tenkanPeriod)[tenkanPeriod - 1];
    const lastKijun = calculateMidpoint(candles.slice(-kijunPeriod), kijunPeriod)[kijunPeriod - 1];
    const lastSenkouB = calculateMidpoint(candles.slice(-senkouBPeriod), senkouBPeriod)[senkouBPeriod - 1];
    // Generate future timestamps (daily assumption)
    const lastTime = lastCandle.time;
    for(let i = 1; i <= displacement; i++){
        const futureTime = lastTime + i * 86400;
        const futureSenkouA = lastTenkan && lastKijun ? (lastTenkan + lastKijun) / 2 : null;
        const futureSenkouB = lastSenkouB;
        if (futureSenkouA && futureSenkouB) {
            futureCloud.push({
                time: futureTime,
                senkouA: futureSenkouA,
                senkouB: futureSenkouB
            });
        }
    }
    return {
        result,
        futureCloud
    };
}
function detectIchimokuSignals(candles, ichimokuData) {
    const signals = [];
    for(let i = 1; i < ichimokuData.length; i++){
        const current = ichimokuData[i];
        const previous = ichimokuData[i - 1];
        const price = candles[i].close;
        // Skip if data is incomplete
        if (!current.tenkan || !current.kijun || !current.senkouA || !current.senkouB) {
            continue;
        }
        // 1. TK Cross (Tenkan-Kijun Cross)
        if (previous.tenkan && previous.kijun) {
            if (previous.tenkan <= previous.kijun && current.tenkan > current.kijun) {
                // Bullish TK Cross
                const strength = price > current.senkouA && price > current.senkouB ? 'strong' : price < current.senkouA && price < current.senkouB ? 'weak' : 'neutral';
                signals.push({
                    type: 'tk_cross',
                    direction: 'bullish',
                    strength,
                    price,
                    time: current.time
                });
            } else if (previous.tenkan >= previous.kijun && current.tenkan < current.kijun) {
                // Bearish TK Cross
                const strength = price < current.senkouA && price < current.senkouB ? 'strong' : price > current.senkouA && price > current.senkouB ? 'weak' : 'neutral';
                signals.push({
                    type: 'tk_cross',
                    direction: 'bearish',
                    strength,
                    price,
                    time: current.time
                });
            }
        }
        // 2. Kumo Breakout
        const cloudTop = Math.max(current.senkouA, current.senkouB);
        const cloudBottom = Math.min(current.senkouA, current.senkouB);
        const prevCloudTop = previous.senkouA && previous.senkouB ? Math.max(previous.senkouA, previous.senkouB) : cloudTop;
        const prevCloudBottom = previous.senkouA && previous.senkouB ? Math.min(previous.senkouA, previous.senkouB) : cloudBottom;
        if (previous.senkouA && previous.senkouB) {
            // Bullish breakout: price was below cloud, now above
            if (candles[i - 1].close < prevCloudTop && price > cloudTop) {
                signals.push({
                    type: 'kumo_breakout',
                    direction: 'bullish',
                    strength: 'strong',
                    price,
                    time: current.time
                });
            }
            // Bearish breakout: price was above cloud, now below
            if (candles[i - 1].close > prevCloudBottom && price < cloudBottom) {
                signals.push({
                    type: 'kumo_breakout',
                    direction: 'bearish',
                    strength: 'strong',
                    price,
                    time: current.time
                });
            }
        }
        // 3. Chikou Cross (Chikou crosses price)
        if (current.chikou && previous.chikou && i >= 26) {
            const price26Ago = candles[i - 26].close;
            const prevPrice26Ago = candles[i - 27].close;
            if (previous.chikou <= prevPrice26Ago && current.chikou > price26Ago) {
                signals.push({
                    type: 'chikou_cross',
                    direction: 'bullish',
                    strength: 'neutral',
                    price,
                    time: current.time
                });
            } else if (previous.chikou >= prevPrice26Ago && current.chikou < price26Ago) {
                signals.push({
                    type: 'chikou_cross',
                    direction: 'bearish',
                    strength: 'neutral',
                    price,
                    time: current.time
                });
            }
        }
        // 4. Kijun Cross (Price crosses Kijun)
        if (previous.kijun) {
            if (candles[i - 1].close < previous.kijun && price > current.kijun) {
                const strength = price > current.senkouA && price > current.senkouB ? 'strong' : price < current.senkouA && price < current.senkouB ? 'weak' : 'neutral';
                signals.push({
                    type: 'kijun_cross',
                    direction: 'bullish',
                    strength,
                    price,
                    time: current.time
                });
            } else if (candles[i - 1].close > previous.kijun && price < current.kijun) {
                const strength = price < current.senkouA && price < current.senkouB ? 'strong' : price > current.senkouA && price > current.senkouB ? 'weak' : 'neutral';
                signals.push({
                    type: 'kijun_cross',
                    direction: 'bearish',
                    strength,
                    price,
                    time: current.time
                });
            }
        }
    }
    return signals;
}
function analyzeIchimokuMarket(price, ichimoku) {
    if (!ichimoku.tenkan || !ichimoku.kijun || !ichimoku.senkouA || !ichimoku.senkouB) {
        return {
            trend: 'neutral',
            cloudPosition: 'inside',
            signal: 'Insufficient data',
            recommendations: [
                'Wait for more data'
            ]
        };
    }
    const recommendations = [];
    const cloudTop = Math.max(ichimoku.senkouA, ichimoku.senkouB);
    const cloudBottom = Math.min(ichimoku.senkouA, ichimoku.senkouB);
    const cloudIsBullish = ichimoku.senkouA > ichimoku.senkouB;
    // Determine cloud position
    let cloudPosition;
    if (price > cloudTop) {
        cloudPosition = 'above';
    } else if (price < cloudBottom) {
        cloudPosition = 'below';
    } else {
        cloudPosition = 'inside';
    }
    // Determine trend
    let trend;
    const tkBullish = ichimoku.tenkan > ichimoku.kijun;
    const priceBullish = price > ichimoku.tenkan && price > ichimoku.kijun;
    if (cloudPosition === 'above' && tkBullish && priceBullish) {
        trend = 'bullish';
        recommendations.push('Strong bullish trend - consider long positions');
    } else if (cloudPosition === 'below' && !tkBullish && !priceBullish) {
        trend = 'bearish';
        recommendations.push('Strong bearish trend - consider short positions');
    } else {
        trend = 'neutral';
        recommendations.push('Mixed signals - wait for confirmation');
    }
    // Generate signal
    let signal = '';
    if (cloudPosition === 'above') {
        signal = cloudIsBullish ? 'Bullish cloud support' : 'Resistance from bearish cloud top';
    } else if (cloudPosition === 'below') {
        signal = cloudIsBullish ? 'Support from bullish cloud bottom' : 'Bearish cloud resistance';
    } else {
        signal = cloudIsBullish ? 'Inside bullish cloud - consolidation' : 'Inside bearish cloud - danger zone';
    }
    // Add TK cross signal
    if (ichimoku.tenkan > ichimoku.kijun) {
        recommendations.push('TK bullish cross - momentum up');
    } else if (ichimoku.tenkan < ichimoku.kijun) {
        recommendations.push('TK bearish cross - momentum down');
    }
    // Add support/resistance levels
    recommendations.push(`Kijun support/resistance: ${ichimoku.kijun.toFixed(2)}`);
    return {
        trend,
        cloudPosition,
        signal,
        recommendations
    };
}
function getIchimokuAtCandle(candles, index, config = {}) {
    if (index < 0 || index >= candles.length) return null;
    const tenkanPeriod = config.tenkanPeriod ?? 9;
    const kijunPeriod = config.kijunPeriod ?? 26;
    const senkouBPeriod = config.senkouBPeriod ?? 52;
    const displacement = config.displacement ?? 26;
    // Calculate Tenkan
    let tenkan = null;
    if (index >= tenkanPeriod - 1) {
        const high = getHighestHigh(candles, tenkanPeriod, index);
        const low = getLowestLow(candles, tenkanPeriod, index);
        tenkan = (high + low) / 2;
    }
    // Calculate Kijun
    let kijun = null;
    if (index >= kijunPeriod - 1) {
        const high = getHighestHigh(candles, kijunPeriod, index);
        const low = getLowestLow(candles, kijunPeriod, index);
        kijun = (high + low) / 2;
    }
    // Calculate Senkou A (current index but this will be displayed displacement periods ahead)
    let senkouA = null;
    if (tenkan && kijun) {
        senkouA = (tenkan + kijun) / 2;
    }
    // Calculate Senkou B
    let senkouB = null;
    if (index >= senkouBPeriod - 1) {
        const high = getHighestHigh(candles, senkouBPeriod, index);
        const low = getLowestLow(candles, senkouBPeriod, index);
        senkouB = (high + low) / 2;
    }
    // Calculate Chikou (close displaced backward)
    let chikou = null;
    if (index + displacement < candles.length) {
        chikou = candles[index + displacement].close;
    }
    return {
        time: candles[index].time,
        tenkan,
        kijun,
        senkouA,
        senkouB,
        chikou
    };
}
function formatIchimoku(ichimoku) {
    const format = (value)=>value !== null ? value.toFixed(2) : 'N/A';
    return `Ichimoku Cloud:
  Tenkan-sen (Conversion): ${format(ichimoku.tenkan)}
  Kijun-sen (Base):        ${format(ichimoku.kijun)}
  Senkou Span A:           ${format(ichimoku.senkouA)}
  Senkou Span B:           ${format(ichimoku.senkouB)}
  Chikou Span (Lagging):   ${format(ichimoku.chikou)}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/fractals.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Williams Fractals Indicator
 * Ported from ai-technicals (https://github.com/sanzol-tech/ai-technicals)
 *
 * Williams Fractals are reversal patterns that identify potential turning points
 * in price action. A fractal is a series of at least 5 consecutive bars where
 * the middle bar has the highest high (bearish fractal) or lowest low (bullish fractal).
 *
 * Bullish Fractal: Low is lower than the 2 lows on each side
 * Bearish Fractal: High is higher than the 2 highs on each side
 */ __turbopack_context__.s([
    "calculateFractals",
    ()=>calculateFractals,
    "detectFractalSignals",
    ()=>detectFractalSignals,
    "detectFractals",
    ()=>detectFractals,
    "findNearestFractalLevels",
    ()=>findNearestFractalLevels,
    "formatFractals",
    ()=>formatFractals,
    "getFractalLevels",
    ()=>getFractalLevels,
    "isFractalValid",
    ()=>isFractalValid
]);
// ==================== FRACTAL DETECTION ====================
/**
 * Check if a candle is a bullish fractal (lowest low surrounded by higher lows)
 * A bullish fractal has the lowest low in the middle of the pattern
 *
 * Pattern: H L H L (lowest) L H L H
 *                ^ Fractal Low
 */ function isBullishFractal(candles, index, period = 2) {
    // Need enough candles on each side
    if (index < period || index >= candles.length - period) {
        return false;
    }
    const middleLow = candles[index].low;
    // Check if the middle candle has the lowest low
    for(let i = 1; i <= period; i++){
        // Left side: lows should be higher
        if (candles[index - i].low <= middleLow) {
            return false;
        }
        // Right side: lows should be higher
        if (candles[index + i].low <= middleLow) {
            return false;
        }
    }
    return true;
}
/**
 * Check if a candle is a bearish fractal (highest high surrounded by lower highs)
 * A bearish fractal has the highest high in the middle of the pattern
 *
 * Pattern: L H L H (highest) H L H L
 *                 ^ Fractal High
 */ function isBearishFractal(candles, index, period = 2) {
    // Need enough candles on each side
    if (index < period || index >= candles.length - period) {
        return false;
    }
    const middleHigh = candles[index].high;
    // Check if the middle candle has the highest high
    for(let i = 1; i <= period; i++){
        // Left side: highs should be lower
        if (candles[index - i].high >= middleHigh) {
            return false;
        }
        // Right side: highs should be lower
        if (candles[index + i].high >= middleHigh) {
            return false;
        }
    }
    return true;
}
function detectFractals(candles, config = {}) {
    const period = config.period ?? 2;
    const showBullish = config.showBullish ?? true;
    const showBearish = config.showBearish ?? true;
    const bullishFractals = [];
    const bearishFractals = [];
    // Start from 'period' and end at length - period
    // This ensures we have enough bars on each side
    for(let i = period; i < candles.length - period; i++){
        if (showBullish && isBullishFractal(candles, i, period)) {
            bullishFractals.push({
                time: candles[i].time,
                price: candles[i].low,
                type: 'bullish',
                index: i
            });
        }
        if (showBearish && isBearishFractal(candles, i, period)) {
            bearishFractals.push({
                time: candles[i].time,
                price: candles[i].high,
                type: 'bearish',
                index: i
            });
        }
    }
    // Get last fractals
    const lastBullish = bullishFractals.length > 0 ? bullishFractals[bullishFractals.length - 1] : null;
    const lastBearish = bearishFractals.length > 0 ? bearishFractals[bearishFractals.length - 1] : null;
    // Extract support and resistance levels from recent fractals
    const supportLevels = bullishFractals.slice(-5).map((f)=>f.price);
    const resistanceLevels = bearishFractals.slice(-5).map((f)=>f.price);
    return {
        bullishFractals,
        bearishFractals,
        lastBullish,
        lastBearish,
        supportLevels,
        resistanceLevels
    };
}
function calculateFractals(candles, config = {}) {
    const period = config.period ?? 2;
    const showBullish = config.showBullish ?? true;
    const showBearish = config.showBearish ?? true;
    const bullishValues = new Array(candles.length).fill(null);
    const bearishValues = new Array(candles.length).fill(null);
    // Detect fractals
    // Note: Fractals are confirmed 'period' bars after the actual candle
    // So we mark the fractal at its actual position, not the confirmation position
    for(let i = period; i < candles.length - period; i++){
        if (showBullish && isBullishFractal(candles, i, period)) {
            bullishValues[i] = candles[i].low;
        }
        if (showBearish && isBearishFractal(candles, i, period)) {
            bearishValues[i] = candles[i].high;
        }
    }
    // Build line data for chart markers
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'fractals',
        overlay: true,
        lines: [
            {
                name: 'bullish',
                data: buildLineData(bullishValues),
                color: '#26A69A'
            },
            {
                name: 'bearish',
                data: buildLineData(bearishValues),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function detectFractalSignals(candles, config = {}) {
    const period = config.period ?? 2;
    const signals = [];
    const analysis = detectFractals(candles, config);
    // Track broken fractals
    const brokenBullish = new Set();
    const brokenBearish = new Set();
    for(let i = period + 1; i < candles.length; i++){
        const currentCandle = candles[i];
        // Check for bullish fractal break (price breaks above bearish fractal = buy signal)
        for (const fractal of analysis.bearishFractals){
            if (fractal.index < i && !brokenBearish.has(fractal.index)) {
                if (currentCandle.close > fractal.price) {
                    // Bearish fractal broken to the upside = bullish signal
                    const distance = fractal.index;
                    const recency = i - distance;
                    const strength = recency <= 5 ? 'strong' : recency <= 15 ? 'moderate' : 'weak';
                    signals.push({
                        time: currentCandle.time,
                        type: 'bullish',
                        price: fractal.price,
                        strength,
                        confirmed: true
                    });
                    brokenBearish.add(fractal.index);
                }
            }
        }
        // Check for bearish fractal break (price breaks below bullish fractal = sell signal)
        for (const fractal of analysis.bullishFractals){
            if (fractal.index < i && !brokenBullish.has(fractal.index)) {
                if (currentCandle.close < fractal.price) {
                    // Bullish fractal broken to the downside = bearish signal
                    const distance = fractal.index;
                    const recency = i - distance;
                    const strength = recency <= 5 ? 'strong' : recency <= 15 ? 'moderate' : 'weak';
                    signals.push({
                        time: currentCandle.time,
                        type: 'bearish',
                        price: fractal.price,
                        strength,
                        confirmed: true
                    });
                    brokenBullish.add(fractal.index);
                }
            }
        }
    }
    return signals;
}
function getFractalLevels(candles, config = {}) {
    const analysis = detectFractals(candles, config);
    // Group fractals by proximity (within 1% of each other)
    const groupLevel = (price)=>{
        return Math.round(price * 100) / 100;
    };
    const supportMap = new Map();
    const resistanceMap = new Map();
    // Group bullish fractals (support)
    for (const fractal of analysis.bullishFractals){
        const level = groupLevel(fractal.price);
        const existing = supportMap.get(level);
        if (existing) {
            existing.count++;
        } else {
            supportMap.set(level, {
                price: fractal.price,
                count: 1
            });
        }
    }
    // Group bearish fractals (resistance)
    for (const fractal of analysis.bearishFractals){
        const level = groupLevel(fractal.price);
        const existing = resistanceMap.get(level);
        if (existing) {
            existing.count++;
        } else {
            resistanceMap.set(level, {
                price: fractal.price,
                count: 1
            });
        }
    }
    // Convert to arrays and sort by strength
    const supports = Array.from(supportMap.values()).map((s)=>({
            price: s.price,
            strength: s.price,
            touches: s.count
        })).sort((a, b)=>b.touches - a.touches);
    const resistances = Array.from(resistanceMap.values()).map((r)=>({
            price: r.price,
            strength: r.price,
            touches: r.count
        })).sort((a, b)=>b.touches - a.touches);
    return {
        supports,
        resistances
    };
}
function findNearestFractalLevels(candles, currentPrice, config = {}) {
    const analysis = detectFractals(candles, config);
    let nearestSupport = null;
    let nearestResistance = null;
    // Find nearest support (below current price)
    for (const fractal of analysis.bullishFractals){
        if (fractal.price < currentPrice) {
            const distance = currentPrice - fractal.price;
            if (!nearestSupport || distance < nearestSupport.distance) {
                nearestSupport = {
                    price: fractal.price,
                    distance
                };
            }
        }
    }
    // Find nearest resistance (above current price)
    for (const fractal of analysis.bearishFractals){
        if (fractal.price > currentPrice) {
            const distance = fractal.price - currentPrice;
            if (!nearestResistance || distance < nearestResistance.distance) {
                nearestResistance = {
                    price: fractal.price,
                    distance
                };
            }
        }
    }
    return {
        nearestSupport,
        nearestResistance
    };
}
function formatFractals(analysis) {
    let output = '=== Williams Fractals Analysis ===\n\n';
    output += `Total Bullish Fractals: ${analysis.bullishFractals.length}\n`;
    output += `Total Bearish Fractals: ${analysis.bearishFractals.length}\n\n`;
    if (analysis.lastBullish) {
        output += `Last Bullish Fractal:\n`;
        output += `  Price: ${analysis.lastBullish.price.toFixed(2)}\n`;
        output += `  Time: ${analysis.lastBullish.time}\n\n`;
    }
    if (analysis.lastBearish) {
        output += `Last Bearish Fractal:\n`;
        output += `  Price: ${analysis.lastBearish.price.toFixed(2)}\n`;
        output += `  Time: ${analysis.lastBearish.time}\n\n`;
    }
    if (analysis.supportLevels.length > 0) {
        output += 'Support Levels (Bullish Fractals):\n';
        for (const level of analysis.supportLevels){
            output += `  - ${level.toFixed(2)}\n`;
        }
        output += '\n';
    }
    if (analysis.resistanceLevels.length > 0) {
        output += 'Resistance Levels (Bearish Fractals):\n';
        for (const level of analysis.resistanceLevels){
            output += `  - ${level.toFixed(2)}\n`;
        }
    }
    return output;
}
function isFractalValid(fractal, candles, fractalIndex) {
    // A fractal is valid if price hasn't broken through it
    for(let i = fractalIndex + 1; i < candles.length; i++){
        if (fractal.type === 'bullish') {
            // Bullish fractal is broken if price goes below it
            if (candles[i].low < fractal.price) {
                return false;
            }
        } else {
            // Bearish fractal is broken if price goes above it
            if (candles[i].high > fractal.price) {
                return false;
            }
        }
    }
    return true;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/ta4j-port.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Ta4j Ported Indicators
 *
 * Indicators ported from Ta4j (https://github.com/ta4j/ta4j) - 
 * Java library with 200+ technical indicators.
 *
 * Implemented indicators:
 * 1. SuperTrend - Popular trend-following indicator
 * 2. VWAP - Volume Weighted Average Price
 * 3. Heikin-Ashi - Smoothed candlestick technique
 * 4. Renko - Brick-based price movement
 * 5. Keltner Channel - ATR-based volatility channel
 * 6. Mass Index - Reversal detection indicator
 */ __turbopack_context__.s([
    "calculateHeikinAshi",
    ()=>calculateHeikinAshi,
    "calculateHeikinAshiIndicator",
    ()=>calculateHeikinAshiIndicator,
    "calculateKeltnerChannel",
    ()=>calculateKeltnerChannel,
    "calculateMassIndex",
    ()=>calculateMassIndex,
    "calculateRenko",
    ()=>calculateRenko,
    "calculateRenkoIndicator",
    ()=>calculateRenkoIndicator,
    "calculateRollingVWAP",
    ()=>calculateRollingVWAP,
    "calculateSuperTrend",
    ()=>calculateSuperTrend,
    "calculateVWAP",
    ()=>calculateVWAP,
    "getHeikinAshiSignals",
    ()=>getHeikinAshiSignals,
    "getKeltnerChannelAnalysis",
    ()=>getKeltnerChannelAnalysis,
    "getKeltnerChannelSignals",
    ()=>getKeltnerChannelSignals,
    "getMassIndexWithSignals",
    ()=>getMassIndexWithSignals,
    "getSuperTrendWithDirection",
    ()=>getSuperTrendWithDirection
]);
// ==================== HELPER FUNCTIONS ====================
/**
 * Calculate EMA
 */ function ema(data, period) {
    const result = new Array(data.length).fill(null);
    if (data.length < period) return result;
    const multiplier = 2 / (period + 1);
    // First EMA is SMA
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += data[i];
    }
    result[period - 1] = sum / period;
    // Calculate EMA
    let prevEma = result[period - 1];
    for(let i = period; i < data.length; i++){
        const currentEma = (data[i] - prevEma) * multiplier + prevEma;
        result[i] = currentEma;
        prevEma = currentEma;
    }
    return result;
}
/**
 * Calculate ATR
 */ function atr(candles, period) {
    const result = new Array(candles.length).fill(null);
    const trValues = [];
    // Calculate True Range
    for(let i = 0; i < candles.length; i++){
        if (i === 0) {
            trValues.push(candles[i].high - candles[i].low);
        } else {
            const tr = Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - candles[i - 1].close), Math.abs(candles[i].low - candles[i - 1].close));
            trValues.push(tr);
        }
    }
    // Calculate ATR using Wilder's smoothing (like EMA)
    if (trValues.length < period) return result;
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += trValues[i];
    }
    result[period - 1] = sum / period;
    // Wilder's smoothing
    let prevAtr = result[period - 1];
    for(let i = period; i < trValues.length; i++){
        const currentAtr = (prevAtr * (period - 1) + trValues[i]) / period;
        result[i] = currentAtr;
        prevAtr = currentAtr;
    }
    return result;
}
/**
 * Calculate highest high over period
 */ function highestHigh(candles, period, endIndex) {
    let highest = -Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        highest = Math.max(highest, candles[i].high);
    }
    return highest;
}
/**
 * Calculate lowest low over period
 */ function lowestLow(candles, period, endIndex) {
    let lowest = Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        lowest = Math.min(lowest, candles[i].low);
    }
    return lowest;
}
function calculateSuperTrend(candles, config = {}) {
    const period = config.period ?? 10;
    const multiplier = config.multiplier ?? 3;
    const atrValues = atr(candles, period);
    const superTrendValues = new Array(candles.length).fill(null);
    const directionValues = new Array(candles.length).fill(null);
    const upperBandValues = new Array(candles.length).fill(null);
    const lowerBandValues = new Array(candles.length).fill(null);
    // Track previous values
    let prevUpperBand = null;
    let prevLowerBand = null;
    let prevSuperTrend = null;
    let prevDirection = 1;
    for(let i = period - 1; i < candles.length; i++){
        const atrVal = atrValues[i];
        if (atrVal === null) continue;
        const candle = candles[i];
        const hl2 = (candle.high + candle.low) / 2;
        // Basic bands
        const basicUpperBand = hl2 + multiplier * atrVal;
        const basicLowerBand = hl2 - multiplier * atrVal;
        // Final bands calculation
        let finalUpperBand;
        let finalLowerBand;
        if (prevUpperBand === null || basicUpperBand < prevUpperBand || candle.close > prevUpperBand) {
            finalUpperBand = basicUpperBand;
        } else {
            finalUpperBand = prevUpperBand;
        }
        if (prevLowerBand === null || basicLowerBand > prevLowerBand || candle.close < prevLowerBand) {
            finalLowerBand = basicLowerBand;
        } else {
            finalLowerBand = prevLowerBand;
        }
        // Determine SuperTrend value and direction
        let superTrend;
        let direction;
        if (prevSuperTrend === null) {
            // First calculation
            if (candle.close <= finalUpperBand) {
                superTrend = finalUpperBand;
                direction = -1; // Bearish
            } else {
                superTrend = finalLowerBand;
                direction = 1; // Bullish
            }
        } else {
            if (prevSuperTrend === prevUpperBand) {
                // Previous was bearish
                if (candle.close <= finalUpperBand) {
                    superTrend = finalUpperBand;
                    direction = -1;
                } else {
                    superTrend = finalLowerBand;
                    direction = 1;
                }
            } else {
                // Previous was bullish
                if (candle.close >= finalLowerBand) {
                    superTrend = finalLowerBand;
                    direction = 1;
                } else {
                    superTrend = finalUpperBand;
                    direction = -1;
                }
            }
        }
        superTrendValues[i] = superTrend;
        directionValues[i] = direction;
        upperBandValues[i] = finalUpperBand;
        lowerBandValues[i] = finalLowerBand;
        prevUpperBand = finalUpperBand;
        prevLowerBand = finalLowerBand;
        prevSuperTrend = superTrend;
        prevDirection = direction;
    }
    // Build line data
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'supertrend',
        overlay: true,
        lines: [
            {
                name: 'supertrend',
                data: buildLineData(superTrendValues),
                color: '#2962FF'
            },
            {
                name: 'upperBand',
                data: buildLineData(upperBandValues),
                color: '#EF5350'
            },
            {
                name: 'lowerBand',
                data: buildLineData(lowerBandValues),
                color: '#26A69A'
            }
        ],
        histograms: []
    };
}
function getSuperTrendWithDirection(candles, config = {}) {
    const period = config.period ?? 10;
    const multiplier = config.multiplier ?? 3;
    const atrValues = atr(candles, period);
    const results = [];
    let prevUpperBand = null;
    let prevLowerBand = null;
    let prevSuperTrend = null;
    let prevDirection = 1;
    for(let i = period - 1; i < candles.length; i++){
        const atrVal = atrValues[i];
        if (atrVal === null) continue;
        const candle = candles[i];
        const hl2 = (candle.high + candle.low) / 2;
        const basicUpperBand = hl2 + multiplier * atrVal;
        const basicLowerBand = hl2 - multiplier * atrVal;
        let finalUpperBand;
        let finalLowerBand;
        if (prevUpperBand === null || basicUpperBand < prevUpperBand || candle.close > prevUpperBand) {
            finalUpperBand = basicUpperBand;
        } else {
            finalUpperBand = prevUpperBand;
        }
        if (prevLowerBand === null || basicLowerBand > prevLowerBand || candle.close < prevLowerBand) {
            finalLowerBand = basicLowerBand;
        } else {
            finalLowerBand = prevLowerBand;
        }
        let superTrend;
        let direction;
        if (prevSuperTrend === null) {
            if (candle.close <= finalUpperBand) {
                superTrend = finalUpperBand;
                direction = -1;
            } else {
                superTrend = finalLowerBand;
                direction = 1;
            }
        } else {
            if (prevSuperTrend === prevUpperBand) {
                if (candle.close <= finalUpperBand) {
                    superTrend = finalUpperBand;
                    direction = -1;
                } else {
                    superTrend = finalLowerBand;
                    direction = 1;
                }
            } else {
                if (candle.close >= finalLowerBand) {
                    superTrend = finalLowerBand;
                    direction = 1;
                } else {
                    superTrend = finalUpperBand;
                    direction = -1;
                }
            }
        }
        const trendChanged = prevDirection !== direction;
        results.push({
            time: candle.time,
            value: superTrend,
            direction: direction,
            trendChanged,
            upperBand: finalUpperBand,
            lowerBand: finalLowerBand
        });
        prevUpperBand = finalUpperBand;
        prevLowerBand = finalLowerBand;
        prevSuperTrend = superTrend;
        prevDirection = direction;
    }
    return results;
}
function calculateVWAP(candles, config = {}) {
    const stddevPeriod = config.stddevPeriod ?? 20;
    const vwapValues = new Array(candles.length).fill(null);
    const upperBandValues = new Array(candles.length).fill(null);
    const lowerBandValues = new Array(candles.length).fill(null);
    // Cumulative values for VWAP calculation
    let cumulativeTPV = 0; // Typical Price × Volume
    let cumulativeVolume = 0;
    // For standard deviation bands
    const tpvSquaredHistory = [];
    for(let i = 0; i < candles.length; i++){
        const candle = candles[i];
        const typicalPrice = (candle.high + candle.low + candle.close) / 3;
        const tpv = typicalPrice * candle.volume;
        // TODO: Implement daily reset if resetDaily is true
        // For now, cumulative VWAP without reset
        cumulativeTPV += tpv;
        cumulativeVolume += candle.volume;
        if (cumulativeVolume > 0) {
            const vwap = cumulativeTPV / cumulativeVolume;
            vwapValues[i] = vwap;
            // Calculate standard deviation for bands
            tpvSquaredHistory.push(typicalPrice);
            if (tpvSquaredHistory.length > stddevPeriod) {
                tpvSquaredHistory.shift();
            }
            if (tpvSquaredHistory.length >= 2) {
                // Calculate stddev of typical prices around VWAP
                const mean = tpvSquaredHistory.reduce((a, b)=>a + b, 0) / tpvSquaredHistory.length;
                const squaredDiffs = tpvSquaredHistory.map((p)=>Math.pow(p - mean, 2));
                const variance = squaredDiffs.reduce((a, b)=>a + b, 0) / tpvSquaredHistory.length;
                const stddev = Math.sqrt(variance);
                upperBandValues[i] = vwap + stddev;
                lowerBandValues[i] = vwap - stddev;
            }
        }
    }
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'vwap',
        overlay: true,
        lines: [
            {
                name: 'vwap',
                data: buildLineData(vwapValues),
                color: '#FF6D00'
            },
            {
                name: 'upperBand',
                data: buildLineData(upperBandValues),
                color: '#FF6D0080'
            },
            {
                name: 'lowerBand',
                data: buildLineData(lowerBandValues),
                color: '#FF6D0080'
            }
        ],
        histograms: []
    };
}
function calculateRollingVWAP(candles, period) {
    const vwapValues = new Array(candles.length).fill(null);
    for(let i = period - 1; i < candles.length; i++){
        let sumTPV = 0;
        let sumVolume = 0;
        for(let j = i - period + 1; j <= i; j++){
            const candle = candles[j];
            const typicalPrice = (candle.high + candle.low + candle.close) / 3;
            sumTPV += typicalPrice * candle.volume;
            sumVolume += candle.volume;
        }
        if (sumVolume > 0) {
            vwapValues[i] = sumTPV / sumVolume;
        }
    }
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'vwap_rolling',
        overlay: true,
        lines: [
            {
                name: 'vwap',
                data: buildLineData(vwapValues),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function calculateHeikinAshi(candles) {
    const haCandles = [];
    let prevHaOpen = null;
    let prevHaClose = null;
    for(let i = 0; i < candles.length; i++){
        const candle = candles[i];
        // HA Close is the average of the current candle
        const haClose = (candle.open + candle.high + candle.low + candle.close) / 4;
        // HA Open is the average of the previous HA Open and HA Close
        let haOpen;
        if (prevHaOpen === null || prevHaClose === null) {
            haOpen = (candle.open + candle.close) / 2;
        } else {
            haOpen = (prevHaOpen + prevHaClose) / 2;
        }
        // HA High is the maximum of High, HA Open, HA Close
        const haHigh = Math.max(candle.high, haOpen, haClose);
        // HA Low is the minimum of Low, HA Open, HA Close
        const haLow = Math.min(candle.low, haOpen, haClose);
        haCandles.push({
            time: candle.time,
            open: haOpen,
            high: haHigh,
            low: haLow,
            close: haClose
        });
        prevHaOpen = haOpen;
        prevHaClose = haClose;
    }
    return haCandles;
}
function calculateHeikinAshiIndicator(candles) {
    const haCandles = calculateHeikinAshi(candles);
    const buildLineData = (getVal)=>{
        return haCandles.map((ha)=>({
                time: ha.time,
                value: getVal(ha)
            }));
    };
    return {
        id: 'heikin_ashi',
        overlay: true,
        lines: [
            {
                name: 'ha_open',
                data: buildLineData((ha)=>ha.open),
                color: '#9C27B0'
            },
            {
                name: 'ha_close',
                data: buildLineData((ha)=>ha.close),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function getHeikinAshiSignals(haCandles) {
    const signals = [];
    for(let i = 1; i < haCandles.length; i++){
        const curr = haCandles[i];
        const prev = haCandles[i - 1];
        // Bullish signals
        if (curr.close > curr.open && prev.close <= prev.open) {
            signals.push({
                time: curr.time,
                type: 'bullish',
                reason: 'HA candle turned bullish'
            });
        }
        // Bearish signals
        if (curr.close < curr.open && prev.close >= prev.open) {
            signals.push({
                time: curr.time,
                type: 'bearish',
                reason: 'HA candle turned bearish'
            });
        }
    }
    return signals;
}
function calculateRenko(candles, config = {}) {
    let brickSize = config.brickSize ?? 0;
    // Calculate ATR-based brick size if requested
    if (config.useATR ?? false) {
        const atrPeriod = config.atrPeriod ?? 14;
        const atrValues = atr(candles, atrPeriod);
        // Use last ATR value as brick size
        for(let i = atrValues.length - 1; i >= 0; i--){
            if (atrValues[i] !== null) {
                brickSize = atrValues[i];
                break;
            }
        }
    }
    if (brickSize <= 0) {
        // Default to 1% of first close price
        const firstClose = candles[0]?.close;
        brickSize = firstClose ? firstClose * 0.01 : 1;
    }
    const bricks = [];
    let currentPrice = candles[0]?.close ?? 0;
    let brickNumber = 0;
    // Initialize first brick
    let currentDirection = 1;
    let currentOpen = currentPrice - brickSize / 2;
    let currentClose = currentPrice + brickSize / 2;
    for (const candle of candles){
        const price = candle.close;
        const priceDiff = price - currentClose;
        // Check if we need to add new bricks
        const bricksToMove = Math.floor(Math.abs(priceDiff) / brickSize);
        for(let b = 0; b < bricksToMove; b++){
            brickNumber++;
            if (priceDiff > 0) {
                // Bullish movement
                if (currentDirection === -1) {
                    // Reversal - need 2 bricks to reverse
                    if (b === 0 && bricksToMove >= 2) {
                        currentOpen = currentClose + brickSize;
                        currentClose = currentOpen + brickSize;
                        currentDirection = 1;
                    }
                } else {
                    currentOpen = currentClose;
                    currentClose = currentOpen + brickSize;
                }
            } else {
                // Bearish movement
                if (currentDirection === 1) {
                    // Reversal - need 2 bricks to reverse
                    if (b === 0 && bricksToMove >= 2) {
                        currentOpen = currentClose - brickSize;
                        currentClose = currentOpen - brickSize;
                        currentDirection = -1;
                    }
                } else {
                    currentOpen = currentClose;
                    currentClose = currentOpen - brickSize;
                }
            }
            bricks.push({
                time: candle.time,
                open: currentOpen,
                close: currentClose,
                direction: currentDirection,
                brickNumber
            });
        }
    }
    return bricks;
}
function calculateRenkoIndicator(candles, config = {}) {
    const bricks = calculateRenko(candles, config);
    const openValues = [];
    const closeValues = [];
    // Map bricks to original candle times
    let brickIdx = 0;
    for (const candle of candles){
        if (brickIdx < bricks.length && bricks[brickIdx].time === candle.time) {
            openValues.push(bricks[brickIdx].open);
            closeValues.push(bricks[brickIdx].close);
            brickIdx++;
        } else {
            openValues.push(null);
            closeValues.push(null);
        }
    }
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'renko',
        overlay: true,
        lines: [
            {
                name: 'renko_open',
                data: buildLineData(openValues),
                color: '#9C27B0'
            },
            {
                name: 'renko_close',
                data: buildLineData(closeValues),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateKeltnerChannel(candles, config = {}) {
    const period = config.period ?? 20;
    const atrPeriod = config.atrPeriod ?? period;
    const multiplier = config.multiplier ?? 2;
    const closes = candles.map((c)=>c.close);
    const emaValues = ema(closes, period);
    const atrValues = atr(candles, atrPeriod);
    const upperValues = new Array(candles.length).fill(null);
    const middleValues = new Array(candles.length).fill(null);
    const lowerValues = new Array(candles.length).fill(null);
    const bandwidthValues = new Array(candles.length).fill(null);
    for(let i = 0; i < candles.length; i++){
        const emaVal = emaValues[i];
        const atrVal = atrValues[i];
        if (emaVal !== null && atrVal !== null) {
            middleValues[i] = emaVal;
            upperValues[i] = emaVal + multiplier * atrVal;
            lowerValues[i] = emaVal - multiplier * atrVal;
            // Bandwidth = (Upper - Lower) / Middle
            bandwidthValues[i] = (upperValues[i] - lowerValues[i]) / emaVal * 100;
        }
    }
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'keltner',
        overlay: true,
        lines: [
            {
                name: 'upper',
                data: buildLineData(upperValues),
                color: '#2962FF'
            },
            {
                name: 'middle',
                data: buildLineData(middleValues),
                color: '#FF6D00'
            },
            {
                name: 'lower',
                data: buildLineData(lowerValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function getKeltnerChannelAnalysis(candles, config = {}) {
    const period = config.period ?? 20;
    const atrPeriod = config.atrPeriod ?? period;
    const multiplier = config.multiplier ?? 2;
    const closes = candles.map((c)=>c.close);
    const emaValues = ema(closes, period);
    const atrValues = atr(candles, atrPeriod);
    const results = [];
    for(let i = 0; i < candles.length; i++){
        const emaVal = emaValues[i];
        const atrVal = atrValues[i];
        if (emaVal !== null && atrVal !== null) {
            const upper = emaVal + multiplier * atrVal;
            const lower = emaVal - multiplier * atrVal;
            const bandwidth = (upper - lower) / emaVal * 100;
            results.push({
                time: candles[i].time,
                upper,
                middle: emaVal,
                lower,
                bandwidth
            });
        }
    }
    return results;
}
function getKeltnerChannelSignals(candles, config = {}) {
    const analysis = getKeltnerChannelAnalysis(candles, config);
    const signals = [];
    for(let i = 1; i < analysis.length; i++){
        const curr = analysis[i];
        const prev = analysis[i - 1];
        const candle = candles[candles.findIndex((c)=>c.time === curr.time)];
        if (!candle) continue;
        // Price breaks above upper channel
        if (candle.close > curr.upper && candle.open <= prev.upper) {
            signals.push({
                time: curr.time,
                type: 'buy',
                reason: 'Price broke above Keltner upper channel'
            });
        }
        // Price breaks below lower channel
        if (candle.close < curr.lower && candle.open >= prev.lower) {
            signals.push({
                time: curr.time,
                type: 'sell',
                reason: 'Price broke below Keltner lower channel'
            });
        }
    }
    return signals;
}
function calculateMassIndex(candles, config = {}) {
    const emaPeriod = config.emaPeriod ?? 9;
    const sumPeriod = config.sumPeriod ?? 25;
    // Calculate high-low range
    const ranges = candles.map((c)=>c.high - c.low);
    // Single EMA of range
    const singleEma = ema(ranges, emaPeriod);
    // Double EMA (EMA of single EMA)
    const singleEmaValues = singleEma.filter((v)=>v !== null);
    const doubleEmaValues = ema(singleEmaValues, emaPeriod);
    // Map double EMA back to original indices
    const doubleEma = new Array(candles.length).fill(null);
    let singleIdx = 0;
    for(let i = 0; i < candles.length; i++){
        if (singleEma[i] !== null) {
            const doubleIdx = singleIdx - emaPeriod + 1;
            if (doubleIdx >= 0 && doubleIdx < doubleEmaValues.length) {
                doubleEma[i] = doubleEmaValues[doubleIdx];
            }
            singleIdx++;
        }
    }
    // Calculate EMA Ratio
    const emaRatio = candles.map((_, i)=>{
        if (singleEma[i] !== null && doubleEma[i] !== null && doubleEma[i] !== 0) {
            return singleEma[i] / doubleEma[i];
        }
        return null;
    });
    // Calculate Mass Index (sum of EMA Ratios)
    const massIndexValues = new Array(candles.length).fill(null);
    for(let i = sumPeriod - 1; i < candles.length; i++){
        let sum = 0;
        let valid = true;
        for(let j = i - sumPeriod + 1; j <= i; j++){
            if (emaRatio[j] === null) {
                valid = false;
                break;
            }
            sum += emaRatio[j];
        }
        if (valid) {
            massIndexValues[i] = sum;
        }
    }
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'mass_index',
        overlay: false,
        lines: [
            {
                name: 'mass_index',
                data: buildLineData(massIndexValues),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function getMassIndexWithSignals(candles, config = {}) {
    const emaPeriod = config.emaPeriod ?? 9;
    const sumPeriod = config.sumPeriod ?? 25;
    // Calculate high-low range
    const ranges = candles.map((c)=>c.high - c.low);
    const singleEma = ema(ranges, emaPeriod);
    const singleEmaValues = singleEma.filter((v)=>v !== null);
    const doubleEmaValues = ema(singleEmaValues, emaPeriod);
    const doubleEma = new Array(candles.length).fill(null);
    let singleIdx = 0;
    for(let i = 0; i < candles.length; i++){
        if (singleEma[i] !== null) {
            const doubleIdx = singleIdx - emaPeriod + 1;
            if (doubleIdx >= 0 && doubleIdx < doubleEmaValues.length) {
                doubleEma[i] = doubleEmaValues[doubleIdx];
            }
            singleIdx++;
        }
    }
    const emaRatio = candles.map((_, i)=>{
        if (singleEma[i] !== null && doubleEma[i] !== null && doubleEma[i] !== 0) {
            return singleEma[i] / doubleEma[i];
        }
        return null;
    });
    const results = [];
    let wasAbove27 = false;
    for(let i = sumPeriod - 1; i < candles.length; i++){
        let sum = 0;
        let valid = true;
        for(let j = i - sumPeriod + 1; j <= i; j++){
            if (emaRatio[j] === null) {
                valid = false;
                break;
            }
            sum += emaRatio[j];
        }
        if (valid) {
            // Detect reversal bulge signal
            let reversalSignal = false;
            if (sum > 27) {
                wasAbove27 = true;
            } else if (wasAbove27 && sum < 26.5) {
                reversalSignal = true;
                wasAbove27 = false;
            }
            results.push({
                time: candles[i].time,
                value: sum,
                reversalSignal
            });
        }
    }
    return results;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/quantclub-port.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * QuantClub Indicators Port
 *
 * Indicators ported and enhanced from the-quantclub-iitbhu/Technical-indicators
 * Reference: https://github.com/the-quantclub-iitbhu/Technical-indicators
 *
 * This module provides enhanced implementations of:
 * 1. Stochastic Oscillator - Full featured with signals
 * 2. ADX (Average Directional Index) - With trend strength analysis
 * 3. Validation utilities - Compare implementations
 *
 * QuantClub is a Python library from IIT (BHU) with academic-quality
 * implementations of technical indicators.
 */ __turbopack_context__.s([
    "calculateADX",
    ()=>calculateADX,
    "calculateStochastic",
    ()=>calculateStochastic,
    "compareRSIImplementations",
    ()=>compareRSIImplementations,
    "getADXAnalysis",
    ()=>getADXAnalysis,
    "getStochasticSignals",
    ()=>getStochasticSignals,
    "validateIndicator",
    ()=>validateIndicator
]);
// ==================== HELPER FUNCTIONS ====================
/**
 * Calculate EMA (Exponential Moving Average)
 */ function ema(data, period) {
    const result = new Array(data.length).fill(null);
    if (data.length < period) return result;
    const multiplier = 2 / (period + 1);
    // First EMA is SMA
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += data[i];
    }
    result[period - 1] = sum / period;
    // Calculate EMA
    let prevEma = result[period - 1];
    for(let i = period; i < data.length; i++){
        const currentEma = (data[i] - prevEma) * multiplier + prevEma;
        result[i] = currentEma;
        prevEma = currentEma;
    }
    return result;
}
/**
 * Calculate SMA (Simple Moving Average)
 */ function sma(data, period) {
    const result = new Array(data.length).fill(null);
    for(let i = period - 1; i < data.length; i++){
        let sum = 0;
        for(let j = 0; j < period; j++){
            sum += data[i - j];
        }
        result[i] = sum / period;
    }
    return result;
}
/**
 * Calculate highest high over period
 */ function highestHigh(candles, period, endIndex) {
    let highest = -Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        highest = Math.max(highest, candles[i].high);
    }
    return highest;
}
/**
 * Calculate lowest low over period
 */ function lowestLow(candles, period, endIndex) {
    let lowest = Infinity;
    const startIndex = Math.max(0, endIndex - period + 1);
    for(let i = startIndex; i <= endIndex; i++){
        lowest = Math.min(lowest, candles[i].low);
    }
    return lowest;
}
/**
 * Build line data for chart
 */ function buildLineData(candles, values) {
    return candles.map((c, i)=>{
        const value = values[i];
        if (value !== null && !isNaN(value) && isFinite(value)) {
            return {
                time: c.time,
                value
            };
        }
        return {
            time: c.time
        };
    });
}
/**
 * Build histogram data for chart
 */ function buildHistogramData(candles, values, colorPositive, colorNegative) {
    return candles.map((c, i)=>{
        const value = values[i];
        if (value !== null && !isNaN(value) && isFinite(value)) {
            return {
                time: c.time,
                value,
                color: value >= 0 ? colorPositive : colorNegative
            };
        }
        return {
            time: c.time
        };
    });
}
function calculateStochastic(candles, config = {}) {
    const kPeriod = config.kPeriod ?? 14;
    const dPeriod = config.dPeriod ?? 3;
    const smoothK = config.smoothK ?? 1;
    // Calculate raw %K values
    const rawKValues = new Array(candles.length).fill(null);
    for(let i = kPeriod - 1; i < candles.length; i++){
        const highest = highestHigh(candles, kPeriod, i);
        const lowest = lowestLow(candles, kPeriod, i);
        const close = candles[i].close;
        if (highest === lowest) {
            rawKValues[i] = 50; // Neutral when range is zero
        } else {
            rawKValues[i] = (close - lowest) / (highest - lowest) * 100;
        }
    }
    // Apply smoothing to %K if needed
    let kValues;
    if (smoothK > 1) {
        kValues = sma(rawKValues.filter((v)=>v !== null), smoothK);
        // Map back to original indices
        const smoothedK = new Array(candles.length).fill(null);
        let smoothIdx = 0;
        for(let i = 0; i < candles.length; i++){
            if (rawKValues[i] !== null) {
                if (smoothIdx < kValues.length && kValues[smoothIdx] !== null) {
                    smoothedK[i] = kValues[smoothIdx];
                }
                smoothIdx++;
            }
        }
        kValues = smoothedK;
    } else {
        kValues = rawKValues;
    }
    // Calculate %D (SMA of %K)
    const dValues = sma(kValues.filter((v)=>v !== null), dPeriod);
    // Map %D back to original indices
    const fullDValues = new Array(candles.length).fill(null);
    let dIdx = 0;
    for(let i = 0; i < candles.length; i++){
        if (kValues[i] !== null) {
            if (dIdx < dValues.length && dValues[dIdx] !== null) {
                fullDValues[i] = dValues[dIdx];
            }
            dIdx++;
        }
    }
    return {
        id: 'stochastic',
        overlay: false,
        lines: [
            {
                name: 'k',
                data: buildLineData(candles, kValues),
                color: '#2962FF'
            },
            {
                name: 'd',
                data: buildLineData(candles, fullDValues),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function getStochasticSignals(candles, config = {}) {
    const kPeriod = config.kPeriod ?? 14;
    const dPeriod = config.dPeriod ?? 3;
    const results = [];
    // Calculate %K
    const kValues = new Array(candles.length).fill(null);
    for(let i = kPeriod - 1; i < candles.length; i++){
        const highest = highestHigh(candles, kPeriod, i);
        const lowest = lowestLow(candles, kPeriod, i);
        const close = candles[i].close;
        if (highest === lowest) {
            kValues[i] = 50;
        } else {
            kValues[i] = (close - lowest) / (highest - lowest) * 100;
        }
    }
    // Calculate %D
    const dValues = sma(kValues.filter((v)=>v !== null), dPeriod);
    // Map %D back
    const fullDValues = new Array(candles.length).fill(null);
    let dIdx = 0;
    for(let i = 0; i < candles.length; i++){
        if (kValues[i] !== null) {
            if (dIdx < dValues.length && dValues[dIdx] !== null) {
                fullDValues[i] = dValues[dIdx];
            }
            dIdx++;
        }
    }
    // Generate signals
    let prevK = null;
    let prevD = null;
    for(let i = 0; i < candles.length; i++){
        const k = kValues[i];
        const d = fullDValues[i];
        if (k !== null && d !== null) {
            // Determine zone
            let zone;
            if (k >= 80) {
                zone = 'overbought';
            } else if (k <= 20) {
                zone = 'oversold';
            } else {
                zone = 'neutral';
            }
            // Determine signal
            let signal = null;
            if (prevK !== null && prevD !== null) {
                // Bullish crossover in oversold zone
                if (prevK <= prevD && k > d && zone === 'oversold') {
                    signal = 'buy';
                }
                // Bearish crossover in overbought zone
                if (prevK >= prevD && k < d && zone === 'overbought') {
                    signal = 'sell';
                }
            }
            results.push({
                time: candles[i].time,
                k,
                d,
                zone,
                signal
            });
            prevK = k;
            prevD = d;
        }
    }
    return results;
}
function calculateADX(candles, config = {}) {
    const period = config.period ?? 14;
    if (candles.length < period + 1) {
        return {
            id: 'adx',
            overlay: false,
            lines: [
                {
                    name: 'adx',
                    data: buildLineData(candles, new Array(candles.length).fill(null)),
                    color: '#2962FF'
                },
                {
                    name: 'plusDI',
                    data: buildLineData(candles, new Array(candles.length).fill(null)),
                    color: '#26A69A'
                },
                {
                    name: 'minusDI',
                    data: buildLineData(candles, new Array(candles.length).fill(null)),
                    color: '#EF5350'
                }
            ],
            histograms: []
        };
    }
    // Calculate Directional Movement and True Range
    const plusDM = [
        0
    ];
    const minusDM = [
        0
    ];
    const trValues = [
        candles[0].high - candles[0].low
    ];
    for(let i = 1; i < candles.length; i++){
        const curr = candles[i];
        const prev = candles[i - 1];
        // +DM
        const upMove = curr.high - prev.high;
        const downMove = prev.low - curr.low;
        plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
        // -DM
        minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
        // True Range
        const tr = Math.max(curr.high - curr.low, Math.abs(curr.high - prev.close), Math.abs(curr.low - prev.close));
        trValues.push(tr);
    }
    // Smooth DM and TR using Wilder's smoothing (similar to EMA)
    const smoothPlusDM = [];
    const smoothMinusDM = [];
    const smoothTR = [];
    // First value is sum of first 'period' values
    let sumPlusDM = 0;
    let sumMinusDM = 0;
    let sumTR = 0;
    for(let i = 0; i < period; i++){
        sumPlusDM += plusDM[i];
        sumMinusDM += minusDM[i];
        sumTR += trValues[i];
        smoothPlusDM.push(0);
        smoothMinusDM.push(0);
        smoothTR.push(0);
    }
    smoothPlusDM[period - 1] = sumPlusDM;
    smoothMinusDM[period - 1] = sumMinusDM;
    smoothTR[period - 1] = sumTR;
    // Apply Wilder's smoothing
    for(let i = period; i < candles.length; i++){
        smoothPlusDM.push(smoothPlusDM[i - 1] - smoothPlusDM[i - 1] / period + plusDM[i]);
        smoothMinusDM.push(smoothMinusDM[i - 1] - smoothMinusDM[i - 1] / period + minusDM[i]);
        smoothTR.push(smoothTR[i - 1] - smoothTR[i - 1] / period + trValues[i]);
    }
    // Calculate +DI, -DI, DX
    const plusDI = new Array(candles.length).fill(null);
    const minusDI = new Array(candles.length).fill(null);
    const dxValues = new Array(candles.length).fill(null);
    for(let i = period - 1; i < candles.length; i++){
        if (smoothTR[i] > 0) {
            plusDI[i] = smoothPlusDM[i] / smoothTR[i] * 100;
            minusDI[i] = smoothMinusDM[i] / smoothTR[i] * 100;
            const diSum = plusDI[i] + minusDI[i];
            if (diSum > 0) {
                dxValues[i] = Math.abs(plusDI[i] - minusDI[i]) / diSum * 100;
            }
        }
    }
    // Calculate ADX (smoothed DX)
    const adxValues = new Array(candles.length).fill(null);
    // First ADX is average of first 'period' DX values
    let sumDX = 0;
    let dxCount = 0;
    for(let i = period - 1; i < period * 2 - 1 && i < candles.length; i++){
        if (dxValues[i] !== null) {
            sumDX += dxValues[i];
            dxCount++;
        }
    }
    if (dxCount > 0) {
        const firstADXIndex = Math.min(period * 2 - 2, candles.length - 1);
        adxValues[firstADXIndex] = sumDX / dxCount;
        // Smooth remaining ADX values
        for(let i = firstADXIndex + 1; i < candles.length; i++){
            if (dxValues[i] !== null) {
                adxValues[i] = (adxValues[i - 1] * (period - 1) + dxValues[i]) / period;
            }
        }
    }
    return {
        id: 'adx',
        overlay: false,
        lines: [
            {
                name: 'adx',
                data: buildLineData(candles, adxValues),
                color: '#2962FF'
            },
            {
                name: 'plusDI',
                data: buildLineData(candles, plusDI),
                color: '#26A69A'
            },
            {
                name: 'minusDI',
                data: buildLineData(candles, minusDI),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function getADXAnalysis(candles, config = {}) {
    const period = config.period ?? 14;
    const results = [];
    if (candles.length < period + 1) {
        return results;
    }
    // Calculate Directional Movement and True Range
    const plusDM = [
        0
    ];
    const minusDM = [
        0
    ];
    const trValues = [
        candles[0].high - candles[0].low
    ];
    for(let i = 1; i < candles.length; i++){
        const curr = candles[i];
        const prev = candles[i - 1];
        const upMove = curr.high - prev.high;
        const downMove = prev.low - curr.low;
        plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
        minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
        const tr = Math.max(curr.high - curr.low, Math.abs(curr.high - prev.close), Math.abs(curr.low - prev.close));
        trValues.push(tr);
    }
    // Smooth values
    const smoothPlusDM = [];
    const smoothMinusDM = [];
    const smoothTR = [];
    let sumPlusDM = 0;
    let sumMinusDM = 0;
    let sumTR = 0;
    for(let i = 0; i < period; i++){
        sumPlusDM += plusDM[i];
        sumMinusDM += minusDM[i];
        sumTR += trValues[i];
        smoothPlusDM.push(0);
        smoothMinusDM.push(0);
        smoothTR.push(0);
    }
    smoothPlusDM[period - 1] = sumPlusDM;
    smoothMinusDM[period - 1] = sumMinusDM;
    smoothTR[period - 1] = sumTR;
    for(let i = period; i < candles.length; i++){
        smoothPlusDM.push(smoothPlusDM[i - 1] - smoothPlusDM[i - 1] / period + plusDM[i]);
        smoothMinusDM.push(smoothMinusDM[i - 1] - smoothMinusDM[i - 1] / period + minusDM[i]);
        smoothTR.push(smoothTR[i - 1] - smoothTR[i - 1] / period + trValues[i]);
    }
    // Calculate DI, DX, ADX
    const plusDI = new Array(candles.length).fill(null);
    const minusDI = new Array(candles.length).fill(null);
    const dxValues = new Array(candles.length).fill(null);
    for(let i = period - 1; i < candles.length; i++){
        if (smoothTR[i] > 0) {
            plusDI[i] = smoothPlusDM[i] / smoothTR[i] * 100;
            minusDI[i] = smoothMinusDM[i] / smoothTR[i] * 100;
            const diSum = plusDI[i] + minusDI[i];
            if (diSum > 0) {
                dxValues[i] = Math.abs(plusDI[i] - minusDI[i]) / diSum * 100;
            }
        }
    }
    const adxValues = new Array(candles.length).fill(null);
    let sumDX = 0;
    let dxCount = 0;
    for(let i = period - 1; i < period * 2 - 1 && i < candles.length; i++){
        if (dxValues[i] !== null) {
            sumDX += dxValues[i];
            dxCount++;
        }
    }
    if (dxCount > 0) {
        const firstADXIndex = Math.min(period * 2 - 2, candles.length - 1);
        adxValues[firstADXIndex] = sumDX / dxCount;
        for(let i = firstADXIndex + 1; i < candles.length; i++){
            if (dxValues[i] !== null) {
                adxValues[i] = (adxValues[i - 1] * (period - 1) + dxValues[i]) / period;
            }
        }
    }
    // Generate analysis
    for(let i = 0; i < candles.length; i++){
        const adx = adxValues[i];
        const pdi = plusDI[i];
        const mdi = minusDI[i];
        if (adx !== null && pdi !== null && mdi !== null) {
            // Determine trend and strength
            let trend;
            const trendStrength = adx;
            if (adx >= 25) {
                if (pdi > mdi) {
                    trend = adx >= 50 ? 'strong_bullish' : 'bullish';
                } else {
                    trend = adx >= 50 ? 'strong_bearish' : 'bearish';
                }
            } else {
                trend = 'weak';
            }
            results.push({
                time: candles[i].time,
                adx,
                plusDI: pdi,
                minusDI: mdi,
                trend,
                trendStrength
            });
        }
    }
    return results;
}
function validateIndicator(calculated, expected, tolerance = 0.01) {
    let maxError = 0;
    let totalError = 0;
    let matchCount = 0;
    const minLen = Math.min(calculated.length, expected.length);
    for(let i = 0; i < minLen; i++){
        if (!isNaN(calculated[i]) && !isNaN(expected[i])) {
            const error = Math.abs(calculated[i] - expected[i]);
            maxError = Math.max(maxError, error);
            totalError += error;
            if (error <= tolerance * Math.abs(expected[i])) {
                matchCount++;
            }
        }
    }
    const avgError = totalError / minLen;
    return {
        valid: maxError <= tolerance * 100,
        maxError,
        avgError,
        matchCount,
        totalCount: minLen
    };
}
function compareRSIImplementations(closes, period = 14) {
    // Implementation from calculator.ts
    const calculatorRSI = new Array(closes.length).fill(null);
    if (closes.length < period + 1) {
        return {
            calculator: calculatorRSI,
            strategy: [],
            valid: true
        };
    }
    // Calculate changes
    const changes = [];
    for(let i = 1; i < closes.length; i++){
        changes.push(closes[i] - closes[i - 1]);
    }
    // First RSI uses SMA
    let avgGain = 0;
    let avgLoss = 0;
    for(let i = 0; i < period; i++){
        if (changes[i] > 0) {
            avgGain += changes[i];
        } else {
            avgLoss += Math.abs(changes[i]);
        }
    }
    avgGain /= period;
    avgLoss /= period;
    if (avgLoss === 0) {
        calculatorRSI[period] = 100;
    } else {
        calculatorRSI[period] = 100 - 100 / (1 + avgGain / avgLoss);
    }
    // Subsequent use EMA smoothing
    for(let i = period; i < changes.length; i++){
        const gain = changes[i] > 0 ? changes[i] : 0;
        const loss = changes[i] < 0 ? Math.abs(changes[i]) : 0;
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
        if (avgLoss === 0) {
            calculatorRSI[i + 1] = 100;
        } else {
            calculatorRSI[i + 1] = 100 - 100 / (1 + avgGain / avgLoss);
        }
    }
    // Compare with strategy implementation
    const strategyRSI = [];
    const gains = [];
    const losses = [];
    for(let i = 1; i < closes.length; i++){
        const change = closes[i] - closes[i - 1];
        gains.push(change > 0 ? change : 0);
        losses.push(change < 0 ? Math.abs(change) : 0);
    }
    for(let i = 0; i < period; i++){
        strategyRSI.push(NaN);
    }
    let sAvgGain = gains.slice(0, period).reduce((a, b)=>a + b, 0) / period;
    let sAvgLoss = losses.slice(0, period).reduce((a, b)=>a + b, 0) / period;
    if (sAvgLoss === 0) {
        strategyRSI.push(100);
    } else {
        strategyRSI.push(100 - 100 / (1 + sAvgGain / sAvgLoss));
    }
    for(let i = period; i < gains.length; i++){
        sAvgGain = (sAvgGain * (period - 1) + gains[i]) / period;
        sAvgLoss = (sAvgLoss * (period - 1) + losses[i]) / period;
        if (sAvgLoss === 0) {
            strategyRSI.push(100);
        } else {
            strategyRSI.push(100 - 100 / (1 + sAvgGain / sAvgLoss));
        }
    }
    // Compare
    const calcValues = calculatorRSI.filter((v)=>v !== null);
    const stratValues = strategyRSI.filter((v)=>!isNaN(v));
    const validation = validateIndicator(calcValues, stratValues);
    return {
        calculator: calculatorRSI,
        strategy: strategyRSI,
        valid: validation.valid
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/heikin-ashi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Heikin-Ashi Indicator
 * Ported from Ta4j (https://github.com/ta4j/ta4j)
 *
 * Heikin-Ashi means "average bar" in Japanese. It's a modified candlestick chart
 * that uses averaged values to smooth out price action and make trends easier to identify.
 *
 * Formula:
 * - HA Close = (Open + High + Low + Close) / 4
 * - HA Open = (Previous HA Open + Previous HA Close) / 2
 * - HA High = Max(High, HA Open, HA Close)
 * - HA Low = Min(Low, HA Open, HA Close)
 *
 * Usage:
 * - Hollow/Green candles: Uptrend
 * - Filled/Red candles: Downtrend
 * - Small bodies with long wicks: Consolidation
 * - No lower wicks: Strong uptrend
 * - No upper wicks: Strong downtrend
 */ __turbopack_context__.s([
    "analyzeHeikinAshiPattern",
    ()=>analyzeHeikinAshiPattern,
    "calculateHeikinAshi",
    ()=>calculateHeikinAshi,
    "calculateHeikinAshiCandles",
    ()=>calculateHeikinAshiCandles,
    "detectHeikinAshiSignals",
    ()=>detectHeikinAshiSignals
]);
function calculateHeikinAshi(candles, _config = {}) {
    const haOpenValues = new Array(candles.length).fill(null);
    const haCloseValues = new Array(candles.length).fill(null);
    const haHighValues = new Array(candles.length).fill(null);
    const haLowValues = new Array(candles.length).fill(null);
    let prevHAOpen = null;
    let prevHAClose = null;
    for(let i = 0; i < candles.length; i++){
        const candle = candles[i];
        // HA Close = (Open + High + Low + Close) / 4
        const haClose = (candle.open + candle.high + candle.low + candle.close) / 4;
        haCloseValues[i] = haClose;
        // HA Open = (Previous HA Open + Previous HA Close) / 2
        let haOpen;
        if (prevHAOpen === null || prevHAClose === null) {
            haOpen = (candle.open + candle.close) / 2;
        } else {
            haOpen = (prevHAOpen + prevHAClose) / 2;
        }
        haOpenValues[i] = haOpen;
        // HA High = Max(High, HA Open, HA Close)
        const haHigh = Math.max(candle.high, haOpen, haClose);
        haHighValues[i] = haHigh;
        // HA Low = Min(Low, HA Open, HA Close)
        const haLow = Math.min(candle.low, haOpen, haClose);
        haLowValues[i] = haLow;
        prevHAOpen = haOpen;
        prevHAClose = haClose;
    }
    // Build line data
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'heikin_ashi',
        overlay: true,
        lines: [
            {
                name: 'ha_open',
                data: buildLineData(haOpenValues),
                color: '#2962FF'
            },
            {
                name: 'ha_close',
                data: buildLineData(haCloseValues),
                color: '#2962FF'
            },
            {
                name: 'ha_high',
                data: buildLineData(haHighValues),
                color: '#26A69A'
            },
            {
                name: 'ha_low',
                data: buildLineData(haLowValues),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function calculateHeikinAshiCandles(candles, _config = {}) {
    const result = [];
    let prevHAOpen = null;
    let prevHAClose = null;
    for(let i = 0; i < candles.length; i++){
        const candle = candles[i];
        // HA calculations
        const haClose = (candle.open + candle.high + candle.low + candle.close) / 4;
        let haOpen;
        if (prevHAOpen === null || prevHAClose === null) {
            haOpen = (candle.open + candle.close) / 2;
        } else {
            haOpen = (prevHAOpen + prevHAClose) / 2;
        }
        const haHigh = Math.max(candle.high, haOpen, haClose);
        const haLow = Math.min(candle.low, haOpen, haClose);
        // Trend analysis
        const trend = haClose > haOpen ? 'bullish' : 'bearish';
        const bodySize = Math.abs(haClose - haOpen);
        const upperWick = haHigh - Math.max(haOpen, haClose);
        const lowerWick = Math.min(haOpen, haClose) - haLow;
        // Determine strength
        let strength;
        const totalRange = haHigh - haLow;
        if (totalRange === 0) {
            strength = 'weak';
        } else {
            const bodyRatio = bodySize / totalRange;
            if (bodyRatio > 0.7) {
                strength = 'strong';
            } else if (bodyRatio > 0.4) {
                strength = 'moderate';
            } else {
                strength = 'weak';
            }
        }
        result.push({
            time: candle.time,
            open: haOpen,
            high: haHigh,
            low: haLow,
            close: haClose,
            trend,
            bodySize,
            upperWick,
            lowerWick,
            strength
        });
        prevHAOpen = haOpen;
        prevHAClose = haClose;
    }
    return result;
}
function detectHeikinAshiSignals(candles) {
    const haCandles = calculateHeikinAshiCandles(candles);
    const signals = [];
    for(let i = 1; i < haCandles.length; i++){
        const current = haCandles[i];
        const previous = haCandles[i - 1];
        // Trend change detection
        if (previous.trend === 'bearish' && current.trend === 'bullish') {
            signals.push({
                time: current.time,
                type: 'buy',
                reason: current.strength === 'strong' ? 'Strong bullish HA candle - trend reversal' : 'Bullish HA candle - potential trend change'
            });
        } else if (previous.trend === 'bullish' && current.trend === 'bearish') {
            signals.push({
                time: current.time,
                type: 'sell',
                reason: current.strength === 'strong' ? 'Strong bearish HA candle - trend reversal' : 'Bearish HA candle - potential trend change'
            });
        }
        // Strong trend continuation signal
        if (current.strength === 'strong') {
            if (current.trend === 'bullish' && current.lowerWick === 0) {
                // No lower wick in strong bullish = very strong uptrend
                signals.push({
                    time: current.time,
                    type: 'buy',
                    reason: 'Strong bullish HA with no lower wick - strong uptrend'
                });
            } else if (current.trend === 'bearish' && current.upperWick === 0) {
                // No upper wick in strong bearish = very strong downtrend
                signals.push({
                    time: current.time,
                    type: 'sell',
                    reason: 'Strong bearish HA with no upper wick - strong downtrend'
                });
            }
        }
        // Doji-like HA candle (indecision)
        if (current.strength === 'weak' && previous.strength !== 'weak') {
            signals.push({
                time: current.time,
                type: previous.trend === 'bullish' ? 'sell' : 'buy',
                reason: 'Small HA body - potential trend exhaustion'
            });
        }
    }
    return signals;
}
function analyzeHeikinAshiPattern(haCandle) {
    const { trend, strength, upperWick, lowerWick, bodySize } = haCandle;
    const totalWick = upperWick + lowerWick;
    // Strong trend patterns
    if (strength === 'strong') {
        if (trend === 'bullish' && lowerWick === 0) {
            return {
                pattern: 'Strong Bullish',
                description: 'No lower wick - strong buying pressure, uptrend continuation',
                bias: 'bullish'
            };
        }
        if (trend === 'bearish' && upperWick === 0) {
            return {
                pattern: 'Strong Bearish',
                description: 'No upper wick - strong selling pressure, downtrend continuation',
                bias: 'bearish'
            };
        }
        return {
            pattern: trend === 'bullish' ? 'Bullish Body' : 'Bearish Body',
            description: `Large ${trend} body - trend continuation`,
            bias: trend
        };
    }
    // Indecision patterns
    if (strength === 'weak') {
        if (bodySize === 0 || totalWick > bodySize * 3) {
            return {
                pattern: 'HA Doji',
                description: 'Small body with long wicks - indecision, potential reversal',
                bias: 'neutral'
            };
        }
        return {
            pattern: 'HA Spinning Top',
            description: 'Small body - consolidation, trend may change',
            bias: 'neutral'
        };
    }
    // Moderate patterns
    return {
        pattern: trend === 'bullish' ? 'Moderate Bullish' : 'Moderate Bearish',
        description: `Moderate ${trend} body - trend continuation likely`,
        bias: trend
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/renko.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Renko Indicator
 * Ported from Ta4j (https://github.com/ta4j/ta4j)
 *
 * Renko charts are price-based (not time-based) charts that filter out noise
 * and focus on significant price movements. Each "brick" (or box) is created
 * only when price moves by a specified amount.
 *
 * Types:
 * - Fixed brick size: Constant brick size in price units
 * - ATR-based: Brick size based on ATR (adaptive to volatility)
 *
 * Rules:
 * - Bullish brick: Price moves UP by brick size or more
 * - Bearish brick: Price moves DOWN by brick size or more
 * - New brick in same direction: Price moves 2x brick size
 * - Reversal: Price moves 2x brick size in opposite direction
 *
 * Usage:
 * - Series of same color bricks: Strong trend
 * - Color change: Trend reversal
 * - Small bricks: Consolidation
 */ __turbopack_context__.s([
    "analyzeRenkoTrend",
    ()=>analyzeRenkoTrend,
    "calculateRenko",
    ()=>calculateRenko,
    "calculateRenkoBricks",
    ()=>calculateRenkoBricks,
    "detectRenkoSignals",
    ()=>detectRenkoSignals
]);
// ==================== HELPER FUNCTIONS ====================
/**
 * Calculate ATR for adaptive brick size
 */ function calculateATR(candles, period) {
    if (candles.length < period) return 0;
    let sum = 0;
    for(let i = 1; i <= period && i < candles.length; i++){
        const idx = candles.length - i;
        const prevIdx = idx - 1;
        if (prevIdx < 0) continue;
        const tr = Math.max(candles[idx].high - candles[idx].low, Math.abs(candles[idx].high - candles[prevIdx].close), Math.abs(candles[idx].low - candles[prevIdx].close));
        sum += tr;
    }
    return sum / Math.min(period, candles.length - 1);
}
function calculateRenko(candles, config = {}) {
    const useATR = config.useATR ?? true;
    const atrPeriod = config.atrPeriod ?? 14;
    let brickSize = config.brickSize ?? 0;
    // Determine brick size
    if (useATR || brickSize === 0) {
        brickSize = calculateATR(candles, atrPeriod);
        if (brickSize === 0) {
            brickSize = (candles[candles.length - 1]?.close ?? 100) * 0.01; // Default 1%
        }
    }
    const renkoOpenValues = new Array(candles.length).fill(null);
    const renkoCloseValues = new Array(candles.length).fill(null);
    // Start with first close price
    let currentPrice = candles[0]?.close ?? 0;
    let renkoOpen = currentPrice;
    let renkoClose = currentPrice;
    let currentTrend = null;
    // Round to nearest brick
    const roundToBrick = (price)=>{
        return Math.round(price / brickSize) * brickSize;
    };
    for(let i = 0; i < candles.length; i++){
        const close = candles[i].close;
        if (currentTrend === null) {
            // Initialize
            renkoOpen = roundToBrick(currentPrice);
            renkoClose = renkoOpen + brickSize;
            currentTrend = 'bullish';
            renkoOpenValues[i] = renkoOpen;
            renkoCloseValues[i] = renkoClose;
            continue;
        }
        const priceDiff = close - renkoClose;
        const brickDiff = priceDiff / brickSize;
        if (currentTrend === 'bullish') {
            if (brickDiff >= 1) {
                // Continue bullish - add more bricks
                const newBricks = Math.floor(brickDiff);
                renkoOpen = renkoClose;
                renkoClose = renkoOpen + newBricks * brickSize;
            } else if (brickDiff <= -2) {
                // Reversal - switch to bearish
                const newBricks = Math.floor(Math.abs(brickDiff));
                renkoOpen = renkoClose;
                renkoClose = renkoOpen - newBricks * brickSize;
                currentTrend = 'bearish';
            }
        } else {
            if (brickDiff <= -1) {
                // Continue bearish - add more bricks
                const newBricks = Math.floor(Math.abs(brickDiff));
                renkoOpen = renkoClose;
                renkoClose = renkoOpen - newBricks * brickSize;
            } else if (brickDiff >= 2) {
                // Reversal - switch to bullish
                const newBricks = Math.floor(brickDiff);
                renkoOpen = renkoClose;
                renkoClose = renkoOpen + newBricks * brickSize;
                currentTrend = 'bullish';
            }
        }
        renkoOpenValues[i] = renkoOpen;
        renkoCloseValues[i] = renkoClose;
    }
    // Build line data
    const buildLineData = (values)=>{
        return candles.map((c, i)=>{
            const value = values[i];
            if (value !== null && !isNaN(value) && isFinite(value)) {
                return {
                    time: c.time,
                    value
                };
            }
            return {
                time: c.time
            };
        });
    };
    return {
        id: 'renko',
        overlay: true,
        lines: [
            {
                name: 'renko_open',
                data: buildLineData(renkoOpenValues),
                color: '#2962FF'
            },
            {
                name: 'renko_close',
                data: buildLineData(renkoCloseValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateRenkoBricks(candles, config = {}) {
    const useATR = config.useATR ?? true;
    const atrPeriod = config.atrPeriod ?? 14;
    let brickSize = config.brickSize ?? 0;
    if (useATR || brickSize === 0) {
        brickSize = calculateATR(candles, atrPeriod);
        if (brickSize === 0) {
            brickSize = (candles[candles.length - 1]?.close ?? 100) * 0.01;
        }
    }
    const bricks = [];
    if (candles.length === 0) return bricks;
    // Initialize with first price
    const firstPrice = candles[0].close;
    const roundedPrice = Math.round(firstPrice / brickSize) * brickSize;
    let renkoOpen = roundedPrice;
    let renkoClose = roundedPrice + brickSize;
    let currentTrend = 'bullish';
    let brickNumber = 1;
    // Add first brick
    bricks.push({
        time: candles[0].time,
        open: renkoOpen,
        close: renkoClose,
        type: currentTrend,
        brickNumber
    });
    for(let i = 1; i < candles.length; i++){
        const close = candles[i].close;
        const priceDiff = close - renkoClose;
        const brickDiff = priceDiff / brickSize;
        let newBricks = 0;
        if (currentTrend === 'bullish') {
            if (brickDiff >= 1) {
                newBricks = Math.floor(brickDiff);
                renkoOpen = renkoClose;
                renkoClose = renkoOpen + newBricks * brickSize;
            } else if (brickDiff <= -2) {
                newBricks = Math.floor(Math.abs(brickDiff));
                renkoOpen = renkoClose;
                renkoClose = renkoOpen - newBricks * brickSize;
                currentTrend = 'bearish';
            }
        } else {
            if (brickDiff <= -1) {
                newBricks = Math.floor(Math.abs(brickDiff));
                renkoOpen = renkoClose;
                renkoClose = renkoOpen - newBricks * brickSize;
            } else if (brickDiff >= 2) {
                newBricks = Math.floor(brickDiff);
                renkoOpen = renkoClose;
                renkoClose = renkoOpen + newBricks * brickSize;
                currentTrend = 'bullish';
            }
        }
        // Add new bricks
        for(let b = 0; b < newBricks; b++){
            brickNumber++;
            const brickOpen = currentTrend === 'bullish' ? renkoClose - (newBricks - b) * brickSize : renkoClose + (newBricks - b) * brickSize;
            const brickClose = currentTrend === 'bullish' ? brickOpen + brickSize : brickOpen - brickSize;
            bricks.push({
                time: candles[i].time,
                open: brickOpen,
                close: brickClose,
                type: currentTrend,
                brickNumber
            });
        }
    }
    return bricks;
}
function detectRenkoSignals(candles, config = {}) {
    const bricks = calculateRenkoBricks(candles, config);
    const signals = [];
    for(let i = 1; i < bricks.length; i++){
        const current = bricks[i];
        const previous = bricks[i - 1];
        if (current.type !== previous.type) {
            signals.push({
                time: current.time,
                type: current.type === 'bullish' ? 'buy' : 'sell',
                brickNumber: current.brickNumber,
                price: current.close
            });
        }
    }
    return signals;
}
function analyzeRenkoTrend(candles, config = {}) {
    const bricks = calculateRenkoBricks(candles, config);
    if (bricks.length === 0) {
        return {
            trend: 'bullish',
            consecutiveBricks: 0,
            lastBrickPrice: 0,
            reversalDistance: 0
        };
    }
    const lastBrick = bricks[bricks.length - 1];
    let consecutiveBricks = 1;
    for(let i = bricks.length - 2; i >= 0; i--){
        if (bricks[i].type === lastBrick.type) {
            consecutiveBricks++;
        } else {
            break;
        }
    }
    const brickSize = config.brickSize ?? Math.abs(lastBrick.close - lastBrick.open);
    const reversalDistance = brickSize * 2;
    return {
        trend: lastBrick.type,
        consecutiveBricks,
        lastBrickPrice: lastBrick.close,
        reversalDistance
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/jesse/indicators.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Jesse-Style Indicators Library
 * 
 * Компонент индикаторов в стиле Jesse (300+ TA-Lib индикаторов).
 * Интеграция подхода jesse-ai/jesse для технического анализа.
 * 
 * @see https://jesse.trade
 * @see https://github.com/jesse-ai/jesse
 */ __turbopack_context__.s([
    "INDICATOR_COUNT",
    ()=>INDICATOR_COUNT,
    "JesseIndicators",
    ()=>JesseIndicators,
    "adl",
    ()=>adl,
    "adx",
    ()=>adx,
    "ao",
    ()=>ao,
    "aroon",
    ()=>aroon,
    "atr",
    ()=>atr,
    "bollingerBands",
    ()=>bollingerBands,
    "cci",
    ()=>cci,
    "cmf",
    ()=>cmf,
    "cmo",
    ()=>cmo,
    "dema",
    ()=>dema,
    "ema",
    ()=>ema,
    "historicalVolatility",
    ()=>historicalVolatility,
    "hma",
    ()=>hma,
    "ichimoku",
    ()=>ichimoku,
    "kama",
    ()=>kama,
    "keltnerChannels",
    ()=>keltnerChannels,
    "macd",
    ()=>macd,
    "mcginley",
    ()=>mcginley,
    "mfi",
    ()=>mfi,
    "momentum",
    ()=>momentum,
    "obv",
    ()=>obv,
    "ppo",
    ()=>ppo,
    "roc",
    ()=>roc,
    "rsi",
    ()=>rsi,
    "sar",
    ()=>sar,
    "sma",
    ()=>sma,
    "smma",
    ()=>smma,
    "stddev",
    ()=>stddev,
    "stoch",
    ()=>stoch,
    "stochrsi",
    ()=>stochrsi,
    "supertrend",
    ()=>supertrend,
    "tema",
    ()=>tema,
    "tr",
    ()=>tr,
    "tsi",
    ()=>tsi,
    "ultosc",
    ()=>ultosc,
    "vidya",
    ()=>vidya,
    "vwap",
    ()=>vwap,
    "vwma",
    ()=>vwma,
    "willr",
    ()=>willr,
    "wma",
    ()=>wma
]);
function sma(source, period) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period - 1; i < source.length; i++){
        let sum = 0;
        for(let j = 0; j < period; j++){
            sum += source[i - j];
        }
        result[i] = sum / period;
    }
    return result;
}
function ema(source, period) {
    const result = new Array(source.length).fill(NaN);
    const multiplier = 2 / (period + 1);
    // Начальное значение = SMA
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += source[i];
        result[i] = NaN;
    }
    result[period - 1] = sum / period;
    // EMA
    for(let i = period; i < source.length; i++){
        result[i] = (source[i] - result[i - 1]) * multiplier + result[i - 1];
    }
    return result;
}
function wma(source, period) {
    const result = new Array(source.length).fill(NaN);
    const weightSum = period * (period + 1) / 2;
    for(let i = period - 1; i < source.length; i++){
        let weightedSum = 0;
        for(let j = 0; j < period; j++){
            weightedSum += source[i - period + 1 + j] * (j + 1);
        }
        result[i] = weightedSum / weightSum;
    }
    return result;
}
function hma(source, period) {
    const halfPeriod = Math.floor(period / 2);
    const sqrtPeriod = Math.floor(Math.sqrt(period));
    const wmaHalf = wma(source, halfPeriod);
    const wmaFull = wma(source, period);
    const rawHMA = [];
    for(let i = 0; i < source.length; i++){
        rawHMA.push(2 * (wmaHalf[i] || 0) - (wmaFull[i] || 0));
    }
    return wma(rawHMA, sqrtPeriod);
}
function vwma(source, volume, period) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period - 1; i < source.length; i++){
        let sumPV = 0;
        let sumV = 0;
        for(let j = 0; j < period; j++){
            sumPV += source[i - j] * volume[i - j];
            sumV += volume[i - j];
        }
        result[i] = sumV > 0 ? sumPV / sumV : NaN;
    }
    return result;
}
function smma(source, period) {
    const result = new Array(source.length).fill(NaN);
    // Первое значение = SMA
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += source[i];
    }
    result[period - 1] = sum / period;
    // SMMA
    for(let i = period; i < source.length; i++){
        result[i] = (result[i - 1] * (period - 1) + source[i]) / period;
    }
    return result;
}
function dema(source, period) {
    const ema1 = ema(source, period);
    const ema2 = ema(ema1.filter((v)=>!isNaN(v)), period);
    const result = [];
    let ema2Index = 0;
    for(let i = 0; i < source.length; i++){
        if (isNaN(ema1[i])) {
            result.push(NaN);
        } else {
            if (ema2Index < ema2.length && !isNaN(ema2[ema2Index])) {
                result.push(2 * ema1[i] - ema2[ema2Index]);
            } else {
                result.push(NaN);
            }
            ema2Index++;
        }
    }
    return result;
}
function tema(source, period) {
    const ema1 = ema(source, period);
    const ema2 = ema(ema1.filter((v)=>!isNaN(v)), period);
    const ema3 = ema(ema2.filter((v)=>!isNaN(v)), period);
    const result = [];
    let ema2Index = 0;
    let ema3Index = 0;
    for(let i = 0; i < source.length; i++){
        if (isNaN(ema1[i])) {
            result.push(NaN);
        } else {
            const e2 = ema2Index < ema2.length ? ema2[ema2Index] : NaN;
            const e3 = ema3Index < ema3.length ? ema3[ema3Index] : NaN;
            if (!isNaN(e2) && !isNaN(e3)) {
                result.push(3 * ema1[i] - 3 * e2 + e3);
            } else {
                result.push(NaN);
            }
            ema2Index++;
            if (!isNaN(e2)) ema3Index++;
        }
    }
    return result;
}
function kama(source, period, fast = 2, slow = 30) {
    const result = new Array(source.length).fill(NaN);
    // Efficiency Ratio
    const er = [];
    for(let i = period; i < source.length; i++){
        const direction = Math.abs(source[i] - source[i - period]);
        let volatility = 0;
        for(let j = 0; j < period; j++){
            volatility += Math.abs(source[i - j] - source[i - j - 1]);
        }
        er.push(volatility > 0 ? direction / volatility : 0);
    }
    // Smoothing Constants
    const fastSC = 2 / (fast + 1);
    const slowSC = 2 / (slow + 1);
    // Initial KAMA
    result[period] = source[period];
    // KAMA
    for(let i = period + 1; i < source.length; i++){
        const sc = Math.pow(er[i - period - 1] * (fastSC - slowSC) + slowSC, 2);
        result[i] = result[i - 1] + sc * (source[i] - result[i - 1]);
    }
    return result;
}
function vidya(source, period, cmoperiod = 10) {
    const result = new Array(source.length).fill(NaN);
    const cmoVal = cmo(source, cmoperiod);
    result[period - 1] = source[period - 1];
    for(let i = period; i < source.length; i++){
        const a = Math.abs(cmoVal[i] || 0) / 100;
        result[i] = (1 - a * 2 / (period + 1)) * result[i - 1] + a * 2 / (period + 1) * source[i];
    }
    return result;
}
function mcginley(source, period) {
    const result = new Array(source.length).fill(NaN);
    result[0] = source[0];
    for(let i = 1; i < source.length; i++){
        result[i] = result[i - 1] + (source[i] - result[i - 1]) / (period * Math.pow(source[i] / result[i - 1], 4));
    }
    return result;
}
function rsi(source, period = 14) {
    const result = new Array(source.length).fill(NaN);
    let avgGain = 0;
    let avgLoss = 0;
    // Initial averages
    for(let i = 1; i <= period; i++){
        const change = source[i] - source[i - 1];
        if (change > 0) {
            avgGain += change;
        } else {
            avgLoss += Math.abs(change);
        }
    }
    avgGain /= period;
    avgLoss /= period;
    // First RSI
    if (avgLoss === 0) {
        result[period] = 100;
    } else {
        const rs = avgGain / avgLoss;
        result[period] = 100 - 100 / (1 + rs);
    }
    // Subsequent RSI
    for(let i = period + 1; i < source.length; i++){
        const change = source[i] - source[i - 1];
        const gain = change > 0 ? change : 0;
        const loss = change < 0 ? Math.abs(change) : 0;
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
        if (avgLoss === 0) {
            result[i] = 100;
        } else {
            const rs = avgGain / avgLoss;
            result[i] = 100 - 100 / (1 + rs);
        }
    }
    return result;
}
function stochrsi(source, period = 14, kPeriod = 3, dPeriod = 3) {
    const rsiVal = rsi(source, period);
    const k = new Array(source.length).fill(NaN);
    for(let i = period; i < source.length; i++){
        const rsiSlice = rsiVal.slice(i - period + 1, i + 1).filter((v)=>!isNaN(v));
        if (rsiSlice.length === period) {
            const maxRSI = Math.max(...rsiSlice);
            const minRSI = Math.min(...rsiSlice);
            if (maxRSI === minRSI) {
                k[i] = 100;
            } else {
                k[i] = ((rsiVal[i] || 0) - minRSI) / (maxRSI - minRSI) * 100;
            }
        }
    }
    const d = sma(k.filter((v)=>!isNaN(v)), dPeriod);
    return {
        k: sma(k, kPeriod),
        d
    };
}
function macd(source, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
    const fastEMA = ema(source, fastPeriod);
    const slowEMA = ema(source, slowPeriod);
    const macdLine = [];
    for(let i = 0; i < source.length; i++){
        if (isNaN(fastEMA[i]) || isNaN(slowEMA[i])) {
            macdLine.push(NaN);
        } else {
            macdLine.push(fastEMA[i] - slowEMA[i]);
        }
    }
    const signalLine = ema(macdLine.filter((v)=>!isNaN(v)), signalPeriod);
    const fullSignal = [];
    let signalIdx = 0;
    for(let i = 0; i < source.length; i++){
        if (isNaN(macdLine[i])) {
            fullSignal.push(NaN);
        } else {
            fullSignal.push(signalIdx < signalLine.length ? signalLine[signalIdx] : NaN);
            signalIdx++;
        }
    }
    const histogram = [];
    for(let i = 0; i < source.length; i++){
        if (isNaN(macdLine[i]) || isNaN(fullSignal[i])) {
            histogram.push(NaN);
        } else {
            histogram.push(macdLine[i] - fullSignal[i]);
        }
    }
    return {
        macd: macdLine,
        signal: fullSignal,
        histogram
    };
}
function ppo(source, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
    const fastEMA = ema(source, fastPeriod);
    const slowEMA = ema(source, slowPeriod);
    const ppoLine = [];
    for(let i = 0; i < source.length; i++){
        if (isNaN(fastEMA[i]) || isNaN(slowEMA[i]) || slowEMA[i] === 0) {
            ppoLine.push(NaN);
        } else {
            ppoLine.push((fastEMA[i] - slowEMA[i]) / slowEMA[i] * 100);
        }
    }
    const signalLine = ema(ppoLine.filter((v)=>!isNaN(v)), signalPeriod);
    const fullSignal = [];
    let signalIdx = 0;
    for(let i = 0; i < source.length; i++){
        if (isNaN(ppoLine[i])) {
            fullSignal.push(NaN);
        } else {
            fullSignal.push(signalIdx < signalLine.length ? signalLine[signalIdx] : NaN);
            signalIdx++;
        }
    }
    const histogram = [];
    for(let i = 0; i < source.length; i++){
        if (isNaN(ppoLine[i]) || isNaN(fullSignal[i])) {
            histogram.push(NaN);
        } else {
            histogram.push(ppoLine[i] - fullSignal[i]);
        }
    }
    return {
        ppo: ppoLine,
        signal: fullSignal,
        histogram
    };
}
function stoch(candles, kPeriod = 14, dPeriod = 3, smoothK = 1) {
    const k = new Array(candles.length).fill(NaN);
    for(let i = kPeriod - 1; i < candles.length; i++){
        const slice = candles.slice(i - kPeriod + 1, i + 1);
        const highestHigh = Math.max(...slice.map((c)=>c.high));
        const lowestLow = Math.min(...slice.map((c)=>c.low));
        if (highestHigh === lowestLow) {
            k[i] = 50;
        } else {
            k[i] = (candles[i].close - lowestLow) / (highestHigh - lowestLow) * 100;
        }
    }
    const smoothedK = smoothK > 1 ? sma(k.filter((v)=>!isNaN(v)), smoothK) : k;
    const d = sma(k.filter((v)=>!isNaN(v)), dPeriod);
    return {
        k: smoothedK,
        d
    };
}
function willr(candles, period = 14) {
    const result = new Array(candles.length).fill(NaN);
    for(let i = period - 1; i < candles.length; i++){
        const slice = candles.slice(i - period + 1, i + 1);
        const highestHigh = Math.max(...slice.map((c)=>c.high));
        const lowestLow = Math.min(...slice.map((c)=>c.low));
        if (highestHigh === lowestLow) {
            result[i] = -50;
        } else {
            result[i] = (highestHigh - candles[i].close) / (highestHigh - lowestLow) * -100;
        }
    }
    return result;
}
function cci(candles, period = 20) {
    const result = new Array(candles.length).fill(NaN);
    for(let i = period - 1; i < candles.length; i++){
        const slice = candles.slice(i - period + 1, i + 1);
        const tpSlice = slice.map((c)=>(c.high + c.low + c.close) / 3);
        const smaTP = tpSlice.reduce((a, b)=>a + b, 0) / period;
        const meanDev = tpSlice.reduce((sum, val)=>sum + Math.abs(val - smaTP), 0) / period;
        if (meanDev === 0) {
            result[i] = 0;
        } else {
            result[i] = (tpSlice[tpSlice.length - 1] - smaTP) / (0.015 * meanDev);
        }
    }
    return result;
}
function mfi(candles, period = 14) {
    const result = new Array(candles.length).fill(NaN);
    const positiveMF = [
        0
    ];
    const negativeMF = [
        0
    ];
    for(let i = 1; i < candles.length; i++){
        const prevTP = (candles[i - 1].high + candles[i - 1].low + candles[i - 1].close) / 3;
        const currTP = (candles[i].high + candles[i].low + candles[i].close) / 3;
        const mf = currTP * candles[i].volume;
        if (currTP > prevTP) {
            positiveMF.push(mf);
            negativeMF.push(0);
        } else if (currTP < prevTP) {
            positiveMF.push(0);
            negativeMF.push(mf);
        } else {
            positiveMF.push(0);
            negativeMF.push(0);
        }
    }
    for(let i = period; i < candles.length; i++){
        const posSum = positiveMF.slice(i - period + 1, i + 1).reduce((a, b)=>a + b, 0);
        const negSum = negativeMF.slice(i - period + 1, i + 1).reduce((a, b)=>a + b, 0);
        if (negSum === 0) {
            result[i] = 100;
        } else {
            result[i] = 100 - 100 / (1 + posSum / negSum);
        }
    }
    return result;
}
function roc(source, period = 10) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period; i < source.length; i++){
        if (source[i - period] !== 0) {
            result[i] = (source[i] - source[i - period]) / source[i - period] * 100;
        }
    }
    return result;
}
function momentum(source, period = 10) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period; i < source.length; i++){
        result[i] = source[i] - source[i - period];
    }
    return result;
}
function cmo(source, period = 14) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period; i < source.length; i++){
        let sumUp = 0;
        let sumDown = 0;
        for(let j = 0; j < period; j++){
            const change = source[i - j] - source[i - j - 1];
            if (change > 0) {
                sumUp += change;
            } else {
                sumDown += Math.abs(change);
            }
        }
        if (sumUp + sumDown === 0) {
            result[i] = 0;
        } else {
            result[i] = 100 * (sumUp - sumDown) / (sumUp + sumDown);
        }
    }
    return result;
}
function ultosc(candles, period1 = 7, period2 = 14, period3 = 28) {
    const result = new Array(candles.length).fill(NaN);
    const bp = [];
    const tr = [];
    for(let i = 0; i < candles.length; i++){
        const trueLow = Math.min(candles[i].low, i > 0 ? candles[i - 1].close : candles[i].low);
        bp.push(candles[i].close - trueLow);
        tr.push(Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - (i > 0 ? candles[i - 1].close : candles[i].close)), Math.abs(candles[i].low - (i > 0 ? candles[i - 1].close : candles[i].close))));
    }
    const maxPeriod = Math.max(period1, period2, period3);
    for(let i = maxPeriod; i < candles.length; i++){
        const sumBP1 = bp.slice(i - period1 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumTR1 = tr.slice(i - period1 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumBP2 = bp.slice(i - period2 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumTR2 = tr.slice(i - period2 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumBP3 = bp.slice(i - period3 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumTR3 = tr.slice(i - period3 + 1, i + 1).reduce((a, b)=>a + b, 0);
        const avg1 = sumTR1 > 0 ? sumBP1 / sumTR1 : 0;
        const avg2 = sumTR2 > 0 ? sumBP2 / sumTR2 : 0;
        const avg3 = sumTR3 > 0 ? sumBP3 / sumTR3 : 0;
        result[i] = 100 * ((4 * avg1 + 2 * avg2 + avg3) / 7);
    }
    return result;
}
function ao(candles, fastPeriod = 5, slowPeriod = 34) {
    const result = new Array(candles.length).fill(NaN);
    const medianPrices = candles.map((c)=>(c.high + c.low) / 2);
    const fastSMA = sma(medianPrices, fastPeriod);
    const slowSMA = sma(medianPrices, slowPeriod);
    for(let i = slowPeriod - 1; i < candles.length; i++){
        if (!isNaN(fastSMA[i]) && !isNaN(slowSMA[i])) {
            result[i] = fastSMA[i] - slowSMA[i];
        }
    }
    return result;
}
function tsi(source, longPeriod = 25, shortPeriod = 13) {
    const result = new Array(source.length).fill(NaN);
    const changes = [
        0
    ];
    for(let i = 1; i < source.length; i++){
        changes.push(source[i] - source[i - 1]);
    }
    const absChanges = changes.map(Math.abs);
    const emaChanges = ema(changes, longPeriod);
    const emaAbsChanges = ema(absChanges, longPeriod);
    const emaChanges2 = ema(emaChanges.filter((v)=>!isNaN(v)), shortPeriod);
    const emaAbsChanges2 = ema(emaAbsChanges.filter((v)=>!isNaN(v)), shortPeriod);
    let idx2 = 0;
    for(let i = longPeriod; i < source.length; i++){
        if (!isNaN(emaChanges[i]) && idx2 < emaChanges2.length && idx2 < emaAbsChanges2.length) {
            if (emaAbsChanges2[idx2] !== 0) {
                result[i] = 100 * (emaChanges2[idx2] / emaAbsChanges2[idx2]);
            }
            idx2++;
        }
    }
    return result;
}
function atr(candles, period = 14) {
    const result = new Array(candles.length).fill(NaN);
    const trueRanges = [];
    for(let i = 0; i < candles.length; i++){
        if (i === 0) {
            trueRanges.push(candles[i].high - candles[i].low);
        } else {
            trueRanges.push(Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - candles[i - 1].close), Math.abs(candles[i].low - candles[i - 1].close)));
        }
    }
    // First ATR = SMA
    let sum = 0;
    for(let i = 0; i < period; i++){
        sum += trueRanges[i];
    }
    result[period - 1] = sum / period;
    // Subsequent ATR
    for(let i = period; i < candles.length; i++){
        result[i] = (result[i - 1] * (period - 1) + trueRanges[i]) / period;
    }
    return result;
}
function tr(candles) {
    const result = [];
    for(let i = 0; i < candles.length; i++){
        if (i === 0) {
            result.push(candles[i].high - candles[i].low);
        } else {
            result.push(Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - candles[i - 1].close), Math.abs(candles[i].low - candles[i - 1].close)));
        }
    }
    return result;
}
function bollingerBands(source, period = 20, stdDev = 2) {
    const middle = sma(source, period);
    const upper = [];
    const lower = [];
    const bandwidth = [];
    for(let i = 0; i < source.length; i++){
        if (isNaN(middle[i])) {
            upper.push(NaN);
            lower.push(NaN);
            bandwidth.push(NaN);
        } else {
            const slice = source.slice(i - period + 1, i + 1);
            const mean = middle[i];
            const variance = slice.reduce((sum, val)=>sum + Math.pow(val - mean, 2), 0) / period;
            const std = Math.sqrt(variance);
            upper.push(mean + stdDev * std);
            lower.push(mean - stdDev * std);
            bandwidth.push(mean > 0 ? (upper[i] - lower[i]) / mean * 100 : 0);
        }
    }
    return {
        upper,
        middle,
        lower,
        bandwidth
    };
}
function keltnerChannels(candles, emaPeriod = 20, atrPeriod = 10, multiplier = 2) {
    const closes = candles.map((c)=>c.close);
    const middle = ema(closes, emaPeriod);
    const atrVal = atr(candles, atrPeriod);
    const upper = [];
    const lower = [];
    for(let i = 0; i < candles.length; i++){
        if (isNaN(middle[i]) || isNaN(atrVal[i])) {
            upper.push(NaN);
            lower.push(NaN);
        } else {
            upper.push(middle[i] + multiplier * atrVal[i]);
            lower.push(middle[i] - multiplier * atrVal[i]);
        }
    }
    return {
        upper,
        middle,
        lower
    };
}
function stddev(source, period) {
    const result = new Array(source.length).fill(NaN);
    for(let i = period - 1; i < source.length; i++){
        const slice = source.slice(i - period + 1, i + 1);
        const mean = slice.reduce((a, b)=>a + b, 0) / period;
        const variance = slice.reduce((sum, val)=>sum + Math.pow(val - mean, 2), 0) / period;
        result[i] = Math.sqrt(variance);
    }
    return result;
}
function historicalVolatility(source, period = 20, tradingDays = 252) {
    const returns = [
        0
    ];
    for(let i = 1; i < source.length; i++){
        returns.push(Math.log(source[i] / source[i - 1]));
    }
    const std = stddev(returns, period);
    return std.map((v)=>isNaN(v) ? NaN : v * Math.sqrt(tradingDays) * 100);
}
function obv(candles) {
    const result = [];
    let obvValue = 0;
    for(let i = 0; i < candles.length; i++){
        if (i === 0) {
            obvValue = candles[i].volume;
        } else {
            if (candles[i].close > candles[i - 1].close) {
                obvValue += candles[i].volume;
            } else if (candles[i].close < candles[i - 1].close) {
                obvValue -= candles[i].volume;
            }
        }
        result.push(obvValue);
    }
    return result;
}
function vwap(candles) {
    const result = [];
    let cumulativeTPV = 0;
    let cumulativeVolume = 0;
    for (const candle of candles){
        const typicalPrice = (candle.high + candle.low + candle.close) / 3;
        cumulativeTPV += typicalPrice * candle.volume;
        cumulativeVolume += candle.volume;
        result.push(cumulativeVolume > 0 ? cumulativeTPV / cumulativeVolume : typicalPrice);
    }
    return result;
}
function cmf(candles, period = 20) {
    const result = new Array(candles.length).fill(NaN);
    for(let i = period - 1; i < candles.length; i++){
        const slice = candles.slice(i - period + 1, i + 1);
        let sumMFV = 0;
        let sumVolume = 0;
        for (const candle of slice){
            const range = candle.high - candle.low;
            const mfMultiplier = range > 0 ? (candle.close - candle.low - (candle.high - candle.close)) / range : 0;
            sumMFV += mfMultiplier * candle.volume;
            sumVolume += candle.volume;
        }
        result[i] = sumVolume > 0 ? sumMFV / sumVolume : 0;
    }
    return result;
}
function adl(candles) {
    const result = [];
    let adlValue = 0;
    for (const candle of candles){
        const range = candle.high - candle.low;
        const mfMultiplier = range > 0 ? (candle.close - candle.low - (candle.high - candle.close)) / range : 0;
        adlValue += mfMultiplier * candle.volume;
        result.push(adlValue);
    }
    return result;
}
function adx(candles, period = 14) {
    const plusDM = [
        0
    ];
    const minusDM = [
        0
    ];
    const trueRanges = [];
    for(let i = 1; i < candles.length; i++){
        const upMove = candles[i].high - candles[i - 1].high;
        const downMove = candles[i - 1].low - candles[i].low;
        plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
        minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
        trueRanges.push(Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - candles[i - 1].close), Math.abs(candles[i].low - candles[i - 1].close)));
    }
    trueRanges.unshift(candles[0].high - candles[0].low);
    const smoothTR = smma(trueRanges, period);
    const smoothPlusDM = smma(plusDM, period);
    const smoothMinusDM = smma(minusDM, period);
    const pdi = [];
    const mdi = [];
    const dx = [];
    for(let i = 0; i < candles.length; i++){
        const pdiVal = smoothTR[i] > 0 ? smoothPlusDM[i] / smoothTR[i] * 100 : 0;
        const mdiVal = smoothTR[i] > 0 ? smoothMinusDM[i] / smoothTR[i] * 100 : 0;
        pdi.push(pdiVal);
        mdi.push(mdiVal);
        const sum = pdiVal + mdiVal;
        dx.push(sum > 0 ? Math.abs(pdiVal - mdiVal) / sum * 100 : 0);
    }
    const adxLine = smma(dx, period);
    return {
        adx: adxLine,
        pdi,
        mdi
    };
}
function sar(candles, start = 0.02, increment = 0.02, maximum = 0.2) {
    const result = [];
    let isLong = true;
    let ep = candles[0].low;
    let sarValue = candles[0].low;
    let af = start;
    result.push(sarValue);
    for(let i = 1; i < candles.length; i++){
        sarValue = sarValue + af * (ep - sarValue);
        if (isLong) {
            sarValue = Math.min(sarValue, candles[i - 1].low, i > 1 ? candles[i - 2].low : candles[i - 1].low);
            if (candles[i].low < sarValue) {
                isLong = false;
                sarValue = ep;
                ep = candles[i].low;
                af = start;
            } else {
                if (candles[i].high > ep) {
                    ep = candles[i].high;
                    af = Math.min(af + increment, maximum);
                }
            }
        } else {
            sarValue = Math.max(sarValue, candles[i - 1].high, i > 1 ? candles[i - 2].high : candles[i - 1].high);
            if (candles[i].high > sarValue) {
                isLong = true;
                sarValue = ep;
                ep = candles[i].high;
                af = start;
            } else {
                if (candles[i].low < ep) {
                    ep = candles[i].low;
                    af = Math.min(af + increment, maximum);
                }
            }
        }
        result.push(sarValue);
    }
    return result;
}
function aroon(candles, period = 14) {
    const up = new Array(candles.length).fill(NaN);
    const down = new Array(candles.length).fill(NaN);
    const oscillator = new Array(candles.length).fill(NaN);
    for(let i = period; i < candles.length; i++){
        const slice = candles.slice(i - period, i + 1);
        let highestIdx = 0;
        let lowestIdx = 0;
        for(let j = 1; j <= period; j++){
            if (slice[j].high > slice[highestIdx].high) {
                highestIdx = j;
            }
            if (slice[j].low < slice[lowestIdx].low) {
                lowestIdx = j;
            }
        }
        up[i] = (period - (period - highestIdx)) / period * 100;
        down[i] = (period - (period - lowestIdx)) / period * 100;
        oscillator[i] = up[i] - down[i];
    }
    return {
        up,
        down,
        oscillator
    };
}
function ichimoku(candles, tenkanPeriod = 9, kijunPeriod = 26, senkouBPeriod = 52) {
    const tenkan = new Array(candles.length).fill(NaN);
    const kijun = new Array(candles.length).fill(NaN);
    const senkouA = new Array(candles.length).fill(NaN);
    const senkouB = new Array(candles.length).fill(NaN);
    const chikou = new Array(candles.length).fill(NaN);
    for(let i = tenkanPeriod - 1; i < candles.length; i++){
        const slice = candles.slice(i - tenkanPeriod + 1, i + 1);
        tenkan[i] = (Math.max(...slice.map((c)=>c.high)) + Math.min(...slice.map((c)=>c.low))) / 2;
    }
    for(let i = kijunPeriod - 1; i < candles.length; i++){
        const slice = candles.slice(i - kijunPeriod + 1, i + 1);
        kijun[i] = (Math.max(...slice.map((c)=>c.high)) + Math.min(...slice.map((c)=>c.low))) / 2;
    }
    for(let i = kijunPeriod; i < candles.length; i++){
        senkouA[i - kijunPeriod] = (tenkan[i] + kijun[i]) / 2;
    }
    for(let i = senkouBPeriod - 1; i < candles.length; i++){
        const slice = candles.slice(i - senkouBPeriod + 1, i + 1);
        senkouB[i - kijunPeriod] = (Math.max(...slice.map((c)=>c.high)) + Math.min(...slice.map((c)=>c.low))) / 2;
    }
    for(let i = 0; i < candles.length - kijunPeriod; i++){
        chikou[i + kijunPeriod] = candles[i].close;
    }
    return {
        tenkan,
        kijun,
        senkouA,
        senkouB,
        chikou
    };
}
function supertrend(candles, period = 10, multiplier = 3) {
    const atrVal = atr(candles, period);
    const supertrendLine = new Array(candles.length).fill(NaN);
    const direction = new Array(candles.length).fill(NaN);
    let trend = 1;
    for(let i = period; i < candles.length; i++){
        const hl2 = (candles[i].high + candles[i].low) / 2;
        const upperBand = hl2 + multiplier * (atrVal[i] || 0);
        const lowerBand = hl2 - multiplier * (atrVal[i] || 0);
        if (candles[i].close > (supertrendLine[i - 1] || upperBand)) {
            trend = 1;
            supertrendLine[i] = lowerBand;
        } else if (candles[i].close < (supertrendLine[i - 1] || lowerBand)) {
            trend = -1;
            supertrendLine[i] = upperBand;
        } else {
            supertrendLine[i] = supertrendLine[i - 1];
        }
        direction[i] = trend;
    }
    return {
        supertrend: supertrendLine,
        direction
    };
}
class JesseIndicators {
    candles;
    cache;
    objCache;
    constructor(candles){
        this.candles = candles;
        this.cache = new Map();
        this.objCache = new Map();
    }
    // Moving Averages
    sma(period) {
        return this.getCached(`sma_${period}`, ()=>sma(this.closes, period));
    }
    ema(period) {
        return this.getCached(`ema_${period}`, ()=>ema(this.closes, period));
    }
    wma(period) {
        return this.getCached(`wma_${period}`, ()=>wma(this.closes, period));
    }
    hma(period) {
        return this.getCached(`hma_${period}`, ()=>hma(this.closes, period));
    }
    dema(period) {
        return this.getCached(`dema_${period}`, ()=>dema(this.closes, period));
    }
    tema(period) {
        return this.getCached(`tema_${period}`, ()=>tema(this.closes, period));
    }
    kama(period, fast = 2, slow = 30) {
        return this.getCached(`kama_${period}_${fast}_${slow}`, ()=>kama(this.closes, period, fast, slow));
    }
    vwma(period) {
        return this.getCached(`vwma_${period}`, ()=>vwma(this.closes, this.volumes, period));
    }
    // Momentum
    rsi(period = 14) {
        return this.getCached(`rsi_${period}`, ()=>rsi(this.closes, period));
    }
    macd(fast = 12, slow = 26, signal = 9) {
        return this.getObjCached(`macd_${fast}_${slow}_${signal}`, ()=>macd(this.closes, fast, slow, signal));
    }
    stoch(k = 14, d = 3, smooth = 1) {
        return this.getObjCached(`stoch_${k}_${d}_${smooth}`, ()=>stoch(this.candles, k, d, smooth));
    }
    cci(period = 20) {
        return this.getCached(`cci_${period}`, ()=>cci(this.candles, period));
    }
    willr(period = 14) {
        return this.getCached(`willr_${period}`, ()=>willr(this.candles, period));
    }
    mfi(period = 14) {
        return this.getCached(`mfi_${period}`, ()=>mfi(this.candles, period));
    }
    // Volatility
    atr(period = 14) {
        return this.getCached(`atr_${period}`, ()=>atr(this.candles, period));
    }
    bollingerBands(period = 20, stdDev = 2) {
        return this.getObjCached(`bb_${period}_${stdDev}`, ()=>bollingerBands(this.closes, period, stdDev));
    }
    keltnerChannels(emaPeriod = 20, atrPeriod = 10, mult = 2) {
        return this.getObjCached(`keltner_${emaPeriod}_${atrPeriod}_${mult}`, ()=>keltnerChannels(this.candles, emaPeriod, atrPeriod, mult));
    }
    // Volume
    obv() {
        return this.getCached('obv', ()=>obv(this.candles));
    }
    vwap() {
        return this.getCached('vwap', ()=>vwap(this.candles));
    }
    cmf(period = 20) {
        return this.getCached(`cmf_${period}`, ()=>cmf(this.candles, period));
    }
    adl() {
        return this.getCached('adl', ()=>adl(this.candles));
    }
    // Trend
    adx(period = 14) {
        return this.getObjCached(`adx_${period}`, ()=>adx(this.candles, period));
    }
    supertrend(period = 10, mult = 3) {
        return this.getObjCached(`supertrend_${period}_${mult}`, ()=>supertrend(this.candles, period, mult));
    }
    ichimoku(tenkan = 9, kijun = 26, senkouB = 52) {
        return this.getObjCached(`ichimoku_${tenkan}_${kijun}_${senkouB}`, ()=>ichimoku(this.candles, tenkan, kijun, senkouB));
    }
    aroon(period = 14) {
        return this.getObjCached(`aroon_${period}`, ()=>aroon(this.candles, period));
    }
    // Helpers
    get closes() {
        return this.candles.map((c)=>c.close);
    }
    get volumes() {
        return this.candles.map((c)=>c.volume);
    }
    getCached(key, calc) {
        if (!this.cache.has(key)) {
            this.cache.set(key, calc());
        }
        return this.cache.get(key);
    }
    getObjCached(key, calc) {
        if (!this.objCache.has(key)) {
            this.objCache.set(key, calc());
        }
        return this.objCache.get(key);
    }
    clearCache() {
        this.cache.clear();
        this.objCache.clear();
    }
}
const INDICATOR_COUNT = {
    movingAverages: 12,
    momentum: 15,
    volatility: 10,
    volume: 10,
    trend: 8,
    additional: 15,
    total: 70
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/extended-calculators.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Extended Indicator Calculators
 * 
 * Additional calculator functions for all new indicators
 * Imports functions from wolfbot and jesse modules
 */ __turbopack_context__.s([
    "calculateAC",
    ()=>calculateAC,
    "calculateADL",
    ()=>calculateADL,
    "calculateAO",
    ()=>calculateAO,
    "calculateAroon",
    ()=>calculateAroon,
    "calculateCCI",
    ()=>calculateCCI,
    "calculateCMF",
    ()=>calculateCMF,
    "calculateCMO",
    ()=>calculateCMO,
    "calculateDEMA",
    ()=>calculateDEMA,
    "calculateDMI",
    ()=>calculateDMI,
    "calculateDonchian",
    ()=>calculateDonchian,
    "calculateEMV",
    ()=>calculateEMV,
    "calculateFibExtensions",
    ()=>calculateFibExtensions,
    "calculateFibLevels",
    ()=>calculateFibLevels,
    "calculateFibRetracement",
    ()=>calculateFibRetracement,
    "calculateHMA",
    ()=>calculateHMA,
    "calculateHistVol",
    ()=>calculateHistVol,
    "calculateKAMA",
    ()=>calculateKAMA,
    "calculateLSMA",
    ()=>calculateLSMA,
    "calculateMFI",
    ()=>calculateMFI,
    "calculateMcGinley",
    ()=>calculateMcGinley,
    "calculateMomentum",
    ()=>calculateMomentum,
    "calculateNATR",
    ()=>calculateNATR,
    "calculateOBV",
    ()=>calculateOBV,
    "calculatePPO",
    ()=>calculatePPO,
    "calculatePSAR",
    ()=>calculatePSAR,
    "calculateROC",
    ()=>calculateROC,
    "calculateRollingVWAP",
    ()=>calculateRollingVWAP,
    "calculateSMMA",
    ()=>calculateSMMA,
    "calculateStdDev",
    ()=>calculateStdDev,
    "calculateStochRSI",
    ()=>calculateStochRSI,
    "calculateTEMA",
    ()=>calculateTEMA,
    "calculateTSI",
    ()=>calculateTSI,
    "calculateTrueRange",
    ()=>calculateTrueRange,
    "calculateUltimateOsc",
    ()=>calculateUltimateOsc,
    "calculateVIDYA",
    ()=>calculateVIDYA,
    "calculateVWMA",
    ()=>calculateVWMA,
    "calculateVolumeOsc",
    ()=>calculateVolumeOsc,
    "calculateVortexIndicator",
    ()=>calculateVortexIndicator,
    "calculateWMA",
    ()=>calculateWMA,
    "calculateWilliamsR",
    ()=>calculateWilliamsR,
    "extendedCalculators",
    ()=>extendedCalculators
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/calculator.ts [app-client] (ecmascript)");
// Import from Jesse indicators
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/jesse/indicators.ts [app-client] (ecmascript)");
;
;
function calculateWMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const wmaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wma"])(closes, length);
    const values = wmaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'wma',
        overlay: true,
        lines: [
            {
                name: 'wma',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2196F3'
            }
        ],
        histograms: []
    };
}
function calculateHMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const hmaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hma"])(closes, length);
    const values = hmaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'hma',
        overlay: true,
        lines: [
            {
                name: 'hma',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#FF9800'
            }
        ],
        histograms: []
    };
}
function calculateVWMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const volumes = candles.map((c)=>c.volume);
    const vwmaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vwma"])(closes, volumes, length);
    const values = vwmaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'vwma',
        overlay: true,
        lines: [
            {
                name: 'vwma',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateSMMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const smmaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smma"])(closes, length);
    const values = smmaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'smma',
        overlay: true,
        lines: [
            {
                name: 'smma',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#009688'
            }
        ],
        histograms: []
    };
}
function calculateLSMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    // LSMA is linear regression - use local implementation
    const values = new Array(candles.length).fill(null);
    for(let i = length - 1; i < candles.length; i++){
        const slice = closes.slice(i - length + 1, i + 1);
        let sumX = 0;
        let sumY = 0;
        let sumXY = 0;
        let sumX2 = 0;
        for(let j = 0; j < length; j++){
            sumX += j;
            sumY += slice[j];
            sumXY += j * slice[j];
            sumX2 += j * j;
        }
        const n = length;
        const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const intercept = (sumY - slope * sumX) / n;
        values[i] = slope * (length - 1) + intercept;
    }
    return {
        id: 'lsma',
        overlay: true,
        lines: [
            {
                name: 'lsma',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#00BCD4'
            }
        ],
        histograms: []
    };
}
function calculateDEMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const demaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dema"])(closes, length);
    const values = demaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'dema',
        overlay: true,
        lines: [
            {
                name: 'dema',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#CDDC39'
            }
        ],
        histograms: []
    };
}
function calculateTEMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const temaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tema"])(closes, length);
    const values = temaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'tema',
        overlay: true,
        lines: [
            {
                name: 'tema',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#FFEB3B'
            }
        ],
        histograms: []
    };
}
function calculateKAMA(candles, inputs) {
    const length = inputs.length ?? 10;
    const fastLength = inputs.fastLength ?? 2;
    const slowLength = inputs.slowLength ?? 30;
    const closes = candles.map((c)=>c.close);
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const kamaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["kama"])(closes, length, fastLength, slowLength);
    const values = kamaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'kama',
        overlay: true,
        lines: [
            {
                name: 'kama',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#E91E63'
            }
        ],
        histograms: []
    };
}
function calculateVIDYA(candles, inputs) {
    const length = inputs.length ?? 20;
    const cmoPeriod = inputs.cmoPeriod ?? 10;
    const closes = candles.map((c)=>c.close);
    const vidyaValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vidya"])(closes, length, cmoPeriod);
    const values = vidyaValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'vidya',
        overlay: true,
        lines: [
            {
                name: 'vidya',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#7B1FA2'
            }
        ],
        histograms: []
    };
}
function calculateMcGinley(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const mcgValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mcginley"])(closes, length);
    const values = mcgValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'mcginley',
        overlay: true,
        lines: [
            {
                name: 'mcginley',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#8BC34A'
            }
        ],
        histograms: []
    };
}
function calculateRollingVWAP(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const values = [];
    for(let i = 0; i < candles.length; i++){
        const start = Math.max(0, i - length + 1);
        const slice = jesseCandles.slice(start, i + 1);
        const vwapVals = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["vwap"])(slice);
        values.push(vwapVals[vwapVals.length - 1] || null);
    }
    return {
        id: 'rolling_vwap',
        overlay: true,
        lines: [
            {
                name: 'rolling_vwap',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#3F51B5'
            }
        ],
        histograms: []
    };
}
function calculateStochRSI(candles, inputs) {
    const rsiPeriod = inputs.rsiPeriod ?? 14;
    const stochPeriod = inputs.stochPeriod ?? 14;
    const kPeriod = inputs.kPeriod ?? 3;
    const dPeriod = inputs.dPeriod ?? 3;
    const closes = candles.map((c)=>c.close);
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stochrsi"])(closes, rsiPeriod, kPeriod, dPeriod);
    const kValues = result.k.map((v)=>isNaN(v) ? null : v);
    const dValues = result.d.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'stochrsi',
        overlay: false,
        lines: [
            {
                name: 'k',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, kValues),
                color: '#2962FF'
            },
            {
                name: 'd',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, dValues),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function calculatePPO(candles, inputs) {
    const fastLength = inputs.fastLength ?? 12;
    const slowLength = inputs.slowLength ?? 26;
    const signalLength = inputs.signalLength ?? 9;
    const closes = candles.map((c)=>c.close);
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ppo"])(closes, fastLength, slowLength, signalLength);
    const ppoValues = result.ppo.map((v)=>isNaN(v) ? null : v);
    const signalValues = result.signal.map((v)=>isNaN(v) ? null : v);
    const histValues = result.histogram.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'ppo',
        overlay: false,
        lines: [
            {
                name: 'ppo',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, ppoValues),
                color: '#2962FF'
            },
            {
                name: 'signal',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, signalValues),
                color: '#FF6D00'
            }
        ],
        histograms: [
            {
                name: 'histogram',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHistogramData"])(candles, histValues, '#26a69a', '#ef5350'),
                color: '#26a69a'
            }
        ]
    };
}
function calculateWilliamsR(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const wrValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["willr"])(jesseCandles, length);
    const values = wrValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'williams_r',
        overlay: false,
        lines: [
            {
                name: 'williams_r',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateCCI(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const cciValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cci"])(jesseCandles, length);
    const values = cciValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'cci',
        overlay: false,
        lines: [
            {
                name: 'cci',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateMFI(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const mfiValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mfi"])(jesseCandles, length);
    const values = mfiValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'mfi',
        overlay: false,
        lines: [
            {
                name: 'mfi',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#26A69A'
            }
        ],
        histograms: []
    };
}
function calculateROC(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const rocValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roc"])(closes, length);
    const values = rocValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'roc',
        overlay: false,
        lines: [
            {
                name: 'roc',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateMomentum(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const momValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["momentum"])(closes, length);
    const values = momValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'momentum',
        overlay: false,
        lines: [
            {
                name: 'momentum',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateCMO(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const cmoValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cmo"])(closes, length);
    const values = cmoValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'cmo',
        overlay: false,
        lines: [
            {
                name: 'cmo',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#009688'
            }
        ],
        histograms: []
    };
}
function calculateUltimateOsc(candles, inputs) {
    const period1 = inputs.period1 ?? 7;
    const period2 = inputs.period2 ?? 14;
    const period3 = inputs.period3 ?? 28;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const uoValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ultosc"])(jesseCandles, period1, period2, period3);
    const values = uoValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'ultimate_osc',
        overlay: false,
        lines: [
            {
                name: 'ultimate_osc',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateAO(candles, inputs) {
    const fastPeriod = inputs.fastPeriod ?? 5;
    const slowPeriod = inputs.slowPeriod ?? 34;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const aoValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ao"])(jesseCandles, fastPeriod, slowPeriod);
    const values = aoValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'ao',
        overlay: false,
        lines: [],
        histograms: [
            {
                name: 'ao',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHistogramData"])(candles, values, '#26A69A', '#EF5350'),
                color: '#26A69A'
            }
        ]
    };
}
function calculateAC(candles, _inputs) {
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const aoValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ao"])(jesseCandles, 5, 34);
    // Calculate AC = AO - SMA(AO, 5)
    const acValues = [];
    for(let i = 0; i < aoValues.length; i++){
        if (i < 4 || isNaN(aoValues[i])) {
            acValues.push(null);
        } else {
            const sma5 = (aoValues[i] + aoValues[i - 1] + aoValues[i - 2] + aoValues[i - 3] + aoValues[i - 4]) / 5;
            acValues.push(aoValues[i] - sma5);
        }
    }
    return {
        id: 'ac',
        overlay: false,
        lines: [],
        histograms: [
            {
                name: 'ac',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHistogramData"])(candles, acValues, '#4CAF50', '#EF5350'),
                color: '#4CAF50'
            }
        ]
    };
}
function calculateTSI(candles, inputs) {
    const longLength = inputs.longLength ?? 25;
    const shortLength = inputs.shortLength ?? 13;
    const closes = candles.map((c)=>c.close);
    const tsiValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tsi"])(closes, longLength, shortLength);
    const values = tsiValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'tsi',
        overlay: false,
        lines: [
            {
                name: 'tsi',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateVortexIndicator(candles, inputs) {
    const length = inputs.length;
    const plusVIValues = new Array(candles.length).fill(null);
    const minusVIValues = new Array(candles.length).fill(null);
    const plusVM = [
        0
    ];
    const minusVM = [
        0
    ];
    const trueRanges = [];
    for(let i = 1; i < candles.length; i++){
        const high = candles[i].high;
        const low = candles[i].low;
        const prevHigh = candles[i - 1].high;
        const prevLow = candles[i - 1].low;
        const prevClose = candles[i - 1].close;
        plusVM.push(Math.abs(high - prevLow));
        minusVM.push(Math.abs(low - prevHigh));
        trueRanges.push(Math.max(high - low, Math.abs(high - prevClose), Math.abs(low - prevClose)));
    }
    trueRanges.unshift(candles[0].high - candles[0].low);
    // Calculate smoothed values
    for(let i = length; i < candles.length; i++){
        const sumPlusVM = plusVM.slice(i - length + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumMinusVM = minusVM.slice(i - length + 1, i + 1).reduce((a, b)=>a + b, 0);
        const sumTR = trueRanges.slice(i - length + 1, i + 1).reduce((a, b)=>a + b, 0);
        if (sumTR > 0) {
            plusVIValues[i] = sumPlusVM / sumTR;
            minusVIValues[i] = sumMinusVM / sumTR;
        }
    }
    return {
        id: 'vortex',
        overlay: false,
        lines: [
            {
                name: 'plusVI',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, plusVIValues),
                color: '#26A69A'
            },
            {
                name: 'minusVI',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, minusVIValues),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function calculateAroon(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["aroon"])(jesseCandles, length);
    const upValues = result.up.map((v)=>isNaN(v) ? null : v);
    const downValues = result.down.map((v)=>isNaN(v) ? null : v);
    const oscValues = result.oscillator.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'aroon',
        overlay: false,
        lines: [
            {
                name: 'aroon_up',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, upValues),
                color: '#26A69A'
            },
            {
                name: 'aroon_down',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, downValues),
                color: '#EF5350'
            }
        ],
        histograms: [
            {
                name: 'oscillator',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHistogramData"])(candles, oscValues, '#2962FF', '#EF5350'),
                color: '#2962FF'
            }
        ]
    };
}
function calculateTrueRange(candles, _inputs) {
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const trValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tr"])(jesseCandles);
    const values = trValues.map((v)=>v);
    return {
        id: 'true_range',
        overlay: false,
        lines: [
            {
                name: 'true_range',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function calculateDonchian(candles, inputs) {
    const length = inputs.length;
    const upperValues = [];
    const middleValues = [];
    const lowerValues = [];
    for(let i = 0; i < candles.length; i++){
        if (i < length - 1) {
            upperValues.push(null);
            middleValues.push(null);
            lowerValues.push(null);
        } else {
            const slice = candles.slice(i - length + 1, i + 1);
            const upper = Math.max(...slice.map((c)=>c.high));
            const lower = Math.min(...slice.map((c)=>c.low));
            upperValues.push(upper);
            middleValues.push((upper + lower) / 2);
            lowerValues.push(lower);
        }
    }
    return {
        id: 'donchian',
        overlay: true,
        lines: [
            {
                name: 'upper',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, upperValues),
                color: '#2962FF'
            },
            {
                name: 'middle',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, middleValues),
                color: '#FF6D00'
            },
            {
                name: 'lower',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, lowerValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateStdDev(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const stdValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stddev"])(closes, length);
    const values = stdValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'stddev',
        overlay: false,
        lines: [
            {
                name: 'stddev',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateHistVol(candles, inputs) {
    const length = inputs.length ?? 20;
    const annualize = inputs.annualize ?? true;
    const closes = candles.map((c)=>c.close);
    const hvValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["historicalVolatility"])(closes, length, annualize ? 252 : 1);
    const values = hvValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'hist_vol',
        overlay: false,
        lines: [
            {
                name: 'hist_vol',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#009688'
            }
        ],
        histograms: []
    };
}
function calculateNATR(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const atrValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["atr"])(jesseCandles, length);
    const natrValues = atrValues.map((v, i)=>isNaN(v) || candles[i].close === 0 ? null : v / candles[i].close * 100);
    return {
        id: 'natr',
        overlay: false,
        lines: [
            {
                name: 'natr',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, natrValues),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function calculatePSAR(candles, inputs) {
    const start = inputs.start ?? 0.02;
    const increment = inputs.increment ?? 0.02;
    const maximum = inputs.maximum ?? 0.2;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const sarValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sar"])(jesseCandles, start, increment, maximum);
    const values = sarValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'psar',
        overlay: true,
        lines: [
            {
                name: 'psar',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function calculateOBV(candles, _inputs) {
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const obvValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["obv"])(jesseCandles);
    const values = obvValues.map((v)=>v);
    return {
        id: 'obv',
        overlay: false,
        lines: [
            {
                name: 'obv',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateCMF(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const cmfValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cmf"])(jesseCandles, length);
    const values = cmfValues.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'cmf',
        overlay: false,
        lines: [
            {
                name: 'cmf',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#26A69A'
            }
        ],
        histograms: []
    };
}
function calculateADL(candles, _inputs) {
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const adlValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adl"])(jesseCandles);
    const values = adlValues.map((v)=>v);
    return {
        id: 'adl',
        overlay: false,
        lines: [
            {
                name: 'adl',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, values),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateVolumeOsc(candles, inputs) {
    const fastLength = inputs.fastLength ?? 5;
    const slowLength = inputs.slowLength ?? 10;
    const volumes = candles.map((c)=>c.volume);
    const volOscValues = new Array(candles.length).fill(null);
    for(let i = slowLength - 1; i < candles.length; i++){
        const fastSlice = volumes.slice(i - fastLength + 1, i + 1);
        const slowSlice = volumes.slice(i - slowLength + 1, i + 1);
        const fastSMA = fastSlice.reduce((a, b)=>a + b, 0) / fastLength;
        const slowSMA = slowSlice.reduce((a, b)=>a + b, 0) / slowLength;
        volOscValues[i] = fastSMA - slowSMA;
    }
    return {
        id: 'vol_osc',
        overlay: false,
        lines: [],
        histograms: [
            {
                name: 'vol_osc',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildHistogramData"])(candles, volOscValues, '#26A69A', '#EF5350'),
                color: '#26A69A'
            }
        ]
    };
}
function calculateEMV(candles, inputs) {
    const length = inputs.length ?? 14;
    const divisor = inputs.divisor ?? 10000;
    const emvValues = new Array(candles.length).fill(null);
    for(let i = 1; i < candles.length; i++){
        const prev = candles[i - 1];
        const curr = candles[i];
        const distance = (curr.high + curr.low) / 2 - (prev.high + prev.low) / 2;
        const boxRatio = curr.volume / divisor / (curr.high - curr.low);
        emvValues[i] = boxRatio > 0 ? distance / boxRatio : 0;
    }
    // Smooth with SMA
    const smoothedEMV = new Array(candles.length).fill(null);
    for(let i = length - 1; i < candles.length; i++){
        const slice = emvValues.slice(i - length + 1, i + 1).filter((v)=>v !== null);
        if (slice.length === length) {
            smoothedEMV[i] = slice.reduce((a, b)=>a + b, 0) / length;
        }
    }
    return {
        id: 'emv',
        overlay: false,
        lines: [
            {
                name: 'emv',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, smoothedEMV),
                color: '#009688'
            }
        ],
        histograms: []
    };
}
function calculateDMI(candles, inputs) {
    const length = inputs.length;
    const jesseCandles = candles.map((c)=>({
            time: c.time,
            timestamp: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
            volume: c.volume
        }));
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jesse$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adx"])(jesseCandles, length);
    const adxValues = result.adx.map((v)=>isNaN(v) ? null : v);
    const pdiValues = result.pdi.map((v)=>isNaN(v) ? null : v);
    const mdiValues = result.mdi.map((v)=>isNaN(v) ? null : v);
    return {
        id: 'dmi',
        overlay: false,
        lines: [
            {
                name: 'plusDI',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, pdiValues),
                color: '#26A69A'
            },
            {
                name: 'minusDI',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, mdiValues),
                color: '#EF5350'
            },
            {
                name: 'adx',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, adxValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateFibRetracement(candles, inputs) {
    const lookback = inputs.lookback;
    const level0 = [];
    const level236 = [];
    const level382 = [];
    const level500 = [];
    const level618 = [];
    const level786 = [];
    const level1000 = [];
    for(let i = 0; i < candles.length; i++){
        if (i < lookback - 1) {
            level0.push(null);
            level236.push(null);
            level382.push(null);
            level500.push(null);
            level618.push(null);
            level786.push(null);
            level1000.push(null);
        } else {
            const slice = candles.slice(i - lookback + 1, i + 1);
            const high = Math.max(...slice.map((c)=>c.high));
            const low = Math.min(...slice.map((c)=>c.low));
            const diff = high - low;
            level0.push(high);
            level236.push(high - 0.236 * diff);
            level382.push(high - 0.382 * diff);
            level500.push(high - 0.5 * diff);
            level618.push(high - 0.618 * diff);
            level786.push(high - 0.786 * diff);
            level1000.push(low);
        }
    }
    return {
        id: 'fib_retracement',
        overlay: true,
        lines: [
            {
                name: 'level0',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level0),
                color: '#EF5350'
            },
            {
                name: 'level236',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level236),
                color: '#FF9800'
            },
            {
                name: 'level382',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level382),
                color: '#FFEB3B'
            },
            {
                name: 'level500',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level500),
                color: '#4CAF50'
            },
            {
                name: 'level618',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level618),
                color: '#2962FF'
            },
            {
                name: 'level786',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level786),
                color: '#9C27B0'
            },
            {
                name: 'level1000',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level1000),
                color: '#EF5350'
            }
        ],
        histograms: []
    };
}
function calculateFibExtensions(candles, inputs) {
    const lookback = inputs.lookback;
    const highValues = [];
    const level618 = [];
    const level1000 = [];
    const level1618 = [];
    for(let i = 0; i < candles.length; i++){
        if (i < lookback - 1) {
            highValues.push(null);
            level618.push(null);
            level1000.push(null);
            level1618.push(null);
        } else {
            const slice = candles.slice(i - lookback + 1, i + 1);
            const high = Math.max(...slice.map((c)=>c.high));
            const low = Math.min(...slice.map((c)=>c.low));
            const diff = high - low;
            highValues.push(high);
            level618.push(high + 0.618 * diff);
            level1000.push(high + 1.0 * diff);
            level1618.push(high + 1.618 * diff);
        }
    }
    return {
        id: 'fib_extensions',
        overlay: true,
        lines: [
            {
                name: 'high',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, highValues),
                color: '#EF5350'
            },
            {
                name: 'level618',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level618),
                color: '#4CAF50'
            },
            {
                name: 'level1000',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level1000),
                color: '#2962FF'
            },
            {
                name: 'level1618',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level1618),
                color: '#9C27B0'
            }
        ],
        histograms: []
    };
}
function calculateFibLevels(candles, inputs) {
    const length = inputs.length;
    const level0 = [];
    const level382 = [];
    const level618 = [];
    const level1000 = [];
    for(let i = 0; i < candles.length; i++){
        if (i < length - 1) {
            level0.push(null);
            level382.push(null);
            level618.push(null);
            level1000.push(null);
        } else {
            const slice = candles.slice(i - length + 1, i + 1);
            const high = Math.max(...slice.map((c)=>c.high));
            const low = Math.min(...slice.map((c)=>c.low));
            const diff = high - low;
            level0.push(high);
            level382.push(high - 0.382 * diff);
            level618.push(high - 0.618 * diff);
            level1000.push(low);
        }
    }
    return {
        id: 'fib_levels',
        overlay: true,
        lines: [
            {
                name: 'level0',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level0),
                color: '#EF5350'
            },
            {
                name: 'level382',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level382),
                color: '#FF9800'
            },
            {
                name: 'level618',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level618),
                color: '#2962FF'
            },
            {
                name: 'level1000',
                data: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLineData"])(candles, level1000),
                color: '#4CAF50'
            }
        ],
        histograms: []
    };
}
const extendedCalculators = {
    // Moving Averages
    wma: calculateWMA,
    hma: calculateHMA,
    vwma: calculateVWMA,
    smma: calculateSMMA,
    lsma: calculateLSMA,
    dema: calculateDEMA,
    tema: calculateTEMA,
    kama: calculateKAMA,
    vidya: calculateVIDYA,
    mcginley: calculateMcGinley,
    rolling_vwap: calculateRollingVWAP,
    // Momentum
    stochrsi: calculateStochRSI,
    ppo: calculatePPO,
    williams_r: calculateWilliamsR,
    cci: calculateCCI,
    mfi: calculateMFI,
    roc: calculateROC,
    momentum: calculateMomentum,
    cmo: calculateCMO,
    ultimate_osc: calculateUltimateOsc,
    ao: calculateAO,
    ac: calculateAC,
    tsi: calculateTSI,
    vortex: calculateVortexIndicator,
    aroon: calculateAroon,
    // Volatility
    true_range: calculateTrueRange,
    donchian: calculateDonchian,
    stddev: calculateStdDev,
    hist_vol: calculateHistVol,
    natr: calculateNATR,
    psar: calculatePSAR,
    // Volume
    obv: calculateOBV,
    cmf: calculateCMF,
    adl: calculateADL,
    vol_osc: calculateVolumeOsc,
    emv: calculateEMV,
    // Trend
    dmi: calculateDMI,
    // Fibonacci
    fib_retracement: calculateFibRetracement,
    fib_extensions: calculateFibExtensions,
    fib_levels: calculateFibLevels
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/indicators/calculator.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Indicator Calculator
 * 
 * Computes indicator values from OHLCV data for chart rendering
 */ __turbopack_context__.s([
    "buildHistogramData",
    ()=>buildHistogramData,
    "buildLineData",
    ()=>buildLineData,
    "calculateIndicator",
    ()=>calculateIndicator,
    "isOverlayIndicator",
    ()=>isOverlayIndicator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$pivot$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/pivot.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ichimoku$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/ichimoku.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$fractals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/fractals.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ta4j$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/ta4j-port.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$quantclub$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/quantclub-port.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$heikin$2d$ashi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/heikin-ashi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$renko$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/renko.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$extended$2d$calculators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/extended-calculators.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
// ==================== HELPER FUNCTIONS ====================
function sma(data, period) {
    const result = new Array(data.length).fill(null);
    for(let i = period - 1; i < data.length; i++){
        let sum = 0;
        for(let j = 0; j < period; j++){
            sum += data[i - j];
        }
        result[i] = sum / period;
    }
    return result;
}
function ema(data, period) {
    const result = new Array(data.length).fill(null);
    const multiplier = 2 / (period + 1);
    // First EMA is SMA
    let sum = 0;
    for(let i = 0; i < period && i < data.length; i++){
        sum += data[i];
    }
    if (data.length >= period) {
        result[period - 1] = sum / period;
        // Calculate EMA
        let prevEma = result[period - 1];
        for(let i = period; i < data.length; i++){
            const currentEma = (data[i] - prevEma) * multiplier + prevEma;
            result[i] = currentEma;
            prevEma = currentEma;
        }
    }
    return result;
}
function rsi(closes, period) {
    const result = new Array(closes.length).fill(null);
    if (closes.length < period + 1) return result;
    // Calculate price changes
    const changes = [];
    for(let i = 1; i < closes.length; i++){
        changes.push(closes[i] - closes[i - 1]);
    }
    // First RSI calculation uses SMA
    let avgGain = 0;
    let avgLoss = 0;
    for(let i = 0; i < period; i++){
        if (changes[i] > 0) {
            avgGain += changes[i];
        } else {
            avgLoss += Math.abs(changes[i]);
        }
    }
    avgGain /= period;
    avgLoss /= period;
    if (avgLoss === 0) {
        result[period] = 100;
    } else {
        result[period] = 100 - 100 / (1 + avgGain / avgLoss);
    }
    // Subsequent calculations use EMA-like smoothing
    for(let i = period; i < changes.length; i++){
        const change = changes[i];
        const gain = change > 0 ? change : 0;
        const loss = change < 0 ? Math.abs(change) : 0;
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
        if (avgLoss === 0) {
            result[i + 1] = 100;
        } else {
            result[i + 1] = 100 - 100 / (1 + avgGain / avgLoss);
        }
    }
    return result;
}
function stdev(data, period) {
    const result = new Array(data.length).fill(null);
    for(let i = period - 1; i < data.length; i++){
        const slice = data.slice(i - period + 1, i + 1);
        const mean = slice.reduce((a, b)=>a + b, 0) / period;
        const squaredDiffs = slice.map((v)=>Math.pow(v - mean, 2));
        const variance = squaredDiffs.reduce((a, b)=>a + b, 0) / period;
        result[i] = Math.sqrt(variance);
    }
    return result;
}
function atr(candles, period) {
    const result = new Array(candles.length).fill(null);
    const trValues = [];
    // Calculate True Range
    for(let i = 0; i < candles.length; i++){
        if (i === 0) {
            trValues.push(candles[i].high - candles[i].low);
        } else {
            const tr = Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - candles[i - 1].close), Math.abs(candles[i].low - candles[i - 1].close));
            trValues.push(tr);
        }
    }
    // Calculate ATR (SMA of TR)
    if (trValues.length >= period) {
        let sum = 0;
        for(let i = 0; i < period; i++){
            sum += trValues[i];
        }
        result[period - 1] = sum / period;
        // Smoothed ATR
        for(let i = period; i < trValues.length; i++){
            result[i] = (result[i - 1] * (period - 1) + trValues[i]) / period;
        }
    }
    return result;
}
function buildLineData(candles, values) {
    const result = [];
    for(let i = 0; i < candles.length; i++){
        const value = values[i];
        const time = candles[i].time;
        if (value !== null && !isNaN(value) && isFinite(value)) {
            result.push({
                time,
                value
            });
        } else {
            // Add whitespace data point for null values
            // This ensures the indicator data spans the same time range as candles
            result.push({
                time
            });
        }
    }
    return result;
}
function buildHistogramData(candles, values, colorUp, colorDown) {
    const result = [];
    for(let i = 0; i < candles.length; i++){
        const value = values[i];
        const time = candles[i].time;
        if (value !== null && !isNaN(value) && isFinite(value)) {
            result.push({
                time,
                value,
                color: value >= 0 ? colorUp : colorDown
            });
        } else {
            // Add whitespace for null values
            result.push({
                time
            });
        }
    }
    return result;
}
// ==================== INDICATOR CALCULATORS ====================
function calculateSMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const smaValues = sma(closes, length);
    return {
        id: 'sma',
        overlay: true,
        lines: [
            {
                name: 'sma',
                data: buildLineData(candles, smaValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateEMA(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const emaValues = ema(closes, length);
    return {
        id: 'ema',
        overlay: true,
        lines: [
            {
                name: 'ema',
                data: buildLineData(candles, emaValues),
                color: '#00C853'
            }
        ],
        histograms: []
    };
}
function calculateEMACross(candles, inputs) {
    const fastLength = inputs.fastLength;
    const slowLength = inputs.slowLength;
    const closes = candles.map((c)=>c.close);
    const fastEma = ema(closes, fastLength);
    const slowEma = ema(closes, slowLength);
    return {
        id: 'ema_cross',
        overlay: true,
        lines: [
            {
                name: 'fast',
                data: buildLineData(candles, fastEma),
                color: '#00C853'
            },
            {
                name: 'slow',
                data: buildLineData(candles, slowEma),
                color: '#F6465D'
            }
        ],
        histograms: []
    };
}
function calculateRSI(candles, inputs) {
    const length = inputs.length;
    const closes = candles.map((c)=>c.close);
    const rsiValues = rsi(closes, length);
    return {
        id: 'rsi',
        overlay: false,
        lines: [
            {
                name: 'rsi',
                data: buildLineData(candles, rsiValues),
                color: '#D500F9'
            }
        ],
        histograms: []
    };
}
function calculateMACD(candles, inputs) {
    const fastLength = inputs.fastLength;
    const slowLength = inputs.signalLength;
    const signalLength = inputs.signalLength;
    const closes = candles.map((c)=>c.close);
    const fastEma = ema(closes, fastLength);
    const slowEma = ema(closes, slowLength);
    // MACD Line = Fast EMA - Slow EMA
    const macdLine = closes.map((_, i)=>{
        if (fastEma[i] === null || slowEma[i] === null) return null;
        return fastEma[i] - slowEma[i];
    });
    // Signal Line = EMA of MACD
    const macdValues = macdLine.filter((v)=>v !== null);
    const signalEma = ema(macdValues, signalLength);
    // Map signal back to original indices
    const signalLine = new Array(candles.length).fill(null);
    let macdIdx = 0;
    for(let i = 0; i < candles.length; i++){
        if (macdLine[i] !== null) {
            signalLine[i] = signalEma[macdIdx] ?? null;
            macdIdx++;
        }
    }
    // Histogram = MACD - Signal
    const histogramValues = candles.map((_, i)=>{
        const macd = macdLine[i];
        const signal = signalLine[i];
        if (macd === null || signal === null) return null;
        return macd - signal;
    });
    return {
        id: 'macd',
        overlay: false,
        lines: [
            {
                name: 'macd',
                data: buildLineData(candles, macdLine),
                color: '#2962FF'
            },
            {
                name: 'signal',
                data: buildLineData(candles, signalLine),
                color: '#FF6D00'
            }
        ],
        histograms: [
            {
                name: 'histogram',
                data: buildHistogramData(candles, histogramValues, '#26a69a', '#ef5350'),
                color: '#26a69a'
            }
        ]
    };
}
function calculateBB(candles, inputs) {
    const length = inputs.length;
    const mult = inputs.mult;
    const closes = candles.map((c)=>c.close);
    const smaValues = sma(closes, length);
    const stdevValues = stdev(closes, length);
    const upperValues = closes.map((_, i)=>{
        if (smaValues[i] === null || stdevValues[i] === null) return null;
        return smaValues[i] + stdevValues[i] * mult;
    });
    const lowerValues = closes.map((_, i)=>{
        if (smaValues[i] === null || stdevValues[i] === null) return null;
        return smaValues[i] - stdevValues[i] * mult;
    });
    return {
        id: 'bb',
        overlay: true,
        lines: [
            {
                name: 'upper',
                data: buildLineData(candles, upperValues),
                color: '#2962FF'
            },
            {
                name: 'middle',
                data: buildLineData(candles, smaValues),
                color: '#FF6D00'
            },
            {
                name: 'lower',
                data: buildLineData(candles, lowerValues),
                color: '#2962FF'
            }
        ],
        histograms: []
    };
}
function calculateATR(candles, inputs) {
    const length = inputs.length;
    const atrValues = atr(candles, length);
    return {
        id: 'atr',
        overlay: false,
        lines: [
            {
                name: 'atr',
                data: buildLineData(candles, atrValues),
                color: '#FF6D00'
            }
        ],
        histograms: []
    };
}
function calculateVolumeSMA(candles, inputs) {
    const length = inputs.length;
    const volumes = candles.map((c)=>c.volume);
    const smaValues = sma(volumes, length);
    // Volume data always has values for all candles (no nulls)
    const volumeData = candles.map((c)=>({
            time: c.time,
            value: c.volume,
            color: '#2962FF80'
        }));
    return {
        id: 'vol_sma',
        overlay: false,
        lines: [
            {
                name: 'volSMA',
                data: buildLineData(candles, smaValues),
                color: '#FF6D00'
            }
        ],
        histograms: [
            {
                name: 'volume',
                data: volumeData,
                color: '#2962FF80'
            }
        ]
    };
}
// ==================== PIVOT POINTS CALCULATORS ====================
function calculatePivotIndicator(candles, inputs, type) {
    const useWeekly = inputs.useWeekly || false;
    const useMonthly = inputs.useMonthly || false;
    const config = {
        type,
        useWeekly,
        useMonthly
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$pivot$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculatePivotPoints"])(candles, config);
}
function calculatePivotStandard(candles, inputs) {
    return calculatePivotIndicator(candles, inputs, 'standard');
}
function calculatePivotFibonacci(candles, inputs) {
    return calculatePivotIndicator(candles, inputs, 'fibonacci');
}
function calculatePivotCamarilla(candles, inputs) {
    return calculatePivotIndicator(candles, inputs, 'camarilla');
}
function calculatePivotWoodie(candles, inputs) {
    return calculatePivotIndicator(candles, inputs, 'woodie');
}
function calculatePivotDemark(candles, inputs) {
    return calculatePivotIndicator(candles, inputs, 'demark');
}
// ==================== ICHIMOKU CALCULATOR ====================
function calculateIchimokuIndicator(candles, inputs) {
    const config = {
        tenkanPeriod: inputs.tenkanPeriod ?? 9,
        kijunPeriod: inputs.kijunPeriod ?? 26,
        senkouBPeriod: inputs.senkouBPeriod ?? 52,
        displacement: inputs.displacement ?? 26
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ichimoku$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateIchimoku"])(candles, config);
}
// ==================== FRACTALS CALCULATOR ====================
function calculateFractalsIndicator(candles, inputs) {
    const config = {
        period: inputs.period ?? 2,
        showBullish: inputs.showBullish ?? true,
        showBearish: inputs.showBearish ?? true
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$fractals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateFractals"])(candles, config);
}
// ==================== QUANTCLUB INDICATORS CALCULATORS ====================
function calculateStochasticIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$quantclub$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateStochastic"])(candles, {
        kPeriod: inputs.kPeriod ?? 14,
        dPeriod: inputs.dPeriod ?? 3,
        smoothK: inputs.smoothK ?? 1
    });
}
function calculateADXIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$quantclub$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateADX"])(candles, {
        period: inputs.period ?? 14
    });
}
// ==================== TA4J INDICATORS CALCULATORS ====================
function calculateSuperTrendIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ta4j$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSuperTrend"])(candles, {
        period: inputs.period ?? 10,
        multiplier: inputs.multiplier ?? 3
    });
}
function calculateVWAPIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ta4j$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateVWAP"])(candles, {
        stddevPeriod: inputs.stddevBands ?? 20
    });
}
function calculateHeikinAshiCalc(candles, _inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$heikin$2d$ashi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateHeikinAshi"])(candles);
}
function calculateRenkoCalc(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$renko$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateRenko"])(candles, {
        brickSize: inputs.brickSize ?? 0,
        useATR: inputs.useAtr ?? true,
        atrPeriod: inputs.atrPeriod ?? 14
    });
}
function calculateKeltnerChannelIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ta4j$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateKeltnerChannel"])(candles, {
        period: inputs.emaPeriod ?? 20,
        atrPeriod: inputs.atrPeriod ?? 10,
        multiplier: inputs.multiplier ?? 2
    });
}
function calculateMassIndexIndicator(candles, inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$ta4j$2d$port$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateMassIndex"])(candles, {
        emaPeriod: inputs.emaPeriod ?? 9,
        sumPeriod: inputs.sumPeriod ?? 25
    });
}
// ==================== MAIN CALCULATOR ====================
const indicatorCalculators = {
    sma: calculateSMA,
    ema: calculateEMA,
    ema_cross: calculateEMACross,
    rsi: calculateRSI,
    macd: calculateMACD,
    bb: calculateBB,
    atr: calculateATR,
    vol_sma: calculateVolumeSMA,
    // Pivot Points
    pivot_standard: calculatePivotStandard,
    pivot_fibonacci: calculatePivotFibonacci,
    pivot_camarilla: calculatePivotCamarilla,
    pivot_woodie: calculatePivotWoodie,
    pivot_demark: calculatePivotDemark,
    // Ichimoku
    ichimoku: calculateIchimokuIndicator,
    // Fractals
    fractals: calculateFractalsIndicator,
    // QuantClub Indicators
    stochastic: calculateStochasticIndicator,
    adx: calculateADXIndicator,
    // Ta4j Indicators
    supertrend: calculateSuperTrendIndicator,
    vwap: calculateVWAPIndicator,
    heikin_ashi: calculateHeikinAshiCalc,
    renko: calculateRenkoCalc,
    keltner_channel: calculateKeltnerChannelIndicator,
    mass_index: calculateMassIndexIndicator,
    // Depth indicators (require order book data - not available from candles)
    // These are handled separately in calculateIndicator
    // Extended calculators (all new indicators)
    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$extended$2d$calculators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extendedCalculators"]
};
function calculateIndicator(indicator, candles, inputs) {
    const calculator = indicatorCalculators[indicator.id];
    if (!calculator) {
        console.warn(`No calculator implemented for indicator: ${indicator.id}`);
        return null;
    }
    return calculator(candles, inputs);
}
function isOverlayIndicator(indicator) {
    return indicator.overlay;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/price-websocket-core.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Price WebSocket Core - Server-Safe Module
 * 
 * Contains types, configs, and class for multi-exchange WebSocket connections.
 * This module can be safely imported on both server and client.
 * No React hooks - see price-websocket.ts for hooks.
 */ __turbopack_context__.s([
    "DEFAULT_SYMBOLS",
    ()=>DEFAULT_SYMBOLS,
    "EXCHANGE_WS_CONFIGS",
    ()=>EXCHANGE_WS_CONFIGS,
    "MultiExchangeWebSocket",
    ()=>MultiExchangeWebSocket,
    "getMultiExchangeWs",
    ()=>getMultiExchangeWs,
    "getPriceFromWebSocket",
    ()=>getPriceFromWebSocket
]);
const EXCHANGE_WS_CONFIGS = {
    // ============ BINANCE ============
    binance: {
        name: "Binance",
        spotWsUrl: "wss://stream.binance.com:9443/stream",
        futuresWsUrl: "wss://fstream.binance.com/stream",
        requiresGzip: false,
        requiresToken: false,
        pingType: "server",
        pingInterval: 180,
        formatSymbol: (symbol)=>symbol.toLowerCase(),
        buildSubscribe: (symbols)=>JSON.stringify({
                method: "SUBSCRIBE",
                params: symbols.map((s)=>`${s.toLowerCase()}@ticker`),
                id: Date.now()
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.data) return null;
            const d = msg.data;
            return {
                symbol: d.s,
                price: {
                    symbol: d.s,
                    price: parseFloat(d.c),
                    change24h: parseFloat(d.P),
                    high24h: parseFloat(d.h),
                    low24h: parseFloat(d.l),
                    volume24h: parseFloat(d.v) * parseFloat(d.p || d.c)
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                pong: Date.now()
            })
    },
    // ============ BYBIT ============
    bybit: {
        name: "Bybit",
        spotWsUrl: "wss://stream.bybit.com/v5/public/spot",
        futuresWsUrl: "wss://stream.bybit.com/v5/public/linear",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 20,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        buildSubscribe: (symbols)=>JSON.stringify({
                op: "subscribe",
                args: symbols.map((s)=>`tickers.${s}`)
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.topic?.includes("tickers") || !msg.data) return null;
            const d = msg.data;
            if (!d.s || !d.lp) return null;
            return {
                symbol: d.s,
                price: {
                    symbol: d.s,
                    price: parseFloat(d.lp),
                    change24h: parseFloat(d.p24hPcnt || "0") * 100,
                    high24h: parseFloat(d.h24h || "0"),
                    low24h: parseFloat(d.l24h || "0"),
                    volume24h: parseFloat(d.v24h || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                op: "ping"
            })
    },
    // ============ OKX ============
    okx: {
        name: "OKX",
        spotWsUrl: "wss://ws.okx.com:8443/ws/v5/public",
        futuresWsUrl: "wss://ws.okx.com:8443/ws/v5/public",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 25,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USDT"),
        buildSubscribe: (symbols)=>JSON.stringify({
                op: "subscribe",
                args: symbols.map((s)=>({
                        channel: "tickers",
                        instId: s.replace("USDT", "-USDT")
                    }))
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.data?.[0] || msg.arg?.channel !== "tickers") return null;
            const d = msg.data[0];
            const symbol = (msg.arg?.instId || d.instId || "").replace("-", "");
            const last = parseFloat(d.last || "0");
            const open = parseFloat(d.open24h || last.toString());
            return {
                symbol,
                price: {
                    symbol,
                    price: last,
                    change24h: open > 0 ? (last - open) / open * 100 : 0,
                    high24h: parseFloat(d.high24h || "0"),
                    low24h: parseFloat(d.low24h || "0"),
                    volume24h: parseFloat(d.vol24h || "0")
                }
            };
        },
        buildPing: ()=>"ping"
    },
    // ============ BITGET ============
    bitget: {
        name: "Bitget",
        spotWsUrl: "wss://ws.bitget.com/v2/ws/public",
        futuresWsUrl: "wss://ws.bitget.com/v2/ws/public",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        buildSubscribe: (symbols, isFutures)=>JSON.stringify({
                op: "subscribe",
                args: symbols.map((s)=>({
                        instType: isFutures ? "USDT-FUTURES" : "SPOT",
                        channel: "ticker",
                        instId: s
                    }))
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.data || !msg.arg) return null;
            const d = msg.data;
            const symbol = msg.arg.instId;
            const close = parseFloat(d.close || "0");
            const open = parseFloat(d.open24h || close.toString());
            return {
                symbol,
                price: {
                    symbol,
                    price: close,
                    change24h: open > 0 ? (close - open) / open * 100 : 0,
                    high24h: parseFloat(d.high24h || "0"),
                    low24h: parseFloat(d.low24h || "0"),
                    volume24h: parseFloat(d.baseVolume || "0")
                }
            };
        },
        buildPing: ()=>"ping"
    },
    // ============ KUCOIN ============
    kucoin: {
        name: "KuCoin",
        spotWsUrl: "",
        futuresWsUrl: "",
        requiresGzip: false,
        requiresToken: true,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.toUpperCase(),
        buildSubscribe: (symbols)=>JSON.stringify({
                id: Date.now(),
                type: "subscribe",
                topic: `/market/ticker:${symbols.join(",")}`,
                response: true
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (msg.subject !== "trade.ticker" || !msg.data) return null;
            const d = msg.data;
            return {
                symbol: d.symbol,
                price: {
                    symbol: d.symbol,
                    price: parseFloat(d.price),
                    change24h: parseFloat(d.changePrice || "0"),
                    high24h: parseFloat(d.high || "0"),
                    low24h: parseFloat(d.low || "0"),
                    volume24h: parseFloat(d.vol || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                id: Date.now(),
                type: "pong"
            })
    },
    // ============ BINGX ============
    bingx: {
        name: "BingX",
        // Spot public: wss://open-api-ws.bingx.com/openapi (NOT /openapi/spot/v1/ws)
        // Futures public: wss://open-api-swap.bingx.com/openapi/swap/v2/ws
        spotWsUrl: "wss://open-api-ws.bingx.com/openapi",
        futuresWsUrl: "wss://open-api-swap.bingx.com/openapi/swap/v2/ws",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 25,
        formatSymbol: (symbol, _isFutures)=>{
            // BingX uses BTC-USDT format for both spot and futures
            // Convert BTCUSDT -> BTC-USDT
            const s = symbol.toUpperCase();
            if (s.includes("-")) return s;
            return s.replace("USDT", "-USDT");
        },
        buildSubscribe: (symbols, _isFutures)=>{
            // BingX ticker subscription format
            // dataType: BTC-USDT@ticker,BTC-USDT@ticker
            const formattedSymbols = symbols.map((s)=>{
                const formatted = s.includes("-") ? s : s.replace("USDT", "-USDT");
                return `${formatted}@ticker`;
            });
            return JSON.stringify({
                id: Date.now().toString(),
                reqType: "sub",
                dataType: formattedSymbols.join(",")
            });
        },
        parseMessage: (data)=>{
            const msg = data;
            // Skip ping/pong and subscription confirmations
            // Valid ticker messages have dataType and no error code
            if (!msg.dataType) return null;
            if (msg.code !== undefined && msg.code !== 0) return null;
            if (!msg.data) return null;
            const d = msg.data;
            // Symbol format: BTC-USDT -> BTCUSDT
            let symbol = d.symbol || "";
            if (!symbol && msg.dataType) {
                // Extract symbol from dataType (e.g., "BTC-USDT@ticker")
                const match = msg.dataType.match(/^(.+)@/);
                if (match) symbol = match[1];
            }
            // Normalize: BTC-USDT -> BTCUSDT
            symbol = symbol.replace("-", "");
            if (!symbol) return null;
            const price = parseFloat(d.lastPrice || d.close || "0");
            const changePercent = parseFloat(d.priceChangePercent || d.priceChange || "0");
            return {
                symbol,
                price: {
                    symbol,
                    price,
                    change24h: changePercent,
                    high24h: parseFloat(d.highPrice || d.high24h || "0"),
                    low24h: parseFloat(d.lowPrice || d.low24h || "0"),
                    volume24h: parseFloat(d.volume || d.volume24h || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                pong: Date.now()
            })
    },
    // ============ COINBASE ============
    coinbase: {
        name: "Coinbase",
        spotWsUrl: "wss://advanced-trade-ws.coinbase.com",
        futuresWsUrl: "wss://advanced-trade-ws.coinbase.com",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USD"),
        buildSubscribe: (symbols)=>JSON.stringify({
                type: "subscribe",
                product_ids: symbols.map((s)=>s.replace("USDT", "-USD")),
                channels: [
                    "ticker",
                    "heartbeats"
                ]
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (msg.type !== "ticker" || !msg.product_id) return null;
            const symbol = msg.product_id.replace("-", "USDT").replace("-USD", "USDT");
            const price = parseFloat(msg.price || "0");
            const open = parseFloat(msg.open_24h || price.toString());
            return {
                symbol,
                price: {
                    symbol,
                    price,
                    change24h: open > 0 ? (price - open) / open * 100 : 0,
                    high24h: parseFloat(msg.high_24h || "0"),
                    low24h: parseFloat(msg.low_24h || "0"),
                    volume24h: parseFloat(msg.volume_24h || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                type: "heartbeat"
            })
    },
    // ============ HUOBI (HTX) ============
    huobi: {
        name: "HTX (Huobi)",
        spotWsUrl: "wss://api.huobi.pro/ws",
        futuresWsUrl: "wss://api.hbdm.com/ws",
        requiresGzip: true,
        requiresToken: false,
        pingType: "server",
        pingInterval: 5,
        formatSymbol: (symbol)=>symbol.toLowerCase(),
        buildSubscribe: (symbols)=>JSON.stringify({
                sub: `market.${symbols[0].toLowerCase()}.detail`,
                id: Date.now().toString()
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.ch?.includes(".detail") || !msg.tick) return null;
            const d = msg.tick;
            const symbol = (msg.ch.split(".")[1] || "").toUpperCase();
            const close = d.close || 0;
            const open = d.open || close;
            return {
                symbol,
                price: {
                    symbol,
                    price: close,
                    change24h: open > 0 ? (close - open) / open * 100 : 0,
                    high24h: d.high || 0,
                    low24h: d.low || 0,
                    volume24h: d.vol || 0
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                pong: Date.now()
            })
    },
    // ============ HYPERLIQUID ============
    hyperliquid: {
        name: "HyperLiquid",
        spotWsUrl: "wss://api.hyperliquid.xyz/ws",
        futuresWsUrl: "wss://api.hyperliquid.xyz/ws",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.replace("USDT", ""),
        buildSubscribe: (symbols)=>JSON.stringify({
                method: "subscribe",
                subscription: {
                    type: "allMids"
                }
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (msg.channel !== "allMids" || !msg.mids) return null;
            // Return first symbol's price (caller should handle multiple)
            const entries = Object.entries(msg.mids);
            if (entries.length === 0) return null;
            const [coin, priceStr] = entries[0];
            const price = parseFloat(priceStr);
            return {
                symbol: coin + "USDT",
                price: {
                    symbol: coin + "USDT",
                    price,
                    change24h: 0,
                    high24h: 0,
                    low24h: 0,
                    volume24h: 0
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                method: "ping"
            })
    },
    // ============ BITMEX ============
    bitmex: {
        name: "BitMEX",
        spotWsUrl: "wss://www.bitmex.com/realtime",
        futuresWsUrl: "wss://www.bitmex.com/realtime",
        requiresGzip: false,
        requiresToken: false,
        pingType: "server",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.replace("USDT", "USD"),
        buildSubscribe: (symbols)=>JSON.stringify({
                op: "subscribe",
                args: symbols.map((s)=>`instrument:${s.replace("USDT", "USD")}`)
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (msg.table !== "instrument" || !msg.data?.[0]) return null;
            const d = msg.data[0];
            if (!d.symbol || !d.lastPrice) return null;
            const symbol = d.symbol.replace("USD", "USDT");
            return {
                symbol,
                price: {
                    symbol,
                    price: d.lastPrice,
                    change24h: 0,
                    high24h: d.highPrice || 0,
                    low24h: d.lowPrice || 0,
                    volume24h: d.volume24h || 0
                }
            };
        },
        buildPing: ()=>"pong"
    },
    // ============ BLOFIN ============
    blofin: {
        name: "BloFin",
        spotWsUrl: "wss://openapi.blofin.com/ws/public",
        futuresWsUrl: "wss://openapi.blofin.com/ws/public",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 25,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USDT"),
        buildSubscribe: (symbols)=>JSON.stringify({
                op: "subscribe",
                args: symbols.map((s)=>({
                        channel: "tickers",
                        instId: s.replace("USDT", "-USDT")
                    }))
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (msg.arg?.channel !== "tickers" || !msg.data?.[0]) return null;
            const d = msg.data[0];
            const symbol = msg.arg.instId.replace("-", "");
            const last = parseFloat(d.last || "0");
            const open = parseFloat(d.open24h || last.toString());
            return {
                symbol,
                price: {
                    symbol,
                    price: last,
                    change24h: open > 0 ? (last - open) / open * 100 : 0,
                    high24h: parseFloat(d.high24h || "0"),
                    low24h: parseFloat(d.low24h || "0"),
                    volume24h: parseFloat(d.vol24h || "0")
                }
            };
        },
        buildPing: ()=>"ping"
    },
    // ============ GATE.IO ============
    gate: {
        name: "Gate.io",
        spotWsUrl: "wss://api.gateio.ws/ws/v4/",
        futuresWsUrl: "wss://fx-api.gateio.ws/ws/v1/",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol, isFutures)=>isFutures ? symbol : symbol.replace("USDT", "_USDT"),
        buildSubscribe: (symbols, isFutures)=>{
            if (isFutures) {
                return JSON.stringify({
                    time: Math.floor(Date.now() / 1000),
                    channel: "futures.tickers",
                    event: "subscribe",
                    payload: symbols
                });
            }
            return JSON.stringify({
                time: Math.floor(Date.now() / 1000),
                channel: "spot.tickers",
                event: "subscribe",
                payload: symbols.map((s)=>s.replace("USDT", "_USDT"))
            });
        },
        parseMessage: (data)=>{
            const msg = data;
            if (msg.event !== "update" || !msg.result) return null;
            const d = msg.result;
            const symbol = (d.currency_pair || d.contract || "").replace("_", "").replace("-", "");
            return {
                symbol,
                price: {
                    symbol,
                    price: parseFloat(d.last || "0"),
                    change24h: parseFloat(d.change_percentage || "0"),
                    high24h: parseFloat(d.high_24h || "0"),
                    low24h: parseFloat(d.low_24h || "0"),
                    volume24h: parseFloat(d.base_volume || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                method: "server.ping",
                id: Date.now()
            })
    },
    // ============ ASTER DEX (via Orderly Network) ============
    aster: {
        name: "Aster DEX",
        spotWsUrl: "wss://ws.orderly.org/v2/public",
        futuresWsUrl: "wss://ws.orderly.org/v2/public",
        requiresGzip: false,
        requiresToken: false,
        pingType: "client",
        pingInterval: 30,
        formatSymbol: (symbol)=>symbol.replace("USDT", "-USDT"),
        buildSubscribe: (symbols)=>JSON.stringify({
                id: Date.now().toString(),
                event: "subscribe",
                topic: symbols.map((s)=>`perp@${s.replace("USDT", "-USDT")}@ticker`).join(",")
            }),
        parseMessage: (data)=>{
            const msg = data;
            if (!msg.topic?.includes("@ticker") || !msg.data) return null;
            const d = msg.data;
            const symbol = (d.symbol || "").replace("-", "");
            const last = parseFloat(d.last || "0");
            const open = parseFloat(d.open || last.toString());
            return {
                symbol,
                price: {
                    symbol,
                    price: last,
                    change24h: open > 0 ? (last - open) / open * 100 : 0,
                    high24h: parseFloat(d.high || "0"),
                    low24h: parseFloat(d.low || "0"),
                    volume24h: parseFloat(d.volume || "0")
                }
            };
        },
        buildPing: ()=>JSON.stringify({
                event: "ping"
            })
    }
};
// ==================== KUCOIN TOKEN FETCHER ====================
async function getKuCoinWsToken(isFutures = false) {
    try {
        const baseUrl = isFutures ? "https://api-futures.kucoin.com" : "https://api.kucoin.com";
        const response = await fetch(`${baseUrl}/api/v1/bullet-public`, {
            method: "POST"
        });
        const data = await response.json();
        if (data.code === "200000" && data.data) {
            return {
                token: data.data.token,
                endpoint: data.data.instanceServers[0]?.endpoint || "wss://ws-api-spot.kucoin.com"
            };
        }
        return null;
    } catch (error) {
        console.error("[KuCoin] Failed to get WebSocket token:", error);
        return null;
    }
}
// ==================== GZIP DECOMPRESSION ====================
async function decompressGzip(data) {
    try {
        // Use DecompressionStream if available (modern browsers)
        if (typeof DecompressionStream !== "undefined") {
            const ds = new DecompressionStream("gzip");
            const decompressedStream = new Response(new Response(data).body?.pipeThrough(ds));
            return await decompressedStream.text();
        }
        // Fallback: assume already decompressed (Node.js environment)
        return new TextDecoder().decode(data);
    } catch (error) {
        // If decompression fails, try raw text
        return new TextDecoder().decode(data);
    }
}
const DEFAULT_SYMBOLS = [
    "BTCUSDT",
    "ETHUSDT",
    "BNBUSDT",
    "SOLUSDT",
    "XRPUSDT",
    "DOGEUSDT",
    "ADAUSDT",
    "AVAXUSDT"
];
// ==================== WEBSOCKET CLOSE CODE HELPER ====================
function getCloseReason(code) {
    const reasons = {
        1000: "Normal Closure",
        1001: "Going Away",
        1002: "Protocol Error",
        1003: "Unsupported Data",
        1005: "No Status Received",
        1006: "Abnormal Closure",
        1007: "Invalid Frame Payload Data",
        1008: "Policy Violation",
        1009: "Message Too Big",
        1010: "Mandatory Extension",
        1011: "Internal Server Error",
        1012: "Service Restart",
        1013: "Try Again Later",
        1014: "Bad Gateway",
        1015: "TLS Handshake"
    };
    return reasons[code] || "Unknown";
}
class MultiExchangeWebSocket {
    sockets = new Map();
    subscribers = new Set();
    prices = {};
    connectionStatus = new Map();
    reconnectAttempts = new Map();
    pingIntervals = new Map();
    restPollIntervals = new Map();
    maxReconnectAttempts = 10;
    reconnectDelay = 1000;
    symbols;
    useFutures;
    // REST fallback mode for exchanges where WebSocket is blocked
    restFallbackSources = new Set();
    constructor(symbols = DEFAULT_SYMBOLS, useFutures = true){
        this.symbols = symbols;
        this.useFutures = useFutures;
    }
    async connect(source) {
        // Skip WebSocket if already in REST fallback mode
        if (this.restFallbackSources.has(source)) {
            return;
        }
        if (this.sockets.has(source) && this.sockets.get(source)?.readyState === WebSocket.OPEN) {
            return;
        }
        const config = EXCHANGE_WS_CONFIGS[source];
        if (!config) {
            console.error(`Unknown exchange: ${source}`);
            return;
        }
        this.connectionStatus.set(source, "connecting");
        // Handle KuCoin dynamic token
        let wsUrl = this.useFutures ? config.futuresWsUrl : config.spotWsUrl;
        if (config.requiresToken) {
            const tokenData = await getKuCoinWsToken(this.useFutures);
            if (!tokenData) {
                console.error(`[${config.name}] Failed to get WebSocket token`);
                this.connectionStatus.set(source, "error");
                this.handleReconnect(source);
                return;
            }
            wsUrl = `${tokenData.endpoint}?token=${tokenData.token}`;
        }
        if (!wsUrl) {
            console.error(`[${config.name}] No WebSocket URL configured`);
            this.connectionStatus.set(source, "error");
            return;
        }
        // Debug log for BingX
        if (source === "bingx") {
            console.log(`[BingX] Connecting to:`, wsUrl);
        }
        try {
            const ws = new WebSocket(wsUrl);
            ws.binaryType = "arraybuffer"; // For GZIP decompression
            ws.onopen = ()=>{
                console.log(`[${config.name}] WebSocket connected`);
                this.connectionStatus.set(source, "connected");
                this.reconnectAttempts.set(source, 0);
                // Send subscription
                const subscribeMsg = config.buildSubscribe(this.symbols, this.useFutures);
                const subscribeStr = typeof subscribeMsg === "string" ? subscribeMsg : JSON.stringify(subscribeMsg);
                // Debug log for BingX
                if (source === "bingx") {
                    console.log(`[BingX] Subscribing with:`, subscribeStr);
                }
                ws.send(subscribeStr);
                // Setup ping interval for client-initiated pings
                if (config.pingType === "client") {
                    this.startPingInterval(source, ws);
                }
            };
            ws.onmessage = async (event)=>{
                try {
                    let data;
                    // Handle GZIP compressed data
                    if (config.requiresGzip && event.data instanceof ArrayBuffer) {
                        const decompressed = await decompressGzip(event.data);
                        data = JSON.parse(decompressed);
                    } else if (typeof event.data === "string") {
                        data = JSON.parse(event.data);
                    } else {
                        data = JSON.parse(new TextDecoder().decode(event.data));
                    }
                    // Debug log for BingX
                    if (source === "bingx") {
                        console.log(`[BingX] Received message:`, JSON.stringify(data).slice(0, 200));
                    }
                    // Handle ping/pong
                    if (this.isPingMessage(source, data)) {
                        this.handlePing(source, ws, data);
                        return;
                    }
                    const result = config.parseMessage(data);
                    if (result) {
                        this.updatePrice(source, result.symbol, result.price);
                    }
                } catch (e) {
                    // Ignore parse errors
                    if (source === "bingx") {
                        console.error(`[BingX] Parse error:`, e);
                    }
                }
            };
            ws.onclose = (event)=>{
                const reason = event.reason || getCloseReason(event.code);
                console.log(`[${config.name}] WebSocket disconnected: ${reason} (code: ${event.code})`);
                this.connectionStatus.set(source, "disconnected");
                this.sockets.delete(source);
                this.stopPingInterval(source);
                this.handleReconnect(source);
            };
            ws.onerror = ()=>{
                // WebSocket error events often have empty details in browsers
                // This is normal - check onclose for actual error reason
                console.warn(`[${config.name}] WebSocket connection error (will attempt reconnect)`);
                this.connectionStatus.set(source, "error");
            };
            this.sockets.set(source, ws);
        } catch (error) {
            console.error(`Failed to connect to ${config.name}:`, error);
            this.connectionStatus.set(source, "error");
            this.handleReconnect(source);
        }
    }
    isPingMessage(source, data) {
        switch(source){
            case "binance":
                return !!data.ping;
            case "bybit":
                return data.op === "pong";
            case "okx":
            case "bitget":
            case "blofin":
            case "gate":
                return data === "pong";
            case "bingx":
                // BingX sends ping as JSON: {"ping": timestamp} or string "ping"
                if (typeof data === "string" && data.toLowerCase().includes("ping")) return true;
                return !!data.ping;
            case "huobi":
                return !!data.ping;
            case "bitmex":
                return data === "ping";
            case "kucoin":
                return data.type === "ping";
            case "hyperliquid":
                return data.channel === "pong";
            case "aster":
                return data.event === "pong";
            default:
                return false;
        }
    }
    handlePing(source, ws, data) {
        const config = EXCHANGE_WS_CONFIGS[source];
        const pingResponse = config.buildPing();
        if (typeof pingResponse === "string") {
            ws.send(pingResponse);
        } else {
            ws.send(JSON.stringify(pingResponse));
        }
    }
    startPingInterval(source, ws) {
        const config = EXCHANGE_WS_CONFIGS[source];
        this.stopPingInterval(source);
        const interval = setInterval(()=>{
            if (ws.readyState === WebSocket.OPEN) {
                const pingMsg = config.buildPing();
                ws.send(typeof pingMsg === "string" ? pingMsg : JSON.stringify(pingMsg));
            }
        }, config.pingInterval * 1000);
        this.pingIntervals.set(source, interval);
    }
    stopPingInterval(source) {
        const interval = this.pingIntervals.get(source);
        if (interval) {
            clearInterval(interval);
            this.pingIntervals.delete(source);
        }
    }
    handleReconnect(source) {
        const attempts = this.reconnectAttempts.get(source) || 0;
        // For BingX, switch to REST polling after 3 failed WebSocket attempts
        // This is needed because BingX WebSocket is often blocked by CORS in browsers
        if (source === "bingx" && attempts >= 3 && !this.restFallbackSources.has(source)) {
            console.log(`[${source}] Switching to REST polling mode after ${attempts} failed WebSocket attempts`);
            this.restFallbackSources.add(source);
            this.startRestPolling(source);
            return;
        }
        if (attempts < this.maxReconnectAttempts) {
            // Exponential backoff with max delay of 60 seconds
            const delay = Math.min(this.reconnectDelay * Math.pow(2, attempts), 60000);
            console.log(`Reconnecting to ${source} in ${delay}ms (attempt ${attempts + 1})`);
            setTimeout(()=>{
                this.reconnectAttempts.set(source, attempts + 1);
                this.connect(source);
            }, delay);
        }
    }
    // REST polling fallback for exchanges where WebSocket is blocked
    async startRestPolling(source) {
        console.log(`[${source}] Starting REST polling mode`);
        this.connectionStatus.set(source, "connected");
        // Poll immediately
        await this.fetchPricesViaRest(source);
        // Then poll every 5 seconds
        const interval = setInterval(async ()=>{
            await this.fetchPricesViaRest(source);
        }, 5000);
        this.restPollIntervals.set(source, interval);
    }
    async fetchPricesViaRest(source) {
        try {
            // Use internal API route for BingX
            const symbols = this.symbols.map((s)=>{
                if (s.includes("-")) return s;
                return s.replace("USDT", "-USDT");
            }).join(",");
            const response = await fetch(`/api/prices/${source}?symbols=${symbols}&market=futures`);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (data.success && data.prices) {
                Object.entries(data.prices).forEach(([symbol, priceData])=>{
                    const p = priceData;
                    this.updatePrice(source, symbol, {
                        symbol,
                        price: p.price,
                        change24h: p.change24h,
                        high24h: p.high24h,
                        low24h: p.low24h,
                        volume24h: p.volume24h
                    });
                });
            }
        } catch (error) {
            console.error(`[${source}] REST polling error:`, error);
        }
    }
    stopRestPolling(source) {
        const interval = this.restPollIntervals.get(source);
        if (interval) {
            clearInterval(interval);
            this.restPollIntervals.delete(source);
        }
    }
    updatePrice(source, symbol, price) {
        if (!this.prices[source]) {
            this.prices[source] = {};
        }
        this.prices[source][symbol] = price;
        this.subscribers.forEach((callback)=>{
            callback(this.prices[source] || {}, source);
        });
    }
    subscribe(callback) {
        this.subscribers.add(callback);
        return ()=>this.subscribers.delete(callback);
    }
    getPrices(source) {
        return this.prices[source] || {};
    }
    getAllPrices() {
        const allPrices = {};
        // Priority: Gate > BloFin > HyperLiquid > BitMEX > Huobi > Coinbase > BingX > KuCoin > Bitget > OKX > Bybit > Binance
        const priority = [
            "aster",
            "blofin",
            "hyperliquid",
            "bitmex",
            "huobi",
            "coinbase",
            "bingx",
            "kucoin",
            "bitget",
            "okx",
            "bybit",
            "binance",
            "gate"
        ];
        priority.forEach((source)=>{
            const sourcePrices = this.prices[source];
            if (sourcePrices) {
                Object.entries(sourcePrices).forEach(([symbol, price])=>{
                    allPrices[symbol] = {
                        ...price,
                        source
                    };
                });
            }
        });
        return allPrices;
    }
    getStatus(source) {
        return this.connectionStatus.get(source) || "disconnected";
    }
    getAllStatuses() {
        const statuses = {};
        Object.keys(EXCHANGE_WS_CONFIGS).forEach((source)=>{
            statuses[source] = this.connectionStatus.get(source) || "disconnected";
        });
        return statuses;
    }
    connectAll() {
        Object.keys(EXCHANGE_WS_CONFIGS).forEach((source)=>{
            this.connect(source);
        });
    }
    disconnect(source) {
        this.stopPingInterval(source);
        this.stopRestPolling(source);
        this.restFallbackSources.delete(source);
        const ws = this.sockets.get(source);
        if (ws) {
            ws.close();
            this.sockets.delete(source);
        }
    }
    disconnectAll() {
        this.pingIntervals.forEach((_, source)=>this.stopPingInterval(source));
        this.restPollIntervals.forEach((_, source)=>this.stopRestPolling(source));
        this.restFallbackSources.clear();
        this.sockets.forEach((ws)=>ws.close());
        this.sockets.clear();
    }
    setSymbols(symbols) {
        this.symbols = symbols;
        this.sockets.forEach((_, source)=>{
            this.disconnect(source);
            this.connect(source);
        });
    }
}
// ==================== SINGLETON & SERVER-SIDE PRICE ACCESS ====================
let multiExchangeWs = null;
function getMultiExchangeWs(symbols, useFutures) {
    if (!multiExchangeWs) {
        multiExchangeWs = new MultiExchangeWebSocket(symbols, useFutures);
    }
    return multiExchangeWs;
}
function getPriceFromWebSocket(symbol, _exchange = "binance") {
    // Check if we have a connected WebSocket with cached prices
    if (!multiExchangeWs) {
        return null;
    }
    const upperSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, "");
    // Get all prices from all sources
    const allPrices = multiExchangeWs.getAllPrices();
    // Check for exact match
    if (allPrices[upperSymbol]) {
        return allPrices[upperSymbol].price;
    }
    // Check with USDT suffix
    if (allPrices[upperSymbol + "USDT"]) {
        return allPrices[upperSymbol + "USDT"].price;
    }
    // Check without USDT suffix
    const base = upperSymbol.replace("USDT", "");
    if (allPrices[base + "USDT"]) {
        return allPrices[base + "USDT"].price;
    }
    return null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/price-websocket.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useMultiExchangePriceWebSocket",
    ()=>useMultiExchangePriceWebSocket,
    "usePriceWebSocket",
    ()=>usePriceWebSocket
]);
/**
 * Price WebSocket Hooks - Client-Side Module
 * 
 * React hooks for multi-exchange WebSocket price streaming.
 * Server-safe code is in price-websocket-core.ts
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/price-websocket-core.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
function useMultiExchangePriceWebSocket(sources = [
    "binance",
    "bybit",
    "okx"
], symbols = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_SYMBOLS"], useFutures = true) {
    _s();
    const [prices, setPrices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [statuses, setStatuses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [activeSource, setActiveSource] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("binance");
    const wsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useMultiExchangePriceWebSocket.useEffect": ()=>{
            const ws = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMultiExchangeWs"])(symbols, useFutures);
            wsRef.current = ws;
            const unsubscribe = ws.subscribe({
                "useMultiExchangePriceWebSocket.useEffect.unsubscribe": (newPrices, source)=>{
                    requestAnimationFrame({
                        "useMultiExchangePriceWebSocket.useEffect.unsubscribe": ()=>{
                            setPrices(ws.getAllPrices());
                            setStatuses(ws.getAllStatuses());
                        }
                    }["useMultiExchangePriceWebSocket.useEffect.unsubscribe"]);
                }
            }["useMultiExchangePriceWebSocket.useEffect.unsubscribe"]);
            sources.forEach({
                "useMultiExchangePriceWebSocket.useEffect": (source)=>ws.connect(source)
            }["useMultiExchangePriceWebSocket.useEffect"]);
            return ({
                "useMultiExchangePriceWebSocket.useEffect": ()=>{
                    unsubscribe();
                }
            })["useMultiExchangePriceWebSocket.useEffect"];
        }
    }["useMultiExchangePriceWebSocket.useEffect"], [
        sources.join(","),
        symbols.join(","),
        useFutures
    ]);
    const reconnect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useMultiExchangePriceWebSocket.useCallback[reconnect]": (source)=>{
            if (wsRef.current) {
                if (source) {
                    wsRef.current.disconnect(source);
                    wsRef.current.connect(source);
                } else {
                    wsRef.current.disconnectAll();
                    wsRef.current.connectAll();
                }
            }
        }
    }["useMultiExchangePriceWebSocket.useCallback[reconnect]"], []);
    const getPricesBySource = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useMultiExchangePriceWebSocket.useCallback[getPricesBySource]": (source)=>{
            return wsRef.current?.getPrices(source) || {};
        }
    }["useMultiExchangePriceWebSocket.useCallback[getPricesBySource]"], []);
    return {
        prices,
        statuses,
        activeSource,
        setActiveSource,
        reconnect,
        getPricesBySource,
        sources: Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXCHANGE_WS_CONFIGS"]),
        exchangeNames: Object.fromEntries(Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EXCHANGE_WS_CONFIGS"]).map(([k, v])=>[
                k,
                v.name
            ]))
    };
}
_s(useMultiExchangePriceWebSocket, "tC/O0YnMnZHX2Oqp1283BQh+H9k=");
function usePriceWebSocket(symbols = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$websocket$2d$core$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_SYMBOLS"]) {
    _s1();
    const { prices, statuses, reconnect } = useMultiExchangePriceWebSocket([
        "binance"
    ], symbols);
    return {
        prices,
        connectionStatus: statuses["binance"] || "disconnected",
        reconnect: ()=>reconnect("binance"),
        lastUpdated: new Date()
    };
}
_s1(usePriceWebSocket, "G8ZGi1OXNzv8AwcQjvuYJWO2gSA=", false, function() {
    return [
        useMultiExchangePriceWebSocket
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/wolfbot/candlestick-patterns.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Candlestick Pattern Recognition
 * Ported from WolfBot - 20+ candlestick patterns
 * 
 * Categories:
 * - Reversal Patterns (Doji, Hammer, Morning Star...)
 * - Continuation Patterns (Marubozu, Spinning Top...)
 * - Bearish Patterns (Evening Star, Shooting Star...)
 * - Bullish Patterns (Bullish Engulfing, Three White Soldiers...)
 */ __turbopack_context__.s([
    "BearishEngulfing",
    ()=>BearishEngulfing,
    "BullishEngulfing",
    ()=>BullishEngulfing,
    "CandlestickPatterns",
    ()=>CandlestickPatterns,
    "DarkCloudCover",
    ()=>DarkCloudCover,
    "Doji",
    ()=>Doji,
    "DragonflyDoji",
    ()=>DragonflyDoji,
    "EveningStar",
    ()=>EveningStar,
    "GravestoneDoji",
    ()=>GravestoneDoji,
    "Hammer",
    ()=>Hammer,
    "HangingMan",
    ()=>HangingMan,
    "InvertedHammer",
    ()=>InvertedHammer,
    "Marubozu",
    ()=>Marubozu,
    "MorningStar",
    ()=>MorningStar,
    "PiercingLine",
    ()=>PiercingLine,
    "ShootingStar",
    ()=>ShootingStar,
    "SpinningTop",
    ()=>SpinningTop,
    "ThreeBlackCrows",
    ()=>ThreeBlackCrows,
    "ThreeInsideDown",
    ()=>ThreeInsideDown,
    "ThreeInsideUp",
    ()=>ThreeInsideUp,
    "ThreeWhiteSoldiers",
    ()=>ThreeWhiteSoldiers,
    "TriStar",
    ()=>TriStar,
    "TweezerBottom",
    ()=>TweezerBottom,
    "TweezerTop",
    ()=>TweezerTop,
    "default",
    ()=>__TURBOPACK__default__export__,
    "scanCandlestickPatterns",
    ()=>scanCandlestickPatterns
]);
// ============== Helper Functions ==============
function bodySize(candle) {
    return Math.abs(candle.close - candle.open);
}
function upperWick(candle) {
    return candle.high - Math.max(candle.open, candle.close);
}
function lowerWick(candle) {
    return Math.min(candle.open, candle.close) - candle.low;
}
function totalRange(candle) {
    return candle.high - candle.low;
}
function isBullish(candle) {
    return candle.close > candle.open;
}
function isBearish(candle) {
    return candle.close < candle.open;
}
function bodyMidpoint(candle) {
    return (candle.open + candle.close) / 2;
}
function averageBodySize(candles, period = 10) {
    const bodies = candles.slice(-period).map((c)=>bodySize(c));
    return bodies.reduce((a, b)=>a + b, 0) / bodies.length;
}
function averageRange(candles, period = 10) {
    const ranges = candles.slice(-period).map((c)=>totalRange(c));
    return ranges.reduce((a, b)=>a + b, 0) / ranges.length;
}
function Doji(candle, avgBody) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    // Doji: body is very small relative to range
    if (body < range * 0.1) {
        return {
            name: 'Doji',
            type: 'neutral',
            confidence: range > 0 ? 1 - body / range : 0.5,
            candles: 1,
            description: 'Market indecision - open and close nearly equal',
            signal: 'hold'
        };
    }
    return null;
}
_c = Doji;
function DragonflyDoji(candle) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Dragonfly: no upper wick, long lower wick, small body at top
    if (body < range * 0.1 && upper < range * 0.05 && lower > range * 0.6) {
        return {
            name: 'Dragonfly Doji',
            type: 'bullish',
            confidence: lower / range,
            candles: 1,
            description: 'Bullish reversal signal - buyers stepped in at lows',
            signal: 'buy'
        };
    }
    return null;
}
_c1 = DragonflyDoji;
function GravestoneDoji(candle) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Gravestone: no lower wick, long upper wick, small body at bottom
    if (body < range * 0.1 && lower < range * 0.05 && upper > range * 0.6) {
        return {
            name: 'Gravestone Doji',
            type: 'bearish',
            confidence: upper / range,
            candles: 1,
            description: 'Bearish reversal signal - sellers rejected highs',
            signal: 'sell'
        };
    }
    return null;
}
_c2 = GravestoneDoji;
function Hammer(candle, avgBody) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Hammer: small body at top, little/no upper wick, long lower wick (2x+ body)
    if (body > 0 && lower >= body * 2 && upper < body * 0.5 && body < avgBody * 1.5) {
        return {
            name: 'Hammer',
            type: 'bullish',
            confidence: Math.min(lower / body / 3, 1),
            candles: 1,
            description: 'Bullish reversal after downtrend',
            signal: 'buy'
        };
    }
    return null;
}
_c3 = Hammer;
function InvertedHammer(candle, avgBody) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Inverted Hammer: small body at bottom, long upper wick, little/no lower wick
    if (body > 0 && upper >= body * 2 && lower < body * 0.5 && body < avgBody * 1.5) {
        return {
            name: 'Inverted Hammer',
            type: 'bullish',
            confidence: Math.min(upper / body / 3, 1),
            candles: 1,
            description: 'Potential bullish reversal',
            signal: 'buy'
        };
    }
    return null;
}
_c4 = InvertedHammer;
function HangingMan(candle, prevCandle, avgBody) {
    // Must occur after uptrend (previous candle bullish)
    if (!isBullish(prevCandle)) return null;
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Same shape as Hammer but after uptrend
    if (body > 0 && lower >= body * 2 && upper < body * 0.5 && body < avgBody * 1.5) {
        return {
            name: 'Hanging Man',
            type: 'bearish',
            confidence: Math.min(lower / body / 3, 1),
            candles: 1,
            description: 'Bearish reversal after uptrend',
            signal: 'sell'
        };
    }
    return null;
}
_c5 = HangingMan;
function ShootingStar(candle, prevCandle, avgBody) {
    // Must occur after uptrend
    if (!isBullish(prevCandle)) return null;
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Same shape as Inverted Hammer but after uptrend
    if (body > 0 && upper >= body * 2 && lower < body * 0.5 && body < avgBody * 1.5) {
        return {
            name: 'Shooting Star',
            type: 'bearish',
            confidence: Math.min(upper / body / 3, 1),
            candles: 1,
            description: 'Bearish reversal signal',
            signal: 'sell'
        };
    }
    return null;
}
_c6 = ShootingStar;
function Marubozu(candle) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Marubozu: no wicks, body fills entire range
    if (body >= range * 0.95) {
        const type = isBullish(candle) ? 'bullish' : 'bearish';
        return {
            name: isBullish(candle) ? 'Bullish Marubozu' : 'Bearish Marubozu',
            type,
            confidence: 0.9,
            candles: 1,
            description: `${type} continuation - strong momentum`,
            signal: isBullish(candle) ? 'buy' : 'sell'
        };
    }
    return null;
}
_c7 = Marubozu;
function SpinningTop(candle, avgBody) {
    const body = bodySize(candle);
    const range = totalRange(candle);
    const upper = upperWick(candle);
    const lower = lowerWick(candle);
    // Spinning top: small body, wicks on both sides
    if (body < range * 0.3 && body > 0 && upper > body && lower > body) {
        return {
            name: 'Spinning Top',
            type: 'neutral',
            confidence: 0.5,
            candles: 1,
            description: 'Market indecision - waiting for direction',
            signal: 'hold'
        };
    }
    return null;
}
_c8 = SpinningTop;
function BullishEngulfing(candle, prevCandle) {
    // Previous must be bearish, current must be bullish
    if (!isBearish(prevCandle) || !isBullish(candle)) return null;
    // Current body must engulf previous body
    const currentBodyStart = Math.min(candle.open, candle.close);
    const currentBodyEnd = Math.max(candle.open, candle.close);
    const prevBodyStart = Math.min(prevCandle.open, prevCandle.close);
    const prevBodyEnd = Math.max(prevCandle.open, prevCandle.close);
    if (currentBodyStart <= prevBodyStart && currentBodyEnd >= prevBodyEnd) {
        return {
            name: 'Bullish Engulfing',
            type: 'bullish',
            confidence: 0.8,
            candles: 2,
            description: 'Strong bullish reversal - buyers take control',
            signal: 'buy'
        };
    }
    return null;
}
_c9 = BullishEngulfing;
function BearishEngulfing(candle, prevCandle) {
    // Previous must be bullish, current must be bearish
    if (!isBullish(prevCandle) || !isBearish(candle)) return null;
    const currentBodyStart = Math.min(candle.open, candle.close);
    const currentBodyEnd = Math.max(candle.open, candle.close);
    const prevBodyStart = Math.min(prevCandle.open, prevCandle.close);
    const prevBodyEnd = Math.max(prevCandle.open, prevCandle.close);
    if (currentBodyStart <= prevBodyStart && currentBodyEnd >= prevBodyEnd) {
        return {
            name: 'Bearish Engulfing',
            type: 'bearish',
            confidence: 0.8,
            candles: 2,
            description: 'Strong bearish reversal - sellers take control',
            signal: 'sell'
        };
    }
    return null;
}
_c10 = BearishEngulfing;
function TweezerTop(candle, prevCandle) {
    // Both candles have same high (approximately)
    const highDiff = Math.abs(candle.high - prevCandle.high) / prevCandle.high;
    if (highDiff < 0.002 && isBullish(prevCandle) && isBearish(candle)) {
        return {
            name: 'Tweezer Top',
            type: 'bearish',
            confidence: 0.7,
            candles: 2,
            description: 'Double rejection at resistance level',
            signal: 'sell'
        };
    }
    return null;
}
_c11 = TweezerTop;
function TweezerBottom(candle, prevCandle) {
    const lowDiff = Math.abs(candle.low - prevCandle.low) / prevCandle.low;
    if (lowDiff < 0.002 && isBearish(prevCandle) && isBullish(candle)) {
        return {
            name: 'Tweezer Bottom',
            type: 'bullish',
            confidence: 0.7,
            candles: 2,
            description: 'Double support at same level',
            signal: 'buy'
        };
    }
    return null;
}
_c12 = TweezerBottom;
function PiercingLine(candle, prevCandle) {
    if (!isBearish(prevCandle) || !isBullish(candle)) return null;
    const prevMidpoint = bodyMidpoint(prevCandle);
    // Current closes above midpoint of previous bearish candle
    if (candle.close > prevMidpoint && candle.open < prevCandle.close) {
        return {
            name: 'Piercing Line',
            type: 'bullish',
            confidence: 0.7,
            candles: 2,
            description: 'Bullish reversal - buyers push above midpoint',
            signal: 'buy'
        };
    }
    return null;
}
_c13 = PiercingLine;
function DarkCloudCover(candle, prevCandle) {
    if (!isBullish(prevCandle) || !isBearish(candle)) return null;
    const prevMidpoint = bodyMidpoint(prevCandle);
    // Current closes below midpoint of previous bullish candle
    if (candle.close < prevMidpoint && candle.open > prevCandle.close) {
        return {
            name: 'Dark Cloud Cover',
            type: 'bearish',
            confidence: 0.7,
            candles: 2,
            description: 'Bearish reversal - sellers push below midpoint',
            signal: 'sell'
        };
    }
    return null;
}
_c14 = DarkCloudCover;
function MorningStar(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    // First: large bearish
    // Second: small body (gap down)
    // Third: large bullish closing into first candle
    const firstBody = bodySize(first);
    const thirdBody = bodySize(third);
    if (isBearish(first) && firstBody > bodySize(second) * 2 && bodySize(second) < firstBody * 0.3 && // Second is small
    isBullish(third) && thirdBody > firstBody * 0.5 && third.close > (first.open + first.close) / 2 // Closes above midpoint of first
    ) {
        return {
            name: 'Morning Star',
            type: 'bullish',
            confidence: 0.85,
            candles: 3,
            description: 'Strong bullish reversal pattern',
            signal: 'buy'
        };
    }
    return null;
}
_c15 = MorningStar;
function EveningStar(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    const firstBody = bodySize(first);
    const thirdBody = bodySize(third);
    if (isBullish(first) && firstBody > bodySize(second) * 2 && bodySize(second) < firstBody * 0.3 && isBearish(third) && thirdBody > firstBody * 0.5 && third.close < (first.open + first.close) / 2) {
        return {
            name: 'Evening Star',
            type: 'bearish',
            confidence: 0.85,
            candles: 3,
            description: 'Strong bearish reversal pattern',
            signal: 'sell'
        };
    }
    return null;
}
_c16 = EveningStar;
function ThreeWhiteSoldiers(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    // All three bullish, each closing higher
    if (isBullish(first) && isBullish(second) && isBullish(third) && second.close > first.close && third.close > second.close && bodySize(first) > 0 && bodySize(second) > 0 && bodySize(third) > 0) {
        // Check for reasonable body sizes (not dojis)
        const avgBody = (bodySize(first) + bodySize(second) + bodySize(third)) / 3;
        const avgRange = averageRange(candles);
        if (avgBody > avgRange * 0.3) {
            return {
                name: 'Three White Soldiers',
                type: 'bullish',
                confidence: 0.9,
                candles: 3,
                description: 'Strong bullish continuation',
                signal: 'buy'
            };
        }
    }
    return null;
}
_c17 = ThreeWhiteSoldiers;
function ThreeBlackCrows(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    if (isBearish(first) && isBearish(second) && isBearish(third) && second.close < first.close && third.close < second.close && bodySize(first) > 0 && bodySize(second) > 0 && bodySize(third) > 0) {
        const avgBody = (bodySize(first) + bodySize(second) + bodySize(third)) / 3;
        const avgRange = averageRange(candles);
        if (avgBody > avgRange * 0.3) {
            return {
                name: 'Three Black Crows',
                type: 'bearish',
                confidence: 0.9,
                candles: 3,
                description: 'Strong bearish continuation',
                signal: 'sell'
            };
        }
    }
    return null;
}
_c18 = ThreeBlackCrows;
function ThreeInsideUp(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    // First: bearish
    // Second: bullish inside first
    // Third: bullish closing higher than second
    if (isBearish(first) && isBullish(second) && second.open > first.close && second.close < first.open && // Inside first
    isBullish(third) && third.close > second.close) {
        return {
            name: 'Three Inside Up',
            type: 'bullish',
            confidence: 0.8,
            candles: 3,
            description: 'Bullish reversal confirmation',
            signal: 'buy'
        };
    }
    return null;
}
_c19 = ThreeInsideUp;
function ThreeInsideDown(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    if (isBullish(first) && isBearish(second) && second.open < first.close && second.close > first.open && isBearish(third) && third.close < second.close) {
        return {
            name: 'Three Inside Down',
            type: 'bearish',
            confidence: 0.8,
            candles: 3,
            description: 'Bearish reversal confirmation',
            signal: 'sell'
        };
    }
    return null;
}
_c20 = ThreeInsideDown;
function TriStar(candles) {
    if (candles.length < 3) return null;
    const [first, second, third] = candles.slice(-3);
    const avgBody = averageBodySize(candles);
    // All three are dojis
    const doji1 = Doji(first, avgBody);
    const doji2 = Doji(second, avgBody);
    const doji3 = Doji(third, avgBody);
    if (doji1 && doji2 && doji3) {
        // Check for gap pattern
        if (second.high < first.low && third.low > second.high) {
            return {
                name: 'Bullish Tri-Star',
                type: 'bullish',
                confidence: 0.75,
                candles: 3,
                description: 'Bullish reversal with extreme indecision',
                signal: 'buy'
            };
        } else if (second.low > first.high && third.high < second.low) {
            return {
                name: 'Bearish Tri-Star',
                type: 'bearish',
                confidence: 0.75,
                candles: 3,
                description: 'Bearish reversal with extreme indecision',
                signal: 'sell'
            };
        }
    }
    return null;
}
_c21 = TriStar;
function scanCandlestickPatterns(candles) {
    if (candles.length < 3) {
        return {
            patterns: [],
            strongestPattern: null,
            overallSignal: 'hold',
            confidence: 0
        };
    }
    const patterns = [];
    const current = candles[candles.length - 1];
    const prev = candles[candles.length - 2];
    const avgBody = averageBodySize(candles);
    // Single candle patterns
    patterns.push(...[
        Doji(current, avgBody),
        DragonflyDoji(current),
        GravestoneDoji(current),
        Hammer(current, avgBody),
        InvertedHammer(current, avgBody),
        HangingMan(current, prev, avgBody),
        ShootingStar(current, prev, avgBody),
        Marubozu(current),
        SpinningTop(current, avgBody)
    ].filter(Boolean));
    // Two candle patterns
    patterns.push(...[
        BullishEngulfing(current, prev),
        BearishEngulfing(current, prev),
        TweezerTop(current, prev),
        TweezerBottom(current, prev),
        PiercingLine(current, prev),
        DarkCloudCover(current, prev)
    ].filter(Boolean));
    // Three candle patterns
    patterns.push(...[
        MorningStar(candles),
        EveningStar(candles),
        ThreeWhiteSoldiers(candles),
        ThreeBlackCrows(candles),
        ThreeInsideUp(candles),
        ThreeInsideDown(candles),
        TriStar(candles)
    ].filter(Boolean));
    // Find strongest pattern
    const sortedPatterns = patterns.sort((a, b)=>b.confidence - a.confidence);
    const strongestPattern = sortedPatterns[0] || null;
    // Calculate overall signal
    const bullishPatterns = patterns.filter((p)=>p.type === 'bullish');
    const bearishPatterns = patterns.filter((p)=>p.type === 'bearish');
    let overallSignal = 'hold';
    let confidence = 0;
    const bullishScore = bullishPatterns.reduce((sum, p)=>sum + p.confidence, 0);
    const bearishScore = bearishPatterns.reduce((sum, p)=>sum + p.confidence, 0);
    if (bullishScore > bearishScore && bullishPatterns.length > 0) {
        overallSignal = 'buy';
        confidence = bullishScore / patterns.length;
    } else if (bearishScore > bullishScore && bearishPatterns.length > 0) {
        overallSignal = 'sell';
        confidence = bearishScore / patterns.length;
    }
    return {
        patterns,
        strongestPattern,
        overallSignal,
        confidence
    };
}
const CandlestickPatterns = {
    // Single candle
    Doji,
    DragonflyDoji,
    GravestoneDoji,
    Hammer,
    InvertedHammer,
    HangingMan,
    ShootingStar,
    Marubozu,
    SpinningTop,
    // Two candle
    BullishEngulfing,
    BearishEngulfing,
    TweezerTop,
    TweezerBottom,
    PiercingLine,
    DarkCloudCover,
    // Three candle
    MorningStar,
    EveningStar,
    ThreeWhiteSoldiers,
    ThreeBlackCrows,
    ThreeInsideUp,
    ThreeInsideDown,
    TriStar,
    // Scanner
    scanCandlestickPatterns
};
const __TURBOPACK__default__export__ = CandlestickPatterns;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16, _c17, _c18, _c19, _c20, _c21;
__turbopack_context__.k.register(_c, "Doji");
__turbopack_context__.k.register(_c1, "DragonflyDoji");
__turbopack_context__.k.register(_c2, "GravestoneDoji");
__turbopack_context__.k.register(_c3, "Hammer");
__turbopack_context__.k.register(_c4, "InvertedHammer");
__turbopack_context__.k.register(_c5, "HangingMan");
__turbopack_context__.k.register(_c6, "ShootingStar");
__turbopack_context__.k.register(_c7, "Marubozu");
__turbopack_context__.k.register(_c8, "SpinningTop");
__turbopack_context__.k.register(_c9, "BullishEngulfing");
__turbopack_context__.k.register(_c10, "BearishEngulfing");
__turbopack_context__.k.register(_c11, "TweezerTop");
__turbopack_context__.k.register(_c12, "TweezerBottom");
__turbopack_context__.k.register(_c13, "PiercingLine");
__turbopack_context__.k.register(_c14, "DarkCloudCover");
__turbopack_context__.k.register(_c15, "MorningStar");
__turbopack_context__.k.register(_c16, "EveningStar");
__turbopack_context__.k.register(_c17, "ThreeWhiteSoldiers");
__turbopack_context__.k.register(_c18, "ThreeBlackCrows");
__turbopack_context__.k.register(_c19, "ThreeInsideUp");
__turbopack_context__.k.register(_c20, "ThreeInsideDown");
__turbopack_context__.k.register(_c21, "TriStar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/strategy/tactics/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Tactics Types
 * 
 * Tactics (Тактики) - это слой управления позицией после определения сигнала.
 * Включает: Entry Tactics, Exit Tactics, Position Management Tactics
 * 
 * Интеграция:
 * - Strategy Framework - использует Tactics для определения точек входа/выхода
 * - Backtesting Engine - тестирует стратегии с разными тактиками
 * - Paper Trading Engine - виртуальная торговля с тактиками
 * - Hyperopt Engine - оптимизация параметров тактик
 */ // ==================== ENTRY TACTICS ====================
/**
 * Тип входа в позицию
 */ __turbopack_context__.s([
    "PREDEFINED_TACTICS_SETS",
    ()=>PREDEFINED_TACTICS_SETS,
    "createTacticsFromSignal",
    ()=>createTacticsFromSignal,
    "validateTacticsSet",
    ()=>validateTacticsSet
]);
const PREDEFINED_TACTICS_SETS = [
    // === CONSERVATIVE ===
    {
        id: "conservative-1",
        name: "Conservative - Fixed TP/SL",
        description: "Консервативный подход: фиксированные TP и SL, без трейлинга",
        entry: {
            id: "entry-conservative",
            name: "Limit Entry",
            type: "LIMIT",
            positionSize: "PERCENT",
            positionSizeValue: 2,
            entryTimeout: 60,
            onTimeout: "CANCEL"
        },
        takeProfit: {
            id: "tp-conservative",
            name: "Single TP",
            type: "FIXED_TP",
            tpPercent: 3
        },
        stopLoss: {
            id: "sl-conservative",
            name: "Fixed SL",
            type: "PERCENT",
            slPercent: 1.5,
            moveToBreakevenAfter: 2
        },
        tags: [
            "conservative",
            "beginner"
        ],
        createdBy: "SYSTEM",
        createdAt: new Date()
    },
    // === AGGRESSIVE ===
    {
        id: "aggressive-1",
        name: "Aggressive - Multi TP with Trailing",
        description: "Агрессивный подход: множественные TP с трейлинг-стопом",
        entry: {
            id: "entry-aggressive",
            name: "Market Entry",
            type: "MARKET",
            positionSize: "PERCENT",
            positionSizeValue: 5
        },
        takeProfit: {
            id: "tp-aggressive",
            name: "Multi TP + Trailing",
            type: "MULTI_TP",
            targets: [
                {
                    index: 1,
                    profitPercent: 2,
                    closePercent: 25
                },
                {
                    index: 2,
                    profitPercent: 4,
                    closePercent: 25
                },
                {
                    index: 3,
                    profitPercent: 6,
                    closePercent: 25
                },
                {
                    index: 4,
                    profitPercent: 10,
                    closePercent: 25
                }
            ],
            trailingConfig: {
                type: "PERCENT",
                percentValue: 1.5,
                activationProfit: 3
            }
        },
        stopLoss: {
            id: "sl-aggressive",
            name: "ATR-based SL",
            type: "ATR_BASED",
            atrMultiplier: 2,
            atrPeriod: 14,
            moveToBreakevenAfter: 3
        },
        management: {
            id: "mgmt-aggressive",
            name: "Risk Management",
            maxRiskPercent: 5,
            maxDrawdownPercent: 15
        },
        tags: [
            "aggressive",
            "experienced"
        ],
        createdBy: "SYSTEM",
        createdAt: new Date()
    },
    // === SCALPING ===
    {
        id: "scalping-1",
        name: "Scalping - Quick In/Out",
        description: "Скальпинг: быстрый вход и выход, минимальные цели",
        entry: {
            id: "entry-scalping",
            name: "Market Entry",
            type: "MARKET",
            positionSize: "FIXED",
            positionSizeValue: 100
        },
        takeProfit: {
            id: "tp-scalping",
            name: "Quick TP",
            type: "FIXED_TP",
            tpPercent: 0.5
        },
        stopLoss: {
            id: "sl-scalping",
            name: "Tight SL",
            type: "PERCENT",
            slPercent: 0.3
        },
        management: {
            id: "mgmt-scalping",
            name: "Scalping Management",
            maxRiskPercent: 0.5
        },
        tags: [
            "scalping",
            "quick"
        ],
        createdBy: "SYSTEM",
        createdAt: new Date()
    },
    // === SWING ===
    {
        id: "swing-1",
        name: "Swing - Position Trading",
        description: "Свинг-трейдинг: удержание позиции несколько дней",
        entry: {
            id: "entry-swing",
            name: "Limit Zone Entry",
            type: "LIMIT_ZONE",
            positionSize: "PERCENT",
            positionSizeValue: 3,
            entryTimeout: 1440,
            onTimeout: "CANCEL"
        },
        takeProfit: {
            id: "tp-swing",
            name: "Multi TP",
            type: "MULTI_TP",
            targets: [
                {
                    index: 1,
                    profitPercent: 5,
                    closePercent: 33
                },
                {
                    index: 2,
                    profitPercent: 10,
                    closePercent: 33
                },
                {
                    index: 3,
                    profitPercent: 15,
                    closePercent: 34
                }
            ],
            trailingConfig: {
                type: "PERCENT",
                percentValue: 3,
                activationAfterTP: 1
            }
        },
        stopLoss: {
            id: "sl-swing",
            name: "Support-based SL",
            type: "SUPPORT_BASED",
            useSupportLevel: true,
            levelOffset: 0.5,
            moveToBreakevenAfter: 5
        },
        tags: [
            "swing",
            "position"
        ],
        createdBy: "SYSTEM",
        createdAt: new Date()
    },
    // === DCA ===
    {
        id: "dca-1",
        name: "DCA - Dollar Cost Averaging",
        description: "Усреднение долларовой стоимости: несколько входов",
        entry: {
            id: "entry-dca",
            name: "DCA Entry",
            type: "DCA",
            positionSize: "PERCENT",
            positionSizeValue: 1,
            dcaCount: 5,
            dcaStep: 2,
            dcaSizeMultiplier: 1.5,
            dcaMaxDeviation: 10
        },
        takeProfit: {
            id: "tp-dca",
            name: "Average-based TP",
            type: "FIXED_TP",
            tpPercent: 5
        },
        stopLoss: {
            id: "sl-dca",
            name: "Wide SL",
            type: "PERCENT",
            slPercent: 15
        },
        management: {
            id: "mgmt-dca",
            name: "DCA Management",
            maxDrawdownPercent: 25
        },
        tags: [
            "dca",
            "averaging"
        ],
        createdBy: "SYSTEM",
        createdAt: new Date()
    }
];
function createTacticsFromSignal(signal) {
    const entryType = signal.isMarketEntry ? "MARKET" : signal.entryZone ? "LIMIT_ZONE" : signal.entryPrices && signal.entryPrices.length > 1 ? "DCA" : "LIMIT";
    const entryTactic = {
        id: `entry-${Date.now()}`,
        name: "Signal Entry",
        type: entryType,
        entryPrices: signal.entryPrices,
        entryZone: signal.entryZone,
        positionSize: "PERCENT",
        positionSizeValue: 2
    };
    const tpTargets = signal.takeProfits?.map((tp, i)=>({
            index: i + 1,
            price: tp.price,
            closePercent: tp.percentage,
            filled: false
        }));
    const takeProfitTactic = {
        id: `tp-${Date.now()}`,
        name: "Signal TP",
        type: tpTargets && tpTargets.length > 1 ? "MULTI_TP" : "FIXED_TP",
        targets: tpTargets,
        tpPrice: tpTargets?.[0]?.price
    };
    const stopLossTactic = {
        id: `sl-${Date.now()}`,
        name: "Signal SL",
        type: "FIXED",
        slPrice: signal.stopLoss
    };
    return {
        id: `tactics-${Date.now()}`,
        name: `Tactics for ${signal.symbol} ${signal.direction}`,
        entry: entryTactic,
        takeProfit: takeProfitTactic,
        stopLoss: stopLossTactic,
        createdBy: "USER",
        createdAt: new Date()
    };
}
function validateTacticsSet(tactics) {
    const errors = [];
    // Entry validation
    if (tactics.entry.type === "LIMIT" && !tactics.entry.entryPrices?.length) {
        errors.push("Limit entry requires entry prices");
    }
    if (tactics.entry.type === "LIMIT_ZONE" && !tactics.entry.entryZone) {
        errors.push("Limit zone entry requires entry zone");
    }
    if (tactics.entry.type === "DCA" && (!tactics.entry.dcaCount || tactics.entry.dcaCount < 2)) {
        errors.push("DCA entry requires dcaCount >= 2");
    }
    // TP validation
    if (tactics.takeProfit.type === "MULTI_TP") {
        const totalPercent = tactics.takeProfit.targets?.reduce((sum, t)=>sum + t.closePercent, 0) || 0;
        if (totalPercent !== 100) {
            errors.push(`Multi TP close percentages must sum to 100 (got ${totalPercent})`);
        }
    }
    // SL validation
    if (!tactics.stopLoss.slPrice && !tactics.stopLoss.slPercent && !tactics.stopLoss.atrMultiplier) {
        errors.push("Stop loss requires a price, percent, or ATR multiplier");
    }
    return {
        valid: errors.length === 0,
        errors
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/alert-system/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ALERT SYSTEM - Notifications
 *
 * Multi-channel alert system supporting Telegram and Email.
 * Includes rate limiting and message queuing.
 */ // =============================================================================
// TYPES
// =============================================================================
__turbopack_context__.s([
    "AlertSystem",
    ()=>AlertSystem,
    "RateLimiter",
    ()=>RateLimiter,
    "TradingAlerts",
    ()=>TradingAlerts,
    "createAlertSystem",
    ()=>createAlertSystem,
    "defaultAlertConfig",
    ()=>defaultAlertConfig
]);
class RateLimiter {
    config;
    sentTimestamps = [];
    constructor(config){
        this.config = config;
    }
    /**
   * Check if we can send an alert
   */ canSend() {
        const now = Date.now();
        // Clean old timestamps
        this.sentTimestamps = this.sentTimestamps.filter((t)=>now - t < 24 * 60 * 60 * 1000);
        // Check burst limit
        const recentBurst = this.sentTimestamps.filter((t)=>now - t < 1000).length;
        if (recentBurst >= this.config.burstLimit) {
            return false;
        }
        // Check per minute
        const perMinute = this.sentTimestamps.filter((t)=>now - t < 60 * 1000).length;
        if (perMinute >= this.config.maxPerMinute) {
            return false;
        }
        // Check per hour
        const perHour = this.sentTimestamps.filter((t)=>now - t < 60 * 60 * 1000).length;
        if (perHour >= this.config.maxPerHour) {
            return false;
        }
        // Check per day
        if (this.sentTimestamps.length >= this.config.maxPerDay) {
            return false;
        }
        return true;
    }
    /**
   * Record a sent alert
   */ recordSent() {
        this.sentTimestamps.push(Date.now());
    }
    /**
   * Get time until next send is allowed
   */ getTimeUntilNextSend() {
        const now = Date.now();
        // Check burst
        const burstTimestamps = this.sentTimestamps.filter((t)=>now - t < 1000);
        if (burstTimestamps.length >= this.config.burstLimit) {
            return 1000 - (now - burstTimestamps[0]);
        }
        // Check per minute
        const minuteTimestamps = this.sentTimestamps.filter((t)=>now - t < 60 * 1000);
        if (minuteTimestamps.length >= this.config.maxPerMinute) {
            return 60 * 1000 - (now - minuteTimestamps[0]);
        }
        return 0;
    }
    /**
   * Reset rate limiter
   */ reset() {
        this.sentTimestamps = [];
    }
}
class AlertSystem {
    config;
    rateLimiter;
    queue = [];
    sent = [];
    stats;
    constructor(config = {}){
        this.config = {
            rateLimits: {
                maxPerMinute: 10,
                maxPerHour: 50,
                maxPerDay: 200,
                burstLimit: 3
            },
            enabled: true,
            logAlerts: true,
            ...config
        };
        this.rateLimiter = new RateLimiter(this.config.rateLimits);
        this.stats = {
            sent: 0,
            failed: 0,
            queued: 0,
            byChannel: {
                telegram: 0,
                email: 0,
                webhook: 0
            },
            byPriority: {
                low: 0,
                normal: 0,
                high: 0,
                critical: 0
            }
        };
    }
    /**
   * Send alert through configured channels
   */ async send(title, message, options = {}) {
        const alerts = [];
        const priority = options.priority || 'normal';
        // Determine channels
        const channels = options.channel ? [
            options.channel
        ] : this.getEnabledChannels();
        for (const channel of channels){
            const alert = {
                id: `alert-${channel}-${Date.now()}`,
                timestamp: Date.now(),
                channel,
                priority,
                title,
                message,
                data: options.data,
                sent: false
            };
            // Check rate limit (except for critical)
            if (priority !== 'critical' && !this.rateLimiter.canSend()) {
                alert.error = 'Rate limit exceeded';
                this.queue.push(alert);
                this.stats.queued++;
                alerts.push(alert);
                continue;
            }
            // Send alert
            try {
                await this.sendAlert(alert);
                alert.sent = true;
                alert.sentAt = Date.now();
                this.rateLimiter.recordSent();
                this.stats.sent++;
                this.stats.byChannel[channel]++;
                this.stats.byPriority[priority]++;
            } catch (error) {
                alert.error = error instanceof Error ? error.message : 'Send failed';
                this.stats.failed++;
            }
            this.sent.push(alert);
            alerts.push(alert);
            // Log
            if (this.config.logAlerts) {
                console.log(`[Alert] ${channel} [${priority}] ${title}: ${message}`);
            }
        }
        // Keep last 1000 sent alerts
        if (this.sent.length > 1000) {
            this.sent = this.sent.slice(-1000);
        }
        return alerts;
    }
    /**
   * Send queued alerts
   */ async processQueue() {
        let processed = 0;
        const failed = [];
        while(this.queue.length > 0 && this.rateLimiter.canSend()){
            const alert = this.queue.shift();
            try {
                await this.sendAlert(alert);
                alert.sent = true;
                alert.sentAt = Date.now();
                this.rateLimiter.recordSent();
                this.stats.sent++;
                this.stats.byChannel[alert.channel]++;
                processed++;
            } catch (error) {
                alert.error = error instanceof Error ? error.message : 'Send failed';
                failed.push(alert);
            }
            this.sent.push(alert);
        }
        // Re-queue failed alerts
        this.queue.push(...failed);
        return processed;
    }
    /**
   * Send alert through specific channel
   */ async sendAlert(alert) {
        switch(alert.channel){
            case 'telegram':
                await this.sendTelegram(alert);
                break;
            case 'email':
                await this.sendEmail(alert);
                break;
            case 'webhook':
                await this.sendWebhook(alert);
                break;
        }
    }
    /**
   * Send via Telegram
   */ async sendTelegram(alert) {
        if (!this.config.telegram?.enabled || !this.config.telegram.botToken) {
            throw new Error('Telegram not configured');
        }
        const text = this.formatTelegramMessage(alert);
        const url = `https://api.telegram.org/bot${this.config.telegram.botToken}/sendMessage`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: this.config.telegram.chatId,
                text,
                parse_mode: 'HTML'
            })
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Telegram API error: ${error}`);
        }
    }
    /**
   * Send via Email
   */ async sendEmail(alert) {
        if (!this.config.email?.enabled) {
            throw new Error('Email not configured');
        }
        // In a real implementation, you would use nodemailer or similar
        // For now, we'll just log
        console.log(`[Email] To: ${this.config.email.toAddresses.join(', ')}`);
        console.log(`[Email] Subject: [${alert.priority.toUpperCase()}] ${alert.title}`);
        console.log(`[Email] Body: ${alert.message}`);
        // Simulate async
        await new Promise((resolve)=>setTimeout(resolve, 10));
    }
    /**
   * Send via Webhook
   */ async sendWebhook(alert) {
        if (!this.config.webhook?.enabled) {
            throw new Error('Webhook not configured');
        }
        const response = await fetch(this.config.webhook.url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...this.config.webhook.headers
            },
            body: JSON.stringify({
                id: alert.id,
                timestamp: alert.timestamp,
                priority: alert.priority,
                title: alert.title,
                message: alert.message,
                data: alert.data
            })
        });
        if (!response.ok) {
            throw new Error(`Webhook error: ${response.status}`);
        }
    }
    /**
   * Format Telegram message
   */ formatTelegramMessage(alert) {
        const emoji = this.getPriorityEmoji(alert.priority);
        let text = `${emoji} <b>${this.escapeHtml(alert.title)}</b>\n\n`;
        text += this.escapeHtml(alert.message);
        if (alert.data) {
            text += '\n\n<code>';
            text += this.escapeHtml(JSON.stringify(alert.data, null, 2));
            text += '</code>';
        }
        return text;
    }
    getPriorityEmoji(priority) {
        switch(priority){
            case 'critical':
                return '🔴';
            case 'high':
                return '🟠';
            case 'normal':
                return '🟢';
            case 'low':
                return '⚪';
        }
    }
    escapeHtml(text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    /**
   * Get enabled channels
   */ getEnabledChannels() {
        const channels = [];
        if (this.config.telegram?.enabled) channels.push('telegram');
        if (this.config.email?.enabled) channels.push('email');
        if (this.config.webhook?.enabled) channels.push('webhook');
        return channels;
    }
    /**
   * Get statistics
   */ getStats() {
        return {
            ...this.stats
        };
    }
    /**
   * Get queue size
   */ getQueueSize() {
        return this.queue.length;
    }
    /**
   * Get recent alerts
   */ getRecentAlerts(limit = 100) {
        return this.sent.slice(-limit);
    }
    /**
   * Update configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
        if (config.rateLimits) {
            this.rateLimiter = new RateLimiter(this.config.rateLimits);
        }
    }
    /**
   * Enable/disable alerts
   */ setEnabled(enabled) {
        this.config.enabled = enabled;
    }
    /**
   * Check if enabled
   */ isEnabled() {
        return this.config.enabled;
    }
}
class TradingAlerts {
    alertSystem;
    constructor(alertSystem){
        this.alertSystem = alertSystem;
    }
    /**
   * Send trade alert
   */ async tradeAlert(action, symbol, side, details) {
        const emoji = action === 'OPEN' ? '🟢' : action === 'CLOSE' ? '🔴' : '🟡';
        const title = `${emoji} ${action} ${side} ${symbol}`;
        let message = '';
        if (action === 'OPEN') {
            message = `Opening ${side} position\nSymbol: ${symbol}\nEntry: ${details.entryPrice}\nSize: ${details.size}`;
        } else if (action === 'CLOSE') {
            message = `Closing ${side} position\nSymbol: ${symbol}\nExit: ${details.exitPrice}\nPnL: ${details.pnl}\nReason: ${details.reason}`;
        } else {
            message = `Modified ${side} position\nSymbol: ${symbol}`;
        }
        await this.alertSystem.send(title, message, {
            priority: action === 'CLOSE' && details.pnl && details.pnl < 0 ? 'high' : 'normal',
            data: details
        });
    }
    /**
   * Send risk alert
   */ async riskAlert(type, details) {
        const emoji = type === 'KILL_SWITCH' ? '🚨' : '⚠️';
        const title = `${emoji} RISK ALERT: ${type}`;
        const priority = type === 'KILL_SWITCH' ? 'critical' : 'high';
        await this.alertSystem.send(title, details.message, {
            priority,
            channel: 'telegram',
            data: details
        });
    }
    /**
   * Send bot status alert
   */ async botStatusAlert(botName, status, details) {
        const emoji = status === 'STARTED' ? '🚀' : status === 'STOPPED' ? '🛑' : '❌';
        const title = `${emoji} ${botName} ${status}`;
        let message = `Bot: ${botName}\nStatus: ${status}`;
        if (details?.error) message += `\nError: ${details.error}`;
        if (details?.uptime) message += `\nUptime: ${Math.floor(details.uptime / 1000)}s`;
        if (details?.trades) message += `\nTrades: ${details.trades}`;
        const priority = status === 'ERROR' ? 'high' : 'normal';
        await this.alertSystem.send(title, message, {
            priority
        });
    }
    /**
   * Send signal alert
   */ async signalAlert(botName, symbol, direction, confidence, details) {
        const emoji = direction === 'LONG' ? '📈' : '📉';
        const title = `${emoji} ${botName} Signal: ${symbol}`;
        const message = `Direction: ${direction}\nSymbol: ${symbol}\nConfidence: ${(confidence * 100).toFixed(1)}%`;
        await this.alertSystem.send(title, message, {
            priority: confidence > 0.8 ? 'high' : 'normal',
            data: details
        });
    }
}
const defaultAlertConfig = {
    rateLimits: {
        maxPerMinute: 10,
        maxPerHour: 50,
        maxPerDay: 200,
        burstLimit: 3
    },
    enabled: true,
    logAlerts: true
};
function createAlertSystem(config) {
    return new AlertSystem(config);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/dca-entry-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DCA Entry Filter
 * 
 * Signal filter for DCA (Dollar Cost Averaging) strategies.
 * Evaluates entry signals for DCA positions based on price drops, RSI, and ATR.
 */ // ==================== TYPES ====================
__turbopack_context__.s([
    "DCAEntryFilter",
    ()=>DCAEntryFilter,
    "DEFAULT_DCA_FILTER_CONFIG",
    ()=>DEFAULT_DCA_FILTER_CONFIG,
    "createDCAEntryFilter",
    ()=>createDCAEntryFilter,
    "getDCAEntryFilter",
    ()=>getDCAEntryFilter
]);
const DEFAULT_DCA_FILTER_CONFIG = {
    // Price must drop this much from previous level to trigger next DCA
    levelDropThresholds: [
        3,
        5,
        7,
        10,
        15,
        20,
        25,
        30,
        35,
        40
    ],
    // RSI thresholds
    rsiOversold: 30,
    rsiSeverelyOversold: 20,
    // Amount multipliers (1.5x base per level is common)
    amountMultipliers: [
        1,
        1.5,
        2,
        2.5,
        3,
        3.5,
        4,
        4.5,
        5,
        5.5
    ],
    // ATR threshold for volatility consideration
    atrMultiplierThreshold: 2,
    // Minimum confidence to approve DCA
    minConfidence: 0.5,
    // Base amount for DCA
    baseAmount: 100,
    // Margin requirements
    requireMarginCheck: true,
    minMarginPercent: 10
};
class DCAEntryFilter {
    config;
    positionHistory = new Map();
    constructor(config = {}){
        this.config = {
            ...DEFAULT_DCA_FILTER_CONFIG,
            ...config
        };
    }
    /**
   * Evaluate a DCA signal and return filter result
   */ async evaluate(signal) {
        const reasons = [];
        let confidence = 0.5;
        let approved = false;
        let level = signal.currentLevel;
        let amount = this.calculateAmount(signal);
        let avgEntryAdjustment = 0;
        // Store signal for history tracking
        this.storeSignal(signal);
        // Check if within max levels
        if (signal.currentLevel >= signal.maxLevels) {
            return {
                approved: false,
                confidence: 0,
                level: signal.currentLevel,
                amount: 0,
                reasons: [
                    'Maximum DCA levels reached'
                ],
                avgEntryAdjustment: 0
            };
        }
        // Check price drop requirement
        const priceDropResult = this.checkPriceDrop(signal);
        reasons.push(...priceDropResult.reasons);
        // Check RSI conditions
        const rsiResult = this.checkRSI(signal);
        reasons.push(...rsiResult.reasons);
        confidence = Math.max(confidence, rsiResult.confidence);
        // Calculate optimal level
        level = this.calculateOptimalLevel(signal);
        // Calculate amount based on level
        amount = this.calculateAmount(signal);
        // Calculate new average entry
        avgEntryAdjustment = this.calculateAvgEntryAdjustment(signal, amount);
        // Determine if DCA should be approved
        approved = this.shouldApproveDCA(signal, priceDropResult, rsiResult);
        // Add ATR-based volatility considerations
        const atrResult = this.checkATR(signal);
        reasons.push(...atrResult.reasons);
        if (atrResult.adjusted) {
            amount = amount * atrResult.amountMultiplier;
            reasons.push(`ATR adjustment: amount multiplied by ${atrResult.amountMultiplier.toFixed(2)}`);
        }
        // Final confidence calculation
        confidence = this.calculateFinalConfidence(signal, priceDropResult, rsiResult, atrResult);
        // Generate final reason
        if (approved) {
            reasons.push(`DCA Level ${level + 1} approved with ${(confidence * 100).toFixed(1)}% confidence`);
        } else {
            reasons.push(`DCA not approved: insufficient conditions`);
        }
        return {
            approved,
            confidence,
            level: level + 1,
            amount,
            reasons,
            avgEntryAdjustment
        };
    }
    /**
   * Check if price dropped enough for next DCA level
   */ checkPriceDrop(signal) {
        const reasons = [];
        const { priceDropPercent, currentLevel } = signal;
        // Get threshold for next level
        const nextLevel = currentLevel + 1;
        const threshold = this.config.levelDropThresholds[nextLevel - 1] || this.config.levelDropThresholds[this.config.levelDropThresholds.length - 1];
        const passed = priceDropPercent >= threshold;
        if (passed) {
            reasons.push(`Price drop ${priceDropPercent.toFixed(2)}% meets threshold ${threshold}%`);
        } else {
            reasons.push(`Price drop ${priceDropPercent.toFixed(2)}% below threshold ${threshold}%`);
        }
        return {
            passed,
            reasons
        };
    }
    /**
   * Check RSI conditions for DCA entry
   */ checkRSI(signal) {
        const reasons = [];
        const { rsi } = signal;
        let confidence = 0.3;
        // RSI oversold conditions
        if (rsi <= this.config.rsiSeverelyOversold) {
            confidence = 0.8;
            reasons.push(`RSI severely oversold (${rsi.toFixed(1)}) - strong DCA signal`);
            return {
                passed: true,
                confidence,
                reasons
            };
        }
        if (rsi <= this.config.rsiOversold) {
            confidence = 0.65;
            reasons.push(`RSI oversold (${rsi.toFixed(1)}) - good DCA signal`);
            return {
                passed: true,
                confidence,
                reasons
            };
        }
        if (rsi < 40) {
            confidence = 0.5;
            reasons.push(`RSI approaching oversold (${rsi.toFixed(1)}) - moderate DCA signal`);
            return {
                passed: true,
                confidence,
                reasons
            };
        }
        if (rsi < 50) {
            confidence = 0.35;
            reasons.push(`RSI neutral (${rsi.toFixed(1)}) - weak DCA signal`);
            return {
                passed: false,
                confidence,
                reasons
            };
        }
        reasons.push(`RSI not favorable (${rsi.toFixed(1)}) - DCA not recommended`);
        return {
            passed: false,
            confidence: 0.2,
            reasons
        };
    }
    /**
   * Check ATR for volatility-based adjustments
   */ checkATR(signal) {
        const reasons = [];
        const { atr, currentPrice, avgEntryPrice } = signal;
        // Calculate ATR as percentage of price
        const atrPercent = atr / currentPrice * 100;
        // If high volatility, consider increasing DCA amount
        if (atrPercent > this.config.atrMultiplierThreshold) {
            const multiplier = 1 + (atrPercent - this.config.atrMultiplierThreshold) / 10;
            reasons.push(`High volatility detected (ATR: ${atrPercent.toFixed(2)}%), suggesting larger DCA`);
            return {
                adjusted: true,
                amountMultiplier: Math.min(multiplier, 1.5),
                reasons
            };
        }
        reasons.push(`Normal volatility (ATR: ${atrPercent.toFixed(2)}%)`);
        return {
            adjusted: false,
            amountMultiplier: 1,
            reasons
        };
    }
    /**
   * Calculate optimal DCA level based on price drop
   */ calculateOptimalLevel(signal) {
        const { priceDropPercent, currentLevel, maxLevels } = signal;
        // Find the appropriate level based on price drop
        for(let i = 0; i < this.config.levelDropThresholds.length; i++){
            if (priceDropPercent < this.config.levelDropThresholds[i]) {
                return Math.min(i, currentLevel, maxLevels - 1);
            }
        }
        // If price dropped more than all thresholds, use max level
        return Math.min(this.config.levelDropThresholds.length - 1, currentLevel, maxLevels - 1);
    }
    /**
   * Calculate DCA amount based on level
   */ calculateAmount(signal) {
        const nextLevel = signal.currentLevel + 1;
        const multiplier = this.config.amountMultipliers[nextLevel - 1] || this.config.amountMultipliers[this.config.amountMultipliers.length - 1];
        return this.config.baseAmount * multiplier;
    }
    /**
   * Calculate new average entry after DCA
   */ calculateAvgEntryAdjustment(signal, dcaAmount) {
        const { avgEntryPrice, currentPrice, totalInvested, totalAmount } = signal;
        // Calculate new average entry
        const newTotalInvested = totalInvested + dcaAmount;
        const newAmount = totalAmount + dcaAmount / currentPrice;
        const newAvgEntry = newTotalInvested / newAmount;
        // Return the adjustment (negative means avg entry decreased)
        return newAvgEntry - avgEntryPrice;
    }
    /**
   * Determine if DCA should be approved
   */ shouldApproveDCA(signal, priceDropResult, rsiResult) {
        // Must have both price drop and RSI confirmation
        if (!priceDropResult.passed) return false;
        // RSI confirmation is preferred but not always required for deeper levels
        if (!rsiResult.passed && signal.currentLevel < 3) return false;
        return true;
    }
    /**
   * Calculate final confidence score
   */ calculateFinalConfidence(signal, priceDropResult, rsiResult, atrResult) {
        let confidence = 0.5;
        // Price drop contribution
        if (priceDropResult.passed) {
            confidence += 0.15;
            // Bonus for larger drops
            const dropBonus = Math.min(signal.priceDropPercent / 100, 0.15);
            confidence += dropBonus;
        }
        // RSI contribution
        confidence = Math.max(confidence, rsiResult.confidence);
        // ATR adjustment bonus
        if (atrResult.adjusted) {
            confidence += 0.05;
        }
        // Level consideration - deeper levels get slight penalty
        const levelPenalty = signal.currentLevel * 0.03;
        confidence -= levelPenalty;
        // Unrealized PnL consideration
        if (signal.unrealizedPnl < 0) {
            const pnlPercent = Math.abs(signal.unrealizedPnl / signal.totalInvested);
            // If already significant loss, confidence drops
            if (pnlPercent > 0.1) {
                confidence -= 0.1;
            }
        }
        return Math.max(0, Math.min(1, confidence));
    }
    /**
   * Store signal in history
   */ storeSignal(signal) {
        const history = this.positionHistory.get(signal.symbol) || [];
        history.push(signal);
        if (history.length > 50) {
            history.shift();
        }
        this.positionHistory.set(signal.symbol, history);
    }
    /**
   * Get position history for a symbol
   */ getPositionHistory(symbol) {
        return this.positionHistory.get(symbol) || [];
    }
    /**
   * Calculate DCA levels for a position
   */ calculateDCALevels(entryPrice, baseAmount, maxLevels) {
        const levels = [];
        let totalInvested = baseAmount;
        let totalAmount = baseAmount / entryPrice;
        for(let i = 0; i < maxLevels; i++){
            const threshold = this.config.levelDropThresholds[i] || this.config.levelDropThresholds[this.config.levelDropThresholds.length - 1];
            const triggerPrice = entryPrice * (1 - threshold / 100);
            const multiplier = this.config.amountMultipliers[i] || this.config.amountMultipliers[this.config.amountMultipliers.length - 1];
            const amount = this.config.baseAmount * multiplier;
            totalInvested += amount;
            totalAmount += amount / triggerPrice;
            const avgEntryAfter = totalInvested / totalAmount;
            levels.push({
                level: i + 1,
                triggerPrice,
                amount,
                avgEntryAfter
            });
        }
        return levels;
    }
    /**
   * Clear position history
   */ clearHistory(symbol) {
        if (symbol) {
            this.positionHistory.delete(symbol);
        } else {
            this.positionHistory.clear();
        }
    }
    /**
   * Update filter configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get current configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
}
// ==================== FACTORY FUNCTION ====================
let dcaEntryFilterInstance = null;
function getDCAEntryFilter(config) {
    if (!dcaEntryFilterInstance) {
        dcaEntryFilterInstance = new DCAEntryFilter(config);
    } else if (config) {
        dcaEntryFilterInstance.updateConfig(config);
    }
    return dcaEntryFilterInstance;
}
function createDCAEntryFilter(config) {
    return new DCAEntryFilter(config);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/bb-signal-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * BB Signal Filter
 * 
 * Signal filter for Bollinger Band Bot strategies.
 * Analyzes Double BB positions with Stochastic confirmation.
 */ // ==================== TYPES ====================
__turbopack_context__.s([
    "BBSignalFilter",
    ()=>BBSignalFilter,
    "DEFAULT_BB_FILTER_CONFIG",
    ()=>DEFAULT_BB_FILTER_CONFIG,
    "createBBSignalFilter",
    ()=>createBBSignalFilter,
    "getBBSignalFilter",
    ()=>getBBSignalFilter
]);
const DEFAULT_BB_FILTER_CONFIG = {
    stochOversold: 20,
    stochOverbought: 80,
    outerBandWeight: 1.0,
    innerBandWeight: 0.7,
    squeezeBandwidthThreshold: 0.05,
    trendAlignmentBonus: 0.15,
    divergenceBonus: 0.2,
    minProbability: 0.6,
    minConfidence: 0.5
};
class BBSignalFilter {
    config;
    signalHistory = new Map();
    maxHistoryLength = 50;
    constructor(config = {}){
        this.config = {
            ...DEFAULT_BB_FILTER_CONFIG,
            ...config
        };
    }
    /**
   * Evaluate a BB signal and return filter result
   */ async evaluate(signal) {
        const reasons = [];
        let probability = 0.5;
        let confidence = 0.5;
        let direction = 'NEUTRAL';
        let signalType = 'INNER_TOUCH';
        // Store signal in history
        this.storeSignal(signal);
        // Detect signal type
        signalType = this.detectSignalType(signal);
        reasons.push(`Signal type: ${signalType}`);
        // Analyze based on signal type
        const analysis = this.analyzeSignal(signal, signalType);
        probability = analysis.probability;
        confidence = analysis.confidence;
        direction = analysis.direction;
        reasons.push(...analysis.reasons);
        // Apply trend alignment bonus
        const trendBonus = this.checkTrendAlignment(signal, direction);
        if (trendBonus > 0) {
            probability = Math.min(1, probability + trendBonus);
            reasons.push(`Trend alignment bonus: +${(trendBonus * 100).toFixed(1)}%`);
        }
        // Check for squeeze pattern (low volatility, high probability breakout)
        if (signalType === 'SQUEEZE') {
            const squeezeAnalysis = this.analyzeSqueeze(signal);
            probability = squeezeAnalysis.probability;
            confidence = squeezeAnalysis.confidence;
            direction = squeezeAnalysis.direction;
            reasons.push(...squeezeAnalysis.reasons);
        }
        // Final approval decision
        const approved = probability >= this.config.minProbability && confidence >= this.config.minConfidence && direction !== 'NEUTRAL';
        if (!approved && direction === 'NEUTRAL') {
            reasons.push('Signal rejected: Neutral direction');
        }
        if (!approved && probability < this.config.minProbability) {
            reasons.push(`Signal rejected: Low probability (${(probability * 100).toFixed(1)}%)`);
        }
        if (!approved && confidence < this.config.minConfidence) {
            reasons.push(`Signal rejected: Low confidence (${(confidence * 100).toFixed(1)}%)`);
        }
        return {
            approved,
            probability,
            confidence,
            direction,
            reasons,
            signalType
        };
    }
    /**
   * Detect signal type based on BB position
   */ detectSignalType(signal) {
        const { currentPrice, bbInnerUpper, bbInnerLower, bbOuterUpper, bbOuterLower, bandwidth } = signal;
        // Check for squeeze (very narrow bands)
        if (bandwidth < this.config.squeezeBandwidthThreshold) {
            return 'SQUEEZE';
        }
        // Check for outer band touch
        if (currentPrice >= bbOuterUpper || currentPrice <= bbOuterLower) {
            return 'OUTER_TOUCH';
        }
        // Check for inner band touch
        if (currentPrice >= bbInnerUpper || currentPrice <= bbInnerLower) {
            // Check if it's a band walk (price staying outside inner band)
            if (this.isBandWalk(signal)) {
                return 'BAND_WALK';
            }
            return 'INNER_TOUCH';
        }
        // Check for reversal pattern
        if (this.isReversalPattern(signal)) {
            return 'REVERSAL';
        }
        return 'INNER_TOUCH';
    }
    /**
   * Check if price is walking the bands
   */ isBandWalk(signal) {
        const history = this.signalHistory.get(signal.symbol) || [];
        if (history.length < 3) return false;
        const recent = history.slice(-3);
        // Check if price has been consistently above/below inner band
        let aboveCount = 0;
        let belowCount = 0;
        for (const s of recent){
            if (s.currentPrice >= s.bbInnerUpper) aboveCount++;
            if (s.currentPrice <= s.bbInnerLower) belowCount++;
        }
        return aboveCount >= 2 || belowCount >= 2;
    }
    /**
   * Check for reversal pattern
   */ isReversalPattern(signal) {
        const history = this.signalHistory.get(signal.symbol) || [];
        if (history.length < 5) return false;
        const recent = history.slice(-5);
        // Check for percentB divergence
        let percentBRising = 0;
        let percentBFalling = 0;
        for(let i = 1; i < recent.length; i++){
            if (recent[i].percentB > recent[i - 1].percentB) percentBRising++;
            if (recent[i].percentB < recent[i - 1].percentB) percentBFalling++;
        }
        // Reversal if strong momentum shift
        return percentBRising >= 3 && signal.percentB < 0.3 || percentBFalling >= 3 && signal.percentB > 0.7;
    }
    /**
   * Analyze signal based on type
   */ analyzeSignal(signal, signalType) {
        const reasons = [];
        let probability = 0.5;
        let confidence = 0.5;
        let direction = 'NEUTRAL';
        switch(signalType){
            case 'OUTER_TOUCH':
                return this.analyzeOuterTouch(signal);
            case 'INNER_TOUCH':
                return this.analyzeInnerTouch(signal);
            case 'BAND_WALK':
                return this.analyzeBandWalk(signal);
            case 'REVERSAL':
                return this.analyzeReversal(signal);
            case 'SQUEEZE':
                return this.analyzeSqueeze(signal);
            default:
                return {
                    probability,
                    confidence,
                    direction,
                    reasons
                };
        }
    }
    /**
   * Analyze outer band touch signals
   */ analyzeOuterTouch(signal) {
        const reasons = [];
        let probability = 0.65;
        let confidence = 0.7;
        let direction = 'NEUTRAL';
        const { currentPrice, bbOuterUpper, bbOuterLower, stochK, stochD } = signal;
        // LONG signal: Price at lower outer band + Stochastic oversold
        if (currentPrice <= bbOuterLower) {
            direction = 'LONG';
            reasons.push('Price touched lower outer band');
            // Check stochastic confirmation
            if (stochK <= this.config.stochOversold && stochD <= this.config.stochOversold) {
                probability += 0.15;
                confidence += 0.1;
                reasons.push(`Stochastic oversold confirmation (K: ${stochK.toFixed(1)}, D: ${stochD.toFixed(1)})`);
            } else if (stochK <= this.config.stochOversold) {
                probability += 0.1;
                confidence += 0.05;
                reasons.push(`Stochastic K oversold (${stochK.toFixed(1)})`);
            }
            // Check for K/D crossover (bullish)
            if (stochK > stochD) {
                probability += 0.1;
                reasons.push('Bullish stochastic crossover');
            }
        }
        // SHORT signal: Price at upper outer band + Stochastic overbought
        if (currentPrice >= bbOuterUpper) {
            direction = 'SHORT';
            reasons.push('Price touched upper outer band');
            // Check stochastic confirmation
            if (stochK >= this.config.stochOverbought && stochD >= this.config.stochOverbought) {
                probability += 0.15;
                confidence += 0.1;
                reasons.push(`Stochastic overbought confirmation (K: ${stochK.toFixed(1)}, D: ${stochD.toFixed(1)})`);
            } else if (stochK >= this.config.stochOverbought) {
                probability += 0.1;
                confidence += 0.05;
                reasons.push(`Stochastic K overbought (${stochK.toFixed(1)})`);
            }
            // Check for K/D crossover (bearish)
            if (stochK < stochD) {
                probability += 0.1;
                reasons.push('Bearish stochastic crossover');
            }
        }
        return {
            probability: Math.min(1, probability),
            confidence: Math.min(1, confidence),
            direction,
            reasons
        };
    }
    /**
   * Analyze inner band touch signals
   */ analyzeInnerTouch(signal) {
        const reasons = [];
        let probability = 0.55;
        let confidence = 0.6;
        let direction = 'NEUTRAL';
        const { currentPrice, bbInnerUpper, bbInnerLower, bbMiddle, stochK, stochD } = signal;
        // LONG signal: Price crosses above lower inner band
        if (currentPrice > bbInnerLower && currentPrice < bbMiddle) {
            direction = 'LONG';
            reasons.push('Price above lower inner band');
            // Check momentum
            if (stochK > stochD && stochK > this.config.stochOversold) {
                probability += 0.1;
                reasons.push('Momentum confirmation (K > D, rising)');
            }
            // Distance from middle (more room to run)
            const roomToMiddle = (bbMiddle - currentPrice) / currentPrice;
            if (roomToMiddle > 0.01) {
                probability += 0.05;
                reasons.push(`Room to middle band: ${(roomToMiddle * 100).toFixed(2)}%`);
            }
        }
        // SHORT signal: Price crosses below upper inner band
        if (currentPrice < bbInnerUpper && currentPrice > bbMiddle) {
            direction = 'SHORT';
            reasons.push('Price below upper inner band');
            // Check momentum
            if (stochK < stochD && stochK < this.config.stochOverbought) {
                probability += 0.1;
                reasons.push('Momentum confirmation (K < D, falling)');
            }
            // Distance from middle (more room to run)
            const roomToMiddle = (currentPrice - bbMiddle) / currentPrice;
            if (roomToMiddle > 0.01) {
                probability += 0.05;
                reasons.push(`Room to middle band: ${(roomToMiddle * 100).toFixed(2)}%`);
            }
        }
        return {
            probability: Math.min(1, probability),
            confidence: Math.min(1, confidence),
            direction,
            reasons
        };
    }
    /**
   * Analyze band walk signals
   */ analyzeBandWalk(signal) {
        const reasons = [];
        let probability = 0.6;
        let confidence = 0.65;
        let direction = 'NEUTRAL';
        const { currentPrice, bbInnerUpper, bbInnerLower, bbOuterUpper, bbOuterLower, stochK } = signal;
        // Uptrend band walk
        if (currentPrice >= bbInnerUpper) {
            direction = 'LONG';
            reasons.push('Band walk: price riding upper bands');
            // Strong trend if price between inner and outer
            if (currentPrice < bbOuterUpper) {
                probability += 0.1;
                reasons.push('Strong uptrend confirmed');
            }
            // But be careful of overextended
            if (stochK > 90) {
                probability -= 0.15;
                reasons.push('Warning: Overextended (Stoch K > 90)');
            }
        }
        // Downtrend band walk
        if (currentPrice <= bbInnerLower) {
            direction = 'SHORT';
            reasons.push('Band walk: price riding lower bands');
            // Strong trend if price between inner and outer
            if (currentPrice > bbOuterLower) {
                probability += 0.1;
                reasons.push('Strong downtrend confirmed');
            }
            // But be careful of oversold bounce
            if (stochK < 10) {
                probability -= 0.15;
                reasons.push('Warning: Oversold bounce risk (Stoch K < 10)');
            }
        }
        return {
            probability: Math.min(1, Math.max(0, probability)),
            confidence,
            direction,
            reasons
        };
    }
    /**
   * Analyze reversal signals
   */ analyzeReversal(signal) {
        const reasons = [];
        let probability = 0.55;
        let confidence = 0.6;
        let direction = 'NEUTRAL';
        const { percentB, stochK, stochD } = signal;
        // Bullish reversal
        if (percentB < 0.3) {
            direction = 'LONG';
            reasons.push('Potential bullish reversal (low %B)');
            if (stochK > stochD && stochK < 30) {
                probability += 0.15;
                confidence += 0.1;
                reasons.push('Stochastic turning up from oversold');
            }
        }
        // Bearish reversal
        if (percentB > 0.7) {
            direction = 'SHORT';
            reasons.push('Potential bearish reversal (high %B)');
            if (stochK < stochD && stochK > 70) {
                probability += 0.15;
                confidence += 0.1;
                reasons.push('Stochastic turning down from overbought');
            }
        }
        return {
            probability: Math.min(1, probability),
            confidence: Math.min(1, confidence),
            direction,
            reasons
        };
    }
    /**
   * Analyze squeeze signals (low volatility, potential breakout)
   */ analyzeSqueeze(signal) {
        const reasons = [];
        let probability = 0.5;
        let confidence = 0.7;
        let direction = 'NEUTRAL';
        const { currentPrice, bbMiddle, stochK, stochD, trend } = signal;
        reasons.push('Squeeze detected: low volatility, potential breakout');
        // Use trend to determine likely breakout direction
        if (trend === 'TRENDING_UP') {
            direction = 'LONG';
            probability = 0.6;
            reasons.push('Bullish bias from uptrend');
        } else if (trend === 'TRENDING_DOWN') {
            direction = 'SHORT';
            probability = 0.6;
            reasons.push('Bearish bias from downtrend');
        } else {
            // Use price position relative to middle
            if (currentPrice > bbMiddle) {
                direction = 'LONG';
                probability = 0.55;
                reasons.push('Price above middle, slight bullish bias');
            } else if (currentPrice < bbMiddle) {
                direction = 'SHORT';
                probability = 0.55;
                reasons.push('Price below middle, slight bearish bias');
            }
        }
        // Stochastic helps confirm direction
        if (stochK > stochD && direction === 'LONG') {
            probability += 0.1;
            reasons.push('Stochastic confirms bullish bias');
        } else if (stochK < stochD && direction === 'SHORT') {
            probability += 0.1;
            reasons.push('Stochastic confirms bearish bias');
        }
        return {
            probability: Math.min(1, probability),
            confidence,
            direction,
            reasons
        };
    }
    /**
   * Check trend alignment
   */ checkTrendAlignment(signal, direction) {
        if (direction === 'NEUTRAL') return 0;
        const { trend } = signal;
        if (direction === 'LONG' && trend === 'TRENDING_UP') {
            return this.config.trendAlignmentBonus;
        }
        if (direction === 'SHORT' && trend === 'TRENDING_DOWN') {
            return this.config.trendAlignmentBonus;
        }
        return 0;
    }
    /**
   * Store signal in history
   */ storeSignal(signal) {
        const key = `${signal.symbol}-${signal.timeframe}`;
        const history = this.signalHistory.get(key) || [];
        history.push(signal);
        if (history.length > this.maxHistoryLength) {
            history.shift();
        }
        this.signalHistory.set(key, history);
    }
    /**
   * Get signal history for a symbol
   */ getSignalHistory(symbol, timeframe) {
        return this.signalHistory.get(`${symbol}-${timeframe}`) || [];
    }
    /**
   * Clear signal history
   */ clearHistory(symbol, timeframe) {
        if (symbol && timeframe) {
            this.signalHistory.delete(`${symbol}-${timeframe}`);
        } else {
            this.signalHistory.clear();
        }
    }
    /**
   * Update filter configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get current configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
}
// ==================== FACTORY FUNCTION ====================
let bbSignalFilterInstance = null;
function getBBSignalFilter(config) {
    if (!bbSignalFilterInstance) {
        bbSignalFilterInstance = new BBSignalFilter(config);
    } else if (config) {
        bbSignalFilterInstance.updateConfig(config);
    }
    return bbSignalFilterInstance;
}
function createBBSignalFilter(config) {
    return new BBSignalFilter(config);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/enhanced-signal-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_ENHANCED_FILTER_CONFIG",
    ()=>DEFAULT_ENHANCED_FILTER_CONFIG,
    "EnhancedSignalFilter",
    ()=>EnhancedSignalFilter,
    "createEnhancedSignalFilter",
    ()=>createEnhancedSignalFilter,
    "getEnhancedSignalFilter",
    ()=>getEnhancedSignalFilter
]);
/**
 * Enhanced Signal Filter
 * 
 * Combined signal filter that integrates multiple filter types
 * for comprehensive signal analysis and approval.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$bb$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/bb-signal-filter.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$dca$2d$entry$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/dca-entry-filter.ts [app-client] (ecmascript)");
;
;
const DEFAULT_ENHANCED_FILTER_CONFIG = {
    minConfidence: {
        BB: 0.6,
        DCA: 0.5,
        GRID: 0.65,
        SCALP: 0.7,
        SWING: 0.55
    },
    maxRiskScore: 0.7,
    enabledFilters: {
        bb: true,
        dca: true,
        grid: true,
        scalp: true,
        swing: true
    },
    volatilityPenalty: 0.1,
    trendAlignmentBonus: 0.15
};
class EnhancedSignalFilter {
    config;
    bbFilter;
    dcaFilter;
    constructor(config = {}){
        this.config = {
            ...DEFAULT_ENHANCED_FILTER_CONFIG,
            ...config
        };
        this.bbFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$bb$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBBSignalFilter"])();
        this.dcaFilter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$dca$2d$entry$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDCAEntryFilter"])();
    }
    /**
   * Evaluate a BB signal
   */ async evaluateBBSignal(signal, context) {
        if (!this.config.enabledFilters.bb) {
            return this.createDisabledResult('BB');
        }
        const bbResult = await this.bbFilter.evaluate(signal);
        const reasons = [
            ...bbResult.reasons
        ];
        // Apply market condition adjustments
        let adjustedConfidence = bbResult.confidence;
        // Volatility adjustment
        if (context.marketConditions.volatility === 'HIGH') {
            adjustedConfidence -= this.config.volatilityPenalty;
            reasons.push('High volatility penalty applied');
        }
        // Trend alignment bonus
        if (bbResult.direction === 'LONG' && context.marketConditions.trend === 'BULLISH' || bbResult.direction === 'SHORT' && context.marketConditions.trend === 'BEARISH') {
            adjustedConfidence += this.config.trendAlignmentBonus;
            reasons.push('Trend alignment bonus applied');
        }
        // Calculate risk score
        const riskScore = this.calculateRiskScore(bbResult, context);
        // Determine recommended action
        const recommendedAction = this.determineAction(adjustedConfidence, riskScore, 'BB');
        // Final approval
        const approved = bbResult.approved && adjustedConfidence >= this.config.minConfidence.BB && riskScore <= this.config.maxRiskScore;
        return {
            approved,
            overallConfidence: Math.max(0, Math.min(1, adjustedConfidence)),
            botType: 'BB',
            direction: bbResult.direction,
            reasons,
            details: bbResult,
            riskScore,
            recommendedAction
        };
    }
    /**
   * Evaluate a DCA signal
   */ async evaluateDCASignal(signal, context) {
        if (!this.config.enabledFilters.dca) {
            return this.createDisabledResult('DCA');
        }
        const dcaResult = await this.dcaFilter.evaluate(signal);
        const reasons = [
            ...dcaResult.reasons
        ];
        // Apply market condition adjustments
        let adjustedConfidence = dcaResult.confidence;
        // DCA works better in ranging markets
        if (context.marketConditions.trend !== 'NEUTRAL') {
            adjustedConfidence -= 0.05;
            reasons.push('Trending market - DCA may be less effective');
        }
        // High volatility can be risky for DCA
        if (context.marketConditions.volatility === 'HIGH') {
            adjustedConfidence -= this.config.volatilityPenalty;
            reasons.push('High volatility - increased DCA risk');
        }
        // Calculate risk score
        const riskScore = this.calculateDCARiskScore(dcaResult, signal, context);
        // Determine recommended action
        const recommendedAction = this.determineAction(adjustedConfidence, riskScore, 'DCA');
        // Final approval
        const approved = dcaResult.approved && adjustedConfidence >= this.config.minConfidence.DCA && riskScore <= this.config.maxRiskScore;
        return {
            approved,
            overallConfidence: Math.max(0, Math.min(1, adjustedConfidence)),
            botType: 'DCA',
            reasons,
            details: dcaResult,
            riskScore,
            recommendedAction
        };
    }
    /**
   * Calculate risk score for BB signals
   */ calculateRiskScore(result, context) {
        let riskScore = 0.3; // Base risk
        // Higher risk for outer band touches (reversal plays)
        if (result.signalType === 'OUTER_TOUCH') {
            riskScore += 0.15;
        }
        // Higher risk for squeeze breakouts (direction uncertain)
        if (result.signalType === 'SQUEEZE') {
            riskScore += 0.2;
        }
        // High volatility increases risk
        if (context.marketConditions.volatility === 'HIGH') {
            riskScore += 0.2;
        }
        // Low confidence increases risk
        riskScore += (1 - result.confidence) * 0.3;
        // Account exposure risk
        if (context.accountInfo) {
            const exposureRatio = context.accountInfo.currentExposure / context.accountInfo.availableBalance;
            riskScore += exposureRatio * 0.15;
        }
        return Math.max(0, Math.min(1, riskScore));
    }
    /**
   * Calculate risk score for DCA signals
   */ calculateDCARiskScore(result, signal, context) {
        let riskScore = 0.25; // Base risk for DCA
        // Higher levels = higher risk
        const levelRisk = result.level / signal.maxLevels * 0.3;
        riskScore += levelRisk;
        // Already in loss = higher risk
        if (signal.unrealizedPnl < 0) {
            const lossRatio = Math.abs(signal.unrealizedPnl) / signal.totalInvested;
            riskScore += lossRatio * 0.2;
        }
        // High volatility increases risk
        if (context.marketConditions.volatility === 'HIGH') {
            riskScore += 0.15;
        }
        // Account exposure risk
        if (context.accountInfo) {
            const exposureRatio = context.accountInfo.currentExposure / context.accountInfo.availableBalance;
            riskScore += exposureRatio * 0.1;
        }
        return Math.max(0, Math.min(1, riskScore));
    }
    /**
   * Determine recommended action
   */ determineAction(confidence, riskScore, botType) {
        const minConfidence = this.config.minConfidence[botType];
        if (confidence >= minConfidence && riskScore <= this.config.maxRiskScore * 0.6) {
            return 'ENTER';
        }
        if (confidence >= minConfidence * 0.8 && riskScore <= this.config.maxRiskScore) {
            return 'WAIT';
        }
        return 'AVOID';
    }
    /**
   * Create result for disabled filter
   */ createDisabledResult(botType) {
        return {
            approved: false,
            overallConfidence: 0,
            botType,
            reasons: [
                `${botType} filter is disabled`
            ],
            riskScore: 1,
            recommendedAction: 'AVOID'
        };
    }
    getFilter(botType) {
        switch(botType){
            case 'BB':
                return this.bbFilter;
            case 'DCA':
                return this.dcaFilter;
            default:
                return null;
        }
    }
    /**
   * Update configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get current configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
}
// ==================== FACTORY FUNCTION ====================
let enhancedSignalFilterInstance = null;
function createEnhancedSignalFilter(config) {
    return new EnhancedSignalFilter(config);
}
function getEnhancedSignalFilter(config) {
    if (!enhancedSignalFilterInstance) {
        enhancedSignalFilterInstance = new EnhancedSignalFilter(config);
    } else if (config) {
        enhancedSignalFilterInstance.updateConfig(config);
    }
    return enhancedSignalFilterInstance;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/ml/lawrence-classifier.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Lawrence Classifier
 * 
 * Converted from Pine Script MLExtensions library to TypeScript.
 * Implements Approximate Nearest Neighbors in Lorentzian Space for
 * market direction classification with confidence calibration.
 * 
 * @see https://www.tradingview.com/script/I6aMjDjh-ML-Extensions-Lorentzian-Classification/
 */ // ==================== TYPE DEFINITIONS ====================
__turbopack_context__.s([
    "LawrenceClassifier",
    ()=>LawrenceClassifier,
    "default",
    ()=>__TURBOPACK__default__export__,
    "dualPoleFilter",
    ()=>dualPoleFilter,
    "filter_adx",
    ()=>filter_adx,
    "filter_volatility",
    ()=>filter_volatility,
    "findNearestNeighbors",
    ()=>findNearestNeighbors,
    "getLawrenceClassifier",
    ()=>getLawrenceClassifier,
    "lorentzianDistance",
    ()=>lorentzianDistance,
    "n_adx",
    ()=>n_adx,
    "n_cci",
    ()=>n_cci,
    "n_rsi",
    ()=>n_rsi,
    "n_wt",
    ()=>n_wt,
    "normalize",
    ()=>normalize,
    "normalizeDeriv",
    ()=>normalizeDeriv,
    "regime_filter",
    ()=>regime_filter,
    "rescale",
    ()=>rescale,
    "resetLawrenceClassifier",
    ()=>resetLawrenceClassifier,
    "tanh",
    ()=>tanh,
    "tanhTransform",
    ()=>tanhTransform
]);
function normalizeDeriv(src, period, index) {
    if (src.length < period + 1) return 0;
    const i = index !== undefined ? index : src.length - 1;
    if (i < period) return 0;
    // Calculate derivative (price change)
    const derivative = src[i] - src[i - 1];
    // Calculate quadratic mean (RMS) over the period
    let sumSquares = 0;
    for(let j = i - period + 1; j <= i; j++){
        sumSquares += Math.pow(src[j] - src[j - 1], 2);
    }
    const quadraticMean = Math.sqrt(sumSquares / period);
    // Normalize derivative
    if (quadraticMean === 0) return 0;
    return Math.max(-1, Math.min(1, derivative / quadraticMean));
}
function normalize(value, range) {
    if (range === 0) return 0.5;
    const normalized = value / range;
    // Sigmoid-like transformation to bound between 0 and 1
    return 1 / (1 + Math.exp(-2 * normalized));
}
function rescale(value, fromMin, fromMax, toMin, toMax) {
    if (fromMax === fromMin) return toMin;
    return toMin + (value - fromMin) * (toMax - toMin) / (fromMax - fromMin);
}
function tanh(value) {
    if (value > 20) return 1;
    if (value < -20) return -1;
    const exp2x = Math.exp(2 * value);
    return (exp2x - 1) / (exp2x + 1);
}
function dualPoleFilter(src, period, index, prevValue1, prevValue2) {
    if (src.length === 0) return 0;
    const i = index !== undefined ? index : src.length - 1;
    if (i < 0) return src[0];
    // Calculate omega (angular frequency)
    const omega = Math.PI * Math.sqrt(2) / period;
    const alpha = Math.sin(omega) / (2 * 0.707); // 0.707 is Q factor for Butterworth
    // Coefficients for second-order filter
    const b0 = (1 - Math.cos(omega)) / 2;
    const a0 = 1 + alpha;
    const a1 = -2 * Math.cos(omega);
    const a2 = 1 - alpha;
    // Normalize coefficients
    const normB0 = b0 / a0;
    const normA1 = a1 / a0;
    const normA2 = a2 / a0;
    // For stateless calculation, use simple EMA approximation
    if (prevValue1 === undefined || prevValue2 === undefined) {
        // Fallback to simple smoothing if no state provided
        const multiplier = 2 / (period + 1);
        let filtered = src[0];
        for(let j = 1; j <= i; j++){
            filtered = (src[j] - filtered) * multiplier + filtered;
        }
        return filtered;
    }
    // Apply second-order recursive filter
    return normB0 * src[i] + normB0 * (src[i - 1] || src[i]) - normA1 * prevValue1 - normA2 * prevValue2;
}
function tanhTransform(src, smoothness = 0.5, index) {
    if (src.length < 2) return 0;
    const i = index !== undefined ? index : src.length - 1;
    if (i < 1) return 0;
    // Calculate rate of change
    const roc = src[i] - src[i - 1];
    // Apply tanh with smoothing
    const transformed = tanh(roc * smoothness);
    return transformed;
}
// ==================== NORMALIZED INDICATORS ====================
/**
 * Calculate RSI (Relative Strength Index)
 */ function calculateRSIInternal(prices, period) {
    if (prices.length < period + 1) return [];
    const result = [];
    let avgGain = 0;
    let avgLoss = 0;
    // First calculation uses SMA
    for(let i = 1; i <= period; i++){
        const change = prices[i] - prices[i - 1];
        if (change > 0) avgGain += change;
        else avgLoss += Math.abs(change);
    }
    avgGain /= period;
    avgLoss /= period;
    // First RSI value
    const firstRS = avgLoss === 0 ? 100 : avgGain / avgLoss;
    result.push(100 - 100 / (1 + firstRS));
    // Subsequent values use EMA
    for(let i = period + 1; i < prices.length; i++){
        const change = prices[i] - prices[i - 1];
        const gain = change > 0 ? change : 0;
        const loss = change < 0 ? Math.abs(change) : 0;
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
        const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
        result.push(100 - 100 / (1 + rs));
    }
    return result;
}
function n_rsi(src, period = 14, index) {
    const rsiValues = calculateRSIInternal(src, period);
    if (rsiValues.length === 0) return 0.5;
    const i = index !== undefined ? index : rsiValues.length - 1;
    const rsi = rsiValues[Math.min(i, rsiValues.length - 1)];
    // Normalize RSI from 0-100 range to -1 to 1, then apply sigmoid
    const centered = (rsi - 50) / 50; // -1 to 1
    return normalize(centered, 1); // 0 to 1
}
/**
 * Calculate CCI (Commodity Channel Index)
 */ function calculateCCIInternal(high, low, close, period) {
    if (close.length < period) return [];
    const result = [];
    for(let i = period - 1; i < close.length; i++){
        // Calculate typical price
        const tpSlice = [];
        for(let j = i - period + 1; j <= i; j++){
            tpSlice.push((high[j] + low[j] + close[j]) / 3);
        }
        const sma = tpSlice.reduce((a, b)=>a + b, 0) / period;
        // Mean deviation
        const meanDev = tpSlice.reduce((sum, tp)=>sum + Math.abs(tp - sma), 0) / period;
        const currentTP = tpSlice[tpSlice.length - 1];
        const cci = meanDev === 0 ? 0 : (currentTP - sma) / (0.015 * meanDev);
        result.push(cci);
    }
    return result;
}
function n_cci(high, low, close, period = 20, index) {
    const cciValues = calculateCCIInternal(high, low, close, period);
    if (cciValues.length === 0) return 0.5;
    const i = index !== undefined ? index : cciValues.length - 1;
    const cci = cciValues[Math.min(i, cciValues.length - 1)];
    // Normalize CCI using tanh (CCI typically ranges from -200 to +200)
    return normalize(tanh(cci / 100), 1);
}
function n_wt(high, low, close, channelPeriod = 10, avgPeriod = 21, index) {
    if (close.length < avgPeriod + channelPeriod) return 0.5;
    // Calculate typical price
    const hlc3 = [];
    for(let i = 0; i < close.length; i++){
        hlc3.push((high[i] + low[i] + close[i]) / 3);
    }
    // Calculate EMA of HLC3
    const esa = [];
    const multiplier = 2 / (channelPeriod + 1);
    esa.push(hlc3[0]);
    for(let i = 1; i < hlc3.length; i++){
        esa.push((hlc3[i] - esa[i - 1]) * multiplier + esa[i - 1]);
    }
    // Calculate absolute deviation
    const absDev = [];
    for(let i = 0; i < hlc3.length; i++){
        absDev.push(Math.abs(hlc3[i] - esa[i]));
    }
    // EMA of absolute deviation
    const d = [];
    const dMultiplier = 2 / (channelPeriod + 1);
    d.push(absDev[0]);
    for(let i = 1; i < absDev.length; i++){
        d.push((absDev[i] - d[i - 1]) * dMultiplier + d[i - 1]);
    }
    // Calculate CI (Commodity Index)
    const ci = [];
    for(let i = 0; i < hlc3.length; i++){
        if (d[i] === 0) ci.push(0);
        else ci.push((hlc3[i] - esa[i]) / (0.015 * d[i]));
    }
    // WaveTrend = EMA of CI
    const wt = [];
    const wtMultiplier = 2 / (avgPeriod + 1);
    wt.push(ci[0]);
    for(let i = 1; i < ci.length; i++){
        wt.push((ci[i] - wt[i - 1]) * wtMultiplier + wt[i - 1]);
    }
    const i = index !== undefined ? index : wt.length - 1;
    const waveTrend = wt[Math.min(i, wt.length - 1)];
    // Normalize WaveTrend
    return normalize(tanh(waveTrend / 60), 1);
}
/**
 * Calculate ADX (Average Directional Index)
 */ function calculateADXInternal(high, low, close, period) {
    if (close.length < period * 2) return {
        adx: [],
        plusDI: [],
        minusDI: []
    };
    const tr = [];
    const plusDM = [];
    const minusDM = [];
    // Calculate True Range and Directional Movement
    for(let i = 1; i < close.length; i++){
        const highLow = high[i] - low[i];
        const highClose = Math.abs(high[i] - close[i - 1]);
        const lowClose = Math.abs(low[i] - close[i - 1]);
        tr.push(Math.max(highLow, highClose, lowClose));
        const upMove = high[i] - high[i - 1];
        const downMove = low[i - 1] - low[i];
        plusDM.push(upMove > downMove && upMove > 0 ? upMove : 0);
        minusDM.push(downMove > upMove && downMove > 0 ? downMove : 0);
    }
    // Smooth values using RMA (Wilder's smoothing)
    const smoothTR = [];
    const smoothPlusDM = [];
    const smoothMinusDM = [];
    // Initial SMA
    let trSum = 0, plusDMSum = 0, minusDMSum = 0;
    for(let i = 0; i < period; i++){
        trSum += tr[i];
        plusDMSum += plusDM[i];
        minusDMSum += minusDM[i];
    }
    smoothTR.push(trSum / period);
    smoothPlusDM.push(plusDMSum / period);
    smoothMinusDM.push(minusDMSum / period);
    // RMA smoothing
    for(let i = period; i < tr.length; i++){
        smoothTR.push((smoothTR[smoothTR.length - 1] * (period - 1) + tr[i]) / period);
        smoothPlusDM.push((smoothPlusDM[smoothPlusDM.length - 1] * (period - 1) + plusDM[i]) / period);
        smoothMinusDM.push((smoothMinusDM[smoothMinusDM.length - 1] * (period - 1) + minusDM[i]) / period);
    }
    // Calculate DI and DX
    const plusDI = [];
    const minusDI = [];
    const dx = [];
    for(let i = 0; i < smoothTR.length; i++){
        const pdi = smoothTR[i] === 0 ? 0 : smoothPlusDM[i] / smoothTR[i] * 100;
        const mdi = smoothTR[i] === 0 ? 0 : smoothMinusDM[i] / smoothTR[i] * 100;
        plusDI.push(pdi);
        minusDI.push(mdi);
        const diSum = pdi + mdi;
        dx.push(diSum === 0 ? 0 : Math.abs(pdi - mdi) / diSum * 100);
    }
    // ADX = smoothed DX
    const adx = [];
    let dxSum = 0;
    for(let i = 0; i < period; i++){
        dxSum += dx[i];
    }
    adx.push(dxSum / period);
    for(let i = period; i < dx.length; i++){
        adx.push((adx[adx.length - 1] * (period - 1) + dx[i]) / period);
    }
    return {
        adx,
        plusDI,
        minusDI
    };
}
function n_adx(high, low, close, period = 14, index) {
    const { adx } = calculateADXInternal(high, low, close, period);
    if (adx.length === 0) return 0.5;
    const i = index !== undefined ? index : adx.length - 1;
    const adxValue = adx[Math.min(i, adx.length - 1)];
    // Normalize ADX (typically 0-100, but rarely above 60)
    return Math.min(1, adxValue / 60);
}
function regime_filter(src, threshold = 0.5, index) {
    if (src.length < 20) return false;
    const i = index !== undefined ? index : src.length - 1;
    if (i < 20) return false;
    // Calculate efficiency ratio (trend efficiency)
    let sumChange = 0;
    for(let j = i - 19; j <= i; j++){
        sumChange += Math.abs(src[j] - src[j - 1]);
    }
    const netChange = Math.abs(src[i] - src[i - 20]);
    if (sumChange === 0) return false;
    const efficiencyRatio = netChange / sumChange;
    return efficiencyRatio > threshold;
}
function filter_adx(high, low, close, threshold = 20, period = 14, index) {
    const { adx, plusDI, minusDI } = calculateADXInternal(high, low, close, period);
    if (adx.length === 0) return false;
    const i = index !== undefined ? index : adx.length - 1;
    const adxValue = adx[Math.min(i, adx.length - 1)];
    // ADX must be above threshold for trending
    return adxValue > threshold;
}
function filter_volatility(high, low, close, threshold = 1.5, period = 14, index) {
    if (close.length < period * 2) return true;
    const i = index !== undefined ? index : close.length - 1;
    if (i < period * 2) return true;
    // Calculate ATR
    const tr = [];
    for(let j = 1; j <= i; j++){
        const highLow = high[j] - low[j];
        const highClose = Math.abs(high[j] - close[j - 1]);
        const lowClose = Math.abs(low[j] - close[j - 1]);
        tr.push(Math.max(highLow, highClose, lowClose));
    }
    // Current ATR (SMA of TR)
    let atrSum = 0;
    for(let j = tr.length - period; j < tr.length; j++){
        atrSum += tr[j];
    }
    const currentATR = atrSum / period;
    // Historical average ATR
    let totalATR = 0;
    const atrCount = Math.floor(tr.length / period);
    for(let k = 0; k < atrCount; k++){
        let sum = 0;
        for(let j = k * period; j < (k + 1) * period && j < tr.length; j++){
            sum += tr[j];
        }
        totalATR += sum / period;
    }
    const avgATR = totalATR / atrCount;
    if (avgATR === 0) return true;
    // Volatility ratio
    const volatilityRatio = currentATR / avgATR;
    // Accept volatility within threshold range
    return volatilityRatio < threshold;
}
function lorentzianDistance(a, b) {
    if (a.length !== b.length) {
        throw new Error('Feature vectors must have the same length');
    }
    let distance = 0;
    for(let i = 0; i < a.length; i++){
        distance += Math.log(1 + Math.abs(a[i] - b[i]));
    }
    return distance;
}
function findNearestNeighbors(query, database, k) {
    if (database.length === 0) return [];
    // Calculate distances to all samples
    const distances = database.map((sample)=>{
        const featureVector = Object.values(sample.features);
        const distance = lorentzianDistance(query, featureVector);
        return {
            sample,
            distance
        };
    });
    // Sort by distance and take k nearest
    distances.sort((a, b)=>a.distance - b.distance);
    return distances.slice(0, k);
}
class LawrenceClassifier {
    trainingData = [];
    config;
    stats;
    featureHistory = new Map();
    constructor(config){
        this.config = {
            lookbackWindow: 2000,
            maxBarsBackIndex: 4000,
            featureCount: 5,
            neighborCount: 8,
            filterSettings: {
                useVolatilityFilter: true,
                useRegimeFilter: true,
                useAdxFilter: true,
                regimeThreshold: 0.5,
                adxThreshold: 20,
                volatilityThreshold: 1.5
            },
            ...config
        };
        this.stats = {
            totalSamples: 0,
            longCount: 0,
            shortCount: 0,
            neutralCount: 0,
            avgConfidence: 0,
            winRate: 0,
            lastUpdated: Date.now()
        };
    }
    /**
   * Extract features from market data
   * 
   * @param high - High prices
   * @param low - Low prices
   * @param close - Close prices
   * @param volume - Volume data
   * @returns Normalized feature vector
   */ extractFeatures(high, low, close, volume) {
        const features = {};
        // Normalized RSI
        features.n_rsi = n_rsi(close, 14);
        // Normalized CCI
        features.n_cci = n_cci(high, low, close, 20);
        // Normalized WaveTrend
        features.n_wt = n_wt(high, low, close, 10, 21);
        // Normalized ADX
        features.n_adx = n_adx(high, low, close, 14);
        // Normalized derivative of close price
        features.n_deriv = normalizeDeriv(close, 14);
        // Additional features
        if (volume && volume.length > 1) {
            const volumeRatio = volume[volume.length - 1] / (volume.slice(-20).reduce((a, b)=>a + b, 0) / 20);
            features.n_volume = normalize(volumeRatio - 1, 2);
        }
        // Rate of change features
        if (close.length > 5) {
            const roc5 = (close[close.length - 1] - close[close.length - 5]) / close[close.length - 5];
            features.n_roc5 = normalize(tanh(roc5 * 10), 1);
        }
        if (close.length > 10) {
            const roc10 = (close[close.length - 1] - close[close.length - 10]) / close[close.length - 10];
            features.n_roc10 = normalize(tanh(roc10 * 10), 1);
        }
        return features;
    }
    /**
   * Convert LawrenceFeatures to feature vector for classification
   */ featuresToVector(features) {
        const vector = [];
        // Indicator features (normalized 0-1)
        if (features.indicators.rsi !== undefined) {
            vector.push(normalize((features.indicators.rsi - 50) / 50, 1));
        } else {
            vector.push(0.5);
        }
        if (features.indicators.macd !== undefined) {
            vector.push(normalize(tanh(features.indicators.macd), 1));
        } else {
            vector.push(0.5);
        }
        // EMA distance
        if (features.indicators.ema20 !== undefined && features.signal.entryPrice !== undefined) {
            const emaDist = (features.signal.entryPrice - features.indicators.ema20) / features.signal.entryPrice;
            vector.push(normalize(tanh(emaDist * 10), 1));
        } else {
            vector.push(0.5);
        }
        // ATR relative
        if (features.indicators.atr !== undefined && features.signal.entryPrice !== undefined) {
            const atrRel = features.indicators.atr / features.signal.entryPrice;
            vector.push(normalize(atrRel * 100, 1));
        } else {
            vector.push(0.5);
        }
        // Volume ratio
        if (features.indicators.volumeRatio !== undefined) {
            vector.push(normalize(features.indicators.volumeRatio - 1, 1));
        } else {
            vector.push(0.5);
        }
        // Context features (categorical to numeric)
        vector.push(features.context.trend === 'TRENDING_UP' ? 0.8 : features.context.trend === 'TRENDING_DOWN' ? 0.2 : 0.5);
        vector.push(features.context.volatility === 'HIGH' ? 0.8 : features.context.volatility === 'LOW' ? 0.2 : 0.5);
        vector.push(features.context.volume === 'HIGH' ? 0.8 : features.context.volume === 'LOW' ? 0.2 : 0.5);
        // Time features
        vector.push(normalize(features.time.hour / 24, 1));
        vector.push(normalize(features.time.dayOfWeek / 7, 1));
        vector.push(features.time.isSessionOverlap ? 0.8 : 0.3);
        return vector;
    }
    /**
   * Apply filters to determine if signal should be taken
   */ applyFilters(high, low, close) {
        const reasons = [];
        if (this.config.filterSettings.useRegimeFilter) {
            if (!regime_filter(close, this.config.filterSettings.regimeThreshold)) {
                reasons.push('Regime filter: Market not trending');
            }
        }
        if (this.config.filterSettings.useAdxFilter) {
            if (!filter_adx(high, low, close, this.config.filterSettings.adxThreshold)) {
                reasons.push(`ADX filter: ADX below ${this.config.filterSettings.adxThreshold}`);
            }
        }
        if (this.config.filterSettings.useVolatilityFilter) {
            if (!filter_volatility(high, low, close, this.config.filterSettings.volatilityThreshold)) {
                reasons.push(`Volatility filter: Volatility above ${this.config.filterSettings.volatilityThreshold}x average`);
            }
        }
        return {
            passed: reasons.length === 0,
            reasons
        };
    }
    /**
   * Weighted voting based on distance and historical performance
   */ weightedVote(neighbors) {
        if (neighbors.length === 0) {
            return {
                direction: 'NEUTRAL',
                probability: 0.5,
                confidence: 0
            };
        }
        let longWeight = 0;
        let shortWeight = 0;
        let neutralWeight = 0;
        let totalWeight = 0;
        for (const { sample, distance } of neighbors){
            // Distance-based weight (closer = higher weight)
            // Using inverse distance with smoothing
            const distWeight = 1 / (1 + distance);
            // Combine with sample weight and recency
            const weight = distWeight * sample.weight;
            totalWeight += weight;
            switch(sample.label){
                case 'LONG':
                    longWeight += weight;
                    break;
                case 'SHORT':
                    shortWeight += weight;
                    break;
                case 'NEUTRAL':
                    neutralWeight += weight;
                    break;
            }
        }
        if (totalWeight === 0) {
            return {
                direction: 'NEUTRAL',
                probability: 0.5,
                confidence: 0
            };
        }
        // Normalize weights
        const longProb = longWeight / totalWeight;
        const shortProb = shortWeight / totalWeight;
        const neutralProb = neutralWeight / totalWeight;
        // Determine direction
        let direction;
        let probability;
        if (longProb > shortProb && longProb > neutralProb) {
            direction = 'LONG';
            probability = longProb;
        } else if (shortProb > longProb && shortProb > neutralProb) {
            direction = 'SHORT';
            probability = shortProb;
        } else {
            direction = 'NEUTRAL';
            probability = neutralProb;
        }
        // Confidence based on separation and agreement
        const maxProb = Math.max(longProb, shortProb, neutralProb);
        const secondProb = [
            longProb,
            shortProb,
            neutralProb
        ].sort((a, b)=>b - a)[1];
        const confidence = maxProb - secondProb;
        return {
            direction,
            probability,
            confidence
        };
    }
    /**
   * Calibrate confidence using historical accuracy
   */ calibrateConfidence(rawConfidence, distance) {
        // Base calibration on distance (closer = higher confidence)
        const distanceFactor = 1 / (1 + distance * 0.1);
        // Factor in historical win rate
        const winRateFactor = this.stats.winRate || 0.5;
        // Combined calibration
        const calibrated = rawConfidence * distanceFactor * winRateFactor;
        return Math.max(0, Math.min(1, calibrated));
    }
    /**
   * Classify market direction using k-NN in Lorentzian space
   */ classify(features) {
        // Convert features to vector
        const featureVector = this.featuresToVector(features);
        // Find nearest neighbors
        const neighbors = findNearestNeighbors(featureVector, this.trainingData, this.config.neighborCount);
        // Weighted voting
        const { direction, probability, confidence: rawConfidence } = this.weightedVote(neighbors);
        // Calculate average distance for confidence calibration
        const avgDistance = neighbors.length > 0 ? neighbors.reduce((sum, n)=>sum + n.distance, 0) / neighbors.length : 0;
        // Calibrate confidence
        const confidence = this.calibrateConfidence(rawConfidence, avgDistance);
        // Build features record for result
        const featuresRecord = {};
        const featureKeys = [
            'n_rsi',
            'n_macd',
            'ema_dist',
            'atr_rel',
            'vol_ratio',
            'trend',
            'volatility',
            'volume',
            'hour',
            'day',
            'session'
        ];
        featureVector.forEach((v, i)=>{
            featuresRecord[featureKeys[i] || `f${i}`] = v;
        });
        return {
            direction,
            probability,
            confidence,
            features: featuresRecord
        };
    }
    /**
   * Train the classifier with a new sample
   */ train(sample) {
        // Add to training data
        this.trainingData.push(sample);
        // Maintain window size
        if (this.trainingData.length > this.config.lookbackWindow) {
            this.trainingData = this.trainingData.slice(-this.config.lookbackWindow);
        }
        // Update stats
        this.stats.totalSamples = this.trainingData.length;
        this.stats.lastUpdated = Date.now();
        switch(sample.label){
            case 'LONG':
                this.stats.longCount++;
                break;
            case 'SHORT':
                this.stats.shortCount++;
                break;
            case 'NEUTRAL':
                this.stats.neutralCount++;
                break;
        }
    }
    /**
   * Train with batch of samples
   */ trainBatch(samples) {
        for (const sample of samples){
            this.train(sample);
        }
    }
    /**
   * Evaluate classifier performance on test data
   */ evaluate(testData) {
        let tp = 0, tn = 0, fp = 0, fn = 0;
        let correct = 0;
        for (const sample of testData){
            // Convert sample to features format
            const features = {
                indicators: {
                    rsi: sample.features.n_rsi !== undefined ? rescale(sample.features.n_rsi, 0, 1, 0, 100) : undefined
                },
                context: {
                    trend: 'RANGING',
                    volatility: 'MEDIUM',
                    volume: 'MEDIUM'
                },
                signal: {
                    direction: sample.label === 'LONG' ? 'LONG' : 'SHORT',
                    symbol: 'UNKNOWN',
                    timeframe: '1h',
                    entryPrice: 0
                },
                time: {
                    hour: 12,
                    dayOfWeek: 3,
                    isSessionOverlap: true
                }
            };
            const result = this.classify(features);
            // Binary classification for LONG vs SHORT
            const actualLong = sample.label === 'LONG';
            const predictedLong = result.direction === 'LONG';
            if (actualLong && predictedLong) tp++;
            else if (!actualLong && !predictedLong) tn++;
            else if (!actualLong && predictedLong) fp++;
            else if (actualLong && !predictedLong) fn++;
            if (result.direction === sample.label) correct++;
        }
        const accuracy = testData.length > 0 ? correct / testData.length : 0;
        const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
        const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
        const f1Score = precision + recall > 0 ? 2 * (precision * recall) / (precision + recall) : 0;
        this.stats.winRate = accuracy;
        return {
            accuracy,
            precision,
            recall,
            f1Score,
            confusionMatrix: {
                tp,
                tn,
                fp,
                fn
            }
        };
    }
    /**
   * Get classifier statistics
   */ getStats() {
        return {
            ...this.stats
        };
    }
    /**
   * Get configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
    /**
   * Update configuration
   */ setConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Clear training data
   */ clear() {
        this.trainingData = [];
        this.stats = {
            totalSamples: 0,
            longCount: 0,
            shortCount: 0,
            neutralCount: 0,
            avgConfidence: 0,
            winRate: 0,
            lastUpdated: Date.now()
        };
    }
    /**
   * Export training data
   */ exportTrainingData() {
        return [
            ...this.trainingData
        ];
    }
    /**
   * Import training data
   */ importTrainingData(data) {
        this.trainingData = [
            ...data
        ];
        this.stats.totalSamples = data.length;
        this.stats.longCount = data.filter((s)=>s.label === 'LONG').length;
        this.stats.shortCount = data.filter((s)=>s.label === 'SHORT').length;
        this.stats.neutralCount = data.filter((s)=>s.label === 'NEUTRAL').length;
        this.stats.lastUpdated = Date.now();
    }
}
// ==================== SINGLETON INSTANCE ====================
let classifierInstance = null;
function getLawrenceClassifier(config) {
    if (!classifierInstance) {
        classifierInstance = new LawrenceClassifier(config);
    } else if (config) {
        classifierInstance.setConfig(config);
    }
    return classifierInstance;
}
function resetLawrenceClassifier() {
    classifierInstance = null;
}
// Named export for all functions
const lawrenceClassifierModule = {
    // Core functions
    normalizeDeriv,
    normalize,
    rescale,
    tanh,
    dualPoleFilter,
    tanhTransform,
    // Normalized indicators
    n_rsi,
    n_cci,
    n_wt,
    n_adx,
    // Filters
    regime_filter,
    filter_adx,
    filter_volatility,
    // Distance functions
    lorentzianDistance,
    findNearestNeighbors,
    // Classifier
    LawrenceClassifier,
    getLawrenceClassifier,
    resetLawrenceClassifier
};
const __TURBOPACK__default__export__ = lawrenceClassifierModule;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/db.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$2f$index$2d$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/client/index-browser.js [app-client] (ecmascript)");
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const db = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$2f$index$2d$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrismaClient"]();
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = db;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/vision-signal-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_VISION_FILTER_CONFIG",
    ()=>DEFAULT_VISION_FILTER_CONFIG,
    "VISIONSignalFilter",
    ()=>VISIONSignalFilter,
    "createVISIONSignalFilter",
    ()=>createVISIONSignalFilter,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getVISIONSignalFilter",
    ()=>getVISIONSignalFilter,
    "resetVISIONSignalFilters",
    ()=>resetVISIONSignalFilters
]);
/**
 * VISION Signal Filter
 * 
 * Combines Lawrence Classifier with ML model predictions and market forecast
 * for comprehensive signal evaluation and approval.
 * 
 * Ensemble Scoring:
 * - Lawrence Classifier: 40% weight
 * - ML Model: 40% weight
 * - Forecast: 20% weight
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ml$2f$lawrence$2d$classifier$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ml/lawrence-classifier.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-client] (ecmascript)");
;
;
const DEFAULT_VISION_FILTER_CONFIG = {
    ensembleWeights: {
        lawrence: 0.4,
        mlModel: 0.4,
        forecast: 0.2
    },
    thresholds: {
        enter: 0.70,
        wait: 0.55
    }
};
class VISIONSignalFilter {
    config;
    classifier;
    initialized = false;
    stats;
    symbol;
    constructor(symbol = 'default', config = {}){
        this.symbol = symbol;
        this.config = {
            ...DEFAULT_VISION_FILTER_CONFIG,
            ...config
        };
        this.classifier = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ml$2f$lawrence$2d$classifier$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLawrenceClassifier"])();
        this.stats = {
            totalEvaluations: 0,
            approvedSignals: 0,
            rejectedSignals: 0,
            longSignals: 0,
            shortSignals: 0,
            neutralSignals: 0,
            avgEnsembleScore: 0,
            lawrenceStats: this.classifier.getStats(),
            lastUpdated: Date.now()
        };
    }
    /**
   * Initialize the filter by training the Lawrence classifier
   */ async initialize() {
        if (this.initialized) {
            return;
        }
        // Train classifier with initial training data
        const initialSamples = await this.loadInitialTrainingData();
        if (initialSamples.length > 0) {
            this.classifier.trainBatch(initialSamples);
        } else {
            // Generate synthetic training data if no historical data exists
            const syntheticSamples = this.generateSyntheticTrainingData();
            this.classifier.trainBatch(syntheticSamples);
        }
        this.initialized = true;
        this.stats.lawrenceStats = this.classifier.getStats();
        this.stats.lastUpdated = Date.now();
    }
    /**
   * Evaluate a VISION signal and return filter result
   */ async evaluate(signal) {
        // Ensure classifier is initialized
        if (!this.initialized) {
            await this.initialize();
        }
        const reasons = [];
        // Step 1: Prepare Lawrence features and classify
        const lawrenceFeatures = this.prepareLawrenceFeatures(signal);
        const lawrenceResult = this.classifier.classify(lawrenceFeatures);
        const lawrenceScore = this.calculateLawrenceScore(lawrenceResult);
        // Step 2: Calculate ML model score
        const mlScore = this.calculateMLScore(signal);
        // Step 3: Calculate forecast score
        const forecastScore = this.calculateForecastScore(signal.forecast);
        // Step 4: Combine scores using ensemble weights
        const ensembleScore = this.combineScores(lawrenceScore, mlScore, forecastScore);
        // Step 5: Generate recommendation
        const result = this.generateRecommendation(ensembleScore, signal, lawrenceResult);
        // Update stats
        this.updateStats(result, ensembleScore.combined);
        return result;
    }
    /**
   * Convert VISION signal to Lawrence features
   */ prepareLawrenceFeatures(signal) {
        const hour = signal.timestamp.getUTCHours();
        const dayOfWeek = signal.timestamp.getUTCDay();
        const isSessionOverlap = this.isSessionOverlap(signal.timestamp);
        return {
            indicators: {
                rsi: signal.rsi,
                macd: signal.macd,
                ema20: signal.ema20,
                ema50: signal.ema50,
                atr: signal.atr,
                volumeRatio: signal.volumeRatio
            },
            context: {
                trend: signal.trend,
                volatility: signal.volatility,
                volume: this.classifyVolume(signal.volumeRatio)
            },
            signal: {
                direction: signal.mlPrediction.direction === 'UP' ? 'LONG' : signal.mlPrediction.direction === 'DOWN' ? 'SHORT' : 'LONG',
                symbol: signal.symbol,
                timeframe: signal.timeframe,
                entryPrice: signal.currentPrice
            },
            time: {
                hour,
                dayOfWeek,
                isSessionOverlap
            }
        };
    }
    /**
   * Calculate Lawrence score from classifier result
   */ calculateLawrenceScore(result) {
        // Base score on probability and confidence
        let score = result.probability * result.confidence;
        // Adjust for direction certainty
        if (result.direction === 'NEUTRAL') {
            score *= 0.5; // Reduce score for neutral signals
        }
        return Math.max(0, Math.min(1, score));
    }
    /**
   * Calculate ML model score (normalized to 0-1)
   */ calculateMLScore(signal) {
        const { mlPrediction } = signal;
        // Base score is confidence
        let score = mlPrediction.confidence;
        // Adjust based on direction
        if (mlPrediction.direction === 'NEUTRAL') {
            score *= 0.5;
        }
        // Validate target and stop loss relationship
        const isTargetValid = mlPrediction.direction === 'UP' ? mlPrediction.targetPrice > signal.currentPrice : mlPrediction.direction === 'DOWN' ? mlPrediction.targetPrice < signal.currentPrice : true;
        if (!isTargetValid) {
            score *= 0.7; // Penalize invalid targets
        }
        // Risk-reward ratio bonus
        const riskReward = Math.abs(mlPrediction.targetPrice - signal.currentPrice) / Math.abs(signal.currentPrice - mlPrediction.stopLoss);
        if (riskReward >= 2) {
            score *= 1.1; // Bonus for good risk-reward
        } else if (riskReward < 1) {
            score *= 0.8; // Penalize poor risk-reward
        }
        return Math.max(0, Math.min(1, score));
    }
    /**
   * Calculate forecast score
   */ calculateForecastScore(forecast) {
        // Base score from confidence
        let score = forecast.confidence;
        // Adjust based on direction clarity
        const directionClarity = Math.abs(forecast.upwardProb - forecast.downwardProb);
        score = score * (0.5 + 0.5 * directionClarity);
        // Reduce score for consolidation
        if (forecast.direction === 'CONSOLIDATION') {
            score *= 0.6;
        }
        return Math.max(0, Math.min(1, score));
    }
    /**
   * Combine individual scores into ensemble score
   */ combineScores(lawrence, ml, forecast) {
        const { ensembleWeights } = this.config;
        const combined = lawrence * ensembleWeights.lawrence + ml * ensembleWeights.mlModel + forecast * ensembleWeights.forecast;
        return {
            lawrence,
            mlModel: ml,
            forecast,
            combined: Math.max(0, Math.min(1, combined))
        };
    }
    /**
   * Generate final recommendation based on ensemble score
   */ generateRecommendation(ensembleScore, signal, lawrenceResult) {
        const reasons = [];
        const { thresholds } = this.config;
        // Determine direction from ML prediction and Lawrence classifier
        let direction = 'NEUTRAL';
        // Prefer Lawrence direction if confident, otherwise use ML
        if (lawrenceResult.confidence > 0.6 && lawrenceResult.direction !== 'NEUTRAL') {
            direction = lawrenceResult.direction;
            reasons.push(`Lawrence classifier direction: ${direction} (${(lawrenceResult.confidence * 100).toFixed(1)}% confidence)`);
        } else if (signal.mlPrediction.direction !== 'NEUTRAL') {
            direction = signal.mlPrediction.direction === 'UP' ? 'LONG' : 'SHORT';
            reasons.push(`ML model direction: ${direction} (${(signal.mlPrediction.confidence * 100).toFixed(1)}% confidence)`);
        } else {
            reasons.push('No clear direction from either classifier');
        }
        // Add forecast alignment check
        const forecastAligns = this.checkForecastAlignment(signal.forecast, direction);
        if (forecastAligns) {
            reasons.push('Forecast aligns with signal direction');
        } else {
            reasons.push('Warning: Forecast does not align with signal direction');
        }
        // Check session overlap
        if (this.isSessionOverlap(signal.timestamp)) {
            reasons.push('Trading during session overlap (higher liquidity)');
        }
        // Add volatility context
        reasons.push(`Market volatility: ${signal.volatility}`);
        // Determine recommended action
        let recommendedAction;
        let approved = false;
        if (ensembleScore.combined >= thresholds.enter) {
            if (direction === 'LONG') {
                recommendedAction = 'ENTER_LONG';
                approved = true;
                reasons.push(`Ensemble score ${(ensembleScore.combined * 100).toFixed(1)}% meets enter threshold`);
            } else if (direction === 'SHORT') {
                recommendedAction = 'ENTER_SHORT';
                approved = true;
                reasons.push(`Ensemble score ${(ensembleScore.combined * 100).toFixed(1)}% meets enter threshold`);
            } else {
                recommendedAction = 'WAIT';
                reasons.push('Ensemble score sufficient but direction unclear');
            }
        } else if (ensembleScore.combined >= thresholds.wait) {
            recommendedAction = 'WAIT';
            reasons.push(`Ensemble score ${(ensembleScore.combined * 100).toFixed(1)}% in wait zone`);
        } else {
            recommendedAction = 'AVOID';
            reasons.push(`Ensemble score ${(ensembleScore.combined * 100).toFixed(1)}% below threshold`);
        }
        // Add individual component scores
        reasons.push(`Lawrence: ${(ensembleScore.lawrence * 100).toFixed(1)}%`, `ML Model: ${(ensembleScore.mlModel * 100).toFixed(1)}%`, `Forecast: ${(ensembleScore.forecast * 100).toFixed(1)}%`);
        // Calculate overall probability and confidence
        const probability = ensembleScore.combined;
        const confidence = (ensembleScore.lawrence + ensembleScore.mlModel) / 2;
        return {
            approved,
            probability,
            confidence,
            direction,
            ensembleScore,
            reasons,
            recommendedAction,
            targetPrice: approved ? signal.mlPrediction.targetPrice : undefined,
            stopLoss: approved ? signal.mlPrediction.stopLoss : undefined
        };
    }
    /**
   * Check if timestamp is during trading session overlap
   */ isSessionOverlap(timestamp) {
        const hour = timestamp.getUTCHours();
        // London session: 08:00 - 17:00 UTC
        // New York session: 13:00 - 22:00 UTC
        // Tokyo session: 00:00 - 09:00 UTC
        // London-NY overlap: 13:00 - 17:00 UTC
        const isLondonNYOverlap = hour >= 13 && hour < 17;
        // Tokyo-London overlap: 08:00 - 09:00 UTC
        const isTokyoLondonOverlap = hour >= 8 && hour < 9;
        return isLondonNYOverlap || isTokyoLondonOverlap;
    }
    /**
   * Get filter statistics
   */ async getStats() {
        this.stats.lawrenceStats = this.classifier.getStats();
        this.stats.lastUpdated = Date.now();
        return {
            ...this.stats
        };
    }
    /**
   * Update configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get current configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
    /**
   * Record signal outcome for training
   */ async recordOutcome(signal, result, outcome) {
        const label = outcome === 'WIN' ? result.direction : outcome === 'LOSS' ? result.direction === 'LONG' ? 'SHORT' : 'LONG' : 'NEUTRAL';
        const features = this.prepareLawrenceFeatures(signal);
        const featureVector = this.classifier.featuresToVector(features);
        const sample = {
            features: this.vectorToFeatures(featureVector),
            label,
            weight: outcome === 'WIN' ? 1.2 : outcome === 'LOSS' ? 0.8 : 1.0,
            timestamp: Date.now()
        };
        this.classifier.train(sample);
        this.stats.lawrenceStats = this.classifier.getStats();
    }
    // ==================== PRIVATE HELPERS ====================
    /**
   * Classify volume ratio into category
   */ classifyVolume(volumeRatio) {
        if (volumeRatio < 0.8) return 'LOW';
        if (volumeRatio > 1.2) return 'HIGH';
        return 'MEDIUM';
    }
    /**
   * Check if forecast aligns with signal direction
   */ checkForecastAlignment(forecast, direction) {
        if (direction === 'NEUTRAL') return true;
        if (direction === 'LONG' && forecast.direction === 'UPWARD') return true;
        if (direction === 'SHORT' && forecast.direction === 'DOWNWARD') return true;
        // Also check probability alignment
        if (direction === 'LONG' && forecast.upwardProb > forecast.downwardProb) return true;
        if (direction === 'SHORT' && forecast.downwardProb > forecast.upwardProb) return true;
        return false;
    }
    /**
   * Update internal statistics
   */ updateStats(result, combinedScore) {
        this.stats.totalEvaluations++;
        if (result.approved) {
            this.stats.approvedSignals++;
        } else {
            this.stats.rejectedSignals++;
        }
        if (result.direction === 'LONG') {
            this.stats.longSignals++;
        } else if (result.direction === 'SHORT') {
            this.stats.shortSignals++;
        } else {
            this.stats.neutralSignals++;
        }
        // Update rolling average
        const prevAvg = this.stats.avgEnsembleScore;
        const n = this.stats.totalEvaluations;
        this.stats.avgEnsembleScore = prevAvg + (combinedScore - prevAvg) / n;
        this.stats.lastUpdated = Date.now();
    }
    /**
   * Load initial training data from database
   */ async loadInitialTrainingData() {
        try {
            // Try to load historical signals from database
            const signals = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"].signal.findMany({
                where: {
                    symbol: this.symbol
                },
                orderBy: {
                    timestamp: 'desc'
                },
                take: 100
            });
            return signals.map((s)=>({
                    features: s.features || {},
                    label: s.outcome || 'NEUTRAL',
                    weight: 1.0,
                    timestamp: s.timestamp?.getTime() || Date.now()
                }));
        } catch  {
            // Table might not exist yet
            return [];
        }
    }
    /**
   * Generate synthetic training data for initial training
   */ generateSyntheticTrainingData() {
        const samples = [];
        const now = Date.now();
        // Generate diverse training samples
        for(let i = 0; i < 100; i++){
            const trendRand = Math.random();
            const volRand = Math.random();
            const rsiRand = Math.random();
            // Determine label based on features
            let label;
            let weight = 1.0;
            if (rsiRand < 0.3 && trendRand > 0.5) {
                label = 'LONG';
                weight = 0.8 + Math.random() * 0.4;
            } else if (rsiRand > 0.7 && trendRand < 0.5) {
                label = 'SHORT';
                weight = 0.8 + Math.random() * 0.4;
            } else {
                label = 'NEUTRAL';
                weight = 0.6;
            }
            samples.push({
                features: {
                    n_rsi: rsiRand,
                    n_macd: Math.random(),
                    trend: trendRand,
                    volatility: volRand,
                    hour: Math.floor(Math.random() * 24) / 24,
                    dayOfWeek: Math.floor(Math.random() * 7) / 7
                },
                label,
                weight,
                timestamp: now - (100 - i) * 3600000
            });
        }
        return samples;
    }
    /**
   * Convert feature vector to features object
   */ vectorToFeatures(vector) {
        const keys = [
            'n_rsi',
            'n_macd',
            'ema_dist',
            'atr_rel',
            'vol_ratio',
            'trend',
            'volatility',
            'volume',
            'hour',
            'day',
            'session'
        ];
        const features = {};
        vector.forEach((v, i)=>{
            features[keys[i] || `f${i}`] = v;
        });
        return features;
    }
}
// ==================== SINGLETON INSTANCES ====================
const visionFilterInstances = new Map();
function getVISIONSignalFilter(symbol = 'default', config) {
    const key = symbol;
    if (!visionFilterInstances.has(key)) {
        visionFilterInstances.set(key, new VISIONSignalFilter(symbol, config));
    } else if (config) {
        visionFilterInstances.get(key).updateConfig(config);
    }
    return visionFilterInstances.get(key);
}
function createVISIONSignalFilter(symbol = 'default', config) {
    return new VISIONSignalFilter(symbol, config);
}
function resetVISIONSignalFilters() {
    visionFilterInstances.clear();
}
// ==================== NAMED EXPORTS ====================
const visionSignalFilterModule = {
    VISIONSignalFilter,
    getVISIONSignalFilter,
    createVISIONSignalFilter,
    resetVISIONSignalFilters,
    DEFAULT_VISION_FILTER_CONFIG
};
const __TURBOPACK__default__export__ = visionSignalFilterModule;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/session-filter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Session Filter
 * 
 * Filters trading signals based on market sessions.
 * Implements session-aware signal filtering for improved accuracy.
 * 
 * Sessions:
 * - Sydney (Australian)
 * - Tokyo (Asian)
 * - London (European)
 * - New York (American)
 * 
 * Features:
 * - Session detection based on timestamp and timezone
 * - Session overlap detection (high liquidity periods)
 * - Session-specific volatility filtering
 * - Customizable session priorities
 * - Session statistics tracking
 * 
 * @see https://www.tradingview.com/script/Ts0sn9jl/ - Lorentzian Classification Premium
 */ // ==================== TYPE DEFINITIONS ====================
__turbopack_context__.s([
    "SESSION_DEFINITIONS",
    ()=>SESSION_DEFINITIONS,
    "SESSION_OVERLAPS",
    ()=>SESSION_OVERLAPS,
    "SessionDetector",
    ()=>SessionDetector,
    "SessionFilter",
    ()=>SessionFilter,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getCurrentSession",
    ()=>getCurrentSession,
    "getNextSessionOpen",
    ()=>getNextSessionOpen,
    "getSessionFilter",
    ()=>getSessionFilter,
    "isInOverlap",
    ()=>isInOverlap,
    "isMarketOpen",
    ()=>isMarketOpen,
    "resetSessionFilter",
    ()=>resetSessionFilter
]);
const SESSION_DEFINITIONS = {
    sydney: {
        name: 'sydney',
        openHour: 22,
        closeHour: 7,
        timezone: 'Australia/Sydney',
        priority: 3,
        minVolume: 0.0,
        description: 'Australian session - Moderate liquidity'
    },
    tokyo: {
        name: 'tokyo',
        openHour: 0,
        closeHour: 8,
        timezone: 'Asia/Tokyo',
        priority: 3,
        minVolume: 0.0,
        description: 'Asian session - Focus on JPY and AUD pairs'
    },
    london: {
        name: 'london',
        openHour: 7,
        closeHour: 16,
        timezone: 'Europe/London',
        priority: 4,
        minVolume: 1.0,
        description: 'European session - Major forex session'
    },
    newyork: {
        name: 'newyork',
        openHour: 13,
        closeHour: 22,
        timezone: 'America/New_York',
        priority: 5,
        minVolume: 1.2,
        description: 'American session - Highest liquidity'
    }
};
const SESSION_OVERLAPS = [
    {
        sessions: [
            'tokyo',
            'sydney'
        ],
        description: 'Asian/Australian overlap - Moderate liquidity'
    },
    {
        sessions: [
            'tokyo',
            'london'
        ],
        description: 'Asian/European overlap - Good liquidity'
    },
    {
        sessions: [
            'london',
            'newyork'
        ],
        description: 'European/American overlap - HIGH LIQUIDITY'
    },
    {
        sessions: [
            'sydney',
            'tokyo',
            'london'
        ],
        description: 'Triple overlap - Excellent liquidity'
    },
    {
        sessions: [
            'london',
            'newyork',
            'tokyo'
        ],
        description: 'Triple overlap - Extended high liquidity'
    }
];
class SessionDetector {
    state = {
        current: 'closed',
        previous: 'closed',
        isOpen: false,
        isOverlap: false,
        activeSessions: [],
        transitionCount: 0,
        lastTransition: 0
    };
    /**
   * Detect current session(s) from timestamp
   */ detect(timestamp) {
        const date = new Date(timestamp);
        const hourUTC = date.getUTCHours();
        const minuteUTC = date.getUTCMinutes();
        const timeInHours = hourUTC + minuteUTC / 60;
        const activeSessions = [];
        // Check each session
        for (const [name, config] of Object.entries(SESSION_DEFINITIONS)){
            if (this.isSessionActive(timeInHours, config)) {
                activeSessions.push(name);
            }
        }
        // Determine if there's an overlap
        const isOverlap = activeSessions.length > 1;
        // Determine primary session (highest priority)
        let current = 'closed';
        if (activeSessions.length > 0) {
            current = activeSessions.reduce((best, session)=>{
                const bestPriority = SESSION_DEFINITIONS[best]?.priority ?? 0;
                const sessionPriority = SESSION_DEFINITIONS[session]?.priority ?? 0;
                return sessionPriority > bestPriority ? session : best;
            }, activeSessions[0]);
        }
        // Check for transition
        const isTransition = this.state.current !== current;
        const transitionCount = isTransition ? this.state.transitionCount + 1 : this.state.transitionCount;
        // Update state
        this.state = {
            current,
            previous: this.state.current,
            isOpen: activeSessions.length > 0,
            isOverlap,
            activeSessions,
            transitionCount,
            lastTransition: isTransition ? timestamp : this.state.lastTransition
        };
        return {
            ...this.state
        };
    }
    /**
   * Check if a session is active at given time
   */ isSessionActive(timeInHours, config) {
        // Handle sessions that cross midnight
        if (config.openHour > config.closeHour) {
            // Session crosses midnight (e.g., Sydney 22:00 - 07:00)
            return timeInHours >= config.openHour || timeInHours < config.closeHour;
        } else {
            // Normal session (e.g., London 07:00 - 16:00)
            return timeInHours >= config.openHour && timeInHours < config.closeHour;
        }
    }
    /**
   * Get minutes into current session
   */ getMinutesIntoSession(timestamp) {
        const date = new Date(timestamp);
        const hourUTC = date.getUTCHours();
        const minuteUTC = date.getUTCMinutes();
        const session = this.state.current;
        if (session === 'closed') return 0;
        const config = SESSION_DEFINITIONS[session];
        if (!config) return 0;
        const timeInMinutes = hourUTC * 60 + minuteUTC;
        const openMinutes = config.openHour * 60;
        if (config.openHour > config.closeHour) {
            // Session crosses midnight
            if (hourUTC >= config.openHour) {
                return timeInMinutes - openMinutes;
            } else {
                // After midnight
                return 24 * 60 - openMinutes + timeInMinutes;
            }
        } else {
            return timeInMinutes - openMinutes;
        }
    }
    /**
   * Get minutes remaining in current session
   */ getMinutesRemaining(timestamp) {
        const session = this.state.current;
        if (session === 'closed') return 0;
        const config = SESSION_DEFINITIONS[session];
        if (!config) return 0;
        const date = new Date(timestamp);
        const hourUTC = date.getUTCHours();
        const minuteUTC = date.getUTCMinutes();
        const timeInMinutes = hourUTC * 60 + minuteUTC;
        const closeMinutes = config.closeHour * 60;
        if (config.openHour > config.closeHour) {
            // Session crosses midnight
            if (hourUTC < config.closeHour) {
                return closeMinutes - timeInMinutes;
            } else {
                return 24 * 60 - timeInMinutes + closeMinutes;
            }
        } else {
            return closeMinutes - timeInMinutes;
        }
    }
    /**
   * Get current state
   */ getState() {
        return {
            ...this.state
        };
    }
    /**
   * Get session config
   */ getSessionConfig(session) {
        return SESSION_DEFINITIONS[session];
    }
    /**
   * Get all active sessions
   */ getActiveSessions() {
        return [
            ...this.state.activeSessions
        ];
    }
    /**
   * Check if currently in overlap period
   */ isInOverlap() {
        return this.state.isOverlap;
    }
}
class SessionFilter {
    detector;
    config;
    stats = new Map();
    constructor(config){
        this.detector = new SessionDetector();
        this.config = {
            enabled: true,
            allowOverlapsOnly: false,
            preferredSessions: [
                'london',
                'newyork'
            ],
            blockedSessions: [],
            minSessionDuration: 5,
            volumeFilter: true,
            volumeThreshold: 0.8,
            ...config
        };
        // Initialize stats
        for (const session of Object.keys(SESSION_DEFINITIONS)){
            this.stats.set(session, {
                session,
                signalCount: 0,
                winRate: 0,
                avgPnL: 0,
                avgConfidence: 0,
                avgVolume: 0,
                lastUpdated: Date.now()
            });
        }
    }
    /**
   * Filter a trading signal
   */ filter(timestamp, volumeRatio, signalConfidence) {
        if (!this.config.enabled) {
            return {
                passed: true,
                reason: 'Session filter disabled',
                session: 'closed',
                isOverlap: false,
                sessionVolume: volumeRatio ?? 1,
                recommendations: []
            };
        }
        // Detect current session
        const state = this.detector.detect(timestamp);
        const session = state.current;
        const isOverlap = state.isOverlap;
        const recommendations = [];
        let passed = true;
        let reason = 'Signal passed session filter';
        // Check if market is closed
        if (session === 'closed') {
            passed = false;
            reason = 'Market is closed - no active session';
            recommendations.push('Wait for market open');
            return {
                passed,
                reason,
                session,
                isOverlap,
                sessionVolume: 0,
                recommendations
            };
        }
        // Check blocked sessions
        if (this.config.blockedSessions.includes(session)) {
            passed = false;
            reason = `Session ${session} is blocked`;
            recommendations.push(`Wait for ${this.config.blockedSessions.find((s)=>!this.config.blockedSessions.includes(s)) ?? 'another session'}`);
        }
        // Check overlap-only mode
        if (this.config.allowOverlapsOnly && !isOverlap) {
            passed = false;
            reason = 'Overlap-only mode active but not in overlap period';
            recommendations.push('Wait for session overlap (London-NY overlap recommended)');
        }
        // Check minimum session duration
        const minutesIntoSession = this.detector.getMinutesIntoSession(timestamp);
        if (passed && minutesIntoSession < this.config.minSessionDuration) {
            passed = false;
            reason = `Session just opened (${minutesIntoSession} minutes) - waiting for ${this.config.minSessionDuration} minutes`;
            recommendations.push('Wait for session to stabilize');
        }
        // Check volume filter
        if (passed && this.config.volumeFilter && volumeRatio !== undefined) {
            const sessionConfig = SESSION_DEFINITIONS[session];
            const minVolume = sessionConfig?.minVolume ?? this.config.volumeThreshold;
            if (volumeRatio < minVolume) {
                passed = false;
                reason = `Volume too low for ${session} session (${volumeRatio.toFixed(2)} < ${minVolume})`;
                recommendations.push('Wait for higher volume');
            }
        }
        // Add session-specific recommendations
        if (passed) {
            if (isOverlap) {
                recommendations.push('High liquidity overlap period - ideal for trading');
            }
            if (this.config.preferredSessions.includes(session)) {
                recommendations.push(`Preferred session ${session} active`);
            }
            const minutesRemaining = this.detector.getMinutesRemaining(timestamp);
            if (minutesRemaining < 30) {
                recommendations.push(`Session closing soon (${minutesRemaining} minutes remaining)`);
            }
        }
        return {
            passed,
            reason,
            session,
            isOverlap,
            sessionVolume: volumeRatio ?? 1,
            recommendations
        };
    }
    /**
   * Record signal outcome for statistics
   */ recordSignal(timestamp, session, pnl, confidence, volumeRatio) {
        const stats = this.stats.get(session);
        if (!stats) return;
        const count = stats.signalCount + 1;
        const oldWinRate = stats.winRate;
        const newWinRate = pnl > 0 ? (oldWinRate * stats.signalCount + 1) / count : oldWinRate * stats.signalCount / count;
        this.stats.set(session, {
            session,
            signalCount: count,
            winRate: newWinRate,
            avgPnL: (stats.avgPnL * stats.signalCount + pnl) / count,
            avgConfidence: (stats.avgConfidence * stats.signalCount + confidence) / count,
            avgVolume: (stats.avgVolume * stats.signalCount + volumeRatio) / count,
            lastUpdated: Date.now()
        });
    }
    /**
   * Get session statistics
   */ getStats(session) {
        return this.stats.get(session);
    }
    /**
   * Get all statistics
   */ getAllStats() {
        return Array.from(this.stats.values());
    }
    /**
   * Get best sessions based on historical performance
   */ getBestSessions() {
        const statsArray = Array.from(this.stats.values()).filter((s)=>s.signalCount > 10).sort((a, b)=>b.winRate - a.winRate || b.avgPnL - a.avgPnL);
        return statsArray.map((s)=>s.session);
    }
    /**
   * Update filter configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get current configuration
   */ getConfig() {
        return {
            ...this.config
        };
    }
    /**
   * Get session detector
   */ getDetector() {
        return this.detector;
    }
    /**
   * Clear statistics
   */ clearStats() {
        for (const session of this.stats.keys()){
            this.stats.set(session, {
                session,
                signalCount: 0,
                winRate: 0,
                avgPnL: 0,
                avgConfidence: 0,
                avgVolume: 0,
                lastUpdated: Date.now()
            });
        }
    }
}
function getCurrentSession(timestamp) {
    const detector = new SessionDetector();
    return detector.detect(timestamp ?? Date.now()).current;
}
function isMarketOpen(timestamp) {
    const detector = new SessionDetector();
    return detector.detect(timestamp ?? Date.now()).isOpen;
}
function isInOverlap(timestamp) {
    const detector = new SessionDetector();
    return detector.detect(timestamp ?? Date.now()).isOverlap;
}
function getNextSessionOpen(timestamp) {
    const now = timestamp ?? Date.now();
    const date = new Date(now);
    const hourUTC = date.getUTCHours();
    const minuteUTC = date.getUTCMinutes();
    const timeInMinutes = hourUTC * 60 + minuteUTC;
    // Find next session to open
    let nextSession = 'sydney';
    let minMinutesUntil = Infinity;
    for (const [name, config] of Object.entries(SESSION_DEFINITIONS)){
        const openMinutes = config.openHour * 60;
        let minutesUntil;
        if (openMinutes > timeInMinutes) {
            minutesUntil = openMinutes - timeInMinutes;
        } else {
            // Opens tomorrow
            minutesUntil = 24 * 60 - timeInMinutes + openMinutes;
        }
        if (minutesUntil < minMinutesUntil) {
            minMinutesUntil = minutesUntil;
            nextSession = name;
        }
    }
    return {
        session: nextSession,
        minutesUntil: minMinutesUntil
    };
}
// ==================== SINGLETON INSTANCE ====================
let filterInstance = null;
function getSessionFilter(config) {
    if (!filterInstance) {
        filterInstance = new SessionFilter(config);
    }
    return filterInstance;
}
function resetSessionFilter() {
    filterInstance = null;
}
const __TURBOPACK__default__export__ = {
    SessionDetector,
    SessionFilter,
    SESSION_DEFINITIONS,
    SESSION_OVERLAPS,
    getSessionFilter,
    resetSessionFilter,
    getCurrentSession,
    isMarketOpen,
    isInOverlap,
    getNextSessionOpen
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/bot-filters/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createBotFilter",
    ()=>createBotFilter,
    "getBotFilter",
    ()=>getBotFilter,
    "getDefaultConfig",
    ()=>getDefaultConfig,
    "isValidSignalForBot",
    ()=>isValidSignalForBot
]);
/**
 * Bot Filters Module
 * 
 * Signal filters for various bot strategies:
 * - BB (Bollinger Band) Signal Filter
 * - DCA (Dollar Cost Averaging) Entry Filter
 * - Enhanced Signal Filter (Combined)
 * - Vision Signal Filter (ML ensemble)
 * - Session Filter (Market session filtering)
 */ // ==================== BB SIGNAL FILTER ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$bb$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/bb-signal-filter.ts [app-client] (ecmascript)");
// ==================== DCA ENTRY FILTER ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$dca$2d$entry$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/dca-entry-filter.ts [app-client] (ecmascript)");
// ==================== ENHANCED SIGNAL FILTER ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$enhanced$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/enhanced-signal-filter.ts [app-client] (ecmascript)");
// ==================== VISION SIGNAL FILTER ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$vision$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/vision-signal-filter.ts [app-client] (ecmascript)");
// ==================== SESSION FILTER ====================
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$session$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/bot-filters/session-filter.ts [app-client] (ecmascript)");
;
;
;
;
;
function getBotFilter(botType, symbol, config) {
    switch(botType){
        case 'BB':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$bb$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getBBSignalFilter"])(config);
        case 'DCA':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$dca$2d$entry$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDCAEntryFilter"])(config);
        default:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$enhanced$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getEnhancedSignalFilter"])(config);
    }
}
function createBotFilter(botType, config) {
    switch(botType){
        case 'BB':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$bb$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBBSignalFilter"])(config);
        case 'DCA':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$dca$2d$entry$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createDCAEntryFilter"])(config);
        default:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$bot$2d$filters$2f$enhanced$2d$signal$2d$filter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createEnhancedSignalFilter"])(config);
    }
}
;
;
;
function isValidSignalForBot(botType, signal) {
    if (!signal || typeof signal !== 'object') return false;
    const s = signal;
    switch(botType){
        case 'BB':
            return typeof s.symbol === 'string' && typeof s.currentPrice === 'number' && typeof s.bbInnerUpper === 'number' && typeof s.bbInnerLower === 'number' && typeof s.stochK === 'number';
        case 'DCA':
            return typeof s.symbol === 'string' && typeof s.currentPrice === 'number' && typeof s.avgEntryPrice === 'number' && typeof s.currentLevel === 'number' && typeof s.rsi === 'number';
        default:
            return false;
    }
}
function getDefaultConfig(botType) {
    switch(botType){
        case 'BB':
            return {
                stochOversold: 20,
                stochOverbought: 80,
                outerBandWeight: 1.0,
                innerBandWeight: 0.7,
                squeezeBandwidthThreshold: 0.05,
                minProbability: 0.6,
                minConfidence: 0.5
            };
        case 'DCA':
            return {
                levelDropThresholds: [
                    3,
                    5,
                    7,
                    10,
                    15,
                    20,
                    25,
                    30,
                    35,
                    40
                ],
                rsiOversold: 30,
                rsiSeverelyOversold: 20,
                amountMultipliers: [
                    1,
                    1.5,
                    2,
                    2.5,
                    3,
                    3.5,
                    4,
                    4.5,
                    5,
                    5.5
                ],
                baseAmount: 100,
                minConfidence: 0.5
            };
        default:
            return {
                minConfidence: {
                    BB: 0.6,
                    DCA: 0.5,
                    GRID: 0.65,
                    SCALP: 0.7,
                    SWING: 0.55
                },
                maxRiskScore: 0.7
            };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/trading/types/timeframe.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * CITARION Trading Platform - Enhanced Timeframe Types
 * 
 * Production-ready timeframe awareness system for multi-timeframe trading.
 * Provides comprehensive type definitions, constants, and utility functions.
 * 
 * @module trading/types/timeframe
 * @created 2025-01 - Timeframe Awareness Implementation
 */ // =============================================================================
// TIMEFRAME TYPE DEFINITIONS
// =============================================================================
/**
 * Supported timeframe identifiers for trading operations.
 * Ordered from smallest to largest granularity.
 * 
 * @remarks
 * - Minute timeframes: 1m, 3m, 5m, 15m, 30m
 * - Hour timeframes: 1h, 2h, 4h, 6h, 12h
 * - Day timeframes: 1d, 3d
 * - Week/Month: 1w, 1M
 */ __turbopack_context__.s([
    "DEFAULT_CANDLE_COUNTS",
    ()=>DEFAULT_CANDLE_COUNTS,
    "TIMEFRAME_LABELS",
    ()=>TIMEFRAME_LABELS,
    "TIMEFRAME_MS",
    ()=>TIMEFRAME_MS,
    "TIMEFRAME_ORDER",
    ()=>TIMEFRAME_ORDER,
    "TIMEFRAME_SHORT_LABELS",
    ()=>TIMEFRAME_SHORT_LABELS,
    "createTimeframeConfig",
    ()=>createTimeframeConfig,
    "findClosestTimeframe",
    ()=>findClosestTimeframe,
    "getCandleCloseTime",
    ()=>getCandleCloseTime,
    "getCandleOpenTime",
    ()=>getCandleOpenTime,
    "getCandleRatio",
    ()=>getCandleRatio,
    "getDefaultCandleCount",
    ()=>getDefaultCandleCount,
    "getHigherTimeframes",
    ()=>getHigherTimeframes,
    "getLowerTimeframes",
    ()=>getLowerTimeframes,
    "getNextTimeframe",
    ()=>getNextTimeframe,
    "getPreviousTimeframe",
    ()=>getPreviousTimeframe,
    "getRecommendedHigherTimeframes",
    ()=>getRecommendedHigherTimeframes,
    "getTimeframeIndex",
    ()=>getTimeframeIndex,
    "getTimeframeMs",
    ()=>getTimeframeMs,
    "isHigherTimeframe",
    ()=>isHigherTimeframe,
    "isLowerTimeframe",
    ()=>isLowerTimeframe,
    "isValidTimeframe",
    ()=>isValidTimeframe,
    "parseTimeframe",
    ()=>parseTimeframe,
    "timeframeToHours",
    ()=>timeframeToHours,
    "timeframeToMinutes",
    ()=>timeframeToMinutes,
    "timeframeToShortString",
    ()=>timeframeToShortString,
    "timeframeToString",
    ()=>timeframeToString,
    "validateTimeframeConfig",
    ()=>validateTimeframeConfig
]);
const TIMEFRAME_MS = {
    '1m': 60 * 1000,
    '3m': 3 * 60 * 1000,
    '5m': 5 * 60 * 1000,
    '15m': 15 * 60 * 1000,
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
    '2h': 2 * 60 * 60 * 1000,
    '4h': 4 * 60 * 60 * 1000,
    '6h': 6 * 60 * 60 * 1000,
    '12h': 12 * 60 * 60 * 1000,
    '1d': 24 * 60 * 60 * 1000,
    '3d': 3 * 24 * 60 * 60 * 1000,
    '1w': 7 * 24 * 60 * 60 * 1000,
    '1M': 30 * 24 * 60 * 60 * 1000
};
const TIMEFRAME_ORDER = [
    '1m',
    '3m',
    '5m',
    '15m',
    '30m',
    '1h',
    '2h',
    '4h',
    '6h',
    '12h',
    '1d',
    '3d',
    '1w',
    '1M'
];
const TIMEFRAME_LABELS = {
    '1m': '1 Minute',
    '3m': '3 Minutes',
    '5m': '5 Minutes',
    '15m': '15 Minutes',
    '30m': '30 Minutes',
    '1h': '1 Hour',
    '2h': '2 Hours',
    '4h': '4 Hours',
    '6h': '6 Hours',
    '12h': '12 Hours',
    '1d': '1 Day',
    '3d': '3 Days',
    '1w': '1 Week',
    '1M': '1 Month'
};
const TIMEFRAME_SHORT_LABELS = {
    '1m': '1m',
    '3m': '3m',
    '5m': '5m',
    '15m': '15m',
    '30m': '30m',
    '1h': '1H',
    '2h': '2H',
    '4h': '4H',
    '6h': '6H',
    '12h': '12H',
    '1d': '1D',
    '3d': '3D',
    '1w': '1W',
    '1M': '1M'
};
const DEFAULT_CANDLE_COUNTS = {
    '1m': 500,
    '3m': 400,
    '5m': 300,
    '15m': 200,
    '30m': 150,
    '1h': 150,
    '2h': 100,
    '4h': 100,
    '6h': 80,
    '12h': 60,
    '1d': 50,
    '3d': 30,
    '1w': 20,
    '1M': 12
};
function getTimeframeMs(timeframe) {
    const ms = TIMEFRAME_MS[timeframe];
    if (ms === undefined) {
        throw new Error(`Invalid timeframe: ${timeframe}`);
    }
    return ms;
}
function getTimeframeIndex(timeframe) {
    const index = TIMEFRAME_ORDER.indexOf(timeframe);
    if (index === -1) {
        throw new Error(`Invalid timeframe: ${timeframe}`);
    }
    return index;
}
function isHigherTimeframe(tf1, tf2) {
    return getTimeframeIndex(tf1) > getTimeframeIndex(tf2);
}
function isLowerTimeframe(tf1, tf2) {
    return getTimeframeIndex(tf1) < getTimeframeIndex(tf2);
}
function isValidTimeframe(tf) {
    return tf in TIMEFRAME_MS;
}
function parseTimeframe(tf) {
    if (isValidTimeframe(tf)) {
        return tf;
    }
    return null;
}
function timeframeToString(timeframe) {
    return TIMEFRAME_LABELS[timeframe];
}
function timeframeToShortString(timeframe) {
    return TIMEFRAME_SHORT_LABELS[timeframe];
}
function getHigherTimeframes(timeframe) {
    const index = getTimeframeIndex(timeframe);
    return TIMEFRAME_ORDER.slice(index + 1);
}
function getLowerTimeframes(timeframe) {
    const index = getTimeframeIndex(timeframe);
    return TIMEFRAME_ORDER.slice(0, index);
}
function getNextTimeframe(timeframe) {
    const index = getTimeframeIndex(timeframe);
    if (index >= TIMEFRAME_ORDER.length - 1) {
        return null;
    }
    return TIMEFRAME_ORDER[index + 1];
}
function getPreviousTimeframe(timeframe) {
    const index = getTimeframeIndex(timeframe);
    if (index <= 0) {
        return null;
    }
    return TIMEFRAME_ORDER[index - 1];
}
function getCandleOpenTime(timestamp, timeframe) {
    const ms = getTimeframeMs(timeframe);
    return Math.floor(timestamp / ms) * ms;
}
function getCandleCloseTime(timestamp, timeframe) {
    const ms = getTimeframeMs(timeframe);
    return (Math.floor(timestamp / ms) + 1) * ms;
}
function getRecommendedHigherTimeframes(timeframe) {
    const index = getTimeframeIndex(timeframe);
    const recommendations = [];
    // Get the next 1-2 significant higher timeframes
    const significantSteps = [
        1,
        2,
        3
    ]; // Skip pattern for higher timeframes
    for (const step of significantSteps){
        const higherIndex = index + step * 2; // Skip one timeframe level
        if (higherIndex < TIMEFRAME_ORDER.length) {
            recommendations.push(TIMEFRAME_ORDER[higherIndex]);
        }
    }
    // Always include daily if not already included and timeframe is lower
    if (index < getTimeframeIndex('1d') && !recommendations.includes('1d')) {
        recommendations.push('1d');
    }
    return recommendations.slice(0, 2); // Max 2 higher timeframes
}
function timeframeToMinutes(timeframe) {
    return Math.floor(getTimeframeMs(timeframe) / (60 * 1000));
}
function timeframeToHours(timeframe) {
    return Math.floor(getTimeframeMs(timeframe) / (60 * 60 * 1000));
}
function createTimeframeConfig(timeframe, candleCount) {
    return {
        timeframe,
        timeframeMs: getTimeframeMs(timeframe),
        candleCount: candleCount ?? DEFAULT_CANDLE_COUNTS[timeframe],
        multiTimeframe: getRecommendedHigherTimeframes(timeframe)
    };
}
function validateTimeframeConfig(config) {
    if (!isValidTimeframe(config.timeframe)) {
        throw new Error(`Invalid primary timeframe: ${config.timeframe}`);
    }
    if (config.timeframeMs !== TIMEFRAME_MS[config.timeframe]) {
        throw new Error(`Timeframe ms mismatch: expected ${TIMEFRAME_MS[config.timeframe]}, got ${config.timeframeMs}`);
    }
    if (config.candleCount < 1) {
        throw new Error(`Candle count must be at least 1, got ${config.candleCount}`);
    }
    if (config.multiTimeframe) {
        for (const tf of config.multiTimeframe){
            if (!isValidTimeframe(tf)) {
                throw new Error(`Invalid timeframe in multiTimeframe: ${tf}`);
            }
            if (!isHigherTimeframe(tf, config.timeframe)) {
                throw new Error(`MultiTimeframe must be higher than primary timeframe: ${tf} is not higher than ${config.timeframe}`);
            }
        }
    }
    return true;
}
function getDefaultCandleCount(timeframe) {
    return DEFAULT_CANDLE_COUNTS[timeframe];
}
function getCandleRatio(higherTf, lowerTf) {
    const higherMs = getTimeframeMs(higherTf);
    const lowerMs = getTimeframeMs(lowerTf);
    return Math.floor(higherMs / lowerMs);
}
function findClosestTimeframe(requested, available) {
    if (available.length === 0) {
        return null;
    }
    if (available.includes(requested)) {
        return requested;
    }
    const requestedIndex = getTimeframeIndex(requested);
    // Find closest lower timeframe (preferred for trading signals)
    const lowerTimeframes = available.filter((tf)=>getTimeframeIndex(tf) < requestedIndex).sort((a, b)=>getTimeframeIndex(b) - getTimeframeIndex(a));
    if (lowerTimeframes.length > 0) {
        return lowerTimeframes[0];
    }
    // If no lower timeframe, return the lowest available higher timeframe
    const higherTimeframes = available.filter((tf)=>getTimeframeIndex(tf) > requestedIndex).sort((a, b)=>getTimeframeIndex(a) - getTimeframeIndex(b));
    return higherTimeframes[0] ?? null;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/demo-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * CITARION Demo Data - Comprehensive mock data for all UI components
 * Based on 2026-2028 fintech UI/UX trends
 */ // ============================================
// Types
// ============================================
__turbopack_context__.s([
    "demoAssetAllocation",
    ()=>demoAssetAllocation,
    "demoBots",
    ()=>demoBots,
    "demoCalendarEvents",
    ()=>demoCalendarEvents,
    "demoEquityCurve",
    ()=>demoEquityCurve,
    "demoExchangeBalances",
    ()=>demoExchangeBalances,
    "demoExchangeStatus",
    ()=>demoExchangeStatus,
    "demoFundingRates",
    ()=>demoFundingRates,
    "demoJournalEntries",
    ()=>demoJournalEntries,
    "demoMetrics",
    ()=>demoMetrics,
    "demoNews",
    ()=>demoNews,
    "demoPerformanceData",
    ()=>demoPerformanceData,
    "demoPositions",
    ()=>demoPositions,
    "demoSignals",
    ()=>demoSignals,
    "demoTrades",
    ()=>demoTrades
]);
const demoBots = [
    {
        id: 'bot-001',
        name: 'BTC Grid Master',
        type: 'grid',
        status: 'running',
        exchange: 'Binance',
        symbol: 'BTCUSDT',
        ROI: 45.67,
        profit: 4567.89,
        profitPercent: 45.67,
        winRate: 87.5,
        totalTrades: 342,
        activePositions: 8,
        uptime: '15d 8h 32m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 5),
        config: {
            grids: 20,
            upperPrice: 72000,
            lowerPrice: 58000,
            profitPerGrid: 0.5
        },
        riskLevel: 'medium',
        drawdown: 8.5,
        dailyPnL: 234.56,
        weeklyPnL: 1234.78,
        monthlyPnL: 4567.89
    },
    {
        id: 'bot-002',
        name: 'ETH DCA Accumulator',
        type: 'dca',
        status: 'running',
        exchange: 'Bybit',
        symbol: 'ETHUSDT',
        ROI: 23.45,
        profit: 2345.67,
        profitPercent: 23.45,
        winRate: 72.3,
        totalTrades: 89,
        activePositions: 3,
        uptime: '30d 12h 15m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 15),
        config: {
            baseOrder: 100,
            safetyOrders: 5,
            takeProfit: 3.5,
            deviation: 2.0
        },
        riskLevel: 'low',
        drawdown: 5.2,
        dailyPnL: 89.34,
        weeklyPnL: 567.89,
        monthlyPnL: 2345.67
    },
    {
        id: 'bot-003',
        name: 'SOL BB Reversal',
        type: 'bb',
        status: 'running',
        exchange: 'OKX',
        symbol: 'SOLUSDT',
        ROI: 67.89,
        profit: 6789.12,
        profitPercent: 67.89,
        winRate: 81.2,
        totalTrades: 156,
        activePositions: 2,
        uptime: '7d 4h 28m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 2),
        config: {
            period: 20,
            deviation: 2.0,
            rsiPeriod: 14,
            rsiOverbought: 70,
            rsiOversold: 30
        },
        riskLevel: 'medium',
        drawdown: 12.3,
        dailyPnL: 456.78,
        weeklyPnL: 2345.67,
        monthlyPnL: 6789.12
    },
    {
        id: 'bot-004',
        name: 'Whale Hunter Pro',
        type: 'argus',
        status: 'running',
        exchange: 'Binance',
        symbol: 'BTCUSDT',
        ROI: 123.45,
        profit: 12345.67,
        profitPercent: 123.45,
        winRate: 68.9,
        totalTrades: 45,
        activePositions: 1,
        uptime: '45d 18h 42m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 30),
        config: {
            whaleThreshold: 500000,
            volumeSpike: 3.0,
            followDelay: 5000
        },
        riskLevel: 'high',
        drawdown: 18.7,
        dailyPnL: 567.89,
        weeklyPnL: 3456.78,
        monthlyPnL: 12345.67
    },
    {
        id: 'bot-005',
        name: 'Vision AI Trader',
        type: 'vision',
        status: 'running',
        exchange: 'HyperLiquid',
        symbol: 'BTCUSDT',
        ROI: 89.34,
        profit: 8934.56,
        profitPercent: 89.34,
        winRate: 75.6,
        totalTrades: 78,
        activePositions: 2,
        uptime: '21d 6h 18m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 8),
        config: {
            model: 'transformer-v3',
            confidence: 0.75,
            horizon: 24
        },
        riskLevel: 'medium',
        drawdown: 15.4,
        dailyPnL: 345.67,
        weeklyPnL: 2123.45,
        monthlyPnL: 8934.56
    },
    {
        id: 'bot-006',
        name: 'Multi-Asset Orion',
        type: 'orion',
        status: 'paused',
        exchange: 'Bybit',
        symbol: 'Multi',
        ROI: 34.56,
        profit: 3456.78,
        profitPercent: 34.56,
        winRate: 65.4,
        totalTrades: 234,
        activePositions: 5,
        uptime: '10d 2h 45m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 2),
        config: {
            maxPositions: 10,
            correlationLimit: 0.7,
            rebalanceInterval: 3600
        },
        riskLevel: 'low',
        drawdown: 7.8,
        dailyPnL: 0,
        weeklyPnL: 1234.56,
        monthlyPnL: 3456.78
    },
    {
        id: 'bot-007',
        name: 'Range Bot BTC',
        type: 'range',
        status: 'stopped',
        exchange: 'Binance',
        symbol: 'BTCUSDT',
        ROI: -5.67,
        profit: -567.89,
        profitPercent: -5.67,
        winRate: 45.6,
        totalTrades: 67,
        activePositions: 0,
        uptime: '5d 12h 30m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24),
        config: {
            rangeHigh: 70000,
            rangeLow: 65000,
            positionSize: 0.01
        },
        riskLevel: 'high',
        drawdown: 25.6,
        dailyPnL: 0,
        weeklyPnL: -234.56,
        monthlyPnL: -567.89
    },
    {
        id: 'bot-008',
        name: 'XRP Grid Flex',
        type: 'grid',
        status: 'error',
        exchange: 'Bitget',
        symbol: 'XRPUSDT',
        ROI: 12.34,
        profit: 1234.56,
        profitPercent: 12.34,
        winRate: 58.9,
        totalTrades: 89,
        activePositions: 4,
        uptime: '3d 8h 15m',
        lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 6),
        config: {
            grids: 15,
            upperPrice: 2.5,
            lowerPrice: 1.8,
            profitPerGrid: 0.8
        },
        riskLevel: 'critical',
        drawdown: 35.2,
        dailyPnL: -123.45,
        weeklyPnL: 456.78,
        monthlyPnL: 1234.56
    }
];
const demoSignals = [
    {
        id: 'sig-001',
        type: 'entry',
        status: 'active',
        symbol: 'BTCUSDT',
        side: 'long',
        entryPrice: 65432.10,
        currentPrice: 66789.45,
        targetPrice: 72000.00,
        stopLoss: 63000.00,
        leverage: 3,
        size: 0.5,
        pnl: 678.68,
        pnlPercent: 2.07,
        progress: 24,
        source: 'TradingView',
        provider: 'CryptoSignals Pro',
        confidence: 0.85,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
        updatedAt: new Date(Date.now() - 1000 * 60 * 2),
        botId: 'bot-001',
        botName: 'BTC Grid Master',
        riskReward: 2.5,
        timeInTrade: '4h 12m'
    },
    {
        id: 'sig-002',
        type: 'entry',
        status: 'in_progress',
        symbol: 'ETHUSDT',
        side: 'long',
        entryPrice: 3456.78,
        currentPrice: 3523.45,
        targetPrice: 3800.00,
        stopLoss: 3200.00,
        leverage: 2,
        size: 2.5,
        pnl: 166.68,
        pnlPercent: 1.93,
        progress: 52,
        source: 'Telegram',
        provider: 'Altcoin Buzz',
        confidence: 0.72,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
        updatedAt: new Date(Date.now() - 1000 * 60 * 5),
        botId: 'bot-002',
        botName: 'ETH DCA Accumulator',
        riskReward: 1.8,
        timeInTrade: '12h 34m'
    },
    {
        id: 'sig-003',
        type: 'entry',
        status: 'drawdown',
        symbol: 'SOLUSDT',
        side: 'short',
        entryPrice: 178.45,
        currentPrice: 182.34,
        targetPrice: 155.00,
        stopLoss: 195.00,
        leverage: 5,
        size: 50,
        pnl: -194.50,
        pnlPercent: -2.18,
        progress: 0,
        source: 'Discord',
        provider: 'Whale Alert',
        confidence: 0.65,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8),
        updatedAt: new Date(Date.now() - 1000 * 60 * 3),
        botId: 'bot-003',
        botName: 'SOL BB Reversal',
        drawdownPercent: 8.2,
        maxDrawdown: 12.5,
        riskReward: 1.6,
        timeInTrade: '8h 45m'
    },
    {
        id: 'sig-004',
        type: 'entry',
        status: 'completed',
        symbol: 'DOGEUSDT',
        side: 'long',
        entryPrice: 0.1234,
        currentPrice: 0.1456,
        targetPrice: 0.1450,
        stopLoss: 0.1100,
        leverage: 2,
        size: 10000,
        pnl: 222.00,
        pnlPercent: 18.0,
        progress: 100,
        source: 'TradingView',
        provider: 'Meme Coin Master',
        confidence: 0.78,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
        updatedAt: new Date(Date.now() - 1000 * 60 * 30),
        botId: 'bot-006',
        botName: 'Multi-Asset Orion',
        riskReward: 1.8,
        timeInTrade: '23h 30m'
    },
    {
        id: 'sig-005',
        type: 'entry',
        status: 'active',
        symbol: 'BNBUSDT',
        side: 'long',
        entryPrice: 567.89,
        currentPrice: 589.34,
        targetPrice: 650.00,
        stopLoss: 530.00,
        leverage: 2,
        size: 5,
        pnl: 107.25,
        pnlPercent: 3.78,
        progress: 35,
        source: 'AI Prediction',
        provider: 'Vision AI',
        confidence: 0.92,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
        updatedAt: new Date(Date.now() - 1000 * 60),
        botId: 'bot-005',
        botName: 'Vision AI Trader',
        riskReward: 2.2,
        timeInTrade: '6h 15m'
    },
    {
        id: 'sig-006',
        type: 'exit',
        status: 'in_progress',
        symbol: 'AVAXUSDT',
        side: 'short',
        entryPrice: 45.67,
        currentPrice: 43.21,
        targetPrice: 40.00,
        stopLoss: 48.00,
        leverage: 3,
        size: 100,
        pnl: 246.00,
        pnlPercent: 5.38,
        progress: 72,
        source: 'Whale Tracker',
        provider: 'Argus Bot',
        confidence: 0.88,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
        updatedAt: new Date(Date.now() - 1000 * 60 * 10),
        botId: 'bot-004',
        botName: 'Whale Hunter Pro',
        riskReward: 2.0,
        timeInTrade: '17h 50m'
    },
    {
        id: 'sig-007',
        type: 'stop_loss',
        status: 'drawdown',
        symbol: 'LINKUSDT',
        side: 'long',
        entryPrice: 18.90,
        currentPrice: 17.45,
        targetPrice: 22.00,
        stopLoss: 17.50,
        leverage: 4,
        size: 200,
        pnl: -290.00,
        pnlPercent: -7.67,
        progress: 0,
        source: 'Telegram',
        provider: 'DeFi Signals',
        confidence: 0.55,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36),
        updatedAt: new Date(Date.now() - 1000 * 60 * 15),
        drawdownPercent: 15.3,
        maxDrawdown: 18.2,
        riskReward: 1.4,
        timeInTrade: '1d 12h'
    },
    {
        id: 'sig-008',
        type: 'take_profit',
        status: 'completed',
        symbol: 'MATICUSDT',
        side: 'long',
        entryPrice: 0.78,
        currentPrice: 0.92,
        targetPrice: 0.92,
        stopLoss: 0.72,
        leverage: 2,
        size: 5000,
        pnl: 700.00,
        pnlPercent: 17.95,
        progress: 100,
        source: 'Discord',
        provider: 'Layer 2 Alpha',
        confidence: 0.82,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
        updatedAt: new Date(Date.now() - 1000 * 60 * 60),
        botId: 'bot-006',
        botName: 'Multi-Asset Orion',
        riskReward: 2.3,
        timeInTrade: '2d'
    }
];
const demoPositions = [
    {
        id: 'pos-001',
        symbol: 'BTCUSDT',
        side: 'long',
        size: 0.5,
        entryPrice: 65432.10,
        currentPrice: 66789.45,
        markPrice: 66750.00,
        pnl: 678.68,
        pnlPercent: 2.07,
        roe: 6.21,
        leverage: 3,
        liquidationPrice: 43621.40,
        margin: 10905.35,
        unrealizedPnl: 678.68,
        realizedPnl: 1234.56,
        openTime: new Date(Date.now() - 1000 * 60 * 60 * 4),
        exchange: 'Binance',
        botId: 'bot-001',
        botName: 'BTC Grid Master'
    },
    {
        id: 'pos-002',
        symbol: 'ETHUSDT',
        side: 'long',
        size: 2.5,
        entryPrice: 3456.78,
        currentPrice: 3523.45,
        markPrice: 3520.00,
        pnl: 166.68,
        pnlPercent: 1.93,
        roe: 3.86,
        leverage: 2,
        liquidationPrice: 1728.39,
        margin: 4320.98,
        unrealizedPnl: 166.68,
        realizedPnl: 567.89,
        openTime: new Date(Date.now() - 1000 * 60 * 60 * 12),
        exchange: 'Bybit',
        botId: 'bot-002',
        botName: 'ETH DCA Accumulator'
    },
    {
        id: 'pos-003',
        symbol: 'SOLUSDT',
        side: 'short',
        size: 50,
        entryPrice: 178.45,
        currentPrice: 182.34,
        markPrice: 182.50,
        pnl: -194.50,
        pnlPercent: -2.18,
        roe: -10.9,
        leverage: 5,
        liquidationPrice: 214.14,
        margin: 1784.50,
        unrealizedPnl: -194.50,
        realizedPnl: 345.67,
        openTime: new Date(Date.now() - 1000 * 60 * 60 * 8),
        exchange: 'OKX',
        botId: 'bot-003',
        botName: 'SOL BB Reversal'
    },
    {
        id: 'pos-004',
        symbol: 'BNBUSDT',
        side: 'long',
        size: 5,
        entryPrice: 567.89,
        currentPrice: 589.34,
        markPrice: 588.00,
        pnl: 107.25,
        pnlPercent: 3.78,
        roe: 7.56,
        leverage: 2,
        liquidationPrice: 378.59,
        margin: 1419.73,
        unrealizedPnl: 107.25,
        realizedPnl: 234.56,
        openTime: new Date(Date.now() - 1000 * 60 * 60 * 6),
        exchange: 'Binance',
        botId: 'bot-005',
        botName: 'Vision AI Trader'
    },
    {
        id: 'pos-005',
        symbol: 'AVAXUSDT',
        side: 'short',
        size: 100,
        entryPrice: 45.67,
        currentPrice: 43.21,
        markPrice: 43.30,
        pnl: 246.00,
        pnlPercent: 5.38,
        roe: 16.14,
        leverage: 3,
        liquidationPrice: 60.89,
        margin: 1522.33,
        unrealizedPnl: 246.00,
        realizedPnl: 456.78,
        openTime: new Date(Date.now() - 1000 * 60 * 60 * 18),
        exchange: 'Binance',
        botId: 'bot-004',
        botName: 'Whale Hunter Pro'
    }
];
const demoTrades = [
    {
        id: 'trade-001',
        symbol: 'BTCUSDT',
        side: 'buy',
        type: 'limit',
        status: 'filled',
        price: 65432.10,
        amount: 0.5,
        total: 32716.05,
        fee: 32.72,
        feeCurrency: 'USDT',
        pnl: 678.68,
        pnlPercent: 2.07,
        exchange: 'Binance',
        botId: 'bot-001',
        botName: 'BTC Grid Master',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
        orderId: 'ORD-12345'
    },
    {
        id: 'trade-002',
        symbol: 'ETHUSDT',
        side: 'buy',
        type: 'market',
        status: 'filled',
        price: 3456.78,
        amount: 2.5,
        total: 8641.95,
        fee: 8.64,
        feeCurrency: 'USDT',
        pnl: 166.68,
        pnlPercent: 1.93,
        exchange: 'Bybit',
        botId: 'bot-002',
        botName: 'ETH DCA Accumulator',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
        orderId: 'ORD-12346'
    },
    {
        id: 'trade-003',
        symbol: 'DOGEUSDT',
        side: 'sell',
        type: 'limit',
        status: 'filled',
        price: 0.1456,
        amount: 10000,
        total: 1456.00,
        fee: 1.46,
        feeCurrency: 'USDT',
        pnl: 222.00,
        pnlPercent: 18.0,
        exchange: 'Binance',
        botId: 'bot-006',
        botName: 'Multi-Asset Orion',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        orderId: 'ORD-12347'
    },
    {
        id: 'trade-004',
        symbol: 'MATICUSDT',
        side: 'sell',
        type: 'limit',
        status: 'filled',
        price: 0.92,
        amount: 5000,
        total: 4600.00,
        fee: 4.60,
        feeCurrency: 'USDT',
        pnl: 700.00,
        pnlPercent: 17.95,
        exchange: 'Binance',
        botId: 'bot-006',
        botName: 'Multi-Asset Orion',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
        orderId: 'ORD-12348'
    },
    {
        id: 'trade-005',
        symbol: 'SOLUSDT',
        side: 'sell',
        type: 'market',
        status: 'filled',
        price: 178.45,
        amount: 50,
        total: 8922.50,
        fee: 8.92,
        feeCurrency: 'USDT',
        pnl: -194.50,
        pnlPercent: -2.18,
        exchange: 'OKX',
        botId: 'bot-003',
        botName: 'SOL BB Reversal',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
        orderId: 'ORD-12349'
    },
    {
        id: 'trade-006',
        symbol: 'BNBUSDT',
        side: 'buy',
        type: 'limit',
        status: 'filled',
        price: 567.89,
        amount: 5,
        total: 2839.45,
        fee: 2.84,
        feeCurrency: 'BNB',
        pnl: 107.25,
        pnlPercent: 3.78,
        exchange: 'Binance',
        botId: 'bot-005',
        botName: 'Vision AI Trader',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
        orderId: 'ORD-12350'
    },
    {
        id: 'trade-007',
        symbol: 'AVAXUSDT',
        side: 'sell',
        type: 'market',
        status: 'filled',
        price: 45.67,
        amount: 100,
        total: 4567.00,
        fee: 4.57,
        feeCurrency: 'USDT',
        pnl: 246.00,
        pnlPercent: 5.38,
        exchange: 'Binance',
        botId: 'bot-004',
        botName: 'Whale Hunter Pro',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
        orderId: 'ORD-12351'
    },
    {
        id: 'trade-008',
        symbol: 'LINKUSDT',
        side: 'buy',
        type: 'limit',
        status: 'partial',
        price: 18.90,
        amount: 200,
        total: 3780.00,
        fee: 3.78,
        feeCurrency: 'USDT',
        pnl: -290.00,
        pnlPercent: -7.67,
        exchange: 'Binance',
        botId: 'bot-007',
        botName: 'Range Bot BTC',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 36),
        orderId: 'ORD-12352'
    }
];
const demoJournalEntries = [
    {
        id: 'journal-001',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 0),
        title: 'Strong Bitcoin Movement',
        content: 'Bitcoin broke through the 66k resistance with strong volume. All grid bots performing well today. Market sentiment is bullish.',
        trades: 12,
        pnl: 1234.56,
        pnlPercent: 3.45,
        winRate: 75.0,
        emotion: 'confident',
        lessons: [
            'Patience pays off - waited for the right entry',
            'Volume confirmation is crucial for breakout trades'
        ],
        mistakes: [
            'FOMO on LINK trade - entered too early'
        ],
        improvements: [
            'Add volume filter to entry conditions',
            'Implement trailing stop for winning positions'
        ],
        marketCondition: 'bull',
        tags: [
            'breakout',
            'volume',
            'grid-trading'
        ]
    },
    {
        id: 'journal-002',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1),
        title: 'Mixed Market Day',
        content: 'Altcoins showing weakness while BTC consolidates. Reduced position sizes on alt trades. SOL position in drawdown but holding.',
        trades: 8,
        pnl: 456.78,
        pnlPercent: 1.23,
        winRate: 62.5,
        emotion: 'neutral',
        lessons: [
            'Market rotation - BTC dominance increasing',
            'Risk management helped limit losses'
        ],
        mistakes: [
            'Overleveraged on SOL trade'
        ],
        improvements: [
            'Monitor BTC dominance more closely',
            'Add correlation check between positions'
        ],
        marketCondition: 'sideways',
        tags: [
            'consolidation',
            'risk-management',
            'altcoins'
        ]
    },
    {
        id: 'journal-003',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        title: 'Volatile Session',
        content: 'Flash crash followed by quick recovery. Whale Hunter caught the move perfectly. Vision AI prediction accuracy improving.',
        trades: 15,
        pnl: 2345.67,
        pnlPercent: 6.78,
        winRate: 80.0,
        emotion: 'confident',
        lessons: [
            'Volatility creates opportunity',
            'AI predictions working well in volatile conditions'
        ],
        mistakes: [
            'Missed the initial dip - slow reaction time'
        ],
        improvements: [
            'Set up faster alerts for volatility spikes',
            'Increase position size on high-confidence AI signals'
        ],
        marketCondition: 'volatile',
        tags: [
            'volatility',
            'ai-trading',
            'whale-tracking'
        ]
    },
    {
        id: 'journal-004',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
        title: 'Drawdown Management',
        content: 'SOL position hit max drawdown. Decided to hold based on technical analysis. LINK position approaching stop loss.',
        trades: 5,
        pnl: -234.56,
        pnlPercent: -0.67,
        winRate: 40.0,
        emotion: 'anxious',
        lessons: [
            'Position sizing is critical for drawdown survival',
            'Mental stop-loss is harder than planned stop-loss'
        ],
        mistakes: [
            'Added to losing position',
            'Ignored initial stop-loss warning'
        ],
        improvements: [
            'Stick to planned risk management',
            'Implement automated position reduction on drawdown'
        ],
        marketCondition: 'bear',
        tags: [
            'drawdown',
            'risk-management',
            'emotions'
        ]
    },
    {
        id: 'journal-005',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
        title: 'Weekend Recovery',
        content: 'Markets recovered over the weekend. DOGE and MATIC trades hit take profit. Rebalanced portfolio allocation.',
        trades: 10,
        pnl: 1567.89,
        pnlPercent: 4.56,
        winRate: 70.0,
        emotion: 'confident',
        lessons: [
            'Weekend trading can be profitable with low volume',
            'Take profits when available'
        ],
        mistakes: [
            'Closed ETH position too early'
        ],
        improvements: [
            'Set partial take profits for longer moves',
            'Review weekend trading strategy'
        ],
        marketCondition: 'bull',
        tags: [
            'weekend',
            'take-profit',
            'rebalancing'
        ]
    }
];
const demoEquityCurve = Array.from({
    length: 30
}, (_, i)=>{
    const date = new Date(Date.now() - 1000 * 60 * 60 * 24 * (29 - i));
    const baseEquity = 10000;
    const dailyGrowth = Math.sin(i * 0.3) * 2 + Math.random() * 3 - 0.5;
    const equity = baseEquity + i * 150 + dailyGrowth * 100;
    const pnl = dailyGrowth * 100;
    const drawdown = Math.max(0, -dailyGrowth * 50);
    const trades = Math.floor(Math.random() * 15) + 5;
    const winRate = Math.min(100, Math.max(40, 65 + dailyGrowth * 5));
    return {
        date,
        equity: Math.round(equity * 100) / 100,
        pnl: Math.round(pnl * 100) / 100,
        drawdown: Math.round(drawdown * 100) / 100,
        trades,
        winRate: Math.round(winRate * 10) / 10
    };
});
const demoMetrics = {
    totalBalance: 15234.56,
    totalPnL: 5234.56,
    totalPnLPercent: 52.35,
    dailyPnL: 1234.56,
    dailyPnLPercent: 8.82,
    weeklyPnL: 4567.89,
    weeklyPnLPercent: 42.79,
    monthlyPnL: 5234.56,
    monthlyPnLPercent: 52.35,
    totalTrades: 1234,
    winRate: 72.5,
    avgTradeDuration: '4h 32m',
    sharpeRatio: 2.34,
    maxDrawdown: 15.6,
    avgROI: 45.67,
    profitFactor: 2.15,
    activeBots: 6,
    totalBots: 8,
    activeSignals: 4,
    totalSignals: 8,
    connectedExchanges: 5
};
const demoPerformanceData = {
    daily: Array.from({
        length: 24
    }, (_, i)=>({
            hour: i,
            pnl: Math.round((Math.sin(i * 0.5) * 100 + Math.random() * 50) * 100) / 100,
            trades: Math.floor(Math.random() * 5) + 1
        })),
    weekly: Array.from({
        length: 7
    }, (_, i)=>({
            day: [
                'Mon',
                'Tue',
                'Wed',
                'Thu',
                'Fri',
                'Sat',
                'Sun'
            ][i],
            pnl: Math.round((Math.sin(i * 0.8) * 500 + Math.random() * 300) * 100) / 100,
            trades: Math.floor(Math.random() * 20) + 5
        })),
    monthly: Array.from({
        length: 30
    }, (_, i)=>({
            date: new Date(Date.now() - 1000 * 60 * 60 * 24 * (29 - i)).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            }),
            pnl: Math.round((Math.sin(i * 0.3) * 200 + Math.random() * 150) * 100) / 100,
            equity: Math.round((10000 + i * 175 + Math.sin(i * 0.3) * 200) * 100) / 100
        }))
};
const demoAssetAllocation = [
    {
        symbol: 'BTC',
        value: 6789.12,
        percent: 44.6,
        change: 5.67
    },
    {
        symbol: 'ETH',
        value: 3456.78,
        percent: 22.7,
        change: 3.45
    },
    {
        symbol: 'SOL',
        value: 1234.56,
        percent: 8.1,
        change: -2.34
    },
    {
        symbol: 'BNB',
        value: 987.65,
        percent: 6.5,
        change: 2.12
    },
    {
        symbol: 'USDT',
        value: 2766.45,
        percent: 18.2,
        change: 0
    }
];
const demoExchangeStatus = [
    {
        name: 'Binance',
        id: 'binance',
        status: 'connected',
        latency: 45,
        lastUpdate: new Date(Date.now() - 1000),
        hasApi: true,
        hasWebSocket: true
    },
    {
        name: 'Bybit',
        id: 'bybit',
        status: 'connected',
        latency: 38,
        lastUpdate: new Date(Date.now() - 2000),
        hasApi: true,
        hasWebSocket: true
    },
    {
        name: 'OKX',
        id: 'okx',
        status: 'disconnected',
        latency: 52,
        lastUpdate: new Date(Date.now() - 1500),
        hasApi: false,
        hasWebSocket: true
    },
    {
        name: 'Bitget',
        id: 'bitget',
        status: 'disconnected',
        latency: 35,
        lastUpdate: new Date(Date.now() - 3000),
        hasApi: false,
        hasWebSocket: true
    },
    {
        name: 'BingX',
        id: 'bingx',
        status: 'no_ws',
        latency: 0,
        lastUpdate: new Date(Date.now() - 60000),
        hasApi: false,
        hasWebSocket: false
    }
];
const demoExchangeBalances = [
    {
        exchange: 'Binance',
        totalBalanceUSDT: 45678.90,
        availableUSDT: 12345.67,
        inOrderUSDT: 8234.56,
        inPositionUSDT: 25098.67,
        unrealizedPnl: 1234.56,
        todayPnl: 567.89,
        todayPnlPercent: 1.26,
        weekPnl: 3456.78,
        weekPnlPercent: 8.19,
        monthPnl: 12345.67,
        monthPnlPercent: 37.02,
        assets: [
            {
                symbol: 'BTC',
                name: 'Bitcoin',
                network: 'BTC',
                total: 0.4567,
                available: 0.1234,
                inOrder: 0.1000,
                inPosition: 0.2333,
                priceUSDT: 66789.45,
                valueUSDT: 30501.23,
                change24h: 2.34,
                change7d: 5.67,
                change30d: 12.45,
                avgEntryPrice: 54321.00,
                roi: 22.89
            },
            {
                symbol: 'ETH',
                name: 'Ethereum',
                network: 'ETH',
                total: 3.456,
                available: 1.234,
                inOrder: 0.500,
                inPosition: 1.722,
                priceUSDT: 3523.45,
                valueUSDT: 12178.91,
                change24h: 1.89,
                change7d: 4.23,
                change30d: 8.67,
                avgEntryPrice: 2987.50,
                roi: 17.92
            },
            {
                symbol: 'BNB',
                name: 'BNB',
                network: 'BSC',
                total: 12.345,
                available: 5.000,
                inOrder: 2.345,
                inPosition: 5.000,
                priceUSDT: 589.34,
                valueUSDT: 7275.23,
                change24h: -0.45,
                change7d: 2.12,
                change30d: 6.78,
                avgEntryPrice: 512.00,
                roi: 15.11,
                isStaking: true,
                stakingAPY: 5.2
            },
            {
                symbol: 'SOL',
                name: 'Solana',
                network: 'SOL',
                total: 45.67,
                available: 20.00,
                inOrder: 10.67,
                inPosition: 15.00,
                priceUSDT: 182.34,
                valueUSDT: 8326.78,
                change24h: -2.18,
                change7d: -1.34,
                change30d: 4.56,
                avgEntryPrice: 178.45,
                roi: 2.18
            },
            {
                symbol: 'USDT',
                name: 'Tether',
                network: 'TRC20',
                total: 5678.90,
                available: 3456.78,
                inOrder: 1222.12,
                inPosition: 1000.00,
                priceUSDT: 1.00,
                valueUSDT: 5678.90,
                change24h: 0.01,
                change7d: 0.01,
                change30d: 0.02
            }
        ],
        lastSync: new Date(Date.now() - 5000),
        apiStatus: 'connected',
        permissions: [
            'read',
            'trade'
        ]
    },
    {
        exchange: 'Bybit',
        totalBalanceUSDT: 23456.78,
        availableUSDT: 8234.56,
        inOrderUSDT: 5123.45,
        inPositionUSDT: 10098.77,
        unrealizedPnl: -234.56,
        todayPnl: 345.67,
        todayPnlPercent: 1.50,
        weekPnl: 2123.45,
        weekPnlPercent: 9.96,
        monthPnl: 5678.90,
        monthPnlPercent: 31.94,
        assets: [
            {
                symbol: 'BTC',
                name: 'Bitcoin',
                network: 'BTC',
                total: 0.2345,
                available: 0.1000,
                inOrder: 0.0545,
                inPosition: 0.0800,
                priceUSDT: 66789.45,
                valueUSDT: 15662.07,
                change24h: 2.34,
                change7d: 5.67,
                change30d: 12.45,
                avgEntryPrice: 58900.00,
                roi: 13.39
            },
            {
                symbol: 'ETH',
                name: 'Ethereum',
                network: 'ETH',
                total: 1.234,
                available: 0.500,
                inOrder: 0.234,
                inPosition: 0.500,
                priceUSDT: 3523.45,
                valueUSDT: 4347.94,
                change24h: 1.89,
                change7d: 4.23,
                change30d: 8.67,
                avgEntryPrice: 3150.00,
                roi: 11.86
            },
            {
                symbol: 'USDT',
                name: 'Tether',
                network: 'ERC20',
                total: 3446.77,
                available: 1234.56,
                inOrder: 1212.12,
                inPosition: 1000.09,
                priceUSDT: 1.00,
                valueUSDT: 3446.77,
                change24h: 0,
                change7d: 0,
                change30d: 0
            }
        ],
        lastSync: new Date(Date.now() - 3000),
        apiStatus: 'connected',
        permissions: [
            'read',
            'trade'
        ]
    },
    {
        exchange: 'OKX',
        totalBalanceUSDT: 12345.67,
        availableUSDT: 5678.90,
        inOrderUSDT: 2345.67,
        inPositionUSDT: 4321.10,
        unrealizedPnl: 456.78,
        todayPnl: 234.56,
        todayPnlPercent: 1.94,
        weekPnl: 1567.89,
        weekPnlPercent: 14.53,
        monthPnl: 3456.78,
        monthPnlPercent: 38.88,
        assets: [
            {
                symbol: 'SOL',
                name: 'Solana',
                network: 'SOL',
                total: 25.67,
                available: 10.00,
                inOrder: 5.67,
                inPosition: 10.00,
                priceUSDT: 182.34,
                valueUSDT: 4679.47,
                change24h: -2.18,
                change7d: -1.34,
                change30d: 4.56,
                avgEntryPrice: 165.00,
                roi: 10.51
            },
            {
                symbol: 'AVAX',
                name: 'Avalanche',
                network: 'AVAX',
                total: 50.00,
                available: 25.00,
                inOrder: 0,
                inPosition: 25.00,
                priceUSDT: 43.21,
                valueUSDT: 2160.50,
                change24h: 3.45,
                change7d: 8.90,
                change30d: 15.67,
                avgEntryPrice: 38.50,
                roi: 12.23
            },
            {
                symbol: 'USDT',
                name: 'Tether',
                network: 'TRC20',
                total: 5505.70,
                available: 2345.67,
                inOrder: 1160.03,
                inPosition: 2000.00,
                priceUSDT: 1.00,
                valueUSDT: 5505.70,
                change24h: 0,
                change7d: 0,
                change30d: 0
            }
        ],
        lastSync: new Date(Date.now() - 8000),
        apiStatus: 'connected',
        permissions: [
            'read',
            'trade'
        ]
    },
    {
        exchange: 'Bitget',
        totalBalanceUSDT: 15678.90,
        availableUSDT: 6234.56,
        inOrderUSDT: 3456.78,
        inPositionUSDT: 5987.56,
        unrealizedPnl: 567.89,
        todayPnl: 234.56,
        todayPnlPercent: 1.52,
        weekPnl: 1890.34,
        weekPnlPercent: 13.72,
        monthPnl: 4567.89,
        monthPnlPercent: 41.12,
        assets: [
            {
                symbol: 'BTC',
                name: 'Bitcoin',
                network: 'BTC',
                total: 0.1234,
                available: 0.0500,
                inOrder: 0.0334,
                inPosition: 0.0400,
                priceUSDT: 66789.45,
                valueUSDT: 8242.02,
                change24h: 2.34,
                change7d: 5.67,
                change30d: 12.45,
                avgEntryPrice: 54500.00,
                roi: 22.55
            },
            {
                symbol: 'ETH',
                name: 'Ethereum',
                network: 'ETH',
                total: 1.567,
                available: 0.500,
                inOrder: 0.567,
                inPosition: 0.500,
                priceUSDT: 3523.45,
                valueUSDT: 5520.25,
                change24h: 1.89,
                change7d: 4.23,
                change30d: 8.67,
                avgEntryPrice: 2950.00,
                roi: 19.44
            },
            {
                symbol: 'USDT',
                name: 'Tether',
                network: 'TRC20',
                total: 1916.63,
                available: 800.00,
                inOrder: 516.63,
                inPosition: 600.00,
                priceUSDT: 1.00,
                valueUSDT: 1916.63,
                change24h: 0,
                change7d: 0,
                change30d: 0
            }
        ],
        lastSync: new Date(Date.now() - 4000),
        apiStatus: 'connected',
        permissions: [
            'read',
            'trade'
        ]
    },
    {
        exchange: 'BingX',
        totalBalanceUSDT: 8765.43,
        availableUSDT: 3456.78,
        inOrderUSDT: 2123.45,
        inPositionUSDT: 3185.20,
        unrealizedPnl: 345.67,
        todayPnl: 178.90,
        todayPnlPercent: 2.08,
        weekPnl: 1234.56,
        weekPnlPercent: 16.41,
        monthPnl: 2890.12,
        monthPnlPercent: 49.20,
        assets: [
            {
                symbol: 'BTC',
                name: 'Bitcoin',
                network: 'BTC',
                total: 0.0678,
                available: 0.0250,
                inOrder: 0.0178,
                inPosition: 0.0250,
                priceUSDT: 66789.45,
                valueUSDT: 4528.33,
                change24h: 2.34,
                change7d: 5.67,
                change30d: 12.45,
                avgEntryPrice: 58200.00,
                roi: 14.76
            },
            {
                symbol: 'SOL',
                name: 'Solana',
                network: 'SOL',
                total: 15.67,
                available: 5.00,
                inOrder: 5.67,
                inPosition: 5.00,
                priceUSDT: 182.34,
                valueUSDT: 2856.07,
                change24h: -2.18,
                change7d: -1.34,
                change30d: 4.56,
                avgEntryPrice: 165.00,
                roi: 10.51
            },
            {
                symbol: 'USDT',
                name: 'Tether',
                network: 'TRC20',
                total: 1381.03,
                available: 567.89,
                inOrder: 413.14,
                inPosition: 400.00,
                priceUSDT: 1.00,
                valueUSDT: 1381.03,
                change24h: 0,
                change7d: 0,
                change30d: 0
            }
        ],
        lastSync: new Date(Date.now() - 5000),
        apiStatus: 'connected',
        permissions: [
            'read',
            'trade'
        ]
    }
];
const demoFundingRates = [
    {
        symbol: 'BTCUSDT',
        exchange: 'Binance',
        fundingRate: 0.00012,
        fundingRateAnnualized: 10.51,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        predictedRate: 0.00015,
        openInterest: 12500000000,
        openInterestChange24h: 2.34,
        longShortRatio: 1.12,
        liquidationHeat: 'low'
    },
    {
        symbol: 'ETHUSDT',
        exchange: 'Binance',
        fundingRate: 0.00008,
        fundingRateAnnualized: 7.01,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        predictedRate: 0.00010,
        openInterest: 8750000000,
        openInterestChange24h: 1.56,
        longShortRatio: 1.08,
        liquidationHeat: 'low'
    },
    {
        symbol: 'SOLUSDT',
        exchange: 'Binance',
        fundingRate: -0.00045,
        fundingRateAnnualized: -39.42,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 2340000000,
        openInterestChange24h: -5.67,
        longShortRatio: 0.89,
        liquidationHeat: 'medium'
    },
    {
        symbol: 'BTCUSDT',
        exchange: 'Bybit',
        fundingRate: 0.00014,
        fundingRateAnnualized: 12.26,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 4),
        openInterest: 8900000000,
        openInterestChange24h: 3.45,
        longShortRatio: 1.15,
        liquidationHeat: 'low'
    },
    {
        symbol: 'ETHUSDT',
        exchange: 'Bybit',
        fundingRate: 0.00009,
        fundingRateAnnualized: 7.88,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 4),
        openInterest: 5600000000,
        openInterestChange24h: 2.12,
        longShortRatio: 1.05,
        liquidationHeat: 'low'
    },
    {
        symbol: 'SOLUSDT',
        exchange: 'Bybit',
        fundingRate: -0.00042,
        fundingRateAnnualized: -36.79,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 4),
        openInterest: 1890000000,
        openInterestChange24h: -4.23,
        longShortRatio: 0.91,
        liquidationHeat: 'medium'
    },
    // OKX Funding Rates
    {
        symbol: 'BTCUSDT',
        exchange: 'OKX',
        fundingRate: 0.00013,
        fundingRateAnnualized: 11.39,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        predictedRate: 0.00014,
        openInterest: 7200000000,
        openInterestChange24h: 2.89,
        longShortRatio: 1.10,
        liquidationHeat: 'low'
    },
    {
        symbol: 'ETHUSDT',
        exchange: 'OKX',
        fundingRate: 0.00010,
        fundingRateAnnualized: 8.76,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 4500000000,
        openInterestChange24h: 1.98,
        longShortRatio: 1.07,
        liquidationHeat: 'low'
    },
    {
        symbol: 'SOLUSDT',
        exchange: 'OKX',
        fundingRate: -0.00038,
        fundingRateAnnualized: -33.29,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 1560000000,
        openInterestChange24h: -3.45,
        longShortRatio: 0.92,
        liquidationHeat: 'medium'
    },
    // Bitget Funding Rates
    {
        symbol: 'BTCUSDT',
        exchange: 'Bitget',
        fundingRate: 0.00011,
        fundingRateAnnualized: 9.63,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 8),
        openInterest: 4500000000,
        openInterestChange24h: 3.12,
        longShortRatio: 1.08,
        liquidationHeat: 'low'
    },
    {
        symbol: 'ETHUSDT',
        exchange: 'Bitget',
        fundingRate: 0.00007,
        fundingRateAnnualized: 6.13,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 8),
        openInterest: 3450000000,
        openInterestChange24h: 4.23,
        longShortRatio: 1.09,
        liquidationHeat: 'low'
    },
    {
        symbol: 'SOLUSDT',
        exchange: 'Bitget',
        fundingRate: -0.00040,
        fundingRateAnnualized: -35.04,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 8),
        openInterest: 980000000,
        openInterestChange24h: -2.67,
        longShortRatio: 0.88,
        liquidationHeat: 'medium'
    },
    // BingX Funding Rates
    {
        symbol: 'BTCUSDT',
        exchange: 'BingX',
        fundingRate: 0.00016,
        fundingRateAnnualized: 14.02,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 8),
        openInterest: 1230000000,
        openInterestChange24h: 5.67,
        longShortRatio: 1.18,
        liquidationHeat: 'low'
    },
    {
        symbol: 'ETHUSDT',
        exchange: 'BingX',
        fundingRate: 0.00012,
        fundingRateAnnualized: 10.51,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 8),
        openInterest: 890000000,
        openInterestChange24h: 4.12,
        longShortRatio: 1.14,
        liquidationHeat: 'low'
    },
    // Other symbols
    {
        symbol: 'LINKUSDT',
        exchange: 'Binance',
        fundingRate: -0.00067,
        fundingRateAnnualized: -58.69,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 890000000,
        openInterestChange24h: -12.34,
        longShortRatio: 0.78,
        liquidationHeat: 'high'
    },
    {
        symbol: 'DOGEUSDT',
        exchange: 'Binance',
        fundingRate: 0.00034,
        fundingRateAnnualized: 29.78,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 1560000000,
        openInterestChange24h: 15.67,
        longShortRatio: 1.45,
        liquidationHeat: 'medium'
    },
    {
        symbol: 'XRPUSDT',
        exchange: 'Binance',
        fundingRate: 0.00008,
        fundingRateAnnualized: 7.01,
        nextFundingTime: new Date(Date.now() + 1000 * 60 * 60 * 2),
        openInterest: 2340000000,
        openInterestChange24h: 1.23,
        longShortRatio: 1.05,
        liquidationHeat: 'low'
    }
];
const demoNews = [
    {
        id: 'news-001',
        title: 'Binance Launches 7 AI Agent Skills for Unified Trading',
        summary: 'Binance introduces AI Agent Skills for real-time market data, order execution, and wallet management through a single unified interface. This enables automated trading bots to access spot market and wallet data seamlessly.',
        source: 'Binance',
        category: 'ai',
        importance: 'critical',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        url: 'https://www.binance.com/news',
        relatedSymbols: [
            'BNB'
        ],
        sentiment: 'bullish'
    },
    {
        id: 'news-002',
        title: 'Bitcoin Breaks $66K Resistance with Strong Volume',
        summary: 'Bitcoin surged past the $66,000 resistance level with significant trading volume, signaling potential continuation of the bullish trend. Market analysts eye $70K as the next target.',
        source: 'CoinDesk',
        category: 'market',
        importance: 'high',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
        relatedSymbols: [
            'BTC'
        ],
        sentiment: 'bullish'
    },
    {
        id: 'news-003',
        title: 'SEC Delays Decision on Ethereum ETF Options',
        summary: 'The U.S. Securities and Exchange Commission has delayed its decision on approving options trading for Ethereum ETFs, pushing the deadline further into Q2 2025.',
        source: 'Reuters',
        category: 'regulation',
        importance: 'high',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
        relatedSymbols: [
            'ETH'
        ],
        sentiment: 'neutral'
    },
    {
        id: 'news-004',
        title: 'Solana Network Upgrade Scheduled for Next Week',
        summary: 'Solana Foundation announces major network upgrade aimed at improving transaction throughput and reducing fees. Expected to go live on mainnet next Tuesday.',
        source: 'Solana Foundation',
        category: 'upgrade',
        importance: 'medium',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
        relatedSymbols: [
            'SOL'
        ],
        sentiment: 'bullish'
    },
    {
        id: 'news-005',
        title: 'HyperLiquid OI Reaches New All-Time High',
        summary: 'Open Interest on HyperLiquid DEX reaches $2.5B, demonstrating growing adoption of the decentralized perpetuals platform.',
        source: 'HyperLiquid',
        category: 'market',
        importance: 'medium',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10),
        relatedSymbols: [
            'HYPE'
        ],
        sentiment: 'bullish'
    },
    {
        id: 'news-006',
        title: 'Bybit Integrates New AI-Powered Risk Management',
        summary: 'Bybit launches AI-powered risk management system for institutional clients, featuring real-time position monitoring and automated stop-loss adjustments.',
        source: 'Bybit',
        category: 'ai',
        importance: 'medium',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
        sentiment: 'bullish'
    },
    {
        id: 'news-007',
        title: 'LINK Token Unlock: 18M Tokens Released',
        summary: 'Chainlink token unlock event scheduled for tomorrow will release 18 million LINK tokens into circulation, representing approximately 2.5% of supply.',
        source: 'Chainlink',
        category: 'unlock',
        importance: 'high',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
        relatedSymbols: [
            'LINK'
        ],
        sentiment: 'bearish'
    },
    {
        id: 'news-008',
        title: 'DOGE Whales Accumulate: $500M in 24h',
        summary: 'Large wallet addresses holding over 10M DOGE have accumulated over $500M worth of tokens in the past 24 hours, according to on-chain analytics.',
        source: 'Whale Alert',
        category: 'market',
        importance: 'medium',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 20),
        relatedSymbols: [
            'DOGE'
        ],
        sentiment: 'bullish'
    }
];
const demoCalendarEvents = [
    {
        id: 'event-001',
        title: 'BTC/USDT Futures Expiry',
        description: 'Monthly BTC futures contract expiry on CME',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
        category: 'funding',
        importance: 'high',
        relatedSymbols: [
            'BTC'
        ]
    },
    {
        id: 'event-002',
        title: 'ETH Staking Withdrawal Queue Reset',
        description: 'Ethereum staking withdrawal queue processing',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 6),
        category: 'upgrade',
        importance: 'medium',
        relatedSymbols: [
            'ETH'
        ]
    },
    {
        id: 'event-003',
        title: 'SOL Network Upgrade v1.18',
        description: 'Major Solana network upgrade with performance improvements',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
        category: 'upgrade',
        importance: 'high',
        relatedSymbols: [
            'SOL'
        ]
    },
    {
        id: 'event-004',
        title: 'LINK Token Unlock',
        description: '18M LINK tokens unlock (2.5% supply)',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 12),
        category: 'unlock',
        importance: 'high',
        relatedSymbols: [
            'LINK'
        ]
    },
    {
        id: 'event-005',
        title: 'FOMC Meeting',
        description: 'Federal Reserve interest rate decision',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
        category: 'economic',
        importance: 'critical'
    },
    {
        id: 'event-006',
        title: 'Binance New Listing Vote',
        description: 'Community vote for next listing',
        eventDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        category: 'listing',
        importance: 'medium'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_3c14754b._.js.map