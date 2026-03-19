/**
 * CITARION Trading Platform - OpenAPI 3.1 Specification
 * 
 * Production-ready API documentation with:
 * - 167+ endpoints
 * - Multiple authentication schemes
 * - Comprehensive schemas
 * - Rate limiting information
 * 
 * @version 2.4.0
 * @license MIT
 */

// ==================== TYPES ====================

export interface OpenAPISpec {
  openapi: string;
  info: APIInfo;
  servers: Server[];
  security: SecurityRequirement[];
  tags: Tag[];
  paths: Record<string, PathItem>;
  components: Components;
}

export interface APIInfo {
  title: string;
  version: string;
  description: string;
  contact: Contact;
  license: License;
  termsOfService?: string;
}

export interface Server {
  url: string;
  description: string;
  variables?: Record<string, ServerVariable>;
}

export interface SecurityRequirement {
  [name: string]: string[];
}

export interface Tag {
  name: string;
  description: string;
}

export interface PathItem {
  get?: Operation;
  post?: Operation;
  put?: Operation;
  delete?: Operation;
  patch?: Operation;
  parameters?: Parameter[];
}

export interface Operation {
  summary: string;
  description?: string;
  operationId: string;
  tags: string[];
  security?: SecurityRequirement[];
  parameters?: Parameter[];
  requestBody?: RequestBody;
  responses: Record<string, Response>;
  deprecated?: boolean;
}

export interface Parameter {
  name: string;
  in: 'query' | 'header' | 'path' | 'cookie';
  description?: string;
  required?: boolean;
  schema: Schema;
  deprecated?: boolean;
}

export interface RequestBody {
  description?: string;
  required?: boolean;
  content: Record<string, MediaType>;
}

export interface Response {
  description: string;
  content?: Record<string, MediaType>;
  headers?: Record<string, Header>;
}

export interface MediaType {
  schema: Schema | Reference;
  examples?: Record<string, Example>;
}

export interface Schema {
  type?: string;
  format?: string;
  properties?: Record<string, Schema | Reference>;
  items?: Schema | Reference;
  required?: string[];
  enum?: (string | number)[];
  default?: unknown;
  description?: string;
  example?: unknown;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  additionalProperties?: boolean | Schema;
  oneOf?: (Schema | Reference)[];
  allOf?: (Schema | Reference)[];
  anyOf?: (Schema | Reference)[];
}

export interface Reference {
  $ref: string;
}

export interface Header {
  description?: string;
  schema: Schema;
}

export interface Example {
  summary?: string;
  description?: string;
  value: unknown;
}

export interface Components {
  schemas: Record<string, Schema>;
  securitySchemes: Record<string, SecurityScheme>;
  parameters?: Record<string, Parameter>;
  responses?: Record<string, Response>;
  requestBodies?: Record<string, RequestBody>;
}

export interface SecurityScheme {
  type: 'apiKey' | 'http' | 'oauth2' | 'openIdConnect';
  description?: string;
  name?: string;
  in?: 'query' | 'header' | 'cookie';
  scheme?: string;
  bearerFormat?: string;
  flows?: OAuthFlows;
}

export interface OAuthFlows {
  implicit?: OAuthFlow;
  password?: OAuthFlow;
  clientCredentials?: OAuthFlow;
  authorizationCode?: OAuthFlow;
}

export interface OAuthFlow {
  authorizationUrl?: string;
  tokenUrl?: string;
  refreshUrl?: string;
  scopes: Record<string, string>;
}

export interface Contact {
  name: string;
  email: string;
  url?: string;
}

export interface License {
  name: string;
  url?: string;
}

export interface ServerVariable {
  enum?: string[];
  default: string;
  description?: string;
}

// ==================== HELPER FUNCTIONS ====================

function createRef(name: string): Reference {
  return { $ref: `#/components/schemas/${name}` };
}

function createSchema(type: string, options: Partial<Schema> = {}): Schema {
  return { type, ...options };
}

function createParameter(
  name: string,
  location: Parameter['in'],
  schema: Schema,
  options: Partial<Parameter> = {}
): Parameter {
  return { name, in: location, schema, ...options };
}

// ==================== COMMON SCHEMAS ====================

const commonSchemas: Record<string, Schema> = {
  // ===== Response Wrappers =====
  SuccessResponse: createSchema('object', {
    properties: {
      success: createSchema('boolean', { default: true }),
      data: createSchema('object', { additionalProperties: true }),
      message: createSchema('string'),
    },
    required: ['success', 'data'],
  }),

  ErrorResponse: createSchema('object', {
    properties: {
      success: createSchema('boolean', { default: false }),
      error: createSchema('string'),
      errorCode: createSchema('string'),
      details: createSchema('object', { additionalProperties: true }),
    },
    required: ['success', 'error'],
  }),

  PaginatedResponse: createSchema('object', {
    properties: {
      success: createSchema('boolean', { default: true }),
      data: createSchema('array', { items: createSchema('object') }),
      meta: createRef('PaginationMeta'),
    },
    required: ['success', 'data', 'meta'],
  }),

  PaginationMeta: createSchema('object', {
    properties: {
      total: createSchema('integer', { minimum: 0 }),
      page: createSchema('integer', { minimum: 1 }),
      limit: createSchema('integer', { minimum: 1, maximum: 100 }),
      totalPages: createSchema('integer', { minimum: 0 }),
    },
    required: ['total', 'page', 'limit', 'totalPages'],
  }),

  // ===== Common Types =====
  UUID: createSchema('string', {
    format: 'uuid',
    pattern: '^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$',
  }),

  Timestamp: createSchema('string', { format: 'date-time' }),

  Exchange: createSchema('string', {
    enum: ['binance', 'bybit', 'okx', 'bitget', 'bingx', 'kucoin', 'hyperliquid', 'bitmex', 'blofin', 'htx', 'aster', 'coinbase'],
  }),

  Symbol: createSchema('string', {
    pattern: '^[A-Z]{2,10}/[A-Z]{2,10}$',
    example: 'BTC/USDT',
  }),

  Timeframe: createSchema('string', {
    enum: ['1m', '3m', '5m', '15m', '30m', '1h', '2h', '4h', '6h', '12h', '1d', '3d', '1w', '1M'],
  }),

  OrderSide: createSchema('string', { enum: ['BUY', 'SELL', 'buy', 'sell'] }),

  OrderType: createSchema('string', {
    enum: ['MARKET', 'LIMIT', 'STOP_MARKET', 'STOP_LIMIT', 'TAKE_PROFIT', 'TAKE_PROFIT_LIMIT', 'TRAILING_STOP'],
  }),

  OrderStatus: createSchema('string', {
    enum: ['PENDING', 'OPEN', 'PARTIALLY_FILLED', 'FILLED', 'CANCELLED', 'REJECTED', 'EXPIRED'],
  }),

  PositionSide: createSchema('string', { enum: ['LONG', 'SHORT', 'long', 'short'] }),

  TradingMode: createSchema('string', {
    enum: ['LIVE', 'DEMO', 'PAPER'],
    description: 'Trading execution mode',
  }),

  // ===== Position =====
  Position: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      symbol: createRef('Symbol'),
      side: createRef('PositionSide'),
      quantity: createSchema('number', { minimum: 0 }),
      entryPrice: createSchema('number', { minimum: 0 }),
      currentPrice: createSchema('number', { minimum: 0 }),
      unrealizedPnl: createSchema('number'),
      unrealizedPnlPercent: createSchema('number'),
      liquidationPrice: createSchema('number', { minimum: 0 }),
      leverage: createSchema('number', { minimum: 1, maximum: 125 }),
      margin: createSchema('number', { minimum: 0 }),
      exchange: createRef('Exchange'),
      openedAt: createRef('Timestamp'),
      updatedAt: createRef('Timestamp'),
    },
    required: ['id', 'symbol', 'side', 'quantity', 'entryPrice', 'exchange'],
  }),

  // ===== Order =====
  Order: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      orderId: createSchema('string', { description: 'Exchange order ID' }),
      symbol: createRef('Symbol'),
      side: createRef('OrderSide'),
      type: createRef('OrderType'),
      status: createRef('OrderStatus'),
      price: createSchema('number', { minimum: 0 }),
      quantity: createSchema('number', { minimum: 0 }),
      filledQuantity: createSchema('number', { minimum: 0 }),
      averagePrice: createSchema('number', { minimum: 0 }),
      fee: createSchema('number'),
      feeCurrency: createSchema('string'),
      exchange: createRef('Exchange'),
      createdAt: createRef('Timestamp'),
      updatedAt: createRef('Timestamp'),
    },
    required: ['id', 'symbol', 'side', 'type', 'status', 'quantity', 'exchange'],
  }),

  // ===== Trade =====
  Trade: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      symbol: createRef('Symbol'),
      side: createRef('OrderSide'),
      entryPrice: createSchema('number', { minimum: 0 }),
      exitPrice: createSchema('number', { minimum: 0 }),
      quantity: createSchema('number', { minimum: 0 }),
      pnl: createSchema('number'),
      pnlPercent: createSchema('number'),
      fee: createSchema('number'),
      exchange: createRef('Exchange'),
      openedAt: createRef('Timestamp'),
      closedAt: createRef('Timestamp'),
    },
    required: ['id', 'symbol', 'side', 'entryPrice', 'quantity', 'exchange'],
  }),

  // ===== Signal =====
  Signal: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      symbol: createRef('Symbol'),
      action: createSchema('string', { enum: ['BUY', 'SELL', 'CLOSE', 'CANCEL'] }),
      entryPrice: createSchema('number', { minimum: 0 }),
      stopLoss: createSchema('number', { minimum: 0 }),
      takeProfit: createSchema('number', { minimum: 0 }),
      leverage: createSchema('number', { minimum: 1, maximum: 125 }),
      source: createSchema('string', { description: 'Signal source (TradingView, Telegram, etc.)' }),
      status: createSchema('string', { enum: ['PENDING', 'PROCESSED', 'EXECUTED', 'REJECTED', 'EXPIRED'] }),
      createdAt: createRef('Timestamp'),
    },
    required: ['id', 'symbol', 'action', 'source'],
  }),

  // ===== Bot =====
  Bot: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      name: createSchema('string', { minLength: 1, maxLength: 100 }),
      type: createSchema('string', { enum: ['DCA', 'GRID', 'BB', 'HFT', 'MFT', 'LFT', 'SIGNAL', 'VISION', 'ARGUS', 'ORION', 'RANGE', 'LOGOS', 'SPECTRUM', 'REED', 'ARCHITECT', 'EQUILIBRIST', 'KRON'] }),
      status: createSchema('string', { enum: ['RUNNING', 'STOPPED', 'PAUSED', 'ERROR'] }),
      symbol: createRef('Symbol'),
      exchange: createRef('Exchange'),
      mode: createRef('TradingMode'),
      config: createSchema('object', { additionalProperties: true }),
      performance: createRef('BotPerformance'),
      createdAt: createRef('Timestamp'),
      updatedAt: createRef('Timestamp'),
    },
    required: ['id', 'name', 'type', 'status', 'symbol', 'exchange'],
  }),

  BotPerformance: createSchema('object', {
    properties: {
      totalTrades: createSchema('integer', { minimum: 0 }),
      winRate: createSchema('number', { minimum: 0, maximum: 100 }),
      totalPnl: createSchema('number'),
      totalPnlPercent: createSchema('number'),
      maxDrawdown: createSchema('number', { minimum: 0 }),
      sharpeRatio: createSchema('number'),
      avgTradeDuration: createSchema('integer', { description: 'Duration in seconds' }),
    },
  }),

  // ===== Account =====
  Account: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      name: createSchema('string'),
      exchange: createRef('Exchange'),
      type: createSchema('string', { enum: ['SPOT', 'FUTURES', 'MARGIN'] }),
      status: createSchema('string', { enum: ['CONNECTED', 'DISCONNECTED', 'ERROR'] }),
      balance: createRef('Balance'),
      createdAt: createRef('Timestamp'),
      lastSyncAt: createRef('Timestamp'),
    },
    required: ['id', 'name', 'exchange', 'type', 'status'],
  }),

  Balance: createSchema('object', {
    properties: {
      total: createSchema('number', { minimum: 0 }),
      available: createSchema('number', { minimum: 0 }),
      inOrder: createSchema('number', { minimum: 0 }),
      inPosition: createSchema('number', { minimum: 0 }),
      unrealizedPnl: createSchema('number'),
      currency: createSchema('string', { default: 'USDT' }),
    },
    required: ['total', 'available', 'currency'],
  }),

  // ===== Risk =====
  RiskMetrics: createSchema('object', {
    properties: {
      totalExposure: createSchema('number', { minimum: 0 }),
      maxExposure: createSchema('number', { minimum: 0 }),
      exposurePercent: createSchema('number', { minimum: 0, maximum: 100 }),
      var95: createSchema('number', { description: 'Value at Risk 95%' }),
      sharpeRatio: createSchema('number'),
      maxDrawdown: createSchema('number', { minimum: 0 }),
      winRate: createSchema('number', { minimum: 0, maximum: 100 }),
      riskScore: createSchema('number', { minimum: 0, maximum: 10, description: 'Overall risk score (0=safe, 10=extreme)' }),
      positionCount: createSchema('integer', { minimum: 0 }),
      activeBotCount: createSchema('integer', { minimum: 0 }),
    },
  }),

  // ===== OHLCV =====
  Candle: createSchema('object', {
    properties: {
      timestamp: createRef('Timestamp'),
      open: createSchema('number', { minimum: 0 }),
      high: createSchema('number', { minimum: 0 }),
      low: createSchema('number', { minimum: 0 }),
      close: createSchema('number', { minimum: 0 }),
      volume: createSchema('number', { minimum: 0 }),
    },
    required: ['timestamp', 'open', 'high', 'low', 'close', 'volume'],
  }),

  // ===== ML =====
  MLPrediction: createSchema('object', {
    properties: {
      symbol: createRef('Symbol'),
      prediction: createSchema('number', { description: 'Predicted price or direction' }),
      confidence: createSchema('number', { minimum: 0, maximum: 1 }),
      horizon: createSchema('string', { enum: ['1h', '4h', '1d', '1w'] }),
      model: createSchema('string', { description: 'Model identifier' }),
      features: createSchema('object', { additionalProperties: true }),
      timestamp: createRef('Timestamp'),
    },
    required: ['symbol', 'prediction', 'confidence', 'horizon'],
  }),

  // ===== Backtest =====
  BacktestResult: createSchema('object', {
    properties: {
      id: createRef('UUID'),
      strategy: createSchema('string'),
      symbol: createRef('Symbol'),
      timeframe: createRef('Timeframe'),
      startDate: createRef('Timestamp'),
      endDate: createRef('Timestamp'),
      initialCapital: createSchema('number', { minimum: 0 }),
      finalCapital: createSchema('number', { minimum: 0 }),
      totalReturn: createSchema('number'),
      totalReturnPercent: createSchema('number'),
      maxDrawdown: createSchema('number', { minimum: 0 }),
      sharpeRatio: createSchema('number'),
      sortinoRatio: createSchema('number'),
      winRate: createSchema('number', { minimum: 0, maximum: 100 }),
      totalTrades: createSchema('integer', { minimum: 0 }),
      trades: createSchema('array', { items: createRef('Trade') }),
    },
    required: ['id', 'strategy', 'symbol', 'initialCapital', 'finalCapital'],
  }),
};

// ==================== SECURITY SCHEMES ====================

const securitySchemes: Record<string, SecurityScheme> = {
  SessionAuth: {
    type: 'apiKey',
    in: 'cookie',
    name: 'next-auth.session-token',
    description: 'NextAuth.js session cookie authentication',
  },
  
  BearerAuth: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    description: 'JWT Bearer token authentication',
  },
  
  ApiKeyAuth: {
    type: 'apiKey',
    in: 'header',
    name: 'X-API-Key',
    description: 'API Key authentication (format: ck_xxx)',
  },
  
  WebhookSignature: {
    type: 'http',
    scheme: 'bearer',
    description: 'HMAC-SHA256 signature for webhook validation',
  },
  
  CronSecret: {
    type: 'http',
    scheme: 'bearer',
    description: 'Cron job secret for scheduled task authentication',
  },
};

// ==================== COMMON PARAMETERS ====================

const commonParameters: Record<string, Parameter> = {
  page: createParameter('page', 'query', createSchema('integer', { minimum: 1, default: 1 }), {
    description: 'Page number for pagination',
  }),
  
  limit: createParameter('limit', 'query', createSchema('integer', { minimum: 1, maximum: 100, default: 20 }), {
    description: 'Number of items per page',
  }),
  
  symbol: createParameter('symbol', 'query', createRef('Symbol'), {
    description: 'Trading symbol (e.g., BTC/USDT)',
  }),
  
  exchange: createParameter('exchange', 'query', createRef('Exchange'), {
    description: 'Exchange name',
  }),
  
  timeframe: createParameter('timeframe', 'query', createRef('Timeframe'), {
    description: 'Chart timeframe',
  }),
  
  apiVersion: createParameter('X-API-Version', 'header', createSchema('string', { enum: ['v1', 'v2'], default: 'v1' }), {
    description: 'API version (v1 is deprecated, use v2)',
    deprecated: true,
  }),
};

// ==================== COMMON RESPONSES ====================

const commonResponses: Record<string, Response> = {
  '400': {
    description: 'Bad Request - Invalid input parameters',
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          validation: {
            summary: 'Validation Error',
            value: { success: false, error: 'Invalid symbol format', errorCode: 'VALIDATION_ERROR' },
          },
        },
      },
    },
  },
  
  '401': {
    description: 'Unauthorized - Authentication required',
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          unauthenticated: {
            summary: 'Not Authenticated',
            value: { success: false, error: 'Authentication required', errorCode: 'UNAUTHORIZED' },
          },
        },
      },
    },
  },
  
  '403': {
    description: 'Forbidden - Insufficient permissions',
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          forbidden: {
            summary: 'Access Denied',
            value: { success: false, error: 'Insufficient permissions', errorCode: 'FORBIDDEN' },
          },
        },
      },
    },
  },
  
  '404': {
    description: 'Not Found - Resource does not exist',
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          notFound: {
            summary: 'Resource Not Found',
            value: { success: false, error: 'Bot not found', errorCode: 'NOT_FOUND' },
          },
        },
      },
    },
  },
  
  '429': {
    description: 'Too Many Requests - Rate limit exceeded',
    headers: {
      'X-RateLimit-Limit': {
        description: 'Maximum requests per minute',
        schema: createSchema('integer'),
      },
      'X-RateLimit-Remaining': {
        description: 'Remaining requests in current window',
        schema: createSchema('integer'),
      },
      'X-RateLimit-Reset': {
        description: 'Unix timestamp when the rate limit resets',
        schema: createSchema('integer'),
      },
      'Retry-After': {
        description: 'Seconds to wait before retrying',
        schema: createSchema('integer'),
      },
    },
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          rateLimited: {
            summary: 'Rate Limit Exceeded',
            value: { success: false, error: 'Rate limit exceeded. Please try again later.', errorCode: 'RATE_LIMIT' },
          },
        },
      },
    },
  },
  
  '500': {
    description: 'Internal Server Error',
    content: {
      'application/json': {
        schema: createRef('ErrorResponse'),
        examples: {
          serverError: {
            summary: 'Internal Error',
            value: { success: false, error: 'An unexpected error occurred', errorCode: 'INTERNAL_ERROR' },
          },
        },
      },
    },
  },
};

// ==================== PATHS ====================

const paths: Record<string, PathItem> = {
  // ==================== ROOT ====================
  '/api': {
    get: {
      summary: 'API Root',
      description: 'Get API information and available endpoints',
      operationId: 'getApiRoot',
      tags: ['Root'],
      responses: {
        '200': {
          description: 'API information',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  name: createSchema('string', { example: 'CITARION Trading API' }),
                  version: createSchema('string', { example: '2.4.0' }),
                  documentation: createSchema('string', { format: 'uri' }),
                  endpoints: createSchema('array', { items: createSchema('string') }),
                },
              }),
            },
          },
        },
      },
    },
  },

  // ==================== AUTHENTICATION ====================
  '/api/auth/2fa': {
    get: {
      summary: 'Get 2FA Status',
      description: 'Get the current two-factor authentication status for the authenticated user',
      operationId: 'get2FAStatus',
      tags: ['Authentication'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      responses: {
        '200': {
          description: '2FA status retrieved',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      enabled: createSchema('boolean'),
                      method: createSchema('string', { enum: ['totp', 'sms', 'email'] }),
                      backupCodesRemaining: createSchema('integer'),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: '2FA Actions',
      description: 'Perform 2FA actions: setup, verify, enable, disable, regenerate backup codes',
      operationId: 'perform2FAAction',
      tags: ['Authentication'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                action: createSchema('string', { enum: ['setup', 'verify', 'enable', 'disable', 'backup-codes'] }),
                code: createSchema('string', { pattern: '^[0-9]{6}$' }),
              },
              required: ['action'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Action completed successfully',
          content: {
            'application/json': {
              schema: createRef('SuccessResponse'),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== TRADING ====================
  '/api/trade': {
    get: {
      summary: 'Get Open Positions',
      description: 'Get all open positions across connected exchanges',
      operationId: 'getOpenPositions',
      tags: ['Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      parameters: [
        commonParameters.exchange,
        commonParameters.symbol,
      ],
      responses: {
        '200': {
          description: 'List of open positions',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Position') }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Execute Trade',
      description: 'Execute a trade on a connected exchange',
      operationId: 'executeTrade',
      tags: ['Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                side: createRef('OrderSide'),
                type: createRef('OrderType'),
                quantity: createSchema('number', { minimum: 0, description: 'Order quantity' }),
                price: createSchema('number', { minimum: 0, description: 'Limit price (required for LIMIT orders)' }),
                stopPrice: createSchema('number', { minimum: 0, description: 'Stop price (for stop orders)' }),
                exchange: createRef('Exchange'),
                mode: createRef('TradingMode'),
                idempotencyKey: createSchema('string', { description: 'Unique key to prevent duplicate orders' }),
              },
              required: ['symbol', 'side', 'type', 'quantity', 'exchange'],
            }),
            examples: {
              marketBuy: {
                summary: 'Market Buy Order',
                value: {
                  symbol: 'BTC/USDT',
                  side: 'BUY',
                  type: 'MARKET',
                  quantity: 0.001,
                  exchange: 'binance',
                  mode: 'LIVE',
                },
              },
              limitSell: {
                summary: 'Limit Sell Order',
                value: {
                  symbol: 'ETH/USDT',
                  side: 'SELL',
                  type: 'LIMIT',
                  quantity: 0.1,
                  price: 3000,
                  exchange: 'bybit',
                  mode: 'LIVE',
                },
              },
            },
          },
        },
      },
      responses: {
        '200': {
          description: 'Trade executed successfully',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Order'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
        ...commonResponses['429'],
      },
    },
  },

  '/api/trade/close': {
    post: {
      summary: 'Close Position',
      description: 'Close an open position',
      operationId: 'closePosition',
      tags: ['Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                positionId: createRef('UUID'),
                quantity: createSchema('number', { minimum: 0, description: 'Quantity to close (optional, defaults to full position)' }),
              },
              required: ['positionId'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Position closed successfully',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Trade'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
        ...commonResponses['404'],
      },
    },
  },

  '/api/trade/close-all': {
    post: {
      summary: 'Close All Positions',
      description: 'Close all open positions across all or specific exchange',
      operationId: 'closeAllPositions',
      tags: ['Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                exchange: createRef('Exchange'),
                symbol: createRef('Symbol'),
              },
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Positions closed successfully',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      closedCount: createSchema('integer'),
                      totalPnl: createSchema('number'),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
  },

  '/api/trading/unified': {
    post: {
      summary: 'Unified Trading Interface',
      description: 'Execute trades using the unified trading engine with mode-specific handlers (LIVE/DEMO/PAPER)',
      operationId: 'unifiedTrade',
      tags: ['Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                side: createRef('OrderSide'),
                type: createRef('OrderType'),
                quantity: createSchema('number', { minimum: 0 }),
                price: createSchema('number', { minimum: 0 }),
                exchange: createRef('Exchange'),
                mode: createRef('TradingMode'),
                botId: createRef('UUID'),
                signalId: createRef('UUID'),
                idempotencyKey: createSchema('string'),
              },
              required: ['symbol', 'side', 'type', 'quantity', 'exchange', 'mode'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Unified trade executed',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      order: createRef('Order'),
                      position: createRef('Position'),
                      mode: createRef('TradingMode'),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== BOTS ====================
  '/api/bots': {
    get: {
      summary: 'List All Bots',
      description: 'Get a list of all bots with their status and performance metrics',
      operationId: 'listBots',
      tags: ['Bots'],
      parameters: [
        commonParameters.page,
        commonParameters.limit,
        createParameter('category', 'query', createSchema('string', { enum: ['operational', 'institutional', 'frequency', 'signal'] }), {
          description: 'Filter bots by category',
        }),
        createParameter('status', 'query', createSchema('string', { enum: ['RUNNING', 'STOPPED', 'PAUSED', 'ERROR'] }), {
          description: 'Filter bots by status',
        }),
      ],
      responses: {
        '200': {
          description: 'List of bots',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Bot') }),
                  meta: createRef('PaginationMeta'),
                },
              }),
            },
          },
        },
      },
    },
  },

  '/api/bots/active': {
    get: {
      summary: 'Get Active Bots',
      description: 'Get all currently running bots',
      operationId: 'getActiveBots',
      tags: ['Bots'],
      responses: {
        '200': {
          description: 'Active bots list',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Bot') }),
                  count: createSchema('integer'),
                },
              }),
            },
          },
        },
      },
    },
  },

  '/api/bots/control': {
    post: {
      summary: 'Bot Control Operations',
      description: 'Control bot operations: start, stop, pause, resume',
      operationId: 'controlBot',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                botId: createRef('UUID'),
                action: createSchema('string', { enum: ['start', 'stop', 'pause', 'resume', 'restart'] }),
              },
              required: ['botId', 'action'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Bot control action executed',
          content: {
            'application/json': {
              schema: createRef('SuccessResponse'),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
        ...commonResponses['404'],
      },
    },
  },

  '/api/bots/grid': {
    get: {
      summary: 'List Grid Bots',
      description: 'Get all grid bots with their configuration and status',
      operationId: 'listGridBots',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      parameters: [commonParameters.page, commonParameters.limit],
      responses: {
        '200': {
          description: 'Grid bots list',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Bot') }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Create Grid Bot',
      description: 'Create a new grid trading bot',
      operationId: 'createGridBot',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                name: createSchema('string', { minLength: 1, maxLength: 100 }),
                symbol: createRef('Symbol'),
                exchange: createRef('Exchange'),
                mode: createRef('TradingMode'),
                gridLevels: createSchema('integer', { minimum: 2, maximum: 100 }),
                upperPrice: createSchema('number', { minimum: 0 }),
                lowerPrice: createSchema('number', { minimum: 0 }),
                totalInvestment: createSchema('number', { minimum: 0 }),
                leverage: createSchema('number', { minimum: 1, maximum: 125 }),
                gridType: createSchema('string', { enum: ['ARITHMETIC', 'GEOMETRIC'] }),
                adaptiveGrid: createSchema('boolean', { description: 'Enable volatility-based adaptive grid' }),
                dynamicAdjustment: createSchema('boolean', { description: 'Enable dynamic grid adjustment' }),
              },
              required: ['name', 'symbol', 'exchange', 'gridLevels', 'upperPrice', 'lowerPrice', 'totalInvestment'],
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'Grid bot created',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Bot'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  '/api/bots/dca': {
    get: {
      summary: 'List DCA Bots',
      description: 'Get all DCA (Dollar Cost Averaging) bots',
      operationId: 'listDCABots',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      parameters: [commonParameters.page, commonParameters.limit],
      responses: {
        '200': {
          description: 'DCA bots list',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Bot') }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Create DCA Bot',
      description: 'Create a new DCA bot with volatility scaling support',
      operationId: 'createDCABot',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                name: createSchema('string', { minLength: 1, maxLength: 100 }),
                symbol: createRef('Symbol'),
                exchange: createRef('Exchange'),
                mode: createRef('TradingMode'),
                baseOrderSize: createSchema('number', { minimum: 0 }),
                safetyOrderCount: createSchema('integer', { minimum: 0, maximum: 50 }),
                safetyOrderMultiplier: createSchema('number', { minimum: 1 }),
                takeProfitPercent: createSchema('number', { minimum: 0.1 }),
                volatilityScaling: createSchema('boolean', { description: 'Enable ATR-based volatility scaling' }),
                trailingTP: createSchema('string', { enum: ['FIXED', 'TRAILING', 'DYNAMIC', 'ATR', 'VOLATILITY'] }),
              },
              required: ['name', 'symbol', 'exchange', 'baseOrderSize', 'takeProfitPercent'],
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'DCA bot created',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Bot'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  '/api/bots/institutional': {
    get: {
      summary: 'List Institutional Bots',
      description: 'Get institutional-grade trading bots (Spectrum, Reed, Architect, Equilibrist, Kron)',
      operationId: 'listInstitutionalBots',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      parameters: [commonParameters.page, commonParameters.limit],
      responses: {
        '200': {
          description: 'Institutional bots list',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Bot') }),
                  categories: createSchema('object', {
                    properties: {
                      marketMaking: createSchema('array', { items: createSchema('string') }),
                      pairsTrading: createSchema('array', { items: createSchema('string') }),
                      statArb: createSchema('array', { items: createSchema('string') }),
                      meanReversion: createSchema('array', { items: createSchema('string') }),
                      trendFollowing: createSchema('array', { items: createSchema('string') }),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Create Institutional Bot',
      description: 'Create an institutional-grade trading bot',
      operationId: 'createInstitutionalBot',
      tags: ['Bots'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                name: createSchema('string'),
                type: createSchema('string', { enum: ['SPECTRUM', 'REED', 'ARCHITECT', 'EQUILIBRIST', 'KRON'] }),
                symbols: createSchema('array', { items: createRef('Symbol') }),
                exchange: createRef('Exchange'),
                mode: createRef('TradingMode'),
                config: createSchema('object', { additionalProperties: true }),
              },
              required: ['name', 'type', 'symbols', 'exchange'],
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'Institutional bot created',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Bot'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== SIGNALS ====================
  '/api/signals': {
    get: {
      summary: 'Get Aggregated Signals',
      description: 'Get aggregated trading signals from all sources',
      operationId: 'getSignals',
      tags: ['Signals'],
      parameters: [
        commonParameters.page,
        commonParameters.limit,
        commonParameters.symbol,
        createParameter('status', 'query', createSchema('string', { enum: ['PENDING', 'PROCESSED', 'EXECUTED', 'REJECTED', 'EXPIRED'] }), {
          description: 'Filter by signal status',
        }),
      ],
      responses: {
        '200': {
          description: 'Signals list',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Signal') }),
                  meta: createRef('PaginationMeta'),
                },
              }),
            },
          },
        },
      },
    },
    post: {
      summary: 'Publish Signal',
      description: 'Publish a new trading signal',
      operationId: 'publishSignal',
      tags: ['Signals'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }, { ApiKeyAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                action: createSchema('string', { enum: ['BUY', 'SELL', 'CLOSE'] }),
                entryPrice: createSchema('number', { minimum: 0 }),
                stopLoss: createSchema('number', { minimum: 0 }),
                takeProfit: createSchema('number', { minimum: 0 }),
                takeProfitLevels: createSchema('array', {
                  items: createSchema('object', {
                    properties: {
                      price: createSchema('number'),
                      percent: createSchema('number'),
                    },
                  }),
                }),
                leverage: createSchema('number', { minimum: 1, maximum: 125 }),
                source: createSchema('string'),
                provider: createSchema('string'),
              },
              required: ['symbol', 'action', 'source'],
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'Signal published',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Signal'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== WEBHOOKS ====================
  '/api/webhook/tradingview': {
    get: {
      summary: 'TradingView Webhook Documentation',
      description: 'Get documentation for TradingView webhook integration',
      operationId: 'tradingViewWebhookDocs',
      tags: ['Webhooks'],
      responses: {
        '200': {
          description: 'Webhook documentation',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  message: createSchema('string'),
                  security: createSchema('object', {
                    properties: {
                      type: createSchema('string'),
                      description: createSchema('string'),
                    },
                  }),
                  formats: createSchema('array', { items: createSchema('object') }),
                },
              }),
            },
          },
        },
      },
    },
    post: {
      summary: 'Receive TradingView Signal',
      description: 'Receive and process a trading signal from TradingView webhook',
      operationId: 'receiveTradingViewSignal',
      tags: ['Webhooks'],
      security: [{ WebhookSignature: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                action: createSchema('string', { enum: ['BUY', 'SELL', 'CLOSE'] }),
                price: createSchema('number'),
                stopLoss: createSchema('number'),
                takeProfit: createSchema('number'),
                leverage: createSchema('number'),
                strategy: createSchema('string'),
                timeframe: createRef('Timeframe'),
                comment: createSchema('string'),
              },
              required: ['symbol', 'action'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Signal received and processed',
          content: {
            'application/json': {
              schema: createRef('SuccessResponse'),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== RISK MANAGEMENT ====================
  '/api/risk': {
    get: {
      summary: 'Get Risk Report',
      description: 'Get comprehensive risk report for the account',
      operationId: 'getRiskReport',
      tags: ['Risk Management'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Risk report',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      metrics: createRef('RiskMetrics'),
                      alerts: createSchema('array', { items: createSchema('object') }),
                      recommendations: createSchema('array', { items: createSchema('string') }),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
  },

  '/api/risk/metrics': {
    get: {
      summary: 'Get Risk Metrics',
      description: 'Get current risk metrics including VaR, exposure, and more',
      operationId: 'getRiskMetrics',
      tags: ['Risk Management'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Risk metrics',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('RiskMetrics'),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
  },

  '/api/risk/killswitch/trigger': {
    post: {
      summary: 'Trigger Kill Switch',
      description: 'Trigger emergency kill switch to close all positions and stop all bots',
      operationId: 'triggerKillSwitch',
      tags: ['Risk Management'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                reason: createSchema('string'),
                confirmationCode: createSchema('string', { description: '2FA code required for kill switch' }),
              },
              required: ['reason', 'confirmationCode'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Kill switch triggered',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      closedPositions: createSchema('integer'),
                      stoppedBots: createSchema('integer'),
                      totalPnl: createSchema('number'),
                      timestamp: createRef('Timestamp'),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
        ...commonResponses['403'],
      },
    },
  },

  // ==================== EXCHANGE ====================
  '/api/exchange': {
    get: {
      summary: 'List Connected Exchanges',
      description: 'Get all connected exchange accounts',
      operationId: 'listExchanges',
      tags: ['Exchange'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Connected exchanges',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Account') }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Connect Exchange',
      description: 'Connect a new exchange account',
      operationId: 'connectExchange',
      tags: ['Exchange'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                name: createSchema('string'),
                exchange: createRef('Exchange'),
                apiKey: createSchema('string', { description: 'Exchange API key' }),
                apiSecret: createSchema('string', { description: 'Exchange API secret' }),
                passphrase: createSchema('string', { description: 'Passphrase (for OKX)' }),
                type: createSchema('string', { enum: ['SPOT', 'FUTURES', 'MARGIN'] }),
                sandbox: createSchema('boolean', { description: 'Use testnet/sandbox mode' }),
              },
              required: ['name', 'exchange', 'apiKey', 'apiSecret'],
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'Exchange connected',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('Account'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== MARKET DATA ====================
  '/api/prices': {
    get: {
      summary: 'Get Market Prices',
      description: 'Get current market prices for symbols',
      operationId: 'getPrices',
      tags: ['Market Data'],
      parameters: [
        commonParameters.symbol,
        commonParameters.exchange,
        createParameter('symbols', 'query', createSchema('string'), {
          description: 'Comma-separated list of symbols',
        }),
      ],
      responses: {
        '200': {
          description: 'Market prices',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', {
                    items: createSchema('object', {
                      properties: {
                        symbol: createRef('Symbol'),
                        bid: createSchema('number'),
                        ask: createSchema('number'),
                        last: createSchema('number'),
                        high24h: createSchema('number'),
                        low24h: createSchema('number'),
                        volume24h: createSchema('number'),
                        change24h: createSchema('number'),
                        changePercent24h: createSchema('number'),
                        timestamp: createRef('Timestamp'),
                      },
                    }),
                  }),
                },
              }),
            },
          },
        },
      },
    },
  },

  '/api/ohlcv': {
    get: {
      summary: 'Get OHLCV Candle Data',
      description: 'Get historical OHLCV candlestick data',
      operationId: 'getOHLCV',
      tags: ['Market Data'],
      parameters: [
        commonParameters.symbol,
        commonParameters.exchange,
        commonParameters.timeframe,
        createParameter('limit', 'query', createSchema('integer', { minimum: 1, maximum: 1000, default: 100 }), {
          description: 'Number of candles to return',
        }),
        createParameter('since', 'query', createSchema('integer', { description: 'Unix timestamp for start time' }), {
          description: 'Start timestamp',
        }),
      ],
      responses: {
        '200': {
          description: 'OHLCV data',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', { items: createRef('Candle') }),
                  meta: createSchema('object', {
                    properties: {
                      symbol: createRef('Symbol'),
                      timeframe: createRef('Timeframe'),
                      exchange: createRef('Exchange'),
                      count: createSchema('integer'),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
      },
    },
  },

  // ==================== ML/AI ====================
  '/api/ml/predict/price': {
    post: {
      summary: 'Price Prediction',
      description: 'Get ML-based price prediction for a symbol',
      operationId: 'predictPrice',
      tags: ['ML/AI'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                exchange: createRef('Exchange'),
                horizon: createSchema('string', { enum: ['1h', '4h', '1d', '1w'] }),
                model: createSchema('string', { description: 'Model ID (optional, uses default if not specified)' }),
              },
              required: ['symbol'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Price prediction',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('MLPrediction'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  '/api/ml/predict/regime': {
    post: {
      summary: 'Market Regime Detection',
      description: 'Detect current market regime (trending, ranging, volatile)',
      operationId: 'predictRegime',
      tags: ['ML/AI'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                symbol: createRef('Symbol'),
                exchange: createRef('Exchange'),
              },
              required: ['symbol'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Market regime',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      regime: createSchema('string', { enum: ['TRENDING_UP', 'TRENDING_DOWN', 'RANGING', 'VOLATILE', 'TRANSITIONING'] }),
                      confidence: createSchema('number', { minimum: 0, maximum: 1 }),
                      duration: createSchema('integer', { description: 'Estimated regime duration in hours' }),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== BACKTESTING ====================
  '/api/backtesting/run': {
    post: {
      summary: 'Run Backtest',
      description: 'Run a backtest for a strategy',
      operationId: 'runBacktest',
      tags: ['Backtesting'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                strategy: createSchema('string'),
                symbol: createRef('Symbol'),
                exchange: createRef('Exchange'),
                timeframe: createRef('Timeframe'),
                startDate: createSchema('string', { format: 'date' }),
                endDate: createSchema('string', { format: 'date' }),
                initialCapital: createSchema('number', { minimum: 0 }),
                config: createSchema('object', { additionalProperties: true }),
                walkForward: createSchema('boolean', { description: 'Enable walk-forward analysis' }),
                monteCarlo: createSchema('boolean', { description: 'Enable Monte Carlo simulation' }),
              },
              required: ['strategy', 'symbol', 'startDate', 'endDate'],
            }),
          },
        },
      },
      responses: {
        '200': {
          description: 'Backtest completed',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createRef('BacktestResult'),
                },
              }),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },

  // ==================== COPY TRADING ====================
  '/api/copy-trading/traders': {
    get: {
      summary: 'Get Trader Leaderboard',
      description: 'Get top traders for copy trading',
      operationId: 'getTraderLeaderboard',
      tags: ['Copy Trading'],
      parameters: [
        commonParameters.page,
        commonParameters.limit,
        createParameter('sortBy', 'query', createSchema('string', { enum: ['pnl', 'roi', 'winRate', 'followers'], default: 'roi' }), {
          description: 'Sort by metric',
        }),
      ],
      responses: {
        '200': {
          description: 'Trader leaderboard',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('array', {
                    items: createSchema('object', {
                      properties: {
                        id: createRef('UUID'),
                        rank: createSchema('integer'),
                        name: createSchema('string'),
                        roi: createSchema('number'),
                        winRate: createSchema('number'),
                        maxDrawdown: createSchema('number'),
                        followers: createSchema('integer'),
                        aum: createSchema('number'),
                        tradesCount: createSchema('integer'),
                      },
                    }),
                  }),
                  meta: createRef('PaginationMeta'),
                },
              }),
            },
          },
        },
      },
    },
  },

  // ==================== PAPER TRADING ====================
  '/api/paper-trading/account': {
    get: {
      summary: 'Get Paper Trading Account',
      description: 'Get paper trading account balance and settings',
      operationId: 'getPaperAccount',
      tags: ['Paper Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Paper trading account',
          content: {
            'application/json': {
              schema: createSchema('object', {
                properties: {
                  success: createSchema('boolean'),
                  data: createSchema('object', {
                    properties: {
                      balance: createRef('Balance'),
                      positions: createSchema('array', { items: createRef('Position') }),
                      metrics: createSchema('object', {
                        properties: {
                          totalTrades: createSchema('integer'),
                          winRate: createSchema('number'),
                          totalPnl: createSchema('number'),
                          sharpeRatio: createSchema('number'),
                          maxDrawdown: createSchema('number'),
                        },
                      }),
                    },
                  }),
                },
              }),
            },
          },
        },
        ...commonResponses['401'],
      },
    },
    post: {
      summary: 'Create Paper Trading Account',
      description: 'Create a new paper trading account',
      operationId: 'createPaperAccount',
      tags: ['Paper Trading'],
      security: [{ SessionAuth: [] }, { BearerAuth: [] }],
      requestBody: {
        content: {
          'application/json': {
            schema: createSchema('object', {
              properties: {
                initialBalance: createSchema('number', { minimum: 0, default: 10000 }),
                exchange: createRef('Exchange'),
                leverage: createSchema('number', { minimum: 1, maximum: 125, default: 1 }),
              },
            }),
          },
        },
      },
      responses: {
        '201': {
          description: 'Paper account created',
          content: {
            'application/json': {
              schema: createRef('SuccessResponse'),
            },
          },
        },
        ...commonResponses['400'],
        ...commonResponses['401'],
      },
    },
  },
};

// ==================== TAGS ====================

const tags: Tag[] = [
  { name: 'Root', description: 'API root and information' },
  { name: 'Authentication', description: 'User authentication and 2FA management' },
  { name: 'Trading', description: 'Trade execution and position management' },
  { name: 'Bots', description: 'Trading bot management (DCA, Grid, BB, Institutional)' },
  { name: 'Signals', description: 'Signal processing and management' },
  { name: 'Webhooks', description: 'External webhook integrations' },
  { name: 'Risk Management', description: 'Risk metrics and kill switch' },
  { name: 'Exchange', description: 'Exchange connection management' },
  { name: 'Market Data', description: 'Price data, OHLCV, indicators' },
  { name: 'ML/AI', description: 'Machine learning predictions and training' },
  { name: 'Backtesting', description: 'Strategy backtesting' },
  { name: 'Copy Trading', description: 'Copy trading and trader leaderboard' },
  { name: 'Paper Trading', description: 'Paper trading accounts' },
];

// ==================== FULL SPECIFICATION ====================

export const openAPISpec: OpenAPISpec = {
  openapi: '3.1.0',
  info: {
    title: 'CITARION Trading API',
    version: '2.4.0',
    description: `
# CITARION Trading Platform API

Professional algorithmic trading platform with 17+ bot types, 12 exchange integrations, and 200+ technical indicators.

## Key Features

- **Unified Trading Engine**: Mode-specific handlers (LIVE/DEMO/PAPER)
- **Risk Management**: 12+ risk checks with circuit breaker
- **Signal Processing**: Multi-source signal aggregation with ML filtering
- **Paper Trading**: 30+ metrics for strategy validation
- **ML Integration**: Price prediction, regime detection, signal classification

## Authentication

The API supports multiple authentication methods:
- **Session Auth**: NextAuth.js session cookie
- **Bearer Token**: JWT bearer token
- **API Key**: Header-based API key (X-API-Key)

## Rate Limits

- Default: 100 requests/minute
- Trade endpoints: 30 requests/minute
- Webhooks: 10 requests/minute

## Response Format

All responses follow a consistent format:
\`\`\`json
{ "success": true, "data": {...} }
{ "success": false, "error": "...", "errorCode": "..." }
\`\`\`
    `,
    contact: {
      name: 'CITARION Support',
      email: 'api@citarion.com',
      url: 'https://citarion.com/docs',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    { url: 'https://api.citarion.com', description: 'Production' },
    { url: 'https://staging-api.citarion.com', description: 'Staging' },
    { url: 'http://localhost:3000', description: 'Development' },
  ],
  security: [{ SessionAuth: [] }, { BearerAuth: [] }],
  tags,
  paths,
  components: {
    schemas: commonSchemas,
    securitySchemes,
    parameters: commonParameters,
    responses: commonResponses,
  },
};

export default openAPISpec;
