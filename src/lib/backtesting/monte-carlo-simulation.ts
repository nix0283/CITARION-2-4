/**
 * Monte Carlo Simulation for Backtesting
 * 
 * Provides statistical confidence through random permutation testing:
 * - Confidence intervals for returns
 * - Probability distributions for outcomes
 * - Risk metrics (VaR, CVaR)
 * - Strategy robustness validation
 * 
 * Inspired by professional trading systems like QuantConnect and Backtrader.
 */

// ==================== TYPES ====================

export interface MonteCarloConfig {
  /** Number of simulations to run */
  numSimulations: number;
  /** Confidence levels to calculate (e.g., [0.95, 0.99]) */
  confidenceLevels: number[];
  /** Whether to shuffle trade order */
  shuffleTrades: boolean;
  /** Whether to bootstrap returns */
  bootstrapReturns: boolean;
  /** Seed for reproducibility */
  seed?: number;
}

export interface MonteCarloResult {
  config: MonteCarloConfig;
  simulations: SimulationResult[];
  statistics: MonteCarloStatistics;
  confidenceIntervals: Record<number, ConfidenceInterval>;
  probabilityDistribution: ProbabilityDistribution;
  riskMetrics: RiskMetrics;
}

export interface SimulationResult {
  simulationId: number;
  equityCurve: number[];
  finalEquity: number;
  totalReturn: number;
  maxDrawdown: number;
  maxDrawdownPercent: number;
  sharpeRatio: number;
  winRate: number;
}

export interface MonteCarloStatistics {
  meanReturn: number;
  medianReturn: number;
  stdReturn: number;
  skewness: number;
  kurtosis: number;
  percentiles: {
    p5: number;
    p25: number;
    p50: number;
    p75: number;
    p95: number;
  };
  probabilityOfProfit: number;
  probabilityOfLoss: number;
  probabilityOfMaxLoss: number;
}

export interface ConfidenceInterval {
  level: number;
  lower: number;
  upper: number;
  mean: number;
}

export interface ProbabilityDistribution {
  bins: Array<{ range: [number, number]; count: number; probability: number }>;
  cumulativeDistribution: Array<{ value: number; probability: number }>;
}

export interface RiskMetrics {
  /** Value at Risk at different confidence levels */
  var: Record<number, number>;
  /** Conditional Value at Risk (Expected Shortfall) */
  cvar: Record<number, number>;
  /** Maximum possible loss */
  maxPossibleLoss: number;
  /** Maximum possible gain */
  maxPossibleGain: number;
  /** Probability of ruin (100% loss) */
  probabilityOfRuin: number;
}

export interface TradeForSimulation {
  pnl: number;
  pnlPercent: number;
  timestamp: Date;
}

// ==================== MONTE CARLO ENGINE ====================

/**
 * Monte Carlo simulation engine for backtesting
 */
export class MonteCarloEngine {
  private config: MonteCarloConfig;
  private rng: () => number;
  
  constructor(config: Partial<MonteCarloConfig> = {}) {
    this.config = {
      numSimulations: config.numSimulations || 1000,
      confidenceLevels: config.confidenceLevels || [0.90, 0.95, 0.99],
      shuffleTrades: config.shuffleTrades ?? true,
      bootstrapReturns: config.bootstrapReturns ?? true,
      seed: config.seed,
    };
    
    // Initialize random number generator
    if (this.config.seed !== undefined) {
      // Seeded random for reproducibility
      this.rng = this.seededRandom(this.config.seed);
    } else {
      this.rng = Math.random;
    }
  }
  
  /**
   * Run Monte Carlo simulation on backtest results
   */
  run(
    trades: TradeForSimulation[],
    initialCapital: number,
    equityCurve?: number[]
  ): MonteCarloResult {
    console.log(`[MonteCarlo] Running ${this.config.numSimulations} simulations...`);
    
    const simulations: SimulationResult[] = [];
    
    // Extract returns
    const returns = trades.map(t => t.pnlPercent / 100);
    
    // Run simulations
    for (let i = 0; i < this.config.numSimulations; i++) {
      const simResult = this.runSingleSimulation(
        trades,
        returns,
        initialCapital,
        i
      );
      simulations.push(simResult);
    }
    
    // Calculate statistics
    const statistics = this.calculateStatistics(simulations);
    const confidenceIntervals = this.calculateConfidenceIntervals(simulations);
    const probabilityDistribution = this.calculateProbabilityDistribution(simulations);
    const riskMetrics = this.calculateRiskMetrics(simulations, initialCapital);
    
    console.log(`[MonteCarlo] Completed. Mean return: ${statistics.meanReturn.toFixed(2)}%`);
    console.log(`[MonteCarlo] 95% CI: [${confidenceIntervals[0.95].lower.toFixed(2)}%, ${confidenceIntervals[0.95].upper.toFixed(2)}%]`);
    
    return {
      config: this.config,
      simulations,
      statistics,
      confidenceIntervals,
      probabilityDistribution,
      riskMetrics,
    };
  }
  
  /**
   * Run a single simulation
   */
  private runSingleSimulation(
    trades: TradeForSimulation[],
    returns: number[],
    initialCapital: number,
    simulationId: number
  ): SimulationResult {
    let shuffledReturns: number[];
    
    if (this.config.shuffleTrades) {
      // Shuffle trade order
      shuffledReturns = this.shuffleArray([...returns]);
    } else if (this.config.bootstrapReturns) {
      // Bootstrap sample with replacement
      shuffledReturns = this.bootstrapSample(returns);
    } else {
      shuffledReturns = returns;
    }
    
    // Build equity curve
    const equityCurve: number[] = [initialCapital];
    let equity = initialCapital;
    let peak = initialCapital;
    let maxDrawdown = 0;
    
    for (const ret of shuffledReturns) {
      equity *= (1 + ret);
      equityCurve.push(equity);
      
      if (equity > peak) {
        peak = equity;
      }
      
      const drawdown = peak - equity;
      if (drawdown > maxDrawdown) {
        maxDrawdown = drawdown;
      }
    }
    
    const finalEquity = equity;
    const totalReturn = ((finalEquity - initialCapital) / initialCapital) * 100;
    const maxDrawdownPercent = (maxDrawdown / initialCapital) * 100;
    
    // Calculate Sharpe-like ratio for this simulation
    const dailyReturns = this.calculatePeriodReturns(equityCurve);
    const sharpeRatio = this.calculateSharpe(dailyReturns);
    
    // Calculate win rate
    const winRate = shuffledReturns.filter(r => r > 0).length / shuffledReturns.length * 100;
    
    return {
      simulationId,
      equityCurve,
      finalEquity,
      totalReturn,
      maxDrawdown,
      maxDrawdownPercent,
      sharpeRatio,
      winRate,
    };
  }
  
  /**
   * Calculate statistics across all simulations
   */
  private calculateStatistics(simulations: SimulationResult[]): MonteCarloStatistics {
    const returns = simulations.map(s => s.totalReturn);
    returns.sort((a, b) => a - b);
    
    const n = returns.length;
    const mean = returns.reduce((a, b) => a + b, 0) / n;
    const median = returns[Math.floor(n / 2)];
    
    // Standard deviation
    const squaredDiffs = returns.map(r => Math.pow(r - mean, 2));
    const std = Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / n);
    
    // Skewness
    const cubedDiffs = returns.map(r => Math.pow((r - mean) / std, 3));
    const skewness = cubedDiffs.reduce((a, b) => a + b, 0) / n;
    
    // Kurtosis
    const fourthDiffs = returns.map(r => Math.pow((r - mean) / std, 4));
    const kurtosis = fourthDiffs.reduce((a, b) => a + b, 0) / n - 3; // Excess kurtosis
    
    // Percentiles
    const percentiles = {
      p5: returns[Math.floor(n * 0.05)],
      p25: returns[Math.floor(n * 0.25)],
      p50: returns[Math.floor(n * 0.50)],
      p75: returns[Math.floor(n * 0.75)],
      p95: returns[Math.floor(n * 0.95)],
    };
    
    // Probabilities
    const profitCount = returns.filter(r => r > 0).length;
    const lossCount = returns.filter(r => r < 0).length;
    const maxLossCount = returns.filter(r => r < -50).length; // >50% loss
    
    return {
      meanReturn: mean,
      medianReturn: median,
      stdReturn: std,
      skewness,
      kurtosis,
      percentiles,
      probabilityOfProfit: profitCount / n,
      probabilityOfLoss: lossCount / n,
      probabilityOfMaxLoss: maxLossCount / n,
    };
  }
  
  /**
   * Calculate confidence intervals
   */
  private calculateConfidenceIntervals(
    simulations: SimulationResult[]
  ): Record<number, ConfidenceInterval> {
    const returns = simulations.map(s => s.totalReturn).sort((a, b) => a - b);
    const n = returns.length;
    const mean = returns.reduce((a, b) => a + b, 0) / n;
    
    const intervals: Record<number, ConfidenceInterval> = {};
    
    for (const level of this.config.confidenceLevels) {
      const alpha = 1 - level;
      const lowerIdx = Math.floor(n * alpha / 2);
      const upperIdx = Math.floor(n * (1 - alpha / 2)) - 1;
      
      intervals[level] = {
        level,
        lower: returns[lowerIdx],
        upper: returns[upperIdx],
        mean,
      };
    }
    
    return intervals;
  }
  
  /**
   * Calculate probability distribution
   */
  private calculateProbabilityDistribution(
    simulations: SimulationResult[]
  ): ProbabilityDistribution {
    const returns = simulations.map(s => s.totalReturn);
    const min = Math.min(...returns);
    const max = Math.max(...returns);
    
    // Create bins
    const numBins = 50;
    const binWidth = (max - min) / numBins;
    const bins: Array<{ range: [number, number]; count: number; probability: number }> = [];
    
    for (let i = 0; i < numBins; i++) {
      const range: [number, number] = [
        min + i * binWidth,
        min + (i + 1) * binWidth,
      ];
      const count = returns.filter(r => r >= range[0] && r < range[1]).length;
      bins.push({
        range,
        count,
        probability: count / returns.length,
      });
    }
    
    // Cumulative distribution
    const sortedReturns = [...returns].sort((a, b) => a - b);
    const cumulativeDistribution: Array<{ value: number; probability: number }> = [];
    
    for (let i = 0; i < sortedReturns.length; i++) {
      cumulativeDistribution.push({
        value: sortedReturns[i],
        probability: (i + 1) / sortedReturns.length,
      });
    }
    
    return { bins, cumulativeDistribution };
  }
  
  /**
   * Calculate risk metrics
   */
  private calculateRiskMetrics(
    simulations: SimulationResult[],
    initialCapital: number
  ): RiskMetrics {
    const returns = simulations.map(s => s.totalReturn);
    const sortedReturns = [...returns].sort((a, b) => a - b);
    const n = sortedReturns.length;
    
    // Value at Risk
    const var_: Record<number, number> = {};
    const cvar: Record<number, number> = {};
    
    for (const level of [0.90, 0.95, 0.99]) {
      const idx = Math.floor(n * (1 - level));
      var_[level] = -sortedReturns[idx];
      
      // CVaR (Expected Shortfall)
      const tailReturns = sortedReturns.slice(0, idx + 1);
      cvar[level] = -tailReturns.reduce((a, b) => a + b, 0) / tailReturns.length;
    }
    
    // Max possible loss/gain
    const maxPossibleLoss = Math.min(...returns);
    const maxPossibleGain = Math.max(...returns);
    
    // Probability of ruin (100% loss)
    const ruinCount = simulations.filter(s => s.finalEquity <= 0).length;
    
    return {
      var: var_,
      cvar,
      maxPossibleLoss,
      maxPossibleGain,
      probabilityOfRuin: ruinCount / n,
    };
  }
  
  // ==================== HELPER METHODS ====================
  
  /**
   * Shuffle array using Fisher-Yates algorithm
   */
  private shuffleArray<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  
  /**
   * Bootstrap sample with replacement
   */
  private bootstrapSample(array: number[]): number[] {
    const result: number[] = [];
    for (let i = 0; i < array.length; i++) {
      const idx = Math.floor(this.rng() * array.length);
      result.push(array[idx]);
    }
    return result;
  }
  
  /**
   * Calculate period returns from equity curve
   */
  private calculatePeriodReturns(equityCurve: number[]): number[] {
    const returns: number[] = [];
    for (let i = 1; i < equityCurve.length; i++) {
      if (equityCurve[i - 1] > 0) {
        returns.push((equityCurve[i] - equityCurve[i - 1]) / equityCurve[i - 1]);
      }
    }
    return returns;
  }
  
  /**
   * Calculate Sharpe ratio from returns
   */
  private calculateSharpe(returns: number[]): number {
    if (returns.length < 2) return 0;
    
    const avg = returns.reduce((a, b) => a + b, 0) / returns.length;
    const std = Math.sqrt(
      returns.reduce((sum, r) => sum + Math.pow(r - avg, 2), 0) / (returns.length - 1)
    );
    
    return std > 0 ? (avg / std) * Math.sqrt(252) : 0;
  }
  
  /**
   * Create seeded random number generator
   */
  private seededRandom(seed: number): () => number {
    let s = seed;
    return function() {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      return s / 0x7fffffff;
    };
  }
}

// ==================== CONVENIENCE FUNCTIONS ====================

/**
 * Run quick Monte Carlo analysis
 */
export function runMonteCarloAnalysis(
  trades: TradeForSimulation[],
  initialCapital: number,
  options?: Partial<MonteCarloConfig>
): MonteCarloResult {
  const engine = new MonteCarloEngine(options);
  return engine.run(trades, initialCapital);
}

/**
 * Calculate probability of reaching target return
 */
export function probabilityOfTarget(
  result: MonteCarloResult,
  targetReturnPercent: number
): number {
  const count = result.simulations.filter(s => s.totalReturn >= targetReturnPercent).length;
  return count / result.simulations.length;
}

/**
 * Get risk assessment summary
 */
export function getRiskAssessment(result: MonteCarloResult): {
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  summary: string;
  recommendations: string[];
} {
  const { statistics, riskMetrics } = result;
  
  let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  const recommendations: string[] = [];
  
  // Determine risk level based on multiple factors
  const riskScore = 
    (statistics.probabilityOfLoss > 0.5 ? 2 : 0) +
    (riskMetrics.var[0.95] > 20 ? 2 : riskMetrics.var[0.95] > 10 ? 1 : 0) +
    (statistics.stdReturn > 30 ? 2 : statistics.stdReturn > 15 ? 1 : 0) +
    (riskMetrics.probabilityOfRuin > 0.01 ? 3 : riskMetrics.probabilityOfRuin > 0.001 ? 1 : 0);
  
  if (riskScore >= 6) {
    riskLevel = 'EXTREME';
    recommendations.push('Consider reducing position sizes significantly');
    recommendations.push('Implement stricter risk management');
  } else if (riskScore >= 4) {
    riskLevel = 'HIGH';
    recommendations.push('Review risk parameters');
    recommendations.push('Consider diversification');
  } else if (riskScore >= 2) {
    riskLevel = 'MEDIUM';
    recommendations.push('Monitor drawdowns closely');
  } else {
    riskLevel = 'LOW';
    recommendations.push('Risk parameters are acceptable');
  }
  
  const summary = `Risk Level: ${riskLevel}. ` +
    `Probability of profit: ${(statistics.probabilityOfProfit * 100).toFixed(1)}%. ` +
    `95% VaR: ${riskMetrics.var[0.95].toFixed(2)}%. ` +
    `Max drawdown risk: ${statistics.percentiles.p95.toFixed(2)}%.`;
  
  return { riskLevel, summary, recommendations };
}

// ==================== EXPORT ====================

export default MonteCarloEngine;
