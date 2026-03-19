/**
 * MTF Chart Overlay Component
 * 
 * Production-ready multi-timeframe overlay for trading charts.
 * Displays trend direction, alignment status, and MTF indicators.
 * 
 * @module components/chart/mtf-overlay
 */

'use client';

import { useMemo, useCallback } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Check,
  X,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Timeframe } from '@/lib/trading/types/timeframe';
import {
  TIMEFRAME_SHORT_LABELS,
  TIMEFRAME_LABELS,
  isHigherTimeframe,
} from '@/lib/trading/types/timeframe';

// ============================================
// Types
// ============================================

export interface MTFData {
  /** Timeframe identifier */
  timeframe: Timeframe;
  /** Trend direction */
  trend: 'bullish' | 'bearish' | 'neutral';
  /** Current close price */
  close: number;
  /** Price change percentage */
  change: number;
  /** Whether aligned with main timeframe */
  aligned: boolean;
  /** Optional signal strength (0-100) */
  strength?: number;
  /** Optional timestamp of last update */
  timestamp?: number;
}

export interface MTFChartOverlayProps {
  /** Main timeframe being displayed */
  mainTimeframe: Timeframe;
  /** Multi-timeframe data array */
  multiTimeframes: Timeframe[];
  /** MTF analysis data */
  data: MTFData[];
  /** Callback when timeframe is clicked */
  onTimeframeClick?: (timeframe: Timeframe) => void;
  /** Whether the overlay is in loading state */
  isLoading?: boolean;
  /** Compact display mode */
  compact?: boolean;
  /** Position of the overlay */
  position?: 'top' | 'bottom' | 'left' | 'right';
}

// ============================================
// Helper Functions
// ============================================

function getTrendIcon(trend: MTFData['trend']) {
  switch (trend) {
    case 'bullish':
      return TrendingUp;
    case 'bearish':
      return TrendingDown;
    default:
      return Minus;
  }
}

function getTrendColor(trend: MTFData['trend']): string {
  switch (trend) {
    case 'bullish':
      return 'text-green-500';
    case 'bearish':
      return 'text-red-500';
    default:
      return 'text-gray-400';
  }
}

function getTrendBg(trend: MTFData['trend']): string {
  switch (trend) {
    case 'bullish':
      return 'bg-green-500/10 border-green-500/20';
    case 'bearish':
      return 'bg-red-500/10 border-red-500/20';
    default:
      return 'bg-gray-500/10 border-gray-500/20';
  }
}

function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)}%`;
}

// ============================================
// Component
// ============================================

export function MTFChartOverlay({
  mainTimeframe,
  multiTimeframes,
  data,
  onTimeframeClick,
  isLoading = false,
  compact = false,
  position = 'top',
}: MTFChartOverlayProps) {
  // Map data by timeframe for quick lookup
  const dataByTimeframe = useMemo(() => {
    const map = new Map<Timeframe, MTFData>();
    data.forEach((d) => map.set(d.timeframe, d));
    return map;
  }, [data]);

  // Calculate overall alignment
  const alignmentStats = useMemo(() => {
    const mtfData = multiTimeframes
      .map((tf) => dataByTimeframe.get(tf))
      .filter(Boolean) as MTFData[];
    
    const aligned = mtfData.filter((d) => d.aligned).length;
    const total = mtfData.length;
    const percentage = total > 0 ? Math.round((aligned / total) * 100) : 0;

    return { aligned, total, percentage };
  }, [multiTimeframes, dataByTimeframe]);

  // Handle timeframe click
  const handleClick = useCallback(
    (tf: Timeframe) => {
      if (onTimeframeClick && isHigherTimeframe(tf, mainTimeframe)) {
        onTimeframeClick(tf);
      }
    },
    [onTimeframeClick, mainTimeframe]
  );

  // Render loading skeleton
  if (isLoading) {
    return (
      <div className="flex gap-2 animate-pulse">
        {multiTimeframes.map((tf) => (
          <div
            key={tf}
            className="h-10 w-24 rounded-md bg-muted"
          />
        ))}
      </div>
    );
  }

  // Render compact horizontal bar
  if (compact) {
    return (
      <div className="flex items-center gap-2 flex-wrap">
        {multiTimeframes.map((tf) => {
          const tfData = dataByTimeframe.get(tf);
          if (!tfData) return null;

          const TrendIcon = getTrendIcon(tfData.trend);

          return (
            <TooltipProvider key={tf}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge
                    variant="outline"
                    className={cn(
                      'gap-1 cursor-pointer transition-all',
                      getTrendBg(tfData.trend),
                      tfData.aligned && 'ring-1 ring-green-500/30'
                    )}
                    onClick={() => handleClick(tf)}
                  >
                    <TrendIcon className={cn('h-3 w-3', getTrendColor(tfData.trend))} />
                    <span className="font-medium">{TIMEFRAME_SHORT_LABELS[tf]}</span>
                    {tfData.aligned && (
                      <Check className="h-3 w-3 text-green-500" />
                    )}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <div className="space-y-1 text-xs">
                    <p className="font-medium">{TIMEFRAME_LABELS[tf]}</p>
                    <p className={getTrendColor(tfData.trend)}>
                      Trend: {tfData.trend.toUpperCase()}
                    </p>
                    <p>Change: {formatChange(tfData.change)}</p>
                    <p className="text-muted-foreground">
                      {tfData.aligned ? '✓ Aligned' : '✗ Not aligned'}
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        })}

        {/* Alignment Summary */}
        {alignmentStats.total > 0 && (
          <Badge
            variant="secondary"
            className={cn(
              'gap-1',
              alignmentStats.percentage >= 80
                ? 'bg-green-500/10 text-green-600'
                : alignmentStats.percentage >= 50
                ? 'bg-yellow-500/10 text-yellow-600'
                : 'bg-red-500/10 text-red-600'
            )}
          >
            {alignmentStats.aligned}/{alignmentStats.total} aligned
          </Badge>
        )}
      </div>
    );
  }

  // Render full overlay based on position
  const isHorizontal = position === 'top' || position === 'bottom';

  return (
    <Card className="border-border/50">
      <CardContent className={cn(
        'p-3',
        isHorizontal ? 'flex flex-wrap gap-2' : 'space-y-2'
      )}>
        {/* Header */}
        <div className={cn(
          'flex items-center gap-2',
          isHorizontal && 'w-full mb-1'
        )}>
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">MTF Analysis</span>
          <Badge variant="outline" className="text-xs">
            Main: {TIMEFRAME_SHORT_LABELS[mainTimeframe]}
          </Badge>
        </div>

        {/* MTF Items */}
        {multiTimeframes.map((tf) => {
          const tfData = dataByTimeframe.get(tf);
          if (!tfData) {
            return (
              <div
                key={tf}
                className={cn(
                  'flex items-center gap-2 p-2 rounded-md border border-dashed border-border/50',
                  isHorizontal ? 'flex-1 min-w-[140px]' : ''
                )}
              >
                <span className="text-sm text-muted-foreground">
                  {TIMEFRAME_SHORT_LABELS[tf]}
                </span>
                <span className="text-xs text-muted-foreground italic">
                  No data
                </span>
              </div>
            );
          }

          const TrendIcon = getTrendIcon(tfData.trend);
          const trendColor = getTrendColor(tfData.trend);
          const trendBg = getTrendBg(tfData.trend);

          return (
            <TooltipProvider key={tf}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    className={cn(
                      'h-auto p-2 justify-start gap-2 border transition-all',
                      trendBg,
                      tfData.aligned && 'ring-1 ring-green-500/30',
                      isHorizontal ? 'flex-1 min-w-[140px]' : 'w-full'
                    )}
                    onClick={() => handleClick(tf)}
                  >
                    {/* Trend Icon */}
                    <TrendIcon className={cn('h-4 w-4 shrink-0', trendColor)} />

                    {/* Content */}
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-xs">
                          {TIMEFRAME_SHORT_LABELS[tf]}
                        </span>
                        {tfData.aligned ? (
                          <Check className="h-3 w-3 text-green-500" />
                        ) : (
                          <X className="h-3 w-3 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={trendColor}>
                          {formatChange(tfData.change)}
                        </span>
                        {tfData.strength !== undefined && (
                          <span className="text-muted-foreground">
                            S:{tfData.strength}%
                          </span>
                        )}
                      </div>
                    </div>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side={isHorizontal ? 'bottom' : 'right'}>
                  <div className="space-y-2 text-xs max-w-xs">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-medium">{TIMEFRAME_LABELS[tf]}</span>
                      <Badge variant="outline" className={trendColor}>
                        {tfData.trend.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                      <span className="text-muted-foreground">Close:</span>
                      <span className="font-mono">{tfData.close.toFixed(2)}</span>
                      <span className="text-muted-foreground">Change:</span>
                      <span className={trendColor}>{formatChange(tfData.change)}</span>
                      {tfData.strength !== undefined && (
                        <>
                          <span className="text-muted-foreground">Strength:</span>
                          <span>{tfData.strength}%</span>
                        </>
                      )}
                      <span className="text-muted-foreground">Alignment:</span>
                      <span className={tfData.aligned ? 'text-green-500' : 'text-red-500'}>
                        {tfData.aligned ? '✓ Aligned' : '✗ Not aligned'}
                      </span>
                    </div>
                    {tfData.timestamp && (
                      <p className="text-muted-foreground text-[10px]">
                        Updated: {new Date(tfData.timestamp).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        })}

        {/* Alignment Summary */}
        {alignmentStats.total > 0 && (
          <div className={cn(
            'flex items-center gap-2 pt-2 border-t border-border/50',
            isHorizontal ? 'w-full mt-1' : ''
          )}>
            <AlertTriangle className={cn(
              'h-4 w-4',
              alignmentStats.percentage >= 80
                ? 'text-green-500'
                : alignmentStats.percentage >= 50
                ? 'text-yellow-500'
                : 'text-red-500'
            )} />
            <span className="text-xs text-muted-foreground">
              Alignment:
            </span>
            <div className="flex-1">
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full transition-all rounded-full',
                    alignmentStats.percentage >= 80
                      ? 'bg-green-500'
                      : alignmentStats.percentage >= 50
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  )}
                  style={{ width: `${alignmentStats.percentage}%` }}
                />
              </div>
            </div>
            <span className={cn(
              'text-xs font-medium',
              alignmentStats.percentage >= 80
                ? 'text-green-500'
                : alignmentStats.percentage >= 50
                ? 'text-yellow-500'
                : 'text-red-500'
            )}>
              {alignmentStats.percentage}%
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ============================================
// MTF Trend Badge Export
// ============================================

interface MTFTrendBadgeProps {
  trend: 'bullish' | 'bearish' | 'neutral';
  timeframe: Timeframe;
  aligned?: boolean;
  size?: 'sm' | 'md';
  onClick?: () => void;
}

export function MTFTrendBadge({
  trend,
  timeframe,
  aligned,
  size = 'md',
  onClick,
}: MTFTrendBadgeProps) {
  const TrendIcon = getTrendIcon(trend);
  const trendColor = getTrendColor(trend);
  const trendBg = getTrendBg(trend);

  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1 cursor-pointer transition-all',
        trendBg,
        aligned && 'ring-1 ring-green-500/30',
        size === 'sm' ? 'text-[10px] px-1.5' : 'text-xs px-2'
      )}
      onClick={onClick}
    >
      <TrendIcon className={cn(
        size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3',
        trendColor
      )} />
      <span className="font-medium">{TIMEFRAME_SHORT_LABELS[timeframe]}</span>
      {aligned !== undefined && (
        aligned ? (
          <Check className={cn(size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3', 'text-green-500')} />
        ) : (
          <X className={cn(size === 'sm' ? 'h-2.5 w-2.5' : 'h-3 w-3', 'text-red-500')} />
        )
      )}
    </Badge>
  );
}

// ============================================
// MTF Summary Bar Export
// ============================================

interface MTFSummaryBarProps {
  mainTrend: 'bullish' | 'bearish' | 'neutral';
  mtfConfirmations: number;
  totalMtf: number;
  signal?: 'STRONG_BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG_SELL';
}

export function MTFSummaryBar({
  mainTrend,
  mtfConfirmations,
  totalMtf,
  signal,
}: MTFSummaryBarProps) {
  const TrendIcon = getTrendIcon(mainTrend);
  const trendColor = getTrendColor(mainTrend);
  const percentage = totalMtf > 0 ? Math.round((mtfConfirmations / totalMtf) * 100) : 0;

  const getSignalColor = () => {
    switch (signal) {
      case 'STRONG_BUY':
        return 'bg-green-500 text-white';
      case 'BUY':
        return 'bg-green-500/80 text-white';
      case 'SELL':
        return 'bg-red-500/80 text-white';
      case 'STRONG_SELL':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-border/50">
      {/* Main Trend */}
      <div className="flex items-center gap-1.5">
        <TrendIcon className={cn('h-4 w-4', trendColor)} />
        <span className={cn('text-sm font-medium', trendColor)}>
          {mainTrend.toUpperCase()}
        </span>
      </div>

      {/* Alignment Bar */}
      <div className="flex-1">
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full transition-all rounded-full',
              percentage >= 80 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Confirmation Count */}
      <span className="text-xs text-muted-foreground">
        {mtfConfirmations}/{totalMtf}
      </span>

      {/* Signal Badge */}
      {signal && (
        <Badge className={cn('text-[10px] font-medium', getSignalColor())}>
          {signal.replace('_', ' ')}
        </Badge>
      )}
    </div>
  );
}
