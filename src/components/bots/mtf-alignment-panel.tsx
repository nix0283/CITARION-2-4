/**
 * MTF Alignment Panel Component
 * 
 * Production-ready multi-timeframe alignment panel for trading signals.
 * Displays alignment status, trend confirmations, and signal recommendations.
 * 
 * @module components/bots/mtf-alignment-panel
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
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Layers,
  ArrowUp,
  ArrowDown,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Timeframe } from '@/lib/trading/types/timeframe';
import {
  TIMEFRAME_SHORT_LABELS,
  TIMEFRAME_LABELS,
} from '@/lib/trading/types/timeframe';

// ============================================
// Types
// ============================================

export interface MTFConfirmation {
  /** Timeframe identifier */
  timeframe: Timeframe;
  /** Trend direction on this timeframe */
  direction: 'bullish' | 'bearish' | 'neutral';
  /** Whether aligned with main timeframe direction */
  aligned: boolean;
  /** Weight of this timeframe in overall calculation */
  weight: number;
  /** Optional signal strength (0-100) */
  strength?: number;
  /** Optional price data */
  price?: number;
  /** Optional change percentage */
  change?: number;
}

export interface MTFAlignmentData {
  /** Main timeframe */
  mainTf: Timeframe;
  /** Main timeframe trend direction */
  mainDirection: 'bullish' | 'bearish';
  /** Array of MTF confirmations */
  mtfConfirmations: MTFConfirmation[];
  /** Overall alignment score (0-100) */
  overallAlignment: number;
  /** Signal recommendation */
  signal: 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';
  /** Optional timestamp of last update */
  timestamp?: number;
}

export interface MTFAlignmentPanelProps {
  /** Alignment data to display */
  data: MTFAlignmentData;
  /** Whether the panel is loading */
  isLoading?: boolean;
  /** Compact display mode */
  compact?: boolean;
  /** Show detailed stats */
  showDetails?: boolean;
  /** Callback when timeframe row is clicked */
  onTimeframeClick?: (timeframe: Timeframe) => void;
}

// ============================================
// Helper Functions
// ============================================

function getDirectionIcon(direction: 'bullish' | 'bearish' | 'neutral') {
  switch (direction) {
    case 'bullish':
      return TrendingUp;
    case 'bearish':
      return TrendingDown;
    default:
      return Minus;
  }
}

function getDirectionColor(direction: 'bullish' | 'bearish' | 'neutral'): string {
  switch (direction) {
    case 'bullish':
      return 'text-green-500';
    case 'bearish':
      return 'text-red-500';
    default:
      return 'text-gray-400';
  }
}

function getDirectionBg(direction: 'bullish' | 'bearish' | 'neutral'): string {
  switch (direction) {
    case 'bullish':
      return 'bg-green-500/10 border-green-500/20';
    case 'bearish':
      return 'bg-red-500/10 border-red-500/20';
    default:
      return 'bg-gray-500/10 border-gray-500/20';
  }
}

function getSignalConfig(signal: MTFAlignmentData['signal']) {
  switch (signal) {
    case 'STRONG_BUY':
      return {
        bg: 'bg-green-500',
        text: 'text-white',
        label: 'Strong Buy',
        icon: ArrowUp,
      };
    case 'BUY':
      return {
        bg: 'bg-green-500/70',
        text: 'text-white',
        label: 'Buy',
        icon: ArrowUp,
      };
    case 'SELL':
      return {
        bg: 'bg-red-500/70',
        text: 'text-white',
        label: 'Sell',
        icon: ArrowDown,
      };
    case 'STRONG_SELL':
      return {
        bg: 'bg-red-500',
        text: 'text-white',
        label: 'Strong Sell',
        icon: ArrowDown,
      };
    default:
      return {
        bg: 'bg-gray-500',
        text: 'text-white',
        label: 'Neutral',
        icon: Minus,
      };
  }
}

function getAlignmentColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 50) return 'text-yellow-500';
  return 'text-red-500';
}

function getAlignmentBg(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 50) return 'bg-yellow-500';
  return 'bg-red-500';
}

// ============================================
// Component
// ============================================

export function MTFAlignmentPanel({
  data,
  isLoading = false,
  compact = false,
  showDetails = true,
  onTimeframeClick,
}: MTFAlignmentPanelProps) {
  // Calculate weighted alignment
  const alignmentStats = useMemo(() => {
    const total = data.mtfConfirmations.length;
    const aligned = data.mtfConfirmations.filter((c) => c.aligned).length;
    const weightedScore = data.mtfConfirmations.reduce((sum, c) => {
      return sum + (c.aligned ? c.weight : 0);
    }, 0);
    const totalWeight = data.mtfConfirmations.reduce((sum, c) => sum + c.weight, 0);
    const weightedAlignment = totalWeight > 0 ? Math.round((weightedScore / totalWeight) * 100) : 0;

    return {
      total,
      aligned,
      unaligned: total - aligned,
      weightedAlignment,
    };
  }, [data.mtfConfirmations]);

  // Get signal configuration
  const signalConfig = getSignalConfig(data.signal);
  const SignalIcon = signalConfig.icon;
  const MainDirectionIcon = getDirectionIcon(data.mainDirection);

  // Render loading skeleton
  if (isLoading) {
    return (
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <div className="h-5 w-32 bg-muted rounded animate-pulse" />
          <div className="h-4 w-24 bg-muted rounded animate-pulse" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-muted rounded animate-pulse" />
          ))}
        </CardContent>
      </Card>
    );
  }

  // Render compact variant
  if (compact) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/50">
        {/* Main Direction */}
        <div className="flex items-center gap-1.5">
          <MainDirectionIcon className={cn('h-4 w-4', getDirectionColor(data.mainDirection))} />
          <span className={cn('text-sm font-medium', getDirectionColor(data.mainDirection))}>
            {data.mainDirection.toUpperCase()}
          </span>
        </div>

        {/* Alignment Progress */}
        <div className="flex-1 flex items-center gap-2">
          <Progress
            value={data.overallAlignment}
            className="h-1.5 flex-1"
          />
          <span className={cn('text-xs font-medium', getAlignmentColor(data.overallAlignment))}>
            {data.overallAlignment}%
          </span>
        </div>

        {/* Signal Badge */}
        <Badge className={cn('text-[10px] font-medium gap-1', signalConfig.bg, signalConfig.text)}>
          <SignalIcon className="h-3 w-3" />
          {signalConfig.label}
        </Badge>
      </div>
    );
  }

  // Render full panel
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-muted-foreground" />
            <CardTitle className="text-base">MTF Alignment</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" />
              {TIMEFRAME_SHORT_LABELS[data.mainTf]}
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
          Multi-timeframe trend alignment analysis
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Main Direction & Signal */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-3">
            <MainDirectionIcon className={cn('h-5 w-5', getDirectionColor(data.mainDirection))} />
            <div>
              <p className="text-sm font-medium">Main Trend</p>
              <p className={cn('text-xs', getDirectionColor(data.mainDirection))}>
                {data.mainDirection.toUpperCase()} on {TIMEFRAME_LABELS[data.mainTf]}
              </p>
            </div>
          </div>
          <Badge className={cn('text-sm font-medium gap-1.5 px-3 py-1', signalConfig.bg, signalConfig.text)}>
            <SignalIcon className="h-4 w-4" />
            {signalConfig.label}
          </Badge>
        </div>

        {/* Overall Alignment Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Alignment Score</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-xs">
                      Weighted alignment score based on MTF confirmations.
                      Higher scores indicate stronger trend alignment across timeframes.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className={cn('text-lg font-bold', getAlignmentColor(data.overallAlignment))}>
              {data.overallAlignment}%
            </span>
          </div>
          <Progress
            value={data.overallAlignment}
            className="h-2"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        {/* MTF Confirmations List */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Timeframe Confirmations</span>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                {alignmentStats.aligned}
              </span>
              <span className="flex items-center gap-1">
                <XCircle className="h-3 w-3 text-red-500" />
                {alignmentStats.unaligned}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 max-h-64 overflow-y-auto custom-scrollbar">
            {data.mtfConfirmations.map((confirmation) => {
              const DirectionIcon = getDirectionIcon(confirmation.direction);

              return (
                <div
                  key={confirmation.timeframe}
                  className={cn(
                    'flex items-center justify-between p-2 rounded-md border transition-colors cursor-pointer',
                    'hover:bg-muted/50',
                    confirmation.aligned
                      ? 'border-green-500/20 bg-green-500/5'
                      : 'border-border/50 bg-muted/20'
                  )}
                  onClick={() => onTimeframeClick?.(confirmation.timeframe)}
                >
                  <div className="flex items-center gap-2">
                    {/* Status Icon */}
                    {confirmation.aligned ? (
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                    )}

                    {/* Timeframe */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          {TIMEFRAME_SHORT_LABELS[confirmation.timeframe]}
                        </span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            getDirectionBg(confirmation.direction)
                          )}
                        >
                          <DirectionIcon className={cn('h-2.5 w-2.5 mr-0.5', getDirectionColor(confirmation.direction))} />
                          {confirmation.direction.charAt(0).toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {TIMEFRAME_LABELS[confirmation.timeframe]}
                      </p>
                    </div>
                  </div>

                  {/* Weight & Strength */}
                  <div className="flex items-center gap-3 text-xs">
                    {confirmation.strength !== undefined && (
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <span>S:</span>
                        <span className={cn(
                          confirmation.strength >= 70 ? 'text-green-500' :
                          confirmation.strength >= 40 ? 'text-yellow-500' : 'text-red-500'
                        )}>
                          {confirmation.strength}%
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">W:</span>
                      <span className="font-medium">{(confirmation.weight * 100).toFixed(0)}%</span>
                    </div>
                    {confirmation.change !== undefined && (
                      <span className={cn(
                        'font-mono',
                        confirmation.change >= 0 ? 'text-green-500' : 'text-red-500'
                      )}>
                        {confirmation.change >= 0 ? '+' : ''}{confirmation.change.toFixed(2)}%
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Stats */}
        {showDetails && (
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/50">
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <p className="text-xs text-muted-foreground">Weighted Alignment</p>
              <p className={cn('text-sm font-semibold', getAlignmentColor(alignmentStats.weightedAlignment))}>
                {alignmentStats.weightedAlignment}%
              </p>
            </div>
            <div className="p-2 rounded-md bg-muted/30 text-center">
              <p className="text-xs text-muted-foreground">Alignment Ratio</p>
              <p className="text-sm font-semibold">
                {alignmentStats.aligned}/{alignmentStats.total}
              </p>
            </div>
          </div>
        )}

        {/* Signal Interpretation */}
        <div className={cn(
          'p-3 rounded-lg border',
          data.signal.includes('BUY') ? 'bg-green-500/5 border-green-500/20' :
          data.signal.includes('SELL') ? 'bg-red-500/5 border-red-500/20' :
          'bg-muted/30 border-border/50'
        )}>
          <div className="flex items-start gap-2">
            {data.signal.includes('BUY') ? (
              <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
            ) : data.signal.includes('SELL') ? (
              <TrendingDown className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" />
            )}
            <div className="space-y-1">
              <p className="text-sm font-medium">
                {data.signal === 'STRONG_BUY' && 'Strong bullish signal - All timeframes aligned'}
                {data.signal === 'BUY' && 'Bullish signal - Most timeframes aligned'}
                {data.signal === 'NEUTRAL' && 'Neutral - Mixed signals across timeframes'}
                {data.signal === 'SELL' && 'Bearish signal - Most timeframes aligned'}
                {data.signal === 'STRONG_SELL' && 'Strong bearish signal - All timeframes aligned'}
              </p>
              <p className="text-xs text-muted-foreground">
                {data.overallAlignment >= 80
                  ? 'High confidence trade setup with strong multi-timeframe confirmation.'
                  : data.overallAlignment >= 50
                  ? 'Moderate confidence - Consider additional confirmation before entry.'
                  : 'Low confidence - Wait for better alignment across timeframes.'}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================
// Mini Alignment Indicator Export
// ============================================

interface MTFAlignmentIndicatorProps {
  alignment: number;
  signal?: MTFAlignmentData['signal'];
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function MTFAlignmentIndicator({
  alignment,
  signal,
  size = 'md',
  showLabel = true,
}: MTFAlignmentIndicatorProps) {
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-1.5',
    lg: 'h-2',
  };

  const signalConfig = signal ? getSignalConfig(signal) : null;

  return (
    <div className="flex items-center gap-2">
      <div className={cn('w-16 bg-muted rounded-full overflow-hidden', sizeClasses[size])}>
        <div
          className={cn(
            'h-full transition-all rounded-full',
            getAlignmentBg(alignment)
          )}
          style={{ width: `${alignment}%` }}
        />
      </div>
      {showLabel && (
        <span className={cn('font-medium', getAlignmentColor(alignment))}>
          {alignment}%
        </span>
      )}
      {signalConfig && (
        <Badge className={cn('text-[10px] px-1.5', signalConfig.bg, signalConfig.text)}>
          {signalConfig.label}
        </Badge>
      )}
    </div>
  );
}

// ============================================
// Alignment Badge Export
// ============================================

interface MTFAlignmentBadgeProps {
  alignment: number;
  showIcon?: boolean;
}

export function MTFAlignmentBadge({ alignment, showIcon = true }: MTFAlignmentBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1',
        alignment >= 80
          ? 'bg-green-500/10 text-green-600 border-green-500/20'
          : alignment >= 50
          ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
          : 'bg-red-500/10 text-red-600 border-red-500/20'
      )}
    >
      {showIcon && (
        alignment >= 80 ? (
          <CheckCircle className="h-3 w-3" />
        ) : alignment >= 50 ? (
          <AlertCircle className="h-3 w-3" />
        ) : (
          <XCircle className="h-3 w-3" />
        )
      )}
      {alignment}% Aligned
    </Badge>
  );
}
