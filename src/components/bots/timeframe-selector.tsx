/**
 * Timeframe Selector Component
 * 
 * Production-ready multi-timeframe selector for CITARION trading platform.
 * Provides main timeframe dropdown and multi-timeframe selection with validation.
 * 
 * @module components/bots/timeframe-selector
 */

'use client';

import { useMemo, useCallback } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Clock, Layers, Info, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Timeframe,
  TIMEFRAME_ORDER,
  TIMEFRAME_LABELS,
  TIMEFRAME_SHORT_LABELS,
  getTimeframeMs,
  isHigherTimeframe,
  getHigherTimeframes,
  timeframeToMinutes,
} from '@/lib/trading/types/timeframe';

// ============================================
// Types
// ============================================

interface TimeframeSelectorProps {
  /** Currently selected main timeframe */
  value: Timeframe;
  /** Callback when main timeframe changes */
  onChange: (timeframe: Timeframe) => void;
  /** Optional label for the selector */
  label?: string;
  /** Whether the selector is disabled */
  disabled?: boolean;
  /** Whether to show multi-timeframe selection */
  showMultiTimeframe?: boolean;
  /** Currently selected multi-timeframes */
  multiTimeframeValue?: Timeframe[];
  /** Callback when multi-timeframe selection changes */
  onMultiTimeframeChange?: (timeframes: Timeframe[]) => void;
  /** Maximum number of multi-timeframes allowed */
  maxMtf?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show compact variant */
  compact?: boolean;
}

/** Common timeframes for quick selection */
const COMMON_TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '1h', '4h', '1d'];

// ============================================
// Component
// ============================================

export function TimeframeSelector({
  value,
  onChange,
  label = 'Timeframe',
  disabled = false,
  showMultiTimeframe = false,
  multiTimeframeValue = [],
  onMultiTimeframeChange,
  maxMtf = 3,
  size = 'md',
  compact = false,
}: TimeframeSelectorProps) {
  // Get available higher timeframes for MTF selection
  const availableMtfOptions = useMemo(() => {
    return getHigherTimeframes(value);
  }, [value]);

  // Format milliseconds to readable duration
  const formatDuration = useCallback((tf: Timeframe): string => {
    const ms = getTimeframeMs(tf);
    const minutes = Math.floor(ms / (60 * 1000));
    const hours = Math.floor(ms / (60 * 60 * 1000));
    const days = Math.floor(ms / (24 * 60 * 60 * 1000));

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''}`;
    }
    if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    }
    return `${minutes} min`;
  }, []);

  // Toggle multi-timeframe selection
  const toggleMtf = useCallback(
    (tf: Timeframe) => {
      if (!onMultiTimeframeChange) return;

      const isSelected = multiTimeframeValue.includes(tf);
      if (isSelected) {
        onMultiTimeframeChange(multiTimeframeValue.filter((t) => t !== tf));
      } else if (multiTimeframeValue.length < maxMtf) {
        onMultiTimeframeChange([...multiTimeframeValue, tf]);
      }
    },
    [multiTimeframeValue, onMultiTimeframeChange, maxMtf]
  );

  // Handle main timeframe change - clear invalid MTF selections
  const handleMainChange = useCallback(
    (newTf: Timeframe) => {
      onChange(newTf);
      // Clear any MTF selections that are no longer valid
      if (onMultiTimeframeChange && multiTimeframeValue.length > 0) {
        const validMtf = multiTimeframeValue.filter((tf) => isHigherTimeframe(tf, newTf));
        onMultiTimeframeChange(validMtf);
      }
    },
    [onChange, onMultiTimeframeChange, multiTimeframeValue]
  );

  // Get size classes
  const sizeClasses = {
    sm: 'h-8 text-xs',
    md: 'h-9 text-sm',
    lg: 'h-10 text-base',
  };

  const buttonSizeClasses = {
    sm: 'h-7 px-2 text-xs',
    md: 'h-8 px-2.5 text-xs',
    lg: 'h-9 px-3 text-sm',
  };

  return (
    <div className="space-y-3">
      {/* Main Timeframe Selector */}
      <div className="space-y-1.5">
        {!compact && (
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            {label}
          </label>
        )}
        <div className="flex items-center gap-2">
          <Select
            value={value}
            onValueChange={(v) => handleMainChange(v as Timeframe)}
            disabled={disabled}
          >
            <SelectTrigger className={cn('w-full', sizeClasses[size])}>
              <SelectValue placeholder="Select timeframe">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{TIMEFRAME_SHORT_LABELS[value]}</span>
                  {!compact && (
                    <span className="text-muted-foreground text-xs">
                      ({formatDuration(value)})
                    </span>
                  )}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {TIMEFRAME_ORDER.map((tf) => (
                <SelectItem
                  key={tf}
                  value={tf}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{TIMEFRAME_SHORT_LABELS[tf]}</span>
                    <span className="text-muted-foreground text-xs">
                      {TIMEFRAME_LABELS[tf]}
                    </span>
                  </div>
                  {tf === value && <Check className="h-4 w-4 text-primary ml-auto" />}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Info Tooltip */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn('shrink-0', sizeClasses[size])}
                  disabled={disabled}
                >
                  <Info className="h-4 w-4 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" className="max-w-xs">
                <div className="space-y-1.5 text-xs">
                  <p className="font-medium">Timeframe Info</p>
                  <p>
                    <span className="text-muted-foreground">Duration:</span>{' '}
                    {formatDuration(value)}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Milliseconds:</span>{' '}
                    {getTimeframeMs(value).toLocaleString()}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Minutes:</span>{' '}
                    {timeframeToMinutes(value)}
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Multi-Timeframe Selection */}
      {showMultiTimeframe && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Layers className="h-4 w-4 text-muted-foreground" />
            Multi-Timeframe Analysis
            <Badge variant="outline" className="text-xs">
              {multiTimeframeValue.length}/{maxMtf}
            </Badge>
          </label>

          {availableMtfOptions.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">
              No higher timeframes available for {TIMEFRAME_SHORT_LABELS[value]}
            </p>
          ) : (
            <>
              {/* MTF Selection Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {availableMtfOptions.map((tf) => {
                  const isSelected = multiTimeframeValue.includes(tf);
                  const isDisabled = !isSelected && multiTimeframeValue.length >= maxMtf;

                  return (
                    <TooltipProvider key={tf}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant={isSelected ? 'default' : 'outline'}
                            size="sm"
                            className={cn(
                              buttonSizeClasses[size],
                              isSelected && 'bg-green-500 hover:bg-green-600 text-white'
                            )}
                            onClick={() => toggleMtf(tf)}
                            disabled={disabled || isDisabled}
                          >
                            {TIMEFRAME_SHORT_LABELS[tf]}
                            {isSelected && (
                              <Badge
                                variant="secondary"
                                className="ml-1.5 h-4 px-1 text-[10px] bg-white/20 text-white"
                              >
                                <Check className="h-2.5 w-2.5" />
                              </Badge>
                            )}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="space-y-1 text-xs">
                            <p className="font-medium">{TIMEFRAME_LABELS[tf]}</p>
                            <p className="text-muted-foreground">
                              {formatDuration(tf)} ({timeframeToMinutes(tf)} min)
                            </p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  );
                })}
              </div>

              {/* Selected MTF Summary */}
              {multiTimeframeValue.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs text-muted-foreground">Selected:</span>
                  {multiTimeframeValue.map((tf) => (
                    <Badge
                      key={tf}
                      variant="secondary"
                      className="bg-green-500/10 text-green-600 border-green-500/20 gap-1"
                    >
                      <Check className="h-3 w-3" />
                      {TIMEFRAME_SHORT_LABELS[tf]}
                      {onMultiTimeframeChange && (
                        <button
                          onClick={() => toggleMtf(tf)}
                          className="ml-1 hover:bg-green-500/20 rounded-full p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Helper Text */}
              <p className="text-xs text-muted-foreground">
                Select up to {maxMtf} higher timeframes for multi-timeframe confirmation
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================
// Compact Variant Export
// ============================================

export function TimeframeSelectorCompact({
  value,
  onChange,
  disabled = false,
}: Pick<TimeframeSelectorProps, 'value' | 'onChange' | 'disabled'>) {
  return (
    <Select
      value={value}
      onValueChange={(v) => onChange(v as Timeframe)}
      disabled={disabled}
    >
      <SelectTrigger className="h-8 w-24">
        <SelectValue>
          <span className="font-semibold text-xs">{TIMEFRAME_SHORT_LABELS[value]}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {COMMON_TIMEFRAMES.map((tf) => (
          <SelectItem key={tf} value={tf}>
            <span className="font-medium">{TIMEFRAME_SHORT_LABELS[tf]}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// ============================================
// MTF Badges Export
// ============================================

interface MTFBadgesProps {
  timeframes: Timeframe[];
  onRemove?: (timeframe: Timeframe) => void;
  maxDisplay?: number;
  size?: 'sm' | 'md';
}

export function MTFBadges({
  timeframes,
  onRemove,
  maxDisplay = 3,
  size = 'sm',
}: MTFBadgesProps) {
  const displayTimeframes = timeframes.slice(0, maxDisplay);
  const remaining = timeframes.length - maxDisplay;

  return (
    <div className="flex flex-wrap gap-1">
      {displayTimeframes.map((tf) => (
        <Badge
          key={tf}
          variant="secondary"
          className={cn(
            'gap-1 bg-green-500/10 text-green-600 border-green-500/20',
            size === 'sm' ? 'text-[10px] px-1.5' : 'text-xs px-2'
          )}
        >
          <Layers className="h-3 w-3" />
          {TIMEFRAME_SHORT_LABELS[tf]}
          {onRemove && (
            <button
              onClick={() => onRemove(tf)}
              className="ml-0.5 hover:bg-green-500/20 rounded-full"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </Badge>
      ))}
      {remaining > 0 && (
        <Badge variant="outline" className={size === 'sm' ? 'text-[10px]' : 'text-xs'}>
          +{remaining} more
        </Badge>
      )}
    </div>
  );
}
