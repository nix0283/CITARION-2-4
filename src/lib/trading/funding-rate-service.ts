/**
 * Funding Rate Service for Trading
 * 
 * Provides real-time and historical funding rates for perpetual futures:
 * - Multi-exchange support (Binance, Bybit, OKX, Bitget, etc.)
 * - Real-time funding rate fetching
 * - Historical funding rate data
 * - Funding rate caching
 * - Funding payment calculations
 * 
 * Production-ready with proper error handling and caching.
 */

// ==================== TYPES ====================

export interface FundingRate {
  symbol: string;
  exchange: string;
  fundingRate: number;
  fundingTime: number;
  markPrice: number;
  indexPrice: number;
  estimatedSettleTime?: number;
}

export interface FundingRateHistory {
  symbol: string;
  exchange: string;
  rates: Array<{
    fundingTime: number;
    fundingRate: number;
    markPrice: number;
  }>;
}

export interface FundingPayment {
  symbol: string;
  positionSize: number;
  positionSide: 'LONG' | 'SHORT';
  fundingRate: number;
  fundingTime: number;
  payment: number; // Positive = receive, Negative = pay
  markPrice: number;
}

export interface ExchangeFundingConfig {
  /** Funding interval in hours */
  fundingIntervalHours: number;
  /** API endpoint for funding rates */
  endpoint: string;
  /** Response parser */
  parseResponse: (data: unknown) => FundingRate[];
}

export type SupportedExchange = 
  | 'binance' 
  | 'bybit' 
  | 'okx' 
  | 'bitget' 
  | 'kucoin' 
  | 'bingx'
  | 'hyperliquid';

// ==================== EXCHANGE CONFIGS ====================

const EXCHANGE_CONFIGS: Record<SupportedExchange, ExchangeFundingConfig> = {
  binance: {
    fundingIntervalHours: 8,
    endpoint: 'https://fapi.binance.com/fapi/v1/fundingRate',
    parseResponse: (data: unknown) => {
      const arr = data as Array<{
        symbol: string;
        fundingRate: string;
        fundingTime: number;
        markPrice?: string;
        indexPrice?: string;
      }>;
      return arr.map(item => ({
        symbol: item.symbol,
        exchange: 'binance',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: item.fundingTime,
        markPrice: parseFloat(item.markPrice || '0'),
        indexPrice: parseFloat(item.indexPrice || '0'),
      }));
    },
  },
  bybit: {
    fundingIntervalHours: 8,
    endpoint: 'https://api.bybit.com/v5/market/funding/history',
    parseResponse: (data: unknown) => {
      const response = data as { result?: { list?: Array<{
        symbol: string;
        fundingRate: string;
        fundingRateTimestamp: string;
      }> } };
      const arr = response.result?.list || [];
      return arr.map(item => ({
        symbol: item.symbol,
        exchange: 'bybit',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: parseInt(item.fundingRateTimestamp),
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
  okx: {
    fundingIntervalHours: 8,
    endpoint: 'https://www.okx.com/api/v5/public/funding-rate-history',
    parseResponse: (data: unknown) => {
      const response = data as { data?: Array<{
        instId: string;
        fundingRate: string;
        fundingTime: string;
        method?: string;
      }> };
      const arr = response.data || [];
      return arr.map(item => ({
        symbol: item.instId,
        exchange: 'okx',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: parseInt(item.fundingTime),
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
  bitget: {
    fundingIntervalHours: 8,
    endpoint: 'https://api.bitget.com/api/mix/v1/market/history-funding-rate',
    parseResponse: (data: unknown) => {
      const response = data as { data?: Array<{
        symbol: string;
        fundingRate: string;
        fundingTime: string;
      }> };
      const arr = response.data || [];
      return arr.map(item => ({
        symbol: item.symbol,
        exchange: 'bitget',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: parseInt(item.fundingTime),
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
  kucoin: {
    fundingIntervalHours: 8,
    endpoint: 'https://api-futures.kucoin.com/api/v1/funding-history',
    parseResponse: (data: unknown) => {
      const response = data as { data?: { dataList?: Array<{
        symbol: string;
        fundingRate: string;
        timePoint: number;
      }> } };
      const arr = response.data?.dataList || [];
      return arr.map(item => ({
        symbol: item.symbol,
        exchange: 'kucoin',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: item.timePoint,
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
  bingx: {
    fundingIntervalHours: 8,
    endpoint: 'https://open-api.bingx.com/openApi/swap/v2/fundingRate',
    parseResponse: (data: unknown) => {
      const response = data as { data?: Array<{
        symbol: string;
        fundingRate: string;
        fundingTime: number;
      }> };
      const arr = response.data || [];
      return arr.map(item => ({
        symbol: item.symbol,
        exchange: 'bingx',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: item.fundingTime,
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
  hyperliquid: {
    fundingIntervalHours: 1, // Hyperliquid has hourly funding
    endpoint: 'https://api.hyperliquid.xyz/info',
    parseResponse: (data: unknown) => {
      // Hyperliquid has different response structure
      const arr = data as Array<{
        coin: string;
        fundingRate: string;
        fundingTime?: number;
      }>;
      return arr.map(item => ({
        symbol: item.coin + '-USDT',
        exchange: 'hyperliquid',
        fundingRate: parseFloat(item.fundingRate),
        fundingTime: item.fundingTime || Date.now(),
        markPrice: 0,
        indexPrice: 0,
      }));
    },
  },
};

// ==================== FUNDING RATE SERVICE ====================

/**
 * Service for fetching and managing funding rates
 */
export class FundingRateService {
  private cache: Map<string, { rate: FundingRate; cachedAt: number }> = new Map();
  private cacheTtlMs: number = 8 * 60 * 60 * 1000; // 8 hours (funding interval)
  private historicalCache: Map<string, FundingRateHistory> = new Map();

  /**
   * Get current funding rate for a symbol
   */
  async getCurrentFundingRate(
    symbol: string,
    exchange: SupportedExchange = 'binance'
  ): Promise<FundingRate | null> {
    const cacheKey = `${exchange}:${symbol}`;
    
    // Check cache
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.cachedAt < this.cacheTtlMs) {
      return cached.rate;
    }

    try {
      const config = EXCHANGE_CONFIGS[exchange];
      if (!config) {
        throw new Error(`Unsupported exchange: ${exchange}`);
      }

      // Build URL with symbol parameter
      const url = this.buildUrl(config.endpoint, symbol, exchange);
      
      const response = await fetch(url, {
        method: exchange === 'hyperliquid' ? 'POST' : 'GET',
        headers: exchange === 'hyperliquid' 
          ? { 'Content-Type': 'application/json' }
          : undefined,
        body: exchange === 'hyperliquid' 
          ? JSON.stringify({ type: 'metaAndAssetCtxs' })
          : undefined,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const rates = config.parseResponse(data);
      
      // Find the specific symbol
      const rate = rates.find(r => r.symbol === symbol || 
        r.symbol === this.normalizeSymbol(symbol, exchange));
      
      if (rate) {
        // Update cache
        this.cache.set(cacheKey, {
          rate,
          cachedAt: Date.now(),
        });
      }

      return rate || null;
    } catch (error) {
      console.error(`[FundingRateService] Error fetching funding rate for ${symbol} on ${exchange}:`, error);
      
      // Return cached value even if expired (better than nothing)
      if (cached) {
        console.warn(`[FundingRateService] Returning stale cached value for ${symbol}`);
        return cached.rate;
      }
      
      return null;
    }
  }

  /**
   * Get funding rates for multiple symbols
   */
  async getFundingRates(
    symbols: string[],
    exchange: SupportedExchange = 'binance'
  ): Promise<Map<string, FundingRate>> {
    const result = new Map<string, FundingRate>();
    
    // Process in parallel
    const promises = symbols.map(async (symbol) => {
      const rate = await this.getCurrentFundingRate(symbol, exchange);
      if (rate) {
        result.set(symbol, rate);
      }
    });

    await Promise.allSettled(promises);
    
    return result;
  }

  /**
   * Get historical funding rates
   */
  async getHistoricalFundingRates(
    symbol: string,
    exchange: SupportedExchange = 'binance',
    startTime?: Date,
    endTime?: Date
  ): Promise<FundingRateHistory> {
    const cacheKey = `${exchange}:${symbol}:${startTime?.getTime() || 0}:${endTime?.getTime() || 0}`;
    
    // Check cache
    const cached = this.historicalCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const config = EXCHANGE_CONFIGS[exchange];
      const params = new URLSearchParams();
      
      if (startTime) {
        params.set('startTime', startTime.getTime().toString());
      }
      if (endTime) {
        params.set('endTime', endTime.getTime().toString());
      }
      if (symbol) {
        params.set('symbol', this.normalizeSymbol(symbol, exchange));
      }

      const url = `${config.endpoint}?${params.toString()}`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const rates = config.parseResponse(data);
      
      const history: FundingRateHistory = {
        symbol,
        exchange,
        rates: rates.map(r => ({
          fundingTime: r.fundingTime,
          fundingRate: r.fundingRate,
          markPrice: r.markPrice,
        })),
      };

      // Cache result
      this.historicalCache.set(cacheKey, history);

      return history;
    } catch (error) {
      console.error(`[FundingRateService] Error fetching historical rates:`, error);
      return { symbol, exchange, rates: [] };
    }
  }

  /**
   * Calculate funding payment for a position
   */
  calculateFundingPayment(
    positionSize: number,
    positionSide: 'LONG' | 'SHORT',
    fundingRate: number,
    markPrice: number
  ): FundingPayment {
    // LONG pays if funding rate is positive
    // SHORT receives if funding rate is positive
    const notionalValue = positionSize * markPrice;
    const payment = positionSide === 'LONG'
      ? -notionalValue * fundingRate
      : notionalValue * fundingRate;

    return {
      symbol: '',
      positionSize,
      positionSide,
      fundingRate,
      fundingTime: Date.now(),
      payment,
      markPrice,
    };
  }

  /**
   * Estimate funding costs over a period
   */
  async estimateFundingCosts(
    symbol: string,
    positionSize: number,
    positionSide: 'LONG' | 'SHORT',
    hours: number,
    exchange: SupportedExchange = 'binance'
  ): Promise<{
    estimatedCost: number;
    avgFundingRate: number;
    fundingCount: number;
  }> {
    // Get recent funding history
    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - (hours * 60 * 60 * 1000));
    
    const history = await this.getHistoricalFundingRates(
      symbol, 
      exchange, 
      startTime, 
      endTime
    );

    if (history.rates.length === 0) {
      // Use current funding rate as estimate
      const currentRate = await this.getCurrentFundingRate(symbol, exchange);
      const avgRate = currentRate?.fundingRate || 0;
      const config = EXCHANGE_CONFIGS[exchange];
      const fundingCount = Math.ceil(hours / config.fundingIntervalHours);
      
      const notionalValue = positionSize * (currentRate?.markPrice || 0);
      const estimatedCost = positionSide === 'LONG'
        ? -notionalValue * avgRate * fundingCount
        : notionalValue * avgRate * fundingCount;

      return {
        estimatedCost,
        avgFundingRate: avgRate,
        fundingCount,
      };
    }

    // Calculate from historical data
    const avgFundingRate = history.rates.reduce((sum, r) => sum + r.fundingRate, 0) / history.rates.length;
    
    const notionalValue = positionSize * (history.rates[history.rates.length - 1]?.markPrice || 0);
    const totalPayment = history.rates.reduce((sum, r) => {
      const payment = positionSide === 'LONG'
        ? -notionalValue * r.fundingRate
        : notionalValue * r.fundingRate;
      return sum + payment;
    }, 0);

    return {
      estimatedCost: totalPayment,
      avgFundingRate,
      fundingCount: history.rates.length,
    };
  }

  /**
   * Get next funding time for an exchange
   */
  getNextFundingTime(exchange: SupportedExchange = 'binance'): Date {
    const config = EXCHANGE_CONFIGS[exchange];
    const intervalMs = config.fundingIntervalHours * 60 * 60 * 1000;
    
    // Funding times are typically at 00:00, 08:00, 16:00 UTC
    const now = Date.now();
    const currentInterval = Math.floor(now / intervalMs);
    const nextFundingMs = (currentInterval + 1) * intervalMs;
    
    return new Date(nextFundingMs);
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear();
    this.historicalCache.clear();
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Build URL for API request
   */
  private buildUrl(
    endpoint: string, 
    symbol: string, 
    exchange: SupportedExchange
  ): string {
    const normalizedSymbol = this.normalizeSymbol(symbol, exchange);
    
    // Exchange-specific URL building
    switch (exchange) {
      case 'binance':
        return `${endpoint}?symbol=${normalizedSymbol}&limit=1`;
      case 'bybit':
        return `${endpoint}?category=linear&symbol=${normalizedSymbol}&limit=1`;
      case 'okx':
        return `${endpoint}?instId=${normalizedSymbol}`;
      case 'bitget':
        return `${endpoint}?symbol=${normalizedSymbol}`;
      case 'kucoin':
        return `${endpoint}?symbol=${normalizedSymbol}`;
      case 'bingx':
        return `${endpoint}?symbol=${normalizedSymbol}`;
      default:
        return endpoint;
    }
  }

  /**
   * Normalize symbol format for exchange
   */
  private normalizeSymbol(symbol: string, exchange: SupportedExchange): string {
    // Remove any existing suffix
    const base = symbol.replace(/[-_]?(USDT|USDC|USD)$/i, '');
    
    switch (exchange) {
      case 'binance':
        return `${base}USDT`;
      case 'bybit':
        return `${base}USDT`;
      case 'okx':
        return `${base}-USDT-SWAP`;
      case 'bitget':
        return `${base}USDT`;
      case 'kucoin':
        return `${base}USDT`;
      case 'bingx':
        return `${base}-USDT`;
      case 'hyperliquid':
        return base; // Hyperliquid uses base currency only
      default:
        return symbol;
    }
  }
}

// ==================== EXPORTS ====================

export const fundingRateService = new FundingRateService();

/**
 * Quick helper to get funding rate
 */
export async function getFundingRate(
  symbol: string,
  exchange: SupportedExchange = 'binance'
): Promise<number> {
  const rate = await fundingRateService.getCurrentFundingRate(symbol, exchange);
  return rate?.fundingRate || 0;
}

/**
 * Quick helper to calculate funding payment
 */
export function calculateFunding(
  positionSize: number,
  positionSide: 'LONG' | 'SHORT',
  fundingRate: number,
  markPrice: number
): number {
  const result = fundingRateService.calculateFundingPayment(
    positionSize,
    positionSide,
    fundingRate,
    markPrice
  );
  return result.payment;
}
