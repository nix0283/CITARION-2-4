/**
 * Order Parser - Unified Order Format Conversion
 * 
 * Parses exchange-specific order data into unified format.
 * 
 * @module user-data/parsers/order-parser
 */

import type { 
  UnifiedOrder, 
  UnifiedOrderStatus, 
  UnifiedOrderType, 
  UnifiedOrderSide,
  UnifiedPositionSide,
  UserDataExchangeId 
} from '../types';

// ==================== BINANCE ORDER PARSER ====================

/**
 * Binance ORDER_TRADE_UPDATE event data
 */
interface BinanceOrderData {
  s: string;    // Symbol
  c: string;    // Client Order Id
  S: string;    // Side
  o: string;    // Order Type
  f: string;    // Time in Force
  q: string;    // Original Quantity
  p: string;    // Original Price
  ap: string;   // Average Price
  sp: string;   // Stop Price
  x: string;    // Execution Type (NEW, CANCELED, etc.)
  X: string;    // Order Status
  i: number;    // Order Id
  l: string;    // Last Filled Quantity
  z: string;    // Cumulative Filled Quantity
  L: string;    // Last Filled Price
  N: string;    // Commission Asset
  n: string;    // Commission
  T: number;    // Order Trade Time
  t: number;    // Trade Id
  b: string;    // Bids Notional
  a: string;    // Ask Notional
  m: boolean;   // Is Maker
  R: boolean;   // Is Reduce Only
  wt: string;   // Stop Price Working Type
  ot: string;   // Original Order Type
  ps: string;   // Position Side
  cp: boolean;  // If Close-All
  AP: string;   // Activation Price (trailing stop)
  cr: string;   // Callback Rate (trailing stop)
  rp: string;   // Realized Profit
}

interface BinanceOrderEvent {
  e: 'ORDER_TRADE_UPDATE';
  E: number;    // Event Time
  T: number;    // Transaction Time
  o: BinanceOrderData;
}

/**
 * Map Binance order status to unified status
 */
function mapBinanceStatus(execType: string, orderStatus: string): UnifiedOrderStatus {
  // Execution types: NEW, CANCELED, CALCULATED, EXPIRED, TRADE
  // Order statuses: NEW, PARTIALLY_FILLED, FILLED, CANCELED, EXPIRED
  
  if (execType === 'TRADE') {
    if (orderStatus === 'FILLED') return 'FILLED';
    return 'PARTIALLY_FILLED';
  }
  
  switch (orderStatus) {
    case 'NEW': return 'NEW';
    case 'PARTIALLY_FILLED': return 'PARTIALLY_FILLED';
    case 'FILLED': return 'FILLED';
    case 'CANCELED': return 'CANCELLED';
    case 'EXPIRED': return 'EXPIRED';
    case 'NEW_INSURANCE':
    case 'NEW_ADL': return 'TRIGGERED';
    default: return 'NEW';
  }
}

/**
 * Map Binance order type to unified type
 */
function mapBinanceOrderType(orderType: string): UnifiedOrderType {
  switch (orderType) {
    case 'MARKET': return 'MARKET';
    case 'LIMIT': return 'LIMIT';
    case 'STOP': 
    case 'STOP_MARKET': return 'STOP_MARKET';
    case 'TAKE_PROFIT':
    case 'TAKE_PROFIT_MARKET': return 'TAKE_PROFIT_MARKET';
    case 'STOP_LOSS':
    case 'STOP_LOSS_LIMIT': return 'STOP_LIMIT';
    case 'TAKE_PROFIT_LIMIT': return 'TAKE_PROFIT_LIMIT';
    case 'TRAILING_STOP_MARKET': return 'TRAILING_STOP';
    default: return 'LIMIT';
  }
}

/**
 * Parse Binance order event
 */
export function parseBinanceOrder(event: unknown): UnifiedOrder | null {
  try {
    const data = event as BinanceOrderEvent;
    if (data.e !== 'ORDER_TRADE_UPDATE' || !data.o) return null;
    
    const order = data.o;
    
    return {
      id: order.i.toString(),
      clientId: order.c,
      exchange: 'binance',
      symbol: order.s,
      side: order.S as UnifiedOrderSide,
      type: mapBinanceOrderType(order.o),
      status: mapBinanceStatus(order.x, order.X),
      price: parseFloat(order.p) || 0,
      avgPrice: parseFloat(order.ap) || 0,
      quantity: parseFloat(order.q) || 0,
      filledQuantity: parseFloat(order.z) || 0,
      remainingQuantity: parseFloat(order.q) - parseFloat(order.z),
      stopPrice: parseFloat(order.sp) || undefined,
      commission: parseFloat(order.n) || 0,
      commissionAsset: order.N || '',
      positionSide: order.ps as UnifiedPositionSide || undefined,
      reduceOnly: order.R,
      trailingPercent: parseFloat(order.cr) || undefined,
      activationPrice: parseFloat(order.AP) || undefined,
      createTime: data.T,
      updateTime: data.E,
      rawData: event,
    };
  } catch (error) {
    console.error('[Binance] Failed to parse order:', error);
    return null;
  }
}

// ==================== BYBIT ORDER PARSER ====================

/**
 * Bybit V5 order event data
 */
interface BybitOrderData {
  symbol: string;
  orderId: string;
  orderLinkId: string;
  side: string;
  price: string;
  qty: string;
  orderType: string;
  orderStatus: string;
  createType?: string;
  cancelType?: string;
  rejectReason?: string;
  avgPrice?: string;
  leavesQty?: string;
  cumExecQty?: string;
  cumExecValue?: string;
  cumExecFee?: string;
  timeInForce?: string;
  stopPrice?: string;
  takeProfit?: string;
  stopLoss?: string;
  triggerPrice?: string;
  tpTriggerBy?: string;
  slTriggerBy?: string;
  triggerDirection?: number;
  triggerOrderType?: string;
  createdTime: string;
  updatedTime: string;
  positionIdx?: number;
}

interface BybitOrderEvent {
  topic: 'order';
  ts: number;
  type: string;
  data: BybitOrderData[];
}

/**
 * Map Bybit order status to unified status
 */
function mapBybitStatus(status: string): UnifiedOrderStatus {
  switch (status) {
    case 'New':
    case 'Created': return 'NEW';
    case 'PartiallyFilled': return 'PARTIALLY_FILLED';
    case 'Filled': return 'FILLED';
    case 'Cancelled':
    case 'Deactivated': return 'CANCELLED';
    case 'Rejected': return 'REJECTED';
    case 'Untriggered':
    case 'Triggered': return 'TRIGGERED';
    default: return 'NEW';
  }
}

/**
 * Map Bybit order type to unified type
 */
function mapBybitOrderType(orderType: string): UnifiedOrderType {
  switch (orderType) {
    case 'Market': return 'MARKET';
    case 'Limit': return 'LIMIT';
    case 'StopOrder':
    case 'Stop': return 'STOP_MARKET';
    case 'StopLimit': return 'STOP_LIMIT';
    case 'TakeProfit': return 'TAKE_PROFIT_MARKET';
    case 'TakeProfitLimit': return 'TAKE_PROFIT_LIMIT';
    default: return 'LIMIT';
  }
}

/**
 * Parse Bybit order event
 */
export function parseBybitOrder(event: unknown): UnifiedOrder[] {
  try {
    const data = event as BybitOrderEvent;
    if (data.topic !== 'order' || !data.data) return [];
    
    return data.data.map(order => ({
      id: order.orderId,
      clientId: order.orderLinkId,
      exchange: 'bybit' as UserDataExchangeId,
      symbol: order.symbol,
      side: order.side.toUpperCase() as UnifiedOrderSide,
      type: mapBybitOrderType(order.orderType),
      status: mapBybitStatus(order.orderStatus),
      price: parseFloat(order.price) || 0,
      avgPrice: parseFloat(order.avgPrice || '0') || 0,
      quantity: parseFloat(order.qty) || 0,
      filledQuantity: parseFloat(order.cumExecQty || '0') || 0,
      remainingQuantity: parseFloat(order.leavesQty || order.qty) || 0,
      stopPrice: parseFloat(order.stopPrice || order.triggerPrice || '0') || undefined,
      commission: parseFloat(order.cumExecFee || '0') || 0,
      commissionAsset: '',
      positionSide: (order.positionIdx === 1 ? 'LONG' : order.positionIdx === 2 ? 'SHORT' : 'BOTH') as UnifiedPositionSide,
      createTime: parseInt(order.createdTime),
      updateTime: parseInt(order.updatedTime),
      rawData: order,
    }));
  } catch (error) {
    console.error('[Bybit] Failed to parse order:', error);
    return [];
  }
}

// ==================== OKX ORDER PARSER ====================

/**
 * OKX order event data
 */
interface OKXOrderData {
  instId: string;
  ordId: string;
  clOrdId?: string;
  tag?: string;
  uTime: string;
  cTime: string;
  ordType: string;
  side: string;
  posSide?: string;
  px?: string;
  sz: string;
  pnl?: string;
  ordState: string;
  avgPx?: string;
  accFillSz?: string;
  fillPx?: string;
  fillSz?: string;
  feeCcy?: string;
  fee?: string;
  execType?: string;
  lever?: string;
  tpTriggerPx?: string;
  slTriggerPx?: string;
  tpTriggerPxType?: string;
  slTriggerPxType?: string;
}

interface OKXOrderEvent {
  arg: { channel: string; instType?: string };
  data: OKXOrderData[];
}

/**
 * Map OKX order status to unified status
 */
function mapOKXStatus(state: string): UnifiedOrderStatus {
  switch (state) {
    case 'live':
    case 'effective': return 'NEW';
    case 'partially_filled': return 'PARTIALLY_FILLED';
    case 'filled': return 'FILLED';
    case 'canceled': return 'CANCELLED';
    case 'failed': return 'REJECTED';
    default: return 'NEW';
  }
}

/**
 * Map OKX order type to unified type
 */
function mapOKXOrderType(ordType: string): UnifiedOrderType {
  switch (ordType) {
    case 'market': return 'MARKET';
    case 'limit': return 'LIMIT';
    case 'post_only': return 'LIMIT';
    case 'fok': return 'LIMIT';
    case 'ioc': return 'LIMIT';
    case 'trigger': return 'STOP_MARKET';
    case 'move_order_stop': return 'TRAILING_STOP';
    case 'oco': return 'TAKE_PROFIT_LIMIT';
    default: return 'LIMIT';
  }
}

/**
 * Parse OKX order event
 */
export function parseOKXOrder(event: unknown): UnifiedOrder[] {
  try {
    const data = event as OKXOrderEvent;
    if (data.arg?.channel !== 'orders' || !data.data) return [];
    
    return data.data.map(order => ({
      id: order.ordId,
      clientId: order.clOrdId,
      exchange: 'okx' as UserDataExchangeId,
      symbol: order.instId,
      side: order.side.toUpperCase() as UnifiedOrderSide,
      type: mapOKXOrderType(order.ordType),
      status: mapOKXStatus(order.ordState),
      price: parseFloat(order.px || '0') || 0,
      avgPrice: parseFloat(order.avgPx || '0') || 0,
      quantity: parseFloat(order.sz) || 0,
      filledQuantity: parseFloat(order.accFillSz || '0') || 0,
      remainingQuantity: parseFloat(order.sz) - parseFloat(order.accFillSz || '0'),
      stopPrice: parseFloat(order.tpTriggerPx || order.slTriggerPx || '0') || undefined,
      commission: parseFloat(order.fee || '0') || 0,
      commissionAsset: order.feeCcy || '',
      positionSide: order.posSide?.toUpperCase() as UnifiedPositionSide || 'BOTH',
      leverage: parseFloat(order.lever || '1') || 1,
      createTime: parseInt(order.cTime),
      updateTime: parseInt(order.uTime),
      rawData: order,
    }));
  } catch (error) {
    console.error('[OKX] Failed to parse order:', error);
    return [];
  }
}

// ==================== BITGET ORDER PARSER ====================

/**
 * Bitget order event data
 */
interface BitgetOrderData {
  instId: string;
  ordId: string;
  clientOid?: string;
  instType: string;
  ordType: string;
  side: string;
  posSide?: string;
  price?: string;
  size: string;
  status: string;
  avgPrice?: string;
  baseVolume?: string;
  feeDetail?: string;
  cTime: string;
  uTime: string;
}

interface BitgetOrderEvent {
  arg: { instType: string; channel: string };
  data: BitgetOrderData[];
}

/**
 * Parse Bitget order event
 */
export function parseBitgetOrder(event: unknown): UnifiedOrder[] {
  try {
    const data = event as BitgetOrderEvent;
    if (data.arg?.channel !== 'orders' || !data.data) return [];
    
    return data.data.map(order => ({
      id: order.ordId,
      clientId: order.clientOid,
      exchange: 'bitget' as UserDataExchangeId,
      symbol: order.instId,
      side: order.side.toUpperCase() as UnifiedOrderSide,
      type: order.ordType.toUpperCase() === 'MARKET' ? 'MARKET' : 'LIMIT',
      status: order.status.toUpperCase() === 'LIVE' ? 'NEW' : order.status.toUpperCase() as UnifiedOrderStatus,
      price: parseFloat(order.price || '0') || 0,
      avgPrice: parseFloat(order.avgPrice || '0') || 0,
      quantity: parseFloat(order.size) || 0,
      filledQuantity: parseFloat(order.baseVolume || '0') || 0,
      remainingQuantity: parseFloat(order.size) - parseFloat(order.baseVolume || '0'),
      commission: 0,
      commissionAsset: '',
      positionSide: order.posSide?.toUpperCase() as UnifiedPositionSide || 'BOTH',
      createTime: parseInt(order.cTime),
      updateTime: parseInt(order.uTime),
      rawData: order,
    }));
  } catch (error) {
    console.error('[Bitget] Failed to parse order:', error);
    return [];
  }
}

// ==================== GATE.IO ORDER PARSER ====================

/**
 * Gate.io order event data
 */
interface GateOrderData {
  id: number;
  user_id: number;
  text?: string;
  currency_pair: string;
  type: string;
  account: string;
  side: string;
  amount: string;
  price: string;
  time: number;
  status: string;
  fill_price?: string;
  left: string;
  fee?: string;
  fee_currency?: string;
  create_time: number;
  update_time: number;
}

interface GateOrderEvent {
  channel: string;
  event: string;
  result: GateOrderData;
}

/**
 * Parse Gate.io order event
 */
export function parseGateOrder(event: unknown): UnifiedOrder | null {
  try {
    const data = event as GateOrderEvent;
    if (data.channel !== 'spot.orders' || data.event !== 'update' || !data.result) return null;
    
    const order = data.result;
    
    return {
      id: order.id.toString(),
      clientId: order.text,
      exchange: 'gate',
      symbol: order.currency_pair,
      side: order.side.toUpperCase() as UnifiedOrderSide,
      type: order.type.toUpperCase() === 'MARKET' ? 'MARKET' : 'LIMIT',
      status: order.status.toUpperCase() === 'OPEN' ? 'NEW' : order.status.toUpperCase() as UnifiedOrderStatus,
      price: parseFloat(order.price) || 0,
      avgPrice: parseFloat(order.fill_price || '0') || 0,
      quantity: parseFloat(order.amount) || 0,
      filledQuantity: parseFloat(order.amount) - parseFloat(order.left),
      remainingQuantity: parseFloat(order.left) || 0,
      commission: parseFloat(order.fee || '0') || 0,
      commissionAsset: order.fee_currency || '',
      createTime: order.create_time,
      updateTime: order.update_time,
      rawData: event,
    };
  } catch (error) {
    console.error('[Gate.io] Failed to parse order:', error);
    return null;
  }
}

// ==================== UNIVERSAL PARSER ====================

/**
 * Parse order from any exchange
 */
export function parseOrder(
  exchange: UserDataExchangeId,
  event: unknown
): UnifiedOrder[] {
  switch (exchange) {
    case 'binance':
      const binanceOrder = parseBinanceOrder(event);
      return binanceOrder ? [binanceOrder] : [];
    
    case 'bybit':
      return parseBybitOrder(event);
    
    case 'okx':
      return parseOKXOrder(event);
    
    case 'bitget':
      return parseBitgetOrder(event);
    
    case 'gate':
      const gateOrder = parseGateOrder(event);
      return gateOrder ? [gateOrder] : [];
    
    default:
      console.warn(`Order parsing not implemented for ${exchange}`);
      return [];
  }
}
