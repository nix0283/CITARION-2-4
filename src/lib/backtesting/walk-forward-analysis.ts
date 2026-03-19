/**
 * Walk-Forward Analysis for Backtesting
 * 
 * Provides out-of-sample testing to validate strategy robustness:
 * - Rolling window optimization
 * - Out-of-sample validation
 * - Parameter stability analysis
 * - Avoids overfitting detection
 * 
 * Common in professional trading systems to prevent curve fitting.
 */

// ==================== TYPES ====================

export interface WalkForwardConfig {
  /** Total data period */
  totalPeriod: {
    startDate: Date;
    endDate: Date;
  };
  /** Size of in-sample (training) window */
  inSampleWindow: number; // in candles
  /** Size of out-of-sample (test) window */
  outOfSampleWindow: number; // in candles
  /** Step size for rolling forward */
  stepSize?: number; // defaults to outOfSampleWindow
  /** Anchor window start (don't roll, just expand) */
  anchored?: boolean;
}

export interface WalkForwardResult {
  config: WalkForwardConfig;
  windows: WalkForwardWindow[];
  aggregateMetrics: WalkForwardMetrics;
  parameterStability: ParameterStabilityAnalysis;
  overfittingScore: number;
  recommendation: string;
}

export interface WalkForwardWindow {
  windowIndex: number;
  inSample: {
    startIndex: number;
    endIndex: number;
    startDate: Date;
    endDate: Date;
    metrics: WindowMetrics;
    optimalParams: Record<string, any>;
  };
  outOfSample: {
    startIndex: number;
    endIndex: number;
    startDate: Date;
    endDate: Date;
    metrics: WindowMetrics;
    paramsUsed: Record<string, any>;
  };
  degradation: {
    returnDegradation: number; // OOS return / IS return
    sharpeDegradation: number;
    winRateDegradation: number;
  };
}

export interface WindowMetrics {
  totalReturn: number;
  sharpeRatio: number;
  maxDrawdown: number;
  winRate: number;
  profitFactor: number;
  totalTrades: number;
}

export interface WalkForwardMetrics {
  // In-sample averages
  avgInSampleReturn: number;
  avgInSampleSharpe: number;
  avgInSampleWinRate: number;
  
  // Out-of-sample averages
  avgOutOfSampleReturn: number;
  avgOutOfSampleSharpe: number;
  avgOutOfSampleWinRate: number;
  
  // Degradation
  avgReturnDegradation: number;
  avgSharpeDegradation: number;
  avgWinRateDegradation: number;
  
  // Consistency
  consistencyScore: number; // How consistent are OOS results
  profitableWindows: number; // Windows with positive OOS return
  totalWindows: number;
}

export interface ParameterStabilityAnalysis {
  parameters: Array<{
    name: string;
    values: any[];
    mean: number;
    std: number;
    coefficientOfVariation: number;
    trend: 'STABLE' | 'DRIFTING' | 'ERRATIC';
  }>;
  overallStability: 'STABLE' | 'MODERATE' | 'UNSTABLE';
}

export interface OptimizationResult {
  params: Record<string, any>;
  metrics: WindowMetrics;
}

// ==================== WALK-FORWARD ENGINE ====================

/**
 * Walk-Forward Analysis Engine
 */
export class WalkForwardEngine {
  private config: WalkForwardConfig;
  
  constructor(config: WalkForwardConfig) {
    this.config = {
      ...config,
      stepSize: config.stepSize || config.outOfSampleWindow,
      anchored: config.anchored ?? false,
    };
  }
  
  /**
   * Run walk-forward analysis
   */
  async run(
    candles: Array<{ timestamp: Date; open: number; high: number; low: number; close: number; volume: number }>,
    optimizeFn: (candles: any[], startIndex: number, endIndex: number) => Promise<OptimizationResult>,
    backtestFn: (candles: any[], startIndex: number, endIndex: number, params: Record<string, any>) => Promise<WindowMetrics>
  ): Promise<WalkForwardResult> {
    console.log(`[WalkForward] Starting analysis with ${candles.length} candles`);
    console.log(`[WalkForward] IS Window: ${this.config.inSampleWindow}, OOS Window: ${this.config.outOfSampleWindow}`);
    
    const windows: WalkForwardWindow[] = [];
    
    const inSampleWindow = this.config.inSampleWindow;
    const outOfSampleWindow = this.config.outOfSampleWindow;
    const stepSize = this.config.stepSize!;
    
    let startIndex = 0;
    let windowIndex = 0;
    
    while (startIndex + inSampleWindow + outOfSampleWindow <= candles.length) {
      const isStart = startIndex;
      const isEnd = startIndex + inSampleWindow;
      const oosStart = isEnd;
      const oosEnd = oosStart + outOfSampleWindow;
      
      console.log(`[WalkForward] Window ${windowIndex + 1}: IS [${isStart}-${isEnd}], OOS [${oosStart}-${oosEnd}]`);
      
      try {
        // Optimize on in-sample data
        const optimization = await optimizeFn(candles, isStart, isEnd);
        
        // Test on out-of-sample data
        const oosMetrics = await backtestFn(candles, oosStart, oosEnd, optimization.params);
        
        // Get in-sample metrics (from optimization)
        const isMetrics = optimization.metrics;
        
        // Calculate degradation
        const returnDegradation = isMetrics.totalReturn !== 0
          ? oosMetrics.totalReturn / isMetrics.totalReturn
          : oosMetrics.totalReturn > 0 ? 1 : 0;
        
        const sharpeDegradation = isMetrics.sharpeRatio !== 0
          ? oosMetrics.sharpeRatio / isMetrics.sharpeRatio
          : oosMetrics.sharpeRatio > 0 ? 1 : 0;
        
        const winRateDegradation = isMetrics.winRate !== 0
          ? oosMetrics.winRate / isMetrics.winRate
          : 1;
        
        const window: WalkForwardWindow = {
          windowIndex,
          inSample: {
            startIndex: isStart,
            endIndex: isEnd,
            startDate: candles[isStart].timestamp,
            endDate: candles[isEnd - 1].timestamp,
            metrics: isMetrics,
            optimalParams: optimization.params,
          },
          outOfSample: {
            startIndex: oosStart,
            endIndex: oosEnd,
            startDate: candles[oosStart].timestamp,
            endDate: candles[oosEnd - 1].timestamp,
            metrics: oosMetrics,
            paramsUsed: optimization.params,
          },
          degradation: {
            returnDegradation,
            sharpeDegradation,
            winRateDegradation,
          },
        };
        
        windows.push(window);
        
      } catch (error) {
        console.error(`[WalkForward] Window ${windowIndex} failed:`, error);
      }
      
      // Move to next window
      if (this.config.anchored) {
        // Anchored: keep start fixed, expand window
        startIndex += stepSize;
      } else {
        // Rolling: move both start and end
        startIndex += stepSize;
      }
      
      windowIndex++;
    }
    
    // Calculate aggregate metrics
    const aggregateMetrics = this.calculateAggregateMetrics(windows);
    
    // Analyze parameter stability
    const parameterStability = this.analyzeParameterStability(windows);
    
    // Calculate overfitting score
    const overfittingScore = this.calculateOverfittingScore(windows, aggregateMetrics);
    
    // Generate recommendation
    const recommendation = this.generateRecommendation(aggregateMetrics, parameterStability, overfittingScore);
    
    console.log(`[WalkForward] Completed ${windows.length} windows`);
    console.log(`[WalkForward] Avg OOS Return: ${aggregateMetrics.avgOutOfSampleReturn.toFixed(2)}%`);
    console.log(`[WalkForward] Return Degradation: ${(aggregateMetrics.avgReturnDegradation * 100).toFixed(1)}%`);
    console.log(`[WalkForward] Overfitting Score: ${overfittingScore.toFixed(2)}`);
    
    return {
      config: this.config,
      windows,
      aggregateMetrics,
      parameterStability,
      overfittingScore,
      recommendation,
    };
  }
  
  /**
   * Calculate aggregate metrics across all windows
   */
  private calculateAggregateMetrics(windows: WalkForwardWindow[]): WalkForwardMetrics {
    if (windows.length === 0) {
      return {
        avgInSampleReturn: 0,
        avgInSampleSharpe: 0,
        avgInSampleWinRate: 0,
        avgOutOfSampleReturn: 0,
        avgOutOfSampleSharpe: 0,
        avgOutOfSampleWinRate: 0,
        avgReturnDegradation: 0,
        avgSharpeDegradation: 0,
        avgWinRateDegradation: 0,
        consistencyScore: 0,
        profitableWindows: 0,
        totalWindows: 0,
      };
    }
    
    const isReturns = windows.map(w => w.inSample.metrics.totalReturn);
    const isSharpes = windows.map(w => w.inSample.metrics.sharpeRatio);
    const isWinRates = windows.map(w => w.inSample.metrics.winRate);
    
    const oosReturns = windows.map(w => w.outOfSample.metrics.totalReturn);
    const oosSharpes = windows.map(w => w.outOfSample.metrics.sharpeRatio);
    const oosWinRates = windows.map(w => w.outOfSample.metrics.winRate);
    
    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
    
    const avgInSampleReturn = avg(isReturns);
    const avgInSampleSharpe = avg(isSharpes);
    const avgInSampleWinRate = avg(isWinRates);
    
    const avgOutOfSampleReturn = avg(oosReturns);
    const avgOutOfSampleSharpe = avg(oosSharpes);
    const avgOutOfSampleWinRate = avg(oosWinRates);
    
    const returnDegr = windows.map(w => w.degradation.returnDegradation);
    const sharpeDegr = windows.map(w => w.degradation.sharpeDegradation);
    const winRateDegr = windows.map(w => w.degradation.winRateDegradation);
    
    // Consistency score (how similar are OOS returns)
    const oosReturnStd = this.std(oosReturns);
    const oosReturnMean = avgOutOfSampleReturn;
    const consistencyScore = oosReturnMean !== 0 
      ? Math.max(0, 1 - (oosReturnStd / Math.abs(oosReturnMean)))
      : 0;
    
    return {
      avgInSampleReturn,
      avgInSampleSharpe,
      avgInSampleWinRate,
      avgOutOfSampleReturn,
      avgOutOfSampleSharpe,
      avgOutOfSampleWinRate,
      avgReturnDegradation: avg(returnDegr),
      avgSharpeDegradation: avg(sharpeDegr),
      avgWinRateDegradation: avg(winRateDegr),
      consistencyScore,
      profitableWindows: oosReturns.filter(r => r > 0).length,
      totalWindows: windows.length,
    };
  }
  
  /**
   * Analyze parameter stability across windows
   */
  private analyzeParameterStability(windows: WalkForwardWindow[]): ParameterStabilityAnalysis {
    if (windows.length === 0) {
      return { parameters: [], overallStability: 'STABLE' };
    }
    
    // Collect all parameter values across windows
    const paramValues: Record<string, any[]> = {};
    
    for (const window of windows) {
      const params = window.inSample.optimalParams;
      for (const [key, value] of Object.entries(params)) {
        if (!paramValues[key]) {
          paramValues[key] = [];
        }
        paramValues[key].push(value);
      }
    }
    
    // Analyze each parameter
    const parameters = Object.entries(paramValues).map(([name, values]) => {
      const numericValues = values.filter(v => typeof v === 'number') as number[];
      
      if (numericValues.length === 0) {
        return {
          name,
          values,
          mean: 0,
          std: 0,
          coefficientOfVariation: 0,
          trend: 'STABLE' as const,
        };
      }
      
      const mean = this.mean(numericValues);
      const std = this.std(numericValues);
      const cv = mean !== 0 ? std / Math.abs(mean) : 0;
      
      // Determine trend
      let trend: 'STABLE' | 'DRIFTING' | 'ERRATIC';
      if (cv < 0.1) {
        trend = 'STABLE';
      } else if (cv < 0.3) {
        trend = 'DRIFTING';
      } else {
        trend = 'ERRATIC';
      }
      
      return { name, values, mean, std, coefficientOfVariation: cv, trend };
    });
    
    // Overall stability
    const stableCount = parameters.filter(p => p.trend === 'STABLE').length;
    const erraticCount = parameters.filter(p => p.trend === 'ERRATIC').length;
    
    let overallStability: 'STABLE' | 'MODERATE' | 'UNSTABLE';
    if (erraticCount > parameters.length * 0.3) {
      overallStability = 'UNSTABLE';
    } else if (stableCount > parameters.length * 0.7) {
      overallStability = 'STABLE';
    } else {
      overallStability = 'MODERATE';
    }
    
    return { parameters, overallStability };
  }
  
  /**
   * Calculate overfitting score (0-1, higher = more overfitting)
   */
  private calculateOverfittingScore(
    windows: WalkForwardWindow[],
    metrics: WalkForwardMetrics
  ): number {
    if (windows.length === 0) return 0;
    
    // Factors contributing to overfitting:
    
    // 1. High return degradation
    const degradationScore = Math.min(1, Math.abs(1 - metrics.avgReturnDegradation));
    
    // 2. High variance in OOS returns
    const oosReturns = windows.map(w => w.outOfSample.metrics.totalReturn);
    const varianceScore = Math.min(1, this.std(oosReturns) / 50);
    
    // 3. Low consistency
    const consistencyScore = 1 - metrics.consistencyScore;
    
    // 4. Low profitable windows ratio
    const profitRatioScore = 1 - (metrics.profitableWindows / metrics.totalWindows);
    
    // Weighted average
    const overfittingScore = 
      degradationScore * 0.4 +
      varianceScore * 0.2 +
      consistencyScore * 0.2 +
      profitRatioScore * 0.2;
    
    return Math.min(1, Math.max(0, overfittingScore));
  }
  
  /**
   * Generate recommendation based on analysis
   */
  private generateRecommendation(
    metrics: WalkForwardMetrics,
    stability: ParameterStabilityAnalysis,
    overfittingScore: number
  ): string {
    const recommendations: string[] = [];
    
    // Overall assessment
    if (overfittingScore > 0.7) {
      recommendations.push('⚠️ HIGH OVERFITTING DETECTED');
      recommendations.push('Strategy may not perform well in live trading');
    } else if (overfittingScore > 0.4) {
      recommendations.push('⚡ MODERATE OVERFITTING');
      recommendations.push('Consider simplifying strategy or reducing parameters');
    } else {
      recommendations.push('✅ LOW OVERFITTING');
      recommendations.push('Strategy shows good out-of-sample performance');
    }
    
    // Parameter stability
    if (stability.overallStability === 'UNSTABLE') {
      recommendations.push('📊 Parameters are unstable - optimize less frequently');
    } else if (stability.overallStability === 'STABLE') {
      recommendations.push('📊 Parameters are stable across windows');
    }
    
    // Performance metrics
    if (metrics.avgOutOfSampleReturn < 0) {
      recommendations.push('📉 Negative OOS return - strategy is not profitable');
    } else if (metrics.avgReturnDegradation < 0.5) {
      recommendations.push('📉 Significant performance degradation OOS');
    }
    
    if (metrics.consistencyScore < 0.5) {
      recommendations.push('🔄 Inconsistent OOS results - review strategy logic');
    }
    
    return recommendations.join('\n');
  }
  
  // ==================== HELPER METHODS ====================
  
  private mean(arr: number[]): number {
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }
  
  private std(arr: number[]): number {
    const mean = this.mean(arr);
    const squaredDiffs = arr.map(x => Math.pow(x - mean, 2));
    return Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / arr.length);
  }
}

// ==================== EXPORT ====================

export default WalkForwardEngine;
