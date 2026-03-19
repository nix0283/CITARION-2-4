/**
 * Exchange Health Monitor
 * 
 * Real-time health monitoring for exchange connections:
 * - Latency tracking
 * - Error rate monitoring
 * - Status transitions (HEALTHY → DEGRADED → UNHEALTHY)
 * - Automatic alerting
 * 
 * Trade-offs:
 * - In-memory state for fast access (lost on restart)
 * - Configurable thresholds for different exchanges
 * - Background health checks with exponential backoff
 */

import { EventEmitter } from 'events';

// ==================== TYPES ====================

export type HealthStatus = 'HEALTHY' | 'DEGRADED' | 'UNHEALTHY';

export interface ExchangeHealth {
  exchange: string;
  status: HealthStatus;
  latency: number; // ms
  lastSuccessfulRequest: number; // timestamp
  consecutiveFailures: number;
  errorRate: number; // 0-1
  lastError?: string;
  lastCheck: number;
  uptime: number; // percentage
  totalRequests: number;
  failedRequests: number;
}

export interface HealthCheckResult {
  exchange: string;
  healthy: boolean;
  latency: number;
  error?: string;
  timestamp: number;
}

export interface HealthMonitorConfig {
  /** Interval between health checks (ms) */
  checkIntervalMs: number;
  /** Consecutive failures before UNHEALTHY */
  failureThreshold: number;
  /** Consecutive successes before HEALTHY */
  recoveryThreshold: number;
  /** Error rate threshold for DEGRADED (0-1) */
  degradedErrorRate: number;
  /** Latency threshold for DEGRADED (ms) */
  degradedLatencyMs: number;
  /** Exchanges to monitor */
  exchanges: string[];
}

export interface HealthAlert {
  exchange: string;
  previousStatus: HealthStatus;
  newStatus: HealthStatus;
  reason: string;
  timestamp: number;
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: HealthMonitorConfig = {
  checkIntervalMs: 10000, // 10 seconds
  failureThreshold: 5,
  recoveryThreshold: 3,
  degradedErrorRate: 0.1, // 10% errors
  degradedLatencyMs: 2000, // 2 seconds
  exchanges: ['binance', 'bybit', 'okx', 'bitget', 'bingx', 'kucoin', 'coinbase'],
};

// ==================== HEALTH MONITOR ====================

export class ExchangeHealthMonitor extends EventEmitter {
  private config: HealthMonitorConfig;
  private healthStatus: Map<string, ExchangeHealth> = new Map();
  private checkInterval: NodeJS.Timeout | null = null;
  private requestHistory: Map<string, Array<{ success: boolean; timestamp: number }>> = new Map();

  constructor(config: Partial<HealthMonitorConfig> = {}) {
    super();
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.initializeExchanges();
  }

  /**
   * Initialize exchange health states
   */
  private initializeExchanges(): void {
    for (const exchange of this.config.exchanges) {
      this.healthStatus.set(exchange, {
        exchange,
        status: 'HEALTHY',
        latency: 0,
        lastSuccessfulRequest: 0,
        consecutiveFailures: 0,
        errorRate: 0,
        lastCheck: Date.now(),
        uptime: 100,
        totalRequests: 0,
        failedRequests: 0,
      });
      this.requestHistory.set(exchange, []);
    }
  }

  /**
   * Start health monitoring
   */
  start(): void {
    if (this.checkInterval) {
      console.warn('[HealthMonitor] Already running');
      return;
    }

    // Initial check
    this.checkAllExchanges();

    // Schedule periodic checks
    this.checkInterval = setInterval(() => {
      this.checkAllExchanges();
    }, this.config.checkIntervalMs);

    console.log('[HealthMonitor] Started monitoring', this.config.exchanges.length, 'exchanges');
  }

  /**
   * Stop health monitoring
   */
  stop(): void {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
    console.log('[HealthMonitor] Stopped');
  }

  /**
   * Check health of all exchanges
   */
  private async checkAllExchanges(): Promise<void> {
    const promises = this.config.exchanges.map(exchange => 
      this.checkExchange(exchange).catch(err => ({
        exchange,
        healthy: false,
        latency: 0,
        error: err.message,
        timestamp: Date.now(),
      }))
    );

    await Promise.allSettled(promises);
  }

  /**
   * Check health of a single exchange
   */
  private async checkExchange(exchange: string): Promise<HealthCheckResult> {
    const startTime = Date.now();
    let healthy = false;
    let error: string | undefined;

    try {
      // Dynamic import to get exchange client
      const client = await this.getExchangeClient(exchange);
      if (client) {
        // Simple ping or get time endpoint
        await client.ping?.() || await client.getTime?.();
        healthy = true;
      } else {
        error = 'Client not found';
      }
    } catch (err: any) {
      error = err.message;
    }

    const latency = Date.now() - startTime;
    const timestamp = Date.now();

    // Update health state
    this.updateHealth(exchange, healthy, latency, error);

    return { exchange, healthy, latency, error, timestamp };
  }

  /**
   * Get exchange client (lazy load)
   */
  private async getExchangeClient(exchange: string): Promise<any> {
    try {
      const module = await import(`./${exchange}-client`);
      return module.default || module[`${exchange}Client`];
    } catch {
      return null;
    }
  }

  /**
   * Update health state
   */
  private updateHealth(
    exchange: string,
    healthy: boolean,
    latency: number,
    error?: string
  ): void {
    const current = this.healthStatus.get(exchange);
    if (!current) return;

    const previousStatus = current.status;

    // Update counters
    current.totalRequests++;
    if (!healthy) {
      current.failedRequests++;
      current.consecutiveFailures++;
      current.lastError = error;
    } else {
      current.consecutiveFailures = 0;
      current.lastSuccessfulRequest = Date.now();
    }

    // Update latency
    current.latency = latency;
    current.lastCheck = Date.now();

    // Update error rate (rolling window)
    this.recordRequest(exchange, healthy);
    current.errorRate = this.calculateErrorRate(exchange);

    // Update uptime
    current.uptime = current.totalRequests > 0
      ? ((current.totalRequests - current.failedRequests) / current.totalRequests) * 100
      : 100;

    // Determine new status
    const newStatus = this.determineStatus(current);
    current.status = newStatus;

    // Emit alert if status changed
    if (previousStatus !== newStatus) {
      const alert: HealthAlert = {
        exchange,
        previousStatus,
        newStatus,
        reason: this.getStatusReason(current),
        timestamp: Date.now(),
      };
      this.emit('status_change', alert);
      console.log(`[HealthMonitor] ${exchange}: ${previousStatus} → ${newStatus}`);
    }

    this.healthStatus.set(exchange, current);
  }

  /**
   * Record request for rolling window
   */
  private recordRequest(exchange: string, success: boolean): void {
    const history = this.requestHistory.get(exchange) || [];
    history.push({ success, timestamp: Date.now() });

    // Keep only last 100 requests
    if (history.length > 100) {
      history.shift();
    }

    this.requestHistory.set(exchange, history);
  }

  /**
   * Calculate error rate from recent requests
   */
  private calculateErrorRate(exchange: string): number {
    const history = this.requestHistory.get(exchange) || [];
    if (history.length === 0) return 0;

    const failures = history.filter(r => !r.success).length;
    return failures / history.length;
  }

  /**
   * Determine health status based on metrics
   */
  private determineStatus(health: ExchangeHealth): HealthStatus {
    // Check for consecutive failures
    if (health.consecutiveFailures >= this.config.failureThreshold) {
      return 'UNHEALTHY';
    }

    // Check for high error rate
    if (health.errorRate >= this.config.degradedErrorRate) {
      return health.errorRate >= this.config.degradedErrorRate * 2 ? 'UNHEALTHY' : 'DEGRADED';
    }

    // Check for high latency
    if (health.latency >= this.config.degradedLatencyMs) {
      return health.latency >= this.config.degradedLatencyMs * 2 ? 'UNHEALTHY' : 'DEGRADED';
    }

    // Recovery check
    if (health.status !== 'HEALTHY') {
      const recentSuccesses = (this.requestHistory.get(health.exchange) || [])
        .slice(-this.config.recoveryThreshold)
        .filter(r => r.success).length;

      if (recentSuccesses >= this.config.recoveryThreshold) {
        return 'HEALTHY';
      }
    }

    return health.status;
  }

  /**
   * Get reason for current status
   */
  private getStatusReason(health: ExchangeHealth): string {
    if (health.consecutiveFailures >= this.config.failureThreshold) {
      return `Consecutive failures: ${health.consecutiveFailures}`;
    }
    if (health.errorRate >= this.config.degradedErrorRate) {
      return `High error rate: ${(health.errorRate * 100).toFixed(1)}%`;
    }
    if (health.latency >= this.config.degradedLatencyMs) {
      return `High latency: ${health.latency}ms`;
    }
    return 'Recovered';
  }

  // ==================== PUBLIC API ====================

  /**
   * Get health status for an exchange
   */
  getHealth(exchange: string): ExchangeHealth | undefined {
    return this.healthStatus.get(exchange);
  }

  /**
   * Get health status for all exchanges
   */
  getAllHealth(): ExchangeHealth[] {
    return Array.from(this.healthStatus.values());
  }

  /**
   * Check if exchange is healthy
   */
  isHealthy(exchange: string): boolean {
    const health = this.healthStatus.get(exchange);
    return health?.status === 'HEALTHY';
  }

  /**
   * Get list of healthy exchanges
   */
  getHealthyExchanges(): string[] {
    return Array.from(this.healthStatus.entries())
      .filter(([_, h]) => h.status === 'HEALTHY')
      .map(([exchange]) => exchange);
  }

  /**
   * Get list of unhealthy exchanges
   */
  getUnhealthyExchanges(): string[] {
    return Array.from(this.healthStatus.entries())
      .filter(([_, h]) => h.status === 'UNHEALTHY')
      .map(([exchange]) => exchange);
  }

  /**
   * Record a request result (for external tracking)
   */
  recordRequestResult(exchange: string, success: boolean, latency: number): void {
    this.updateHealth(exchange, success, latency, success ? undefined : 'Request failed');
  }

  /**
   * Force a health check
   */
  async forceCheck(exchange: string): Promise<HealthCheckResult> {
    return this.checkExchange(exchange);
  }

  /**
   * Get summary
   */
  getSummary(): {
    total: number;
    healthy: number;
    degraded: number;
    unhealthy: number;
    avgLatency: number;
  } {
    const all = this.getAllHealth();
    return {
      total: all.length,
      healthy: all.filter(h => h.status === 'HEALTHY').length,
      degraded: all.filter(h => h.status === 'DEGRADED').length,
      unhealthy: all.filter(h => h.status === 'UNHEALTHY').length,
      avgLatency: all.reduce((sum, h) => sum + h.latency, 0) / all.length || 0,
    };
  }

  /**
   * Shutdown
   */
  shutdown(): void {
    this.stop();
    this.healthStatus.clear();
    this.requestHistory.clear();
    this.removeAllListeners();
    console.log('[HealthMonitor] Shutdown complete');
  }
}

// ==================== SINGLETON ====================

let instance: ExchangeHealthMonitor | null = null;

export function getExchangeHealthMonitor(
  config?: Partial<HealthMonitorConfig>
): ExchangeHealthMonitor {
  if (!instance) {
    instance = new ExchangeHealthMonitor(config);
  }
  return instance;
}

export default ExchangeHealthMonitor;
