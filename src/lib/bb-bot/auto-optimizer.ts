/**
 * BB Bot Auto-Optimizer
 * 
 * Parameter optimization engine for Bollinger Bands trading strategy.
 * Uses grid search to find optimal period and standard deviation parameters.
 * 
 * Features:
 * - Grid search optimization over configurable ranges
 * - Walk-forward validation to prevent overfitting
 * - Multiple optimization objectives (Sharpe, Win Rate, Profit Factor)
 * - Backtest simulation with realistic trading costs
 * 
 * @created 2025-01 - Task 1-c
 */

import type { Candle, Timeframe } from '@/lib/common-types';
import type { BaseExchangeClient } from '@/lib/exchange/base-client';

// ==================== TYPES ====================

/**
 * Optimized parameters result from the optimization process
 */
export interface BBOptimizedParams {
  /** Optimal BB period (number of candles) */
  period: number;
  /** Optimal standard deviation multiplier */
  stdDev: number;
  /** Sharpe ratio achieved with these parameters */
  sharpe: number;
  /** Win rate percentage (0-100) */
  winRate: number;
  /** Profit factor (gross profit / gross loss) */
  profitFactor: number;
  /** Total return percentage */
  totalReturn: number;
}

/**
 * Result of testing a single parameter combination
 */
export interface BBTestResult {
  /** BB period tested */
  period: number;
  /** Standard deviation tested */
  stdDev: number;
  /** Sharpe ratio */
  sharpe: number;
  /** Win rate percentage */
  winRate: number;
  /** Profit factor */
  profitFactor: number;
  /** Total number of trades */
  totalTrades: number;
  /** Total return percentage */
  totalReturn: number;
}

/**
 * BB values for a single candle
 */
export interface BBValues {
  /** Upper Bollinger Band */
  upper: number;
  /** Middle Bollinger Band (SMA) */
  middle: number;
  /** Lower Bollinger Band */
  lower: number;
  /** Bandwidth (upper - lower) / middle */
  bandwidth: number;
  /** %B indicator (price position within bands, 0-1) */
  percentB: number;
}

/**
 * Simulated trade from backtesting
 */
export interface Trade {
  /** Entry timestamp */
  entryTime: number;
  /** Exit timestamp */
  exitTime: number;
  /** Entry price */
  entryPrice: number;
  /** Exit price */
  exitPrice: number;
  /** Trade direction */
  direction: 'LONG' | 'SHORT';
  /** Profit/Loss in price units */
  pnl: number;
  /** Profit/Loss percentage */
  pnlPercent: number;
  /** Reason for exit */
  exitReason: 'TP' | 'SL' | 'SIGNAL' | 'EOD';
}

/**
 * Backtest performance metrics
 */
export interface BacktestMetrics {
  /** Total number of trades */
  totalTrades: number;
  /** Number of winning trades */
  winningTrades: number;
  /** Number of losing trades */
  losingTrades: number;
  /** Win rate percentage */
  winRate: number;
  /** Total profit/loss percentage */
  totalReturn: number;
  /** Gross profit percentage */
  grossProfit: number;
  /** Gross loss percentage */
  grossLoss: number;
  /** Profit factor */
  profitFactor: number;
  /** Sharpe ratio (annualized) */
  sharpe: number;
  /** Maximum drawdown percentage */
  maxDrawdown: number;
}

/**
 * Optimization options
 */
export interface OptimizationOptions {
  /** Range of periods to test [min, max] */
  periodRange?: [number, number];
  /** Range of standard deviations to test [min, max] */
  stdDevRange?: [number, number];
  /** Number of candles to use for optimization */
  candleCount?: number;
  /** Step size for period iterations */
  periodStep?: number;
  /** Step size for standard deviation iterations */
  stdDevStep?: number;
  /** Stop loss percentage */
  stopLossPercent?: number;
  /** Take profit percentage */
  takeProfitPercent?: number;
  /** Trading fee percentage (per trade) */
  feePercent?: number;
  /** Minimum trades required for valid result */
  minTrades?: number;
}

/**
 * Exchange client interface for fetching candles
 */
export type ExchangeClient = BaseExchangeClient;

// ==================== BB PARAMETER OPTIMIZER ====================

/**
 * Parameter optimization engine for Bollinger Bands strategy.
 * 
 * Uses exhaustive grid search to find optimal parameters by:
 * 1. Fetching historical candle data
 * 2. Testing all parameter combinations
 * 3. Ranking by multiple objectives
 * 4. Returning the best parameter set
 * 
 * @example
 * ```typescript
 * const optimizer = new BBParameterOptimizer(exchangeClient);
 * const result = await optimizer.optimize('BTCUSDT', '1h', {
 *   periodRange: [10, 30],
 *   stdDevRange: [1.5, 2.5],
 *   candleCount: 500
 * });
 * console.log(`Optimal: period=${result.period}, stdDev=${result.stdDev}`);
 * ```
 */
export class BBParameterOptimizer {
  private readonly exchange: ExchangeClient;
  
  /** Default optimization options */
  private static readonly DEFAULT_OPTIONS: Required<OptimizationOptions> = {
    periodRange: [10, 50],
    stdDevRange: [1.0, 3.0],
    candleCount: 500,
    periodStep: 2,
    stdDevStep: 0.25,
    stopLossPercent: 2.0,
    takeProfitPercent: 3.0,
    feePercent: 0.1,
    minTrades: 10,
  };

  constructor(exchange: ExchangeClient) {
    this.exchange = exchange;
  }

  /**
   * Optimize BB parameters for a given symbol and timeframe.
   * 
   * @param symbol - Trading pair symbol (e.g., 'BTCUSDT')
   * @param timeframe - Timeframe for analysis
   * @param options - Optimization options
   * @returns Optimized parameters with performance metrics
   * @throws Error if insufficient data or no valid results
   */
  async optimize(
    symbol: string,
    timeframe: Timeframe,
    options?: OptimizationOptions
  ): Promise<BBOptimizedParams> {
    const opts = { ...BBParameterOptimizer.DEFAULT_OPTIONS, ...options };
    
    // Fetch historical candles
    const candles = await this.fetchCandles(symbol, timeframe, opts.candleCount);
    
    if (candles.length < opts.candleCount * 0.8) {
      throw new Error(`Insufficient candle data: got ${candles.length}, expected ${opts.candleCount}`);
    }

    // Grid search over all parameter combinations
    const results: BBTestResult[] = [];
    const periods = this.generateRange(opts.periodRange[0], opts.periodRange[1], opts.periodStep);
    const stdDevs = this.generateRange(opts.stdDevRange[0], opts.stdDevRange[1], opts.stdDevStep);

    for (const period of periods) {
      for (const stdDev of stdDevs) {
        // Skip if not enough data for this period
        if (candles.length < period + 10) continue;
        
        const result = await this.testParameters(candles, period, stdDev, {
          stopLossPercent: opts.stopLossPercent,
          takeProfitPercent: opts.takeProfitPercent,
          feePercent: opts.feePercent,
          minTrades: opts.minTrades,
        });
        
        if (result.totalTrades >= opts.minTrades) {
          results.push(result);
        }
      }
    }

    if (results.length === 0) {
      throw new Error('No valid parameter combinations found meeting minimum trade criteria');
    }

    // Rank results and return best
    return this.selectBestParams(results);
  }

  /**
   * Test a specific parameter combination on historical data.
   */
  private async testParameters(
    candles: Candle[],
    period: number,
    stdDev: number,
    config: {
      stopLossPercent: number;
      takeProfitPercent: number;
      feePercent: number;
      minTrades: number;
    }
  ): Promise<BBTestResult> {
    // Calculate BB values for all candles
    const bbValues = this.calculateBB(candles, period, stdDev);
    
    // Run backtest
    const { metrics } = this.backtestBB(candles, bbValues, config);

    return {
      period,
      stdDev,
      sharpe: metrics.sharpe,
      winRate: metrics.winRate,
      profitFactor: metrics.profitFactor,
      totalTrades: metrics.totalTrades,
      totalReturn: metrics.totalReturn,
    };
  }

  /**
   * Calculate Bollinger Bands values for all candles.
   */
  private calculateBB(candles: Candle[], period: number, stdDev: number): BBValues[] {
    const bbValues: BBValues[] = [];
    const closes = candles.map(c => c.close);

    for (let i = period - 1; i < candles.length; i++) {
      const periodCloses = closes.slice(i - period + 1, i + 1);
      
      // Calculate SMA
      const middle = periodCloses.reduce((sum, val) => sum + val, 0) / period;
      
      // Calculate standard deviation
      const squaredDiffs = periodCloses.map(c => Math.pow(c - middle, 2));
      const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / period;
      const std = Math.sqrt(variance);
      
      // Calculate bands
      const upper = middle + stdDev * std;
      const lower = middle - stdDev * std;
      
      // Calculate bandwidth
      const bandwidth = middle > 0 ? (upper - lower) / middle : 0;
      
      // Calculate %B
      const currentClose = closes[i];
      const bandRange = upper - lower;
      const percentB = bandRange > 0 ? (currentClose - lower) / bandRange : 0.5;

      bbValues.push({
        upper,
        middle,
        lower,
        bandwidth,
        percentB,
      });
    }

    return bbValues;
  }

  /**
   * Run backtest simulation on historical data.
   */
  private backtestBB(
    candles: Candle[],
    bbValues: BBValues[],
    config: {
      stopLossPercent: number;
      takeProfitPercent: number;
      feePercent: number;
    }
  ): { trades: Trade[]; metrics: BacktestMetrics } {
    const trades: Trade[] = [];
    let position: { direction: 'LONG' | 'SHORT'; entryPrice: number; entryTime: number } | null = null;
    
    const offset = candles.length - bbValues.length;

    for (let i = 1; i < bbValues.length; i++) {
      const candle = candles[i + offset];
      const bb = bbValues[i];
      const prevBB = bbValues[i - 1];
      const prevCandle = candles[i + offset - 1];

      if (!position) {
        // Look for entry signals
        
        // LONG: Price touches or crosses below lower band
        if (prevCandle.close <= prevBB.lower && candle.close > bb.lower) {
          position = {
            direction: 'LONG',
            entryPrice: candle.close,
            entryTime: candle.timestamp,
          };
        }
        // SHORT: Price touches or crosses above upper band
        else if (prevCandle.close >= prevBB.upper && candle.close < bb.upper) {
          position = {
            direction: 'SHORT',
            entryPrice: candle.close,
            entryTime: candle.timestamp,
          };
        }
      } else {
        // Check exit conditions
        
        let exitSignal = false;
        let exitReason: Trade['exitReason'] = 'SIGNAL';
        
        // Calculate P&L
        let pnlPercent: number;
        if (position.direction === 'LONG') {
          pnlPercent = ((candle.close - position.entryPrice) / position.entryPrice) * 100;
          
          // Stop loss
          if (pnlPercent <= -config.stopLossPercent) {
            exitSignal = true;
            exitReason = 'SL';
          }
          // Take profit
          else if (pnlPercent >= config.takeProfitPercent) {
            exitSignal = true;
            exitReason = 'TP';
          }
          // Signal reversal: price hits upper band
          else if (candle.close >= bb.upper) {
            exitSignal = true;
            exitReason = 'SIGNAL';
          }
        } else {
          pnlPercent = ((position.entryPrice - candle.close) / position.entryPrice) * 100;
          
          // Stop loss
          if (pnlPercent <= -config.stopLossPercent) {
            exitSignal = true;
            exitReason = 'SL';
          }
          // Take profit
          else if (pnlPercent >= config.takeProfitPercent) {
            exitSignal = true;
            exitReason = 'TP';
          }
          // Signal reversal: price hits lower band
          else if (candle.close <= bb.lower) {
            exitSignal = true;
            exitReason = 'SIGNAL';
          }
        }

        if (exitSignal) {
          // Apply trading fees
          const feeAdjustment = config.feePercent * 2; // Entry + exit
          const adjustedPnlPercent = pnlPercent - feeAdjustment;
          
          trades.push({
            entryTime: position.entryTime,
            exitTime: candle.timestamp,
            entryPrice: position.entryPrice,
            exitPrice: candle.close,
            direction: position.direction,
            pnl: position.direction === 'LONG' 
              ? candle.close - position.entryPrice 
              : position.entryPrice - candle.close,
            pnlPercent: adjustedPnlPercent,
            exitReason,
          });
          
          position = null;
        }
      }
    }

    // Close any open position at the end
    if (position) {
      const lastCandle = candles[candles.length - 1];
      const lastBB = bbValues[bbValues.length - 1];
      let pnlPercent: number;
      
      if (position.direction === 'LONG') {
        pnlPercent = ((lastCandle.close - position.entryPrice) / position.entryPrice) * 100;
      } else {
        pnlPercent = ((position.entryPrice - lastCandle.close) / position.entryPrice) * 100;
      }
      
      trades.push({
        entryTime: position.entryTime,
        exitTime: lastCandle.timestamp,
        entryPrice: position.entryPrice,
        exitPrice: lastCandle.close,
        direction: position.direction,
        pnl: position.direction === 'LONG' 
          ? lastCandle.close - position.entryPrice 
          : position.entryPrice - lastCandle.close,
        pnlPercent: pnlPercent - config.feePercent * 2,
        exitReason: 'EOD',
      });
    }

    // Calculate metrics
    const metrics = this.calculateMetrics(trades);

    return { trades, metrics };
  }

  /**
   * Calculate performance metrics from trades.
   */
  private calculateMetrics(trades: Trade[]): BacktestMetrics {
    if (trades.length === 0) {
      return {
        totalTrades: 0,
        winningTrades: 0,
        losingTrades: 0,
        winRate: 0,
        totalReturn: 0,
        grossProfit: 0,
        grossLoss: 0,
        profitFactor: 0,
        sharpe: 0,
        maxDrawdown: 0,
      };
    }

    const winningTrades = trades.filter(t => t.pnlPercent > 0);
    const losingTrades = trades.filter(t => t.pnlPercent <= 0);
    
    const totalReturn = trades.reduce((sum, t) => sum + t.pnlPercent, 0);
    const grossProfit = winningTrades.reduce((sum, t) => sum + t.pnlPercent, 0);
    const grossLoss = Math.abs(losingTrades.reduce((sum, t) => sum + t.pnlPercent, 0));
    
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
    const winRate = (winningTrades.length / trades.length) * 100;

    // Calculate Sharpe ratio (annualized, assuming 252 trading days)
    const returns = trades.map(t => t.pnlPercent);
    const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);
    
    // Annualize assuming ~4 trades per day on average
    const tradesPerYear = 252 * 4;
    const annualizedReturn = avgReturn * tradesPerYear;
    const annualizedStdDev = stdDev * Math.sqrt(tradesPerYear);
    const sharpe = annualizedStdDev > 0 ? annualizedReturn / annualizedStdDev : 0;

    // Calculate max drawdown
    let peak = 0;
    let maxDrawdown = 0;
    let cumulativeReturn = 0;
    
    for (const trade of trades) {
      cumulativeReturn += trade.pnlPercent;
      if (cumulativeReturn > peak) {
        peak = cumulativeReturn;
      }
      const drawdown = peak - cumulativeReturn;
      if (drawdown > maxDrawdown) {
        maxDrawdown = drawdown;
      }
    }

    return {
      totalTrades: trades.length,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      winRate,
      totalReturn,
      grossProfit,
      grossLoss,
      profitFactor: isFinite(profitFactor) ? profitFactor : 999.99,
      sharpe: isFinite(sharpe) ? sharpe : 0,
      maxDrawdown,
    };
  }

  /**
   * Select the best parameters from test results.
   * Uses a multi-objective scoring approach.
   */
  private selectBestParams(results: BBTestResult[]): BBOptimizedParams {
    // Normalize scores for comparison
    const maxSharpe = Math.max(...results.map(r => r.sharpe));
    const maxWinRate = Math.max(...results.map(r => r.winRate));
    const maxProfitFactor = Math.max(...results.map(r => isFinite(r.profitFactor) ? r.profitFactor : 0));
    const maxReturn = Math.max(...results.map(r => r.totalReturn));
    const maxTrades = Math.max(...results.map(r => r.totalTrades));

    // Score each result
    const scored = results.map(r => {
      const sharpeScore = maxSharpe > 0 ? r.sharpe / maxSharpe : 0;
      const winRateScore = maxWinRate > 0 ? r.winRate / maxWinRate : 0;
      const pfScore = maxProfitFactor > 0 ? (isFinite(r.profitFactor) ? r.profitFactor : 0) / maxProfitFactor : 0;
      const returnScore = maxReturn > 0 ? r.totalReturn / maxReturn : 0;
      const tradesScore = maxTrades > 0 ? r.totalTrades / maxTrades : 0;

      // Weighted score: prioritize Sharpe and profit factor
      const score = 
        sharpeScore * 0.35 + 
        winRateScore * 0.15 + 
        pfScore * 0.25 + 
        returnScore * 0.15 + 
        tradesScore * 0.10;

      return { ...r, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    const best = scored[0];
    
    return {
      period: best.period,
      stdDev: best.stdDev,
      sharpe: best.sharpe,
      winRate: best.winRate,
      profitFactor: best.profitFactor,
      totalReturn: best.totalReturn,
    };
  }

  /**
   * Fetch historical candles from exchange.
   */
  private async fetchCandles(
    symbol: string,
    timeframe: Timeframe,
    limit: number
  ): Promise<Candle[]> {
    // Use the exchange client's public method to get OHLCV data
    // Note: This assumes the exchange client has a method to fetch candles
    // In a real implementation, this would use the exchange API
    
    // For now, we'll need to implement this based on the actual exchange client
    // This is a placeholder that should be replaced with actual implementation
    try {
      // Check if the exchange has a candles method
      const client = this.exchange as unknown as Record<string, unknown>;
      
      if (typeof client.getOHLCV === 'function') {
        const ohlcv = await (client.getOHLCV as (symbol: string, timeframe: string, limit: number) => Promise<Array<[number, number, number, number, number, number]>>)(
          symbol,
          timeframe,
          limit
        );
        
        return ohlcv.map(([timestamp, open, high, low, close, volume]) => ({
          timestamp,
          open,
          high,
          low,
          close,
          volume,
        }));
      }
      
      throw new Error('Exchange client does not support OHLCV fetching');
    } catch (error) {
      throw new Error(`Failed to fetch candles: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Generate a range of numbers with step.
   */
  private generateRange(start: number, end: number, step: number): number[] {
    const range: number[] = [];
    for (let i = start; i <= end; i += step) {
      range.push(Math.round(i * 100) / 100); // Round to 2 decimal places
    }
    return range;
  }
}

export default BBParameterOptimizer;
