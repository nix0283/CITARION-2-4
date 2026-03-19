/**
 * Order State Persistence Service
 * 
 * Ensures order state is persisted and can be recovered after restarts.
 * Implements:
 * - Periodic state snapshots (every 5 seconds)
 * - State recovery on startup
 * - State reconciliation with exchange
 * - Audit trail for debugging
 * 
 * This prevents loss of trading state during server restarts or crashes.
 */

import { db } from '@/lib/db';

// ==================== TYPES ====================

export type PersistedOrderStatus = 
  | 'PENDING'
  | 'SUBMITTED'
  | 'OPEN'
  | 'PARTIALLY_FILLED'
  | 'FILLED'
  | 'CANCELLED'
  | 'REJECTED'
  | 'EXPIRED';

export interface PersistedOrderState {
  id: string;
  orderId: string;
  clientOrderId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
  status: PersistedOrderStatus;
  
  // Order details
  quantity: number;
  filledQuantity: number;
  price: number | null;
  avgPrice: number | null;
  stopPrice: number | null;
  
  // Position info
  leverage: number;
  marginMode: 'ISOLATED' | 'CROSS';
  positionSide: 'LONG' | 'SHORT';
  
  // Metadata
  exchangeId: string;
  accountId: string;
  userId: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  submittedAt: Date | null;
  filledAt: Date | null;
  cancelledAt: Date | null;
  
  // Recovery
  needsRecovery: boolean;
  lastSyncAt: Date;
  syncAttempts: number;
  
  // State snapshot
  snapshot: Record<string, any>;
}

export interface StateRecoveryResult {
  recovered: number;
  reconciled: number;
  failed: number;
  orders: Array<{
    orderId: string;
    action: 'RECOVERED' | 'RECONCILED' | 'FAILED';
    error?: string;
  }>;
}

export interface StateSnapshot {
  timestamp: Date;
  activeOrders: number;
  pendingOrders: number;
  totalValue: number;
  checksum: string;
}

// ==================== ORDER STATE PERSISTENCE ====================

/**
 * Manages persistent storage and recovery of order state
 */
export class OrderStatePersistence {
  private static instance: OrderStatePersistence;
  private stateCache: Map<string, PersistedOrderState> = new Map();
  private snapshotInterval: NodeJS.Timeout | null = null;
  private readonly SNAPSHOT_INTERVAL_MS = 5000; // 5 seconds
  private readonly MAX_SYNC_ATTEMPTS = 3;
  
  private constructor() {
    // Start periodic snapshots
    this.startSnapshots();
  }
  
  static getInstance(): OrderStatePersistence {
    if (!OrderStatePersistence.instance) {
      OrderStatePersistence.instance = new OrderStatePersistence();
    }
    return OrderStatePersistence.instance;
  }
  
  /**
   * Persist order state
   */
  async persistOrder(state: PersistedOrderState): Promise<void> {
    // Update cache
    this.stateCache.set(state.orderId, state);
    
    // Persist to database
    try {
      await db.orderState.upsert({
        where: { orderId: state.orderId },
        create: {
          orderId: state.orderId,
          clientOrderId: state.clientOrderId,
          symbol: state.symbol,
          side: state.side,
          type: state.type,
          status: state.status,
          quantity: state.quantity,
          filledQuantity: state.filledQuantity,
          price: state.price,
          avgPrice: state.avgPrice,
          stopPrice: state.stopPrice,
          leverage: state.leverage,
          marginMode: state.marginMode,
          positionSide: state.positionSide,
          exchangeId: state.exchangeId,
          accountId: state.accountId,
          userId: state.userId,
          needsRecovery: state.needsRecovery,
          lastSyncAt: state.lastSyncAt,
          syncAttempts: state.syncAttempts,
          snapshot: JSON.stringify(state.snapshot),
        },
        update: {
          status: state.status,
          filledQuantity: state.filledQuantity,
          avgPrice: state.avgPrice,
          needsRecovery: state.needsRecovery,
          lastSyncAt: state.lastSyncAt,
          syncAttempts: state.syncAttempts,
          snapshot: JSON.stringify(state.snapshot),
          updatedAt: new Date(),
        },
      });
      
      console.log(`[OrderStatePersistence] Persisted order: ${state.orderId} (${state.status})`);
      
    } catch (error) {
      console.error(`[OrderStatePersistence] Failed to persist order: ${state.orderId}`, error);
      // Mark for recovery
      state.needsRecovery = true;
      this.stateCache.set(state.orderId, state);
    }
  }
  
  /**
   * Get order state from cache or database
   */
  async getOrderState(orderId: string): Promise<PersistedOrderState | null> {
    // Check cache first
    const cached = this.stateCache.get(orderId);
    if (cached) return cached;
    
    // Load from database
    try {
      const record = await db.orderState.findUnique({
        where: { orderId },
      });
      
      if (!record) return null;
      
      const state: PersistedOrderState = {
        id: record.id,
        orderId: record.orderId,
        clientOrderId: record.clientOrderId,
        symbol: record.symbol,
        side: record.side as 'BUY' | 'SELL',
        type: record.type as 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT',
        status: record.status as PersistedOrderStatus,
        quantity: record.quantity,
        filledQuantity: record.filledQuantity,
        price: record.price,
        avgPrice: record.avgPrice,
        stopPrice: record.stopPrice,
        leverage: record.leverage,
        marginMode: record.marginMode as 'ISOLATED' | 'CROSS',
        positionSide: record.positionSide as 'LONG' | 'SHORT',
        exchangeId: record.exchangeId,
        accountId: record.accountId,
        userId: record.userId,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        submittedAt: record.submittedAt,
        filledAt: record.filledAt,
        cancelledAt: record.cancelledAt,
        needsRecovery: record.needsRecovery,
        lastSyncAt: record.lastSyncAt,
        syncAttempts: record.syncAttempts,
        snapshot: JSON.parse(record.snapshot || '{}'),
      };
      
      this.stateCache.set(orderId, state);
      return state;
      
    } catch (error) {
      console.error(`[OrderStatePersistence] Failed to get order: ${orderId}`, error);
      return null;
    }
  }
  
  /**
   * Recover all orders that need recovery
   */
  async recoverStates(): Promise<StateRecoveryResult> {
    console.log('[OrderStatePersistence] Starting state recovery...');
    
    const result: StateRecoveryResult = {
      recovered: 0,
      reconciled: 0,
      failed: 0,
      orders: [],
    };
    
    try {
      // Find all orders needing recovery
      const ordersNeedingRecovery = await db.orderState.findMany({
        where: {
          needsRecovery: true,
          syncAttempts: { lt: this.MAX_SYNC_ATTEMPTS },
          status: { in: ['PENDING', 'SUBMITTED', 'OPEN', 'PARTIALLY_FILLED'] },
        },
      });
      
      console.log(`[OrderStatePersistence] Found ${ordersNeedingRecovery.length} orders needing recovery`);
      
      for (const record of ordersNeedingRecovery) {
        try {
          // Increment sync attempts
          await db.orderState.update({
            where: { orderId: record.orderId },
            data: {
              syncAttempts: { increment: 1 },
              lastSyncAt: new Date(),
            },
          });
          
          // Load state
          const state = await this.getOrderState(record.orderId);
          if (!state) continue;
          
          // Add to result
          result.recovered++;
          result.orders.push({
            orderId: record.orderId,
            action: 'RECOVERED',
          });
          
          // Add to cache
          this.stateCache.set(record.orderId, state);
          
          console.log(`[OrderStatePersistence] Recovered: ${record.orderId}`);
          
        } catch (error) {
          result.failed++;
          result.orders.push({
            orderId: record.orderId,
            action: 'FAILED',
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      }
      
      console.log(`[OrderStatePersistence] Recovery complete: ${result.recovered} recovered, ${result.failed} failed`);
      
    } catch (error) {
      console.error('[OrderStatePersistence] Recovery failed:', error);
    }
    
    return result;
  }
  
  /**
   * Reconcile order state with exchange
   */
  async reconcileWithExchange(
    exchangeId: string,
    getExchangeOrders: () => Promise<Array<{ orderId: string; status: string; filledQuantity: number }>>
  ): Promise<StateRecoveryResult> {
    console.log(`[OrderStatePersistence] Starting reconciliation with ${exchangeId}...`);
    
    const result: StateRecoveryResult = {
      recovered: 0,
      reconciled: 0,
      failed: 0,
      orders: [],
    };
    
    try {
      // Get exchange orders
      const exchangeOrders = await getExchangeOrders();
      const exchangeOrderMap = new Map(exchangeOrders.map(o => [o.orderId, o]));
      
      // Get local orders for this exchange
      const localOrders = await db.orderState.findMany({
        where: {
          exchangeId,
          status: { in: ['PENDING', 'SUBMITTED', 'OPEN', 'PARTIALLY_FILLED'] },
        },
      });
      
      for (const localOrder of localOrders) {
        const exchangeOrder = exchangeOrderMap.get(localOrder.orderId);
        
        if (exchangeOrder) {
          // Update local state from exchange
          await db.orderState.update({
            where: { orderId: localOrder.orderId },
            data: {
              status: exchangeOrder.status as PersistedOrderStatus,
              filledQuantity: exchangeOrder.filledQuantity,
              needsRecovery: false,
              lastSyncAt: new Date(),
            },
          });
          
          result.reconciled++;
          result.orders.push({
            orderId: localOrder.orderId,
            action: 'RECONCILED',
          });
          
        } else {
          // Order not found on exchange - may have been cancelled
          result.orders.push({
            orderId: localOrder.orderId,
            action: 'FAILED',
            error: 'Order not found on exchange',
          });
        }
      }
      
      console.log(`[OrderStatePersistence] Reconciliation complete: ${result.reconciled} reconciled`);
      
    } catch (error) {
      console.error('[OrderStatePersistence] Reconciliation failed:', error);
    }
    
    return result;
  }
  
  /**
   * Remove completed/old orders
   */
  async cleanupOldStates(olderThanDays: number = 30): Promise<number> {
    const cutoff = new Date(Date.now() - olderThanDays * 24 * 60 * 60 * 1000);
    
    try {
      const result = await db.orderState.deleteMany({
        where: {
          status: { in: ['FILLED', 'CANCELLED', 'REJECTED', 'EXPIRED'] },
          updatedAt: { lt: cutoff },
        },
      });
      
      console.log(`[OrderStatePersistence] Cleaned up ${result.count} old order states`);
      return result.count;
      
    } catch (error) {
      console.error('[OrderStatePersistence] Cleanup failed:', error);
      return 0;
    }
  }
  
  /**
   * Start periodic snapshots
   */
  private startSnapshots(): void {
    this.snapshotInterval = setInterval(() => {
      this.takeSnapshot().catch(err => {
        console.error('[OrderStatePersistence] Snapshot failed:', err);
      });
    }, this.SNAPSHOT_INTERVAL_MS);
  }
  
  /**
   * Take a snapshot of current state
   */
  private async takeSnapshot(): Promise<void> {
    const snapshot: StateSnapshot = {
      timestamp: new Date(),
      activeOrders: 0,
      pendingOrders: 0,
      totalValue: 0,
      checksum: '',
    };
    
    // Count orders
    for (const [, state] of this.stateCache) {
      if (state.status === 'OPEN' || state.status === 'PARTIALLY_FILLED') {
        snapshot.activeOrders++;
        snapshot.totalValue += state.filledQuantity * (state.avgPrice || state.price || 0);
      } else if (state.status === 'PENDING' || state.status === 'SUBMITTED') {
        snapshot.pendingOrders++;
      }
    }
    
    // Generate checksum
    snapshot.checksum = this.generateChecksum(snapshot);
    
    // Log snapshot
    await db.systemLog.create({
      data: {
        level: 'INFO',
        category: 'STATE_SNAPSHOT',
        message: `State snapshot: ${snapshot.activeOrders} active, ${snapshot.pendingOrders} pending`,
        details: JSON.stringify(snapshot),
      },
    }).catch(() => {});
  }
  
  /**
   * Generate checksum for snapshot integrity
   */
  private generateChecksum(snapshot: Omit<StateSnapshot, 'checksum'>): string {
    const data = `${snapshot.timestamp.getTime()}-${snapshot.activeOrders}-${snapshot.pendingOrders}-${snapshot.totalValue}`;
    let hash = 0;
    for (let i = 0; i < data.length; i++) {
      const char = data.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash.toString(16);
  }
  
  /**
   * Stop snapshots (for graceful shutdown)
   */
  stopSnapshots(): void {
    if (this.snapshotInterval) {
      clearInterval(this.snapshotInterval);
      this.snapshotInterval = null;
    }
  }
  
  /**
   * Get all cached states
   */
  getCachedStates(): PersistedOrderState[] {
    return Array.from(this.stateCache.values());
  }
  
  /**
   * Get cache size
   */
  getCacheSize(): number {
    return this.stateCache.size;
  }
}

// ==================== SINGLETON EXPORT ====================

export const orderStatePersistence = OrderStatePersistence.getInstance();
