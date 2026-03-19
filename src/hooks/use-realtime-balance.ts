/**
 * useRealtimeBalance Hook
 * 
 * React hook for subscribing to real-time balance updates.
 * 
 * @module hooks/use-realtime-balance
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { 
  StreamBalance, 
  StreamBalanceUpdate, 
  BalanceCallback 
} from '@/lib/streaming/types';
import { getStreamingManager } from '@/lib/streaming';

export interface UseRealtimeBalanceOptions {
  /** Filter by exchange */
  exchangeId?: string;
  /** Filter by account */
  accountId?: string;
  /** Filter by currency */
  currency?: string;
  /** Auto-subscribe on mount */
  autoSubscribe?: boolean;
}

export interface UseRealtimeBalanceResult {
  /** All cached balances */
  balances: StreamBalance[];
  /** Latest balance update */
  latestUpdate: StreamBalanceUpdate | null;
  /** Total equity */
  totalEquity: number;
  /** Available margin */
  availableMargin: number;
  /** Is connected to streaming */
  isConnected: boolean;
  /** Error if any */
  error: Error | null;
  /** Manually refresh balances */
  refresh: () => void;
}

/**
 * Hook for real-time balance updates
 * 
 * @example
 * const { balances, totalEquity, isConnected } = useRealtimeBalance({
 *   exchangeId: 'binance'
 * });
 */
export function useRealtimeBalance(
  options: UseRealtimeBalanceOptions = {}
): UseRealtimeBalanceResult {
  const {
    exchangeId,
    accountId,
    currency,
    autoSubscribe = true,
  } = options;

  const [balances, setBalances] = useState<StreamBalance[]>([]);
  const [latestUpdate, setLatestUpdate] = useState<StreamBalanceUpdate | null>(null);
  const [totalEquity, setTotalEquity] = useState(0);
  const [availableMargin, setAvailableMargin] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mountedRef = useRef(true);

  const updateBalances = useCallback(() => {
    const manager = getStreamingManager();
    
    let allBalances: StreamBalance[] = [];
    let totalEquitySum = 0;
    let availableMarginSum = 0;

    manager.getAllBalances().forEach((accountBalances) => {
      allBalances = [...allBalances, ...accountBalances];
    });

    // Apply filters
    if (exchangeId) {
      allBalances = allBalances.filter(b => b.exchange === exchangeId);
    }
    if (accountId) {
      allBalances = allBalances.filter(b => b.accountId === accountId);
    }
    if (currency) {
      allBalances = allBalances.filter(b => b.currency === currency);
    }

    // Calculate totals
    allBalances.forEach(b => {
      totalEquitySum += b.total;
      availableMarginSum += b.available;
    });

    if (mountedRef.current) {
      setBalances(allBalances);
      setTotalEquity(totalEquitySum);
      setAvailableMargin(availableMarginSum);
    }
  }, [exchangeId, accountId, currency]);

  const handleBalanceUpdate: BalanceCallback = useCallback((update) => {
    if (mountedRef.current) {
      setLatestUpdate(update);
      
      // Check if this update matches filters
      const matchesExchange = !exchangeId || update.exchange === exchangeId;
      const matchesAccount = !accountId || update.accountId === accountId;
      
      if (matchesExchange && matchesAccount) {
        updateBalances();
      }
    }
  }, [exchangeId, accountId, updateBalances]);

  useEffect(() => {
    if (!autoSubscribe) return;

    const manager = getStreamingManager();
    const unsubscribe = manager.onAnyBalance(handleBalanceUpdate);

    updateBalances();

    const connectedAccounts = manager.getConnectedAccounts();
    setIsConnected(connectedAccounts.length > 0);

    return () => {
      unsubscribe();
    };
  }, [autoSubscribe, handleBalanceUpdate, updateBalances]);

  useEffect(() => {
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refresh = useCallback(() => {
    updateBalances();
  }, [updateBalances]);

  return {
    balances,
    latestUpdate,
    totalEquity,
    availableMargin,
    isConnected,
    error,
    refresh,
  };
}

export default useRealtimeBalance;
