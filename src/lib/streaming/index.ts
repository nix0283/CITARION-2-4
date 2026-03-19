/**
 * Streaming Module - Native WebSocket Streaming
 * 
 * Lock-free, thread-safe real-time data streaming from exchanges.
 * Provides unified API for order, balance, and position updates.
 * 
 * @module lib/streaming
 */

// Types
export type {
  ConnectionState,
  ConnectionStatus,
  StreamingConfig,
  StreamOrderStatus,
  StreamOrderType,
  StreamOrderSide,
  StreamPositionSide,
  StreamOrder,
  StreamOrderUpdate,
  StreamBalance,
  StreamBalanceUpdate,
  StreamPosition,
  StreamPositionUpdate,
  StreamAccountInfo,
  OrderCallback,
  BalanceCallback,
  PositionCallback,
  ConnectionCallback,
  ErrorCallback,
  Unsubscribe,
  StreamingCredentials,
  IExchangeStreamer,
  StreamingEventType,
  StreamingEvent,
  IStreamingManager,
} from './types';

// Constants
export { DEFAULT_STREAMING_CONFIG } from './types';

// Base class
export { BaseUserStream } from './base-user-stream';

// Exchange implementations
export { BinanceUserStream } from './binance-user-stream';
export { BybitPrivateStream } from './bybit-private-stream';

// TODO: Add more exchanges
// export { OKXPrivateStream } from './okx-private-stream';
// export { BitgetPrivateStream } from './bitget-private-stream';
// export { GatePrivateStream } from './gate-private-stream';
// export { MEXCPrivateStream } from './mexc-private-stream';
// export { KuCoinPrivateStream } from './kucoin-private-stream';
// export { HyperliquidStream } from './hyperliquid-stream';
// export { BlofinPrivateStream } from './blofin-private-stream';

// Unified Manager
export { 
  UnifiedStreamingManager,
  getStreamingManager,
  resetStreamingManager,
} from './unified-streaming-manager';
