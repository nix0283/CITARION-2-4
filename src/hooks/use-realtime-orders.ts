/**
 * useRealtimeOrders Hook
 * 
 * React hook for subscribing to real-time order updates.
 * Automatically manages subscriptions and cleanup.
 * 
 * @module hooks/use-realtime-orders
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { 
  StreamOrder, 
  StreamOrderUpdate, 
  OrderCallback 
} from '@/lib/streaming/types';
import { getStreamingManager } from '@/lib/streaming';

export interface UseRealtimeOrdersOptions {
  /** Filter by exchange */
  exchangeId?: string;
  /** Filter by account */
  accountId?: string;
  /** Filter by symbol */
  symbol?: string;
  /** Auto-subscribe on mount */
  autoSubscribe?: boolean;
}

export interface UseRealtimeOrdersResult {
  /** All cached orders */
  orders: StreamOrder[];
  /** Latest order update */
  latestUpdate: StreamOrderUpdate | null;
  /** Is connected to streaming */
  isConnected: boolean;
  /** Error if any */
  error: Error | null;
  /** Manually refresh orders */
  refresh: () => void;
}

/**
 * Hook for real-time order updates
 * 
 * @example
 * const { orders, latestUpdate, isConnected } = useRealtimeOrders({
 *   exchangeId: 'binance',
 *   symbol: 'BTCUSDT'
 * });
 */
export function useRealtimeOrders(
  options: UseRealtimeOrdersOptions = {}
): UseRealtimeOrdersResult {
  const {
    exchangeId,
    accountId,
    symbol,
    autoSubscribe = true,
  } = options;

  const [orders, setOrders] = useState<StreamOrder[]>([]);
  const [latestUpdate, setLatestUpdate] = useState<StreamOrderUpdate | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Track mounted state
  const mountedRef = useRef(true);

  // Update orders with filter
  const updateOrders = useCallback(() => {
    const manager = getStreamingManager();
    
    let allOrders: StreamOrder[] = [];
    
    manager.getAllOrders().forEach((accountOrders) => {
      allOrders = [...allOrders, ...accountOrders];
    });

    // Apply filters
    if (exchangeId) {
      allOrders = allOrders.filter(o => o.exchange === exchangeId);
    }
    if (accountId) {
      allOrders = allOrders.filter(o => o.accountId === accountId);
    }
    if (symbol) {
      allOrders = allOrders.filter(o => o.symbol === symbol);
    }

    if (mountedRef.current) {
      setOrders(allOrders);
    }
  }, [exchangeId, accountId, symbol]);

  // Handle order update
  const handleOrderUpdate: OrderCallback = useCallback((update) => {
    if (mountedRef.current) {
      setLatestUpdate(update);
      
      // Check if this update matches filters
      const matchesExchange = !exchangeId || update.exchange === exchangeId;
      const matchesAccount = !accountId || update.accountId === accountId;
      const matchesSymbol = !symbol || update.order.symbol === symbol;
      
      if (matchesExchange && matchesAccount && matchesSymbol) {
        updateOrders();
      }
    }
  }, [exchangeId, accountId, symbol, updateOrders]);

  // Subscribe to updates
  useEffect(() => {
    if (!autoSubscribe) return;

    const manager = getStreamingManager();

    // Subscribe to order updates
    const unsubscribe = manager.onAnyOrder(handleOrderUpdate);

    // Initial load
    updateOrders();

    // Check connection status
    const connectedAccounts = manager.getConnectedAccounts();
    setIsConnected(connectedAccounts.length > 0);

    return () => {
      unsubscribe();
    };
  }, [autoSubscribe, handleOrderUpdate, updateOrders]);

  // Cleanup on unmount
  useEffect(() => {
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Refresh function
  const refresh = useCallback(() => {
    updateOrders();
  }, [updateOrders]);

  return {
    orders,
    latestUpdate,
    isConnected,
    error,
    refresh,
  };
}

export default useRealtimeOrders;
