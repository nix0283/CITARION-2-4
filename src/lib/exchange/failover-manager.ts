/**
 * Exchange Failover Manager
 * 
 * Automatic failover between exchanges with:
 * - Primary/backup configuration
 * - Health-based routing
 * - Order state preservation
 * - Manual failover support
 * 
 * Trade-offs:
 * - Asynchronous failover (may miss some orders during transition)
 * - Best-effort state sync between exchanges
 * - Configurable failover delays to avoid flapping
 */

import { EventEmitter } from 'events';
import { getExchangeHealthMonitor, HealthStatus } from './health-monitor';

// ==================== TYPES ====================

export interface FailoverConfig {
  /** Primary exchange */
  primary: string;
  /** Backup exchanges in priority order */
  backups: string[];
  /** Delay before automatic failover (ms) */
  failoverDelayMs: number;
  /** Minimum time between failovers (ms) */
  minFailoverIntervalMs: number;
  /** Enable automatic failover */
  autoFailoverEnabled: boolean;
  /** Retry failed orders on new exchange */
  retryFailedOrders: boolean;
}

export interface OrderRequest {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'IOC' | 'FOK';
  quantity: number;
  price?: number;
  stopPrice?: number;
  leverage?: number;
  metadata?: Record<string, any>;
}

export interface OrderResult {
  success: boolean;
  orderId?: string;
  exchange: string;
  executedPrice?: number;
  executedQuantity?: number;
  error?: string;
  timestamp: number;
}

export interface FailoverEvent {
  type: 'AUTO_FAILOVER' | 'MANUAL_FAILOVER' | 'RECOVERY' | 'FAILED';
  previousExchange: string;
  newExchange: string;
  reason: string;
  timestamp: number;
}

export interface FailoverState {
  currentPrimary: string;
  currentBackups: string[];
  lastFailover: number;
  failoverCount: number;
  pendingOrders: Map<string, OrderRequest>;
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: FailoverConfig = {
  primary: 'binance',
  backups: ['bybit', 'okx', 'bitget'],
  failoverDelayMs: 5000,
  minFailoverIntervalMs: 30000,
  autoFailoverEnabled: true,
  retryFailedOrders: true,
};

// ==================== FAILOVER MANAGER ====================

export class FailoverManager extends EventEmitter {
  private config: FailoverConfig;
  private state: FailoverState;
  private healthMonitor = getExchangeHealthMonitor();
  private failoverTimer: NodeJS.Timeout | null = null;
  private isFailoverPending = false;

  constructor(config: Partial<FailoverConfig> = {}) {
    super();
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.state = {
      currentPrimary: this.config.primary,
      currentBackups: [...this.config.backups],
      lastFailover: 0,
      failoverCount: 0,
      pendingOrders: new Map(),
    };

    this.setupHealthListener();
  }

  /**
   * Setup health monitor listener
   */
  private setupHealthListener(): void {
    this.healthMonitor.on('status_change', (alert: { exchange: string; newStatus: HealthStatus }) => {
      if (!this.config.autoFailoverEnabled) return;

      if (alert.exchange === this.state.currentPrimary && alert.newStatus === 'UNHEALTHY') {
        this.scheduleFailover(alert.exchange, alert.newStatus);
      }
    });
  }

  /**
   * Schedule automatic failover
   */
  private scheduleFailover(exchange: string, status: HealthStatus): void {
    // Check if failover is already pending
    if (this.isFailoverPending) {
      console.log('[Failover] Failover already pending, skipping');
      return;
    }

    // Check minimum interval
    const timeSinceLastFailover = Date.now() - this.state.lastFailover;
    if (timeSinceLastFailover < this.config.minFailoverIntervalMs) {
      console.log('[Failover] Minimum interval not reached, skipping');
      return;
    }

    this.isFailoverPending = true;

    // Delay to avoid flapping
    this.failoverTimer = setTimeout(() => {
      this.executeAutoFailover(exchange);
    }, this.config.failoverDelayMs);

    console.log(`[Failover] Scheduled failover from ${exchange} in ${this.config.failoverDelayMs}ms`);
  }

  /**
   * Execute automatic failover
   */
  private async executeAutoFailover(fromExchange: string): Promise<void> {
    const newExchange = this.findBestBackup();

    if (!newExchange) {
      console.error('[Failover] No healthy backup available');
      this.emit('failover_event', {
        type: 'FAILED',
        previousExchange: fromExchange,
        newExchange: 'NONE',
        reason: 'No healthy backup',
        timestamp: Date.now(),
      } as FailoverEvent);
      this.isFailoverPending = false;
      return;
    }

    await this.switchPrimary(newExchange, 'AUTO_FAILOVER', `${fromExchange} is unhealthy`);
    this.isFailoverPending = false;
  }

  /**
   * Find best available backup exchange
   */
  private findBestBackup(): string | null {
    const healthyExchanges = this.healthMonitor.getHealthyExchanges();

    // Try backups in priority order
    for (const backup of this.state.currentBackups) {
      if (healthyExchanges.includes(backup)) {
        return backup;
      }
    }

    // Try any healthy exchange
    for (const exchange of healthyExchanges) {
      if (exchange !== this.state.currentPrimary) {
        return exchange;
      }
    }

    return null;
  }

  /**
   * Switch primary exchange
   */
  private async switchPrimary(
    newPrimary: string,
    type: FailoverEvent['type'],
    reason: string
  ): Promise<boolean> {
    const previousPrimary = this.state.currentPrimary;

    // Update state
    const newBackups = this.config.backups.filter(e => e !== newPrimary);
    if (!newBackups.includes(previousPrimary)) {
      newBackups.unshift(previousPrimary);
    }

    this.state.currentPrimary = newPrimary;
    this.state.currentBackups = newBackups;
    this.state.lastFailover = Date.now();
    this.state.failoverCount++;

    // Emit event
    const event: FailoverEvent = {
      type,
      previousExchange: previousPrimary,
      newExchange,
      reason,
      timestamp: Date.now(),
    };
    this.emit('failover_event', event);

    console.log(`[Failover] Switched from ${previousPrimary} to ${newPrimary}: ${reason}`);

    // Retry pending orders on new exchange
    if (this.config.retryFailedOrders && this.state.pendingOrders.size > 0) {
      await this.retryPendingOrders();
    }

    return true;
  }

  /**
   * Retry pending orders on new exchange
   */
  private async retryPendingOrders(): Promise<void> {
    const orders = Array.from(this.state.pendingOrders.values());
    console.log(`[Failover] Retrying ${orders.length} pending orders`);

    for (const order of orders) {
      try {
        const result = await this.executeOrder(order);
        if (result.success) {
          this.state.pendingOrders.delete(order.id);
        }
      } catch (error) {
        console.error(`[Failover] Failed to retry order ${order.id}:`, error);
      }
    }
  }

  /**
   * Execute order on current primary exchange
   */
  async executeOrder(order: OrderRequest): Promise<OrderResult> {
    // Check if primary is healthy
    if (!this.healthMonitor.isHealthy(this.state.currentPrimary)) {
      // Try backup
      const backup = this.findBestBackup();
      if (backup) {
        console.log(`[Failover] Primary unhealthy, using backup: ${backup}`);
        return this.executeOnExchange(backup, order);
      }

      // No healthy exchange
      // Store as pending for retry
      this.state.pendingOrders.set(order.id, order);

      return {
        success: false,
        exchange: this.state.currentPrimary,
        error: 'All exchanges unavailable',
        timestamp: Date.now(),
      };
    }

    // Execute on primary
    const result = await this.executeOnExchange(this.state.currentPrimary, order);

    // If failed and retry enabled, try backup
    if (!result.success && this.config.retryFailedOrders) {
      const backup = this.findBestBackup();
      if (backup && backup !== this.state.currentPrimary) {
        console.log(`[Failover] Primary failed, trying backup: ${backup}`);
        return this.executeOnExchange(backup, order);
      }
    }

    return result;
  }

  /**
   * Execute order on specific exchange
   */
  private async executeOnExchange(
    exchange: string,
    order: OrderRequest
  ): Promise<OrderResult> {
    const startTime = Date.now();

    try {
      // Get exchange client
      const client = await this.getExchangeClient(exchange);
      if (!client) {
        return {
          success: false,
          exchange,
          error: 'Exchange client not available',
          timestamp: Date.now(),
        };
      }

      // Execute order
      const result = await client.createOrder({
        symbol: order.symbol,
        side: order.side,
        type: order.type,
        quantity: order.quantity,
        price: order.price,
        stopPrice: order.stopPrice,
        leverage: order.leverage,
      });

      // Record success
      this.healthMonitor.recordRequestResult(exchange, true, Date.now() - startTime);

      // Remove from pending if exists
      this.state.pendingOrders.delete(order.id);

      return {
        success: true,
        orderId: result.orderId,
        exchange,
        executedPrice: result.averagePrice,
        executedQuantity: result.filledQuantity,
        timestamp: Date.now(),
      };
    } catch (error: any) {
      // Record failure
      this.healthMonitor.recordRequestResult(exchange, false, Date.now() - startTime);

      return {
        success: false,
        exchange,
        error: error.message,
        timestamp: Date.now(),
      };
    }
  }

  /**
   * Get exchange client
   */
  private async getExchangeClient(exchange: string): Promise<any> {
    try {
      const module = await import(`./${exchange}-client`);
      return module.default || module[`${exchange}Client`];
    } catch {
      return null;
    }
  }

  // ==================== PUBLIC API ====================

  /**
   * Manually switch primary exchange
   */
  async manualFailover(newPrimary: string): Promise<boolean> {
    if (!this.config.backups.includes(newPrimary)) {
      console.error(`[Failover] ${newPrimary} is not a configured exchange`);
      return false;
    }

    // Cancel pending auto failover
    if (this.failoverTimer) {
      clearTimeout(this.failoverTimer);
      this.failoverTimer = null;
    }
    this.isFailoverPending = false;

    return this.switchPrimary(newPrimary, 'MANUAL_FAILOVER', 'Manual failover requested');
  }

  /**
   * Get current state
   */
  getState(): FailoverState {
    return { ...this.state, pendingOrders: new Map(this.state.pendingOrders) };
  }

  /**
   * Get current primary exchange
   */
  getPrimary(): string {
    return this.state.currentPrimary;
  }

  /**
   * Get available exchanges (primary + backups)
   */
  getAvailableExchanges(): string[] {
    return [this.state.currentPrimary, ...this.state.currentBackups];
  }

  /**
   * Enable/disable auto failover
   */
  setAutoFailover(enabled: boolean): void {
    this.config.autoFailoverEnabled = enabled;
    console.log(`[Failover] Auto failover ${enabled ? 'enabled' : 'disabled'}`);
  }

  /**
   * Add exchange to backup pool
   */
  addBackup(exchange: string): void {
    if (!this.state.currentBackups.includes(exchange)) {
      this.state.currentBackups.push(exchange);
    }
  }

  /**
   * Remove exchange from backup pool
   */
  removeBackup(exchange: string): void {
    this.state.currentBackups = this.state.currentBackups.filter(e => e !== exchange);
  }

  /**
   * Check if failover is possible
   */
  canFailover(): boolean {
    return this.findBestBackup() !== null;
  }

  /**
   * Get failover history
   */
  getHistory(): { failoverCount: number; lastFailover: number } {
    return {
      failoverCount: this.state.failoverCount,
      lastFailover: this.state.lastFailover,
    };
  }

  /**
   * Shutdown
   */
  shutdown(): void {
    if (this.failoverTimer) {
      clearTimeout(this.failoverTimer);
    }
    this.state.pendingOrders.clear();
    this.removeAllListeners();
    console.log('[Failover] Shutdown complete');
  }
}

// ==================== SINGLETON ====================

let instance: FailoverManager | null = null;

export function getFailoverManager(
  config?: Partial<FailoverConfig>
): FailoverManager {
  if (!instance) {
    instance = new FailoverManager(config);
  }
  return instance;
}

export default FailoverManager;
