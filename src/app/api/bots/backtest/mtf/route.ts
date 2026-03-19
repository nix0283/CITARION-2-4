/**
 * MTF Backtest API Routes
 * 
 * Endpoints for running multi-timeframe backtests.
 * Validates timeframes, fetches candles, and runs the MTF backtest engine.
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  Timeframe,
  TIMEFRAME_ORDER,
  getTimeframeIndex,
  isHigherTimeframe,
  isValidTimeframe,
  getTimeframeMs,
} from '@/lib/trading/types/timeframe';
import {
  MTFBacktestEngine,
  MTFBacktestConfig,
  MTFBacktestResult,
  MTFStrategy,
  createDefaultMTFConfig,
} from '@/lib/backtesting/mtf-backtest';
import { Candle } from '@/lib/common-types';
import { db } from '@/lib/db';

// In-memory cache for backtest results (in production, use Redis)
const backtestCache = new Map<string, { result: MTFBacktestResult; timestamp: number }>();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

// =============================================================================
// POST /api/bots/backtest/mtf - Run MTF backtest
// =============================================================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      symbol,
      mainTimeframe,
      multiTimeframes,
      strategy,
      initialCapital,
      positionSize,
      stopLoss,
      takeProfit,
      feeRate,
      mtfAlignmentThreshold,
      lookbackPeriods,
      // Optional: provide candle data directly
      candles,
      mtfCandles,
    } = body;

    // Validate main timeframe
    if (!mainTimeframe || !isValidTimeframe(mainTimeframe)) {
      return NextResponse.json(
        { error: `Invalid main timeframe: ${mainTimeframe}` },
        { status: 400 }
      );
    }

    // Validate multi-timeframes
    const validatedMTF: Timeframe[] = [];
    if (Array.isArray(multiTimeframes)) {
      for (const tf of multiTimeframes) {
        if (!isValidTimeframe(tf)) {
          return NextResponse.json(
            { error: `Invalid multi-timeframe: ${tf}` },
            { status: 400 }
          );
        }

        if (!isHigherTimeframe(tf as Timeframe, mainTimeframe as Timeframe)) {
          return NextResponse.json(
            {
              error: `Multi-timeframe ${tf} must be higher than main timeframe ${mainTimeframe}`,
            },
            { status: 400 }
          );
        }

        validatedMTF.push(tf as Timeframe);
      }

      // Limit to max 3 MTF
      if (validatedMTF.length > 3) {
        return NextResponse.json(
          { error: 'Maximum 3 multi-timeframes allowed' },
          { status: 400 }
        );
      }
    }

    // Validate strategy
    const validStrategies: MTFStrategy[] = ['TREND_FOLLOW', 'MEAN_REVERT', 'BREAKOUT'];
    if (strategy && !validStrategies.includes(strategy)) {
      return NextResponse.json(
        { error: `Invalid strategy: ${strategy}. Must be one of: ${validStrategies.join(', ')}` },
        { status: 400 }
      );
    }

    // Validate numeric parameters
    if (initialCapital !== undefined && initialCapital <= 0) {
      return NextResponse.json(
        { error: 'Initial capital must be positive' },
        { status: 400 }
      );
    }

    if (positionSize !== undefined && (positionSize <= 0 || positionSize > 100)) {
      return NextResponse.json(
        { error: 'Position size must be between 0 and 100' },
        { status: 400 }
      );
    }

    if (mtfAlignmentThreshold !== undefined && (mtfAlignmentThreshold < 0 || mtfAlignmentThreshold > 1)) {
      return NextResponse.json(
        { error: 'MTF alignment threshold must be between 0 and 1' },
        { status: 400 }
      );
    }

    // Build config
    const config: MTFBacktestConfig = {
      symbol: symbol || 'BTCUSDT',
      mainTimeframe: mainTimeframe as Timeframe,
      multiTimeframes: validatedMTF,
      strategy: strategy || 'TREND_FOLLOW',
      initialCapital: initialCapital || 10000,
      positionSize: positionSize || 10,
      stopLoss,
      takeProfit,
      feeRate: feeRate || 0.1,
      mtfAlignmentThreshold: mtfAlignmentThreshold || 0.7,
      lookbackPeriods: lookbackPeriods || 50,
    };

    // Get candle data
    let mainCandleData: Candle[] = [];
    let mtfCandleData: Map<Timeframe, Candle[]> = new Map();

    if (candles && mtfCandles) {
      // Use provided candle data
      mainCandleData = candles;
      
      for (const [tf, data] of Object.entries(mtfCandles)) {
        if (isValidTimeframe(tf)) {
          mtfCandleData.set(tf as Timeframe, data as Candle[]);
        }
      }
    } else {
      // Fetch candles from database or generate demo data
      const candleResult = await fetchCandles(config.symbol, config.mainTimeframe, validatedMTF);
      mainCandleData = candleResult.mainCandles;
      mtfCandleData = candleResult.mtfCandles;
    }

    // Validate candle data
    if (mainCandleData.length === 0) {
      return NextResponse.json(
        { error: 'No candle data available for main timeframe' },
        { status: 400 }
      );
    }

    if (mainCandleData.length < config.lookbackPeriods) {
      return NextResponse.json(
        { error: `Insufficient candles: need at least ${config.lookbackPeriods}, got ${mainCandleData.length}` },
        { status: 400 }
      );
    }

    // Verify all MTF data is available
    for (const tf of validatedMTF) {
      const tfData = mtfCandleData.get(tf);
      if (!tfData || tfData.length === 0) {
        return NextResponse.json(
          { error: `No candle data available for timeframe: ${tf}` },
          { status: 400 }
        );
      }
    }

    // Run backtest
    const engine = new MTFBacktestEngine(config);
    const result = await engine.run(mainCandleData, mtfCandleData);

    // Cache result
    const backtestId = generateBacktestId(config);
    backtestCache.set(backtestId, {
      result,
      timestamp: Date.now(),
    });

    // Clean old cache entries
    cleanCache();

    return NextResponse.json({
      success: true,
      backtestId,
      result,
    });
  } catch (error) {
    console.error('MTF Backtest error:', error);
    return NextResponse.json(
      {
        error: 'Backtest failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

// =============================================================================
// GET /api/bots/backtest/mtf - Get cached backtest results
// =============================================================================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const backtestId = searchParams.get('backtestId');

    if (!backtestId) {
      return NextResponse.json(
        { error: 'backtestId parameter is required' },
        { status: 400 }
      );
    }

    const cached = backtestCache.get(backtestId);

    if (!cached) {
      return NextResponse.json(
        { error: 'Backtest result not found or expired' },
        { status: 404 }
      );
    }

    // Check if cache is still valid
    if (Date.now() - cached.timestamp > CACHE_TTL_MS) {
      backtestCache.delete(backtestId);
      return NextResponse.json(
        { error: 'Backtest result expired' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      backtestId,
      result: cached.result,
      cachedAt: cached.timestamp,
    });
  } catch (error) {
    console.error('Error fetching backtest result:', error);
    return NextResponse.json(
      { error: 'Failed to fetch backtest result' },
      { status: 500 }
    );
  }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Fetch candles for main and MTF timeframes.
 * In production, this would fetch from database or exchange API.
 */
async function fetchCandles(
  symbol: string,
  mainTimeframe: Timeframe,
  multiTimeframes: Timeframe[]
): Promise<{ mainCandles: Candle[]; mtfCandles: Map<Timeframe, Candle[]> }> {
  const mainCandles: Candle[] = [];
  const mtfCandles = new Map<Timeframe, Candle[]>();

  // Try to fetch from market price cache first
  try {
    // For demo purposes, generate sample candle data
    // In production, replace with actual data fetching from exchange
    
    // Generate main timeframe candles
    const mainCount = 200;
    const mainMs = getTimeframeMs(mainTimeframe);
    const now = Date.now();
    const basePrice = 50000; // Base price for demo
    
    for (let i = 0; i < mainCount; i++) {
      const timestamp = now - (mainCount - i) * mainMs;
      const volatility = 0.02;
      const change = (Math.random() - 0.5) * 2 * volatility;
      const prevClose = mainCandles.length > 0 ? mainCandles[mainCandles.length - 1].close : basePrice;
      
      const open = prevClose;
      const close = prevClose * (1 + change);
      const high = Math.max(open, close) * (1 + Math.random() * 0.01);
      const low = Math.min(open, close) * (1 - Math.random() * 0.01);
      const volume = 1000 + Math.random() * 5000;
      
      mainCandles.push({
        timestamp,
        open,
        high,
        low,
        close,
        volume,
      });
    }

    // Generate MTF candles by aggregating main candles
    for (const tf of multiTimeframes) {
      const tfMs = getTimeframeMs(tf);
      const ratio = Math.floor(tfMs / mainMs);
      
      const tfCandles: Candle[] = [];
      
      for (let i = 0; i < mainCandles.length; i += ratio) {
        const batch = mainCandles.slice(i, i + ratio);
        if (batch.length === 0) continue;
        
        tfCandles.push({
          timestamp: batch[0].timestamp,
          open: batch[0].open,
          high: Math.max(...batch.map(c => c.high)),
          low: Math.min(...batch.map(c => c.low)),
          close: batch[batch.length - 1].close,
          volume: batch.reduce((sum, c) => sum + c.volume, 0),
        });
      }
      
      mtfCandles.set(tf, tfCandles);
    }
  } catch (error) {
    console.error('Error fetching candles:', error);
  }

  return { mainCandles, mtfCandles };
}

/**
 * Generate unique backtest ID.
 */
function generateBacktestId(config: MTFBacktestConfig): string {
  const hash = `${config.symbol}-${config.mainTimeframe}-${config.strategy}-${Date.now()}`;
  return `bt-${Buffer.from(hash).toString('base64').slice(0, 16)}`;
}

/**
 * Clean expired cache entries.
 */
function cleanCache(): void {
  const now = Date.now();
  for (const [key, value] of backtestCache.entries()) {
    if (now - value.timestamp > CACHE_TTL_MS) {
      backtestCache.delete(key);
    }
  }
}
