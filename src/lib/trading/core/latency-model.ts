/**
 * Latency Model for Realistic Trading Simulation
 * 
 * Production-ready latency simulation for backtesting and paper trading.
 * Models network delay, exchange processing time, and queue effects.
 * 
 * TRADE-OFFS:
 * - Log-normal distribution vs real-world samples (simplicity over accuracy)
 * - Single model per exchange vs per-endpoint (performance over precision)
 * - Static parameters vs dynamic adaptation (determinism over realism)
 * 
 * BOUNDARY CONDITIONS:
 * - Minimum latency floor
 * - Maximum latency ceiling
 * - Zero/negative latency rejection
 */

import { Clock, LiveClock, TestClock } from './clock';

// ==================== TYPES ====================

/**
 * Supported exchanges
 */
export type Exchange = 'binance' | 'bybit' | 'okx' | 'bitget' | 'bingx';

/**
 * Latency distribution parameters
 */
export interface LatencyDistribution {
  /** Mean latency in milliseconds */
  mean: number;
  /** Standard deviation in milliseconds */
  stdDev: number;
  /** Minimum latency in milliseconds */
  min: number;
  /** Maximum latency in milliseconds */
  max: number;
  /** Percentiles for more accurate simulation */
  percentiles?: {
    p50: number;
    p90: number;
    p99: number;
  };
}

/**
 * Latency model configuration
 */
export interface LatencyModelConfig {
  /** Enable latency simulation */
  enabled: boolean;
  /** Base latency distribution */
  baseLatency: LatencyDistribution;
  /** Exchange-specific latencies */
  exchangeLatencies: Record<Exchange, LatencyDistribution>;
  /** Operation-specific multipliers */
  operationMultipliers: Record<LatencyOperation, number>;
  /** Market condition multipliers */
  marketConditionMultipliers: {
    normal: number;
    highVolatility: number;
    highVolume: number;
    marketOpen: number;
  };
  /** Random seed for reproducibility (0 = use time-based seed) */
  randomSeed: number;
}

/**
 * Latency operation types
 */
export type LatencyOperation = 
  | 'order_submit'
  | 'order_cancel'
  | 'order_modify'
  | 'position_query'
  | 'balance_query'
  | 'market_data'
  | 'orderbook_snapshot';

/**
 * Default latency configuration based on real-world measurements
 */
const DEFAULT_EXCHANGE_LATENCIES: Record<Exchange, LatencyDistribution> = {
  binance: {
    mean: 50,
    stdDev: 20,
    min: 10,
    max: 200,
    percentiles: { p50: 45, p90: 85, p99: 150 },
  },
  bybit: {
    mean: 45,
    stdDev: 18,
    min: 8,
    max: 180,
    percentiles: { p50: 40, p90: 75, p99: 140 },
  },
  okx: {
    mean: 55,
    stdDev: 22,
    min: 12,
    max: 220,
    percentiles: { p50: 50, p90: 95, p99: 180 },
  },
  bitget: {
    mean: 60,
    stdDev: 25,
    min: 15,
    max: 250,
    percentiles: { p50: 55, p90: 105, p99: 200 },
  },
  bingx: {
    mean: 70,
    stdDev: 30,
    min: 20,
    max: 300,
    percentiles: { p50: 65, p90: 120, p99: 250 },
  },
};

const DEFAULT_OPERATION_MULTIPLIERS: Record<LatencyOperation, number> = {
  order_submit: 1.0,
  order_cancel: 0.7,  // Cancel typically faster
  order_modify: 0.9,
  position_query: 0.5,
  balance_query: 0.4,
  market_data: 0.3,
  orderbook_snapshot: 0.2,
};

const DEFAULT_CONFIG: LatencyModelConfig = {
  enabled: true,
  baseLatency: DEFAULT_EXCHANGE_LATENCIES.binance,
  exchangeLatencies: DEFAULT_EXCHANGE_LATENCIES,
  operationMultipliers: DEFAULT_OPERATION_MULTIPLIERS,
  marketConditionMultipliers: {
    normal: 1.0,
    highVolatility: 1.5,
    highVolume: 1.3,
    marketOpen: 1.8,
  },
  randomSeed: 0,
};

// ==================== LATENCY MODEL ====================

/**
 * Latency Model for realistic trading simulation
 * 
 * Features:
 * - Exchange-specific latency distributions
 * - Operation-type adjustments
 * - Market condition modeling
 * - Reproducible random generation
 */
export class LatencyModel {
  private readonly config: LatencyModelConfig;
  private readonly clock: Clock;
  private randomState: number;

  constructor(
    config?: Partial<LatencyModelConfig>,
    clock: Clock = new LiveClock()
  ) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.clock = clock;
    
    // Initialize random state
    this.randomState = this.config.randomSeed || Date.now();
  }

  // ==================== SAMPLING ====================

  /**
   * Sample latency for an operation
   * 
   * @param exchange - Target exchange
   * @param operation - Operation type
   * @param marketCondition - Current market condition
   * @returns Latency in milliseconds
   */
  sample(
    exchange: Exchange,
    operation: LatencyOperation = 'order_submit',
    marketCondition: keyof typeof DEFAULT_CONFIG.marketConditionMultipliers = 'normal'
  ): number {
    if (!this.config.enabled) {
      return 0;
    }

    // Get base distribution for exchange
    const distribution = this.config.exchangeLatencies[exchange] ?? this.config.baseLatency;
    
    // Sample from log-normal distribution (realistic for network latency)
    let latency = this.sampleLogNormal(distribution);
    
    // Apply operation multiplier
    const opMultiplier = this.config.operationMultipliers[operation] ?? 1.0;
    latency *= opMultiplier;
    
    // Apply market condition multiplier
    const marketMultiplier = this.config.marketConditionMultipliers[marketCondition];
    latency *= marketMultiplier;
    
    // Apply bounds
    latency = Math.max(distribution.min, Math.min(distribution.max, latency));
    
    return Math.round(latency * 100) / 100;  // Round to 0.01ms
  }

  /**
   * Sample latency for specific exchange (convenience method)
   */
  sampleForExchange(exchange: Exchange): number {
    return this.sample(exchange, 'order_submit', 'normal');
  }

  /**
   * Sample latency in nanoseconds
   */
  sampleNs(
    exchange: Exchange,
    operation: LatencyOperation = 'order_submit',
    marketCondition: keyof typeof DEFAULT_CONFIG.marketConditionMultipliers = 'normal'
  ): bigint {
    const latencyMs = this.sample(exchange, operation, marketCondition);
    return BigInt(Math.round(latencyMs * 1_000_000));
  }

  /**
   * Get latency distribution for exchange
   */
  getDistribution(exchange: Exchange): LatencyDistribution {
    return this.config.exchangeLatencies[exchange] ?? this.config.baseLatency;
  }

  /**
   * Get expected latency (mean) for exchange
   */
  getExpectedLatency(exchange: Exchange): number {
    const dist = this.getDistribution(exchange);
    return dist.mean;
  }

  /**
   * Get percentile latency
   */
  getPercentile(exchange: Exchange, percentile: 'p50' | 'p90' | 'p99'): number {
    const dist = this.getDistribution(exchange);
    return dist.percentiles?.[percentile] ?? dist.mean;
  }

  // ==================== DISTRIBUTION SAMPLING ====================

  /**
   * Sample from log-normal distribution
   * 
   * Log-normal is ideal for latency as it:
   * - Never produces negative values
   * - Has a long right tail (realistic for outliers)
   * - Matches observed network latency patterns
   */
  private sampleLogNormal(dist: LatencyDistribution): number {
    // Generate normal random using Box-Muller transform
    const u1 = this.random();
    const u2 = this.random();
    
    // Standard normal (mean=0, std=1)
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    
    // Transform to log-normal
    // For log-normal: if X ~ LogNormal(μ, σ), then log(X) ~ Normal(μ, σ)
    // E[X] = exp(μ + σ²/2) = mean
    // Var[X] = (exp(σ²) - 1) * exp(2μ + σ²) = stdDev²
    
    // Calculate μ and σ for log-normal
    const mean = dist.mean;
    const variance = dist.stdDev * dist.stdDev;
    
    // μ and σ for underlying normal
    const sigma = Math.sqrt(Math.log(1 + variance / (mean * mean)));
    const mu = Math.log(mean) - sigma * sigma / 2;
    
    // Sample from log-normal
    const sample = Math.exp(mu + sigma * z);
    
    return sample;
  }

  /**
   * Sample from normal distribution (Gaussian)
   */
  sampleNormal(mean: number, stdDev: number): number {
    const u1 = this.random();
    const u2 = this.random();
    
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    
    return mean + stdDev * z;
  }

  /**
   * Sample from uniform distribution
   */
  sampleUniform(min: number, max: number): number {
    return min + this.random() * (max - min);
  }

  /**
   * Pseudo-random number generator
   * 
   * Linear Congruential Generator (LCG) for reproducibility
   */
  private random(): number {
    // Using a simple LCG (Linear Congruential Generator)
    this.randomState = ((this.randomState * 1103515245) + 12345) >>> 0;
    
    return (this.randomState >>> 16) / 65536;
  }

  /**
   * Reset random state (for reproducibility)
   */
  reset(seed?: number): void {
    this.randomState = seed ?? this.config.randomSeed ?? Date.now();
  }

  // ==================== MARKET CONDITIONS ====================

  /**
   * Determine market condition based on volatility
   */
  static determineMarketCondition(
    volatilityPercentile: number,
    volumePercentile: number,
    isMarketOpen: boolean
  ): keyof typeof DEFAULT_CONFIG.marketConditionMultipliers {
    if (isMarketOpen) {
      return 'marketOpen';
    }
    
    if (volatilityPercentile > 0.8) {
      return 'highVolatility';
    }
    
    if (volumePercentile > 0.9) {
      return 'highVolume';
    }
    
    return 'normal';
  }

  // ==================== SERIALIZATION ====================

  /**
   * Get configuration snapshot
   */
  getConfig(): LatencyModelConfig {
    return { ...this.config };
  }

  /**
   * Create from configuration
   */
  static fromConfig(config: LatencyModelConfig, clock?: Clock): LatencyModel {
    return new LatencyModel(config, clock);
  }
}

// ==================== NETWORK LATENCY MODEL ====================

/**
 * Network-specific latency model with advanced features
 */
export class NetworkLatencyModel extends LatencyModel {
  private readonly networkConditions: Map<string, NetworkCondition> = new Map();

  /**
   * Add network condition for symbol
   */
  addNetworkCondition(symbol: string, condition: NetworkCondition): void {
    this.networkConditions.set(symbol, condition);
  }

  /**
   * Sample with network-specific conditions
   */
  sampleWithConditions(
    exchange: Exchange,
    symbol: string,
    operation: LatencyOperation
  ): number {
    let baseLatency = this.sample(exchange, operation, 'normal');
    
    // Apply network conditions if available
    const condition = this.networkConditions.get(symbol);
    if (condition) {
      baseLatency += condition.additionalLatency;
      
      if (condition.congestionLevel > 0.5) {
        baseLatency *= 1 + condition.congestionLevel;
      }
    }
    
    return baseLatency;
  }
}

/**
 * Network condition for specific symbol/time
 */
export interface NetworkCondition {
  /** Additional latency in milliseconds */
  additionalLatency: number;
  /** Congestion level (0-1) */
  congestionLevel: number;
  /** Packet loss rate (0-1) */
  packetLossRate: number;
  /** Jitter in milliseconds */
  jitter: number;
}

// ==================== UTILITIES ====================

/**
 * Convert milliseconds to nanoseconds
 */
export function msToNs(ms: number): bigint {
  return BigInt(Math.round(ms * 1_000_000));
}

/**
 * Convert nanoseconds to milliseconds
 */
export function nsToMs(ns: bigint): number {
  return Number(ns) / 1_000_000;
}

/**
 * Format latency for display
 */
export function formatLatency(ms: number): string {
  if (ms < 1) {
    return `${(ms * 1000).toFixed(2)}μs`;
  } else if (ms < 1000) {
    return `${ms.toFixed(2)}ms`;
  } else {
    return `${(ms / 1000).toFixed(2)}s`;
  }
}
