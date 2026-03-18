/**
 * Drawdown Chart Component
 * 
 * Displays drawdown analysis with depth and duration
 */

'use client';

import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  ReferenceLine,
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface DrawdownPeriod {
  startDate: string;
  endDate: string;
  depth: number;
  duration: number;
  recoveryDays: number;
  category: 'minor' | 'moderate' | 'severe';
}

// Generate demo drawdown data
function generateDrawdownData() {
  const data: Array<{ 
    date: string; 
    drawdown: number;
    inDrawdown: boolean;
  }> = [];
  
  let currentDrawdown = 0;
  const startDate = new Date('2025-01-01');
  
  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Random drawdown movement
    if (currentDrawdown === 0 && Math.random() < 0.1) {
      currentDrawdown = Math.random() * 10 + 2;
    } else if (currentDrawdown > 0) {
      if (Math.random() < 0.3) {
        currentDrawdown = Math.min(currentDrawdown + Math.random() * 3, 20);
      } else if (Math.random() < 0.5) {
        currentDrawdown = Math.max(currentDrawdown - Math.random() * 5, 0);
      }
    }
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      drawdown: Math.round(currentDrawdown * 100) / 100,
      inDrawdown: currentDrawdown > 0,
    });
  }
  
  return data;
}

// Generate drawdown periods
function generateDrawdownPeriods(): DrawdownPeriod[] {
  return [
    { startDate: 'Jan 15', endDate: 'Jan 22', depth: 8.2, duration: 7, recoveryDays: 4, category: 'minor' },
    { startDate: 'Feb 3', endDate: 'Feb 15', depth: 12.5, duration: 12, recoveryDays: 8, category: 'moderate' },
    { startDate: 'Feb 28', endDate: 'Mar 8', depth: 6.1, duration: 8, recoveryDays: 3, category: 'minor' },
    { startDate: 'Mar 12', endDate: 'Mar 18', depth: 15.3, duration: 6, recoveryDays: 0, category: 'severe' },
  ];
}

interface DrawdownChartProps {
  data?: Array<{ date: string; drawdown: number; inDrawdown: boolean }>;
  periods?: DrawdownPeriod[];
}

export function DrawdownChart({ data: propData, periods: propPeriods }: DrawdownChartProps) {
  const data = propData || useMemo(() => generateDrawdownData(), []);
  const periods = propPeriods || useMemo(() => generateDrawdownPeriods(), []);
  
  const categoryColors = {
    minor: 'bg-blue-500/20 text-blue-600 border-blue-500/30',
    moderate: 'bg-yellow-500/20 text-yellow-600 border-yellow-500/30',
    severe: 'bg-red-500/20 text-red-600 border-red-500/30',
  };
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Card className="bg-background/95 backdrop-blur border shadow-lg">
          <CardContent className="p-3">
            <p className="font-medium text-sm">{label}</p>
            <p className="text-sm text-red-500">
              Drawdown: -{payload[0].value.toFixed(2)}%
            </p>
          </CardContent>
        </Card>
      );
    }
    return null;
  };
  
  return (
    <div className="space-y-6">
      {/* Drawdown Over Time */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="drawdownGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            
            <XAxis 
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `-${v}%`}
              domain={[0, 'auto']}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            {/* Warning zones */}
            <ReferenceLine y={10} stroke="hsl(var(--yellow-500))" strokeDasharray="5 5" />
            <ReferenceLine y={20} stroke="hsl(var(--destructive))" strokeDasharray="5 5" />
            
            <Area
              type="monotone"
              dataKey="drawdown"
              stroke="hsl(var(--destructive))"
              strokeWidth={2}
              fill="url(#drawdownGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {/* Drawdown Periods Table */}
      <div>
        <h4 className="text-sm font-medium mb-3">Drawdown Periods</h4>
        <div className="space-y-2">
          {periods.map((period, i) => (
            <div 
              key={i}
              className="flex items-center justify-between p-3 rounded-lg border bg-muted/20"
            >
              <div className="flex items-center gap-4">
                <Badge className={categoryColors[period.category]}>
                  {period.category}
                </Badge>
                <div>
                  <div className="font-medium text-sm">
                    {period.startDate} - {period.endDate}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {period.duration} days in drawdown
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-medium text-red-500">
                  -{period.depth.toFixed(1)}%
                </div>
                {period.recoveryDays > 0 && (
                  <div className="text-xs text-muted-foreground">
                    {period.recoveryDays} days to recover
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Drawdown Stats */}
      <div className="grid grid-cols-4 gap-4 text-center">
        <div className="p-3 rounded-lg bg-muted/30">
          <div className="text-lg font-bold">4</div>
          <div className="text-xs text-muted-foreground">DD Periods</div>
        </div>
        <div className="p-3 rounded-lg bg-muted/30">
          <div className="text-lg font-bold text-red-500">-15.3%</div>
          <div className="text-xs text-muted-foreground">Max DD</div>
        </div>
        <div className="p-3 rounded-lg bg-muted/30">
          <div className="text-lg font-bold">8 days</div>
          <div className="text-xs text-muted-foreground">Avg Recovery</div>
        </div>
        <div className="p-3 rounded-lg bg-muted/30">
          <div className="text-lg font-bold">-6.8%</div>
          <div className="text-xs text-muted-foreground">Avg DD</div>
        </div>
      </div>
    </div>
  );
}

export default DrawdownChart;
