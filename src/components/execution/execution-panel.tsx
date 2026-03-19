'use client';

/**
 * Execution Panel Component
 * 
 * Institutional-grade execution panel for Smart Order Router.
 * Provides UI for configuring and monitoring order execution with
 * TWAP, VWAP, Iceberg, and SOR strategies.
 * 
 * @created 2026-01 - Task 3
 */

import { useState, useCallback, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Activity,
  DollarSign,
  Timer,
  BarChart3,
  RefreshCw,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { ExecutionStrategy, UrgencyLevel, OrderSide } from '@/lib/execution/smart-order-router';

// ============================================================================
// TYPES
// ============================================================================

interface ExecutionConfig {
  symbol: string;
  side: OrderSide;
  size: string;
  strategy: ExecutionStrategy;
  urgency: UrgencyLevel;
  targetPrice?: string;
  maxSlippage: number;
  timeLimit?: number;
  participation?: number;
}

interface VenueDisplay {
  exchangeId: string;
  size: string;
  price: string;
  estimatedFillTime: number;
  estimatedSlippage: number;
  score: number;
}

interface ExecutionProgress {
  status: 'idle' | 'routing' | 'executing' | 'completed' | 'failed';
  progress: number;
  filledSize: string;
  avgPrice: string;
  slippage: number;
  fees: string;
  elapsedTime: number;
  remainingTime?: number;
}

interface StrategyConfig {
  twap: {
    durationMinutes: number;
    intervalSeconds: number;
    randomizePercent: number;
    skipOnToxicFlow: boolean;
  };
  vwap: {
    participationRate: number;
    maxParticipation: number;
  };
  iceberg: {
    displaySizePercent: number;
    refreshMinMs: number;
    refreshMaxMs: number;
    postOnly: boolean;
    priceOffsetBps: number;
  };
}

// ============================================================================
// CONSTANTS
// ============================================================================

const STRATEGY_LABELS: Record<ExecutionStrategy, string> = {
  MARKET: 'Market',
  LIMIT: 'Limit',
  TWAP: 'TWAP',
  VWAP: 'VWAP',
  ICEBERG: 'Iceberg',
  SOR: 'Smart Router',
};

const STRATEGY_DESCRIPTIONS: Record<ExecutionStrategy, string> = {
  MARKET: 'Immediate execution at market price',
  LIMIT: 'Limit order at specified price',
  TWAP: 'Time-weighted average price execution',
  VWAP: 'Volume-weighted average price execution',
  ICEBERG: 'Hidden size with visible display portion',
  SOR: 'Automatically select optimal strategy',
};

const URGENCY_LABELS: Record<UrgencyLevel, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
};

const URGENCY_COLORS: Record<UrgencyLevel, string> = {
  LOW: 'bg-green-500/10 text-green-600 border-green-200',
  MEDIUM: 'bg-yellow-500/10 text-yellow-600 border-yellow-200',
  HIGH: 'bg-red-500/10 text-red-600 border-red-200',
};

const EXCHANGES = [
  { id: 'binance', name: 'Binance' },
  { id: 'bybit', name: 'Bybit' },
  { id: 'okx', name: 'OKX' },
  { id: 'bitget', name: 'Bitget' },
  { id: 'bingx', name: 'BingX' },
];

const DEFAULT_CONFIG: ExecutionConfig = {
  symbol: 'BTCUSDT',
  side: 'BUY',
  size: '1.0',
  strategy: 'SOR',
  urgency: 'MEDIUM',
  maxSlippage: 50,
  participation: 5,
};

const DEFAULT_STRATEGY_CONFIG: StrategyConfig = {
  twap: {
    durationMinutes: 30,
    intervalSeconds: 30,
    randomizePercent: 20,
    skipOnToxicFlow: true,
  },
  vwap: {
    participationRate: 5,
    maxParticipation: 10,
  },
  iceberg: {
    displaySizePercent: 10,
    refreshMinMs: 1000,
    refreshMaxMs: 3000,
    postOnly: true,
    priceOffsetBps: 1,
  },
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function ExecutionPanel() {
  // State
  const [config, setConfig] = useState<ExecutionConfig>(DEFAULT_CONFIG);
  const [strategyConfig, setStrategyConfig] = useState<StrategyConfig>(DEFAULT_STRATEGY_CONFIG);
  const [progress, setProgress] = useState<ExecutionProgress>({
    status: 'idle',
    progress: 0,
    filledSize: '0',
    avgPrice: '0',
    slippage: 0,
    fees: '0',
    elapsedTime: 0,
  });
  const [venues, setVenues] = useState<VenueDisplay[]>([]);
  const [isEstimating, setIsEstimating] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Handlers
  const handleStrategyChange = useCallback((value: string) => {
    setConfig(prev => ({ ...prev, strategy: value as ExecutionStrategy }));
  }, []);

  const handleUrgencyChange = useCallback((value: string) => {
    setConfig(prev => ({ ...prev, urgency: value as UrgencyLevel }));
  }, []);

  const handleSideChange = useCallback((value: string) => {
    setConfig(prev => ({ ...prev, side: value as OrderSide }));
  }, []);

  const handleInputChange = useCallback((field: keyof ExecutionConfig, value: string | number) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleStrategyConfigChange = useCallback(
    (strategy: keyof StrategyConfig, field: string, value: number | boolean) => {
      setStrategyConfig(prev => ({
        ...prev,
        [strategy]: { ...prev[strategy], [field]: value },
      }));
    },
    []
  );

  // Estimate routing
  const estimateRouting = useCallback(async () => {
    setIsEstimating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock venue data
    const mockVenues: VenueDisplay[] = [
      {
        exchangeId: 'binance',
        size: (parseFloat(config.size) * 0.4).toFixed(4),
        price: '97500.00',
        estimatedFillTime: 45,
        estimatedSlippage: 2.5,
        score: 85.2,
      },
      {
        exchangeId: 'bybit',
        size: (parseFloat(config.size) * 0.35).toFixed(4),
        price: '97502.50',
        estimatedFillTime: 55,
        estimatedSlippage: 3.1,
        score: 82.7,
      },
      {
        exchangeId: 'okx',
        size: (parseFloat(config.size) * 0.25).toFixed(4),
        price: '97501.00',
        estimatedFillTime: 60,
        estimatedSlippage: 2.8,
        score: 78.5,
      },
    ];
    
    setVenues(mockVenues);
    setIsEstimating(false);
  }, [config.size]);

  // Execute order
  const executeOrder = useCallback(async () => {
    setProgress({
      status: 'routing',
      progress: 0,
      filledSize: '0',
      avgPrice: '0',
      slippage: 0,
      fees: '0',
      elapsedTime: 0,
    });

    // Simulate execution
    const totalSteps = 20;
    for (let i = 1; i <= totalSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const pct = (i / totalSteps) * 100;
      const filledSize = (parseFloat(config.size) * (pct / 100)).toFixed(4);
      
      setProgress(prev => ({
        ...prev,
        status: 'executing',
        progress: pct,
        filledSize,
        avgPrice: '97501.50',
        slippage: 2.7,
        fees: '9.75',
        elapsedTime: i * 200,
        remainingTime: (totalSteps - i) * 200,
      }));
    }

    setProgress(prev => ({
      ...prev,
      status: 'completed',
      progress: 100,
      remainingTime: 0,
    }));
  }, [config.size]);

  // Reset
  const handleReset = useCallback(() => {
    setProgress({
      status: 'idle',
      progress: 0,
      filledSize: '0',
      avgPrice: '0',
      slippage: 0,
      fees: '0',
      elapsedTime: 0,
    });
    setVenues([]);
  }, []);

  // Computed values
  const estimatedTime = useMemo(() => {
    switch (config.strategy) {
      case 'TWAP':
        return strategyConfig.twap.durationMinutes;
      case 'VWAP':
        return 60; // Default 1 hour
      case 'ICEBERG':
        return Math.ceil(parseFloat(config.size) / (parseFloat(config.size) * strategyConfig.iceberg.displaySizePercent / 100)) * 2;
      default:
        return 0.1; // ~6 seconds for market/limit
    }
  }, [config.strategy, config.size, strategyConfig]);

  const totalEstimatedSlippage = useMemo(() => {
    if (venues.length === 0) return 0;
    return venues.reduce((sum, v) => sum + v.estimatedSlippage, 0) / venues.length;
  }, [venues]);

  // Render
  return (
    <TooltipProvider>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Configuration */}
        <div className="lg:col-span-1 space-y-4">
          {/* Order Configuration Card */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Order Configuration
              </CardTitle>
              <CardDescription>
                Configure your order parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Symbol */}
              <div className="space-y-2">
                <Label htmlFor="symbol">Symbol</Label>
                <Input
                  id="symbol"
                  value={config.symbol}
                  onChange={(e) => handleInputChange('symbol', e.target.value)}
                  placeholder="BTCUSDT"
                />
              </div>

              {/* Side */}
              <div className="space-y-2">
                <Label>Side</Label>
                <div className="flex gap-2">
                  <Button
                    variant={config.side === 'BUY' ? 'default' : 'outline'}
                    className={`flex-1 ${config.side === 'BUY' ? 'bg-green-600 hover:bg-green-700' : ''}`}
                    onClick={() => handleSideChange('BUY')}
                  >
                    <TrendingUp className="h-4 w-4 mr-1" />
                    Buy
                  </Button>
                  <Button
                    variant={config.side === 'SELL' ? 'destructive' : 'outline'}
                    className="flex-1"
                    onClick={() => handleSideChange('SELL')}
                  >
                    <TrendingDown className="h-4 w-4 mr-1" />
                    Sell
                  </Button>
                </div>
              </div>

              {/* Size */}
              <div className="space-y-2">
                <Label htmlFor="size">Size</Label>
                <Input
                  id="size"
                  type="number"
                  value={config.size}
                  onChange={(e) => handleInputChange('size', e.target.value)}
                  placeholder="1.0"
                />
              </div>

              {/* Strategy */}
              <div className="space-y-2">
                <Label>Execution Strategy</Label>
                <Select value={config.strategy} onValueChange={handleStrategyChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SOR">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Smart Router (Auto)
                      </div>
                    </SelectItem>
                    <SelectItem value="MARKET">Market</SelectItem>
                    <SelectItem value="LIMIT">Limit</SelectItem>
                    <SelectItem value="TWAP">TWAP</SelectItem>
                    <SelectItem value="VWAP">VWAP</SelectItem>
                    <SelectItem value="ICEBERG">Iceberg</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {STRATEGY_DESCRIPTIONS[config.strategy]}
                </p>
              </div>

              {/* Urgency */}
              <div className="space-y-2">
                <Label>Urgency</Label>
                <Select value={config.urgency} onValueChange={handleUrgencyChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Target Price (for limit orders) */}
              {config.strategy === 'LIMIT' && (
                <div className="space-y-2">
                  <Label htmlFor="targetPrice">Target Price</Label>
                  <Input
                    id="targetPrice"
                    type="number"
                    value={config.targetPrice ?? ''}
                    onChange={(e) => handleInputChange('targetPrice', e.target.value)}
                    placeholder="97500.00"
                  />
                </div>
              )}

              {/* Max Slippage */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="maxSlippage">Max Slippage (bps)</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Maximum acceptable slippage in basis points</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="maxSlippage"
                  type="number"
                  value={config.maxSlippage}
                  onChange={(e) => handleInputChange('maxSlippage', parseInt(e.target.value))}
                />
              </div>

              {/* Advanced Toggle */}
              <Button
                variant="ghost"
                className="w-full text-muted-foreground"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                {showAdvanced ? 'Hide' : 'Show'} Advanced Settings
              </Button>

              {/* Advanced Settings */}
              {showAdvanced && (
                <div className="space-y-4 pt-2 border-t">
                  {/* TWAP Settings */}
                  {config.strategy === 'TWAP' && (
                    <>
                      <div className="space-y-2">
                        <Label>Duration (minutes)</Label>
                        <Input
                          type="number"
                          value={strategyConfig.twap.durationMinutes}
                          onChange={(e) => handleStrategyConfigChange('twap', 'durationMinutes', parseInt(e.target.value))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Interval (seconds)</Label>
                        <Input
                          type="number"
                          value={strategyConfig.twap.intervalSeconds}
                          onChange={(e) => handleStrategyConfigChange('twap', 'intervalSeconds', parseInt(e.target.value))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Skip on Toxic Flow</Label>
                        <Switch
                          checked={strategyConfig.twap.skipOnToxicFlow}
                          onCheckedChange={(checked) => handleStrategyConfigChange('twap', 'skipOnToxicFlow', checked)}
                        />
                      </div>
                    </>
                  )}

                  {/* VWAP Settings */}
                  {config.strategy === 'VWAP' && (
                    <>
                      <div className="space-y-2">
                        <Label>Participation Rate (%)</Label>
                        <Slider
                          value={[strategyConfig.vwap.participationRate]}
                          onValueChange={([value]) => handleStrategyConfigChange('vwap', 'participationRate', value)}
                          max={strategyConfig.vwap.maxParticipation}
                          step={0.5}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{strategyConfig.vwap.participationRate}%</span>
                          <span>Max: {strategyConfig.vwap.maxParticipation}%</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Iceberg Settings */}
                  {config.strategy === 'ICEBERG' && (
                    <>
                      <div className="space-y-2">
                        <Label>Display Size (%)</Label>
                        <Slider
                          value={[strategyConfig.iceberg.displaySizePercent]}
                          onValueChange={([value]) => handleStrategyConfigChange('iceberg', 'displaySizePercent', value)}
                          max={50}
                          step={1}
                        />
                        <span className="text-xs text-muted-foreground">{strategyConfig.iceberg.displaySizePercent}% visible</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Post-Only</Label>
                        <Switch
                          checked={strategyConfig.iceberg.postOnly}
                          onCheckedChange={(checked) => handleStrategyConfigChange('iceberg', 'postOnly', checked)}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              className="flex-1"
              onClick={estimateRouting}
              disabled={isEstimating || progress.status === 'executing'}
              variant="outline"
            >
              {isEstimating ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <BarChart3 className="h-4 w-4 mr-2" />
              )}
              Estimate
            </Button>
            <Button
              className="flex-1"
              onClick={executeOrder}
              disabled={progress.status === 'executing' || progress.status === 'routing'}
            >
              <Zap className="h-4 w-4 mr-2" />
              Execute
            </Button>
          </div>
        </div>

        {/* Right Column - Results & Venues */}
        <div className="lg:col-span-2 space-y-4">
          {/* Execution Progress */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Execution Progress
                </CardTitle>
                <Badge className={URGENCY_COLORS[config.urgency]}>
                  {URGENCY_LABELS[config.urgency]} Urgency
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {progress.status === 'idle' && 'Ready'}
                    {progress.status === 'routing' && 'Routing order...'}
                    {progress.status === 'executing' && 'Executing...'}
                    {progress.status === 'completed' && 'Completed'}
                    {progress.status === 'failed' && 'Failed'}
                  </span>
                  <span className="font-medium">{progress.progress.toFixed(1)}%</span>
                </div>
                <Progress 
                  value={progress.progress} 
                  className={`h-2 ${progress.status === 'completed' ? 'bg-green-100' : ''}`}
                />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Filled Size</p>
                  <p className="text-lg font-semibold">{progress.filledSize}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Avg Price</p>
                  <p className="text-lg font-semibold">${progress.avgPrice}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Slippage</p>
                  <p className="text-lg font-semibold">
                    <span className={progress.slippage > 10 ? 'text-red-500' : ''}>
                      {progress.slippage.toFixed(1)} bps
                    </span>
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Fees</p>
                  <p className="text-lg font-semibold">${progress.fees}</p>
                </div>
              </div>

              {/* Time Info */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Timer className="h-4 w-4" />
                  <span>Elapsed: {(progress.elapsedTime / 1000).toFixed(1)}s</span>
                </div>
                {progress.remainingTime !== undefined && progress.remainingTime > 0 && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Remaining: {(progress.remainingTime / 1000).toFixed(1)}s</span>
                  </div>
                )}
              </div>

              {/* Completed Actions */}
              {progress.status === 'completed' && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    New Order
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Estimated Metrics */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Estimated Execution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Est. Time</p>
                  <p className="text-lg font-semibold flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {estimatedTime < 1 
                      ? `${(estimatedTime * 60).toFixed(0)}s`
                      : `${estimatedTime.toFixed(0)}m`}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Est. Slippage</p>
                  <p className="text-lg font-semibold">
                    {totalEstimatedSlippage.toFixed(1)} bps
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Est. Fees</p>
                  <p className="text-lg font-semibold">
                    ${(parseFloat(config.size) * 97500 * 0.0004).toFixed(2)}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Venues</p>
                  <p className="text-lg font-semibold flex items-center gap-1">
                    <Layers className="h-4 w-4" />
                    {venues.length || '-'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Venue Breakdown */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Layers className="h-5 w-5" />
                Venue Breakdown
              </CardTitle>
              <CardDescription>
                Routing allocation across exchanges
              </CardDescription>
            </CardHeader>
            <CardContent>
              {venues.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Layers className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>Click &quot;Estimate&quot; to see venue routing</p>
                </div>
              ) : (
                <ScrollArea className="max-h-64">
                  <div className="space-y-3">
                    {venues.map((venue, index) => (
                      <div
                        key={venue.exchangeId}
                        className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium capitalize">{venue.exchangeId}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{venue.size} @ ${venue.price}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="text-right">
                            <p className="text-muted-foreground">Slippage</p>
                            <p className="font-medium">{venue.estimatedSlippage.toFixed(1)} bps</p>
                          </div>
                          <div className="text-right">
                            <p className="text-muted-foreground">Latency</p>
                            <p className="font-medium">{venue.estimatedFillTime}ms</p>
                          </div>
                          <div className="text-right">
                            <p className="text-muted-foreground">Score</p>
                            <p className="font-semibold text-green-600">{venue.score.toFixed(1)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>

          {/* Strategy Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5" />
                Strategy Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <Timer className="h-4 w-4" />
                      TWAP (Time-Weighted Average Price)
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Slices the order evenly over time. Best for large orders where timing is flexible.
                      Reduces market impact by spreading execution.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      VWAP (Volume-Weighted Average Price)
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Executes proportionally to market volume. Follows the natural flow of the market.
                      Ideal for algorithm-friendly execution.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <Layers className="h-4 w-4" />
                      Iceberg
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Hides true order size by showing only a small portion. Protects against 
                      information leakage and front-running.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      Smart Router
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Automatically selects the optimal strategy based on order size, urgency, 
                      and market conditions.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default ExecutionPanel;
