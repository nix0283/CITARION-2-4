/**
 * Trade Distribution Chart Component
 * 
 * Displays PnL distribution histogram and win/loss breakdown
 */

'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';

// Generate demo trade data
function generateTradeData() {
  const trades: { pnl: number; duration: number; dayOfWeek: string }[] = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  for (let i = 0; i < 156; i++) {
    const isWin = Math.random() < 0.68;
    const pnl = isWin
      ? Math.random() * 500 + 50  // Win: $50-$550
      : -(Math.random() * 200 + 20); // Loss: -$20 to -$220
    
    trades.push({
      pnl: Math.round(pnl * 100) / 100,
      duration: Math.round(Math.random() * 240 + 5), // 5-245 minutes
      dayOfWeek: days[Math.floor(Math.random() * 7)],
    });
  }
  
  return trades;
}

interface TradeDistributionProps {
  trades?: Array<{ pnl: number; duration: number; dayOfWeek: string }>;
}

export function TradeDistribution({ trades: propTrades }: TradeDistributionProps) {
  const trades = propTrades || useMemo(() => generateTradeData(), []);
  
  // Calculate distribution buckets
  const pnlBuckets = useMemo(() => {
    const buckets: Record<string, { range: string; count: number; type: 'win' | 'loss' }> = {};
    
    trades.forEach(trade => {
      const roundedPnl = Math.round(trade.pnl / 50) * 50;
      const key = `${roundedPnl}-${roundedPnl + 50}`;
      
      if (!buckets[key]) {
        buckets[key] = {
          range: `$${roundedPnl}`,
          count: 0,
          type: trade.pnl >= 0 ? 'win' : 'loss',
        };
      }
      buckets[key].count++;
    });
    
    return Object.values(buckets).sort((a, b) => 
      parseInt(a.range.replace('$', '')) - parseInt(b.range.replace('$', ''))
    );
  }, [trades]);
  
  // Win/Loss stats
  const wins = trades.filter(t => t.pnl >= 0);
  const losses = trades.filter(t => t.pnl < 0);
  
  const pieData = [
    { name: 'Wins', value: wins.length, color: 'hsl(var(--primary))' },
    { name: 'Losses', value: losses.length, color: 'hsl(var(--destructive))' },
  ];
  
  // Day of week performance
  const dayStats = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => {
      const dayTrades = trades.filter(t => t.dayOfWeek === day);
      const dayWins = dayTrades.filter(t => t.pnl >= 0);
      const totalPnl = dayTrades.reduce((sum, t) => sum + t.pnl, 0);
      
      return {
        day,
        trades: dayTrades.length,
        winRate: dayTrades.length > 0 ? (dayWins.length / dayTrades.length) * 100 : 0,
        pnl: totalPnl,
      };
    });
  }, [trades]);

  return (
    <div className="space-y-6">
      {/* Win/Loss Pie */}
      <div className="flex items-center justify-center">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend 
                verticalAlign="bottom"
                formatter={(value, entry: any) => (
                  <span className="text-sm">
                    {value}: {entry.payload.value} ({((entry.payload.value / trades.length) * 100).toFixed(1)}%)
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Day of Week Performance */}
      <div>
        <h4 className="text-sm font-medium mb-3">Performance by Day</h4>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dayStats} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="day" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip 
                formatter={(value: number, name: string) => [
                  name === 'pnl' ? `$${value.toFixed(0)}` : `${value.toFixed(1)}%`,
                  name === 'pnl' ? 'PnL' : 'Win Rate'
                ]}
                labelFormatter={(label) => `Day: ${label}`}
              />
              <Bar 
                dataKey="pnl" 
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <div className="text-muted-foreground">Best Trade</div>
          <div className="font-medium text-green-500">
            +${Math.max(...trades.map(t => t.pnl)).toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Worst Trade</div>
          <div className="font-medium text-red-500">
            ${Math.min(...trades.map(t => t.pnl)).toFixed(2)}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Avg Duration</div>
          <div className="font-medium">
            {(trades.reduce((s, t) => s + t.duration, 0) / trades.length / 60).toFixed(1)}h
          </div>
        </div>
      </div>
    </div>
  );
}

export default TradeDistribution;
