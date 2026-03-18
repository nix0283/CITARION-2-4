/**
 * Analytics Dashboard Page
 * 
 * Comprehensive trading analytics with charts and metrics
 * - Equity Curve Chart
 * - Performance Metrics
 * - Trade Distribution
 * - Drawdown Analysis
 * - Benchmark Comparison
 * - Backtest Results
 */

import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart,
  AlertTriangle,
  Target,
  Zap,
  DollarSign,
  Percent,
  Clock,
  LineChart,
} from 'lucide-react';
import { EquityCurveChart } from '@/components/analytics/equity-curve-chart';
import { MetricsDashboard } from '@/components/analytics/metrics-dashboard';
import { TradeDistribution } from '@/components/analytics/trade-distribution';
import { DrawdownChart } from '@/components/analytics/drawdown-chart';
import { PerformanceByTime } from '@/components/analytics/performance-by-time';
import { BenchmarkComparison } from '@/components/analytics/benchmark-comparison';
import { BacktestResults } from '@/components/analytics/backtest-results';

export const dynamic = 'force-dynamic';

export default function AnalyticsPage() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Performance analysis and trading metrics
          </p>
        </div>
        
        {/* Quick Stats */}
        <div className="flex gap-4">
          <QuickStatCard
            title="Total PnL"
            value="+$12,450.00"
            trend="+15.2%"
            trendUp={true}
            icon={<DollarSign className="h-4 w-4" />}
          />
          <QuickStatCard
            title="Win Rate"
            value="68.5%"
            trend="+3.1%"
            trendUp={true}
            icon={<Target className="h-4 w-4" />}
          />
          <QuickStatCard
            title="Sharpe Ratio"
            value="2.45"
            trend="+0.32"
            trendUp={true}
            icon={<Zap className="h-4 w-4" />}
          />
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trades">Trades</TabsTrigger>
          <TabsTrigger value="risk">Risk</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="backtest">Backtest</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Equity Curve */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Equity Curve
              </CardTitle>
              <CardDescription>
                Account growth over time with drawdown overlay
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <Suspense fallback={<ChartSkeleton />}>
                <EquityCurveChart />
              </Suspense>
            </CardContent>
          </Card>

          {/* Metrics Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Suspense fallback={<MetricSkeleton />}>
              <MetricsDashboard />
            </Suspense>
          </div>
        </TabsContent>

        {/* Trades Tab */}
        <TabsContent value="trades" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Trade Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Trade Distribution
                </CardTitle>
                <CardDescription>
                  PnL distribution and win/loss breakdown
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<ChartSkeleton />}>
                  <TradeDistribution />
                </Suspense>
              </CardContent>
            </Card>

            {/* Performance by Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Performance by Time
                </CardTitle>
                <CardDescription>
                  Win rate and PnL by day and hour
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<ChartSkeleton />}>
                  <PerformanceByTime type="day" />
                </Suspense>
              </CardContent>
            </Card>

            {/* Performance by Hour */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Performance by Hour
                </CardTitle>
                <CardDescription>
                  Identify optimal trading hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<ChartSkeleton />}>
                  <PerformanceByTime type="hour" />
                </Suspense>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Risk Tab */}
        <TabsContent value="risk" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Drawdown Chart */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5" />
                  Drawdown Analysis
                </CardTitle>
                <CardDescription>
                  Drawdown depth and recovery time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<ChartSkeleton />}>
                  <DrawdownChart />
                </Suspense>
              </CardContent>
            </Card>

            {/* Risk Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RiskMetricRow label="Max Drawdown" value="-12.5%" warning />
                <RiskMetricRow label="Avg Drawdown" value="-3.2%" />
                <RiskMetricRow label="Recovery Time" value="4.5 days" />
                <RiskMetricRow label="Risk/Reward" value="1:2.3" />
                <RiskMetricRow label="Expectancy" value="$125/trade" />
                <RiskMetricRow label="VaR (95%)" value="$250" />
                <RiskMetricRow label="CVaR (95%)" value="$380" />
              </CardContent>
            </Card>

            {/* Warning Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Risk Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <AlertRow
                  type="warning"
                  message="Drawdown exceeded 10% on March 15"
                />
                <AlertRow
                  type="info"
                  message="5 consecutive losses on March 12"
                />
                <AlertRow
                  type="success"
                  message="Risk parameters normalized"
                />
                <AlertRow
                  type="info"
                  message="Funding rate spike detected"
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Comparison Tab */}
        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Strategy Comparison
              </CardTitle>
              <CardDescription>
                Compare performance against buy-and-hold benchmark
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<ChartSkeleton />}>
                <BenchmarkComparison />
              </Suspense>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Backtest Tab */}
        <TabsContent value="backtest" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="h-5 w-5" />
                Backtest Results
              </CardTitle>
              <CardDescription>
                Detailed analysis of backtesting performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<ChartSkeleton />}>
                <BacktestResults />
              </Suspense>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ==================== HELPER COMPONENTS ====================

function QuickStatCard({ 
  title, 
  value, 
  trend, 
  trendUp, 
  icon 
}: { 
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ReactNode;
}) {
  return (
    <Card className="bg-gradient-to-br from-background to-muted/30">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-muted-foreground mb-1">
          {icon}
          <span className="text-sm font-medium">{title}</span>
        </div>
        <div className="text-2xl font-bold">{value}</div>
        <div className={`text-xs ${trendUp ? 'text-green-500' : 'text-red-500'} flex items-center gap-1`}>
          {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {trend}
        </div>
      </CardContent>
    </Card>
  );
}

function RiskMetricRow({ label, value, warning }: { label: string; value: string; warning?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`font-medium ${warning ? 'text-yellow-500' : ''}`}>{value}</span>
    </div>
  );
}

function AlertRow({ type, message }: { type: 'warning' | 'info' | 'success'; message: string }) {
  const colors = {
    warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    info: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    success: 'bg-green-500/10 text-green-500 border-green-500/20',
  };

  return (
    <div className={`p-3 rounded-lg border ${colors[type]} text-sm`}>
      {message}
    </div>
  );
}

function ChartSkeleton() {
  return (
    <div className="h-[350px] flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="h-4 w-32 bg-muted rounded" />
        <div className="h-[300px] w-full bg-muted/50 rounded" />
      </div>
    </div>
  );
}

function MetricSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 w-24 bg-muted rounded" />
          <div className="h-8 w-32 bg-muted rounded" />
        </div>
      </CardContent>
    </Card>
  );
}
