/**
 * Metrics Dashboard Component
 * 
 * Displays key performance metrics in a grid layout
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Zap,
  BarChart3,
  Percent,
  DollarSign,
} from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    label: string;
  };
  progress?: number;
  status?: 'good' | 'warning' | 'danger';
  icon?: React.ReactNode;
}

function MetricCard({ title, value, subtitle, trend, progress, status = 'good', icon }: MetricCardProps) {
  const statusColors = {
    good: 'text-green-500',
    warning: 'text-yellow-500',
    danger: 'text-red-500',
  };

  return (
    <Card className="bg-gradient-to-br from-background to-muted/20">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="h-4 w-4 text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
        
        {trend && (
          <div className={`flex items-center text-xs mt-2 ${trend.value >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend.value >= 0 ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            {trend.value >= 0 ? '+' : ''}{trend.value.toFixed(2)}% {trend.label}
          </div>
        )}
        
        {progress !== undefined && (
          <div className="mt-3">
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface MetricsDashboardProps {
  metrics?: {
    winRate?: number;
    profitFactor?: number;
    sharpeRatio?: number;
    maxDrawdown?: number;
    totalTrades?: number;
    avgPnl?: number;
    expectancy?: number;
    riskReward?: number;
  };
}

export function MetricsDashboard({ metrics }: MetricsDashboardProps) {
  // Default demo metrics
  const m = {
    winRate: metrics?.winRate ?? 68.5,
    profitFactor: metrics?.profitFactor ?? 2.34,
    sharpeRatio: metrics?.sharpeRatio ?? 2.45,
    maxDrawdown: metrics?.maxDrawdown ?? 12.5,
    totalTrades: metrics?.totalTrades ?? 156,
    avgPnl: metrics?.avgPnl ?? 125.50,
    expectancy: metrics?.expectancy ?? 85.20,
    riskReward: metrics?.riskReward ?? 2.1,
  };

  const getWinRateStatus = (rate: number): 'good' | 'warning' | 'danger' => {
    if (rate >= 60) return 'good';
    if (rate >= 45) return 'warning';
    return 'danger';
  };

  return (
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {/* Win Rate */}
      <MetricCard
        title="Win Rate"
        value={`${m.winRate.toFixed(1)}%`}
        subtitle="Last 30 days"
        progress={m.winRate}
        status={getWinRateStatus(m.winRate)}
        icon={<Target className="h-4 w-4" />}
      />
      
      {/* Profit Factor */}
      <MetricCard
        title="Profit Factor"
        value={m.profitFactor.toFixed(2)}
        subtitle={m.profitFactor >= 1.5 ? 'Healthy' : 'Needs improvement'}
        status={m.profitFactor >= 1.5 ? 'good' : 'warning'}
        icon={<BarChart3 className="h-4 w-4" />}
      />
      
      {/* Sharpe Ratio */}
      <MetricCard
        title="Sharpe Ratio"
        value={m.sharpeRatio.toFixed(2)}
        subtitle={m.sharpeRatio >= 1 ? 'Good risk-adjusted return' : 'High risk'}
        status={m.sharpeRatio >= 1 ? 'good' : 'warning'}
        icon={<Zap className="h-4 w-4" />}
      />
      
      {/* Max Drawdown */}
      <MetricCard
        title="Max Drawdown"
        value={`-${m.maxDrawdown.toFixed(1)}%`}
        subtitle={m.maxDrawdown <= 20 ? 'Acceptable' : 'High risk'}
        status={m.maxDrawdown <= 20 ? 'good' : m.maxDrawdown <= 35 ? 'warning' : 'danger'}
        icon={<AlertTriangle className="h-4 w-4" />}
      />
      
      {/* Total Trades */}
      <MetricCard
        title="Total Trades"
        value={m.totalTrades}
        subtitle="This period"
        icon={<Activity className="h-4 w-4" />}
      />
      
      {/* Average PnL */}
      <MetricCard
        title="Avg PnL"
        value={`$${m.avgPnl.toFixed(2)}`}
        trend={{ value: 15.2, label: 'vs last period' }}
        icon={<DollarSign className="h-4 w-4" />}
      />
      
      {/* Expectancy */}
      <MetricCard
        title="Expectancy"
        value={`$${m.expectancy.toFixed(2)}`}
        subtitle="Per trade expected value"
        status={m.expectancy > 0 ? 'good' : 'danger'}
        icon={<CheckCircle className="h-4 w-4" />}
      />
      
      {/* Risk/Reward */}
      <MetricCard
        title="Risk/Reward"
        value={`1:${m.riskReward.toFixed(1)}`}
        subtitle={m.riskReward >= 2 ? 'Good' : 'Review stops'}
        status={m.riskReward >= 2 ? 'good' : 'warning'}
        icon={<Percent className="h-4 w-4" />}
      />
    </div>
  );
}

export default MetricsDashboard;
