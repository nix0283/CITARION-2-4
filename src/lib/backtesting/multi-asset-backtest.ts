/**
 * Multi-Asset Backtesting Engine
 * 
 * Supports portfolio-level backtesting across multiple symbols:
 * - Correlation matrix calculation
 * - Portfolio-level risk metrics
 * - Cross-asset strategy execution
 * - Position sizing across assets
 */

// ==================== TYPES ====================

export interface MultiAssetConfig {
  symbols: string[];
  initialCapital: number;
  rebalanceFrequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'NONE';
  maxPositionPerAsset: number; // Max % per asset
  correlationLookback: number; // Days for correlation calc
  portfolioRiskLimit: number; // Max portfolio risk %
}

export interface AssetBacktestResult {
  symbol: string;
  trades: Array<{
    entryTime: Date;
    exitTime: Date;
    direction: 'LONG' | 'SHORT';
    entryPrice: number;
    exitPrice: number;
    quantity: number;
    pnl: number;
    pnlPercent: number;
  }>;
  metrics: AssetMetrics;
  equityCurve: Array<{ timestamp: Date; equity: number }>;
}

export interface AssetMetrics {
  totalReturn: number;
  annualizedReturn: number;
  volatility: number;
  sharpeRatio: number;
  maxDrawdown: number;
  winRate: number;
  profitFactor: number;
  avgTradeDuration: number; // minutes
}

export interface PortfolioMetrics {
  totalReturn: number;
  annualizedReturn: number;
  volatility: number;
  sharpeRatio: number;
  sortinoRatio: number;
  maxDrawdown: number;
  calmarRatio: number;
  beta: number;
  alpha: number;
  informationRatio: number;
  trackingError: number;
}

export interface CorrelationMatrix {
  symbols: string[];
  matrix: number[][]; // 2D array of correlations
  timestamp: Date;
}

export interface MultiAssetResult {
  config: MultiAssetConfig;
  assetResults: Map<string, AssetBacktestResult>;
  portfolioMetrics: PortfolioMetrics;
  correlationMatrix: CorrelationMatrix;
  portfolioEquityCurve: Array<{
    timestamp: Date;
    equity: number;
    drawdown: number;
    assetExposures: Record<string, number>;
  }>;
  riskMetrics: PortfolioRiskMetrics;
  allocationHistory: Array<{
    timestamp: Date;
    allocations: Record<string, number>;
  }>;
}

export interface PortfolioRiskMetrics {
  var95: number; // Value at Risk 95%
  var99: number;
  cvar95: number; // Conditional VaR
  maxSectorExposure: number;
  concentrationRisk: number;
  diversificationRatio: number;
}

// ==================== MULTI-ASSET ENGINE ====================

/**
 * Multi-Asset Backtesting Engine
 */
export class MultiAssetBacktestEngine {
  private config: MultiAssetConfig;
  private assetEngines: Map<string, any> = new Map();
  private positions: Map<string, any> = new Map();
  private balance: number;
  private peakEquity: number;
  
  constructor(config: MultiAssetConfig) {
    this.config = config;
    this.balance = config.initialCapital;
    this.peakEquity = config.initialCapital;
  }
  
  /**
   * Run multi-asset backtest
   */
  async run(
    candlesBySymbol: Map<string, Array<{
      timestamp: Date;
      open: number;
      high: number;
      low: number;
      close: number;
      volume: number;
    }>>,
    signalGenerator: (symbol: string, candles: any[]) => Array<{
      timestamp: Date;
      direction: 'LONG' | 'SHORT';
      action: 'ENTER' | 'EXIT';
      confidence?: number;
    }>,
    benchmarkCandles?: Array<{ timestamp: Date; close: number }>
  ): Promise<MultiAssetResult> {
    console.log(`[MultiAsset] Starting backtest for ${this.config.symbols.length} symbols`);
    console.log(`[MultiAsset] Symbols: ${this.config.symbols.join(', ')}`);
    
    const assetResults = new Map<string, AssetBacktestResult>();
    const portfolioEquityCurve: Array<{
      timestamp: Date;
      equity: number;
      drawdown: number;
      assetExposures: Record<string, number>;
    }> = [];
    const allocationHistory: Array<{
      timestamp: Date;
      allocations: Record<string, number>;
    }> = [];
    
    // Get all unique timestamps
    const allTimestamps = this.getAllTimestamps(candlesBySymbol);
    console.log(`[MultiAsset] Total timestamps: ${allTimestamps.length}`);
    
    // Process each timestamp
    for (const timestamp of allTimestamps) {
      // Get prices for this timestamp
      const prices = this.getPricesAtTimestamp(candlesBySymbol, timestamp);
      
      // Update positions
      this.updatePositions(prices);
      
      // Generate signals
      for (const symbol of this.config.symbols) {
        const candles = candlesBySymbol.get(symbol) || [];
        const signals = signalGenerator(symbol, candles);
        const relevantSignals = signals.filter(s => s.timestamp.getTime() === timestamp.getTime());
        
        for (const signal of relevantSignals) {
          this.processSignal(symbol, signal, prices[symbol] || 0);
        }
      }
      
      // Record portfolio state
      const equity = this.calculatePortfolioEquity(prices);
      const drawdown = this.peakEquity - equity;
      const assetExposures = this.calculateAssetExposures(prices);
      
      if (equity > this.peakEquity) {
        this.peakEquity = equity;
      }
      
      portfolioEquityCurve.push({
        timestamp,
        equity,
        drawdown,
        assetExposures,
      });
      
      // Record allocation
      allocationHistory.push({
        timestamp,
        allocations: this.calculateAllocations(prices),
      });
    }
    
    // Calculate correlation matrix
    const correlationMatrix = this.calculateCorrelationMatrix(candlesBySymbol);
    
    // Calculate portfolio metrics
    const portfolioMetrics = this.calculatePortfolioMetrics(
      portfolioEquityCurve,
      benchmarkCandles
    );
    
    // Calculate risk metrics
    const riskMetrics = this.calculateRiskMetrics(
      portfolioEquityCurve,
      correlationMatrix
    );
    
    // Generate asset results
    for (const symbol of this.config.symbols) {
      const assetResult = this.generateAssetResult(symbol, candlesBySymbol.get(symbol) || []);
      assetResults.set(symbol, assetResult);
    }
    
    console.log(`[MultiAsset] Backtest completed`);
    console.log(`[MultiAsset] Portfolio Return: ${portfolioMetrics.totalReturn.toFixed(2)}%`);
    console.log(`[MultiAsset] Sharpe Ratio: ${portfolioMetrics.sharpeRatio.toFixed(2)}`);
    console.log(`[MultiAsset] Max Drawdown: ${portfolioMetrics.maxDrawdown.toFixed(2)}%`);
    
    return {
      config: this.config,
      assetResults,
      portfolioMetrics,
      correlationMatrix,
      portfolioEquityCurve,
      riskMetrics,
      allocationHistory,
    };
  }
  
  /**
   * Get all unique timestamps
   */
  private getAllTimestamps(
    candlesBySymbol: Map<string, Array<{ timestamp: Date }>>
  ): Date[] {
    const timestampSet = new Set<number>();
    
    for (const candles of candlesBySymbol.values()) {
      for (const candle of candles) {
        timestampSet.add(candle.timestamp.getTime());
      }
    }
    
    return Array.from(timestampSet)
      .sort((a, b) => a - b)
      .map(t => new Date(t));
  }
  
  /**
   * Get prices at a specific timestamp
   */
  private getPricesAtTimestamp(
    candlesBySymbol: Map<string, Array<{ timestamp: Date; close: number }>>,
    timestamp: Date
  ): Record<string, number> {
    const prices: Record<string, number> = {};
    
    for (const [symbol, candles] of candlesBySymbol) {
      const candle = candles.find(c => c.timestamp.getTime() === timestamp.getTime());
      if (candle) {
        prices[symbol] = candle.close;
      }
    }
    
    return prices;
  }
  
  /**
   * Update all open positions
   */
  private updatePositions(prices: Record<string, number>): void {
    for (const [symbol, position] of this.positions) {
      const price = prices[symbol];
      if (!price) continue;
      
      position.currentPrice = price;
      
      // Update highest/lowest
      if (position.direction === 'LONG') {
        position.highestPrice = Math.max(position.highestPrice, price);
      } else {
        position.lowestPrice = Math.min(position.lowestPrice, price);
      }
      
      // Check SL/TP
      if (position.stopLoss) {
        const slHit = position.direction === 'LONG'
          ? price <= position.stopLoss
          : price >= position.stopLoss;
        
        if (slHit) {
          this.closePosition(symbol, position.stopLoss);
        }
      }
      
      if (position.takeProfit) {
        const tpHit = position.direction === 'LONG'
          ? price >= position.takeProfit
          : price <= position.takeProfit;
        
        if (tpHit) {
          this.closePosition(symbol, position.takeProfit);
        }
      }
    }
  }
  
  /**
   * Process a trading signal
   */
  private processSignal(
    symbol: string,
    signal: { direction: 'LONG' | 'SHORT'; action: 'ENTER' | 'EXIT'; confidence?: number },
    price: number
  ): void {
    if (price === 0) return;
    
    if (signal.action === 'ENTER' && !this.positions.has(symbol)) {
      // Position sizing
      const positionSize = this.calculatePositionSize(symbol, price, signal.confidence);
      
      if (positionSize > 0) {
        this.openPosition(symbol, signal.direction, positionSize, price);
      }
    } else if (signal.action === 'EXIT' && this.positions.has(symbol)) {
      this.closePosition(symbol, price);
    }
  }
  
  /**
   * Calculate position size
   */
  private calculatePositionSize(
    symbol: string,
    price: number,
    confidence?: number
  ): number {
    const maxPositionValue = this.balance * (this.config.maxPositionPerAsset / 100);
    const riskAmount = this.balance * (this.config.portfolioRiskLimit / 100);
    
    // Adjust for confidence
    const confidenceMultiplier = confidence ? Math.min(1, confidence) : 0.5;
    
    const positionValue = Math.min(maxPositionValue, riskAmount * 10) * confidenceMultiplier;
    
    return positionValue / price;
  }
  
  /**
   * Open a position
   */
  private openPosition(
    symbol: string,
    direction: 'LONG' | 'SHORT',
    quantity: number,
    price: number
  ): void {
    const positionValue = quantity * price;
    
    if (positionValue > this.balance) {
      console.warn(`[MultiAsset] Insufficient balance for ${symbol}`);
      return;
    }
    
    this.balance -= positionValue;
    
    this.positions.set(symbol, {
      direction,
      quantity,
      entryPrice: price,
      currentPrice: price,
      highestPrice: direction === 'LONG' ? price : Infinity,
      lowestPrice: direction === 'SHORT' ? price : 0,
      openedAt: new Date(),
    });
  }
  
  /**
   * Close a position
   */
  private closePosition(symbol: string, price: number): void {
    const position = this.positions.get(symbol);
    if (!position) return;
    
    const positionValue = position.quantity * price;
    const pnl = position.direction === 'LONG'
      ? (price - position.entryPrice) * position.quantity
      : (position.entryPrice - price) * position.quantity;
    
    this.balance += positionValue;
    this.positions.delete(symbol);
  }
  
  /**
   * Calculate portfolio equity
   */
  private calculatePortfolioEquity(prices: Record<string, number>): number {
    let equity = this.balance;
    
    for (const [symbol, position] of this.positions) {
      const price = prices[symbol] || position.currentPrice;
      equity += position.quantity * price;
    }
    
    return equity;
  }
  
  /**
   * Calculate asset exposures
   */
  private calculateAssetExposures(prices: Record<string, number>): Record<string, number> {
    const exposures: Record<string, number> = {};
    const totalEquity = this.calculatePortfolioEquity(prices);
    
    for (const [symbol, position] of this.positions) {
      const price = prices[symbol] || position.currentPrice;
      const exposure = (position.quantity * price) / totalEquity * 100;
      exposures[symbol] = exposure;
    }
    
    return exposures;
  }
  
  /**
   * Calculate allocations
   */
  private calculateAllocations(prices: Record<string, number>): Record<string, number> {
    const allocations: Record<string, number> = {};
    const totalEquity = this.calculatePortfolioEquity(prices);
    
    // Add cash allocation
    allocations['CASH'] = (this.balance / totalEquity) * 100;
    
    // Add position allocations
    for (const [symbol, position] of this.positions) {
      const price = prices[symbol] || position.currentPrice;
      allocations[symbol] = (position.quantity * price) / totalEquity * 100;
    }
    
    return allocations;
  }
  
  /**
   * Calculate correlation matrix
   */
  private calculateCorrelationMatrix(
    candlesBySymbol: Map<string, Array<{ timestamp: Date; close: number }>>
  ): CorrelationMatrix {
    const symbols = Array.from(candlesBySymbol.keys());
    const returns: Map<string, number[]> = new Map();
    
    // Calculate returns for each symbol
    for (const symbol of symbols) {
      const candles = candlesBySymbol.get(symbol) || [];
      const symbolReturns: number[] = [];
      
      for (let i = 1; i < candles.length; i++) {
        if (candles[i - 1].close > 0) {
          symbolReturns.push(
            (candles[i].close - candles[i - 1].close) / candles[i - 1].close
          );
        }
      }
      
      returns.set(symbol, symbolReturns);
    }
    
    // Build correlation matrix
    const matrix: number[][] = [];
    
    for (let i = 0; i < symbols.length; i++) {
      const row: number[] = [];
      
      for (let j = 0; j < symbols.length; j++) {
        if (i === j) {
          row.push(1);
        } else {
          const corr = this.calculateCorrelation(
            returns.get(symbols[i]) || [],
            returns.get(symbols[j]) || []
          );
          row.push(corr);
        }
      }
      
      matrix.push(row);
    }
    
    return {
      symbols,
      matrix,
      timestamp: new Date(),
    };
  }
  
  /**
   * Calculate Pearson correlation
   */
  private calculateCorrelation(x: number[], y: number[]): number {
    const n = Math.min(x.length, y.length);
    if (n < 2) return 0;
    
    const xSlice = x.slice(0, n);
    const ySlice = y.slice(0, n);
    
    const meanX = xSlice.reduce((a, b) => a + b, 0) / n;
    const meanY = ySlice.reduce((a, b) => a + b, 0) / n;
    
    let numerator = 0;
    let denomX = 0;
    let denomY = 0;
    
    for (let i = 0; i < n; i++) {
      const dx = xSlice[i] - meanX;
      const dy = ySlice[i] - meanY;
      numerator += dx * dy;
      denomX += dx * dx;
      denomY += dy * dy;
    }
    
    const denominator = Math.sqrt(denomX * denomY);
    return denominator > 0 ? numerator / denominator : 0;
  }
  
  /**
   * Calculate portfolio metrics
   */
  private calculatePortfolioMetrics(
    equityCurve: Array<{ timestamp: Date; equity: number }>,
    benchmarkCandles?: Array<{ timestamp: Date; close: number }>
  ): PortfolioMetrics {
    const equities = equityCurve.map(e => e.equity);
    const initialEquity = equities[0];
    const finalEquity = equities[equities.length - 1];
    
    // Returns
    const returns: number[] = [];
    for (let i = 1; i < equities.length; i++) {
      if (equities[i - 1] > 0) {
        returns.push((equities[i] - equities[i - 1]) / equities[i - 1]);
      }
    }
    
    // Total return
    const totalReturn = ((finalEquity - initialEquity) / initialEquity) * 100;
    
    // Annualized return
    const days = (equityCurve[equityCurve.length - 1].timestamp.getTime() - 
                  equityCurve[0].timestamp.getTime()) / (24 * 60 * 60 * 1000);
    const years = days / 365;
    const annualizedReturn = years > 0 
      ? (Math.pow(finalEquity / initialEquity, 1 / years) - 1) * 100 
      : 0;
    
    // Volatility
    const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
    const volatility = Math.sqrt(variance * 252) * 100; // Annualized
    
    // Sharpe
    const sharpeRatio = volatility > 0 ? annualizedReturn / volatility : 0;
    
    // Max drawdown
    let peak = initialEquity;
    let maxDD = 0;
    for (const equity of equities) {
      if (equity > peak) peak = equity;
      const dd = (peak - equity) / peak * 100;
      if (dd > maxDD) maxDD = dd;
    }
    
    // Sortino
    const negativeReturns = returns.filter(r => r < 0);
    const downsideDeviation = negativeReturns.length > 1
      ? Math.sqrt(negativeReturns.reduce((sum, r) => sum + r * r, 0) / negativeReturns.length) * Math.sqrt(252) * 100
      : 0;
    const sortinoRatio = downsideDeviation > 0 ? annualizedReturn / downsideDeviation : 0;
    
    // Calmar
    const calmarRatio = maxDD > 0 ? annualizedReturn / maxDD : 0;
    
    // Beta and Alpha (if benchmark provided)
    let beta = 1;
    let alpha = 0;
    let informationRatio = 0;
    let trackingError = 0;
    
    if (benchmarkCandles && benchmarkCandles.length > 0) {
      const benchmarkReturns = this.calculateBenchmarkReturns(benchmarkCandles);
      
      beta = this.calculateBeta(returns, benchmarkReturns);
      
      const benchmarkAnnualReturn = this.calculateAnnualizedReturn(benchmarkCandles);
      alpha = annualizedReturn - (0.02 + beta * (benchmarkAnnualReturn - 0.02)); // Risk-free = 2%
      
      // Tracking error
      const excessReturns = returns.map((r, i) => r - (benchmarkReturns[i] || 0));
      trackingError = Math.sqrt(excessReturns.reduce((sum, r) => sum + r * r, 0) / excessReturns.length) * Math.sqrt(252) * 100;
      
      // Information ratio
      const avgExcess = excessReturns.reduce((a, b) => a + b, 0) / excessReturns.length * 252 * 100;
      informationRatio = trackingError > 0 ? avgExcess / trackingError : 0;
    }
    
    return {
      totalReturn,
      annualizedReturn,
      volatility,
      sharpeRatio,
      sortinoRatio,
      maxDrawdown: maxDD,
      calmarRatio,
      beta,
      alpha,
      informationRatio,
      trackingError,
    };
  }
  
  /**
   * Calculate risk metrics
   */
  private calculateRiskMetrics(
    equityCurve: Array<{ timestamp: Date; equity: number; assetExposures: Record<string, number> }>,
    correlationMatrix: CorrelationMatrix
  ): PortfolioRiskMetrics {
    const returns = this.calculateEquityReturns(equityCurve);
    
    // VaR
    const sortedReturns = [...returns].sort((a, b) => a - b);
    const var95 = sortedReturns[Math.floor(sortedReturns.length * 0.05)] * 100;
    const var99 = sortedReturns[Math.floor(sortedReturns.length * 0.01)] * 100;
    
    // CVaR
    const tailReturns95 = sortedReturns.slice(0, Math.floor(sortedReturns.length * 0.05));
    const cvar95 = tailReturns95.reduce((a, b) => a + b, 0) / tailReturns95.length * 100;
    
    // Concentration risk
    const lastExposures = equityCurve[equityCurve.length - 1]?.assetExposures || {};
    const exposures = Object.values(lastExposures);
    const concentrationRisk = exposures.length > 0 
      ? Math.max(...exposures)
      : 0;
    
    // Diversification ratio
    const avgCorrelation = this.calculateAverageCorrelation(correlationMatrix);
    const diversificationRatio = 1 - avgCorrelation;
    
    return {
      var95,
      var99,
      cvar95,
      maxSectorExposure: concentrationRisk,
      concentrationRisk,
      diversificationRatio,
    };
  }
  
  /**
   * Calculate equity returns
   */
  private calculateEquityReturns(
    equityCurve: Array<{ equity: number }>
  ): number[] {
    const returns: number[] = [];
    for (let i = 1; i < equityCurve.length; i++) {
      if (equityCurve[i - 1].equity > 0) {
        returns.push((equityCurve[i].equity - equityCurve[i - 1].equity) / equityCurve[i - 1].equity);
      }
    }
    return returns;
  }
  
  /**
   * Calculate benchmark returns
   */
  private calculateBenchmarkReturns(
    candles: Array<{ close: number }>
  ): number[] {
    const returns: number[] = [];
    for (let i = 1; i < candles.length; i++) {
      if (candles[i - 1].close > 0) {
        returns.push((candles[i].close - candles[i - 1].close) / candles[i - 1].close);
      }
    }
    return returns;
  }
  
  /**
   * Calculate annualized return from candles
   */
  private calculateAnnualizedReturn(
    candles: Array<{ timestamp: Date; close: number }>
  ): number {
    if (candles.length < 2) return 0;
    
    const startPrice = candles[0].close;
    const endPrice = candles[candles.length - 1].close;
    const days = (candles[candles.length - 1].timestamp.getTime() - 
                 candles[0].timestamp.getTime()) / (24 * 60 * 60 * 1000);
    const years = days / 365;
    
    return years > 0 
      ? (Math.pow(endPrice / startPrice, 1 / years) - 1) * 100 
      : 0;
  }
  
  /**
   * Calculate beta
   */
  private calculateBeta(portfolioReturns: number[], benchmarkReturns: number[]): number {
    const n = Math.min(portfolioReturns.length, benchmarkReturns.length);
    if (n < 2) return 1;
    
    const p = portfolioReturns.slice(0, n);
    const b = benchmarkReturns.slice(0, n);
    
    const meanP = p.reduce((a, x) => a + x, 0) / n;
    const meanB = b.reduce((a, x) => a + x, 0) / n;
    
    let covariance = 0;
    let varianceB = 0;
    
    for (let i = 0; i < n; i++) {
      covariance += (p[i] - meanP) * (b[i] - meanB);
      varianceB += Math.pow(b[i] - meanB, 2);
    }
    
    return varianceB > 0 ? covariance / varianceB : 1;
  }
  
  /**
   * Calculate average correlation
   */
  private calculateAverageCorrelation(matrix: CorrelationMatrix): number {
    const n = matrix.symbols.length;
    if (n < 2) return 0;
    
    let sum = 0;
    let count = 0;
    
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        sum += Math.abs(matrix.matrix[i][j]);
        count++;
      }
    }
    
    return count > 0 ? sum / count : 0;
  }
  
  /**
   * Generate asset result
   */
  private generateAssetResult(
    symbol: string,
    candles: Array<{ timestamp: Date; close: number }>
  ): AssetBacktestResult {
    // This would normally contain the actual trades and metrics
    return {
      symbol,
      trades: [],
      metrics: {
        totalReturn: 0,
        annualizedReturn: 0,
        volatility: 0,
        sharpeRatio: 0,
        maxDrawdown: 0,
        winRate: 0,
        profitFactor: 0,
        avgTradeDuration: 0,
      },
      equityCurve: [],
    };
  }
}

// ==================== EXPORT ====================

export default MultiAssetBacktestEngine;
