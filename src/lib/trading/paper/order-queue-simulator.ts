/**
 * Order Queue Simulator for Paper Trading
 * 
 * Simulates realistic order queue behavior including:
 * - FIFO processing with priority levels
 * - Queue position tracking
 * - Market impact based on queue depth
 * - Processing delays and latency
 * - Order expiration handling
 * 
 * Production-ready, thread-safe design.
 */

// ==================== TYPES ====================

export type QueuePriority = 'high' | 'normal' | 'low';
export type OrderQueueStatus = 'queued' | 'processing' | 'filled' | 'cancelled' | 'expired';

export interface QueuedOrder {
  id: string;
  clientId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
  quantity: number;
  price?: number;
  stopPrice?: number;
  priority: QueuePriority;
  createdAt: number;
  expiresAt?: number;
  
  // Queue metadata
  position: number;
  estimatedFillTime: number;
  marketImpact: number;
  
  // Execution state
  status: OrderQueueStatus;
  filledQuantity: number;
  fillPrice?: number;
  fees: number;
  processingStartedAt?: number;
  completedAt?: number;
}

export interface OrderQueueConfig {
  /** Maximum orders in queue */
  maxQueueDepth: number;
  /** Average processing time per order (ms) */
  avgProcessingTimeMs: number;
  /** Processing time variance (±) */
  processingTimeVarianceMs: number;
  /** Enable priority processing */
  priorityEnabled: boolean;
  /** Simulate market impact from queue depth */
  marketImpactSimulation: boolean;
  /** Default order time-to-live (ms) */
  defaultTtlMs: number;
  /** Batch processing size */
  batchSize: number;
  /** Enable random processing delays */
  randomDelays: boolean;
}

export interface QueueStats {
  totalOrders: number;
  queuedOrders: number;
  processingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  expiredOrders: number;
  averageWaitTime: number;
  averageProcessingTime: number;
  maxDepth: number;
  currentDepth: number;
  throughputPerSecond: number;
}

export interface MarketImpactResult {
  priceImpact: number;
  spreadImpact: number;
  slippageEstimate: number;
}

// ==================== DEFAULT CONFIG ====================

export const DEFAULT_ORDER_QUEUE_CONFIG: OrderQueueConfig = {
  maxQueueDepth: 1000,
  avgProcessingTimeMs: 50,
  processingTimeVarianceMs: 30,
  priorityEnabled: true,
  marketImpactSimulation: true,
  defaultTtlMs: 24 * 60 * 60 * 1000, // 24 hours
  batchSize: 10,
  randomDelays: true,
};

// ==================== ORDER QUEUE SIMULATOR ====================

/**
 * Simulates realistic order queue processing
 * 
 * @example
 * const queue = new OrderQueueSimulator();
 * const orderId = queue.enqueue(order);
 * 
 * // Process queue
 * queue.processNext();
 * 
 * // Check status
 * const status = queue.getStatus(orderId);
 */
export class OrderQueueSimulator {
  private config: OrderQueueConfig;
  
  // Queue storage (using Map for O(1) access)
  private queue: Map<string, QueuedOrder> = new Map();
  private priorityQueues: {
    high: string[];
    normal: string[];
    low: string[];
  } = { high: [], normal: [], low: [] };
  
  // Stats tracking
  private stats: QueueStats = {
    totalOrders: 0,
    queuedOrders: 0,
    processingOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    expiredOrders: 0,
    averageWaitTime: 0,
    averageProcessingTime: 0,
    maxDepth: 0,
    currentDepth: 0,
    throughputPerSecond: 0,
  };
  
  // Timing tracking
  private waitTimes: number[] = [];
  private processingTimes: number[] = [];
  private lastProcessedAt: number = Date.now();

  constructor(config: Partial<OrderQueueConfig> = {}) {
    this.config = { ...DEFAULT_ORDER_QUEUE_CONFIG, ...config };
  }

  /**
   * Add an order to the queue
   */
  enqueue(request: {
    symbol: string;
    side: 'BUY' | 'SELL';
    type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
    quantity: number;
    price?: number;
    stopPrice?: number;
    priority?: QueuePriority;
    ttlMs?: number;
  }): string {
    const orderId = this.generateOrderId();
    const clientId = `CLIENT_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const priority = request.priority || 'normal';
    
    // Calculate queue position
    const position = this.calculatePosition(priority);
    
    // Calculate estimated fill time
    const estimatedFillTime = this.calculateEstimatedFillTime(priority, position);
    
    // Calculate market impact
    const marketImpact = this.calculateMarketImpact(request);
    
    const order: QueuedOrder = {
      id: orderId,
      clientId,
      symbol: request.symbol,
      side: request.side,
      type: request.type,
      quantity: request.quantity,
      price: request.price,
      stopPrice: request.stopPrice,
      priority,
      createdAt: Date.now(),
      expiresAt: Date.now() + (request.ttlMs || this.config.defaultTtlMs),
      position,
      estimatedFillTime,
      marketImpact,
      status: 'queued',
      filledQuantity: 0,
      fees: 0,
    };

    // Add to main queue
    this.queue.set(orderId, order);
    
    // Add to priority queue
    this.priorityQueues[priority].push(orderId);
    
    // Update positions for all orders in affected queue
    this.updateQueuePositions(priority);
    
    // Update stats
    this.stats.totalOrders++;
    this.stats.queuedOrders++;
    this.stats.currentDepth = this.queue.size;
    this.stats.maxDepth = Math.max(this.stats.maxDepth, this.queue.size);

    return orderId;
  }

  /**
   * Process next order in queue
   */
  processNext(): QueuedOrder | null {
    // Check for expired orders first
    this.checkExpiredOrders();
    
    // Get next order by priority
    const orderId = this.getNextOrderId();
    if (!orderId) return null;
    
    const order = this.queue.get(orderId);
    if (!order) return null;
    
    // Calculate processing time
    const processingTime = this.calculateProcessingTime();
    const processingStartedAt = Date.now();
    
    // Update order status
    order.status = 'processing';
    order.processingStartedAt = processingStartedAt;
    
    // Update stats
    this.stats.queuedOrders--;
    this.stats.processingOrders++;
    
    // Track wait time
    const waitTime = processingStartedAt - order.createdAt;
    this.waitTimes.push(waitTime);
    this.stats.averageWaitTime = this.calculateAverage(this.waitTimes);
    
    // Simulate processing delay
    setTimeout(() => {
      this.completeOrder(orderId, processingTime);
    }, processingTime);
    
    return order;
  }

  /**
   * Process batch of orders
   */
  processBatch(size: number = this.config.batchSize): QueuedOrder[] {
    const processed: QueuedOrder[] = [];
    const batchSize = Math.min(size, this.stats.queuedOrders);
    
    for (let i = 0; i < batchSize; i++) {
      const order = this.processNext();
      if (order) processed.push(order);
    }
    
    return processed;
  }

  /**
   * Get order status
   */
  getStatus(orderId: string): QueuedOrder | null {
    return this.queue.get(orderId) || null;
  }

  /**
   * Cancel an order
   */
  cancel(orderId: string): boolean {
    const order = this.queue.get(orderId);
    if (!order) return false;
    
    if (order.status !== 'queued' && order.status !== 'processing') {
      return false;
    }
    
    // Update order status
    order.status = 'cancelled';
    order.completedAt = Date.now();
    
    // Remove from priority queue
    this.removeFromPriorityQueue(orderId, order.priority);
    
    // Update stats
    if (order.status === 'queued') {
      this.stats.queuedOrders--;
    } else {
      this.stats.processingOrders--;
    }
    this.stats.cancelledOrders++;
    this.stats.currentDepth = this.queue.size;
    
    return true;
  }

  /**
   * Get queue statistics
   */
  getStats(): QueueStats {
    return { ...this.stats };
  }

  /**
   * Get all orders in queue
   */
  getQueuedOrders(): QueuedOrder[] {
    return Array.from(this.queue.values())
      .filter(o => o.status === 'queued')
      .sort((a, b) => a.position - b.position);
  }

  /**
   * Get orders by symbol
   */
  getOrdersBySymbol(symbol: string): QueuedOrder[] {
    return Array.from(this.queue.values())
      .filter(o => o.symbol === symbol && o.status === 'queued');
  }

  /**
   * Calculate market impact for an order
   */
  calculateMarketImpactForOrder(orderId: string): MarketImpactResult | null {
    const order = this.queue.get(orderId);
    if (!order) return null;
    
    return {
      priceImpact: order.marketImpact,
      spreadImpact: order.marketImpact * 0.5,
      slippageEstimate: order.marketImpact * 1.2,
    };
  }

  /**
   * Clear completed orders from memory
   */
  clearCompleted(): number {
    let cleared = 0;
    
    for (const [id, order] of this.queue) {
      if (['filled', 'cancelled', 'expired'].includes(order.status)) {
        this.queue.delete(id);
        cleared++;
      }
    }
    
    this.stats.currentDepth = this.queue.size;
    return cleared;
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Generate unique order ID
   */
  private generateOrderId(): string {
    return `OQS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Calculate queue position for new order
   */
  private calculatePosition(priority: QueuePriority): number {
    const queue = this.priorityQueues[priority];
    return queue.length + 1;
  }

  /**
   * Update queue positions after modification
   */
  private updateQueuePositions(priority: QueuePriority): void {
    const queue = this.priorityQueues[priority];
    
    queue.forEach((orderId, index) => {
      const order = this.queue.get(orderId);
      if (order) {
        order.position = index + 1;
      }
    });
  }

  /**
   * Calculate estimated fill time
   */
  private calculateEstimatedFillTime(priority: QueuePriority, position: number): number {
    const baseTime = position * this.config.avgProcessingTimeMs;
    
    // Priority multiplier
    const priorityMultiplier = priority === 'high' ? 0.5 : 
                               priority === 'low' ? 2.0 : 1.0;
    
    // Random variance
    const variance = this.config.randomDelays 
      ? (Math.random() - 0.5) * this.config.processingTimeVarianceMs * 2
      : 0;
    
    return Math.max(10, baseTime * priorityMultiplier + variance);
  }

  /**
   * Calculate market impact for order
   */
  private calculateMarketImpact(request: {
    symbol: string;
    side: 'BUY' | 'SELL';
    type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
    quantity: number;
    price?: number;
  }): number {
    if (!this.config.marketImpactSimulation) return 0;
    
    // Base impact from order size (simplified)
    const baseImpact = 0.0001; // 0.01%
    
    // Market orders have higher impact
    const typeMultiplier = request.type === 'MARKET' ? 1.5 : 
                          request.type === 'STOP_MARKET' ? 2.0 : 1.0;
    
    // Queue depth impact
    const depthImpact = Math.log10(this.queue.size + 1) * 0.0001;
    
    return baseImpact * typeMultiplier + depthImpact;
  }

  /**
   * Calculate processing time with variance
   */
  private calculateProcessingTime(): number {
    const base = this.config.avgProcessingTimeMs;
    const variance = this.config.randomDelays
      ? (Math.random() - 0.5) * this.config.processingTimeVarianceMs * 2
      : 0;
    
    return Math.max(5, base + variance);
  }

  /**
   * Get next order ID by priority
   */
  private getNextOrderId(): string | null {
    if (this.config.priorityEnabled) {
      // Check high priority first
      if (this.priorityQueues.high.length > 0) {
        return this.priorityQueues.high.shift() || null;
      }
      // Then normal
      if (this.priorityQueues.normal.length > 0) {
        return this.priorityQueues.normal.shift() || null;
      }
      // Then low
      if (this.priorityQueues.low.length > 0) {
        return this.priorityQueues.low.shift() || null;
      }
    } else {
      // FIFO from all queues
      const allOrders = Array.from(this.queue.values())
        .filter(o => o.status === 'queued')
        .sort((a, b) => a.createdAt - b.createdAt);
      
      if (allOrders.length > 0) {
        return allOrders[0].id;
      }
    }
    
    return null;
  }

  /**
   * Remove order from priority queue
   */
  private removeFromPriorityQueue(orderId: string, priority: QueuePriority): void {
    const queue = this.priorityQueues[priority];
    const index = queue.indexOf(orderId);
    if (index > -1) {
      queue.splice(index, 1);
      this.updateQueuePositions(priority);
    }
  }

  /**
   * Check and mark expired orders
   */
  private checkExpiredOrders(): void {
    const now = Date.now();
    
    for (const [id, order] of this.queue) {
      if (order.status === 'queued' && order.expiresAt && now > order.expiresAt) {
        order.status = 'expired';
        order.completedAt = now;
        this.removeFromPriorityQueue(id, order.priority);
        this.stats.queuedOrders--;
        this.stats.expiredOrders++;
      }
    }
    
    this.stats.currentDepth = this.queue.size;
  }

  /**
   * Complete an order
   */
  private completeOrder(orderId: string, processingTime: number): void {
    const order = this.queue.get(orderId);
    if (!order) return;
    
    // Simulate fill
    order.status = 'filled';
    order.filledQuantity = order.quantity;
    order.fillPrice = order.price || this.calculateSimulatedFillPrice(order);
    order.fees = order.quantity * (order.fillPrice || 0) * 0.0004;
    order.completedAt = Date.now();
    
    // Track processing time
    this.processingTimes.push(processingTime);
    this.stats.averageProcessingTime = this.calculateAverage(this.processingTimes);
    
    // Update stats
    this.stats.processingOrders--;
    this.stats.completedOrders++;
    
    // Update throughput
    const now = Date.now();
    const elapsed = (now - this.lastProcessedAt) / 1000;
    if (elapsed > 0) {
      this.stats.throughputPerSecond = 1 / elapsed;
    }
    this.lastProcessedAt = now;
    
    // Update current depth
    this.stats.currentDepth = this.queue.size;
  }

  /**
   * Calculate simulated fill price
   */
  private calculateSimulatedFillPrice(order: QueuedOrder): number {
    // Use a base price with market impact
    const basePrice = 50000; // Default for BTC
    const impact = order.marketImpact;
    
    return order.side === 'BUY'
      ? basePrice * (1 + impact)
      : basePrice * (1 - impact);
  }

  /**
   * Calculate average of array
   */
  private calculateAverage(values: number[]): number {
    if (values.length === 0) return 0;
    
    // Keep only last 100 values
    const recent = values.slice(-100);
    return recent.reduce((a, b) => a + b, 0) / recent.length;
  }

  /**
   * Reset queue
   */
  reset(): void {
    this.queue.clear();
    this.priorityQueues = { high: [], normal: [], low: [] };
    this.waitTimes = [];
    this.processingTimes = [];
    this.stats = {
      totalOrders: 0,
      queuedOrders: 0,
      processingOrders: 0,
      completedOrders: 0,
      cancelledOrders: 0,
      expiredOrders: 0,
      averageWaitTime: 0,
      averageProcessingTime: 0,
      maxDepth: 0,
      currentDepth: 0,
      throughputPerSecond: 0,
    };
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<OrderQueueConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Create order queue simulator with preset
 */
export function createOrderQueueSimulator(
  preset: 'fast' | 'normal' | 'realistic'
): OrderQueueSimulator {
  const presets: Record<string, Partial<OrderQueueConfig>> = {
    fast: {
      avgProcessingTimeMs: 10,
      processingTimeVarianceMs: 5,
      priorityEnabled: false,
      marketImpactSimulation: false,
      randomDelays: false,
    },
    normal: DEFAULT_ORDER_QUEUE_CONFIG,
    realistic: {
      avgProcessingTimeMs: 100,
      processingTimeVarianceMs: 50,
      priorityEnabled: true,
      marketImpactSimulation: true,
      randomDelays: true,
      batchSize: 5,
    },
  };

  return new OrderQueueSimulator(presets[preset] || presets.normal);
}

// Export singleton
export const orderQueueSimulator = new OrderQueueSimulator();
