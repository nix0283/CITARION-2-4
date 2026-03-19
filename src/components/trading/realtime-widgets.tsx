/**
 * Real-Time Trading Widgets
 * 
 * UI components for displaying live trading data from exchanges.
 * 
 * @module components/trading/realtime-widgets
 */

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  DollarSign,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  UnifiedOrder,
  UnifiedBalance,
  UnifiedPosition,
  UserDataConnectionStatus,
} from '@/lib/exchange/user-data';

// ==================== STATUS BADGE ====================

interface StatusBadgeProps {
  status: UserDataConnectionStatus;
}

export function ConnectionStatusBadge({ status }: StatusBadgeProps) {
  const config: Record<UserDataConnectionStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: React.ReactNode }> = {
    connected: { label: 'Connected', variant: 'default', icon: <CheckCircle2 className="h-3 w-3" /> },
    authenticated: { label: 'Authenticated', variant: 'default', icon: <CheckCircle2 className="h-3 w-3" /> },
    connecting: { label: 'Connecting...', variant: 'secondary', icon: <Clock className="h-3 w-3 animate-spin" /> },
    disconnected: { label: 'Disconnected', variant: 'outline', icon: <AlertCircle className="h-3 w-3" /> },
    error: { label: 'Error', variant: 'destructive', icon: <AlertCircle className="h-3 w-3" /> },
  };

  const { label, variant, icon } = config[status];

  return (
    <Badge variant={variant} className="flex items-center gap-1">
      {icon}
      {label}
    </Badge>
  );
}

// ==================== ORDER CARD ====================

interface OrderCardProps {
  order: UnifiedOrder;
}

export function OrderCard({ order }: OrderCardProps) {
  const isBuy = order.side === 'BUY';
  const statusColors: Record<string, string> = {
    NEW: 'bg-blue-500/10 text-blue-500',
    PARTIALLY_FILLED: 'bg-yellow-500/10 text-yellow-500',
    FILLED: 'bg-green-500/10 text-green-500',
    CANCELLED: 'bg-gray-500/10 text-gray-500',
    REJECTED: 'bg-red-500/10 text-red-500',
    EXPIRED: 'bg-orange-500/10 text-orange-500',
    TRIGGERED: 'bg-purple-500/10 text-purple-500',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center',
          isBuy ? 'bg-green-500/10' : 'bg-red-500/10'
        )}>
          {isBuy ? (
            <TrendingUp className="h-4 w-4 text-green-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{order.symbol}</span>
            <Badge variant="outline" className={cn('text-xs', statusColors[order.status])}>
              {order.status}
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground">
            {order.type} • {order.quantity} @ {order.price > 0 ? order.price.toFixed(2) : 'Market'}
          </div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium">
          {order.filledQuantity > 0 && (
            <span className="text-green-500">
              {order.filledQuantity}/{order.quantity} filled
            </span>
          )}
          {order.filledQuantity === 0 && (
            <span className="text-muted-foreground">0/{order.quantity}</span>
          )}
        </div>
        {order.avgPrice > 0 && (
          <div className="text-xs text-muted-foreground">
            Avg: {order.avgPrice.toFixed(4)}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== BALANCE ROW ====================

interface BalanceRowProps {
  balance: UnifiedBalance;
}

export function BalanceRow({ balance }: BalanceRowProps) {
  const isStablecoin = ['USDT', 'USDC', 'BUSD'].includes(balance.asset);
  
  return (
    <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <DollarSign className="h-4 w-4 text-primary" />
        </div>
        <div>
          <span className="font-medium">{balance.asset}</span>
          {isStablecoin && (
            <Badge variant="secondary" className="ml-2 text-xs">Stable</Badge>
          )}
        </div>
      </div>
      <div className="text-right">
        <div className="font-medium">{balance.total.toFixed(4)}</div>
        <div className="text-xs text-muted-foreground">
          Available: {balance.available.toFixed(4)}
        </div>
        {balance.unrealizedPnL !== undefined && balance.unrealizedPnL !== 0 && (
          <div className={cn(
            'text-xs',
            balance.unrealizedPnL > 0 ? 'text-green-500' : 'text-red-500'
          )}>
            PnL: {balance.unrealizedPnL > 0 ? '+' : ''}{balance.unrealizedPnL.toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== POSITION CARD ====================

interface PositionCardProps {
  position: UnifiedPosition;
}

export function PositionCard({ position }: PositionCardProps) {
  const isLong = position.side === 'LONG';
  const pnlPercent = position.entryPrice > 0 
    ? ((position.markPrice - position.entryPrice) / position.entryPrice) * 100 * (isLong ? 1 : -1)
    : 0;

  return (
    <div className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center',
          isLong ? 'bg-green-500/10' : 'bg-red-500/10'
        )}>
          {isLong ? (
            <TrendingUp className="h-4 w-4 text-green-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{position.symbol}</span>
            <Badge variant={isLong ? 'default' : 'destructive'} className="text-xs">
              {position.side}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {position.leverage}x
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground">
            Size: {position.size} @ {position.entryPrice.toFixed(2)}
          </div>
        </div>
      </div>
      <div className="text-right">
        <div className={cn(
          'font-medium',
          position.unrealizedPnL > 0 ? 'text-green-500' : position.unrealizedPnL < 0 ? 'text-red-500' : 'text-muted-foreground'
        )}>
          {position.unrealizedPnL > 0 ? '+' : ''}{position.unrealizedPnL.toFixed(2)} USDT
        </div>
        <div className={cn(
          'text-xs',
          pnlPercent > 0 ? 'text-green-500' : pnlPercent < 0 ? 'text-red-500' : 'text-muted-foreground'
        )}>
          {pnlPercent > 0 ? '+' : ''}{pnlPercent.toFixed(2)}%
        </div>
        {position.liquidationPrice && position.liquidationPrice > 0 && (
          <div className="text-xs text-orange-500">
            Liq: {position.liquidationPrice.toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== ORDERS PANEL ====================

interface OrdersPanelProps {
  orders: UnifiedOrder[];
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
}

export function OrdersPanel({ orders, status, isLoading, error }: OrdersPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live Orders
          </CardTitle>
          <ConnectionStatusBadge status={status} />
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-3">
            {error}
          </div>
        )}
        
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No active orders
          </div>
        ) : (
          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-2">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// ==================== BALANCE WIDGET ====================

interface BalanceWidgetProps {
  balances: UnifiedBalance[];
  totalUsd: number;
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
}

export function BalanceWidget({ balances, totalUsd, status, isLoading, error }: BalanceWidgetProps) {
  // Filter out zero balances
  const activeBalances = balances.filter(b => b.total > 0);
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Live Balance
          </CardTitle>
          <ConnectionStatusBadge status={status} />
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-3">
            {error}
          </div>
        )}
        
        {/* Total USD */}
        <div className="mb-4 p-3 rounded-lg bg-primary/5 border">
          <div className="text-sm text-muted-foreground">Total (USD)</div>
          <div className="text-2xl font-bold">${totalUsd.toFixed(2)}</div>
        </div>
        
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : activeBalances.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            No balances found
          </div>
        ) : (
          <ScrollArea className="h-[250px] pr-4">
            <div className="space-y-2">
              {activeBalances.map((balance) => (
                <BalanceRow key={balance.asset} balance={balance} />
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// ==================== POSITION MONITOR ====================

interface PositionMonitorProps {
  positions: UnifiedPosition[];
  totalPnL: number;
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
}

export function PositionMonitor({ positions, totalPnL, status, isLoading, error }: PositionMonitorProps) {
  const longPositions = positions.filter(p => p.side === 'LONG');
  const shortPositions = positions.filter(p => p.side === 'SHORT');
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Live Positions
          </CardTitle>
          <ConnectionStatusBadge status={status} />
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-3">
            {error}
          </div>
        )}
        
        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-green-500/5 border text-center">
            <div className="text-sm text-muted-foreground">Long</div>
            <div className="text-lg font-bold text-green-500">{longPositions.length}</div>
          </div>
          <div className="p-3 rounded-lg bg-red-500/5 border text-center">
            <div className="text-sm text-muted-foreground">Short</div>
            <div className="text-lg font-bold text-red-500">{shortPositions.length}</div>
          </div>
          <div className={cn(
            'p-3 rounded-lg border text-center',
            totalPnL > 0 ? 'bg-green-500/5' : totalPnL < 0 ? 'bg-red-500/5' : 'bg-muted'
          )}>
            <div className="text-sm text-muted-foreground">Total PnL</div>
            <div className={cn(
              'text-lg font-bold',
              totalPnL > 0 ? 'text-green-500' : totalPnL < 0 ? 'text-red-500' : 'text-muted-foreground'
            )}>
              {totalPnL > 0 ? '+' : ''}{totalPnL.toFixed(2)}
            </div>
          </div>
        </div>
        
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : positions.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            No open positions
          </div>
        ) : (
          <ScrollArea className="h-[250px] pr-4">
            <div className="space-y-2">
              {positions.map((position) => (
                <PositionCard key={position.id} position={position} />
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

// ==================== LIVE DATA DASHBOARD ====================

interface LiveDataDashboardProps {
  orders: UnifiedOrder[];
  balances: UnifiedBalance[];
  positions: UnifiedPosition[];
  totalUsd: number;
  totalPnL: number;
  status: UserDataConnectionStatus;
  isLoading: boolean;
  error: string | null;
}

export function LiveDataDashboard({
  orders,
  balances,
  positions,
  totalUsd,
  totalPnL,
  status,
  isLoading,
  error,
}: LiveDataDashboardProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <OrdersPanel
        orders={orders}
        status={status}
        isLoading={isLoading}
        error={error}
      />
      <BalanceWidget
        balances={balances}
        totalUsd={totalUsd}
        status={status}
        isLoading={isLoading}
        error={error}
      />
      <PositionMonitor
        positions={positions}
        totalPnL={totalPnL}
        status={status}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
