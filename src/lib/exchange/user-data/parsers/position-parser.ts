/**
 * Position Parser - Unified Position Format Conversion
 * 
 * Parses exchange-specific position data into unified format.
 * 
 * @module user-data/parsers/position-parser
 */

import type { UnifiedPosition, UnifiedPositionSide, UnifiedMarginType, UserDataExchangeId } from '../types';

// ==================== BINANCE POSITION PARSER ====================

/**
 * Binance position data from ACCOUNT_UPDATE
 */
interface BinancePositionData {
  s: string;    // Symbol
  pa: string;   // Position Amount
  ep: string;   // Entry Price
  cr: string;   // Accumulated Realized Profit
  up: string;   // Unrealized Profit
  mt: string;   // Margin Type
  iw: string;   // Isolated Wallet (if isolated)
  ps: string;   // Position Side
}

interface BinanceAccountUpdate {
  e: 'ACCOUNT_UPDATE';
  E: number;    // Event Time
  T: number;    // Transaction Time
  a: {
    m: string;  // Event Reason Type
    B: unknown[];  // Balances
    P: BinancePositionData[];  // Positions
  };
}

/**
 * Parse Binance position update
 */
export function parseBinancePosition(event: unknown): UnifiedPosition[] {
  try {
    const data = event as BinanceAccountUpdate;
    if (data.e !== 'ACCOUNT_UPDATE' || !data.a?.P) return [];
    
    const timestamp = data.E;
    
    return data.a.P
      .filter(pos => parseFloat(pos.pa) !== 0) // Filter out closed positions
      .map(pos => ({
        id: `${pos.s}_${pos.ps}`,
        exchange: 'binance' as UserDataExchangeId,
        symbol: pos.s,
        side: (pos.ps === 'LONG' ? 'LONG' : pos.ps === 'SHORT' ? 'SHORT' : 'BOTH') as UnifiedPositionSide,
        size: Math.abs(parseFloat(pos.pa)),
        quantity: Math.abs(parseFloat(pos.pa)),
        entryPrice: parseFloat(pos.ep) || 0,
        markPrice: 0, // Not provided in this event
        liquidationPrice: 0, // Not provided in this event
        unrealizedPnL: parseFloat(pos.up) || 0,
        realizedPnL: parseFloat(pos.cr) || 0,
        leverage: 0, // Not provided in this event
        marginType: (pos.mt === 'isolated' ? 'ISOLATED' : 'CROSS') as UnifiedMarginType,
        margin: parseFloat(pos.iw) || 0,
        initialMargin: 0,
        maintenanceMargin: 0,
        openTime: 0, // Not provided
        updateTime: timestamp,
        rawData: pos,
      }));
  } catch (error) {
    console.error('[Binance] Failed to parse position:', error);
    return [];
  }
}

// ==================== BYBIT POSITION PARSER ====================

/**
 * Bybit position update event
 */
interface BybitPositionData {
  symbol: string;
  side: string;
  size: string;
  avgPrice: string;
  positionIdx: number;
  positionValue: string;
  unrealisedPnl: string;
  cumRealisedPnl: string;
  createdTime: string;
  updatedTime: string;
  tpslMode?: string;
  leverage: string;
  liqPrice?: string;
  bustPrice?: string;
  markPrice?: string;
  positionIM?: string;
  positionMM?: string;
  takeProfit?: string;
  stopLoss?: string;
  trailingStop?: string;
  riskId?: number;
  riskLimitValue?: string;
  positionBalance?: string;
}

interface BybitPositionEvent {
  topic: 'position';
  ts: number;
  type: string;
  data: BybitPositionData[];
}

/**
 * Parse Bybit position update
 */
export function parseBybitPosition(event: unknown): UnifiedPosition[] {
  try {
    const data = event as BybitPositionEvent;
    if (data.topic !== 'position' || !data.data) return [];
    
    const timestamp = data.ts;
    
    return data.data
      .filter(pos => parseFloat(pos.size) !== 0)
      .map(pos => ({
        id: `${pos.symbol}_${pos.positionIdx}`,
        exchange: 'bybit' as UserDataExchangeId,
        symbol: pos.symbol,
        side: pos.side.toUpperCase() as UnifiedPositionSide,
        size: Math.abs(parseFloat(pos.size)),
        quantity: Math.abs(parseFloat(pos.size)),
        entryPrice: parseFloat(pos.avgPrice) || 0,
        markPrice: parseFloat(pos.markPrice || '0') || 0,
        liquidationPrice: parseFloat(pos.liqPrice || '0') || 0,
        bankruptcyPrice: parseFloat(pos.bustPrice || '0') || 0,
        unrealizedPnL: parseFloat(pos.unrealisedPnl) || 0,
        realizedPnL: parseFloat(pos.cumRealisedPnl) || 0,
        leverage: parseFloat(pos.leverage) || 1,
        marginType: 'CROSS' as UnifiedMarginType, // Bybit V5 uses cross by default
        margin: parseFloat(pos.positionIM || '0') || 0,
        initialMargin: parseFloat(pos.positionIM || '0') || 0,
        maintenanceMargin: parseFloat(pos.positionMM || '0') || 0,
        openTime: parseInt(pos.createdTime) || 0,
        updateTime: parseInt(pos.updatedTime) || timestamp,
        rawData: pos,
      }));
  } catch (error) {
    console.error('[Bybit] Failed to parse position:', error);
    return [];
  }
}

// ==================== OKX POSITION PARSER ====================

/**
 * OKX position update event
 */
interface OKXPositionData {
  instId: string;
  instType: string;
  mgnMode: string;
  posId: string;
  posSide: string;
  pos: string;
  baseBal?: string;
  quoteBal?: string;
  posCcy?: string;
  avgPx: string;
  upl: string;
  uplRatio?: string;
  uTime: string;
  cTime: string;
  liqPx?: string;
  markPx?: string;
  imr?: string;
  margin?: string;
  mgnRatio?: string;
  leverage: string;
  pnlRatio?: string;
  deltaBS?: string;
  deltaPA?: string;
  gammaBS?: string;
  gammaPA?: string;
  thetaBS?: string;
  thetaPA?: string;
  vegaBS?: string;
  vegaPA?: string;
}

interface OKXPositionEvent {
  arg: { channel: string; instType?: string };
  data: OKXPositionData[];
}

/**
 * Parse OKX position update
 */
export function parseOKXPosition(event: unknown): UnifiedPosition[] {
  try {
    const data = event as OKXPositionEvent;
    if (data.arg?.channel !== 'positions' || !data.data) return [];
    
    return data.data
      .filter(pos => parseFloat(pos.pos) !== 0)
      .map(pos => ({
        id: pos.posId,
        exchange: 'okx' as UserDataExchangeId,
        symbol: pos.instId,
        side: (pos.posSide === 'long' ? 'LONG' : pos.posSide === 'short' ? 'SHORT' : 'BOTH') as UnifiedPositionSide,
        size: Math.abs(parseFloat(pos.pos)),
        quantity: Math.abs(parseFloat(pos.pos)),
        entryPrice: parseFloat(pos.avgPx) || 0,
        markPrice: parseFloat(pos.markPx || '0') || 0,
        liquidationPrice: parseFloat(pos.liqPx || '0') || 0,
        unrealizedPnL: parseFloat(pos.upl) || 0,
        realizedPnL: 0, // Not provided in this event
        leverage: parseFloat(pos.leverage) || 1,
        marginType: (pos.mgnMode === 'isolated' ? 'ISOLATED' : 'CROSS') as UnifiedMarginType,
        margin: parseFloat(pos.margin || '0') || 0,
        initialMargin: parseFloat(pos.imr || '0') || 0,
        maintenanceMargin: 0,
        marginRatio: parseFloat(pos.mgnRatio || '0') || 0,
        openTime: parseInt(pos.cTime) || 0,
        updateTime: parseInt(pos.uTime) || Date.now(),
        rawData: pos,
      }));
  } catch (error) {
    console.error('[OKX] Failed to parse position:', error);
    return [];
  }
}

// ==================== BITGET POSITION PARSER ====================

/**
 * Bitget position update event
 */
interface BitgetPositionData {
  symbol: string;
  marginCoin: string;
  holdSide: string;
  openDelegateCount: string;
  marginMode: string;
  total: string;
  available: string;
  locked: string;
  averageOpenPrice: string;
  totalFloatProfit: string;
  marginSize: string;
  keepMarginRate: string;
  marginRatio: string;
  leverage: string;
  fee: string;
  cTime: string;
  uTime: string;
}

interface BitgetPositionEvent {
  arg: { instType: string; channel: string };
  data: BitgetPositionData[];
  ts: number;
}

/**
 * Parse Bitget position update
 */
export function parseBitgetPosition(event: unknown): UnifiedPosition[] {
  try {
    const data = event as BitgetPositionEvent;
    if (data.arg?.channel !== 'positions' || !data.data) return [];
    
    const timestamp = data.ts;
    
    return data.data
      .filter(pos => parseFloat(pos.total) !== 0)
      .map(pos => ({
        id: `${pos.symbol}_${pos.holdSide}`,
        exchange: 'bitget' as UserDataExchangeId,
        symbol: pos.symbol,
        side: pos.holdSide.toUpperCase() as UnifiedPositionSide,
        size: Math.abs(parseFloat(pos.total)),
        quantity: Math.abs(parseFloat(pos.available)),
        entryPrice: parseFloat(pos.averageOpenPrice) || 0,
        markPrice: 0, // Not provided
        liquidationPrice: 0, // Not provided
        unrealizedPnL: parseFloat(pos.totalFloatProfit) || 0,
        realizedPnL: 0,
        leverage: parseFloat(pos.leverage) || 1,
        marginType: (pos.marginMode === 'isolated_mode' ? 'ISOLATED' : 'CROSS') as UnifiedMarginType,
        margin: parseFloat(pos.marginSize) || 0,
        initialMargin: 0,
        maintenanceMargin: 0,
        marginRatio: parseFloat(pos.marginRatio) || 0,
        openTime: parseInt(pos.cTime) || 0,
        updateTime: parseInt(pos.uTime) || timestamp,
        rawData: pos,
      }));
  } catch (error) {
    console.error('[Bitget] Failed to parse position:', error);
    return [];
  }
}

// ==================== GATE.IO POSITION PARSER ====================

/**
 * Gate.io futures position event
 */
interface GatePositionData {
  user: number;
  contract: string;
  size: number;
  leverage: number;
  risk_limit: string;
  leverage_max: number;
  maintenance_rate: string;
  value: string;
  margin: string;
  entry_price: string;
  liq_price: string;
  mark_price: string;
  unrealised_pnl: string;
  realised_pnl: string;
  history_pnl: string;
  last_close_pnl: string;
  realised_point: string;
  history_point: string;
  adl_rank: number;
  pending_orders: number;
  close_order: unknown;
  mode: string;
  cross_lev: number;
}

interface GatePositionEvent {
  channel: string;
  event: string;
  result: GatePositionData;
  time: number;
}

/**
 * Parse Gate.io position update
 */
export function parseGatePosition(event: unknown): UnifiedPosition[] {
  try {
    const data = event as GatePositionEvent;
    if (data.channel !== 'futures.positions' || data.event !== 'update' || !data.result) return [];
    
    const pos = data.result;
    
    if (pos.size === 0) return [];
    
    return [{
      id: `${pos.contract}_${pos.size > 0 ? 'LONG' : 'SHORT'}`,
      exchange: 'gate',
      symbol: pos.contract,
      side: pos.size > 0 ? 'LONG' : 'SHORT',
      size: Math.abs(pos.size),
      quantity: Math.abs(pos.size),
      entryPrice: parseFloat(pos.entry_price) || 0,
      markPrice: parseFloat(pos.mark_price) || 0,
      liquidationPrice: parseFloat(pos.liq_price) || 0,
      unrealizedPnL: parseFloat(pos.unrealised_pnl) || 0,
      realizedPnL: parseFloat(pos.realised_pnl) || 0,
      leverage: pos.leverage || 1,
      marginType: pos.mode === 'single' ? 'ISOLATED' : 'CROSS',
      margin: parseFloat(pos.margin) || 0,
      initialMargin: 0,
      maintenanceMargin: 0,
      autoDeleverageRank: pos.adl_rank,
      openTime: 0,
      updateTime: data.time,
      rawData: pos,
    }];
  } catch (error) {
    console.error('[Gate.io] Failed to parse position:', error);
    return [];
  }
}

// ==================== UNIVERSAL PARSER ====================

/**
 * Parse position from any exchange
 */
export function parsePosition(
  exchange: UserDataExchangeId,
  event: unknown
): UnifiedPosition[] {
  switch (exchange) {
    case 'binance':
      return parseBinancePosition(event);
    
    case 'bybit':
      return parseBybitPosition(event);
    
    case 'okx':
      return parseOKXPosition(event);
    
    case 'bitget':
      return parseBitgetPosition(event);
    
    case 'gate':
      return parseGatePosition(event);
    
    default:
      console.warn(`Position parsing not implemented for ${exchange}`);
      return [];
  }
}
