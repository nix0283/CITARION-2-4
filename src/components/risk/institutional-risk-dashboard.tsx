'use client';

/**
 * CITARION Trading Platform - Institutional Risk Dashboard
 * 
 * Comprehensive risk dashboard UI for institutional traders showing:
 * - Portfolio Risk Overview
 * - Per-Bot Risk Cards
 * - Timeframe Risk Analysis
 * - Order Flow Integration
 * - Risk Alerts
 * - Execution Quality Metrics
 * 
 * @module risk/institutional-risk-dashboard
 * @created 2025-01
 */

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  AlertTriangle, 
  Shield, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Activity, 
  BarChart3, 
  Target, 
  Zap, 
  Layers,
  Bot,
  DollarSign,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Circle,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Info,
  RefreshCw,
  Radio,
  Ban,
  Gauge,
  PieChart,
  LineChart,
  Crown,
  Minus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Timeframe } from '@/lib/trading/types/timeframe';

// =============================================================================
// TYPES
// =============================================================================

export interface PortfolioRiskOverview {
  totalExposure: number;
  maxExposure: number;
  currentDrawdown: number;
  maxDrawdown: number;
  dailyPnL: number;
  weeklyPnL: number;
  monthlyPnL: number;
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  var95: number;
  expectedShortfall: number;
  sharpeRatio: number;
  sortinoRatio: number;
  peakValue: number;
  currentValue: number;
}

export interface BotRiskCard {
  id: string;
  name: string;
  type: string;
  symbol: string;
  status: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR';
  positionSize: number;
  maxPositionSize: number;
  leverage: number;
  maxLeverage: number;
  stopLossDistance: number;
  stopLossPercent: number;
  mtfAligned: boolean;
  mtfScore: number;
  timeframe: Timeframe;
  mtfTimeframes: Timeframe[];
  pnl: number;
  pnlPercent: number;
  riskScore: number;
  alerts: BotRiskAlert[];
}

export interface BotRiskAlert {
  type: 'WARNING' | 'CRITICAL' | 'INFO';
  message: string;
}

export interface TimeframeRiskData {
  timeframe: Timeframe;
  maxPositionSize: number;
  maxLeverage: number;
  defaultStopLoss: number;
  recommendedPositionSize: number;
  currentExposure: number;
  riskLimit: number;
  usagePercent: number;
  mtfRequired: boolean;
  mtfThreshold: number;
}

export interface MTFConfirmation {
  timeframe: Timeframe;
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  aligned: boolean;
  weight: number;
  trend: string;
}

export interface OrderFlowData {
  vpinToxicity: number;
  toxicityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  bidLiquidity: number;
  askLiquidity: number;
  imbalance: number;
  marketCondition: 'TRENDING_UP' | 'TRENDING_DOWN' | 'RANGING' | 'VOLATILE';
  aggressiveBuyVolume: number;
  aggressiveSellVolume: number;
  tradeIntensity: number;
  spreadBps: number;
  recommendation: string;
}

export interface NewsEvent {
  id: string;
  name: string;
  currency: string;
  impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  scheduledTime: Date;
  isReleased: boolean;
}

export interface RiskAlertData {
  id: string;
  type: 'WARNING' | 'CRITICAL' | 'INFO';
  message: string;
  timestamp: Date;
  acknowledged: boolean;
  source: string;
}

export interface CircuitBreakerStatus {
  isActive: boolean;
  triggeredAt: Date | null;
  reason: string | null;
  botsStopped: number;
  autoRecoveryEnabled: boolean;
  recoveryScheduledAt: Date | null;
}

export interface ExecutionQualityMetrics {
  avgSlippageBps: number;
  fillRate: number;
  avgLatencyMs: number;
  priceImprovementBps: number;
  totalTrades: number;
  partialFills: number;
  rejectedOrders: number;
  benchmarkComparison: {
    slippageVsBenchmark: number;
    latencyVsBenchmark: number;
    fillRateVsBenchmark: number;
  };
}

export interface PositionData {
  symbol: string;
  side: 'LONG' | 'SHORT';
  size: number;
  value: number;
  pnl: number;
  pnlPercent: number;
  leverage: number;
  timeframe: Timeframe;
  entryPrice: number;
  currentPrice: number;
  liquidationPrice: number | null;
}

export interface DashboardData {
  portfolio: PortfolioRiskOverview;
  bots: BotRiskCard[];
  timeframeRisks: TimeframeRiskData[];
  orderFlow: OrderFlowData;
  newsEvents: NewsEvent[];
  alerts: RiskAlertData[];
  circuitBreaker: CircuitBreakerStatus;
  executionMetrics: ExecutionQualityMetrics;
  positions: PositionData[];
  newsBlackoutActive: boolean;
  lastUpdate: Date;
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

function getRiskScoreColor(score: number): string {
  if (score >= 70) return 'text-red-500';
  if (score >= 40) return 'text-yellow-500';
  return 'text-green-500';
}

function getRiskLevelBadge(level: string): { variant: 'default' | 'destructive' | 'outline' | 'secondary'; className: string } {
  switch (level) {
    case 'CRITICAL':
      return { variant: 'destructive', className: 'bg-red-500/10 text-red-500 border-red-500/30' };
    case 'HIGH':
      return { variant: 'default', className: 'bg-orange-500/10 text-orange-500 border-orange-500/30' };
    case 'MEDIUM':
      return { variant: 'default', className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' };
    default:
      return { variant: 'secondary', className: 'bg-green-500/10 text-green-500 border-green-500/30' };
  }
}

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return `$${value.toFixed(2)}`;
}

function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

// =============================================================================
// RISK SCORE GAUGE COMPONENT
// =============================================================================

export function RiskScoreGauge({ 
  score, 
  size = 'md',
  showLabel = true 
}: { 
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}) {
  const radius = size === 'sm' ? 40 : size === 'md' ? 60 : 80;
  const strokeWidth = size === 'sm' ? 6 : size === 'md' ? 8 : 10;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 70) return '#ef4444'; // red
    if (score >= 40) return '#eab308'; // yellow
    return '#22c55e'; // green
  };

  const fontSize = size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : 'text-4xl';

  return (
    <div className="flex flex-col items-center">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-90"
      >
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="text-muted"
        />
        <circle
          stroke={getColor()}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-in-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className={cn(fontSize, 'font-bold', getRiskScoreColor(score))}>
          {score}
        </span>
        {showLabel && <span className="text-xs text-muted-foreground">Risk Score</span>}
      </div>
    </div>
  );
}

// =============================================================================
// DRAWDOWN TRACKER COMPONENT
// =============================================================================

export function DrawdownTracker({ 
  current, 
  max, 
  limit 
}: { 
  current: number; 
  max: number; 
  limit: number;
}) {
  const percentOfLimit = (current / limit) * 100;
  const isWarning = percentOfLimit >= 80;
  const isCritical = percentOfLimit >= 100;

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Current Drawdown</span>
        <span className={cn(
          'font-medium',
          isCritical ? 'text-red-500' : isWarning ? 'text-yellow-500' : 'text-foreground'
        )}>
          {current.toFixed(2)}%
        </span>
      </div>
      <div className="relative">
        <Progress 
          value={Math.min(percentOfLimit, 100)} 
          className={cn(
            'h-3',
            isCritical && '[&>div]:bg-red-500',
            isWarning && !isCritical && '[&>div]:bg-yellow-500'
          )}
        />
        {/* Warning threshold marker */}
        <div 
          className="absolute top-0 h-3 w-0.5 bg-yellow-500/50"
          style={{ left: '80%' }}
        />
        {/* Limit marker */}
        <div 
          className="absolute top-0 h-3 w-0.5 bg-red-500/50"
          style={{ left: '100%' }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Max: {max.toFixed(2)}%</span>
        <span>Limit: {limit}%</span>
      </div>
    </div>
  );
}

// =============================================================================
// POSITION EXPOSURE COMPONENT
// =============================================================================

export function PositionExposure({
  positions,
  maxVisible = 10
}: {
  positions: PositionData[];
  maxVisible?: number;
}) {
  const [showAll, setShowAll] = useState(false);
  const visiblePositions = showAll ? positions : positions.slice(0, maxVisible);
  const totalExposure = positions.reduce((sum, p) => sum + p.value, 0);
  const totalPnL = positions.reduce((sum, p) => sum + p.pnl, 0);

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-secondary/50">
        <div className="text-center">
          <div className="text-sm text-muted-foreground">Total Positions</div>
          <div className="text-2xl font-bold">{positions.length}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-muted-foreground">Total Exposure</div>
          <div className="text-2xl font-bold">{formatCurrency(totalExposure)}</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-muted-foreground">Total P&L</div>
          <div className={cn(
            'text-2xl font-bold',
            totalPnL >= 0 ? 'text-green-500' : 'text-red-500'
          )}>
            {formatCurrency(totalPnL)}
          </div>
        </div>
      </div>

      {/* Positions Table */}
      <ScrollArea className="h-[300px]">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-background">
            <tr className="border-b">
              <th className="text-left p-2">Symbol</th>
              <th className="text-left p-2">Side</th>
              <th className="text-right p-2">Size</th>
              <th className="text-right p-2">Value</th>
              <th className="text-right p-2">P&L</th>
              <th className="text-right p-2">Lev</th>
              <th className="text-center p-2">TF</th>
            </tr>
          </thead>
          <tbody>
            {visiblePositions.map((pos, i) => (
              <tr key={i} className="border-b hover:bg-secondary/30">
                <td className="p-2 font-medium font-mono">{pos.symbol}</td>
                <td className="p-2">
                  <Badge variant={pos.side === 'LONG' ? 'default' : 'destructive'} className="text-xs">
                    {pos.side}
                  </Badge>
                </td>
                <td className="p-2 text-right font-mono">{pos.size.toFixed(4)}</td>
                <td className="p-2 text-right font-mono">{formatCurrency(pos.value)}</td>
                <td className={cn(
                  'p-2 text-right font-mono',
                  pos.pnl >= 0 ? 'text-green-500' : 'text-red-500'
                )}>
                  {formatCurrency(pos.pnl)}
                  <span className="text-xs ml-1">
                    ({formatPercent(pos.pnlPercent)})
                  </span>
                </td>
                <td className="p-2 text-center">
                  <Badge variant="outline" className="text-xs">
                    {pos.leverage}x
                  </Badge>
                </td>
                <td className="p-2 text-center">
                  <Badge variant="secondary" className="text-xs font-mono">
                    {pos.timeframe}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>

      {positions.length > maxVisible && (
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show Less' : `Show ${positions.length - maxVisible} More`}
        </Button>
      )}
    </div>
  );
}

// =============================================================================
// MTF ALIGNMENT STATUS COMPONENT
// =============================================================================

export function MTFAlignmentStatus({
  mainTf,
  mtfConfirmations
}: {
  mainTf: Timeframe;
  mtfConfirmations: MTFConfirmation[];
}) {
  const alignedCount = mtfConfirmations.filter(c => c.aligned).length;
  const totalCount = mtfConfirmations.length;
  const alignmentScore = totalCount > 0 ? (alignedCount / totalCount) * 100 : 0;
  const overallAligned = alignmentScore >= 70;

  const getDirectionIcon = (direction: string) => {
    switch (direction) {
      case 'BULLISH':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'BEARISH':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">MTF Alignment</span>
        </div>
        <Badge 
          variant={overallAligned ? 'default' : 'secondary'}
          className={overallAligned ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}
        >
          {alignedCount}/{totalCount} Aligned
        </Badge>
      </div>

      {/* Alignment Score */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Alignment Score</span>
          <span className={cn(
            'font-medium',
            alignmentScore >= 70 ? 'text-green-500' : 
            alignmentScore >= 50 ? 'text-yellow-500' : 'text-red-500'
          )}>
            {alignmentScore.toFixed(0)}%
          </span>
        </div>
        <Progress value={alignmentScore} className="h-2" />
      </div>

      {/* Individual TF Confirmations */}
      <div className="space-y-2">
        {mtfConfirmations.map((conf, i) => (
          <div 
            key={i}
            className={cn(
              'flex items-center justify-between p-2 rounded-lg text-sm',
              conf.aligned ? 'bg-green-500/5' : 'bg-red-500/5'
            )}
          >
            <div className="flex items-center gap-2">
              {getDirectionIcon(conf.direction)}
              <Badge variant="outline" className="font-mono text-xs">
                {conf.timeframe}
              </Badge>
              <span className="text-muted-foreground">{conf.trend}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {(conf.weight * 100).toFixed(0)}%
              </span>
              {conf.aligned ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// NEWS BLACKOUT INDICATOR COMPONENT
// =============================================================================

export function NewsBlackoutIndicator({
  active,
  events,
  blackoutMinutes
}: {
  active: boolean;
  events: NewsEvent[];
  blackoutMinutes: number;
}) {
  const upcomingEvents = events
    .filter(e => !e.isReleased && new Date(e.scheduledTime) > new Date())
    .sort((a, b) => new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime())
    .slice(0, 5);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'EXTREME':
        return 'bg-red-500';
      case 'HIGH':
        return 'bg-orange-500';
      case 'MEDIUM':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatEventTime = (date: Date) => {
    const now = new Date();
    const eventTime = new Date(date);
    const diffMs = eventTime.getTime() - now.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 60) {
      return `in ${diffMins}m`;
    }
    return eventTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Card className={cn(
      'border-2',
      active ? 'border-red-500/50 bg-red-500/5' : 'border-border'
    )}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Ban className={cn('h-4 w-4', active ? 'text-red-500' : 'text-muted-foreground')} />
            News Blackout
          </CardTitle>
          <Badge 
            variant={active ? 'destructive' : 'secondary'}
            className={active ? 'animate-pulse' : ''}
          >
            {active ? 'ACTIVE' : 'INACTIVE'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {active ? (
          <Alert variant="destructive" className="mb-3">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Trading Restricted</AlertTitle>
            <AlertDescription>
              {blackoutMinutes} minute blackout window around high-impact events.
            </AlertDescription>
          </Alert>
        ) : null}

        <div className="space-y-2">
          <div className="text-sm text-muted-foreground">Upcoming Events</div>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-2">
              {upcomingEvents.map((event, i) => (
                <div 
                  key={i}
                  className="flex items-center justify-between p-2 rounded-lg bg-secondary/50 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div className={cn('w-2 h-2 rounded-full', getImpactColor(event.impact))} />
                    <span className="font-medium">{event.name}</span>
                    <Badge variant="outline" className="text-xs">{event.currency}</Badge>
                  </div>
                  <span className="text-muted-foreground font-mono">
                    {formatEventTime(event.scheduledTime)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground italic">
              No upcoming high-impact events
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// =============================================================================
// EXECUTION QUALITY METRICS COMPONENT
// =============================================================================

export function ExecutionQualityMetrics({
  metrics
}: {
  metrics: ExecutionQualityMetrics;
}) {
  const getBenchmarkColor = (vsBenchmark: number) => {
    if (vsBenchmark > 0) return 'text-green-500';
    if (vsBenchmark < 0) return 'text-red-500';
    return 'text-muted-foreground';
  };

  return (
    <div className="space-y-4">
      {/* Main Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Avg Slippage</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Average price slippage in basis points</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-xl font-bold">{metrics.avgSlippageBps.toFixed(2)} bps</div>
            <div className={cn(
              'text-xs flex items-center gap-1',
              getBenchmarkColor(-metrics.benchmarkComparison.slippageVsBenchmark)
            )}>
              {metrics.benchmarkComparison.slippageVsBenchmark > 0 ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {Math.abs(metrics.benchmarkComparison.slippageVsBenchmark).toFixed(1)} bps vs benchmark
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Fill Rate</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Percentage of orders fully filled</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-xl font-bold">{(metrics.fillRate * 100).toFixed(1)}%</div>
            <div className={cn(
              'text-xs flex items-center gap-1',
              getBenchmarkColor(metrics.benchmarkComparison.fillRateVsBenchmark)
            )}>
              {metrics.benchmarkComparison.fillRateVsBenchmark > 0 ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {Math.abs(metrics.benchmarkComparison.fillRateVsBenchmark).toFixed(1)}% vs benchmark
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Avg Latency</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Average order execution latency</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-xl font-bold">{metrics.avgLatencyMs.toFixed(0)} ms</div>
            <div className={cn(
              'text-xs flex items-center gap-1',
              getBenchmarkColor(-metrics.benchmarkComparison.latencyVsBenchmark)
            )}>
              {metrics.benchmarkComparison.latencyVsBenchmark > 0 ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {Math.abs(metrics.benchmarkComparison.latencyVsBenchmark).toFixed(0)} ms vs benchmark
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Price Improvement</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Average price improvement vs mid-price</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="text-xl font-bold text-green-500">
              +{metrics.priceImprovementBps.toFixed(2)} bps
            </div>
            <div className="text-xs text-muted-foreground">Better than expected</div>
          </CardContent>
        </Card>
      </div>

      {/* Trade Statistics */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">{metrics.totalTrades}</div>
              <div className="text-xs text-muted-foreground">Total Trades</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-500">{metrics.partialFills}</div>
              <div className="text-xs text-muted-foreground">Partial Fills</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-500">{metrics.rejectedOrders}</div>
              <div className="text-xs text-muted-foreground">Rejected</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-500">
                {((metrics.totalTrades - metrics.rejectedOrders) / Math.max(metrics.totalTrades, 1) * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// =============================================================================
// RISK ALERTS COMPONENT
// =============================================================================

export function RiskAlerts({
  alerts,
  onAcknowledge
}: {
  alerts: RiskAlertData[];
  onAcknowledge?: (alertId: string) => void;
}) {
  const sortedAlerts = [...alerts].sort((a, b) => {
    // Sort by type (CRITICAL > WARNING > INFO) then by timestamp
    const typeOrder = { CRITICAL: 0, WARNING: 1, INFO: 2 };
    const typeDiff = typeOrder[a.type] - typeOrder[b.type];
    if (typeDiff !== 0) return typeDiff;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'CRITICAL':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'WARNING':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'CRITICAL':
        return 'bg-red-500/10 border-red-500/30';
      case 'WARNING':
        return 'bg-yellow-500/10 border-yellow-500/30';
      default:
        return 'bg-blue-500/10 border-blue-500/30';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const alertTime = new Date(date);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.round(diffMins / 60)}h ago`;
    return alertTime.toLocaleDateString();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Risk Alerts
        </h3>
        {alerts.filter(a => !a.acknowledged).length > 0 && (
          <Badge variant="destructive">
            {alerts.filter(a => !a.acknowledged).length} Unacknowledged
          </Badge>
        )}
      </div>

      <ScrollArea className="h-[300px]">
        <div className="space-y-2 pr-4">
          {sortedAlerts.length > 0 ? (
            sortedAlerts.map((alert) => (
              <div
                key={alert.id}
                className={cn(
                  'p-3 rounded-lg border flex items-start justify-between gap-3',
                  getAlertStyles(alert.type),
                  alert.acknowledged && 'opacity-50'
                )}
              >
                <div className="flex items-start gap-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <div className="font-medium text-sm">{alert.message}</div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span>{alert.source}</span>
                      <span>•</span>
                      <span>{formatTime(alert.timestamp)}</span>
                    </div>
                  </div>
                </div>
                {!alert.acknowledged && onAcknowledge && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onAcknowledge(alert.id)}
                    className="shrink-0"
                  >
                    Ack
                  </Button>
                )}
              </div>
            ))
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <p>No active alerts</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

// =============================================================================
// TIMEFRAME RISK SUMMARY COMPONENT
// =============================================================================

export function TimeframeRiskSummary({
  config
}: {
  config: TimeframeRiskData;
}) {
  const usageColor = config.usagePercent >= 90 
    ? 'text-red-500' 
    : config.usagePercent >= 70 
      ? 'text-yellow-500' 
      : 'text-green-500';

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-mono">{config.timeframe}</CardTitle>
          <Badge variant="outline" className={cn(usageColor)}>
            {config.usagePercent.toFixed(0)}% Used
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Progress value={config.usagePercent} className="h-2" />
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <div className="text-muted-foreground">Max Position</div>
            <div className="font-medium">{formatCurrency(config.maxPositionSize)}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Current Exposure</div>
            <div className="font-medium">{formatCurrency(config.currentExposure)}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Max Leverage</div>
            <div className="font-medium">{config.maxLeverage}x</div>
          </div>
          <div>
            <div className="text-muted-foreground">Default Stop</div>
            <div className="font-medium">{config.defaultStopLoss.toFixed(1)}%</div>
          </div>
        </div>

        {config.mtfRequired && (
          <div className="flex items-center gap-2 text-sm">
            <Layers className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">MTF Required</span>
            <Badge variant="secondary" className="text-xs">
              {(config.mtfThreshold * 100).toFixed(0)}% threshold
            </Badge>
          </div>
        )}

        <div className="pt-2 border-t">
          <div className="text-sm text-muted-foreground">Recommended Position Size</div>
          <div className="text-lg font-bold text-primary">
            {formatCurrency(config.recommendedPositionSize)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// =============================================================================
// ORDER FLOW INTEGRATION COMPONENT
// =============================================================================

export function OrderFlowIntegration({
  data
}: {
  data: OrderFlowData;
}) {
  const getToxicityColor = (level: string) => {
    switch (level) {
      case 'EXTREME':
        return 'text-red-500';
      case 'HIGH':
        return 'text-orange-500';
      case 'MEDIUM':
        return 'text-yellow-500';
      default:
        return 'text-green-500';
    }
  };

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'TRENDING_UP':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'TRENDING_DOWN':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      case 'VOLATILE':
        return <Activity className="h-4 w-4 text-yellow-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const imbalancePercent = (data.imbalance + 1) / 2 * 100; // -1 to 1 -> 0 to 100

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Activity className="h-4 w-4" />
          Order Flow Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* VPIN Toxicity Gauge */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-primary" />
            <span className="font-medium">VPIN Toxicity</span>
          </div>
          <div className="flex items-center gap-2">
            <Progress 
              value={data.vpinToxicity * 100} 
              className="w-24 h-2"
            />
            <Badge className={cn('font-mono', getToxicityColor(data.toxicityLevel))}>
              {data.toxicityLevel}
            </Badge>
          </div>
        </div>

        {/* Market Condition */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
          <div className="flex items-center gap-2">
            {getConditionIcon(data.marketCondition)}
            <span className="font-medium">Market Condition</span>
          </div>
          <Badge variant="outline">
            {data.marketCondition.replace('_', ' ')}
          </Badge>
        </div>

        {/* Liquidity */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="text-xs text-green-500 mb-1">Bid Liquidity</div>
            <div className="text-lg font-bold">{formatCurrency(data.bidLiquidity)}</div>
          </div>
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
            <div className="text-xs text-red-500 mb-1">Ask Liquidity</div>
            <div className="text-lg font-bold">{formatCurrency(data.askLiquidity)}</div>
          </div>
        </div>

        {/* Imbalance Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-green-500">Buy Pressure</span>
            <span className="text-muted-foreground">Orderbook Imbalance</span>
            <span className="text-red-500">Sell Pressure</span>
          </div>
          <div className="h-3 rounded-full bg-gradient-to-r from-green-500 via-gray-400 to-red-500 relative">
            <div 
              className="absolute top-0 w-1 h-3 bg-foreground rounded-full"
              style={{ left: `${imbalancePercent}%` }}
            />
          </div>
        </div>

        {/* Trade Intensity */}
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div>
            <div className="text-muted-foreground">Aggressive Buy</div>
            <div className="font-bold text-green-500">{formatCurrency(data.aggressiveBuyVolume)}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Aggressive Sell</div>
            <div className="font-bold text-red-500">{formatCurrency(data.aggressiveSellVolume)}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Spread</div>
            <div className="font-bold">{data.spreadBps.toFixed(1)} bps</div>
          </div>
        </div>

        {/* Recommendation */}
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertTitle>Execution Recommendation</AlertTitle>
          <AlertDescription className="text-sm">
            {data.recommendation}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

// =============================================================================
// CIRCUIT BREAKER STATUS COMPONENT
// =============================================================================

export function CircuitBreakerStatus({
  status,
  onRecover
}: {
  status: CircuitBreakerStatus;
  onRecover?: () => void;
}) {
  return (
    <Card className={cn(
      'border-2',
      status.isActive ? 'border-red-500/50 bg-red-500/5' : 'border-green-500/50 bg-green-500/5'
    )}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn(
              'p-2 rounded-full',
              status.isActive ? 'bg-red-500/20' : 'bg-green-500/20'
            )}>
              {status.isActive ? (
                <Ban className="h-5 w-5 text-red-500" />
              ) : (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              )}
            </div>
            <div>
              <div className="font-medium">Circuit Breaker</div>
              <div className="text-sm text-muted-foreground">
                {status.isActive 
                  ? `Triggered: ${status.reason}` 
                  : 'All systems operational'}
              </div>
            </div>
          </div>
          <Badge 
            variant={status.isActive ? 'destructive' : 'default'}
            className={status.isActive ? 'animate-pulse' : 'bg-green-500/10 text-green-500'}
          >
            {status.isActive ? 'ACTIVE' : 'INACTIVE'}
          </Badge>
        </div>

        {status.isActive && (
          <div className="mt-4 pt-4 border-t space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Triggered At</div>
                <div className="font-medium">
                  {status.triggeredAt ? new Date(status.triggeredAt).toLocaleString() : 'N/A'}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Bots Stopped</div>
                <div className="font-medium">{status.botsStopped}</div>
              </div>
            </div>

            {status.autoRecoveryEnabled && status.recoveryScheduledAt && (
              <Alert>
                <Clock className="h-4 w-4" />
                <AlertTitle>Auto Recovery Scheduled</AlertTitle>
                <AlertDescription>
                  {new Date(status.recoveryScheduledAt).toLocaleString()}
                </AlertDescription>
              </Alert>
            )}

            {onRecover && (
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onRecover}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Manual Recovery
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// =============================================================================
// BOT RISK CARD COMPONENT
// =============================================================================

export function BotRiskCard({
  bot
}: {
  bot: BotRiskCard;
}) {
  const positionUsage = (bot.positionSize / bot.maxPositionSize) * 100;
  const leverageUsage = (bot.leverage / bot.maxLeverage) * 100;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'RUNNING':
        return 'bg-green-500/10 text-green-500';
      case 'PAUSED':
        return 'bg-yellow-500/10 text-yellow-500';
      case 'STOPPED':
        return 'bg-gray-500/10 text-gray-500';
      case 'ERROR':
        return 'bg-red-500/10 text-red-500';
      default:
        return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <Card className="hover:border-primary/30 transition-colors">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm">{bot.name}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs font-mono">{bot.type}</Badge>
            <Badge className={cn('text-xs', getStatusColor(bot.status))}>
              {bot.status}
            </Badge>
          </div>
        </div>
        <CardDescription className="font-mono">{bot.symbol}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Position Size */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Position Size</span>
            <span>{formatCurrency(bot.positionSize)} / {formatCurrency(bot.maxPositionSize)}</span>
          </div>
          <Progress value={positionUsage} className="h-2" />
        </div>

        {/* Leverage */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Leverage</span>
            <span>{bot.leverage}x / {bot.maxLeverage}x</span>
          </div>
          <Progress 
            value={leverageUsage} 
            className={cn('h-2', leverageUsage > 80 && '[&>div]:bg-orange-500')}
          />
        </div>

        {/* Risk Metrics */}
        <div className="grid grid-cols-3 gap-2 text-center py-2 border-y">
          <div>
            <div className="text-xs text-muted-foreground">Stop Loss</div>
            <div className="font-medium">{bot.stopLossPercent.toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">P&L</div>
            <div className={cn(
              'font-medium',
              bot.pnl >= 0 ? 'text-green-500' : 'text-red-500'
            )}>
              {formatPercent(bot.pnlPercent)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Risk Score</div>
            <div className={cn('font-medium', getRiskScoreColor(bot.riskScore))}>
              {bot.riskScore}
            </div>
          </div>
        </div>

        {/* MTF Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs">MTF ({bot.timeframe})</span>
          </div>
          {bot.mtfAligned ? (
            <Badge className="bg-green-500/10 text-green-500 text-xs">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Aligned ({(bot.mtfScore * 100).toFixed(0)}%)
            </Badge>
          ) : (
            <Badge className="bg-red-500/10 text-red-500 text-xs">
              <XCircle className="h-3 w-3 mr-1" />
              Not Aligned
            </Badge>
          )}
        </div>

        {/* Alerts */}
        {bot.alerts.length > 0 && (
          <div className="space-y-1">
            {bot.alerts.slice(0, 2).map((alert, i) => (
              <div 
                key={i}
                className={cn(
                  'text-xs p-1.5 rounded flex items-center gap-1',
                  alert.type === 'CRITICAL' ? 'bg-red-500/10 text-red-500' :
                  alert.type === 'WARNING' ? 'bg-yellow-500/10 text-yellow-500' :
                  'bg-blue-500/10 text-blue-500'
                )}
              >
                <AlertCircle className="h-3 w-3" />
                {alert.message}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// =============================================================================
// MAIN INSTITUTIONAL RISK DASHBOARD COMPONENT
// =============================================================================

export function InstitutionalRiskDashboard({ 
  botIds,
  refreshInterval = 5000
}: { 
  botIds?: string[];
  refreshInterval?: number;
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch dashboard data
  const fetchData = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (botIds && botIds.length > 0) {
        params.set('bots', botIds.join(','));
      }

      const response = await fetch(`/api/risk/dashboard?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const result = await response.json();
      
      if (result.success) {
        setData(result.data);
        setLastUpdate(new Date());
        setError(null);
      } else {
        throw new Error(result.error || 'Unknown error');
      }
    } catch (err) {
      console.error('Failed to fetch risk dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [botIds]);

  // Initial fetch and polling
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(fetchData, refreshInterval);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchData, refreshInterval]);

  // Acknowledge alert handler
  const handleAcknowledgeAlert = useCallback(async (alertId: string) => {
    try {
      await fetch('/api/risk/alerts/acknowledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertId }),
      });
      fetchData();
    } catch (err) {
      console.error('Failed to acknowledge alert:', err);
    }
  }, [fetchData]);

  // Recover circuit breaker handler
  const handleRecoverCircuitBreaker = useCallback(async () => {
    try {
      await fetch('/api/risk/circuit-breaker/recover', {
        method: 'POST',
      });
      fetchData();
    } catch (err) {
      console.error('Failed to recover circuit breaker:', err);
    }
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[600px]">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          <span className="text-muted-foreground">Loading risk dashboard...</span>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error Loading Dashboard</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" size="sm" onClick={fetchData} className="mt-2">
          Retry
        </Button>
      </Alert>
    );
  }

  if (!data) return null;

  const { portfolio, bots, timeframeRisks, orderFlow, newsEvents, alerts, circuitBreaker, executionMetrics, positions, newsBlackoutActive } = data;

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Crown className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Institutional Risk Dashboard</h1>
              <p className="text-muted-foreground text-sm">
                Real-time risk monitoring and management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Radio className={cn('h-4 w-4', autoRefresh ? 'text-green-500' : 'text-gray-500')} />
              <span>Last update: {lastUpdate.toLocaleTimeString()}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAutoRefresh(!autoRefresh)}
            >
              {autoRefresh ? 'Pause' : 'Resume'} Auto-Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchData}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Top Row - Portfolio Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Risk Score Gauge */}
          <Card className="lg:col-span-1">
            <CardContent className="p-6 flex flex-col items-center justify-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <RiskScoreGauge score={portfolio.riskScore} size="lg" />
              </div>
              <Badge 
                variant="outline" 
                className={cn('mt-4 text-lg px-4 py-1', getRiskLevelBadge(portfolio.riskLevel).className)}
              >
                {portfolio.riskLevel} RISK
              </Badge>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Portfolio Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Total Exposure</div>
                  <div className="text-2xl font-bold">{formatCurrency(portfolio.totalExposure)}</div>
                  <div className="text-xs text-muted-foreground">
                    of {formatCurrency(portfolio.maxExposure)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Daily P&L</div>
                  <div className={cn(
                    'text-2xl font-bold',
                    portfolio.dailyPnL >= 0 ? 'text-green-500' : 'text-red-500'
                  )}>
                    {formatCurrency(portfolio.dailyPnL)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">VaR (95%)</div>
                  <div className="text-2xl font-bold">{formatCurrency(portfolio.var95)}</div>
                  <div className="text-xs text-muted-foreground">
                    ES: {formatCurrency(portfolio.expectedShortfall)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Sharpe Ratio</div>
                  <div className="text-2xl font-bold">{portfolio.sharpeRatio.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground">
                    Sortino: {portfolio.sortinoRatio.toFixed(2)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Drawdown */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingDown className="h-4 w-4" />
                Drawdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DrawdownTracker
                current={portfolio.currentDrawdown}
                max={portfolio.maxDrawdown}
                limit={20}
              />
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bots" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="bots" className="flex items-center gap-2">
              <Bot className="h-4 w-4" />
              Bots
            </TabsTrigger>
            <TabsTrigger value="timeframes" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Timeframes
            </TabsTrigger>
            <TabsTrigger value="positions" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Positions
            </TabsTrigger>
            <TabsTrigger value="orderflow" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Order Flow
            </TabsTrigger>
            <TabsTrigger value="execution" className="flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Execution
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Alerts
              {alerts.filter(a => !a.acknowledged).length > 0 && (
                <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                  {alerts.filter(a => !a.acknowledged).length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Bots Tab */}
          <TabsContent value="bots" className="mt-4 space-y-4">
            {/* Circuit Breaker & News Blackout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CircuitBreakerStatus 
                status={circuitBreaker} 
                onRecover={handleRecoverCircuitBreaker}
              />
              <NewsBlackoutIndicator
                active={newsBlackoutActive}
                events={newsEvents}
                blackoutMinutes={15}
              />
            </div>

            {/* Bot Risk Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bots.map((bot) => (
                <BotRiskCard key={bot.id} bot={bot} />
              ))}
            </div>
          </TabsContent>

          {/* Timeframes Tab */}
          <TabsContent value="timeframes" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {timeframeRisks.map((config) => (
                <TimeframeRiskSummary key={config.timeframe} config={config} />
              ))}
            </div>
          </TabsContent>

          {/* Positions Tab */}
          <TabsContent value="positions" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Position Exposure</CardTitle>
                <CardDescription>Current open positions and their risk metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <PositionExposure positions={positions} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Order Flow Tab */}
          <TabsContent value="orderflow" className="mt-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <OrderFlowIntegration data={orderFlow} />
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">MTF Alignment Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <MTFAlignmentStatus
                    mainTf="1h"
                    mtfConfirmations={[
                      { timeframe: '4h', direction: 'BULLISH', aligned: true, weight: 0.4, trend: 'Uptrend' },
                      { timeframe: '1d', direction: 'BULLISH', aligned: true, weight: 0.35, trend: 'Strong Uptrend' },
                      { timeframe: '1w', direction: 'NEUTRAL', aligned: false, weight: 0.25, trend: 'Consolidating' },
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Execution Tab */}
          <TabsContent value="execution" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Execution Quality Metrics</CardTitle>
                <CardDescription>Order execution performance and benchmarking</CardDescription>
              </CardHeader>
              <CardContent>
                <ExecutionQualityMetrics metrics={executionMetrics} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="mt-4">
            <Card>
              <CardContent className="p-6">
                <RiskAlerts 
                  alerts={alerts} 
                  onAcknowledge={handleAcknowledgeAlert}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </TooltipProvider>
  );
}

// =============================================================================
// EXPORTS
// =============================================================================

export default InstitutionalRiskDashboard;
