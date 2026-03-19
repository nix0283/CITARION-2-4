/**
 * Order Flow Panel Component
 * 
 * Institutional-grade order flow analytics visualization for CITARION trading platform.
 * Displays VPIN toxicity gauge, order flow imbalance, liquidity analysis with wall detection,
 * execution recommendations, and aggressive flow indicators.
 * 
 * Features:
 * - VPIN toxicity gauge (0-100%)
 * - Order flow imbalance bar with direction indicator
 * - Liquidity analysis with fake wall detection
 * - Execution strategy recommendation
 * - Aggressive buy/sell flow indicators
 * - Price movement prediction
 * 
 * @module components/trading/order-flow-panel
 */

'use client';

import { useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Shield,
  Activity,
  Zap,
  Eye,
  EyeOff,
  Info,
  Clock,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  AlertCircle,
  CheckCircle,
  XCircle,
  Gauge,
  Target,
  BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type {
  LiquidityAnalysis,
  VPINMetrics,
  ExecutionRecommendation,
  AggressiveFlowResult,
  PriceMovementPrediction,
  LiquidityWall,
} from '@/lib/trading/order-flow/analytics';

// ============================================================================
// TYPES
// ============================================================================

/**
 * Complete order flow data for display
 */
export interface OrderFlowData {
  /** Liquidity analysis result */
  liquidity: LiquidityAnalysis;
  /** VPIN metrics */
  vpin: VPINMetrics;
  /** Aggressive flow analysis */
  aggressiveFlow: AggressiveFlowResult;
  /** Execution recommendation */
  recommendation: ExecutionRecommendation;
  /** Price movement prediction */
  prediction?: PriceMovementPrediction;
  /** Last update timestamp */
  timestamp?: number;
}

/**
 * Panel props
 */
export interface OrderFlowPanelProps {
  /** Order flow data to display */
  data: OrderFlowData;
  /** Whether data is loading */
  isLoading?: boolean;
  /** Compact display mode */
  compact?: boolean;
  /** Show detailed analysis */
  showDetails?: boolean;
  /** Show prediction section */
  showPrediction?: boolean;
  /** Symbol being analyzed */
  symbol?: string;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get toxicity level configuration
 */
function getToxicityConfig(score: number): {
  level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  color: string;
  bgColor: string;
  label: string;
} {
  if (score >= 0.7) {
    return {
      level: 'CRITICAL',
      color: 'text-red-500',
      bgColor: 'bg-red-500',
      label: 'Critical',
    };
  }
  if (score >= 0.5) {
    return {
      level: 'HIGH',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500',
      label: 'High',
    };
  }
  if (score >= 0.3) {
    return {
      level: 'MEDIUM',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500',
      label: 'Medium',
    };
  }
  return {
    level: 'LOW',
    color: 'text-green-500',
    bgColor: 'bg-green-500',
    label: 'Low',
  };
}

/**
 * Get liquidity score configuration
 */
function getLiquidityConfig(score: number): {
  level: 'POOR' | 'MODERATE' | 'GOOD' | 'EXCELLENT';
  color: string;
  bgColor: string;
} {
  if (score >= 70) {
    return { level: 'EXCELLENT', color: 'text-green-500', bgColor: 'bg-green-500' };
  }
  if (score >= 50) {
    return { level: 'GOOD', color: 'text-blue-500', bgColor: 'bg-blue-500' };
  }
  if (score >= 30) {
    return { level: 'MODERATE', color: 'text-yellow-500', bgColor: 'bg-yellow-500' };
  }
  return { level: 'POOR', color: 'text-red-500', bgColor: 'bg-red-500' };
}

/**
 * Get strategy configuration
 */
function getStrategyConfig(strategy: ExecutionRecommendation['strategy']): {
  label: string;
  icon: typeof Activity;
  color: string;
  bgColor: string;
} {
  switch (strategy) {
    case 'AGGRESSIVE':
      return { label: 'Aggressive', icon: Zap, color: 'text-red-500', bgColor: 'bg-red-500/10' };
    case 'PASSIVE':
      return { label: 'Passive', icon: Shield, color: 'text-blue-500', bgColor: 'bg-blue-500/10' };
    case 'TWAP':
      return { label: 'TWAP', icon: Clock, color: 'text-purple-500', bgColor: 'bg-purple-500/10' };
    case 'VWAP':
      return { label: 'VWAP', icon: BarChart3, color: 'text-cyan-500', bgColor: 'bg-cyan-500/10' };
    case 'ICEBERG':
      return { label: 'Iceberg', icon: Eye, color: 'text-amber-500', bgColor: 'bg-amber-500/10' };
    case 'WAIT':
      return { label: 'Wait', icon: AlertTriangle, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' };
    default:
      return { label: 'Unknown', icon: Activity, color: 'text-gray-500', bgColor: 'bg-gray-500/10' };
  }
}

/**
 * Get direction configuration
 */
function getDirectionConfig(direction: 'UP' | 'DOWN' | 'NEUTRAL'): {
  icon: typeof TrendingUp;
  color: string;
  bgColor: string;
  label: string;
} {
  switch (direction) {
    case 'UP':
      return { icon: TrendingUp, color: 'text-green-500', bgColor: 'bg-green-500/10', label: 'Bullish' };
    case 'DOWN':
      return { icon: TrendingDown, color: 'text-red-500', bgColor: 'bg-red-500/10', label: 'Bearish' };
    default:
      return { icon: Minus, color: 'text-gray-500', bgColor: 'bg-gray-500/10', label: 'Neutral' };
  }
}

/**
 * Format number with appropriate precision
 */
function formatNumber(value: number, decimals: number = 2): string {
  if (Math.abs(value) >= 1e6) {
    return `${(value / 1e6).toFixed(1)}M`;
  }
  if (Math.abs(value) >= 1e3) {
    return `${(value / 1e3).toFixed(1)}K`;
  }
  return value.toFixed(decimals);
}

/**
 * Format basis points
 */
function formatBps(bps: number): string {
  const sign = bps >= 0 ? '+' : '';
  return `${sign}${bps.toFixed(1)} bps`;
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

/**
 * VPIN Toxicity Gauge
 */
function ToxicityGauge({ toxicity, vpin }: { toxicity: number; vpin: number }) {
  const config = getToxicityConfig(toxicity);
  const percentage = Math.round(toxicity * 100);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Market Toxicity</span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-xs">
                  VPIN-based toxicity score measuring probability of informed trading.
                  High toxicity indicates increased adverse selection risk.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Badge className={cn('text-xs font-medium', config.color)}>
          {config.label}
        </Badge>
      </div>

      {/* Gauge visualization */}
      <div className="relative">
        <Progress value={percentage} className="h-3" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Safe</span>
          <span>Warning</span>
          <span>Toxic</span>
        </div>
      </div>

      {/* VPIN details */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2 rounded-md bg-muted/30">
          <p className="text-muted-foreground">VPIN</p>
          <p className={cn('font-medium', config.color)}>
            {(vpin * 100).toFixed(1)}%
          </p>
        </div>
        <div className="p-2 rounded-md bg-muted/30">
          <p className="text-muted-foreground">Buckets</p>
          <p className="font-medium">
            Analyzed
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Order Flow Imbalance Bar
 */
function OFIBar({ ofi, emaOFI }: { ofi: number; emaOFI?: number }) {
  const displayOfi = emaOFI ?? ofi;
  const isPositive = displayOfi >= 0;
  const barWidth = Math.abs(displayOfi) * 50;
  const config = getDirectionConfig(displayOfi > 0.1 ? 'UP' : displayOfi < -0.1 ? 'DOWN' : 'NEUTRAL');
  const DirectionIcon = config.icon;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Order Flow Imbalance</span>
        </div>
        <div className="flex items-center gap-1">
          <DirectionIcon className={cn('h-4 w-4', config.color)} />
          <span className={cn('text-sm font-medium', config.color)}>
            {(displayOfi >= 0 ? '+' : '') + (displayOfi * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Imbalance bar */}
      <div className="relative h-3 rounded-full bg-muted overflow-hidden">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border" />
        {isPositive ? (
          <div
            className="absolute left-1/2 top-0 bottom-0 bg-green-500 transition-all"
            style={{ width: `${barWidth}%` }}
          />
        ) : (
          <div
            className="absolute right-1/2 top-0 bottom-0 bg-red-500 transition-all"
            style={{ width: `${barWidth}%` }}
          />
        )}
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <ArrowDownRight className="h-3 w-3" />
          Sell Pressure
        </span>
        <span className="flex items-center gap-1">
          Buy Pressure
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

/**
 * Liquidity Wall Item
 */
function WallItem({ wall, midPrice }: { wall: LiquidityWall; midPrice: number }) {
  const isBid = wall.side === 'BID';
  const priceDistance = ((wall.price - midPrice) / midPrice) * 100;
  const config = isBid
    ? { color: 'text-green-500', bgColor: 'bg-green-500/10', icon: TrendingUp }
    : { color: 'text-red-500', bgColor: 'bg-red-500/10', icon: TrendingDown };
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'flex items-center justify-between p-2 rounded-md border',
        isBid ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className={cn('h-4 w-4', config.color)} />
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm">{wall.price.toFixed(2)}</span>
            {wall.isFake && (
              <Badge variant="outline" className="text-[10px] text-yellow-500 border-yellow-500/20">
                <EyeOff className="h-2.5 w-2.5 mr-0.5" />
                Fake
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {priceDistance >= 0 ? '+' : ''}{priceDistance.toFixed(2)}% from mid
          </span>
        </div>
      </div>
      <div className="text-right">
        <p className={cn('text-sm font-medium', config.color)}>
          {formatNumber(wall.size)}
        </p>
        <p className="text-xs text-muted-foreground">
          {wall.confidence > 0.7 ? 'High' : wall.confidence > 0.4 ? 'Medium' : 'Low'} conf.
        </p>
      </div>
    </div>
  );
}

/**
 * Liquidity Analysis Section
 */
function LiquiditySection({ liquidity }: { liquidity: LiquidityAnalysis }) {
  const config = getLiquidityConfig(liquidity.liquidityScore);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Liquidity Analysis</span>
        </div>
        <Badge className={cn('text-xs', config.color)}>
          {config.level}
        </Badge>
      </div>

      {/* Liquidity metrics */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-md bg-green-500/5 border border-green-500/20">
          <p className="text-xs text-muted-foreground">Bid Liquidity</p>
          <p className="text-sm font-medium text-green-500">
            {formatNumber(liquidity.bidLiquidity)}
          </p>
        </div>
        <div className="p-2 rounded-md bg-red-500/5 border border-red-500/20">
          <p className="text-xs text-muted-foreground">Ask Liquidity</p>
          <p className="text-sm font-medium text-red-500">
            {formatNumber(liquidity.askLiquidity)}
          </p>
        </div>
      </div>

      {/* Spread */}
      <div className="flex items-center justify-between p-2 rounded-md bg-muted/30">
        <span className="text-xs text-muted-foreground">Effective Spread</span>
        <div className="text-right">
          <p className="text-sm font-medium">{liquidity.effectiveSpread.toFixed(4)}</p>
          <p className="text-xs text-muted-foreground">
            {liquidity.spreadPercent.toFixed(3)}%
          </p>
        </div>
      </div>

      {/* Liquidity walls */}
      {liquidity.walls.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium">Detected Walls</span>
            <Badge variant="outline" className="text-[10px]">
              {liquidity.walls.length}
            </Badge>
          </div>
          <ScrollArea className="max-h-32">
            <div className="space-y-1.5">
              {liquidity.walls.slice(0, 5).map((wall, idx) => (
                <WallItem key={idx} wall={wall} midPrice={liquidity.midPrice} />
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Hidden liquidity */}
      {liquidity.hiddenLiquidity.confidence > 0.1 && (
        <div className="flex items-center justify-between p-2 rounded-md bg-amber-500/5 border border-amber-500/20">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-amber-500" />
            <span className="text-xs">Hidden Liquidity Est.</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-amber-500">
              {formatNumber(liquidity.hiddenLiquidity.estimated)}
            </p>
            <p className="text-xs text-muted-foreground">
              {(liquidity.hiddenLiquidity.confidence * 100).toFixed(0)}% conf.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Aggressive Flow Indicators
 */
function AggressiveFlowSection({ flow }: { flow: AggressiveFlowResult }) {
  const isBuyDominated = flow.buyRatio > flow.sellRatio;
  const dominantRatio = Math.max(flow.buyRatio, flow.sellRatio);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Zap className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Aggressive Flow</span>
      </div>

      {/* Flow ratio bar */}
      <div className="relative h-4 rounded-full overflow-hidden bg-muted">
        <div
          className="absolute left-0 top-0 bottom-0 bg-green-500 transition-all"
          style={{ width: `${flow.buyRatio * 100}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-medium text-white drop-shadow">
            {flow.buyRatio > 0.6 ? 'BUY' : flow.sellRatio > 0.6 ? 'SELL' : 'BALANCED'}
          </span>
        </div>
      </div>

      {/* Flow details */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2 rounded-md bg-green-500/5 border border-green-500/20">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Buy</span>
            <span className="text-green-500 font-medium">
              {(flow.buyRatio * 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-muted-foreground">Trades</span>
            <span>{flow.buyTrades}</span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-muted-foreground">Avg Size</span>
            <span>{formatNumber(flow.avgBuySize)}</span>
          </div>
        </div>
        <div className="p-2 rounded-md bg-red-500/5 border border-red-500/20">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Sell</span>
            <span className="text-red-500 font-medium">
              {(flow.sellRatio * 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-muted-foreground">Trades</span>
            <span>{flow.sellTrades}</span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-muted-foreground">Avg Size</span>
            <span>{formatNumber(flow.avgSellSize)}</span>
          </div>
        </div>
      </div>

      {/* Total volume */}
      <div className="flex items-center justify-between p-2 rounded-md bg-muted/30">
        <span className="text-xs text-muted-foreground">Total Volume (1m)</span>
        <span className="text-sm font-medium">{formatNumber(flow.totalVolume)}</span>
      </div>
    </div>
  );
}

/**
 * Execution Recommendation Section
 */
function RecommendationSection({ recommendation }: { recommendation: ExecutionRecommendation }) {
  const config = getStrategyConfig(recommendation.strategy);
  const StrategyIcon = config.icon;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Target className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Execution Recommendation</span>
      </div>

      {/* Strategy badge */}
      <div className={cn('p-3 rounded-md border', config.bgColor)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StrategyIcon className={cn('h-5 w-5', config.color)} />
            <div>
              <p className={cn('text-base font-medium', config.color)}>
                {config.label}
              </p>
              <p className="text-xs text-muted-foreground">
                Urgency: {recommendation.urgency}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Confidence</p>
            <p className="text-sm font-medium">
              {(recommendation.confidence * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mt-2">
          {recommendation.reason}
        </p>
      </div>

      {/* Execution details */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <p className="text-muted-foreground">Max Part.</p>
          <p className="font-medium">{recommendation.maxParticipation}%</p>
        </div>
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <p className="text-muted-foreground">Est. Slippage</p>
          <p className={cn(
            'font-medium',
            recommendation.estimatedSlippage > 10 ? 'text-red-500' :
            recommendation.estimatedSlippage > 5 ? 'text-yellow-500' : 'text-green-500'
          )}>
            {formatBps(recommendation.estimatedSlippage)}
          </p>
        </div>
        <div className="p-2 rounded-md bg-muted/30 text-center">
          <p className="text-muted-foreground">Est. Time</p>
          <p className="font-medium">
            {recommendation.estimatedTime >= 60000
              ? `${(recommendation.estimatedTime / 60000).toFixed(0)}m`
              : `${(recommendation.estimatedTime / 1000).toFixed(0)}s`}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Price Prediction Section
 */
function PredictionSection({ prediction }: { prediction: PriceMovementPrediction }) {
  const config = getDirectionConfig(prediction.direction);
  const DirectionIcon = config.icon;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Price Prediction</span>
        <Badge variant="outline" className="text-[10px]">
          {(prediction.horizon / 1000).toFixed(0)}s horizon
        </Badge>
      </div>

      <div className={cn('p-3 rounded-md border', config.bgColor)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DirectionIcon className={cn('h-5 w-5', config.color)} />
            <span className={cn('text-base font-medium', config.color)}>
              {config.label}
            </span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">
              {(prediction.probability * 100).toFixed(0)}%
            </p>
            <p className="text-xs text-muted-foreground">Probability</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 text-xs">
          <span className="text-muted-foreground">Expected Move</span>
          <span className={cn(
            'font-medium',
            prediction.expectedMoveBps >= 0 ? 'text-green-500' : 'text-red-500'
          )}>
            {formatBps(prediction.expectedMoveBps)}
          </span>
        </div>

        <div className="flex items-center justify-between mt-1 text-xs">
          <span className="text-muted-foreground">Confidence</span>
          <div className="flex items-center gap-1">
            <Progress value={prediction.confidence * 100} className="w-16 h-1" />
            <span>{(prediction.confidence * 100).toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

/**
 * Order Flow Panel
 * 
 * Displays comprehensive order flow analytics including VPIN toxicity,
 * liquidity analysis, execution recommendations, and aggressive flow.
 */
export function OrderFlowPanel({
  data,
  isLoading = false,
  compact = false,
  showDetails = true,
  showPrediction = true,
  symbol,
}: OrderFlowPanelProps) {
  // Get overall market condition
  const marketCondition = useMemo(() => {
    const { toxicity } = data.vpin;
    const { liquidityScore } = data.liquidity;
    
    if (toxicity > 0.6) return 'TOXIC';
    if (liquidityScore < 30) return 'ILLIQUID';
    if (toxicity < 0.3 && liquidityScore > 60) return 'FAVORABLE';
    return 'NEUTRAL';
  }, [data]);

  // Render loading skeleton
  if (isLoading) {
    return (
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <div className="h-5 w-32 bg-muted rounded animate-pulse" />
          <div className="h-4 w-24 bg-muted rounded animate-pulse" />
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-muted rounded animate-pulse" />
          ))}
        </CardContent>
      </Card>
    );
  }

  // Render compact variant
  if (compact) {
    const toxicityConfig = getToxicityConfig(data.vpin.toxicity);
    const liquidityConfig = getLiquidityConfig(data.liquidity.liquidityScore);
    const stratConfig = getStrategyConfig(data.recommendation.strategy);
    const StratIcon = stratConfig.icon;

    return (
      <div className="p-3 rounded-lg bg-muted/30 border border-border/50 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Order Flow</span>
            {symbol && (
              <Badge variant="outline" className="text-[10px]">
                {symbol}
              </Badge>
            )}
          </div>
          <Badge
            className={cn(
              'text-xs',
              marketCondition === 'FAVORABLE' ? 'bg-green-500' :
              marketCondition === 'TOXIC' ? 'bg-red-500' :
              marketCondition === 'ILLIQUID' ? 'bg-orange-500' : 'bg-gray-500'
            )}
          >
            {marketCondition}
          </Badge>
        </div>

        <div className="flex items-center gap-3">
          {/* Toxicity */}
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Toxicity</span>
              <span className={toxicityConfig.color}>
                {(data.vpin.toxicity * 100).toFixed(0)}%
              </span>
            </div>
            <Progress
              value={data.vpin.toxicity * 100}
              className="h-1"
            />
          </div>

          {/* Liquidity */}
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Liquidity</span>
              <span className={liquidityConfig.color}>
                {data.liquidity.liquidityScore.toFixed(0)}
              </span>
            </div>
            <Progress
              value={data.liquidity.liquidityScore}
              className="h-1"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <StratIcon className={cn('h-3 w-3', stratConfig.color)} />
            <span className={stratConfig.color}>{stratConfig.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={data.aggressiveFlow.buyRatio > 0.5 ? 'text-green-500' : 'text-red-500'}>
              {data.aggressiveFlow.buyRatio > 0.5 ? 'BUY' : 'SELL'}
            </span>
            <span className="text-muted-foreground">
              {(Math.max(data.aggressiveFlow.buyRatio, data.aggressiveFlow.sellRatio) * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Render full panel
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">Order Flow Analytics</CardTitle>
            {symbol && (
              <Badge variant="outline" className="text-xs">
                {symbol}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Badge
              className={cn(
                'text-xs',
                marketCondition === 'FAVORABLE' ? 'bg-green-500' :
                marketCondition === 'TOXIC' ? 'bg-red-500' :
                marketCondition === 'ILLIQUID' ? 'bg-orange-500' : 'bg-gray-500'
              )}
            >
              {marketCondition === 'FAVORABLE' && <CheckCircle className="h-3 w-3 mr-1" />}
              {marketCondition === 'TOXIC' && <AlertTriangle className="h-3 w-3 mr-1" />}
              {marketCondition === 'ILLIQUID' && <AlertCircle className="h-3 w-3 mr-1" />}
              {marketCondition === 'NEUTRAL' && <Minus className="h-3 w-3 mr-1" />}
              {marketCondition}
            </Badge>
            {data.timestamp && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-xs text-muted-foreground">
                      {new Date(data.timestamp).toLocaleTimeString()}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Last updated</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
        <CardDescription>
          Real-time L3 market data analysis for institutional trading
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* VPIN Toxicity Gauge */}
        <ToxicityGauge
          toxicity={data.vpin.toxicity}
          vpin={data.vpin.vpin}
        />

        <div className="border-t border-border/50" />

        {/* Order Flow Imbalance */}
        <OFIBar
          ofi={data.vpin.orderFlowImbalance}
          emaOFI={data.vpin.orderFlowImbalance}
        />

        <div className="border-t border-border/50" />

        {/* Liquidity Analysis */}
        <LiquiditySection liquidity={data.liquidity} />

        <div className="border-t border-border/50" />

        {/* Aggressive Flow */}
        <AggressiveFlowSection flow={data.aggressiveFlow} />

        <div className="border-t border-border/50" />

        {/* Execution Recommendation */}
        <RecommendationSection recommendation={data.recommendation} />

        {/* Price Prediction (optional) */}
        {showPrediction && data.prediction && (
          <>
            <div className="border-t border-border/50" />
            <PredictionSection prediction={data.prediction} />
          </>
        )}

        {/* Detailed Stats */}
        {showDetails && (
          <>
            <div className="border-t border-border/50" />
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-md bg-muted/30">
                <p className="text-muted-foreground">Informed Flow</p>
                <p className={cn(
                  'font-medium',
                  data.vpin.informedFlowEstimate > 0.5 ? 'text-orange-500' : 'text-green-500'
                )}>
                  {(data.vpin.informedFlowEstimate * 100).toFixed(0)}%
                </p>
              </div>
              <div className="p-2 rounded-md bg-muted/30">
                <p className="text-muted-foreground">Adv. Selection Risk</p>
                <p className={cn(
                  'font-medium',
                  data.vpin.adverseSelectionRisk > 0.5 ? 'text-red-500' : 'text-green-500'
                )}>
                  {(data.vpin.adverseSelectionRisk * 100).toFixed(0)}%
                </p>
              </div>
              <div className="p-2 rounded-md bg-muted/30">
                <p className="text-muted-foreground">Mid Price</p>
                <p className="font-medium">{data.liquidity.midPrice.toFixed(4)}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/30">
                <p className="text-muted-foreground">Vol. Buckets</p>
                <p className="font-medium">{data.vpin.bucketsAnalyzed}</p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// ============================================================================
// MINI COMPONENTS
// ============================================================================

/**
 * Mini Order Flow Indicator
 */
export function OrderFlowIndicator({
  toxicity,
  liquidityScore,
  ofi,
}: {
  toxicity: number;
  liquidityScore: number;
  ofi: number;
}) {
  const toxicityConfig = getToxicityConfig(toxicity);
  const liquidityConfig = getLiquidityConfig(liquidityScore);

  return (
    <div className="flex items-center gap-3">
      {/* Toxicity dot */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1">
              <div className={cn('w-2 h-2 rounded-full', toxicityConfig.bgColor)} />
              <span className={cn('text-xs font-medium', toxicityConfig.color)}>
                {(toxicity * 100).toFixed(0)}%
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Market Toxicity: {toxicityConfig.label}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Liquidity dot */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1">
              <div className={cn('w-2 h-2 rounded-full', liquidityConfig.bgColor)} />
              <span className={cn('text-xs font-medium', liquidityConfig.color)}>
                {liquidityScore.toFixed(0)}
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Liquidity Score: {liquidityConfig.level}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* OFI indicator */}
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1">
              {ofi > 0.1 ? (
                <ArrowUpRight className="h-3 w-3 text-green-500" />
              ) : ofi < -0.1 ? (
                <ArrowDownRight className="h-3 w-3 text-red-500" />
              ) : (
                <Minus className="h-3 w-3 text-gray-500" />
              )}
              <span className={cn(
                'text-xs font-medium',
                ofi > 0.1 ? 'text-green-500' : ofi < -0.1 ? 'text-red-500' : 'text-gray-500'
              )}>
                {(ofi * 100).toFixed(0)}%
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Order Flow Imbalance</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}

/**
 * Toxicity Badge
 */
export function ToxicityBadge({ toxicity }: { toxicity: number }) {
  const config = getToxicityConfig(toxicity);

  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1',
        config.level === 'LOW' && 'bg-green-500/10 text-green-600 border-green-500/20',
        config.level === 'MEDIUM' && 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
        config.level === 'HIGH' && 'bg-orange-500/10 text-orange-600 border-orange-500/20',
        config.level === 'CRITICAL' && 'bg-red-500/10 text-red-600 border-red-500/20'
      )}
    >
      <Shield className="h-3 w-3" />
      {(toxicity * 100).toFixed(0)}% Toxic
    </Badge>
  );
}

/**
 * Liquidity Score Badge
 */
export function LiquidityBadge({ score }: { score: number }) {
  const config = getLiquidityConfig(score);

  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1',
        config.level === 'EXCELLENT' && 'bg-green-500/10 text-green-600 border-green-500/20',
        config.level === 'GOOD' && 'bg-blue-500/10 text-blue-600 border-blue-500/20',
        config.level === 'MODERATE' && 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
        config.level === 'POOR' && 'bg-red-500/10 text-red-600 border-red-500/20'
      )}
    >
      <Layers className="h-3 w-3" />
      {score.toFixed(0)} Liq.
    </Badge>
  );
}

/**
 * Strategy Badge
 */
export function StrategyBadge({ strategy }: { strategy: ExecutionRecommendation['strategy'] }) {
  const config = getStrategyConfig(strategy);
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn('gap-1', config.bgColor, config.color)}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}

// ============================================================================
// EXPORTS
// ============================================================================

export default OrderFlowPanel;
