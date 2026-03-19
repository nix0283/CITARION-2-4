/**
 * Performance by Time Chart
 * Shows win rate and PnL by day of week and hour
 */

'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';

interface PerformanceData {
  label: string;
  winRate: number;
  pnl: number;
  trades: number;
}

interface PerformanceByTimeProps {
  data?: PerformanceData[];
  type?: 'day' | 'hour';
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`);

export function PerformanceByTime({ data, type = 'day' }: PerformanceByTimeProps) {
  const chartData = useMemo(() => {
    if (data) return data;
    
    // Generate demo data
    if (type === 'day') {
      return DAYS.map((day, index) => ({
        label: day,
        winRate: 50 + Math.random() * 30 - (index === 5 || index === 6 ? 10 : 0),
        pnl: (Math.random() - 0.3) * 500,
        trades: Math.floor(10 + Math.random() * 30),
      }));
    } else {
      return HOURS.filter((_, i) => i >= 8 && i <= 20).map((hour) => ({
        label: hour,
        winRate: 45 + Math.random() * 35,
        pnl: (Math.random() - 0.4) * 200,
        trades: Math.floor(2 + Math.random() * 10),
      }));
    }
  }, [data, type]);

  const maxPnl = Math.max(...chartData.map(d => Math.abs(d.pnl)));
  const colorDomain = maxPnl > 0 ? [-maxPnl, maxPnl] : [-100, 100];

  const getBarColor = (pnl: number) => {
    if (pnl >= 0) return '#22c55e'; // green
    return '#ef4444'; // red
  };

  return (
    <div className="space-y-4">
      {/* PnL Bar Chart */}
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis 
              dataKey="label" 
              tick={{ fontSize: 10 }}
              tickLine={false}
            />
            <YAxis 
              tickFormatter={(v) => `$${v}`}
              tick={{ fontSize: 10 }}
              tickLine={false}
              width={50}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload as PerformanceData;
                  return (
                    <div className="bg-background border rounded-lg p-2 shadow-lg">
                      <p className="font-medium">{d.label}</p>
                      <p className="text-sm text-muted-foreground">
                        PnL: <span className={d.pnl >= 0 ? 'text-green-500' : 'text-red-500'}>
                          ${d.pnl.toFixed(2)}
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Win Rate: {d.winRate.toFixed(1)}%
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Trades: {d.trades}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" opacity={0.5} />
            <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.pnl)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Win Rate Bar Chart */}
      <div className="h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis 
              dataKey="label" 
              tick={{ fontSize: 10 }}
              tickLine={false}
            />
            <YAxis 
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 10 }}
              tickLine={false}
              width={50}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload as PerformanceData;
                  return (
                    <div className="bg-background border rounded-lg p-2 shadow-lg">
                      <p className="font-medium">{d.label}</p>
                      <p className="text-sm text-muted-foreground">
                        Win Rate: {d.winRate.toFixed(1)}%
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Trades: {d.trades}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={50} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" opacity={0.5} />
            <Bar dataKey="winRate" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span>Profit</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span>Loss</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500" />
          <span>Win Rate</span>
        </div>
      </div>
    </div>
  );
}

export default PerformanceByTime;
