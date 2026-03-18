/**
 * Benchmark Comparison Chart
 * Compare strategy performance against buy-and-hold and other benchmarks
 */

'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';

interface BenchmarkPoint {
  date: string;
  strategy: number;
  benchmark: number;
  buyHold?: number;
}

interface BenchmarkComparisonProps {
  data?: BenchmarkPoint[];
  strategyName?: string;
  benchmarkName?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function BenchmarkComparison({ 
  data,
  strategyName = 'Strategy',
  benchmarkName = 'BTC/USDT'
}: BenchmarkComparisonProps) {
  const [normalized, setNormalized] = useState(true);

  const chartData = useMemo(() => {
    if (data) return data;
    
    // Generate demo data
    const baseStrategy = 10000;
    const baseBenchmark = 10000;
    const baseBuyHold = 10000;
    
    let strategyValue = baseStrategy;
    let benchmarkValue = baseBenchmark;
    let buyHoldValue = baseBuyHold;
    
    return MONTHS.map((month, index) => {
      // Strategy: more volatile, but generally better
      const strategyChange = (Math.random() - 0.35) * 0.08;
      strategyValue *= (1 + strategyChange);
      
      // Benchmark: market-like movement
      const benchmarkChange = (Math.random() - 0.45) * 0.1;
      benchmarkValue *= (1 + benchmarkChange);
      
      // Buy & Hold: less volatile
      const buyHoldChange = (Math.random() - 0.45) * 0.06;
      buyHoldValue *= (1 + buyHoldChange);
      
      return {
        date: month,
        strategy: normalized ? (strategyValue / baseStrategy) * 100 : strategyValue,
        benchmark: normalized ? (benchmarkValue / baseBenchmark) * 100 : benchmarkValue,
        buyHold: normalized ? (buyHoldValue / baseBuyHold) * 100 : buyHoldValue,
        strategyRaw: strategyValue,
        benchmarkRaw: benchmarkValue,
        buyHoldRaw: buyHoldValue,
      };
    });
  }, [data, normalized]);

  const performance = useMemo(() => {
    if (chartData.length < 2) return { strategy: 0, benchmark: 0, buyHold: 0, alpha: 0 };
    
    const last = chartData[chartData.length - 1];
    return {
      strategy: last.strategy - 100,
      benchmark: last.benchmark - 100,
      buyHold: last.buyHold - 100,
      alpha: last.strategy - last.benchmark,
    };
  }, [chartData]);

  const stats = useMemo(() => {
    // Calculate additional stats
    const strategyValues = chartData.map(d => d.strategy);
    const benchmarkValues = chartData.map(d => d.benchmark);
    
    // Correlation
    const meanStrategy = strategyValues.reduce((a, b) => a + b, 0) / strategyValues.length;
    const meanBenchmark = benchmarkValues.reduce((a, b) => a + b, 0) / benchmarkValues.length;
    
    let numerator = 0;
    let denomStrategy = 0;
    let denomBenchmark = 0;
    
    for (let i = 0; i < strategyValues.length; i++) {
      const sDiff = strategyValues[i] - meanStrategy;
      const bDiff = benchmarkValues[i] - meanBenchmark;
      numerator += sDiff * bDiff;
      denomStrategy += sDiff * sDiff;
      denomBenchmark += bDiff * bDiff;
    }
    
    const correlation = numerator / Math.sqrt(denomStrategy * denomBenchmark);
    
    // Max drawdown for strategy
    let maxDD = 0;
    let peak = strategyValues[0];
    for (const val of strategyValues) {
      if (val > peak) peak = val;
      const dd = ((peak - val) / peak) * 100;
      if (dd > maxDD) maxDD = dd;
    }
    
    return {
      correlation,
      maxDrawdown: maxDD,
      sharpeEstimate: performance.strategy / maxDD, // Simplified Sharpe estimate
    };
  }, [chartData, performance]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant={performance.strategy >= 0 ? 'default' : 'destructive'}>
            {performance.strategy >= 0 ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            Strategy: {performance.strategy >= 0 ? '+' : ''}{performance.strategy.toFixed(1)}%
          </Badge>
          <Badge variant="outline">
            {benchmarkName}: {performance.benchmark >= 0 ? '+' : ''}{performance.benchmark.toFixed(1)}%
          </Badge>
          <Badge variant="secondary" className="text-green-500">
            α: {performance.alpha >= 0 ? '+' : ''}{performance.alpha.toFixed(1)}%
          </Badge>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setNormalized(!normalized)}
          className="gap-1"
        >
          <ArrowUpDown className="h-3 w-3" />
          {normalized ? 'Normalized' : 'Absolute'}
        </Button>
      </div>

      {/* Chart */}
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 11 }}
              tickLine={false}
            />
            <YAxis 
              tickFormatter={(v) => normalized ? `${v}%` : `$${(v/1000).toFixed(0)}K`}
              tick={{ fontSize: 11 }}
              tickLine={false}
              width={60}
              domain={['auto', 'auto']}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-background border rounded-lg p-3 shadow-lg">
                      <p className="font-medium mb-2">{label}</p>
                      {payload.map((entry: { name?: string; value?: number; color?: string }, index: number) => (
                        <p key={index} className="text-sm" style={{ color: entry.color }}>
                          {entry.name}: {normalized 
                            ? `${(entry.value ?? 0).toFixed(1)}%` 
                            : `$${((entry.value ?? 0)/1000).toFixed(2)}K`}
                        </p>
                      ))}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend />
            <ReferenceLine y={100} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" opacity={0.5} />
            <Line 
              type="monotone" 
              dataKey="strategy" 
              name={strategyName}
              stroke="#22c55e" 
              strokeWidth={2}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="benchmark" 
              name={benchmarkName}
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="buyHold" 
              name="Buy & Hold"
              stroke="#f59e0b" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
        <div className="text-center">
          <p className="text-xs text-muted-foreground">Correlation</p>
          <p className="text-lg font-medium">{(stats.correlation * 100).toFixed(1)}%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground">Max Drawdown</p>
          <p className="text-lg font-medium text-red-500">-{stats.maxDrawdown.toFixed(1)}%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground">Return/DD Ratio</p>
          <p className="text-lg font-medium">{stats.sharpeEstimate.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default BenchmarkComparison;
