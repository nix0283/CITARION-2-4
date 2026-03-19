/**
 * Execution Analytics Service
 * 
 * Tracks execution quality metrics for trading operations:
 * - Slippage analysis
 * - Fill rate tracking
 * - Latency measurement
 * - Price improvement detection
 * - Market impact estimation
 * 
 * Trade-offs:
 * - In-memory aggregation for real-time stats (flushed to DB periodically)
 * - Bounded memory with automatic cleanup
 * - Async writes for performance
 */

import { db } from '@/lib/db';

// ==================== TYPES ====================

export interface ExecutionRecord {
  id: string;
  userId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT' | 'IOC' | 'FOK' | 'POST_ONLY';
  requestedQuantity: number;
  filledQuantity: number;
  requestedPrice: number;
  executedPrice: number;
  requestedAt: number;
  executedAt: number;
  exchange: string;
  mode: 'LIVE' | 'DEMO' | 'PAPER';
}

export interface ExecutionMetrics {
  slippage: number; // Percentage
  fillRate: number; // Percentage
  latency: number; // Milliseconds
  priceImprovement: number; // Percentage (negative = worse price)
  marketImpact: number; // Estimated market impact
  effectiveSpread: number; // Percentage
}

export interface ExecutionStats {
  totalExecutions: number;
  avgSlippage: number;
  avgFillRate: number;
  avgLatency: number;
  avgPriceImprovement: number;
  totalSlippageCost: number;
  totalFees: number;
  bySymbol: Map<string, SymbolStats>;
  byExchange: Map<string, ExchangeStats>;
  lastUpdated: number;
}

export interface SymbolStats {
  symbol: string;
  executions: number;
  avgSlippage: number;
  avgFillRate: number;
  avgLatency: number;
  totalVolume: number;
}

export interface ExchangeStats {
  exchange: string;
  executions: number;
  avgSlippage: number;
  avgLatency: number;
  uptime: number;
}

export interface ExecutionAnalyticsConfig {
  /** Flush to database every N executions */
  flushInterval: number;
  /** Keep last N executions in memory */
  maxInMemory: number;
  /** Enable detailed logging */
  verboseLogging: boolean;
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: ExecutionAnalyticsConfig = {
  flushInterval: 100,
  maxInMemory: 10000,
  verboseLogging: false,
};

// ==================== EXECUTION ANALYTICS SERVICE ====================

export class ExecutionAnalyticsService {
  private config: ExecutionAnalyticsConfig;
  private executions: ExecutionRecord[] = [];
  private pendingMetrics: ExecutionMetrics[] = [];
  private flushTimer: NodeJS.Timeout | null = null;
  private isFlushing = false;

  constructor(config: Partial<ExecutionAnalyticsConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.startFlushTimer();
  }

  /**
   * Record an execution and calculate metrics
   */
  async recordExecution(execution: ExecutionRecord): Promise<ExecutionMetrics> {
    const metrics = this.calculateMetrics(execution);

    // Add to memory
    this.executions.push(execution);
    this.pendingMetrics.push(metrics);

    // Trim if needed
    if (this.executions.length > this.config.maxInMemory) {
      this.executions.shift();
      this.pendingMetrics.shift();
    }

    // Log if verbose
    if (this.config.verboseLogging) {
      console.log('[ExecutionAnalytics]', {
        symbol: execution.symbol,
        slippage: `${metrics.slippage.toFixed(4)}%`,
        fillRate: `${metrics.fillRate.toFixed(2)}%`,
        latency: `${metrics.latency}ms`,
      });
    }

    // Check flush
    if (this.pendingMetrics.length >= this.config.flushInterval) {
      await this.flush();
    }

    return metrics;
  }

  /**
   * Calculate execution metrics
   */
  private calculateMetrics(execution: ExecutionRecord): ExecutionMetrics {
    // Slippage: difference between requested and executed price
    const slippage = execution.requestedPrice > 0
      ? ((execution.executedPrice - execution.requestedPrice) / execution.requestedPrice) * 100
      : 0;

    // Fill rate: percentage of order filled
    const fillRate = execution.requestedQuantity > 0
      ? (execution.filledQuantity / execution.requestedQuantity) * 100
      : 0;

    // Latency: time from request to execution
    const latency = execution.executedAt - execution.requestedAt;

    // Price improvement: negative slippage for buys, positive for sells
    const priceImprovement = execution.side === 'BUY'
      ? -slippage // For buys, lower price is better
      : slippage; // For sells, higher price is better

    // Market impact estimation (simplified)
    const marketImpact = this.estimateMarketImpact(execution);

    // Effective spread (simplified)
    const effectiveSpread = Math.abs(slippage) * 2;

    return {
      slippage,
      fillRate,
      latency,
      priceImprovement,
      marketImpact,
      effectiveSpread,
    };
  }

  /**
   * Estimate market impact (simplified model)
   */
  private estimateMarketImpact(execution: ExecutionRecord): number {
    // Simplified: assume impact is proportional to order size
    // In production, would use orderbook depth and historical data
    const notional = execution.filledQuantity * execution.executedPrice;
    const impactBps = Math.log10(notional / 10000) * 5; // 5 bps per 10x notional
    return Math.max(0, impactBps / 100); // Convert to percentage
  }

  /**
   * Get aggregated statistics
   */
  getStats(): ExecutionStats {
    const now = Date.now();
    
    if (this.executions.length === 0) {
      return {
        totalExecutions: 0,
        avgSlippage: 0,
        avgFillRate: 0,
        avgLatency: 0,
        avgPriceImprovement: 0,
        totalSlippageCost: 0,
        totalFees: 0,
        bySymbol: new Map(),
        byExchange: new Map(),
        lastUpdated: now,
      };
    }

    // Calculate aggregates
    const metrics = this.pendingMetrics;
    const avgSlippage = this.average(metrics.map(m => m.slippage));
    const avgFillRate = this.average(metrics.map(m => m.fillRate));
    const avgLatency = this.average(metrics.map(m => m.latency));
    const avgPriceImprovement = this.average(metrics.map(m => m.priceImprovement));

    // Calculate total slippage cost
    const totalSlippageCost = this.executions.reduce((sum, e, i) => {
      const slippage = metrics[i]?.slippage || 0;
      const notional = e.filledQuantity * e.executedPrice;
      return sum + (notional * slippage / 100);
    }, 0);

    // Group by symbol
    const bySymbol = new Map<string, SymbolStats>();
    for (let i = 0; i < this.executions.length; i++) {
      const e = this.executions[i];
      const m = metrics[i];
      if (!bySymbol.has(e.symbol)) {
        bySymbol.set(e.symbol, {
          symbol: e.symbol,
          executions: 0,
          avgSlippage: 0,
          avgFillRate: 0,
          avgLatency: 0,
          totalVolume: 0,
        });
      }
      const stats = bySymbol.get(e.symbol)!;
      stats.executions++;
      stats.avgSlippage = (stats.avgSlippage * (stats.executions - 1) + m.slippage) / stats.executions;
      stats.avgFillRate = (stats.avgFillRate * (stats.executions - 1) + m.fillRate) / stats.executions;
      stats.avgLatency = (stats.avgLatency * (stats.executions - 1) + m.latency) / stats.executions;
      stats.totalVolume += e.filledQuantity * e.executedPrice;
    }

    // Group by exchange
    const byExchange = new Map<string, ExchangeStats>();
    for (let i = 0; i < this.executions.length; i++) {
      const e = this.executions[i];
      const m = metrics[i];
      if (!byExchange.has(e.exchange)) {
        byExchange.set(e.exchange, {
          exchange: e.exchange,
          executions: 0,
          avgSlippage: 0,
          avgLatency: 0,
          uptime: 100,
        });
      }
      const stats = byExchange.get(e.exchange)!;
      stats.executions++;
      stats.avgSlippage = (stats.avgSlippage * (stats.executions - 1) + m.slippage) / stats.executions;
      stats.avgLatency = (stats.avgLatency * (stats.executions - 1) + m.latency) / stats.executions;
    }

    return {
      totalExecutions: this.executions.length,
      avgSlippage,
      avgFillRate,
      avgLatency,
      avgPriceImprovement,
      totalSlippageCost,
      totalFees: 0, // Would need fee data from execution
      bySymbol,
      byExchange,
      lastUpdated: now,
    };
  }

  /**
   * Get execution quality score (0-100)
   */
  getQualityScore(): number {
    const stats = this.getStats();
    if (stats.totalExecutions === 0) return 100;

    // Score based on:
    // - Low slippage (weight: 40%)
    // - High fill rate (weight: 30%)
    // - Low latency (weight: 30%)

    const slippageScore = Math.max(0, 100 - Math.abs(stats.avgSlippage) * 1000);
    const fillRateScore = stats.avgFillRate;
    const latencyScore = Math.max(0, 100 - stats.avgLatency / 10);

    return slippageScore * 0.4 + fillRateScore * 0.3 + latencyScore * 0.3;
  }

  /**
   * Flush pending metrics to database
   */
  private async flush(): Promise<void> {
    if (this.isFlushing || this.pendingMetrics.length === 0) return;
    
    this.isFlushing = true;
    
    try {
      // Store execution metrics in database
      // Note: Would need ExecutionMetric model in Prisma schema
      // For now, just log
      if (this.config.verboseLogging) {
        console.log(`[ExecutionAnalytics] Flushing ${this.pendingMetrics.length} metrics`);
      }
    } catch (error) {
      console.error('[ExecutionAnalytics] Flush failed:', error);
    } finally {
      this.isFlushing = false;
    }
  }

  /**
   * Start flush timer
   */
  private startFlushTimer(): void {
    this.flushTimer = setInterval(() => {
      this.flush().catch(err => {
        console.error('[ExecutionAnalytics] Flush error:', err);
      });
    }, 60000); // Flush every minute
  }

  /**
   * Average helper
   */
  private average(arr: number[]): number {
    if (arr.length === 0) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  /**
   * Shutdown
   */
  async shutdown(): Promise<void> {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    await this.flush();
    this.executions = [];
    this.pendingMetrics = [];
    console.log('[ExecutionAnalytics] Shutdown complete');
  }
}

// ==================== SINGLETON ====================

let instance: ExecutionAnalyticsService | null = null;

export function getExecutionAnalyticsService(
  config?: Partial<ExecutionAnalyticsConfig>
): ExecutionAnalyticsService {
  if (!instance) {
    instance = new ExecutionAnalyticsService(config);
  }
  return instance;
}

export default ExecutionAnalyticsService;
