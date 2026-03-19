/**
 * React Hooks for User Data WebSocket
 * 
 * Provides real-time order, balance, and position updates
 * from cryptocurrency exchanges via WebSocket.
 * 
 * @module hooks/use-user-data
 */

'use client';

import { useCallback, useEffect, useState, useRef } from 'react';
import { 
  userDataManager,
  type UserDataExchangeId,
  type UnifiedOrder,
  type UnifiedBalance,
  type UnifiedPosition,
  type UserDataConnectionStatus,
  type ConnectionStatusEvent,
  type ExchangeCredentials,
} from '@/lib/exchange/user-data';

// ==================== TYPES ====================

export interface UseUserDataConfig {
  exchange: UserDataExchangeId;
  credentials: ExchangeCredentials;
  enabled?: boolean;
}

export interface UseUserDataReturn {
  status: UserDataConnectionStatus;
  connect: () => Promise<void>;
  disconnect: () => void;
  error: string | null;
}

export interface UseRealtimeOrdersReturn {
  orders: UnifiedOrder[];
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
}

export interface UseRealtimeBalanceReturn {
  balances: UnifiedBalance[];
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
  totalUsd: number;
}

export interface UseRealtimePositionsReturn {
  positions: UnifiedPosition[];
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
  totalPnL: number;
}

// ==================== MAIN HOOK ====================

/**
 * Main hook for managing user data WebSocket connection
 * 
 * @example
 * ```tsx
 * const { status, connect, disconnect } = useUserData({
 *   exchange: 'binance',
 *   credentials: { apiKey: 'xxx', apiSecret: 'yyy' },
 * });
 * 
 * if (status === 'disconnected') {
 *   <button onClick={connect}>Connect</button>
 * }
 * ```
 */
export function useUserData(config: UseUserDataConfig): UseUserDataReturn {
  const { exchange, credentials, enabled = true } = config;
  
  const [status, setStatus] = useState<UserDataConnectionStatus>('disconnected');
  const [error, setError] = useState<string | null>(null);
  
  // Track if we initiated connection
  const initiatedRef = useRef(false);
  
  // Subscribe to status changes
  useEffect(() => {
    if (!enabled) return;
    
    const unsubscribe = userDataManager.subscribeStatus((event: ConnectionStatusEvent) => {
      if (event.exchange === exchange) {
        setStatus(event.status);
        if (event.message) {
          setError(event.message);
        }
      }
    });
    
    // Get initial status
    setStatus(userDataManager.getStatus(exchange));
    
    return unsubscribe;
  }, [exchange, enabled]);
  
  // Connect function
  const connect = useCallback(async () => {
    if (!enabled) return;
    
    setError(null);
    initiatedRef.current = true;
    
    const success = await userDataManager.connect({
      exchange,
      credentials,
      autoReconnect: true,
    });
    
    if (!success) {
      setError('Failed to connect to exchange');
    }
  }, [exchange, credentials, enabled]);
  
  // Disconnect function
  const disconnect = useCallback(() => {
    userDataManager.disconnect(exchange);
    initiatedRef.current = false;
  }, [exchange]);
  
  // Auto-connect if enabled
  useEffect(() => {
    if (enabled && !initiatedRef.current) {
      connect();
    }
    
    return () => {
      // Only disconnect if we initiated the connection
      if (initiatedRef.current) {
        disconnect();
      }
    };
  }, [enabled, connect, disconnect]);
  
  return {
    status,
    connect,
    disconnect,
    error,
  };
}

// ==================== ORDERS HOOK ====================

/**
 * Hook for real-time order updates
 * 
 * @example
 * ```tsx
 * const { orders, status, isLoading } = useRealtimeOrders({
 *   exchange: 'binance',
 *   credentials: { apiKey: 'xxx', apiSecret: 'yyy' },
 * });
 * 
 * return (
 *   <div>
 *     {orders.map(order => (
 *       <OrderCard key={order.id} order={order} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useRealtimeOrders(config: UseUserDataConfig): UseRealtimeOrdersReturn {
  const { exchange, credentials, enabled = true } = config;
  
  const [orders, setOrders] = useState<UnifiedOrder[]>([]);
  const [status, setStatus] = useState<UserDataConnectionStatus>('disconnected');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Subscribe to order updates
  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    
    // Subscribe to order events
    const unsubscribe = userDataManager.onOrder((order) => {
      if (order.exchange === exchange) {
        setOrders(userDataManager.getOrders(exchange));
        setIsLoading(false);
      }
    });
    
    // Subscribe to status
    const unsubscribeStatus = userDataManager.subscribeStatus((event) => {
      if (event.exchange === exchange) {
        setStatus(event.status);
        if (event.status === 'error' && event.message) {
          setError(event.message);
        }
      }
    });
    
    // Get initial data
    setOrders(userDataManager.getOrders(exchange));
    setStatus(userDataManager.getStatus(exchange));
    setIsLoading(false);
    
    // Connect if not connected
    if (userDataManager.getStatus(exchange) === 'disconnected') {
      userDataManager.connect({
        exchange,
        credentials,
        autoReconnect: true,
      }).then((success) => {
        if (!success) {
          setError('Failed to connect');
          setIsLoading(false);
        }
      });
    }
    
    return () => {
      unsubscribe();
      unsubscribeStatus();
    };
  }, [exchange, credentials, enabled]);
  
  return {
    orders,
    status,
    isLoading,
    error,
  };
}

// ==================== BALANCE HOOK ====================

/**
 * Hook for real-time balance updates
 * 
 * @example
 * ```tsx
 * const { balances, totalUsd, status } = useRealtimeBalance({
 *   exchange: 'binance',
 *   credentials: { apiKey: 'xxx', apiSecret: 'yyy' },
 * });
 * 
 * return (
 *   <div>
 *     <h3>Total: ${totalUsd.toFixed(2)}</h3>
 *     {balances.map(balance => (
 *       <BalanceRow key={balance.asset} balance={balance} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useRealtimeBalance(config: UseUserDataConfig): UseRealtimeBalanceReturn {
  const { exchange, credentials, enabled = true } = config;
  
  const [balances, setBalances] = useState<UnifiedBalance[]>([]);
  const [status, setStatus] = useState<UserDataConnectionStatus>('disconnected');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Calculate total USD value
  const totalUsd = balances.reduce((sum, b) => {
    if (b.asset === 'USDT' || b.asset === 'USDC') {
      return sum + b.total;
    }
    // For other assets, we'd need price conversion
    return sum;
  }, 0);
  
  // Subscribe to balance updates
  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    
    // Subscribe to balance events
    const unsubscribe = userDataManager.onBalance((updatedBalances) => {
      if (updatedBalances.length > 0 && updatedBalances[0].exchange === exchange) {
        setBalances(userDataManager.getBalances(exchange));
        setIsLoading(false);
      }
    });
    
    // Subscribe to status
    const unsubscribeStatus = userDataManager.subscribeStatus((event) => {
      if (event.exchange === exchange) {
        setStatus(event.status);
        if (event.status === 'error' && event.message) {
          setError(event.message);
        }
      }
    });
    
    // Get initial data
    setBalances(userDataManager.getBalances(exchange));
    setStatus(userDataManager.getStatus(exchange));
    setIsLoading(false);
    
    // Connect if not connected
    if (userDataManager.getStatus(exchange) === 'disconnected') {
      userDataManager.connect({
        exchange,
        credentials,
        autoReconnect: true,
      }).then((success) => {
        if (!success) {
          setError('Failed to connect');
          setIsLoading(false);
        }
      });
    }
    
    return () => {
      unsubscribe();
      unsubscribeStatus();
    };
  }, [exchange, credentials, enabled]);
  
  return {
    balances,
    status,
    isLoading,
    error,
    totalUsd,
  };
}

// ==================== POSITIONS HOOK ====================

/**
 * Hook for real-time position updates (futures trading)
 * 
 * @example
 * ```tsx
 * const { positions, totalPnL, status } = useRealtimePositions({
 *   exchange: 'binance',
 *   credentials: { apiKey: 'xxx', apiSecret: 'yyy' },
 * });
 * 
 * return (
 *   <div>
 *     <h3>Total PnL: ${totalPnL.toFixed(2)}</h3>
 *     {positions.map(position => (
 *       <PositionCard key={position.id} position={position} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useRealtimePositions(config: UseUserDataConfig): UseRealtimePositionsReturn {
  const { exchange, credentials, enabled = true } = config;
  
  const [positions, setPositions] = useState<UnifiedPosition[]>([]);
  const [status, setStatus] = useState<UserDataConnectionStatus>('disconnected');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Calculate total unrealized PnL
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);
  
  // Subscribe to position updates
  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    
    // Subscribe to position events
    const unsubscribe = userDataManager.onPosition((position) => {
      if (position.exchange === exchange) {
        setPositions(userDataManager.getPositions(exchange));
        setIsLoading(false);
      }
    });
    
    // Subscribe to status
    const unsubscribeStatus = userDataManager.subscribeStatus((event) => {
      if (event.exchange === exchange) {
        setStatus(event.status);
        if (event.status === 'error' && event.message) {
          setError(event.message);
        }
      }
    });
    
    // Get initial data
    setPositions(userDataManager.getPositions(exchange));
    setStatus(userDataManager.getStatus(exchange));
    setIsLoading(false);
    
    // Connect if not connected
    if (userDataManager.getStatus(exchange) === 'disconnected') {
      userDataManager.connect({
        exchange,
        credentials,
        autoReconnect: true,
      }).then((success) => {
        if (!success) {
          setError('Failed to connect');
          setIsLoading(false);
        }
      });
    }
    
    return () => {
      unsubscribe();
      unsubscribeStatus();
    };
  }, [exchange, credentials, enabled]);
  
  return {
    positions,
    status,
    isLoading,
    error,
    totalPnL,
  };
}

// ==================== COMBINED HOOK ====================

/**
 * Combined hook for all user data (orders, balance, positions)
 * 
 * @example
 * ```tsx
 * const {
 *   orders,
 *   balances,
 *   positions,
 *   status,
 *   connect,
 *   disconnect,
 * } = useAllUserData({
 *   exchange: 'binance',
 *   credentials: { apiKey: 'xxx', apiSecret: 'yyy' },
 * });
 * ```
 */
export function useAllUserData(config: UseUserDataConfig) {
  const { exchange, credentials, enabled = true } = config;
  
  const [orders, setOrders] = useState<UnifiedOrder[]>([]);
  const [balances, setBalances] = useState<UnifiedBalance[]>([]);
  const [positions, setPositions] = useState<UnifiedPosition[]>([]);
  const [status, setStatus] = useState<UserDataConnectionStatus>('disconnected');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Calculate totals
  const totalUsd = balances.reduce((sum, b) => {
    if (b.asset === 'USDT' || b.asset === 'USDC') return sum + b.total;
    return sum;
  }, 0);
  
  const totalPnL = positions.reduce((sum, p) => sum + p.unrealizedPnL, 0);
  
  // Subscribe to all updates
  useEffect(() => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }
    
    const unsubscribers: Array<() => void> = [];
    
    // Subscribe to orders
    unsubscribers.push(userDataManager.onOrder((order) => {
      if (order.exchange === exchange) {
        setOrders(userDataManager.getOrders(exchange));
      }
    }));
    
    // Subscribe to balances
    unsubscribers.push(userDataManager.onBalance((updatedBalances) => {
      if (updatedBalances.length > 0 && updatedBalances[0].exchange === exchange) {
        setBalances(userDataManager.getBalances(exchange));
      }
    }));
    
    // Subscribe to positions
    unsubscribers.push(userDataManager.onPosition((position) => {
      if (position.exchange === exchange) {
        setPositions(userDataManager.getPositions(exchange));
      }
    }));
    
    // Subscribe to status
    unsubscribers.push(userDataManager.subscribeStatus((event) => {
      if (event.exchange === exchange) {
        setStatus(event.status);
        if (event.status === 'authenticated') {
          setIsLoading(false);
        }
        if (event.status === 'error' && event.message) {
          setError(event.message);
        }
      }
    }));
    
    // Get initial data
    setOrders(userDataManager.getOrders(exchange));
    setBalances(userDataManager.getBalances(exchange));
    setPositions(userDataManager.getPositions(exchange));
    setStatus(userDataManager.getStatus(exchange));
    setIsLoading(false);
    
    // Connect if not connected
    if (userDataManager.getStatus(exchange) === 'disconnected') {
      setIsLoading(true);
      userDataManager.connect({
        exchange,
        credentials,
        autoReconnect: true,
      }).then((success) => {
        if (!success) {
          setError('Failed to connect');
        }
        setIsLoading(false);
      });
    }
    
    return () => {
      unsubscribers.forEach(unsub => unsub());
    };
  }, [exchange, credentials, enabled]);
  
  // Connect function
  const connect = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    
    const success = await userDataManager.connect({
      exchange,
      credentials,
      autoReconnect: true,
    });
    
    if (!success) {
      setError('Failed to connect');
    }
    setIsLoading(false);
  }, [exchange, credentials]);
  
  // Disconnect function
  const disconnect = useCallback(() => {
    userDataManager.disconnect(exchange);
    setStatus('disconnected');
  }, [exchange]);
  
  return {
    orders,
    balances,
    positions,
    status,
    isLoading,
    error,
    totalUsd,
    totalPnL,
    connect,
    disconnect,
  };
}

// ==================== MULTI-EXCHANGE HOOK ====================

/**
 * Hook for managing connections to multiple exchanges
 * 
 * @example
 * ```tsx
 * const { statuses, connectAll, disconnectAll } = useMultiExchange();
 * 
 * await connectAll([
 *   { exchange: 'binance', credentials: { apiKey: 'xxx', apiSecret: 'yyy' } },
 *   { exchange: 'bybit', credentials: { apiKey: 'xxx', apiSecret: 'yyy' } },
 * ]);
 * ```
 */
export function useMultiExchange() {
  const [statuses, setStatuses] = useState<Record<UserDataExchangeId, UserDataConnectionStatus>>(
    {} as Record<UserDataExchangeId, UserDataConnectionStatus>
  );
  
  // Subscribe to all status changes
  useEffect(() => {
    const unsubscribe = userDataManager.subscribeStatus((event) => {
      setStatuses(prev => ({
        ...prev,
        [event.exchange]: event.status,
      }));
    });
    
    // Get initial statuses
    setStatuses(userDataManager.getAllStatuses());
    
    return unsubscribe;
  }, []);
  
  // Connect to multiple exchanges
  const connectAll = useCallback(async (
    configs: Array<{
      exchange: UserDataExchangeId;
      credentials: ExchangeCredentials;
    }>
  ) => {
    const promises = configs.map(config => 
      userDataManager.connect({
        exchange: config.exchange,
        credentials: config.credentials,
        autoReconnect: true,
      })
    );
    
    await Promise.all(promises);
  }, []);
  
  // Disconnect all exchanges
  const disconnectAll = useCallback(() => {
    userDataManager.disconnectAll();
  }, []);
  
  // Disconnect specific exchange
  const disconnect = useCallback((exchange: UserDataExchangeId) => {
    userDataManager.disconnect(exchange);
  }, []);
  
  return {
    statuses,
    connectAll,
    disconnectAll,
    disconnect,
  };
}
