/**
 * useRealtimePositions Hook
 * 
 * React hook for subscribing to real-time position updates.
 * 
 * @module hooks/use-realtime-positions
 */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { 
  StreamPosition, 
  StreamPositionUpdate, 
  PositionCallback 
} from '@/lib/streaming/types';
import { getStreamingManager } from '@/lib/streaming';

export interface UseRealtimePositionsOptions {
  /** Filter by exchange */
  exchangeId?: string;
  /** Filter by account */
  accountId?: string;
  /** Filter by symbol */
  symbol?: string;
  /** Filter by position side */
  side?: 'long' | 'short';
  /** Auto-subscribe on mount */
  autoSubscribe?: boolean;
}

export interface UseRealtimePositionsResult {
  /** All cached positions */
  positions: StreamPosition[];
  /** Latest position update */
  latestUpdate: StreamPositionUpdate | null;
  /** Total unrealized PnL */
  totalUnrealizedPnl: number;
  /** Total position count */
  positionCount: number;
  /** Is connected to streaming */
  isConnected: boolean;
  /** Error if any */
  error: Error | null;
  /** Manually refresh positions */
  refresh: () => void;
}

/**
 * Hook for real-time position updates
 * 
 * @example
 * const { positions, totalUnrealizedPnl, isConnected } = useRealtimePositions({
 *   exchangeId: 'binance',
 *   symbol: 'BTCUSDT'
 * });
 */
export function useRealtimePositions(
  options: UseRealtimePositionsOptions = {}
): UseRealtimePositionsResult {
  const {
    exchangeId,
    accountId,
    symbol,
    side,
    autoSubscribe = true,
  } = options;

  const [positions, setPositions] = useState<StreamPosition[]>([]);
  const [latestUpdate, setLatestUpdate] = useState<StreamPositionUpdate | null>(null);
  const [totalUnrealizedPnl, setTotalUnrealizedPnl] = useState(0);
  const [positionCount, setPositionCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mountedRef = useRef(true);

  const updatePositions = useCallback(() => {
    const manager = getStreamingManager();
    
    let allPositions: StreamPosition[] = [];

    manager.getAllPositions().forEach((accountPositions) => {
      allPositions = [...allPositions, ...accountPositions];
    });

    // Apply filters
    if (exchangeId) {
      allPositions = allPositions.filter(p => p.exchange === exchangeId);
    }
    if (accountId) {
      allPositions = allPositions.filter(p => p.accountId === accountId);
    }
    if (symbol) {
      allPositions = allPositions.filter(p => p.symbol === symbol);
    }
    if (side) {
      allPositions = allPositions.filter(p => p.side === side);
    }

    // Calculate totals
    let totalPnl = 0;
    allPositions.forEach(p => {
      totalPnl += p.unrealizedPnl;
    });

    if (mountedRef.current) {
      setPositions(allPositions);
      setTotalUnrealizedPnl(totalPnl);
      setPositionCount(allPositions.length);
    }
  }, [exchangeId, accountId, symbol, side]);

  const handlePositionUpdate: PositionCallback = useCallback((update) => {
    if (mountedRef.current) {
      setLatestUpdate(update);
      
      const matchesExchange = !exchangeId || update.exchange === exchangeId;
      const matchesAccount = !accountId || update.accountId === accountId;
      const matchesSymbol = !symbol || update.position.symbol === symbol;
      const matchesSide = !side || update.position.side === side;
      
      if (matchesExchange && matchesAccount && matchesSymbol && matchesSide) {
        updatePositions();
      }
    }
  }, [exchangeId, accountId, symbol, side, updatePositions]);

  useEffect(() => {
    if (!autoSubscribe) return;

    const manager = getStreamingManager();
    const unsubscribe = manager.onAnyPosition(handlePositionUpdate);

    updatePositions();

    const connectedAccounts = manager.getConnectedAccounts();
    setIsConnected(connectedAccounts.length > 0);

    return () => {
      unsubscribe();
    };
  }, [autoSubscribe, handlePositionUpdate, updatePositions]);

  useEffect(() => {
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refresh = useCallback(() => {
    updatePositions();
  }, [updatePositions]);

  return {
    positions,
    latestUpdate,
    totalUnrealizedPnl,
    positionCount,
    isConnected,
    error,
    refresh,
  };
}

export default useRealtimePositions;
