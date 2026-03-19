/**
 * Real Order Book Module
 * 
 * Экспорт всех компонентов модуля.
 * Поддерживаемые биржи: Binance, Bybit, OKX, Bitget, BingX
 */

// Types
export * from './types';

// Core
export { BaseOrderBookWS } from './base-orderbook-ws';
export { OrderBookManager, getOrderBookManager, resetOrderBookManager } from './orderbook-manager';
export { RealBookExecutionEngine, getExecutionEngine } from './execution-engine';

// Adapters - Binance
export { BinanceOrderBookWS, createBinanceOrderBookWS } from './adapters/binance-orderbook';

// Adapters - Bybit
export { BybitOrderBookWS, createBybitOrderBookWS } from './adapters/bybit-orderbook';

// Adapters - OKX
export { OKXOrderBookWS, createOKXOrderBookWS } from './adapters/okx-orderbook';

// Adapters - Bitget
export { BitgetOrderBookWS, createBitgetOrderBookWS } from './adapters/bitget-orderbook';

// Adapters - BingX
export { BingXOrderBookWS, createBingXOrderBookWS } from './adapters/bingx-orderbook';

// ==================== SUPPORTED EXCHANGES ====================

/**
 * Список поддерживаемых бирж с WebSocket order book
 */
export const SUPPORTED_ORDERBOOK_EXCHANGES = [
  'binance',
  'bybit',
  'okx',
  'bitget',
  'bingx',
] as const;

export type OrderBookExchange = typeof SUPPORTED_ORDERBOOK_EXCHANGES[number];

// ==================== HELPER FUNCTIONS ====================

import { OKXOrderBookWS } from './adapters/okx-orderbook';
import { BitgetOrderBookWS } from './adapters/bitget-orderbook';
import { BingXOrderBookWS } from './adapters/bingx-orderbook';

/**
 * Конвертировать символ в формат биржи
 */
export function convertSymbolForExchange(
  symbol: string,
  exchange: OrderBookExchange,
  marketType?: 'spot' | 'linear' | 'swap' | 'futures'
): string {
  switch (exchange) {
    case 'binance':
      // Binance использует стандартный формат BTCUSDT
      return symbol.toUpperCase();
    
    case 'bybit':
      // Bybit использует BTCUSDT для futures
      return symbol.toUpperCase();
    
    case 'okx':
      return OKXOrderBookWS.convertSymbol(symbol, marketType === 'spot' ? 'spot' : 'swap');
    
    case 'bitget':
      return BitgetOrderBookWS.convertSymbol(symbol, marketType === 'spot' ? 'spot' : 'futures');
    
    case 'bingx':
      return BingXOrderBookWS.convertSymbol(symbol, marketType === 'spot' ? 'spot' : 'swap');
    
    default:
      return symbol;
  }
}
