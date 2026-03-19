/**
 * Balance Parser - Unified Balance Format Conversion
 * 
 * Parses exchange-specific balance data into unified format.
 * 
 * @module user-data/parsers/balance-parser
 */

import type { UnifiedBalance, UserDataExchangeId } from '../types';

// ==================== BINANCE BALANCE PARSER ====================

/**
 * Binance ACCOUNT_UPDATE event data
 */
interface BinanceBalanceData {
  a: string;    // Asset
  wb: string;   // Wallet Balance
  cw: string;   // Cross Wallet Balance
  bc: string;   // Balance Change (except PnL and Commission)
}

interface BinanceAccountUpdate {
  e: 'ACCOUNT_UPDATE';
  E: number;    // Event Time
  T: number;    // Transaction Time
  a: {
    m: string;  // Event Reason Type
    B: BinanceBalanceData[];  // Balances
    P: Array<{  // Positions
      s: string;
      pa: string;
      ep: string;
      cr: string;
      up: string;
      mt: string;
      iw: string;
      ps: string;
    }>;
  };
}

/**
 * Parse Binance balance update
 */
export function parseBinanceBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as BinanceAccountUpdate;
    if (data.e !== 'ACCOUNT_UPDATE' || !data.a?.B) return [];
    
    const timestamp = data.E;
    
    return data.a.B.map(balance => ({
      asset: balance.a,
      exchange: 'binance' as UserDataExchangeId,
      total: parseFloat(balance.wb) || 0,
      available: parseFloat(balance.cw) || 0,
      locked: 0, // Binance doesn't provide locked amount directly in this event
      frozen: 0,
      timestamp,
      rawData: balance,
    }));
  } catch (error) {
    console.error('[Binance] Failed to parse balance:', error);
    return [];
  }
}

// ==================== BYBIT BALANCE PARSER ====================

/**
 * Bybit wallet update event
 */
interface BybitWalletCoin {
  coin: string;
  equity: string;
  walletBalance: string;
  availableToWithdraw: string;
  availableToBorrow: string;
  borrowAmount: string;
  accruedInterest: string;
  totalOrderIM: string;
  totalPositionIM: string;
  totalPositionMM: string;
  unrealisedPnl: string;
  cumRealisedPnl: string;
  bonus: string;
}

interface BybitWalletData {
  accountIMRate: string;
  accountMMRate: string;
  totalEquity: string;
  totalWalletBalance: string;
  totalMarginBalance: string;
  totalAvailableBalance: string;
  totalPerpUPL: string;
  totalInitialMargin: string;
  totalMaintenanceMargin: string;
  coin: BybitWalletCoin[];
}

interface BybitWalletEvent {
  topic: 'wallet';
  ts: number;
  type: string;
  data: BybitWalletData[];
}

/**
 * Parse Bybit wallet update
 */
export function parseBybitBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as BybitWalletEvent;
    if (data.topic !== 'wallet' || !data.data) return [];
    
    const timestamp = data.ts;
    const balances: UnifiedBalance[] = [];
    
    for (const wallet of data.data) {
      for (const coin of wallet.coin) {
        balances.push({
          asset: coin.coin,
          exchange: 'bybit',
          total: parseFloat(coin.walletBalance) || 0,
          available: parseFloat(coin.availableToWithdraw) || 0,
          locked: parseFloat(coin.totalOrderIM) || 0,
          frozen: parseFloat(coin.totalPositionIM) || 0,
          unrealizedPnL: parseFloat(coin.unrealisedPnl) || 0,
          marginBalance: parseFloat(coin.equity) || 0,
          timestamp,
          rawData: coin,
        });
      }
    }
    
    return balances;
  } catch (error) {
    console.error('[Bybit] Failed to parse balance:', error);
    return [];
  }
}

// ==================== OKX BALANCE PARSER ====================

/**
 * OKX account event
 */
interface OKXAccountDetail {
  ccy: string;
  cashBal: string;
  uTime: string;
  isoEq?: string;
  isoUpl?: string;
  isoUplRatio?: string;
  eq?: string;
  availBal?: string;
  frozenBal?: string;
  ordFrozen?: string;
  upl?: string;
  uplRatio?: string;
  crossLiab?: string;
  isoLiab?: string;
  maxLoan?: string;
  eqUsd?: string;
  notionalLever?: string;
}

interface OKXAccountEvent {
  arg: { channel: string };
  data: Array<{
    uTime: string;
    totalEq: string;
    isoEq?: string;
    adjEq?: string;
    ordFroz?: string;
    imr?: string;
    mmr?: string;
    mgnRatio?: string;
    notionalUsd?: string;
    details: OKXAccountDetail[];
  }>;
}

/**
 * Parse OKX account update
 */
export function parseOKXBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as OKXAccountEvent;
    if (data.arg?.channel !== 'account' || !data.data) return [];
    
    const balances: UnifiedBalance[] = [];
    
    for (const account of data.data) {
      const timestamp = parseInt(account.uTime);
      
      for (const detail of account.details) {
        balances.push({
          asset: detail.ccy,
          exchange: 'okx',
          total: parseFloat(detail.cashBal) || parseFloat(detail.eq || '0') || 0,
          available: parseFloat(detail.availBal || '0') || 0,
          locked: parseFloat(detail.ordFrozen || '0') || 0,
          frozen: parseFloat(detail.frozenBal || '0') || 0,
          unrealizedPnL: parseFloat(detail.upl || '0') || 0,
          marginBalance: parseFloat(detail.isoEq || '0') || 0,
          timestamp,
          rawData: detail,
        });
      }
    }
    
    return balances;
  } catch (error) {
    console.error('[OKX] Failed to parse balance:', error);
    return [];
  }
}

// ==================== BITGET BALANCE PARSER ====================

/**
 * Bitget account event
 */
interface BitgetAccountData {
  coin: string;
  available: string;
  frozen: string;
  lock: string;
  uTime: string;
}

interface BitgetAccountEvent {
  arg: { instType: string; channel: string };
  data: BitgetAccountData[];
  ts: number;
}

/**
 * Parse Bitget account update
 */
export function parseBitgetBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as BitgetAccountEvent;
    if (data.arg?.channel !== 'account' || !data.data) return [];
    
    const timestamp = data.ts;
    
    return data.data.map(balance => ({
      asset: balance.coin,
      exchange: 'bitget',
      total: parseFloat(balance.available) + parseFloat(balance.frozen) + parseFloat(balance.lock),
      available: parseFloat(balance.available) || 0,
      locked: parseFloat(balance.frozen) || 0,
      frozen: parseFloat(balance.lock) || 0,
      timestamp,
      rawData: balance,
    }));
  } catch (error) {
    console.error('[Bitget] Failed to parse balance:', error);
    return [];
  }
}

// ==================== GATE.IO BALANCE PARSER ====================

/**
 * Gate.io balance event
 */
interface GateBalanceData {
  currency: string;
  available: string;
  locked: string;
}

interface GateBalanceEvent {
  channel: string;
  event: string;
  result: GateBalanceData;
  time: number;
}

/**
 * Parse Gate.io balance update
 */
export function parseGateBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as GateBalanceEvent;
    if (data.channel !== 'spot.balances' || data.event !== 'update' || !data.result) return [];
    
    const balance = data.result;
    
    return [{
      asset: balance.currency,
      exchange: 'gate',
      total: parseFloat(balance.available) + parseFloat(balance.locked),
      available: parseFloat(balance.available) || 0,
      locked: parseFloat(balance.locked) || 0,
      frozen: 0,
      timestamp: data.time,
      rawData: balance,
    }];
  } catch (error) {
    console.error('[Gate.io] Failed to parse balance:', error);
    return [];
  }
}

// ==================== KUCOIN BALANCE PARSER ====================

/**
 * KuCoin balance event
 */
interface KuCoinBalanceData {
  currency: string;
  total: string;
  balance: string;
  available: string;
  holds: string;
  availableChange: string;
  holdsChange: string;
  relationEvent: string;
  relationEventId: string;
  time: string;
}

interface KuCoinBalanceEvent {
  type: 'message';
  topic: string;
  subject: string;
  data: KuCoinBalanceData;
}

/**
 * Parse KuCoin balance update
 */
export function parseKuCoinBalance(event: unknown): UnifiedBalance[] {
  try {
    const data = event as KuCoinBalanceEvent;
    if (!data.topic?.includes('balance') || !data.data) return [];
    
    const balance = data.data;
    
    return [{
      asset: balance.currency,
      exchange: 'kucoin',
      total: parseFloat(balance.total) || parseFloat(balance.balance) || 0,
      available: parseFloat(balance.available) || 0,
      locked: parseFloat(balance.holds) || 0,
      frozen: 0,
      timestamp: parseInt(balance.time) || Date.now(),
      rawData: balance,
    }];
  } catch (error) {
    console.error('[KuCoin] Failed to parse balance:', error);
    return [];
  }
}

// ==================== UNIVERSAL PARSER ====================

/**
 * Parse balance from any exchange
 */
export function parseBalance(
  exchange: UserDataExchangeId,
  event: unknown
): UnifiedBalance[] {
  switch (exchange) {
    case 'binance':
      return parseBinanceBalance(event);
    
    case 'bybit':
      return parseBybitBalance(event);
    
    case 'okx':
      return parseOKXBalance(event);
    
    case 'bitget':
      return parseBitgetBalance(event);
    
    case 'gate':
      return parseGateBalance(event);
    
    case 'kucoin':
      return parseKuCoinBalance(event);
    
    default:
      console.warn(`Balance parsing not implemented for ${exchange}`);
      return [];
  }
}
