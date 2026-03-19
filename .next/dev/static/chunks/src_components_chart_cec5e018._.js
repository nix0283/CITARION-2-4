(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/chart/one-click-trading.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OneClickTradingDialog",
    ()=>OneClickTradingDialog,
    "useOneClickTrading",
    ()=>useOneClickTrading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/dialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/switch.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-down.js [app-client] (ecmascript) <export default as TrendingDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const DEFAULT_CONFIG = {
    enabled: false,
    defaultQuantity: 0.001,
    defaultType: "MARKET",
    slippageTolerance: 0.5,
    showConfirmation: true,
    quickSizes: [
        1,
        5,
        10,
        25,
        50,
        100
    ],
    defaultStopLossPercent: 2,
    defaultTakeProfitPercent: 4
};
function OneClickTradingDialog({ open, onOpenChange, params, onConfirm, currentPrice, balance, config: userConfig }) {
    _s();
    // Memoize config to prevent recreating on every render
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "OneClickTradingDialog.useMemo[config]": ()=>({
                ...DEFAULT_CONFIG,
                ...userConfig
            })
    }["OneClickTradingDialog.useMemo[config]"], [
        userConfig
    ]);
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(params?.quantity || config.defaultQuantity);
    const [orderType, setOrderType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(params?.type || config.defaultType);
    const [limitPrice, setLimitPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(params?.price || currentPrice);
    const [stopLoss, setStopLoss] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [takeProfit, setTakeProfit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [reduceOnly, setReduceOnly] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OneClickTradingDialog.useEffect": ()=>{
            if (params) {
                setQuantity(params.quantity);
                setOrderType(params.type);
                setLimitPrice(params.price);
                setStopLoss(params.stopLoss);
                setTakeProfit(params.takeProfit);
                setReduceOnly(params.reduceOnly || false);
            }
        }
    }["OneClickTradingDialog.useEffect"], [
        params
    ]);
    const handleQuickSize = (percent)=>{
        const qty = balance * (percent / 100) / currentPrice;
        setQuantity(parseFloat(qty.toFixed(8)));
    };
    const handleConfirm = async ()=>{
        if (!params) return;
        setIsSubmitting(true);
        try {
            await onConfirm({
                ...params,
                quantity,
                type: orderType,
                price: orderType === "LIMIT" ? limitPrice : currentPrice,
                stopLoss,
                takeProfit,
                reduceOnly
            });
            onOpenChange(false);
        } catch (error) {
            console.error("One-click trade failed:", error);
        } finally{
            setIsSubmitting(false);
        }
    };
    const estimatedTotal = quantity * (orderType === "LIMIT" ? limitPrice : currentPrice);
    const isBuy = params?.side === "BUY";
    // Calculate suggested SL/TP
    const suggestedSL = isBuy ? currentPrice * (1 - (config.defaultStopLossPercent || 2) / 100) : currentPrice * (1 + (config.defaultStopLossPercent || 2) / 100);
    const suggestedTP = isBuy ? currentPrice * (1 + (config.defaultTakeProfitPercent || 4) / 100) : currentPrice * (1 - (config.defaultTakeProfitPercent || 4) / 100);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onOpenChange: onOpenChange,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "sm:max-w-md",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                            className: "flex items-center gap-2",
                            children: [
                                isBuy ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                    className: "h-5 w-5 text-green-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 154,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"], {
                                    className: "h-5 w-5 text-red-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this),
                                "One-Click ",
                                params?.side || "Trade"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 152,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DialogDescription"], {
                            children: [
                                params?.symbol,
                                " @ $",
                                params?.price.toFixed(2)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    children: "Quick Size"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: config.quickSizes.map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            size: "sm",
                                            onClick: ()=>handleQuickSize(size),
                                            className: "text-xs",
                                            children: [
                                                size,
                                                "%"
                                            ]
                                        }, size, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 171,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 169,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "quantity",
                                    children: "Quantity"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 186,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "quantity",
                                    type: "number",
                                    step: "0.00000001",
                                    value: quantity,
                                    onChange: (e)=>setQuantity(parseFloat(e.target.value) || 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 187,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 185,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    children: "Order Type"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
                                    value: orderType,
                                    onValueChange: (v)=>setOrderType(v),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                                                fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                                lineNumber: 201,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 200,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: "MARKET",
                                                    children: "Market"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: "LIMIT",
                                                    children: "Limit"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 203,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 197,
                            columnNumber: 11
                        }, this),
                        orderType === "LIMIT" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "limitPrice",
                                    children: "Limit Price"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 213,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "limitPrice",
                                    type: "number",
                                    step: "0.01",
                                    value: limitPrice,
                                    onChange: (e)=>setLimitPrice(parseFloat(e.target.value) || 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 214,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 212,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                            htmlFor: "stopLoss",
                                            children: "Stop Loss"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 227,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            className: "text-xs h-6",
                                            onClick: ()=>setStopLoss(suggestedSL),
                                            children: [
                                                "Use suggested (",
                                                suggestedSL.toFixed(2),
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "stopLoss",
                                    type: "number",
                                    step: "0.01",
                                    value: stopLoss || "",
                                    onChange: (e)=>setStopLoss(parseFloat(e.target.value) || undefined),
                                    placeholder: "Optional"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 237,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 225,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                            htmlFor: "takeProfit",
                                            children: "Take Profit"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 250,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            className: "text-xs h-6",
                                            onClick: ()=>setTakeProfit(suggestedTP),
                                            children: [
                                                "Use suggested (",
                                                suggestedTP.toFixed(2),
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 251,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 249,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                    id: "takeProfit",
                                    type: "number",
                                    step: "0.01",
                                    value: takeProfit || "",
                                    onChange: (e)=>setTakeProfit(parseFloat(e.target.value) || undefined),
                                    placeholder: "Optional"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 260,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 248,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: "reduceOnly",
                                    children: "Reduce Only"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 272,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Switch"], {
                                    id: "reduceOnly",
                                    checked: reduceOnly,
                                    onCheckedChange: setReduceOnly
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 273,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 271,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-muted/50 rounded-lg p-3 space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: "Estimated Total"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 283,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium",
                                            children: [
                                                "$",
                                                estimatedTotal.toFixed(2)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 284,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 282,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: "Balance"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 287,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                "$",
                                                balance.toFixed(2)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 288,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 286,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: "After Trade"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 291,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("font-medium", isBuy ? "text-red-500" : "text-green-500"),
                                            children: [
                                                "$",
                                                (balance - (isBuy ? estimatedTotal : -estimatedTotal)).toFixed(2)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 292,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 290,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 281,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    className: "flex-1",
                                    onClick: ()=>onOpenChange(false),
                                    disabled: isSubmitting,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 303,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex-1", isBuy ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"),
                                    onClick: handleConfirm,
                                    disabled: isSubmitting || quantity <= 0,
                                    children: [
                                        isSubmitting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "h-4 w-4 animate-spin mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 320,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                            className: "h-4 w-4 mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                            lineNumber: 322,
                                            columnNumber: 17
                                        }, this),
                                        isBuy ? "Buy" : "Sell",
                                        " ",
                                        params?.symbol
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                                    lineNumber: 311,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/chart/one-click-trading.tsx",
                            lineNumber: 302,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/chart/one-click-trading.tsx",
                    lineNumber: 165,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/chart/one-click-trading.tsx",
            lineNumber: 150,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/chart/one-click-trading.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_s(OneClickTradingDialog, "ESk62CFM0AbhE5K9PV7xAweEflw=");
_c = OneClickTradingDialog;
function useOneClickTrading(chart, candleSeries, config) {
    _s1();
    const [dialogOpen, setDialogOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tradeParams, setTradeParams] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const currentPriceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useOneClickTrading.useEffect": ()=>{
            if (!chart || !candleSeries || !config.enabled) return;
            const handleClick = {
                "useOneClickTrading.useEffect.handleClick": (param)=>{
                    if (!param.point || !param.time) return;
                    const price = param.point.y;
                    currentPriceRef.current = price;
                    // Determine suggested side based on click position relative to current price
                    const candleData = param.seriesData.get(candleSeries);
                    const currentCandlePrice = candleData && "close" in candleData ? candleData.close : price;
                    const suggestedSide = price < currentCandlePrice ? "BUY" : "SELL";
                    setTradeParams({
                        symbol: "BTCUSDT",
                        side: suggestedSide,
                        price: price,
                        quantity: config.defaultQuantity,
                        type: config.defaultType
                    });
                    setDialogOpen(true);
                }
            }["useOneClickTrading.useEffect.handleClick"];
            chart.subscribeClick(handleClick);
            return ({
                "useOneClickTrading.useEffect": ()=>{
                    chart.unsubscribeClick(handleClick);
                }
            })["useOneClickTrading.useEffect"];
        }
    }["useOneClickTrading.useEffect"], [
        chart,
        candleSeries,
        config
    ]);
    return {
        dialogOpen,
        setDialogOpen,
        tradeParams,
        setTradeParams
    };
}
_s1(useOneClickTrading, "bVWp3qvEwHAdwTi//7QJWkape6Q=");
var _c;
__turbopack_context__.k.register(_c, "OneClickTradingDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/chart/order-markers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createOrderMarkerFromTrade",
    ()=>createOrderMarkerFromTrade,
    "getOrderMarkerStats",
    ()=>getOrderMarkerStats,
    "getOrderMarkersForChart",
    ()=>getOrderMarkersForChart,
    "useOrderMarkers",
    ()=>useOrderMarkers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const DEFAULT_CONFIG = {
    showPending: true,
    showFilled: true,
    showCancelled: false,
    showStopOrders: true,
    markerSize: 8
};
function useOrderMarkers(orders, config = {}) {
    _s();
    // Merge config with defaults
    const showPending = config.showPending ?? DEFAULT_CONFIG.showPending;
    const showFilled = config.showFilled ?? DEFAULT_CONFIG.showFilled;
    const showCancelled = config.showCancelled ?? DEFAULT_CONFIG.showCancelled;
    const showStopOrders = config.showStopOrders ?? DEFAULT_CONFIG.showStopOrders;
    const markerSize = config.markerSize ?? DEFAULT_CONFIG.markerSize;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useOrderMarkers.useMemo": ()=>{
            const markers = [];
            for (const order of orders){
                // Skip based on config
                if (!showPending && order.status === "PENDING") continue;
                if (!showFilled && order.status === "FILLED") continue;
                if (!showCancelled && (order.status === "CANCELLED" || order.status === "REJECTED")) continue;
                if (!showStopOrders && (order.type === "STOP" || order.type === "STOP_LIMIT")) continue;
                const isBuy = order.side === "BUY";
                const isFilled = order.status === "FILLED";
                const isPending = order.status === "PENDING";
                const isCancelled = order.status === "CANCELLED" || order.status === "REJECTED";
                // Determine marker color based on status and side
                let color;
                if (isCancelled) {
                    color = "#6b7280"; // Gray for cancelled
                } else if (isFilled) {
                    color = isBuy ? "#26a69a" : "#ef5350"; // Green for filled buy, red for filled sell
                } else if (isPending) {
                    color = isBuy ? "#4caf50" : "#f44336"; // Lighter colors for pending
                } else {
                    color = "#9ca3af";
                }
                // Determine shape based on order type
                let shape;
                if (order.type === "STOP" || order.type === "STOP_LIMIT") {
                    shape = isBuy ? "square" : "square"; // Square for stop orders
                } else if (order.type === "LIMIT") {
                    shape = "circle"; // Circle for limit orders
                } else {
                    shape = isBuy ? "arrowUp" : "arrowDown"; // Arrow for market orders
                }
                // Build marker text
                const priceStr = order.avgPrice?.toFixed(2) || order.price.toFixed(2);
                const qtyStr = order.filledQuantity ? `${order.filledQuantity.toFixed(4)}/${order.quantity.toFixed(4)}` : order.quantity.toFixed(4);
                let text = `${order.side} ${qtyStr}`;
                if (order.type !== "MARKET") {
                    text += ` @ ${priceStr}`;
                }
                if (order.stopPrice) {
                    text += ` Stop: ${order.stopPrice.toFixed(2)}`;
                }
                if (order.reduceOnly) {
                    text += " (RO)";
                }
                markers.push({
                    time: Math.floor(order.createdAt / 1000),
                    position: isBuy ? "belowBar" : "aboveBar",
                    color,
                    shape,
                    text,
                    size: markerSize,
                    orderId: order.id,
                    order
                });
                // Add separate marker for stop price if exists
                if (order.stopPrice && showStopOrders) {
                    markers.push({
                        time: Math.floor(order.createdAt / 1000),
                        position: isBuy ? "aboveBar" : "belowBar",
                        color: "#ff9800",
                        shape: "circle",
                        text: `Stop @ ${order.stopPrice.toFixed(2)}`,
                        size: markerSize - 2,
                        orderId: `${order.id}-stop`,
                        order
                    });
                }
            }
            // Sort by time
            return markers.sort({
                "useOrderMarkers.useMemo": (a, b)=>a.time - b.time
            }["useOrderMarkers.useMemo"]);
        }
    }["useOrderMarkers.useMemo"], [
        orders,
        showPending,
        showFilled,
        showCancelled,
        showStopOrders,
        markerSize
    ]);
}
_s(useOrderMarkers, "nwk+m61qLgjDVUp4IGV/072DDN4=");
function getOrderMarkersForChart(orders, config = {}) {
    const cfg = {
        ...DEFAULT_CONFIG,
        ...config
    };
    const markers = [];
    for (const order of orders){
        if (!cfg.showPending && order.status === "PENDING") continue;
        if (!cfg.showFilled && order.status === "FILLED") continue;
        if (!cfg.showCancelled && (order.status === "CANCELLED" || order.status === "REJECTED")) continue;
        if (!cfg.showStopOrders && (order.type === "STOP" || order.type === "STOP_LIMIT")) continue;
        const isBuy = order.side === "BUY";
        const isFilled = order.status === "FILLED";
        const isPending = order.status === "PENDING";
        const isCancelled = order.status === "CANCELLED" || order.status === "REJECTED";
        let color;
        if (isCancelled) {
            color = "#6b7280";
        } else if (isFilled) {
            color = isBuy ? "#26a69a" : "#ef5350";
        } else if (isPending) {
            color = isBuy ? "#4caf50" : "#f44336";
        } else {
            color = "#9ca3af";
        }
        let shape;
        if (order.type === "STOP" || order.type === "STOP_LIMIT") {
            shape = "square";
        } else if (order.type === "LIMIT") {
            shape = "circle";
        } else {
            shape = isBuy ? "arrowUp" : "arrowDown";
        }
        const priceStr = order.avgPrice?.toFixed(2) || order.price.toFixed(2);
        const qtyStr = order.filledQuantity ? `${order.filledQuantity.toFixed(4)}/${order.quantity.toFixed(4)}` : order.quantity.toFixed(4);
        let text = `${order.side} ${qtyStr}`;
        if (order.type !== "MARKET") {
            text += ` @ ${priceStr}`;
        }
        markers.push({
            time: Math.floor(order.createdAt / 1000),
            position: isBuy ? "belowBar" : "aboveBar",
            color,
            shape,
            text,
            size: cfg.markerSize,
            orderId: order.id,
            order
        });
    }
    return markers.map((m)=>({
            time: m.time,
            position: m.position,
            color: m.color,
            shape: m.shape,
            text: m.text
        }));
}
function createOrderMarkerFromTrade(trade) {
    return {
        id: trade.id,
        time: Math.floor(trade.timestamp / 1000),
        price: trade.price,
        side: trade.side,
        type: trade.type,
        status: "FILLED",
        quantity: trade.quantity,
        filledQuantity: trade.quantity,
        avgPrice: trade.price,
        symbol: trade.symbol,
        createdAt: trade.timestamp
    };
}
function getOrderMarkerStats(orders) {
    const stats = {
        total: orders.length,
        pending: 0,
        filled: 0,
        cancelled: 0,
        buyOrders: 0,
        sellOrders: 0,
        totalVolume: 0,
        averageFillPrice: 0
    };
    let totalFillPrice = 0;
    let fillCount = 0;
    for (const order of orders){
        stats.total++;
        if (order.status === "PENDING") stats.pending++;
        else if (order.status === "FILLED") {
            stats.filled++;
            if (order.avgPrice) {
                totalFillPrice += order.avgPrice * (order.filledQuantity || order.quantity);
                fillCount += order.filledQuantity || order.quantity;
            }
        } else if (order.status === "CANCELLED" || order.status === "REJECTED") stats.cancelled++;
        if (order.side === "BUY") stats.buyOrders++;
        else stats.sellOrders++;
        stats.totalVolume += order.quantity * order.price;
    }
    stats.averageFillPrice = fillCount > 0 ? totalFillPrice / fillCount : 0;
    return stats;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/chart/candlestick-patterns-panel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CandlestickPatternsPanel",
    ()=>CandlestickPatternsPanel,
    "createPatternMarkers",
    ()=>createPatternMarkers,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/switch.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/scroll-area.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/collapsible.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/tooltip.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-down.js [app-client] (ecmascript) <export default as TrendingDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$candlestick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CandlestickChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-candlestick.js [app-client] (ecmascript) <export default as CandlestickChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.js [app-client] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$wolfbot$2f$candlestick$2d$patterns$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/wolfbot/candlestick-patterns.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
// Pattern type configuration
const PATTERN_CONFIG = {
    bullish: {
        color: '#26A69A',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
        label: 'Бычий'
    },
    bearish: {
        color: '#EF5350',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"],
        label: 'Медвежий'
    },
    neutral: {
        color: '#FFD700',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"],
        label: 'Нейтральный'
    },
    continuation: {
        color: '#2962FF',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
        label: 'Продолжение'
    }
};
function CandlestickPatternsPanel({ candles, onPatternsDetected, onMarkersChange, showMarkers = true, minConfidence = 0.5 }) {
    _s();
    const [isExpanded, setIsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showAllPatterns, setShowAllPatterns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [filterType, setFilterType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    // Scan for patterns
    const scanResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CandlestickPatternsPanel.useMemo[scanResult]": ()=>{
            if (!candles || candles.length < 3) {
                return {
                    patterns: [],
                    strongestPattern: null,
                    overallSignal: 'hold',
                    confidence: 0
                };
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$wolfbot$2f$candlestick$2d$patterns$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scanCandlestickPatterns"])(candles);
        }
    }["CandlestickPatternsPanel.useMemo[scanResult]"], [
        candles
    ]);
    // Filter patterns by type and confidence
    const filteredPatterns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CandlestickPatternsPanel.useMemo[filteredPatterns]": ()=>{
            let patterns = scanResult.patterns;
            // Filter by confidence
            patterns = patterns.filter({
                "CandlestickPatternsPanel.useMemo[filteredPatterns]": (p)=>p.confidence >= minConfidence
            }["CandlestickPatternsPanel.useMemo[filteredPatterns]"]);
            // Filter by type
            if (filterType !== 'all') {
                patterns = patterns.filter({
                    "CandlestickPatternsPanel.useMemo[filteredPatterns]": (p)=>p.type === filterType
                }["CandlestickPatternsPanel.useMemo[filteredPatterns]"]);
            }
            // Sort by confidence
            patterns = [
                ...patterns
            ].sort({
                "CandlestickPatternsPanel.useMemo[filteredPatterns]": (a, b)=>b.confidence - a.confidence
            }["CandlestickPatternsPanel.useMemo[filteredPatterns]"]);
            // Limit display
            if (!showAllPatterns) {
                patterns = patterns.slice(0, 10);
            }
            return patterns;
        }
    }["CandlestickPatternsPanel.useMemo[filteredPatterns]"], [
        scanResult.patterns,
        filterType,
        minConfidence,
        showAllPatterns
    ]);
    // Generate chart markers
    const markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CandlestickPatternsPanel.useMemo[markers]": ()=>{
            if (!showMarkers || candles.length === 0) return [];
            const lastCandle = candles[candles.length - 1];
            const markerPatterns = scanResult.patterns.filter({
                "CandlestickPatternsPanel.useMemo[markers].markerPatterns": (p)=>p.confidence >= minConfidence
            }["CandlestickPatternsPanel.useMemo[markers].markerPatterns"]).slice(0, 5); // Limit markers
            return markerPatterns.map({
                "CandlestickPatternsPanel.useMemo[markers]": (pattern, idx)=>({
                        time: lastCandle.time,
                        position: pattern.type === 'bullish' ? 'belowBar' : 'aboveBar',
                        color: PATTERN_CONFIG[pattern.type].color,
                        shape: pattern.type === 'bullish' ? 'arrowUp' : pattern.type === 'bearish' ? 'arrowDown' : 'circle',
                        text: pattern.name.substring(0, 3),
                        pattern
                    })
            }["CandlestickPatternsPanel.useMemo[markers]"]);
        }
    }["CandlestickPatternsPanel.useMemo[markers]"], [
        showMarkers,
        candles,
        scanResult.patterns,
        minConfidence
    ]);
    // Notify parent of patterns and markers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CandlestickPatternsPanel.useCallback": ()=>{
            onPatternsDetected?.(scanResult);
            onMarkersChange?.(markers);
        }
    }["CandlestickPatternsPanel.useCallback"], [
        scanResult,
        markers,
        onPatternsDetected,
        onMarkersChange
    ]);
    // Pattern counts
    const patternCounts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CandlestickPatternsPanel.useMemo[patternCounts]": ()=>{
            const counts = {
                bullish: 0,
                bearish: 0,
                neutral: 0,
                continuation: 0
            };
            scanResult.patterns.forEach({
                "CandlestickPatternsPanel.useMemo[patternCounts]": (p)=>{
                    counts[p.type]++;
                }
            }["CandlestickPatternsPanel.useMemo[patternCounts]"]);
            return counts;
        }
    }["CandlestickPatternsPanel.useMemo[patternCounts]"], [
        scanResult.patterns
    ]);
    // Signal icon
    const SignalIcon = scanResult.overallSignal === 'buy' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"] : scanResult.overallSignal === 'sell' ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"];
    const signalColor = scanResult.overallSignal === 'buy' ? 'text-green-500' : scanResult.overallSignal === 'sell' ? 'text-red-500' : 'text-yellow-500';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-card border border-border rounded-lg",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Collapsible"], {
            open: isExpanded,
            onOpenChange: setIsExpanded,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleTrigger"], {
                    asChild: true,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "w-full flex items-center justify-between p-3 hover:bg-accent/50 transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$candlestick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CandlestickChart$3e$__["CandlestickChart"], {
                                        className: "h-4 w-4 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-sm",
                                        children: "Свечные паттерны"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 168,
                                        columnNumber: 15
                                    }, this),
                                    scanResult.patterns.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "secondary",
                                        className: "text-xs",
                                        children: scanResult.patterns.length
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 166,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    scanResult.strongestPattern && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipProvider"], {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "outline",
                                                        className: "text-xs",
                                                        style: {
                                                            borderColor: PATTERN_CONFIG[scanResult.strongestPattern.type].color
                                                        },
                                                        children: scanResult.strongestPattern.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                        lineNumber: 180,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: scanResult.strongestPattern.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 189,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: [
                                                                "Уверенность: ",
                                                                (scanResult.strongestPattern.confidence * 100).toFixed(0),
                                                                "%"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 190,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                    lineNumber: 188,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                            lineNumber: 178,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 177,
                                        columnNumber: 17
                                    }, this),
                                    isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                        className: "h-4 w-4 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 198,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: "h-4 w-4 text-muted-foreground"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 200,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 175,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                    lineNumber: 164,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$collapsible$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CollapsibleContent"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-border p-3 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-2 rounded bg-muted/30",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SignalIcon, {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-5 w-5", signalColor)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                lineNumber: 211,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-sm font-medium",
                                                        children: scanResult.overallSignal === 'buy' ? 'Покупать' : scanResult.overallSignal === 'sell' ? 'Продавать' : 'Держать'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                        lineNumber: 213,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-muted-foreground",
                                                        children: [
                                                            "Уверенность: ",
                                                            (scanResult.confidence * 100).toFixed(0),
                                                            "%"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                        lineNumber: 220,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                lineNumber: 212,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 210,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-1",
                                        children: Object.entries(patternCounts).map(([type, count])=>count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                variant: "secondary",
                                                className: "text-xs",
                                                style: {
                                                    backgroundColor: `${PATTERN_CONFIG[type].color}20`
                                                },
                                                children: [
                                                    count,
                                                    " ",
                                                    PATTERN_CONFIG[type].label.toLowerCase().slice(0, 3)
                                                ]
                                            }, type, true, {
                                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                lineNumber: 228,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: filterType === 'all' ? 'default' : 'outline',
                                        size: "sm",
                                        className: "h-7 px-2 text-xs",
                                        onClick: ()=>setFilterType('all'),
                                        children: "Все"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 243,
                                        columnNumber: 15
                                    }, this),
                                    [
                                        'bullish',
                                        'bearish',
                                        'neutral'
                                    ].map((type)=>{
                                        const IconComponent = PATTERN_CONFIG[type].icon;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: filterType === type ? 'default' : 'outline',
                                            size: "sm",
                                            className: "h-7 px-2 text-xs",
                                            onClick: ()=>setFilterType(type),
                                            style: filterType === type ? {
                                                backgroundColor: PATTERN_CONFIG[type].color
                                            } : {},
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                                    className: "h-3 w-3 mr-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                    lineNumber: 262,
                                                    columnNumber: 21
                                                }, this),
                                                PATTERN_CONFIG[type].label
                                            ]
                                        }, type, true, {
                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                            lineNumber: 254,
                                            columnNumber: 19
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 242,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-muted-foreground",
                                        children: "Показывать маркеры"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 271,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Switch"], {
                                        checked: showMarkers,
                                        onCheckedChange: (checked)=>{
                                        // This would need to propagate to parent
                                        },
                                        className: "data-[state=checked]:bg-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 272,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 270,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                className: "max-h-64",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: filteredPatterns.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center text-sm text-muted-foreground py-4",
                                        children: [
                                            "Нет паттернов с уверенность ≥ ",
                                            (minConfidence * 100).toFixed(0),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 285,
                                        columnNumber: 19
                                    }, this) : filteredPatterns.map((pattern, idx)=>{
                                        const config = PATTERN_CONFIG[pattern.type];
                                        const Icon = config.icon;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between p-2 rounded bg-muted/20 hover:bg-muted/30 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-2 h-2 rounded-full",
                                                            style: {
                                                                backgroundColor: config.color
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 299,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                            className: "h-3 w-3",
                                                            style: {
                                                                color: config.color
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 303,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm font-medium",
                                                                    children: pattern.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                                    lineNumber: 305,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-xs text-muted-foreground",
                                                                    children: pattern.description
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                                    lineNumber: 306,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 304,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                    lineNumber: 298,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "outline",
                                                            className: "text-xs",
                                                            style: {
                                                                borderColor: config.color,
                                                                color: config.color
                                                            },
                                                            children: [
                                                                (pattern.confidence * 100).toFixed(0),
                                                                "%"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 312,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                            variant: "secondary",
                                                            className: "text-xs",
                                                            children: [
                                                                pattern.candles,
                                                                " св."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                            lineNumber: 319,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                                    lineNumber: 311,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, `${pattern.name}-${idx}`, true, {
                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                            lineNumber: 294,
                                            columnNumber: 23
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                    lineNumber: 283,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 282,
                                columnNumber: 13
                            }, this),
                            scanResult.patterns.length > 10 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "ghost",
                                size: "sm",
                                className: "w-full h-8 text-xs",
                                onClick: ()=>setShowAllPatterns(!showAllPatterns),
                                children: showAllPatterns ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                            className: "h-3 w-3 mr-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                            lineNumber: 340,
                                            columnNumber: 21
                                        }, this),
                                        "Показать меньше"
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                            className: "h-3 w-3 mr-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                            lineNumber: 345,
                                            columnNumber: 21
                                        }, this),
                                        "Показать все (",
                                        scanResult.patterns.length,
                                        ")"
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 332,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 text-xs text-muted-foreground",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"], {
                                        className: "h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 354,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Мин. уверенность: ",
                                            (minConfidence * 100).toFixed(0),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                        lineNumber: 355,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                                lineNumber: 353,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                        lineNumber: 207,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
                    lineNumber: 206,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
            lineNumber: 163,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/chart/candlestick-patterns-panel.tsx",
        lineNumber: 162,
        columnNumber: 5
    }, this);
}
_s(CandlestickPatternsPanel, "wiZOpP7s9eSxSIi33E83UcXu964=");
_c = CandlestickPatternsPanel;
function createPatternMarkers(candles, patterns, minConfidence = 0.5) {
    if (!candles || candles.length === 0) return [];
    const lastCandle = candles[candles.length - 1];
    const significantPatterns = patterns.filter((p)=>p.confidence >= minConfidence).slice(0, 5);
    return significantPatterns.map((pattern)=>({
            time: lastCandle.time,
            position: pattern.type === 'bullish' ? 'belowBar' : 'aboveBar',
            color: PATTERN_CONFIG[pattern.type].color,
            shape: pattern.type === 'bullish' ? 'arrowUp' : pattern.type === 'bearish' ? 'arrowDown' : 'circle',
            text: pattern.name.substring(0, 3),
            pattern
        }));
}
const __TURBOPACK__default__export__ = CandlestickPatternsPanel;
var _c;
__turbopack_context__.k.register(_c, "CandlestickPatternsPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/chart/price-chart.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PriceChart",
    ()=>PriceChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-down.js [app-client] (ecmascript) <export default as TrendingDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-column.js [app-client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$keyboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Keyboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/keyboard.js [app-client] (ecmascript) <export default as Keyboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mouse-pointer-2.js [app-client] (ecmascript) <export default as MousePointer2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wifi$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wifi.js [app-client] (ecmascript) <export default as Wifi>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wifi-off.js [app-client] (ecmascript) <export default as WifiOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lightweight-charts/dist/lightweight-charts.development.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$indicators$2f$indicators$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/indicators/indicators-panel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indicators/calculator.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$trading$2d$hotkeys$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-trading-hotkeys.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$one$2d$click$2d$trading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/chart/one-click-trading.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$order$2d$markers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/chart/order-markers.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/providers/price-provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$candlestick$2d$patterns$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/chart/candlestick-patterns-panel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$trading$2f$trading$2d$mode$2d$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/trading/trading-mode-switch.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
;
;
;
// Timeframes
const TIMEFRAMES = [
    {
        id: "1m",
        label: "1m",
        seconds: 60
    },
    {
        id: "5m",
        label: "5m",
        seconds: 300
    },
    {
        id: "15m",
        label: "15m",
        seconds: 900
    },
    {
        id: "1h",
        label: "1H",
        seconds: 3600
    },
    {
        id: "4h",
        label: "4H",
        seconds: 14400
    },
    {
        id: "1d",
        label: "1D",
        seconds: 86400
    }
];
// Popular symbols
const SYMBOLS = [
    "BTCUSDT",
    "ETHUSDT",
    "SOLUSDT",
    "BNBUSDT",
    "XRPUSDT",
    "DOGEUSDT",
    "ADAUSDT",
    "AVAXUSDT",
    "DOTUSDT",
    "LINKUSDT"
];
// Validate candle data
function isValidCandle(d) {
    return typeof d.time === 'number' && typeof d.open === 'number' && !isNaN(d.open) && typeof d.high === 'number' && !isNaN(d.high) && typeof d.low === 'number' && !isNaN(d.low) && typeof d.close === 'number' && !isNaN(d.close) && typeof d.volume === 'number' && !isNaN(d.volume) && d.high >= d.low && d.high >= Math.max(d.open, d.close) && d.low <= Math.min(d.open, d.close);
}
// Convert candles to volume histogram data with colors
function toVolumeData(data) {
    return data.filter(isValidCandle).map((d)=>({
            time: d.time,
            value: d.volume,
            color: d.close >= d.open ? "rgba(38, 166, 154, 0.5)" : "rgba(239, 83, 80, 0.5)"
        }));
}
// Convert candles to candlestick data
function toCandlestickData(data) {
    return data.filter(isValidCandle).map((d)=>({
            time: d.time,
            open: d.open,
            high: d.high,
            low: d.low,
            close: d.close
        }));
}
// Format time to readable string
function formatTime(time) {
    if (!time) return '-';
    const date = new Date(time * 1000);
    return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
function PriceChart() {
    _s();
    const chartContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const candleSeriesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const volumeSeriesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Store for indicator series - now includes pane index
    const overlaySeriesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const paneSeriesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    // Store price lines for indicators (for RSI levels 70/30)
    const priceLinesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    // Use existing WebSocket connection from PriceProvider
    const { prices, connectionStatus } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"])();
    const [symbol, setSymbol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("BTCUSDT");
    const [timeframe, setTimeframe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("1h");
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isChartReady, setIsChartReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [candles, setCandles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showVolume, setShowVolume] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [currentPrice, setCurrentPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [priceChange, setPriceChange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [activeIndicators, setActiveIndicators] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showIndicatorsPanel, setShowIndicatorsPanel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Real-time connection status - now from PriceProvider WebSocket
    const isRealtimeConnected = connectionStatus === "connected";
    // Tooltip state
    const [tooltip, setTooltip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        time: null,
        open: null,
        high: null,
        low: null,
        close: null,
        volume: null,
        indicators: []
    });
    const [showTooltip, setShowTooltip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tooltipPosition, setTooltipPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    // CIT-043: Hotkeys state
    const [showHotkeysHelp, setShowHotkeysHelp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // CIT-044: Order markers state
    const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showOrderMarkers, setShowOrderMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Use useMemo to prevent recreating config object on every render
    const orderMarkerConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PriceChart.useMemo[orderMarkerConfig]": ()=>({
                showPending: true,
                showFilled: true
            })
    }["PriceChart.useMemo[orderMarkerConfig]"], []);
    const processedMarkers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$order$2d$markers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOrderMarkers"])(orders, orderMarkerConfig);
    // CIT-049: One-click trading state
    const [oneClickEnabled, setOneClickEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [oneClickDialogOpen, setOneClickDialogOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [oneClickParams, setOneClickParams] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Use useMemo to prevent recreating config object on every render
    const oneClickConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PriceChart.useMemo[oneClickConfig]": ()=>({
                enabled: oneClickEnabled,
                defaultQuantity: 0.001,
                defaultType: "MARKET",
                slippageTolerance: 0.5,
                showConfirmation: true,
                quickSizes: [
                    1,
                    5,
                    10,
                    25,
                    50,
                    100
                ]
            })
    }["PriceChart.useMemo[oneClickConfig]"], [
        oneClickEnabled
    ]);
    // Candlestick patterns state
    const [showPatternMarkers, setShowPatternMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [patternMarkers, setPatternMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [patternResult, setPatternResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [minPatternConfidence, setMinPatternConfidence] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0.5);
    // Trading mode state
    const [tradingMode, setTradingMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('manual');
    const [tradingModeConfig, setTradingModeConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Use useMemo for hotkeys config
    const hotkeysConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PriceChart.useMemo[hotkeysConfig]": ()=>({
                enabled: true
            })
    }["PriceChart.useMemo[hotkeysConfig]"], []);
    // CIT-043: Setup hotkeys
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$trading$2d$hotkeys$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTradingHotkeys"])({
        onBuy: {
            "PriceChart.useTradingHotkeys": ()=>{
                if (currentPrice) {
                    setOneClickParams({
                        symbol,
                        side: "BUY",
                        price: currentPrice,
                        quantity: 0.001,
                        type: "MARKET"
                    });
                    setOneClickDialogOpen(true);
                }
            }
        }["PriceChart.useTradingHotkeys"],
        onSell: {
            "PriceChart.useTradingHotkeys": ()=>{
                if (currentPrice) {
                    setOneClickParams({
                        symbol,
                        side: "SELL",
                        price: currentPrice,
                        quantity: 0.001,
                        type: "MARKET"
                    });
                    setOneClickDialogOpen(true);
                }
            }
        }["PriceChart.useTradingHotkeys"],
        onRefresh: {
            "PriceChart.useTradingHotkeys": ()=>handleRefresh()
        }["PriceChart.useTradingHotkeys"],
        config: hotkeysConfig
    });
    // Split indicators into overlay and pane
    const { overlayIndicators, paneIndicators } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PriceChart.useMemo": ()=>{
            const overlay = [];
            const pane = [];
            activeIndicators.filter({
                "PriceChart.useMemo": (i)=>i.visible
            }["PriceChart.useMemo"]).forEach({
                "PriceChart.useMemo": (config)=>{
                    if (config.indicator.overlay) {
                        overlay.push(config);
                    } else {
                        pane.push(config);
                    }
                }
            }["PriceChart.useMemo"]);
            return {
                overlayIndicators: overlay,
                paneIndicators: pane
            };
        }
    }["PriceChart.useMemo"], [
        activeIndicators
    ]);
    const hasPaneIndicators = paneIndicators.length > 0;
    // Track if chart is disposed to prevent updates after disposal
    const isDisposedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Initialize chart ONCE - only re-create on symbol/timeframe change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            if (!chartContainerRef.current) return;
            // Mark as not disposed
            isDisposedRef.current = false;
            const initChart = {
                "PriceChart.useEffect.initChart": ()=>{
                    if (!chartContainerRef.current || isDisposedRef.current) return;
                    const container = chartContainerRef.current;
                    const width = container.clientWidth;
                    const height = container.clientHeight;
                    if (width === 0 || height === 0) {
                        requestAnimationFrame(initChart);
                        return;
                    }
                    // Clean up existing chart first
                    if (chartRef.current) {
                        try {
                            chartRef.current.remove();
                        } catch (e) {
                        // Ignore disposal errors
                        }
                        chartRef.current = null;
                        candleSeriesRef.current = null;
                        volumeSeriesRef.current = null;
                        overlaySeriesRef.current.clear();
                        paneSeriesRef.current.clear();
                        priceLinesRef.current.clear();
                    }
                    // Create chart with panes configuration
                    const chart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createChart"])(container, {
                        width,
                        height,
                        layout: {
                            background: {
                                type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ColorType"].Solid,
                                color: "#131722"
                            },
                            textColor: "#4c525e"
                        },
                        grid: {
                            vertLines: {
                                color: "#1e222d"
                            },
                            horzLines: {
                                color: "#1e222d"
                            }
                        },
                        crosshair: {
                            mode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CrosshairMode"].Normal,
                            vertLine: {
                                color: '#758696',
                                width: 1,
                                style: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                                labelBackgroundColor: '#1e222d'
                            },
                            horzLine: {
                                color: '#758696',
                                width: 1,
                                style: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                                labelBackgroundColor: '#1e222d'
                            }
                        },
                        rightPriceScale: {
                            borderColor: "#2a2e39"
                        },
                        timeScale: {
                            borderColor: "#2a2e39",
                            timeVisible: true
                        },
                        panes: hasPaneIndicators ? [
                            {
                                height: 0.7
                            },
                            {
                                height: 0.3
                            }
                        ] : [
                            {
                                height: 1.0
                            }
                        ],
                        paneSeparator: {
                            color: "#2a2e39",
                            hoverColor: "#4c525e",
                            width: 2
                        },
                        handleScale: {
                            mouseWheel: true,
                            pinch: true,
                            axisPressedMouseMove: true
                        },
                        handleScroll: {
                            mouseWheel: true,
                            pressedMouseMove: true,
                            horzTouchDrag: true,
                            vertTouchDrag: true
                        }
                    });
                    if (isDisposedRef.current) {
                        // Chart was disposed during initialization
                        try {
                            chart.remove();
                        } catch (e) {}
                        return;
                    }
                    chartRef.current = chart;
                    // Create candlestick series in pane 0 (default)
                    const candleSeries = chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CandlestickSeries"], {
                        upColor: "#26a69a",
                        downColor: "#ef5350",
                        borderDownColor: "#ef5350",
                        borderUpColor: "#26a69a",
                        wickDownColor: "#ef5350",
                        wickUpColor: "#26a69a"
                    });
                    candleSeriesRef.current = candleSeries;
                    // Create volume series in pane 0 with its own price scale
                    const volumeSeries = chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HistogramSeries"], {
                        priceFormat: {
                            type: "volume"
                        },
                        priceScaleId: "volume-scale"
                    });
                    volumeSeries.priceScale().applyOptions({
                        scaleMargins: {
                            top: 0.8,
                            bottom: 0
                        }
                    });
                    volumeSeriesRef.current = volumeSeries;
                    // Subscribe to crosshair move for tooltip
                    chart.subscribeCrosshairMove({
                        "PriceChart.useEffect.initChart": (param)=>{
                            if (!param.time || !param.point) {
                                setShowTooltip(false);
                                return;
                            }
                            const candleData = param.seriesData.get(candleSeriesRef.current);
                            const volumeData = param.seriesData.get(volumeSeriesRef.current);
                            if (candleData && 'open' in candleData) {
                                const indicators = [];
                                overlaySeriesRef.current.forEach({
                                    "PriceChart.useEffect.initChart": (seriesArr, id)=>{
                                        seriesArr.forEach({
                                            "PriceChart.useEffect.initChart": (s)=>{
                                                const data = param.seriesData.get(s);
                                                if (data && 'value' in data) {
                                                    const config = activeIndicators.find({
                                                        "PriceChart.useEffect.initChart.config": (i)=>i.id === id
                                                    }["PriceChart.useEffect.initChart.config"]);
                                                    if (config) {
                                                        indicators.push({
                                                            name: config.indicator.name,
                                                            value: data.value,
                                                            color: config.indicator.outputConfig[0]?.color || '#fff'
                                                        });
                                                    }
                                                }
                                            }
                                        }["PriceChart.useEffect.initChart"]);
                                    }
                                }["PriceChart.useEffect.initChart"]);
                                paneSeriesRef.current.forEach({
                                    "PriceChart.useEffect.initChart": (seriesArr, id)=>{
                                        seriesArr.forEach({
                                            "PriceChart.useEffect.initChart": (s, idx)=>{
                                                const data = param.seriesData.get(s);
                                                if (data && 'value' in data) {
                                                    const config = activeIndicators.find({
                                                        "PriceChart.useEffect.initChart.config": (i)=>i.id === id
                                                    }["PriceChart.useEffect.initChart.config"]);
                                                    if (config && config.indicator.outputConfig[idx]) {
                                                        indicators.push({
                                                            name: `${config.indicator.name} (${config.indicator.outputConfig[idx].name})`,
                                                            value: data.value,
                                                            color: config.indicator.outputConfig[idx].color
                                                        });
                                                    }
                                                }
                                            }
                                        }["PriceChart.useEffect.initChart"]);
                                    }
                                }["PriceChart.useEffect.initChart"]);
                                setTooltip({
                                    time: param.time,
                                    open: candleData.open,
                                    high: candleData.high,
                                    low: candleData.low,
                                    close: candleData.close,
                                    volume: volumeData && 'value' in volumeData ? volumeData.value : null,
                                    indicators
                                });
                                setTooltipPosition({
                                    x: param.point.x,
                                    y: param.point.y
                                });
                                setShowTooltip(true);
                            }
                        }
                    }["PriceChart.useEffect.initChart"]);
                    // CIT-049: One-click trading click handler
                    if (oneClickEnabled) {
                        chart.subscribeClick({
                            "PriceChart.useEffect.initChart": (param)=>{
                                if (!param.point || !param.time) return;
                                const price = param.point.y;
                                const suggestedSide = price < (currentPrice || 0) ? "BUY" : "SELL";
                                setOneClickParams({
                                    symbol,
                                    side: suggestedSide,
                                    price: price,
                                    quantity: 0.001,
                                    type: "MARKET"
                                });
                                setOneClickDialogOpen(true);
                            }
                        }["PriceChart.useEffect.initChart"]);
                    }
                    // Chart is ready
                    setIsChartReady(true);
                }
            }["PriceChart.useEffect.initChart"];
            requestAnimationFrame(initChart);
            const handleResize = {
                "PriceChart.useEffect.handleResize": ()=>{
                    if (chartContainerRef.current && chartRef.current && !isDisposedRef.current) {
                        try {
                            chartRef.current.applyOptions({
                                width: chartContainerRef.current.clientWidth,
                                height: chartContainerRef.current.clientHeight
                            });
                        } catch (e) {
                        // Ignore errors if chart is disposed
                        }
                    }
                }
            }["PriceChart.useEffect.handleResize"];
            window.addEventListener("resize", handleResize);
            const resizeObserver = new ResizeObserver(handleResize);
            if (chartContainerRef.current) {
                resizeObserver.observe(chartContainerRef.current);
            }
            return ({
                "PriceChart.useEffect": ()=>{
                    // Mark as disposed first to prevent any further updates
                    isDisposedRef.current = true;
                    setIsChartReady(false);
                    window.removeEventListener("resize", handleResize);
                    resizeObserver.disconnect();
                    if (chartRef.current) {
                        try {
                            chartRef.current.remove();
                        } catch (e) {
                        // Ignore disposal errors
                        }
                        chartRef.current = null;
                        candleSeriesRef.current = null;
                        volumeSeriesRef.current = null;
                        overlaySeriesRef.current.clear();
                        paneSeriesRef.current.clear();
                        priceLinesRef.current.clear();
                    }
                }
            })["PriceChart.useEffect"];
        // Only re-create chart on symbol/timeframe change, not on every price update
        }
    }["PriceChart.useEffect"], [
        symbol,
        timeframe,
        hasPaneIndicators
    ]);
    // Ref to track if initial data was loaded for current symbol/timeframe
    const dataLoadedForRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Fetch data on mount and when symbol/timeframe changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            let cancelled = false;
            // Reset loaded state when symbol/timeframe changes
            dataLoadedForRef.current = null;
            const fetchData = {
                "PriceChart.useEffect.fetchData": async ()=>{
                    setIsLoading(true);
                    setError(null);
                    try {
                        // Fetch OHLCV data - API automatically checks freshness
                        const response = await fetch(`/api/ohlcv?symbol=${symbol}&interval=${timeframe}&limit=500`);
                        if (response.ok) {
                            const data = await response.json();
                            if (data.success && data.ohlcv && data.ohlcv.length > 0) {
                                const ohlcv = data.ohlcv.map({
                                    "PriceChart.useEffect.fetchData.ohlcv": (c)=>({
                                            time: Math.floor(c[0] / 1000),
                                            open: c[1],
                                            high: c[2],
                                            low: c[3],
                                            close: c[4],
                                            volume: c[5]
                                        })
                                }["PriceChart.useEffect.fetchData.ohlcv"]);
                                if (!cancelled) {
                                    // Mark data as loaded for this symbol/timeframe
                                    dataLoadedForRef.current = {
                                        symbol,
                                        timeframe
                                    };
                                    setCandles(ohlcv);
                                    const lastCandle = ohlcv[ohlcv.length - 1];
                                    setCurrentPrice(lastCandle.close);
                                    setPriceChange((lastCandle.close - ohlcv[0].open) / ohlcv[0].open * 100);
                                }
                                return;
                            }
                            // API returned error
                            if (!cancelled) {
                                setError(data.error || 'Не удалось загрузить данные');
                                setCandles([]);
                            }
                        } else {
                            if (!cancelled) {
                                setError('Ошибка сервера при загрузке данных');
                                setCandles([]);
                            }
                        }
                    } catch (err) {
                        console.error("Failed to fetch chart data:", err);
                        if (!cancelled) {
                            setError('Не удалось подключиться к серверу');
                            setCandles([]);
                        }
                    } finally{
                        if (!cancelled) {
                            setIsLoading(false);
                        }
                    }
                }
            }["PriceChart.useEffect.fetchData"];
            fetchData();
            return ({
                "PriceChart.useEffect": ()=>{
                    cancelled = true;
                }
            })["PriceChart.useEffect"];
        }
    }["PriceChart.useEffect"], [
        symbol,
        timeframe
    ]);
    // Ref to track last update time for throttling
    const lastUpdateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastPriceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const candlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(candles);
    const firstOpenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Keep candlesRef and firstOpenRef in sync
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            candlesRef.current = candles;
            if (candles.length > 0) {
                firstOpenRef.current = candles[0].open;
            }
        }
    }["PriceChart.useEffect"], [
        candles
    ]);
    // Real-time price updates from existing WebSocket connection (PriceProvider)
    // Uses update() for efficient single-candle updates without full re-render
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            if (isLoading || !symbol || !candleSeriesRef.current || isDisposedRef.current) return;
            // Get the current symbol's price from WebSocket
            const priceData = prices[symbol];
            if (!priceData || !isRealtimeConnected) return;
            const newPrice = priceData.price;
            // Throttle updates to max 4 per second (250ms) for smoother UX
            const now = Date.now();
            if (now - lastUpdateRef.current < 250) return;
            // Skip if price hasn't changed significantly
            const priceDiff = Math.abs(newPrice - lastPriceRef.current);
            const minDiff = newPrice > 100 ? 0.1 : newPrice > 10 ? 0.01 : 0.001;
            if (priceDiff < minDiff) return;
            // Need candles to update
            const currentCandles = candlesRef.current;
            if (currentCandles.length === 0) return;
            // Double-check chart is not disposed before updating
            if (isDisposedRef.current || !chartRef.current) return;
            lastUpdateRef.current = now;
            lastPriceRef.current = newPrice;
            // Update current price display
            setCurrentPrice(newPrice);
            // Update the last candle directly in the chart series using update()
            const lastCandle = currentCandles[currentCandles.length - 1];
            const updatedCandle = {
                time: lastCandle.time,
                open: lastCandle.open,
                high: Math.max(lastCandle.high, newPrice),
                low: Math.min(lastCandle.low, newPrice),
                close: newPrice
            };
            // Use update() for efficient real-time updates (no full re-render)
            try {
                if (!isDisposedRef.current && candleSeriesRef.current) {
                    candleSeriesRef.current.update(updatedCandle);
                    // Update ref for next comparison (don't trigger state update)
                    candlesRef.current = [
                        ...currentCandles.slice(0, -1),
                        {
                            ...lastCandle,
                            close: newPrice,
                            high: Math.max(lastCandle.high, newPrice),
                            low: Math.min(lastCandle.low, newPrice)
                        }
                    ];
                }
            } catch (e) {
            // Ignore update errors
            }
            // Update price change percentage
            if (firstOpenRef.current > 0) {
                setPriceChange((newPrice - firstOpenRef.current) / firstOpenRef.current * 100);
            }
        }
    }["PriceChart.useEffect"], [
        prices,
        symbol,
        isLoading,
        isRealtimeConnected
    ]);
    // Track last candles data to detect actual changes
    const lastCandlesKeyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])("");
    // Update chart data when candles change OR when chart becomes ready
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            if (!chartRef.current || candles.length === 0 || isDisposedRef.current) return;
            // Wait for chart to be ready
            if (!isChartReady) return;
            // Create a key to detect if candles actually changed
            const candlesKey = `${symbol}-${timeframe}-${candles.length}-${candles[0]?.time}-${candles[candles.length - 1]?.time}`;
            // Skip if candles haven't actually changed
            if (lastCandlesKeyRef.current === candlesKey) return;
            lastCandlesKeyRef.current = candlesKey;
            const candleData = toCandlestickData(candles);
            const volumeData = toVolumeData(candles);
            if (candleData.length === 0) return;
            console.log('[PriceChart] Setting chart data:', {
                candlesCount: candles.length,
                candleDataCount: candleData.length,
                symbol,
                timeframe,
                firstCandle: new Date(candles[0].time * 1000).toISOString(),
                lastCandle: new Date(candles[candles.length - 1].time * 1000).toISOString()
            });
            // Update candlestick data
            if (candleSeriesRef.current && !isDisposedRef.current) {
                try {
                    candleSeriesRef.current.setData(candleData);
                    // CIT-044: Set order markers on candlestick series
                    if (showOrderMarkers && processedMarkers.length > 0 && 'setMarkers' in candleSeriesRef.current) {
                        candleSeriesRef.current.setMarkers(processedMarkers.map({
                            "PriceChart.useEffect": (m)=>({
                                    time: m.time,
                                    position: m.position,
                                    color: m.color,
                                    shape: m.shape,
                                    text: m.text
                                })
                        }["PriceChart.useEffect"]));
                    }
                } catch (e) {
                    console.error('[PriceChart] Error setting candle data:', e);
                }
            }
            // Update volume data
            if (volumeSeriesRef.current && !isDisposedRef.current) {
                try {
                    if (showVolume) {
                        volumeSeriesRef.current.setData(volumeData);
                    } else {
                        volumeSeriesRef.current.setData([]);
                    }
                } catch (e) {
                    console.error('[PriceChart] Error setting volume data:', e);
                }
            }
            // Fit content
            if (!isDisposedRef.current && chartRef.current) {
                try {
                    chartRef.current.timeScale().fitContent();
                } catch (e) {
                // Ignore errors if chart is disposed
                }
            }
        }
    }["PriceChart.useEffect"], [
        candles,
        showVolume,
        isChartReady,
        processedMarkers,
        showOrderMarkers,
        symbol,
        timeframe
    ]);
    // Render overlay indicators on main chart (pane 0)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            if (!chartRef.current || !isChartReady || !candles || candles.length === 0 || isDisposedRef.current) return;
            const chart = chartRef.current;
            const validCandles = candles.filter({
                "PriceChart.useEffect.validCandles": (c)=>c && typeof c.time !== 'undefined' && typeof c.open === 'number' && !isNaN(c.open) && typeof c.high === 'number' && !isNaN(c.high) && typeof c.low === 'number' && !isNaN(c.low) && typeof c.close === 'number' && !isNaN(c.close)
            }["PriceChart.useEffect.validCandles"]);
            if (validCandles.length === 0) return;
            const activeIndicatorIds = new Set(overlayIndicators.map({
                "PriceChart.useEffect": (c)=>c.id
            }["PriceChart.useEffect"]));
            overlaySeriesRef.current.forEach({
                "PriceChart.useEffect": (series, id)=>{
                    if (!activeIndicatorIds.has(id)) {
                        series.forEach({
                            "PriceChart.useEffect": (s)=>{
                                try {
                                    if (!isDisposedRef.current) {
                                        chart.removeSeries(s);
                                    }
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                        overlaySeriesRef.current.delete(id);
                    }
                }
            }["PriceChart.useEffect"]);
            if (isDisposedRef.current) return;
            overlayIndicators.forEach({
                "PriceChart.useEffect": (config)=>{
                    if (overlaySeriesRef.current.has(config.id) || isDisposedRef.current) {
                        return;
                    }
                    let result;
                    try {
                        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateIndicator"])(config.indicator, validCandles, config.inputs);
                    } catch (e) {
                        return;
                    }
                    if (!result || isDisposedRef.current) return;
                    const series = [];
                    if (result.lines && Array.isArray(result.lines)) {
                        result.lines.forEach({
                            "PriceChart.useEffect": (line)=>{
                                if (!line || !line.data || !Array.isArray(line.data) || line.data.length === 0 || isDisposedRef.current) return;
                                try {
                                    const lineSeries = chart.addLineSeries({
                                        color: line.color || '#2962FF',
                                        lineWidth: 1,
                                        priceLineVisible: false,
                                        lastValueVisible: false
                                    });
                                    lineSeries.setData(line.data);
                                    series.push(lineSeries);
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                    }
                    if (result.histograms && Array.isArray(result.histograms)) {
                        result.histograms.forEach({
                            "PriceChart.useEffect": (hist)=>{
                                if (!hist || !hist.data || !Array.isArray(hist.data) || hist.data.length === 0) return;
                                try {
                                    const histSeries = chart.addHistogramSeries({
                                        priceLineVisible: false,
                                        lastValueVisible: false
                                    });
                                    histSeries.setData(hist.data);
                                    series.push(histSeries);
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                    }
                    if (series.length > 0) {
                        overlaySeriesRef.current.set(config.id, series);
                    }
                }
            }["PriceChart.useEffect"]);
        }
    }["PriceChart.useEffect"], [
        candles,
        overlayIndicators,
        isChartReady
    ]);
    // Render pane indicators (oscillators) in pane 1 with price levels
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PriceChart.useEffect": ()=>{
            if (!chartRef.current || !isChartReady || !candles || candles.length === 0 || !hasPaneIndicators) return;
            const chart = chartRef.current;
            const validCandles = candles.filter({
                "PriceChart.useEffect.validCandles": (c)=>c && typeof c.time !== 'undefined' && typeof c.open === 'number' && !isNaN(c.open) && typeof c.high === 'number' && !isNaN(c.high) && typeof c.low === 'number' && !isNaN(c.low) && typeof c.close === 'number' && !isNaN(c.close)
            }["PriceChart.useEffect.validCandles"]);
            if (validCandles.length === 0) return;
            const activePaneIndicatorIds = new Set(paneIndicators.map({
                "PriceChart.useEffect": (c)=>c.id
            }["PriceChart.useEffect"]));
            priceLinesRef.current.forEach({
                "PriceChart.useEffect": (lines, id)=>{
                    if (!activePaneIndicatorIds.has(id)) {
                        lines.forEach({
                            "PriceChart.useEffect": (line)=>{
                                try {
                                    line.remove();
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                        priceLinesRef.current.delete(id);
                    }
                }
            }["PriceChart.useEffect"]);
            paneSeriesRef.current.forEach({
                "PriceChart.useEffect": (series, id)=>{
                    if (!activePaneIndicatorIds.has(id)) {
                        series.forEach({
                            "PriceChart.useEffect": (s)=>{
                                try {
                                    chart.removeSeries(s);
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                        paneSeriesRef.current.delete(id);
                    }
                }
            }["PriceChart.useEffect"]);
            paneIndicators.forEach({
                "PriceChart.useEffect": (config)=>{
                    if (paneSeriesRef.current.has(config.id)) return;
                    let result;
                    try {
                        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indicators$2f$calculator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateIndicator"])(config.indicator, validCandles, config.inputs);
                    } catch (e) {
                        console.error('Error calculating pane indicator:', config.indicator.id, e);
                        return;
                    }
                    if (!result) return;
                    const series = [];
                    const paneIndex = 1;
                    const priceScaleId = `pane-scale-${config.id}`;
                    if (result.lines && Array.isArray(result.lines)) {
                        result.lines.forEach({
                            "PriceChart.useEffect": (line, idx)=>{
                                if (!line || !line.data || !Array.isArray(line.data) || line.data.length === 0) return;
                                try {
                                    const lineSeries = chart.addLineSeries({
                                        color: line.color || '#2962FF',
                                        lineWidth: 1,
                                        priceLineVisible: true,
                                        lastValueVisible: true,
                                        priceScaleId: priceScaleId
                                    }, paneIndex);
                                    lineSeries.setData(line.data);
                                    series.push(lineSeries);
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                    }
                    if (result.histograms && Array.isArray(result.histograms)) {
                        result.histograms.forEach({
                            "PriceChart.useEffect": (hist)=>{
                                if (!hist || !hist.data || !Array.isArray(hist.data) || hist.data.length === 0) return;
                                try {
                                    const histSeries = chart.addHistogramSeries({
                                        priceLineVisible: false,
                                        lastValueVisible: false,
                                        priceScaleId: priceScaleId
                                    }, paneIndex);
                                    histSeries.setData(hist.data);
                                    series.push(histSeries);
                                } catch (e) {}
                            }
                        }["PriceChart.useEffect"]);
                    }
                    if (series.length > 0) {
                        paneSeriesRef.current.set(config.id, series);
                        if (config.indicator.id === 'rsi') {
                            chart.priceScale(priceScaleId).applyOptions({
                                autoScale: false,
                                scaleMargins: {
                                    top: 0.1,
                                    bottom: 0.1
                                }
                            });
                            const priceLines = [];
                            const mainSeries = series[0];
                            if (mainSeries && 'createPriceLine' in mainSeries) {
                                const overboughtLine = mainSeries.createPriceLine({
                                    price: 70,
                                    color: 'rgba(239, 83, 80, 0.5)',
                                    lineWidth: 1,
                                    lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                                    axisLabelVisible: true,
                                    title: 'Overbought'
                                });
                                priceLines.push(overboughtLine);
                                const oversoldLine = mainSeries.createPriceLine({
                                    price: 30,
                                    color: 'rgba(38, 166, 154, 0.5)',
                                    lineWidth: 1,
                                    lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                                    axisLabelVisible: true,
                                    title: 'Oversold'
                                });
                                priceLines.push(oversoldLine);
                                const middleLine = mainSeries.createPriceLine({
                                    price: 50,
                                    color: 'rgba(255, 255, 255, 0.2)',
                                    lineWidth: 1,
                                    lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dotted,
                                    axisLabelVisible: false,
                                    title: ''
                                });
                                priceLines.push(middleLine);
                            }
                            priceLinesRef.current.set(config.id, priceLines);
                        }
                        if (config.indicator.id === 'macd') {
                            const mainSeries = series[0];
                            if (mainSeries && 'createPriceLine' in mainSeries) {
                                const zeroLine = mainSeries.createPriceLine({
                                    price: 0,
                                    color: 'rgba(255, 255, 255, 0.3)',
                                    lineWidth: 1,
                                    lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineStyle"].Dotted,
                                    axisLabelVisible: false,
                                    title: ''
                                });
                                priceLinesRef.current.set(config.id, [
                                    zeroLine
                                ]);
                            }
                        }
                    }
                }
            }["PriceChart.useEffect"]);
        }
    }["PriceChart.useEffect"], [
        candles,
        paneIndicators,
        hasPaneIndicators,
        isChartReady
    ]);
    const formatPrice = (price)=>{
        if (price >= 1000) {
            return `$${price.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })}`;
        }
        return `$${price.toFixed(4)}`;
    };
    const handleRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PriceChart.useCallback[handleRefresh]": async ()=>{
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(`/api/ohlcv?symbol=${symbol}&interval=${timeframe}&limit=500&forceFetch=true`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.ohlcv && data.ohlcv.length > 0) {
                        const ohlcv = data.ohlcv.map({
                            "PriceChart.useCallback[handleRefresh].ohlcv": (c)=>({
                                    time: Math.floor(c[0] / 1000),
                                    open: c[1],
                                    high: c[2],
                                    low: c[3],
                                    close: c[4],
                                    volume: c[5]
                                })
                        }["PriceChart.useCallback[handleRefresh].ohlcv"]);
                        setCandles(ohlcv);
                        const lastCandle = ohlcv[ohlcv.length - 1];
                        setCurrentPrice(lastCandle.close);
                        setPriceChange((lastCandle.close - ohlcv[0].open) / ohlcv[0].open * 100);
                    } else {
                        setError(data.error || 'Не удалось загрузить данные');
                        setCandles([]);
                    }
                } else {
                    setError('Ошибка сервера при загрузке данных');
                }
            } catch (err) {
                console.error("Failed to refresh chart data:", err);
                setError('Не удалось подключиться к серверу');
            } finally{
                setIsLoading(false);
            }
        }
    }["PriceChart.useCallback[handleRefresh]"], [
        symbol,
        timeframe
    ]);
    const handleIndicatorsChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PriceChart.useCallback[handleIndicatorsChange]": (indicators)=>{
            setActiveIndicators(indicators);
        }
    }["PriceChart.useCallback[handleIndicatorsChange]"], []);
    // CIT-049: Handle one-click trade confirmation
    const handleOneClickTradeConfirm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PriceChart.useCallback[handleOneClickTradeConfirm]": async (params)=>{
            console.log("One-click trade:", params);
            // In real implementation, this would call the trading API
            // For demo, we just add to orders
            const newOrder = {
                id: `order-${Date.now()}`,
                time: Math.floor(Date.now() / 1000),
                price: params.price,
                side: params.side,
                type: params.type,
                status: "FILLED",
                quantity: params.quantity,
                filledQuantity: params.quantity,
                avgPrice: params.price,
                symbol: params.symbol,
                createdAt: Date.now()
            };
            setOrders({
                "PriceChart.useCallback[handleOneClickTradeConfirm]": (prev)=>[
                        ...prev,
                        newOrder
                    ]
            }["PriceChart.useCallback[handleOneClickTradeConfirm]"]);
        }
    }["PriceChart.useCallback[handleOneClickTradeConfirm]"], []);
    // Build legend items
    const legendItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PriceChart.useMemo[legendItems]": ()=>{
            const items = [];
            if (showVolume) {
                items.push({
                    color: '#26a69a',
                    label: 'Volume'
                });
            }
            activeIndicators.filter({
                "PriceChart.useMemo[legendItems]": (i)=>i.visible
            }["PriceChart.useMemo[legendItems]"]).forEach({
                "PriceChart.useMemo[legendItems]": (config)=>{
                    config.indicator.outputConfig.forEach({
                        "PriceChart.useMemo[legendItems]": (output)=>{
                            items.push({
                                color: output.color,
                                label: `${config.indicator.name} (${output.name})`
                            });
                        }
                    }["PriceChart.useMemo[legendItems]"]);
                }
            }["PriceChart.useMemo[legendItems]"]);
            return items;
        }
    }["PriceChart.useMemo[legendItems]"], [
        activeIndicators,
        showVolume
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-full flex",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between p-3 border-b border-border bg-card/50",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
                                        value: symbol,
                                        onValueChange: setSymbol,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                className: "w-[140px] h-8",
                                                "data-testid": "symbol-selector",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1111,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1110,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                children: SYMBOLS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                        value: s,
                                                        children: s.replace("USDT", "/USDT")
                                                    }, s, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1115,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1113,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1109,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        "data-testid": "timeframe-selector",
                                        children: TIMEFRAMES.map((tf)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: timeframe === tf.id ? "default" : "ghost",
                                                size: "sm",
                                                className: "h-7 px-2 text-xs",
                                                onClick: ()=>setTimeframe(tf.id),
                                                "data-testid": `timeframe-${tf.id}`,
                                                "data-active": timeframe === tf.id,
                                                children: tf.label
                                            }, tf.id, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1125,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1123,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: showVolume ? "default" : "outline",
                                        size: "sm",
                                        className: "h-7 px-2 text-xs",
                                        onClick: ()=>setShowVolume(!showVolume),
                                        "data-testid": "toggle-volume",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                                className: "h-3 w-3 mr-1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1147,
                                                columnNumber: 15
                                            }, this),
                                            "Vol"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1140,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: oneClickEnabled ? "default" : "outline",
                                        size: "sm",
                                        className: "h-7 px-2 text-xs",
                                        onClick: ()=>setOneClickEnabled(!oneClickEnabled),
                                        "data-testid": "toggle-one-click",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__["MousePointer2"], {
                                                className: "h-3 w-3 mr-1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1159,
                                                columnNumber: 15
                                            }, this),
                                            "1-Click"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1152,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-1",
                                        children: isRealtimeConnected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1 text-green-500",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wifi$3e$__["Wifi"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1169,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs",
                                                    children: "LIVE"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1170,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1168,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1 text-muted-foreground",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wifi$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__WifiOff$3e$__["WifiOff"], {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1174,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs",
                                                    children: "Offline"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1175,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1173,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1166,
                                        columnNumber: 13
                                    }, this),
                                    currentPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm font-medium",
                                                children: formatPrice(currentPrice)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1183,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-xs", priceChange >= 0 ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"),
                                                children: [
                                                    priceChange >= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                        className: "h-3 w-3 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1195,
                                                        columnNumber: 21
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"], {
                                                        className: "h-3 w-3 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1197,
                                                        columnNumber: 21
                                                    }, this),
                                                    priceChange >= 0 ? "+" : "",
                                                    priceChange.toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1186,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1182,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        className: "h-8",
                                        onClick: ()=>setShowHotkeysHelp(!showHotkeysHelp),
                                        "data-testid": "hotkeys-help-button",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$keyboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Keyboard$3e$__["Keyboard"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1213,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1206,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        className: "h-8",
                                        onClick: handleRefresh,
                                        disabled: isLoading,
                                        "data-testid": "refresh-chart",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-4 w-4", isLoading && "animate-spin")
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1225,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1217,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: showIndicatorsPanel ? "default" : "outline",
                                        size: "sm",
                                        className: "h-8",
                                        onClick: ()=>setShowIndicatorsPanel(!showIndicatorsPanel),
                                        "data-testid": "toggle-indicators",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1238,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1231,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1164,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chart/price-chart.tsx",
                        lineNumber: 1106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: chartContainerRef,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex-1 hide-tv-logo min-h-[400px]", (isLoading || !isChartReady || candles.length === 0) && "pointer-events-none"),
                        "data-testid": "price-chart",
                        children: [
                            (isLoading || !isChartReady || candles.length === 0 || error) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 flex flex-col items-center justify-center bg-[#131722] z-10 gap-3",
                                children: isLoading || !isChartReady ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "h-8 w-8 animate-spin text-primary"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1256,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-muted-foreground",
                                            children: "Загрузка данных..."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1257,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true) : error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                            className: "h-8 w-8 text-amber-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1261,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-amber-500 text-center px-4",
                                            children: error
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1262,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            size: "sm",
                                            onClick: handleRefresh,
                                            className: "mt-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                                    className: "h-4 w-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1269,
                                                    columnNumber: 21
                                                }, this),
                                                "Повторить"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                            lineNumber: 1263,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-muted-foreground",
                                    children: "Нет данных"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                    lineNumber: 1274,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1253,
                                columnNumber: 13
                            }, this),
                            showTooltip && tooltip.time && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute z-20 pointer-events-none bg-[#1e222d]/95 border border-[#2a2e39] rounded-md p-3 text-xs shadow-lg",
                                style: {
                                    left: Math.min(tooltipPosition.x + 15, (chartContainerRef.current?.clientWidth || 400) - 200),
                                    top: Math.max(tooltipPosition.y - 100, 10)
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-muted-foreground mb-2 font-medium",
                                        children: formatTime(tooltip.time)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1288,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 gap-x-4 gap-y-1 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Open:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1294,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2",
                                                        children: tooltip.open?.toFixed(2)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1295,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1293,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "High:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1298,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2 text-green-400",
                                                        children: tooltip.high?.toFixed(2)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1299,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1297,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Low:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1302,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2 text-red-400",
                                                        children: tooltip.low?.toFixed(2)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1303,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1301,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Close:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1306,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("ml-2", tooltip.close >= tooltip.open ? "text-green-400" : "text-red-400"),
                                                        children: tooltip.close?.toFixed(2)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1307,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1305,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between col-span-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: "Volume:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1312,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2",
                                                        children: tooltip.volume?.toLocaleString()
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1313,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1311,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1292,
                                        columnNumber: 15
                                    }, this),
                                    tooltip.indicators.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-t border-[#2a2e39] pt-2 mt-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-muted-foreground mb-1 font-medium",
                                                children: "Индикаторы:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1319,
                                                columnNumber: 19
                                            }, this),
                                            tooltip.indicators.map((ind, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "flex items-center gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "w-2 h-2 rounded-full",
                                                                    style: {
                                                                        backgroundColor: ind.color
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                                    lineNumber: 1323,
                                                                    columnNumber: 25
                                                                }, this),
                                                                ind.name,
                                                                ":"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                                            lineNumber: 1322,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "ml-2",
                                                            children: ind.value?.toFixed(2) || '-'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/chart/price-chart.tsx",
                                                            lineNumber: 1326,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/src/components/chart/price-chart.tsx",
                                                    lineNumber: 1321,
                                                    columnNumber: 21
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1318,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1281,
                                columnNumber: 13
                            }, this),
                            showHotkeysHelp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-2 right-2 z-30 bg-[#1e222d]/95 border border-[#2a2e39] rounded-md p-3 text-xs shadow-lg",
                                "data-testid": "hotkeys-help",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-medium",
                                                children: "Hotkeys"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1341,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "ghost",
                                                size: "sm",
                                                className: "h-5 w-5 p-0",
                                                onClick: ()=>setShowHotkeysHelp(false),
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1342,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1340,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-1",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$trading$2d$hotkeys$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HOTKEYS_HELP"].map((hk, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                                                        className: "px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono",
                                                        children: hk.key
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1354,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-muted-foreground",
                                                        children: hk.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                                        lineNumber: 1355,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, i, true, {
                                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                                lineNumber: 1353,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1351,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1336,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chart/price-chart.tsx",
                        lineNumber: 1244,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 p-2 border-t border-border bg-card/50 text-xs flex-wrap",
                        children: legendItems.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-3 h-0.5",
                                        style: {
                                            backgroundColor: item.color
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1367,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-muted-foreground",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/chart/price-chart.tsx",
                                        lineNumber: 1371,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1366,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/chart/price-chart.tsx",
                        lineNumber: 1364,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/chart/price-chart.tsx",
                lineNumber: 1104,
                columnNumber: 7
            }, this),
            showIndicatorsPanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-[280px] border-l border-border bg-card/30 flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-3 border-b border-border",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-sm font-medium",
                            children: "Панель анализа"
                        }, void 0, false, {
                            fileName: "[project]/src/components/chart/price-chart.tsx",
                            lineNumber: 1381,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/chart/price-chart.tsx",
                        lineNumber: 1380,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto p-2 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$trading$2f$trading$2d$mode$2d$switch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TradingModeSwitch"], {
                                currentMode: tradingMode,
                                config: tradingModeConfig || undefined,
                                onModeChange: setTradingMode,
                                onConfigChange: setTradingModeConfig,
                                compact: false,
                                showSettings: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1385,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$candlestick$2d$patterns$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CandlestickPatternsPanel"], {
                                candles: candles,
                                showMarkers: showPatternMarkers,
                                minConfidence: minPatternConfidence,
                                onPatternsDetected: setPatternResult,
                                onMarkersChange: setPatternMarkers
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1395,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$indicators$2f$indicators$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IndicatorsPanel"], {
                                onIndicatorsChange: handleIndicatorsChange
                            }, void 0, false, {
                                fileName: "[project]/src/components/chart/price-chart.tsx",
                                lineNumber: 1404,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/chart/price-chart.tsx",
                        lineNumber: 1383,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/chart/price-chart.tsx",
                lineNumber: 1379,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$one$2d$click$2d$trading$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OneClickTradingDialog"], {
                open: oneClickDialogOpen,
                onOpenChange: setOneClickDialogOpen,
                params: oneClickParams,
                onConfirm: handleOneClickTradeConfirm,
                currentPrice: currentPrice || 0,
                balance: 10000,
                config: oneClickConfig
            }, void 0, false, {
                fileName: "[project]/src/components/chart/price-chart.tsx",
                lineNumber: 1410,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/chart/price-chart.tsx",
        lineNumber: 1102,
        columnNumber: 5
    }, this);
}
_s(PriceChart, "7UZOtnP+M6CXuEl8NUnv+d7Aj8w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$providers$2f$price$2d$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePriceContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$chart$2f$order$2d$markers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOrderMarkers"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$trading$2d$hotkeys$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTradingHotkeys"]
    ];
});
_c = PriceChart;
var _c;
__turbopack_context__.k.register(_c, "PriceChart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_chart_cec5e018._.js.map