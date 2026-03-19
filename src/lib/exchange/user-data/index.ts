/**
 * User Data WebSocket Module
 * 
 * Provides unified interface for real-time user data streaming
 * across multiple cryptocurrency exchanges.
 * 
 * @example
 * ```typescript
 * import { userDataManager } from '@/lib/exchange/user-data';
 * 
 * // Connect to Binance
 * await userDataManager.connect({
 *   exchange: 'binance',
 *   credentials: {
 *     apiKey: 'xxx',
 *     apiSecret: 'yyy',
 *   },
 * });
 * 
 * // Subscribe to order updates
 * const unsubOrders = userDataManager.onOrder((order) => {
 *   console.log('Order update:', order);
 * });
 * 
 * // Subscribe to balance updates
 * const unsubBalance = userDataManager.onBalance((balances) => {
 *   console.log('Balance update:', balances);
 * });
 * 
 * // Subscribe to position updates
 * const unsubPositions = userDataManager.onPosition((position) => {
 *   console.log('Position update:', position);
 * });
 * 
 * // Cleanup
 * unsubOrders();
 * unsubBalance();
 * unsubPositions();
 * userDataManager.disconnect('binance');
 * ```
 */

// Types
export type {
  UserDataExchangeId,
  UserDataEventType,
  UserDataConfig,
  UserDataConnection,
  UserDataConnectionStatus,
  UserDataEvent,
  UserDataCallback,
  ConnectionStatusCallback,
  UnifiedOrder,
  UnifiedOrderStatus,
  UnifiedOrderType,
  UnifiedOrderSide,
  UnifiedBalance,
  UnifiedPosition,
  UnifiedPositionSide,
  UnifiedMarginType,
  UnifiedTrade,
  MarginCallWarning,
  ConnectionStatusEvent,
  ExchangeCredentials,
  ExchangeWsUserDataConfig,
} from './types';

// Configs
export {
  EXCHANGE_USER_DATA_CONFIGS,
  getWsUrl,
  requiresListenKey,
  getTopics,
} from './types';

// Manager
export { 
  UserDataWebSocketManager, 
  userDataManager 
} from './user-data-ws-manager';

// Parsers (for advanced use)
export { parseOrder } from './parsers/order-parser';
export { parseBalance } from './parsers/balance-parser';
export { parsePosition } from './parsers/position-parser';

// Auth utilities (for advanced use)
export {
  buildBybitAuthMessage,
  buildBybitSubscribeMessage,
  buildOKXAuthMessage,
  buildOKXSubscribeMessage,
  buildBitgetAuthMessage,
  buildBitgetSubscribeMessage,
  buildGateAuthMessage,
  buildKuCoinTokenRequest,
  buildKuCoinSubscribeMessage,
  buildBingXAuthMessage,
  buildBloFinAuthMessage,
} from './auth/auth-utils';
