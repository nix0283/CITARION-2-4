/**
 * Equity Curve Chart Component
 * 
 * Displays account equity over time with drawdown overlay
 */

'use client';

import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  ReferenceLine,
  Legend,
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface EquityPoint {
  timestamp: string;
  date: string;
  equity: number;
  balance: number;
  drawdown: number;
  drawdownPercent: number;
  pnl: number;
}

// Demo data generator
function generateEquityData(): EquityPoint[] {
  const data: EquityPoint[] = [];
  let equity = 10000;
  const startDate = new Date('2025-01-01');
  
  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Random daily return between -3% and +4%
    const dailyReturn = (Math.random() - 0.4) * 0.07;
    equity = equity * (1 + dailyReturn);
    
    const peak = Math.max(...data.map(d => d.equity), equity);
    const drawdown = peak - equity;
    const drawdownPercent = (drawdown / peak) * 100;
    
    data.push({
      timestamp: date.toISOString(),
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      equity: Math.round(equity * 100) / 100,
      balance: Math.round(equity * 100) / 100,
      drawdown: Math.round(drawdown * 100) / 100,
      drawdownPercent: Math.round(drawdownPercent * 100) / 100,
      pnl: Math.round(equity * dailyReturn * 100) / 100,
    });
  }
  
  return data;
}

interface EquityCurveChartProps {
  data?: EquityPoint[];
  benchmarkData?: { date: string; value: number }[];
  showDrawdown?: boolean;
  height?: number;
}

export function EquityCurveChart({ 
  data: propData, 
  benchmarkData,
  showDrawdown = true,
  height = 350 
}: EquityCurveChartProps) {
  const data = propData || useMemo(() => generateEquityData(), []);
  
  // Calculate stats
  const startEquity = data[0]?.equity || 10000;
  const endEquity = data[data.length - 1]?.equity || 10000;
  const totalReturn = ((endEquity - startEquity) / startEquity) * 100;
  const maxEquity = Math.max(...data.map(d => d.equity));
  const maxDrawdown = Math.max(...data.map(d => d.drawdownPercent));
  const avgDrawdown = data.reduce((sum, d) => sum + d.drawdownPercent, 0) / data.length;
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <Card className="bg-background/95 backdrop-blur border shadow-lg">
          <CardContent className="p-3 space-y-2">
            <p className="font-medium text-sm">{point.date}</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <span className="text-muted-foreground">Equity:</span>
              <span className="font-medium">${point.equity.toLocaleString()}</span>
              <span className="text-muted-foreground">Drawdown:</span>
              <span className={point.drawdownPercent > 5 ? 'text-red-500' : ''}>
                -{point.drawdownPercent.toFixed(2)}%
              </span>
            </div>
          </CardContent>
        </Card>
      );
    }
    return null;
  };
  
  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Total Return:</span>
          <Badge variant={totalReturn >= 0 ? 'default' : 'destructive'} className="font-mono">
            {totalReturn >= 0 ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            {totalReturn >= 0 ? '+' : ''}{totalReturn.toFixed(2)}%
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Max DD:</span>
          <Badge variant="outline" className="font-mono">
            -{maxDrawdown.toFixed(2)}%
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Avg DD:</span>
          <span className="font-mono text-sm">-{avgDrawdown.toFixed(2)}%</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Peak:</span>
          <span className="font-mono text-sm">${maxEquity.toLocaleString()}</span>
        </div>
      </div>
      
      {/* Chart */}
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="drawdownGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            
            <XAxis 
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            
            <YAxis 
              yAxisId="equity"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
              domain={['auto', 'auto']}
            />
            
            {showDrawdown && (
              <YAxis 
                yAxisId="drawdown"
                orientation="right"
                stroke="hsl(var(--destructive))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `-${value}%`}
                domain={[0, 'auto']}
              />
            )}
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
              verticalAlign="top"
              height={36}
              iconType="line"
            />
            
            {/* Equity Area */}
            <Area
              yAxisId="equity"
              type="monotone"
              dataKey="equity"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#equityGradient)"
              name="Equity"
            />
            
            {/* Drawdown Area */}
            {showDrawdown && (
              <Area
                yAxisId="drawdown"
                type="monotone"
                dataKey="drawdownPercent"
                stroke="hsl(var(--destructive))"
                strokeWidth={1.5}
                fill="url(#drawdownGradient)"
                name="Drawdown %"
              />
            )}
            
            {/* Start Line */}
            <ReferenceLine 
              yAxisId="equity"
              y={startEquity}
              stroke="hsl(var(--muted-foreground))"
              strokeDasharray="5 5"
              opacity={0.5}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default EquityCurveChart;
