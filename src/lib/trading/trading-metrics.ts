/**
 * Real-time Trading Metrics Service
 * 
 * Provides Prometheus-compatible metrics for monitoring trading operations.
 * Collects and exposes metrics for:
 * - Order execution latency
 * - Success/failure rates
 * - Circuit breaker status
 * - Position metrics
 * - Balance changes
 * - API latency per exchange
 * 
 * Metrics are exposed via /api/metrics endpoint for Prometheus scraping.
 */

// ==================== TYPES ====================

export type MetricType = 'counter' | 'gauge' | 'histogram' | 'summary';

export interface Metric {
  name: string;
  help: string;
  type: MetricType;
  labels: Record<string, string>;
  value: number;
  timestamp: Date;
}

export interface HistogramBucket {
  le: number; // Less than or equal to
  count: number;
}

export interface HistogramMetric extends Metric {
  type: 'histogram';
  buckets: HistogramBucket[];
  sum: number;
  count: number;
}

export interface SummaryMetric extends Metric {
  type: 'summary';
  quantiles: Array<{ quantile: number; value: number }>;
  sum: number;
  count: number;
}

export interface TradingMetricsSnapshot {
  timestamp: Date;
  
  // Order metrics
  ordersTotal: number;
  ordersSuccess: number;
  ordersFailed: number;
  ordersLatencyMs: number;
  
  // Position metrics
  positionsOpen: number;
  positionsLong: number;
  positionsShort: number;
  
  // Balance metrics
  balanceTotal: number;
  balanceAvailable: number;
  unrealizedPnl: number;
  
  // Circuit breaker
  circuitsOpen: number;
  circuitsClosed: number;
  
  // API metrics
  apiLatencyMs: Record<string, number>;
  apiErrors: Record<string, number>;
}

// ==================== METRICS COLLECTOR ====================

/**
 * Collects and manages trading metrics
 */
export class TradingMetricsCollector {
  private static instance: TradingMetricsCollector;
  
  // Counters
  private counters: Map<string, { value: number; labels: Record<string, string> }> = new Map();
  
  // Gauges
  private gauges: Map<string, { value: number; labels: Record<string, string> }> = new Map();
  
  // Histograms
  private histograms: Map<string, {
    buckets: HistogramBucket[];
    sum: number;
    count: number;
    labels: Record<string, string>;
  }> = new Map();
  
  // Default histogram buckets (in milliseconds)
  private readonly DEFAULT_LATENCY_BUCKETS = [
    10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000
  ];
  
  private constructor() {
    // Initialize default metrics
    this.initializeDefaultMetrics();
  }
  
  static getInstance(): TradingMetricsCollector {
    if (!TradingMetricsCollector.instance) {
      TradingMetricsCollector.instance = new TradingMetricsCollector();
    }
    return TradingMetricsCollector.instance;
  }
  
  /**
   * Initialize default metrics
   */
  private initializeDefaultMetrics(): void {
    // Order counters
    this.registerCounter('trading_orders_total', 'Total number of orders');
    this.registerCounter('trading_orders_success', 'Number of successful orders');
    this.registerCounter('trading_orders_failed', 'Number of failed orders');
    this.registerCounter('trading_orders_cancelled', 'Number of cancelled orders');
    
    // Position gauges
    this.registerGauge('trading_positions_open', 'Number of open positions');
    this.registerGauge('trading_positions_long', 'Number of long positions');
    this.registerGauge('trading_positions_short', 'Number of short positions');
    
    // Balance gauges
    this.registerGauge('trading_balance_total', 'Total balance in USD');
    this.registerGauge('trading_balance_available', 'Available balance in USD');
    this.registerGauge('trading_pnl_unrealized', 'Unrealized PnL in USD');
    this.registerGauge('trading_pnl_realized', 'Realized PnL in USD');
    
    // Circuit breaker gauges
    this.registerGauge('circuit_breaker_open', 'Circuit breaker is open (1) or closed (0)');
    this.registerGauge('circuit_breaker_failures', 'Number of failures in circuit breaker');
    
    // Latency histograms
    this.registerHistogram(
      'trading_order_latency_ms',
      'Order execution latency in milliseconds',
      this.DEFAULT_LATENCY_BUCKETS
    );
    
    this.registerHistogram(
      'api_request_latency_ms',
      'API request latency in milliseconds',
      this.DEFAULT_LATENCY_BUCKETS
    );
  }
  
  // ==================== REGISTRATION ====================
  
  /**
   * Register a counter metric
   */
  registerCounter(name: string, help: string): void {
    this.counters.set(name, { value: 0, labels: {} });
  }
  
  /**
   * Register a gauge metric
   */
  registerGauge(name: string, help: string): void {
    this.gauges.set(name, { value: 0, labels: {} });
  }
  
  /**
   * Register a histogram metric
   */
  registerHistogram(name: string, help: string, buckets: number[]): void {
    this.histograms.set(name, {
      buckets: buckets.map(le => ({ le, count: 0 })),
      sum: 0,
      count: 0,
      labels: {},
    });
  }
  
  // ==================== INCREMENT ====================
  
  /**
   * Increment a counter
   */
  incrementCounter(name: string, value: number = 1, labels: Record<string, string> = {}): void {
    const counter = this.counters.get(name);
    if (counter) {
      counter.value += value;
      counter.labels = { ...counter.labels, ...labels };
    }
  }
  
  /**
   * Set a gauge value
   */
  setGauge(name: string, value: number, labels: Record<string, string> = {}): void {
    const gauge = this.gauges.get(name);
    if (gauge) {
      gauge.value = value;
      gauge.labels = { ...gauge.labels, ...labels };
    }
  }
  
  /**
   * Observe a value for histogram
   */
  observeHistogram(name: string, value: number, labels: Record<string, string> = {}): void {
    const histogram = this.histograms.get(name);
    if (histogram) {
      histogram.sum += value;
      histogram.count++;
      
      // Update buckets
      for (const bucket of histogram.buckets) {
        if (value <= bucket.le) {
          bucket.count++;
        }
      }
      
      histogram.labels = { ...histogram.labels, ...labels };
    }
  }
  
  // ==================== CONVENIENCE METHODS ====================
  
  /**
   * Record an order execution
   */
  recordOrder(success: boolean, latencyMs: number, exchange: string, symbol: string): void {
    this.incrementCounter('trading_orders_total', 1, { exchange, symbol });
    
    if (success) {
      this.incrementCounter('trading_orders_success', 1, { exchange, symbol });
    } else {
      this.incrementCounter('trading_orders_failed', 1, { exchange, symbol });
    }
    
    this.observeHistogram('trading_order_latency_ms', latencyMs, { exchange, symbol });
  }
  
  /**
   * Record API request
   */
  recordApiRequest(exchange: string, endpoint: string, latencyMs: number, error: boolean): void {
    this.observeHistogram('api_request_latency_ms', latencyMs, { exchange, endpoint });
    
    if (error) {
      this.incrementCounter('api_errors_total', 1, { exchange, endpoint });
    }
  }
  
  /**
   * Update position metrics
   */
  updatePositionMetrics(
    openPositions: number,
    longPositions: number,
    shortPositions: number
  ): void {
    this.setGauge('trading_positions_open', openPositions);
    this.setGauge('trading_positions_long', longPositions);
    this.setGauge('trading_positions_short', shortPositions);
  }
  
  /**
   * Update balance metrics
   */
  updateBalanceMetrics(
    totalBalance: number,
    availableBalance: number,
    unrealizedPnl: number,
    realizedPnl: number
  ): void {
    this.setGauge('trading_balance_total', totalBalance);
    this.setGauge('trading_balance_available', availableBalance);
    this.setGauge('trading_pnl_unrealized', unrealizedPnl);
    this.setGauge('trading_pnl_realized', realizedPnl);
  }
  
  /**
   * Update circuit breaker status
   */
  updateCircuitBreaker(exchange: string, isOpen: boolean, failures: number): void {
    this.setGauge('circuit_breaker_open', isOpen ? 1 : 0, { exchange });
    this.setGauge('circuit_breaker_failures', failures, { exchange });
  }
  
  // ==================== EXPORT ====================
  
  /**
   * Export metrics in Prometheus format
   */
  exportPrometheus(): string {
    const lines: string[] = [];
    
    // Export counters
    for (const [name, data] of this.counters) {
      const labelsStr = this.formatLabels(data.labels);
      lines.push(`# TYPE ${name} counter`);
      lines.push(`# HELP ${name} Counter`);
      lines.push(`${name}${labelsStr} ${data.value}`);
    }
    
    // Export gauges
    for (const [name, data] of this.gauges) {
      const labelsStr = this.formatLabels(data.labels);
      lines.push(`# TYPE ${name} gauge`);
      lines.push(`# HELP ${name} Gauge`);
      lines.push(`${name}${labelsStr} ${data.value}`);
    }
    
    // Export histograms
    for (const [name, data] of this.histograms) {
      const labelsStr = this.formatLabels(data.labels);
      
      lines.push(`# TYPE ${name} histogram`);
      lines.push(`# HELP ${name} Histogram`);
      
      // Buckets
      for (const bucket of data.buckets) {
        lines.push(`${name}_bucket{le="${bucket.le}"} ${bucket.count}`);
      }
      lines.push(`${name}_bucket{le="+Inf"} ${data.count}`);
      
      // Sum and count
      lines.push(`${name}_sum ${data.sum}`);
      lines.push(`${name}_count ${data.count}`);
    }
    
    return lines.join('\n');
  }
  
  /**
   * Export metrics as JSON
   */
  exportJson(): TradingMetricsSnapshot {
    return {
      timestamp: new Date(),
      ordersTotal: this.counters.get('trading_orders_total')?.value || 0,
      ordersSuccess: this.counters.get('trading_orders_success')?.value || 0,
      ordersFailed: this.counters.get('trading_orders_failed')?.value || 0,
      ordersLatencyMs: this.histograms.get('trading_order_latency_ms')?.sum || 0,
      positionsOpen: this.gauges.get('trading_positions_open')?.value || 0,
      positionsLong: this.gauges.get('trading_positions_long')?.value || 0,
      positionsShort: this.gauges.get('trading_positions_short')?.value || 0,
      balanceTotal: this.gauges.get('trading_balance_total')?.value || 0,
      balanceAvailable: this.gauges.get('trading_balance_available')?.value || 0,
      unrealizedPnl: this.gauges.get('trading_pnl_unrealized')?.value || 0,
      circuitsOpen: 0,
      circuitsClosed: 0,
      apiLatencyMs: {},
      apiErrors: {},
    };
  }
  
  /**
   * Format labels for Prometheus
   */
  private formatLabels(labels: Record<string, string>): string {
    const entries = Object.entries(labels);
    if (entries.length === 0) return '';
    return `{${entries.map(([k, v]) => `${k}="${v}"`).join(',')}}`;
  }
  
  /**
   * Reset all metrics
   */
  reset(): void {
    for (const [, data] of this.counters) {
      data.value = 0;
    }
    for (const [, data] of this.gauges) {
      data.value = 0;
    }
    for (const [, data] of this.histograms) {
      data.sum = 0;
      data.count = 0;
      for (const bucket of data.buckets) {
        bucket.count = 0;
      }
    }
  }
  
  /**
   * Get metric value
   */
  getCounter(name: string): number {
    return this.counters.get(name)?.value || 0;
  }
  
  /**
   * Get gauge value
   */
  getGauge(name: string): number {
    return this.gauges.get(name)?.value || 0;
  }
}

// ==================== SINGLETON EXPORT ====================

export const tradingMetrics = TradingMetricsCollector.getInstance();
