/**
 * Rate Limit Predictor
 * 
 * Predicts and manages rate limits for exchanges:
 * - Request history tracking
 * - Capacity prediction
 * - Wait-for-capacity queuing
 * - Exchange-specific limit handling
 * 
 * Trade-offs:
 * - Conservative approach: uses 80% of actual limit
 * - In-memory tracking (reset on restart)
 * - Best-effort prediction (actual limits may vary)
 */

import { EventEmitter } from 'events';

// ==================== TYPES ====================

export interface RateLimit {
  exchange: string;
  endpoint: string;
  requestsPerMinute: number;
  requestsPerSecond: number;
  ordersPerSecond: number;
  ordersPerDay: number;
}

export interface RateLimitState {
  exchange: string;
  endpoint: string;
  requests: number[];
  orders: number[];
  lastReset: number;
  currentUsage: number;
  predictedAvailable: number;
}

export interface RateLimitConfig {
  /** Use only this percentage of the limit */
  headroomPercent: number;
  /** Window size for rate calculation (ms) */
  windowMs: number;
  /** Enable prediction logging */
  verboseLogging: boolean;
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: RateLimitConfig = {
  headroomPercent: 0.8, // Use only 80% of limit
  windowMs: 60000, // 1 minute
  verboseLogging: false,
};

// Exchange-specific rate limits
const EXCHANGE_LIMITS: Record<string, RateLimit> = {
  binance: {
    exchange: 'binance',
    endpoint: 'default',
    requestsPerMinute: 1200,
    requestsPerSecond: 50,
    ordersPerSecond: 50,
    ordersPerDay: 200000,
  },
  bybit: {
    exchange: 'bybit',
    endpoint: 'default',
    requestsPerMinute: 600,
    requestsPerSecond: 30,
    ordersPerSecond: 30,
    ordersPerDay: 100000,
  },
  okx: {
    exchange: 'okx',
    endpoint: 'default',
    requestsPerMinute: 600,
    requestsPerSecond: 20,
    ordersPerSecond: 60,
    ordersPerDay: 500000,
  },
  bitget: {
    exchange: 'bitget',
    endpoint: 'default',
    requestsPerMinute: 600,
    requestsPerSecond: 20,
    ordersPerSecond: 30,
    ordersPerDay: 100000,
  },
  bingx: {
    exchange: 'bingx',
    endpoint: 'default',
    requestsPerMinute: 300,
    requestsPerSecond: 10,
    ordersPerSecond: 10,
    ordersPerDay: 50000,
  },
  kucoin: {
    exchange: 'kucoin',
    endpoint: 'default',
    requestsPerMinute: 1800,
    requestsPerSecond: 30,
    ordersPerSecond: 30,
    ordersPerDay: 100000,
  },
  coinbase: {
    exchange: 'coinbase',
    endpoint: 'default',
    requestsPerMinute: 600,
    requestsPerSecond: 15,
    ordersPerSecond: 15,
    ordersPerDay: 100000,
  },
};

// ==================== RATE LIMIT PREDICTOR ====================

export class RateLimitPredictor extends EventEmitter {
  private config: RateLimitConfig;
  private requestHistory: Map<string, number[]> = new Map();
  private orderHistory: Map<string, number[]> = new Map();
  private limits: Map<string, RateLimit> = new Map();
  private waitQueue: Map<string, Array<() => void>> = new Map();

  constructor(config: Partial<RateLimitConfig> = {}) {
    super();
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.initializeLimits();
  }

  /**
   * Initialize rate limits
   */
  private initializeLimits(): void {
    for (const [exchange, limit] of Object.entries(EXCHANGE_LIMITS)) {
      this.limits.set(exchange, limit);
      this.requestHistory.set(exchange, []);
      this.orderHistory.set(exchange, []);
      this.waitQueue.set(exchange, []);
    }
  }

  /**
   * Check if request can be made
   */
  canMakeRequest(exchange: string, endpoint: string = 'default'): boolean {
    const limit = this.limits.get(exchange);
    if (!limit) return true;

    const now = Date.now();
    const history = this.requestHistory.get(exchange) || [];
    const recentRequests = history.filter(t => now - t < this.config.windowMs);

    const effectiveLimit = limit.requestsPerMinute * this.config.headroomPercent;
    return recentRequests.length < effectiveLimit;
  }

  /**
   * Check if order can be placed
   */
  canPlaceOrder(exchange: string): boolean {
    const limit = this.limits.get(exchange);
    if (!limit) return true;

    const now = Date.now();
    const history = this.orderHistory.get(exchange) || [];

    // Check per-second limit
    const lastSecond = history.filter(t => now - t < 1000);
    if (lastSecond.length >= limit.ordersPerSecond * this.config.headroomPercent) {
      return false;
    }

    // Check per-day limit
    const lastDay = history.filter(t => now - t < 86400000);
    if (lastDay.length >= limit.ordersPerDay * this.config.headroomPercent) {
      return false;
    }

    return true;
  }

  /**
   * Record a request
   */
  recordRequest(exchange: string, endpoint: string = 'default'): void {
    const now = Date.now();
    const history = this.requestHistory.get(exchange) || [];
    history.push(now);

    // Cleanup old entries
    const cutoff = now - this.config.windowMs * 2;
    const cleaned = history.filter(t => t > cutoff);
    this.requestHistory.set(exchange, cleaned);

    if (this.config.verboseLogging) {
      console.log(`[RateLimit] ${exchange}: ${cleaned.length} requests in window`);
    }
  }

  /**
   * Record an order
   */
  recordOrder(exchange: string): void {
    const now = Date.now();
    const history = this.orderHistory.get(exchange) || [];
    history.push(now);

    // Cleanup old entries (keep 2 days)
    const cutoff = now - 172800000;
    const cleaned = history.filter(t => t > cutoff);
    this.orderHistory.set(exchange, cleaned);
  }

  /**
   * Wait for capacity to be available
   */
  async waitForCapacity(exchange: string, endpoint: string = 'default'): Promise<void> {
    if (this.canMakeRequest(exchange, endpoint)) {
      return;
    }

    return new Promise<void>((resolve) => {
      const queue = this.waitQueue.get(exchange) || [];
      queue.push(resolve);
      this.waitQueue.set(exchange, queue);

      if (this.config.verboseLogging) {
        console.log(`[RateLimit] ${exchange}: Queued request, ${queue.length} waiting`);
      }
    });
  }

  /**
   * Process wait queue
   */
  private processQueue(exchange: string): void {
    const queue = this.waitQueue.get(exchange) || [];
    if (queue.length === 0) return;

    // Process as many as capacity allows
    while (queue.length > 0 && this.canMakeRequest(exchange)) {
      const resolve = queue.shift();
      if (resolve) {
        resolve();
      }
    }

    this.waitQueue.set(exchange, queue);
  }

  /**
   * Get current usage for exchange
   */
  getUsage(exchange: string): {
    requestsPerMinute: number;
    ordersPerSecond: number;
    ordersPerDay: number;
    percentUsed: number;
  } {
    const limit = this.limits.get(exchange);
    const now = Date.now();

    const requestHistory = this.requestHistory.get(exchange) || [];
    const orderHistory = this.orderHistory.get(exchange) || [];

    const requestsPerMinute = requestHistory.filter(t => now - t < 60000).length;
    const ordersPerSecond = orderHistory.filter(t => now - t < 1000).length;
    const ordersPerDay = orderHistory.filter(t => now - t < 86400000).length;

    const percentUsed = limit
      ? (requestsPerMinute / limit.requestsPerMinute) * 100
      : 0;

    return {
      requestsPerMinute,
      ordersPerSecond,
      ordersPerDay,
      percentUsed,
    };
  }

  /**
   * Get predicted time until capacity available
   */
  getTimeUntilAvailable(exchange: string): number {
    const history = this.requestHistory.get(exchange) || [];
    const limit = this.limits.get(exchange);

    if (!limit) return 0;

    const effectiveLimit = limit.requestsPerMinute * this.config.headroomPercent;
    const now = Date.now();
    const recentRequests = history.filter(t => now - t < this.config.windowMs);

    if (recentRequests.length < effectiveLimit) {
      return 0;
    }

    // Find when oldest request will expire
    const oldestRequest = Math.min(...recentRequests);
    const timeUntilExpiry = this.config.windowMs - (now - oldestRequest);

    return Math.max(0, timeUntilExpiry);
  }

  /**
   * Get rate limit info for exchange
   */
  getLimit(exchange: string): RateLimit | undefined {
    return this.limits.get(exchange);
  }

  /**
   * Update rate limit for exchange
   */
  updateLimit(exchange: string, limit: Partial<RateLimit>): void {
    const existing = this.limits.get(exchange) || EXCHANGE_LIMITS[exchange];
    if (existing) {
      this.limits.set(exchange, { ...existing, ...limit });
    }
  }

  /**
   * Add custom exchange
   */
  addExchange(exchange: string, limit: RateLimit): void {
    this.limits.set(exchange, limit);
    this.requestHistory.set(exchange, []);
    this.orderHistory.set(exchange, []);
    this.waitQueue.set(exchange, []);
  }

  /**
   * Get all exchanges
   */
  getExchanges(): string[] {
    return Array.from(this.limits.keys());
  }

  /**
   * Clear history for exchange
   */
  clearHistory(exchange: string): void {
    this.requestHistory.set(exchange, []);
    this.orderHistory.set(exchange, []);
  }

  /**
   * Get summary
   */
  getSummary(): Record<string, { usage: ReturnType<RateLimitPredictor['getUsage']>; limit?: RateLimit }> {
    const result: Record<string, any> = {};

    for (const exchange of this.limits.keys()) {
      result[exchange] = {
        usage: this.getUsage(exchange),
        limit: this.limits.get(exchange),
      };
    }

    return result;
  }

  /**
   * Start periodic queue processing
   */
  startQueueProcessing(): NodeJS.Timeout {
    return setInterval(() => {
      for (const exchange of this.limits.keys()) {
        this.processQueue(exchange);
      }
    }, 100); // Check every 100ms
  }

  /**
   * Shutdown
   */
  shutdown(): void {
    this.requestHistory.clear();
    this.orderHistory.clear();
    this.waitQueue.clear();
    this.removeAllListeners();
    console.log('[RateLimitPredictor] Shutdown complete');
  }
}

// ==================== SINGLETON ====================

let instance: RateLimitPredictor | null = null;

export function getRateLimitPredictor(
  config?: Partial<RateLimitConfig>
): RateLimitPredictor {
  if (!instance) {
    instance = new RateLimitPredictor(config);
  }
  return instance;
}

export default RateLimitPredictor;
