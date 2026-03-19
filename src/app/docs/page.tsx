'use client';

/**
 * API Documentation Page
 * 
 * Interactive Swagger UI for exploring the CITARION Trading API
 * 
 * Features:
 * - Full OpenAPI 3.1 specification viewer
 * - Try-it-out functionality for endpoints
 * - Authentication support (Session, Bearer, API Key)
 * - Request/response examples
 */

import dynamic from 'next/dynamic';

// Dynamically import SwaggerUI to avoid SSR issues
const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

// Import CSS for Swagger UI
import 'swagger-ui-react/swagger-ui.css';

// OpenAPI specification
const spec = {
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
    { url: '/api', description: 'Current Server' },
    { url: 'https://api.citarion.com', description: 'Production' },
    { url: 'http://localhost:3000/api', description: 'Development' },
  ],
  tags: [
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
  ],
  paths: {
    '/': {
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
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string', example: 'CITARION Trading API' },
                    version: { type: 'string', example: '2.4.0' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/trade': {
      get: {
        summary: 'Get Open Positions',
        description: 'Get all open positions across connected exchanges',
        operationId: 'getOpenPositions',
        tags: ['Trading'],
        security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
        parameters: [
          { name: 'exchange', in: 'query', schema: { type: 'string' }, description: 'Filter by exchange' },
          { name: 'symbol', in: 'query', schema: { type: 'string' }, description: 'Filter by symbol' },
        ],
        responses: {
          '200': {
            description: 'List of open positions',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PositionList' },
              },
            },
          },
        },
      },
      post: {
        summary: 'Execute Trade',
        description: 'Execute a trade on a connected exchange',
        operationId: 'executeTrade',
        tags: ['Trading'],
        security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/TradeRequest' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Trade executed successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Order' },
              },
            },
          },
        },
      },
    },
    '/trade/close': {
      post: {
        summary: 'Close Position',
        description: 'Close an open position',
        operationId: 'closePosition',
        tags: ['Trading'],
        security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  positionId: { type: 'string', format: 'uuid' },
                  quantity: { type: 'number', minimum: 0 },
                },
                required: ['positionId'],
              },
            },
          },
        },
        responses: {
          '200': { description: 'Position closed successfully' },
        },
      },
    },
    '/bots': {
      get: {
        summary: 'List All Bots',
        description: 'Get a list of all bots with their status and performance metrics',
        operationId: 'listBots',
        tags: ['Bots'],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 } },
          { name: 'category', in: 'query', schema: { type: 'string', enum: ['operational', 'institutional', 'frequency', 'signal'] } },
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['RUNNING', 'STOPPED', 'PAUSED', 'ERROR'] } },
        ],
        responses: {
          '200': {
            description: 'List of bots',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/BotList' },
              },
            },
          },
        },
      },
    },
    '/bots/active': {
      get: {
        summary: 'Get Active Bots',
        description: 'Get all currently running bots',
        operationId: 'getActiveBots',
        tags: ['Bots'],
        responses: {
          '200': { description: 'Active bots list' },
        },
      },
    },
    '/bots/grid': {
      get: {
        summary: 'List Grid Bots',
        description: 'Get all grid bots',
        operationId: 'listGridBots',
        tags: ['Bots'],
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'Grid bots list' },
        },
      },
      post: {
        summary: 'Create Grid Bot',
        description: 'Create a new grid trading bot',
        operationId: 'createGridBot',
        tags: ['Bots'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/GridBotConfig' },
            },
          },
        },
        responses: {
          '201': { description: 'Grid bot created' },
        },
      },
    },
    '/bots/dca': {
      get: {
        summary: 'List DCA Bots',
        description: 'Get all DCA bots',
        operationId: 'listDCABots',
        tags: ['Bots'],
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'DCA bots list' },
        },
      },
      post: {
        summary: 'Create DCA Bot',
        description: 'Create a new DCA bot with volatility scaling support',
        operationId: 'createDCABot',
        tags: ['Bots'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DCABotConfig' },
            },
          },
        },
        responses: {
          '201': { description: 'DCA bot created' },
        },
      },
    },
    '/signals': {
      get: {
        summary: 'Get Aggregated Signals',
        description: 'Get aggregated trading signals from all sources',
        operationId: 'getSignals',
        tags: ['Signals'],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'symbol', in: 'query', schema: { type: 'string' } },
        ],
        responses: {
          '200': { description: 'Signals list' },
        },
      },
      post: {
        summary: 'Publish Signal',
        description: 'Publish a new trading signal',
        operationId: 'publishSignal',
        tags: ['Signals'],
        security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SignalRequest' },
            },
          },
        },
        responses: {
          '201': { description: 'Signal published' },
        },
      },
    },
    '/webhook/tradingview': {
      get: {
        summary: 'TradingView Webhook Documentation',
        description: 'Get documentation for TradingView webhook integration',
        operationId: 'tradingViewWebhookDocs',
        tags: ['Webhooks'],
        responses: {
          '200': { description: 'Webhook documentation' },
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
              schema: { $ref: '#/components/schemas/TradingViewSignal' },
            },
          },
        },
        responses: {
          '200': { description: 'Signal received and processed' },
        },
      },
    },
    '/risk': {
      get: {
        summary: 'Get Risk Report',
        description: 'Get comprehensive risk report for the account',
        operationId: 'getRiskReport',
        tags: ['Risk Management'],
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'Risk report' },
        },
      },
    },
    '/risk/killswitch/trigger': {
      post: {
        summary: 'Trigger Kill Switch',
        description: 'Trigger emergency kill switch to close all positions and stop all bots',
        operationId: 'triggerKillSwitch',
        tags: ['Risk Management'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  reason: { type: 'string' },
                  confirmationCode: { type: 'string', description: '2FA code required' },
                },
                required: ['reason', 'confirmationCode'],
              },
            },
          },
        },
        responses: {
          '200': { description: 'Kill switch triggered' },
        },
      },
    },
    '/exchange': {
      get: {
        summary: 'List Connected Exchanges',
        description: 'Get all connected exchange accounts',
        operationId: 'listExchanges',
        tags: ['Exchange'],
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'Connected exchanges' },
        },
      },
      post: {
        summary: 'Connect Exchange',
        description: 'Connect a new exchange account',
        operationId: 'connectExchange',
        tags: ['Exchange'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ExchangeConnection' },
            },
          },
        },
        responses: {
          '201': { description: 'Exchange connected' },
        },
      },
    },
    '/prices': {
      get: {
        summary: 'Get Market Prices',
        description: 'Get current market prices for symbols',
        operationId: 'getPrices',
        tags: ['Market Data'],
        parameters: [
          { name: 'symbol', in: 'query', schema: { type: 'string' }, description: 'Trading symbol' },
          { name: 'exchange', in: 'query', schema: { type: 'string' }, description: 'Exchange name' },
        ],
        responses: {
          '200': { description: 'Market prices' },
        },
      },
    },
    '/ohlcv': {
      get: {
        summary: 'Get OHLCV Candle Data',
        description: 'Get historical OHLCV candlestick data',
        operationId: 'getOHLCV',
        tags: ['Market Data'],
        parameters: [
          { name: 'symbol', in: 'query', required: true, schema: { type: 'string' } },
          { name: 'exchange', in: 'query', schema: { type: 'string' } },
          { name: 'timeframe', in: 'query', schema: { type: 'string', enum: ['1m', '5m', '15m', '1h', '4h', '1d'] } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 100 } },
        ],
        responses: {
          '200': { description: 'OHLCV data' },
        },
      },
    },
    '/ml/predict/price': {
      post: {
        summary: 'Price Prediction',
        description: 'Get ML-based price prediction for a symbol',
        operationId: 'predictPrice',
        tags: ['ML/AI'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  symbol: { type: 'string', example: 'BTC/USDT' },
                  exchange: { type: 'string', example: 'binance' },
                  horizon: { type: 'string', enum: ['1h', '4h', '1d', '1w'] },
                },
                required: ['symbol'],
              },
            },
          },
        },
        responses: {
          '200': { description: 'Price prediction' },
        },
      },
    },
    '/backtesting/run': {
      post: {
        summary: 'Run Backtest',
        description: 'Run a backtest for a strategy',
        operationId: 'runBacktest',
        tags: ['Backtesting'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/BacktestRequest' },
            },
          },
        },
        responses: {
          '200': { description: 'Backtest completed' },
        },
      },
    },
    '/copy-trading/traders': {
      get: {
        summary: 'Get Trader Leaderboard',
        description: 'Get top traders for copy trading',
        operationId: 'getTraderLeaderboard',
        tags: ['Copy Trading'],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', enum: ['pnl', 'roi', 'winRate', 'followers'], default: 'roi' } },
        ],
        responses: {
          '200': { description: 'Trader leaderboard' },
        },
      },
    },
    '/paper-trading/account': {
      get: {
        summary: 'Get Paper Trading Account',
        description: 'Get paper trading account balance and settings',
        operationId: 'getPaperAccount',
        tags: ['Paper Trading'],
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'Paper trading account' },
        },
      },
      post: {
        summary: 'Create Paper Trading Account',
        description: 'Create a new paper trading account',
        operationId: 'createPaperAccount',
        tags: ['Paper Trading'],
        security: [{ BearerAuth: [] }],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  initialBalance: { type: 'number', default: 10000 },
                  exchange: { type: 'string' },
                  leverage: { type: 'number', default: 1 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Paper account created' },
        },
      },
    },
  },
  components: {
    schemas: {
      Position: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          symbol: { type: 'string', example: 'BTC/USDT' },
          side: { type: 'string', enum: ['LONG', 'SHORT'] },
          quantity: { type: 'number' },
          entryPrice: { type: 'number' },
          currentPrice: { type: 'number' },
          unrealizedPnl: { type: 'number' },
          leverage: { type: 'number' },
          exchange: { type: 'string' },
        },
      },
      PositionList: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          data: { type: 'array', items: { $ref: '#/components/schemas/Position' } },
        },
      },
      Order: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          orderId: { type: 'string' },
          symbol: { type: 'string' },
          side: { type: 'string', enum: ['BUY', 'SELL'] },
          type: { type: 'string', enum: ['MARKET', 'LIMIT', 'STOP_MARKET', 'STOP_LIMIT'] },
          status: { type: 'string', enum: ['PENDING', 'OPEN', 'FILLED', 'CANCELLED'] },
          quantity: { type: 'number' },
          price: { type: 'number' },
          exchange: { type: 'string' },
        },
      },
      TradeRequest: {
        type: 'object',
        properties: {
          symbol: { type: 'string', example: 'BTC/USDT' },
          side: { type: 'string', enum: ['BUY', 'SELL'] },
          type: { type: 'string', enum: ['MARKET', 'LIMIT'] },
          quantity: { type: 'number', minimum: 0 },
          price: { type: 'number', minimum: 0 },
          exchange: { type: 'string', enum: ['binance', 'bybit', 'okx', 'bitget', 'bingx'] },
          mode: { type: 'string', enum: ['LIVE', 'DEMO', 'PAPER'] },
          idempotencyKey: { type: 'string' },
        },
        required: ['symbol', 'side', 'type', 'quantity', 'exchange'],
      },
      Bot: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          type: { type: 'string', enum: ['DCA', 'GRID', 'BB', 'HFT', 'MFT', 'LFT', 'SIGNAL', 'VISION'] },
          status: { type: 'string', enum: ['RUNNING', 'STOPPED', 'PAUSED', 'ERROR'] },
          symbol: { type: 'string' },
          exchange: { type: 'string' },
        },
      },
      BotList: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          data: { type: 'array', items: { $ref: '#/components/schemas/Bot' } },
        },
      },
      GridBotConfig: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          symbol: { type: 'string', example: 'BTC/USDT' },
          exchange: { type: 'string' },
          gridLevels: { type: 'integer', minimum: 2, maximum: 100 },
          upperPrice: { type: 'number' },
          lowerPrice: { type: 'number' },
          totalInvestment: { type: 'number' },
          gridType: { type: 'string', enum: ['ARITHMETIC', 'GEOMETRIC'] },
          adaptiveGrid: { type: 'boolean' },
        },
        required: ['name', 'symbol', 'exchange', 'gridLevels', 'upperPrice', 'lowerPrice', 'totalInvestment'],
      },
      DCABotConfig: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          symbol: { type: 'string', example: 'BTC/USDT' },
          exchange: { type: 'string' },
          baseOrderSize: { type: 'number' },
          safetyOrderCount: { type: 'integer', maximum: 50 },
          takeProfitPercent: { type: 'number' },
          volatilityScaling: { type: 'boolean' },
        },
        required: ['name', 'symbol', 'exchange', 'baseOrderSize', 'takeProfitPercent'],
      },
      Signal: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          symbol: { type: 'string' },
          action: { type: 'string', enum: ['BUY', 'SELL', 'CLOSE'] },
          entryPrice: { type: 'number' },
          stopLoss: { type: 'number' },
          takeProfit: { type: 'number' },
          source: { type: 'string' },
        },
      },
      SignalRequest: {
        type: 'object',
        properties: {
          symbol: { type: 'string', example: 'BTC/USDT' },
          action: { type: 'string', enum: ['BUY', 'SELL', 'CLOSE'] },
          entryPrice: { type: 'number' },
          stopLoss: { type: 'number' },
          takeProfit: { type: 'number' },
          leverage: { type: 'number', maximum: 125 },
          source: { type: 'string' },
        },
        required: ['symbol', 'action', 'source'],
      },
      TradingViewSignal: {
        type: 'object',
        properties: {
          symbol: { type: 'string' },
          action: { type: 'string', enum: ['BUY', 'SELL', 'CLOSE'] },
          price: { type: 'number' },
          stopLoss: { type: 'number' },
          takeProfit: { type: 'number' },
          leverage: { type: 'number' },
          strategy: { type: 'string' },
          timeframe: { type: 'string' },
        },
        required: ['symbol', 'action'],
      },
      ExchangeConnection: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          exchange: { type: 'string', enum: ['binance', 'bybit', 'okx', 'bitget', 'bingx', 'kucoin'] },
          apiKey: { type: 'string' },
          apiSecret: { type: 'string' },
          passphrase: { type: 'string' },
          type: { type: 'string', enum: ['SPOT', 'FUTURES', 'MARGIN'] },
          sandbox: { type: 'boolean' },
        },
        required: ['name', 'exchange', 'apiKey', 'apiSecret'],
      },
      BacktestRequest: {
        type: 'object',
        properties: {
          strategy: { type: 'string' },
          symbol: { type: 'string', example: 'BTC/USDT' },
          exchange: { type: 'string' },
          timeframe: { type: 'string' },
          startDate: { type: 'string', format: 'date' },
          endDate: { type: 'string', format: 'date' },
          initialCapital: { type: 'number' },
          walkForward: { type: 'boolean' },
          monteCarlo: { type: 'boolean' },
        },
        required: ['strategy', 'symbol', 'startDate', 'endDate'],
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          error: { type: 'string' },
          errorCode: { type: 'string' },
        },
      },
    },
    securitySchemes: {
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
    },
  },
};

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="swagger-wrapper">
        <SwaggerUI 
          spec={spec}
          docExpansion="list"
          defaultModelsExpandDepth={1}
          defaultModelExpandDepth={1}
          displayOperationId={false}
          filter={true}
          showExtensions={true}
          showCommonExtensions={true}
          tryItOutEnabled={true}
          requestSnippetsEnabled={true}
          persistAuthorization={true}
          deepLinking={true}
        />
      </div>
    </div>
  );
}
