/**
 * Backtest Results Dashboard
 * Detailed visualization of backtest results with multiple charts
 */

'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
  ComposedChart,
  ReferenceLine,
  Cell,
} from 'recharts';
import {
  Download,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  BarChart3,
} from 'lucide-react';

interface BacktestTrade {
  id: string;
  symbol: string;
  direction: 'long' | 'short';
  entryTime: Date;
  exitTime: Date;
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  pnlPercent: number;
  fees: number;
}

interface BacktestResult {
  id: string;
  name: string;
  strategy: string;
  symbol: string;
  timeframe: string;
  startDate: Date;
  endDate: Date;
  initialCapital: number;
  finalCapital: number;
  totalReturn: number;
  totalReturnPercent: number;
  maxDrawdown: number;
  sharpeRatio: number;
  sortinoRatio: number;
  winRate: number;
  profitFactor: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  avgWin: number;
  avgLoss: number;
  largestWin: number;
  largestLoss: number;
  avgHoldingTime: number; // minutes
  equityCurve: Array<{
    time: string;
    equity: number;
    drawdown: number;
  }>;
  monthlyReturns: Array<{
    month: string;
    return: number;
    trades: number;
  }>;
  trades: BacktestTrade[];
}

interface BacktestResultsProps {
  results?: BacktestResult[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  onCompare?: (ids: string[]) => void;
}

// Demo data generator
function generateDemoResult(index: number): BacktestResult {
  const initialCapital = 10000;
  const equityCurve = [];
  const monthlyReturns = [];
  const trades: BacktestTrade[] = [];
  
  let equity = initialCapital;
  let maxEquity = initialCapital;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Generate equity curve
  for (let day = 0; day < 365; day++) {
    const dailyReturn = (Math.random() - 0.48) * 0.02 * (1 + index * 0.1);
    equity *= (1 + dailyReturn);
    maxEquity = Math.max(maxEquity, equity);
    const drawdown = ((maxEquity - equity) / maxEquity) * 100;
    
    equityCurve.push({
      time: new Date(2024, 0, day + 1).toISOString().split('T')[0],
      equity: Math.round(equity * 100) / 100,
      drawdown: Math.round(drawdown * 100) / 100,
    });
  }
  
  // Generate monthly returns
  for (let i = 0; i < 12; i++) {
    const monthReturn = (Math.random() - 0.45) * 10;
    monthlyReturns.push({
      month: months[i],
      return: Math.round(monthReturn * 100) / 100,
      trades: Math.floor(10 + Math.random() * 20),
    });
  }
  
  // Generate trades
  for (let i = 0; i < 100; i++) {
    const pnl = (Math.random() - 0.45) * 500;
    trades.push({
      id: `trade_${i}`,
      symbol: 'BTCUSDT',
      direction: Math.random() > 0.5 ? 'long' : 'short',
      entryTime: new Date(2024, 0, 1 + i * 3),
      exitTime: new Date(2024, 0, 1 + i * 3 + 1),
      entryPrice: 50000 + Math.random() * 5000,
      exitPrice: 50000 + Math.random() * 5000,
      size: 0.1 + Math.random() * 0.5,
      pnl: Math.round(pnl * 100) / 100,
      pnlPercent: Math.round((pnl / 1000) * 100) / 100,
      fees: Math.round(Math.random() * 10 * 100) / 100,
    });
  }
  
  const wins = trades.filter(t => t.pnl > 0);
  const losses = trades.filter(t => t.pnl <= 0);
  const maxDD = Math.max(...equityCurve.map(e => e.drawdown));
  
  return {
    id: `backtest_${index}`,
    name: `Backtest ${index + 1}`,
    strategy: `Strategy ${['Alpha', 'Beta', 'Gamma', 'Delta'][index % 4]}`,
    symbol: 'BTCUSDT',
    timeframe: ['1h', '4h', '1d'][index % 3],
    startDate: new Date(2024, 0, 1),
    endDate: new Date(2024, 11, 31),
    initialCapital,
    finalCapital: Math.round(equity * 100) / 100,
    totalReturn: Math.round((equity - initialCapital) * 100) / 100,
    totalReturnPercent: Math.round(((equity - initialCapital) / initialCapital) * 10000) / 100,
    maxDrawdown: maxDD,
    sharpeRatio: 1 + Math.random() * 2,
    sortinoRatio: 1.5 + Math.random() * 1.5,
    winRate: Math.round((wins.length / trades.length) * 10000) / 100,
    profitFactor: 1.2 + Math.random() * 1.5,
    totalTrades: trades.length,
    winningTrades: wins.length,
    losingTrades: losses.length,
    avgWin: Math.round(wins.reduce((s, t) => s + t.pnl, 0) / wins.length * 100) / 100,
    avgLoss: Math.round(losses.reduce((s, t) => s + t.pnl, 0) / losses.length * 100) / 100,
    largestWin: Math.round(Math.max(...wins.map(t => t.pnl)) * 100) / 100,
    largestLoss: Math.round(Math.min(...losses.map(t => t.pnl)) * 100) / 100,
    avgHoldingTime: 60 + Math.random() * 240,
    equityCurve,
    monthlyReturns,
    trades,
  };
}

export function BacktestResults({ results, selectedId, onSelect, onCompare }: BacktestResultsProps) {
  const [selected, setSelected] = useState<string>(selectedId || 'backtest_0');
  const [viewMode, setViewMode] = useState<'overview' | 'trades' | 'monthly'>('overview');
  
  const demoResults = useMemo(() => {
    return results || [
      generateDemoResult(0),
      generateDemoResult(1),
      generateDemoResult(2),
    ];
  }, [results]);
  
  const currentResult = useMemo(() => {
    return demoResults.find(r => r.id === selected) || demoResults[0];
  }, [demoResults, selected]);
  
  const pnlDistribution = useMemo(() => {
    const bins = [-500, -400, -300, -200, -100, 0, 100, 200, 300, 400, 500];
    const distribution = bins.slice(0, -1).map((min, i) => ({
      range: `${min} to ${bins[i + 1]}`,
      count: currentResult.trades.filter(t => t.pnl >= min && t.pnl < bins[i + 1]).length,
      pnlType: min >= 0 ? 'profit' : 'loss',
    }));
    return distribution;
  }, [currentResult]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">{currentResult.name}</h2>
          <p className="text-muted-foreground">
            {currentResult.strategy} • {currentResult.symbol} • {currentResult.timeframe}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select value={selected} onValueChange={(v) => { setSelected(v); onSelect?.(v); }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select backtest" />
            </SelectTrigger>
            <SelectContent>
              {demoResults.map(r => (
                <SelectItem key={r.id} value={r.id}>
                  {r.name} ({r.totalReturnPercent.toFixed(1)}%)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
          
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
        <MetricCard
          title="Total Return"
          value={`$${currentResult.totalReturn.toFixed(2)}`}
          subtitle={`${currentResult.totalReturnPercent.toFixed(1)}%`}
          status={currentResult.totalReturn >= 0 ? 'good' : 'bad'}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <MetricCard
          title="Max Drawdown"
          value={`-${currentResult.maxDrawdown.toFixed(1)}%`}
          status={currentResult.maxDrawdown <= 20 ? 'good' : 'warning'}
          icon={<AlertTriangle className="h-4 w-4" />}
        />
        <MetricCard
          title="Sharpe Ratio"
          value={currentResult.sharpeRatio.toFixed(2)}
          status={currentResult.sharpeRatio >= 1 ? 'good' : 'warning'}
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <MetricCard
          title="Win Rate"
          value={`${currentResult.winRate.toFixed(1)}%`}
          status={currentResult.winRate >= 50 ? 'good' : 'warning'}
          icon={<Target className="h-4 w-4" />}
        />
        <MetricCard
          title="Profit Factor"
          value={currentResult.profitFactor.toFixed(2)}
          status={currentResult.profitFactor >= 1.5 ? 'good' : 'warning'}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <MetricCard
          title="Total Trades"
          value={currentResult.totalTrades}
          subtitle={`${currentResult.winningTrades}W / ${currentResult.losingTrades}L`}
          icon={<Clock className="h-4 w-4" />}
        />
      </div>

      {/* Main Content */}
      <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as typeof viewMode)}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trades">Trades</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Equity Curve */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Equity Curve</CardTitle>
                <CardDescription>Account growth with drawdown overlay</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={currentResult.equityCurve.filter((_, i) => i % 7 === 0)}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="time" tick={{ fontSize: 10 }} tickLine={false} />
                      <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickLine={false} width={60} />
                      <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} tickLine={false} width={40} />
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                              <div className="bg-background border rounded-lg p-2 shadow-lg">
                                <p className="text-sm font-medium">{data.time}</p>
                                <p className="text-sm text-green-500">Equity: ${data.equity.toFixed(2)}</p>
                                <p className="text-sm text-red-500">Drawdown: -{data.drawdown.toFixed(1)}%</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Area 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="drawdown" 
                        fill="#ef444420" 
                        stroke="#ef4444" 
                        strokeDasharray="5 5"
                      />
                      <Line 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="equity" 
                        stroke="#22c55e" 
                        strokeWidth={2}
                        dot={false}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* PnL Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>PnL Distribution</CardTitle>
                <CardDescription>Distribution of trade outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={pnlDistribution}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="range" tick={{ fontSize: 8 }} tickLine={false} angle={-45} textAnchor="end" height={60} />
                      <YAxis tick={{ fontSize: 10 }} tickLine={false} width={30} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {pnlDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.pnlType === 'profit' ? '#22c55e' : '#ef4444'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Trade Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Trade Statistics</CardTitle>
                <CardDescription>Detailed breakdown of trades</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <StatRow label="Average Win" value={`$${currentResult.avgWin.toFixed(2)}`} positive />
                <StatRow label="Average Loss" value={`$${currentResult.avgLoss.toFixed(2)}`} negative />
                <StatRow label="Largest Win" value={`$${currentResult.largestWin.toFixed(2)}`} positive />
                <StatRow label="Largest Loss" value={`$${currentResult.largestLoss.toFixed(2)}`} negative />
                <StatRow label="Avg Holding Time" value={`${currentResult.avgHoldingTime.toFixed(0)} min`} />
                <StatRow label="Expectancy" value={`$${((currentResult.avgWin * currentResult.winRate / 100) + (currentResult.avgLoss * (1 - currentResult.winRate / 100))).toFixed(2)}`} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trades" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Trade Log</CardTitle>
              <CardDescription>Individual trade details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-background">
                    <tr className="border-b">
                      <th className="text-left p-2">ID</th>
                      <th className="text-left p-2">Direction</th>
                      <th className="text-right p-2">Entry</th>
                      <th className="text-right p-2">Exit</th>
                      <th className="text-right p-2">PnL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentResult.trades.slice(0, 50).map(trade => (
                      <tr key={trade.id} className="border-b hover:bg-muted/50">
                        <td className="p-2">{trade.id}</td>
                        <td className="p-2">
                          <Badge variant={trade.direction === 'long' ? 'default' : 'secondary'}>
                            {trade.direction.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="text-right p-2">${trade.entryPrice.toFixed(2)}</td>
                        <td className="text-right p-2">${trade.exitPrice.toFixed(2)}</td>
                        <td className={`text-right p-2 font-medium ${trade.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          ${trade.pnl.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Returns</CardTitle>
              <CardDescription>Performance breakdown by month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={currentResult.monthlyReturns}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} />
                    <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 10 }} tickLine={false} width={40} />
                    <Tooltip 
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-background border rounded-lg p-2 shadow-lg">
                              <p className="text-sm font-medium">{data.month}</p>
                              <p className={`text-sm ${data.return >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                Return: {data.return >= 0 ? '+' : ''}{data.return.toFixed(1)}%
                              </p>
                              <p className="text-sm text-muted-foreground">Trades: {data.trades}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" />
                    <Bar dataKey="return" radius={[4, 4, 0, 0]}>
                      {currentResult.monthlyReturns.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.return >= 0 ? '#22c55e' : '#ef4444'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper Components
function MetricCard({ 
  title, 
  value, 
  subtitle, 
  status,
  icon 
}: { 
  title: string;
  value: string;
  subtitle?: string;
  status?: 'good' | 'warning' | 'bad';
  icon?: React.ReactNode;
}) {
  const statusColors = {
    good: 'text-green-500',
    warning: 'text-yellow-500',
    bad: 'text-red-500',
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">{title}</span>
          {icon && <span className="text-muted-foreground">{icon}</span>}
        </div>
        <div className={`text-lg font-bold ${status ? statusColors[status] : ''}`}>
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}

function StatRow({ label, value, positive, negative }: { label: string; value: string; positive?: boolean; negative?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`font-medium ${positive ? 'text-green-500' : negative ? 'text-red-500' : ''}`}>
        {value}
      </span>
    </div>
  );
}

export default BacktestResults;
