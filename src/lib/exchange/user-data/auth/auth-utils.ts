/**
 * Authentication Utilities for User Data WebSocket
 * 
 * Provides signature building and authentication helpers
 * for various exchanges.
 * 
 * @module user-data/auth/auth-utils
 */

import { createHmac } from 'crypto';

// ==================== TYPES ====================

export interface AuthConfig {
  apiKey: string;
  apiSecret: string;
  passphrase?: string;
  recvWindow?: number;
}

export interface BybitAuthMessage {
  op: 'auth';
  args: [string, string, string]; // [apiKey, expires, signature]
}

export interface OKXAuthMessage {
  op: 'login';
  args: [{
    apiKey: string;
    passphrase: string;
    timestamp: string;
    sign: string;
  }];
}

export interface BitgetAuthMessage {
  op: 'login';
  args: [{
    apiKey: string;
    passphrase: string;
    timestamp: string;
    sign: string;
  }];
}

export interface GateAuthMessage {
  time: number;
  channel: string;
  event: 'api';
  auth: {
    method: 'api_key' | 'hmac';
    KEY: string;
    SIGN: string;
  };
}

// ==================== TIMESTAMP UTILITIES ====================

/**
 * Get current timestamp in milliseconds
 */
export function getTimestampMs(): number {
  return Date.now();
}

/**
 * Get current timestamp in seconds
 */
export function getTimestampSec(): number {
  return Math.floor(Date.now() / 1000);
}

/**
 * Get expires timestamp for Bybit (milliseconds + recv_window)
 */
export function getExpiresTimestamp(recvWindow: number = 5000): number {
  return Date.now() + recvWindow;
}

// ==================== SIGNATURE BUILDERS ====================

/**
 * Create HMAC-SHA256 signature
 */
export function hmacSha256(secret: string, message: string): string {
  return createHmac('sha256', secret)
    .update(message)
    .digest('hex');
}

/**
 * Create HMAC-SHA256 signature with Base64 output
 */
export function hmacSha256Base64(secret: string, message: string): string {
  return createHmac('sha256', secret)
    .update(message)
    .digest('base64');
}

// ==================== BINANCE ====================

/**
 * Binance signature for REST API
 * HMAC-SHA256 of query string
 */
export function buildBinanceSignature(
  apiSecret: string,
  queryString: string
): string {
  return hmacSha256(apiSecret, queryString);
}

/**
 * Build Binance authenticated request
 */
export function buildBinanceAuthRequest(
  apiKey: string,
  apiSecret: string,
  endpoint: string,
  params: Record<string, string | number> = {}
): { url: string; headers: Record<string, string> } {
  const timestamp = getTimestampMs();
  const queryParams = new URLSearchParams({
    ...params,
    timestamp: timestamp.toString(),
    recvWindow: '5000',
  });
  
  const queryString = queryParams.toString();
  const signature = buildBinanceSignature(apiSecret, queryString);
  
  return {
    url: `${endpoint}?${queryString}&signature=${signature}`,
    headers: {
      'X-MBX-APIKEY': apiKey,
      'Content-Type': 'application/json',
    },
  };
}

// ==================== BYBIT ====================

/**
 * Build Bybit WebSocket auth message
 * 
 * @param apiKey - API Key
 * @param apiSecret - API Secret
 * @param recvWindow - Request validity window (default 5000ms)
 * @returns Auth message to send via WebSocket
 */
export function buildBybitAuthMessage(
  apiKey: string,
  apiSecret: string,
  recvWindow: number = 5000
): BybitAuthMessage {
  const expires = getExpiresTimestamp(recvWindow);
  const signature = hmacSha256(apiSecret, `${apiKey}${expires}${recvWindow}`);
  
  return {
    op: 'auth',
    args: [apiKey, expires.toString(), signature],
  };
}

/**
 * Build Bybit V5 subscription message
 */
export function buildBybitSubscribeMessage(topics: string[]): { op: 'subscribe'; args: string[] } {
  return {
    op: 'subscribe',
    args: topics,
  };
}

// ==================== OKX ====================

/**
 * Build OKX WebSocket auth message
 * 
 * @param apiKey - API Key
 * @param apiSecret - API Secret
 * @param passphrase - API Passphrase
 * @returns Auth message to send via WebSocket
 */
export function buildOKXAuthMessage(
  apiKey: string,
  apiSecret: string,
  passphrase: string
): OKXAuthMessage {
  const timestamp = getTimestampSec().toString();
  const method = 'GET';
  const requestPath = '/users/self/verify';
  const body = '';
  
  const signString = timestamp + method + requestPath + body;
  const sign = hmacSha256Base64(apiSecret, signString);
  
  return {
    op: 'login',
    args: [{
      apiKey,
      passphrase,
      timestamp,
      sign,
    }],
  };
}

/**
 * Build OKX subscription message
 */
export function buildOKXSubscribeMessage(
  channel: string,
  instType?: string,
  instId?: string
): { op: 'subscribe'; args: Array<{ channel: string; instType?: string; instId?: string }> } {
  const arg: { channel: string; instType?: string; instId?: string } = { channel };
  if (instType) arg.instType = instType;
  if (instId) arg.instId = instId;
  
  return {
    op: 'subscribe',
    args: [arg],
  };
}

// ==================== BITGET ====================

/**
 * Build Bitget WebSocket auth message
 * 
 * @param apiKey - API Key
 * @param apiSecret - API Secret
 * @param passphrase - API Passphrase
 * @returns Auth message to send via WebSocket
 */
export function buildBitgetAuthMessage(
  apiKey: string,
  apiSecret: string,
  passphrase: string
): BitgetAuthMessage {
  const timestamp = getTimestampMs().toString();
  const method = 'GET';
  const requestPath = '/user/verify';
  
  const signString = timestamp + method + requestPath;
  const sign = hmacSha256Base64(apiSecret, signString);
  
  return {
    op: 'login',
    args: [{
      apiKey,
      passphrase,
      timestamp,
      sign,
    }],
  };
}

/**
 * Build Bitget subscription message
 */
export function buildBitgetSubscribeMessage(
  instType: string,
  channel: string,
  instId?: string
): { op: 'subscribe'; args: Array<{ instType: string; channel: string; instId?: string }> } {
  const arg: { instType: string; channel: string; instId?: string } = { instType, channel };
  if (instId) arg.instId = instId;
  
  return {
    op: 'subscribe',
    args: [arg],
  };
}

// ==================== GATE.IO ====================

/**
 * Build Gate.io WebSocket auth message
 * 
 * @param apiKey - API Key
 * @param apiSecret - API Secret
 * @param channel - Channel to subscribe
 * @returns Auth message to send via WebSocket
 */
export function buildGateAuthMessage(
  apiKey: string,
  apiSecret: string,
  channel: string
): GateAuthMessage {
  const time = getTimestampSec();
  const event = 'api';
  
  // Sign: channel + event + time
  const signString = channel + event + time.toString();
  const sign = hmacSha256(apiSecret, signString);
  
  return {
    time,
    channel,
    event: 'api',
    auth: {
      method: 'hmac',
      KEY: apiKey,
      SIGN: sign,
    },
  };
}

// ==================== KUCOIN ====================

/**
 * KuCoin token response
 */
export interface KuCoinTokenResponse {
  code: string;
  data: {
    token: string;
    instanceServers: Array<{
      endpoint: string;
      protocol: string;
      encrypt: boolean;
      pingInterval: number;
      pongTimeout: number;
    }>;
  };
}

/**
 * Build KuCoin token request
 * This is used to get WebSocket connection token via REST API
 */
export function buildKuCoinTokenRequest(
  apiKey: string,
  apiSecret: string,
  passphrase: string,
  isPrivate: boolean = true
): { url: string; headers: Record<string, string>; body: string } {
  const baseUrl = 'https://api.kucoin.com';
  const endpoint = isPrivate ? '/api/v1/bullet-private' : '/api/v1/bullet-public';
  const method = 'POST';
  const body = '';
  const now = Date.now();
  const strToSign = now.toString() + method + endpoint + body;
  
  const signature = hmacSha256Base64(apiSecret, strToSign);
  const passphraseSign = hmacSha256Base64(apiSecret, passphrase);
  
  return {
    url: baseUrl + endpoint,
    headers: {
      'KC-API-KEY': apiKey,
      'KC-API-SIGN': signature,
      'KC-API-TIMESTAMP': now.toString(),
      'KC-API-PASSPHRASE': passphraseSign,
      'KC-API-KEY-VERSION': '2',
      'Content-Type': 'application/json',
    },
    body,
  };
}

/**
 * Build KuCoin subscription message
 */
export function buildKuCoinSubscribeMessage(topic: string): { id: string; type: 'subscribe'; topic: string; privateChannel: boolean; response: boolean } {
  return {
    id: Date.now().toString(),
    type: 'subscribe',
    topic,
    privateChannel: true,
    response: true,
  };
}

// ==================== BINGX ====================

/**
 * Build BingX WebSocket auth message
 */
export function buildBingXAuthMessage(
  apiKey: string,
  apiSecret: string
): { id: string; reqType: 'auth'; timestamp: string; signature: string } {
  const timestamp = getTimestampMs().toString();
  const signString = `timestamp=${timestamp}`;
  const signature = hmacSha256(apiSecret, signString);
  
  return {
    id: Date.now().toString(),
    reqType: 'auth',
    timestamp,
    signature,
  };
}

// ==================== BLOFIN ====================

/**
 * Build BloFin WebSocket auth message
 * BloFin uses OKX-compatible auth
 */
export function buildBloFinAuthMessage(
  apiKey: string,
  apiSecret: string,
  passphrase: string
): OKXAuthMessage {
  // BloFin uses same auth as OKX
  return buildOKXAuthMessage(apiKey, apiSecret, passphrase);
}

// ==================== HYPERLIQUID ====================

/**
 * HyperLiquid uses wallet signature (EOA)
 * This is different from other exchanges - requires wallet connection
 */
export interface HyperLiquidAuthMessage {
  method: 'subscribe';
  subscription: {
    user: string; // Wallet address
  };
}

/**
 * Build HyperLiquid subscription message
 */
export function buildHyperLiquidSubscribeMessage(walletAddress: string): HyperLiquidAuthMessage {
  return {
    method: 'subscribe',
    subscription: {
      user: walletAddress,
    },
  };
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Create auth message for any supported exchange
 */
export function createAuthMessage(
  exchange: string,
  config: AuthConfig
): unknown {
  switch (exchange) {
    case 'bybit':
      return buildBybitAuthMessage(config.apiKey, config.apiSecret, config.recvWindow);
    
    case 'okx':
      if (!config.passphrase) throw new Error('OKX requires passphrase');
      return buildOKXAuthMessage(config.apiKey, config.apiSecret, config.passphrase);
    
    case 'bitget':
      if (!config.passphrase) throw new Error('Bitget requires passphrase');
      return buildBitgetAuthMessage(config.apiKey, config.apiSecret, config.passphrase);
    
    case 'gate':
      return buildGateAuthMessage(config.apiKey, config.apiSecret, 'spot.orders');
    
    case 'bingx':
      return buildBingXAuthMessage(config.apiKey, config.apiSecret);
    
    case 'blofin':
      if (!config.passphrase) throw new Error('BloFin requires passphrase');
      return buildBloFinAuthMessage(config.apiKey, config.apiSecret, config.passphrase);
    
    case 'binance':
    case 'kucoin':
      // These exchanges use different auth flow (listen key or token)
      return null;
    
    default:
      throw new Error(`Unsupported exchange: ${exchange}`);
  }
}
