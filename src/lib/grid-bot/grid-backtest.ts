/**
 * Grid Backtest Engine
 * 
 * Comprehensive backtest engine for grid trading strategies.
 * Simulates grid bot performance on historical candle data with
 * realistic fee, slippage, and fill modeling.
 * 
 * Features:
 * - Arithmetic and Geometric grid types
 * - Fixed and dynamic slippage models
 * - Comprehensive performance metrics (Sharpe, Sortino, etc.)
 * - Equity curve generation
 * - Grid efficiency analysis
 * 
 * @module grid-bot/grid-backtest
 */

import { Candle, Timeframe } from '../common-types';
import { GridLevel, GridTrade, GridOrder } from './types';

// ==================== TYPES ====================

/**
 * Configuration for grid backtest
 */
export interface GridBacktestConfig {
  /** Trading pair symbol (e.g., "BTCUSDT") */
  symbol: string;
  /** Candle timeframe for simulation */
  timeframe: Timeframe;
  /** Grid spacing type */
  gridType: 'ARITHMETIC' | 'GEOMETRIC';
  /** Upper price boundary for grid */
  upperPrice: number;
  /** Lower price boundary for grid */
  lowerPrice: number;
  /** Number of grid levels */
  gridCount: number;
  /** Total investment amount in quote currency */
  totalInvestment: number;
  /** Leverage multiplier */
  leverage: number;
  /** Fee rate in percentage (e.g., 0.1 for 0.1%) */
  feeRate: number;
  /** Slippage model to use */
  slippageModel: 'fixed' | 'dynamic';
  /** Fixed slippage percentage (used when model is 'fixed') */
  fixedSlippagePercent?: number;
  /** Backtest start date */
  startDate: Date;
  /** Backtest end date */
  endDate: Date;
}

/**
 * Result of a grid backtest simulation
 */
export interface GridBacktestResult {
  /** Total profit in quote currency */
  totalProfit: number;
  /** Total profit as percentage of investment */
  totalProfitPercent: number;
  /** Percentage of winning trades */
  winRate: number;
  /** Average profit per grid level */
  avgProfitPerGrid: number;
  /** Maximum drawdown in quote currency */
  maxDrawdown: number;
  /** Maximum drawdown as percentage */
  maxDrawdownPercent: number;
  /** Percentage of grid levels that were filled at least once */
  gridEfficiency: number;
  /** Percentage of orders that were filled */
  fillRate: number;
  /** Average slippage experienced */
  avgSlippage: number;
  /** Total number of trades executed */
  totalTrades: number;
  /** Total fees paid in quote currency */
  totalFees: number;
  /** Sharpe ratio (risk-adjusted return) */
  sharpeRatio: number;
  /** Profit factor (gross profit / gross loss) */
  profitFactor: number;
  /** Sortino ratio (downside risk-adjusted return) */
  sortinoRatio: number;
  /** Calmar ratio (return / max drawdown) */
  calmarRatio: number;
  /** List of all trades executed */
  trades: GridTrade[];
  /** Equity curve data points */
  equityCurve: Array<{ timestamp: number; equity: number }>;
  /** Grid levels with fill statistics */
  gridLevelsStats: GridLevelStats[];
  /** Backtest configuration used */
  config: GridBacktestConfig;
  /** Backtest execution metadata */
  metadata: BacktestMetadata;
}

/**
 * Statistics for a single grid level
 */
export interface GridLevelStats {
  /** Grid level index */
  index: number;
  /** Price level */
  price: number;
  /** Number of times this level was filled */
  fillCount: number;
  /** Total profit from this level */
  totalProfit: number;
  /** Average profit per fill */
  avgProfit: number;
}

/**
 * Backtest execution metadata
 */
export interface BacktestMetadata {
  /** Number of candles processed */
  candlesProcessed: number;
  /** Time range of data */
  dataRange: {
    start: number;
    end: number;
  };
  /** Execution time in milliseconds */
  executionTimeMs: number;
  /** Warnings generated during backtest */
  warnings: string[];
}

/**
 * Internal state for simulated grid level
 */
interface SimulatedGridLevel extends GridLevel {
  /** Current position held at this level (negative = short) */
  position: number;
  /** Average entry price for current position */
  avgEntryPrice: number;
  /** Number of times filled */
  fillCount: number;
  /** Total profit from this level */
  totalProfit: number;
  /** Pending buy order */
  pendingBuyOrder: SimulatedOrder | null;
  /** Pending sell order */
  pendingSellOrder: SimulatedOrder | null;
}

/**
 * Simulated order for backtest
 */
interface SimulatedOrder {
  id: string;
  side: 'BUY' | 'SELL';
  price: number;
  quantity: number;
  createdAt: number;
}

/**
 * Internal trade record for backtest
 */
interface BacktestTrade {
  id: string;
  entryPrice: number;
  entryQuantity: number;
  entryTime: number;
  gridLevel: number;
  exitPrice: number | null;
  exitTime: number | null;
  pnl: number;
  fees: number;
  slippage: number;
  side: 'BUY' | 'SELL';
}

// ==================== CONSTANTS ====================

const DEFAULT_FIXED_SLIPPAGE = 0.05; // 0.05%
const RISK_FREE_RATE = 0.02; // 2% annual risk-free rate for Sharpe calculation

// ==================== GRID BACKTEST ENGINE ====================

/**
 * Grid Backtest Engine
 * 
 * Simulates grid trading strategy on historical data.
 * Provides comprehensive performance analysis including:
 * - Risk-adjusted returns (Sharpe, Sortino, Calmar)
 * - Drawdown analysis
 * - Grid efficiency metrics
 * - Equity curve generation
 * 
 * @example
 * ```typescript
 * const config: GridBacktestConfig = {
 *   symbol: 'BTCUSDT',
 *   timeframe: '1h',
 *   gridType: 'ARITHMETIC',
 *   upperPrice: 50000,
 *   lowerPrice: 40000,
 *   gridCount: 20,
 *   totalInvestment: 10000,
 *   leverage: 1,
 *   feeRate: 0.1,
 *   slippageModel: 'fixed',
 *   startDate: new Date('2024-01-01'),
 *   endDate: new Date('2024-12-31'),
 * };
 * 
 * const engine = new GridBacktestEngine(config);
 * const result = await engine.run(candles);
 * ```
 */
export class GridBacktestEngine {
  private config: GridBacktestConfig;
  private gridLevels: SimulatedGridLevel[] = [];
  private trades: BacktestTrade[] = [];
  private equityCurve: Array<{ timestamp: number; equity: number }> = [];
  private currentEquity: number = 0;
  private peakEquity: number = 0;
  private maxDrawdown: number = 0;
  private maxDrawdownPercent: number = 0;
  private totalFees: number = 0;
  private totalSlippage: number = 0;
  private slippageCount: number = 0;
  private warnings: string[] = [];
  private orderIdCounter: number = 0;

  constructor(config: GridBacktestConfig) {
    this.config = this.validateConfig(config);
  }

  // ==================== PUBLIC METHODS ====================

  /**
   * Run backtest on historical candle data
   * 
   * @param candles - Array of historical candles (must be sorted by timestamp ascending)
   * @returns Backtest result with comprehensive metrics
   * @throws Error if candles array is empty or invalid
   */
  async run(candles: Candle[]): Promise<GridBacktestResult> {
    const startTime = Date.now();

    // Validate input
    this.validateCandles(candles);

    // Initialize simulation state
    this.initializeSimulation(candles);

    // Process each candle
    for (let i = 0; i < candles.length; i++) {
      const candle = candles[i];
      this.processCandle(candle, i === 0);
    }

    // Calculate final metrics
    const executionTimeMs = Date.now() - startTime;
    const result = this.buildResult(executionTimeMs, candles);

    return result;
  }

  /**
   * Get grid levels that would be created with current config
   * Useful for visualizing the grid before running backtest
   */
  getGridLevels(): Array<{ index: number; price: number }> {
    const prices = this.calculateGridPrices();
    return prices.map((price, index) => ({ index, price }));
  }

  // =================--- PRIVATE METHODS - INITIALIZATION -------------------//

  /**
   * Validate and normalize configuration
   */
  private validateConfig(config: GridBacktestConfig): GridBacktestConfig {
    if (!config.symbol || config.symbol.trim() === '') {
      throw new Error('Symbol is required');
    }

    if (config.upperPrice <= config.lowerPrice) {
      throw new Error('Upper price must be greater than lower price');
    }

    if (config.gridCount < 2) {
      throw new Error('Grid count must be at least 2');
    }

    if (config.totalInvestment <= 0) {
      throw new Error('Total investment must be positive');
    }

    if (config.leverage < 1) {
      throw new Error('Leverage must be at least 1');
    }

    if (config.feeRate < 0) {
      throw new Error('Fee rate cannot be negative');
    }

    if (config.startDate >= config.endDate) {
      throw new Error('Start date must be before end date');
    }

    return {
      ...config,
      fixedSlippagePercent: config.fixedSlippagePercent ?? DEFAULT_FIXED_SLIPPAGE,
    };
  }

  /**
   * Validate candle data
   */
  private validateCandles(candles: Candle[]): void {
    if (!candles || candles.length === 0) {
      throw new Error('Candles array cannot be empty');
    }

    // Check if sorted by timestamp
    for (let i = 1; i < candles.length; i++) {
      if (candles[i].timestamp <= candles[i - 1].timestamp) {
        throw new Error('Candles must be sorted by timestamp in ascending order');
      }
    }

    // Validate individual candles
    for (const candle of candles) {
      if (candle.high < candle.low) {
        this.warnings.push(`Invalid candle: high (${candle.high}) < low (${candle.low})`);
      }
      if (candle.open < 0 || candle.close < 0 || candle.high < 0 || candle.low < 0) {
        throw new Error('Candle prices cannot be negative');
      }
    }
  }

  /**
   * Initialize simulation state
   */
  private initializeSimulation(candles: Candle[]): void {
    // Reset state
    this.trades = [];
    this.equityCurve = [];
    this.totalFees = 0;
    this.totalSlippage = 0;
    this.slippageCount = 0;
    this.maxDrawdown = 0;
    this.maxDrawdownPercent = 0;
    this.warnings = [];
    this.orderIdCounter = 0;

    // Initialize equity
    this.currentEquity = this.config.totalInvestment;
    this.peakEquity = this.config.totalInvestment;

    // Create grid levels
    const prices = this.calculateGridPrices();
    const quantityPerLevel = this.calculateQuantityPerLevel(prices);

    this.gridLevels = prices.map((price, index) => ({
      index,
      price,
      quantity: quantityPerLevel,
      filled: false,
      position: 0,
      avgEntryPrice: 0,
      fillCount: 0,
      totalProfit: 0,
      pendingBuyOrder: null,
      pendingSellOrder: null,
    }));

    // Place initial orders
    const firstCandle = candles[0];
    this.placeInitialOrders(firstCandle);
  }

  /**
   * Calculate grid price levels
   */
  private calculateGridPrices(): number[] {
    const { upperPrice, lowerPrice, gridCount, gridType } = this.config;
    const prices: number[] = [];

    if (gridType === 'ARITHMETIC') {
      // Equal price intervals
      const step = (upperPrice - lowerPrice) / (gridCount - 1);
      for (let i = 0; i < gridCount; i++) {
        prices.push(lowerPrice + step * i);
      }
    } else {
      // Geometric - equal percentage intervals
      const ratio = Math.pow(upperPrice / lowerPrice, 1 / (gridCount - 1));
      for (let i = 0; i < gridCount; i++) {
        prices.push(lowerPrice * Math.pow(ratio, i));
      }
    }

    return prices;
  }

  /**
   * Calculate quantity per grid level
   */
  private calculateQuantityPerLevel(prices: number[]): number {
    // Distribute investment evenly across levels
    // Each level gets totalInvestment / (gridCount * avgPrice) quantity
    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
    const totalQuantity = this.config.totalInvestment / avgPrice;
    return totalQuantity / this.config.gridCount;
  }

  /**
   * Place initial orders based on first candle price
   */
  private placeInitialOrders(firstCandle: Candle): void {
    const currentPrice = firstCandle.open;

    for (const level of this.gridLevels) {
      // Place buy orders below current price
      if (level.price < currentPrice) {
        level.pendingBuyOrder = this.createOrder('BUY', level.price, level.quantity, firstCandle.timestamp);
      }
      // Place sell orders above current price
      else if (level.price > currentPrice) {
        level.pendingSellOrder = this.createOrder('SELL', level.price, level.quantity, firstCandle.timestamp);
      }
      // Skip level at current price (would be filled immediately)
    }
  }

  // =================--- PRIVATE METHODS - SIMULATION -------------------//

  /**
   * Process a single candle
   */
  private processCandle(candle: Candle, isFirstCandle: boolean): void {
    const { timestamp, open, high, low, close } = candle;

    // Simulate price movement through the candle
    // Check for fills at open, high, low, close in order
    this.checkFillsAtPrice(open, timestamp);

    // Check if price went through high
    if (high > open) {
      this.checkFillsAtPrice(high, timestamp);
    }

    // Check if price went through low
    if (low < Math.min(open, high)) {
      this.checkFillsAtPrice(low, timestamp);
    }

    // Check close price
    if (close !== low && close !== high && close !== open) {
      this.checkFillsAtPrice(close, timestamp);
    }

    // Update equity curve
    this.updateEquityCurve(timestamp, close);
  }

  /**
   * Check for order fills at a specific price
   */
  private checkFillsAtPrice(price: number, timestamp: number): void {
    // Check each grid level for potential fills
    for (const level of this.gridLevels) {
      // Check buy orders
      if (level.pendingBuyOrder) {
        if (this.simulateGridFill(price, level.pendingBuyOrder, level, timestamp)) {
          level.pendingBuyOrder = null;
        }
      }

      // Check sell orders
      if (level.pendingSellOrder) {
        if (this.simulateGridFill(price, level.pendingSellOrder, level, timestamp)) {
          level.pendingSellOrder = null;
        }
      }
    }
  }

  /**
   * Simulate a grid order fill
   * Returns true if order was filled
   */
  private simulateGridFill(
    currentPrice: number,
    order: SimulatedOrder,
    level: SimulatedGridLevel,
    timestamp: number
  ): boolean {
    // Check if price crossed the order level
    const wouldFill = order.side === 'BUY'
      ? currentPrice <= order.price
      : currentPrice >= order.price;

    if (!wouldFill) {
      return false;
    }

    // Calculate fill price with slippage
    const fillPrice = this.calculateFillPrice(order.price, order.side, currentPrice);

    // Calculate fees
    const fee = this.calculateFee(fillPrice, order.quantity);
    this.totalFees += fee;

    // Calculate slippage cost
    const slippage = this.calculateSlippageCost(order.price, fillPrice, order.quantity);
    this.totalSlippage += slippage;
    this.slippageCount++;

    // Execute the trade
    if (order.side === 'BUY') {
      this.executeBuy(level, fillPrice, order.quantity, fee, slippage, order.createdAt, timestamp);
    } else {
      this.executeSell(level, fillPrice, order.quantity, fee, slippage, order.createdAt, timestamp);
    }

    level.fillCount++;
    level.filled = true;

    return true;
  }

  /**
   * Execute a buy order
   */
  private executeBuy(
    level: SimulatedGridLevel,
    fillPrice: number,
    quantity: number,
    fee: number,
    slippage: number,
    entryTime: number,
    exitTime: number
  ): void {
    // If we have a position, close it (profit taking)
    if (level.position < 0) {
      // Closing short position
      const closeQuantity = Math.min(Math.abs(level.position), quantity);
      const pnl = (level.avgEntryPrice - fillPrice) * closeQuantity - fee;

      this.recordTrade({
        id: `trade_${this.orderIdCounter++}`,
        entryPrice: level.avgEntryPrice,
        entryQuantity: closeQuantity,
        entryTime,
        gridLevel: level.index,
        exitPrice: fillPrice,
        exitTime,
        pnl,
        fees: fee,
        slippage,
        side: 'BUY',
      });

      level.position += closeQuantity;
      level.totalProfit += pnl;
      this.currentEquity += pnl;

      // If there's remaining quantity, open a new long position
      if (quantity > closeQuantity) {
        const remainingQty = quantity - closeQuantity;
        level.position = remainingQty;
        level.avgEntryPrice = fillPrice;
      }
    } else {
      // Open or add to long position
      const totalQuantity = level.position + quantity;
      level.avgEntryPrice = level.position > 0
        ? (level.avgEntryPrice * level.position + fillPrice * quantity) / totalQuantity
        : fillPrice;
      level.position = totalQuantity;
    }

    // Place sell order at next level up
    this.placeCounterOrder(level, 'BUY', exitTime);
  }

  /**
   * Execute a sell order
   */
  private executeSell(
    level: SimulatedGridLevel,
    fillPrice: number,
    quantity: number,
    fee: number,
    slippage: number,
    entryTime: number,
    exitTime: number
  ): void {
    // If we have a position, close it (profit taking)
    if (level.position > 0) {
      // Closing long position
      const closeQuantity = Math.min(level.position, quantity);
      const pnl = (fillPrice - level.avgEntryPrice) * closeQuantity - fee;

      this.recordTrade({
        id: `trade_${this.orderIdCounter++}`,
        entryPrice: level.avgEntryPrice,
        entryQuantity: closeQuantity,
        entryTime,
        gridLevel: level.index,
        exitPrice: fillPrice,
        exitTime,
        pnl,
        fees: fee,
        slippage,
        side: 'SELL',
      });

      level.position -= closeQuantity;
      level.totalProfit += pnl;
      this.currentEquity += pnl;

      // If there's remaining quantity, open a new short position
      if (quantity > closeQuantity) {
        const remainingQty = quantity - closeQuantity;
        level.position = -remainingQty;
        level.avgEntryPrice = fillPrice;
      }
    } else {
      // Open or add to short position
      const totalQuantity = Math.abs(level.position) + quantity;
      level.avgEntryPrice = level.position < 0
        ? (level.avgEntryPrice * Math.abs(level.position) + fillPrice * quantity) / totalQuantity
        : fillPrice;
      level.position = -totalQuantity;
    }

    // Place buy order at next level down
    this.placeCounterOrder(level, 'SELL', exitTime);
  }

  /**
   * Place counter order after a fill
   */
  private placeCounterOrder(
    level: SimulatedGridLevel,
    filledSide: 'BUY' | 'SELL',
    timestamp: number
  ): void {
    // Find next level for counter order
    const nextLevel = filledSide === 'BUY'
      ? this.gridLevels.find(l => l.price > level.price && !l.pendingSellOrder)
      : this.gridLevels.find(l => l.price < level.price && !l.pendingBuyOrder);

    if (nextLevel) {
      if (filledSide === 'BUY') {
        nextLevel.pendingSellOrder = this.createOrder(
          'SELL',
          nextLevel.price,
          level.quantity,
          timestamp
        );
      } else {
        nextLevel.pendingBuyOrder = this.createOrder(
          'BUY',
          nextLevel.price,
          level.quantity,
          timestamp
        );
      }
    }
  }

  /**
   * Calculate fill price with slippage
   */
  private calculateFillPrice(orderPrice: number, side: 'BUY' | 'SELL', currentPrice: number): number {
    if (this.config.slippageModel === 'fixed') {
      const slippagePercent = this.config.fixedSlippagePercent ?? DEFAULT_FIXED_SLIPPAGE;
      const slippageFactor = 1 + (slippagePercent / 100) * (side === 'BUY' ? 1 : -1);
      return orderPrice * slippageFactor;
    } else {
      // Dynamic slippage based on price movement
      const priceMove = Math.abs(currentPrice - orderPrice) / orderPrice;
      const baseSlippage = this.config.fixedSlippagePercent ?? DEFAULT_FIXED_SLIPPAGE;
      const dynamicSlippage = baseSlippage + (priceMove * 10); // Increase slippage with volatility
      const slippageFactor = 1 + (dynamicSlippage / 100) * (side === 'BUY' ? 1 : -1);
      return orderPrice * slippageFactor;
    }
  }

  /**
   * Calculate trading fee
   */
  private calculateFee(price: number, quantity: number): number {
    return (price * quantity * this.config.feeRate) / 100;
  }

  /**
   * Calculate slippage cost
   */
  private calculateSlippageCost(orderPrice: number, fillPrice: number, quantity: number): number {
    return Math.abs(fillPrice - orderPrice) * quantity;
  }

  /**
   * Record a trade
   */
  private recordTrade(trade: BacktestTrade): void {
    this.trades.push(trade);
  }

  /**
   * Create a simulated order
   */
  private createOrder(
    side: 'BUY' | 'SELL',
    price: number,
    quantity: number,
    timestamp: number
  ): SimulatedOrder {
    return {
      id: `order_${this.orderIdCounter++}`,
      side,
      price,
      quantity,
      createdAt: timestamp,
    };
  }

  /**
   * Update equity curve and track drawdown
   */
  private updateEquityCurve(timestamp: number, currentPrice: number): void {
    // Calculate unrealized PnL from open positions
    let unrealizedPnl = 0;
    for (const level of this.gridLevels) {
      if (level.position !== 0) {
        const pnl = level.position > 0
          ? (currentPrice - level.avgEntryPrice) * level.position
          : (level.avgEntryPrice - currentPrice) * Math.abs(level.position);
        unrealizedPnl += pnl;
      }
    }

    const equity = this.currentEquity + unrealizedPnl;

    // Track peak and drawdown
    if (equity > this.peakEquity) {
      this.peakEquity = equity;
    }

    const drawdown = this.peakEquity - equity;
    if (drawdown > this.maxDrawdown) {
      this.maxDrawdown = drawdown;
      this.maxDrawdownPercent = (drawdown / this.peakEquity) * 100;
    }

    this.equityCurve.push({ timestamp, equity });
  }

  // =================--- PRIVATE METHODS - METRICS -------------------//

  /**
   * Build final result object
   */
  private buildResult(executionTimeMs: number, candles: Candle[]): GridBacktestResult {
    const closedTrades = this.trades.filter(t => t.exitPrice !== null);
    const wins = closedTrades.filter(t => t.pnl > 0);
    const losses = closedTrades.filter(t => t.pnl <= 0);

    const totalProfit = closedTrades.reduce((sum, t) => sum + t.pnl, 0);
    const totalProfitPercent = (totalProfit / this.config.totalInvestment) * 100;

    const grossProfit = wins.reduce((sum, t) => sum + t.pnl, 0);
    const grossLoss = Math.abs(losses.reduce((sum, t) => sum + t.pnl, 0));

    const avgSlippage = this.slippageCount > 0
      ? this.totalSlippage / this.slippageCount
      : 0;

    // Calculate grid efficiency
    const filledLevels = this.gridLevels.filter(l => l.fillCount > 0).length;
    const gridEfficiency = (filledLevels / this.gridLevels.length) * 100;

    // Calculate fill rate
    const totalOrdersPlaced = this.gridLevels.length * 2; // Buy + Sell per level
    const totalFills = this.trades.length;
    const fillRate = (totalFills / totalOrdersPlaced) * 100;

    // Calculate Sharpe ratio
    const sharpeRatio = this.calculateSharpeRatio();

    // Calculate Sortino ratio
    const sortinoRatio = this.calculateSortinoRatio();

    // Calculate Calmar ratio
    const calmarRatio = this.maxDrawdownPercent > 0
      ? Math.abs(totalProfitPercent) / this.maxDrawdownPercent
      : 0;

    // Build grid level stats
    const gridLevelsStats: GridLevelStats[] = this.gridLevels.map(level => ({
      index: level.index,
      price: level.price,
      fillCount: level.fillCount,
      totalProfit: level.totalProfit,
      avgProfit: level.fillCount > 0 ? level.totalProfit / level.fillCount : 0,
    }));

    // Convert backtest trades to GridTrade format
    const gridTrades = this.convertToGridTrades();

    return {
      totalProfit,
      totalProfitPercent,
      winRate: closedTrades.length > 0 ? (wins.length / closedTrades.length) * 100 : 0,
      avgProfitPerGrid: filledLevels > 0 ? totalProfit / filledLevels : 0,
      maxDrawdown: this.maxDrawdown,
      maxDrawdownPercent: this.maxDrawdownPercent,
      gridEfficiency,
      fillRate,
      avgSlippage,
      totalTrades: closedTrades.length,
      totalFees: this.totalFees,
      sharpeRatio,
      profitFactor: grossLoss > 0 ? grossProfit / grossLoss : (grossProfit > 0 ? Infinity : 0),
      sortinoRatio,
      calmarRatio,
      trades: gridTrades,
      equityCurve: this.equityCurve,
      gridLevelsStats,
      config: this.config,
      metadata: {
        candlesProcessed: candles.length,
        dataRange: {
          start: candles[0]?.timestamp ?? 0,
          end: candles[candles.length - 1]?.timestamp ?? 0,
        },
        executionTimeMs,
        warnings: this.warnings,
      },
    };
  }

  /**
   * Calculate Sharpe ratio from equity curve
   */
  private calculateSharpeRatio(): number {
    if (this.equityCurve.length < 2) {
      return 0;
    }

    // Calculate daily returns
    const returns: number[] = [];
    for (let i = 1; i < this.equityCurve.length; i++) {
      const prevEquity = this.equityCurve[i - 1].equity;
      const currEquity = this.equityCurve[i].equity;
      if (prevEquity > 0) {
        returns.push((currEquity - prevEquity) / prevEquity);
      }
    }

    if (returns.length < 2) {
      return 0;
    }

    const meanReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
    const variance = returns.reduce((sum, r) => sum + Math.pow(r - meanReturn, 2), 0) / returns.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev === 0) {
      return 0;
    }

    // Annualize (assuming hourly candles, 24*365 = 8760 hours per year)
    const annualizationFactor = Math.sqrt(8760);
    const excessReturn = meanReturn - (RISK_FREE_RATE / 8760);

    return (excessReturn / stdDev) * annualizationFactor;
  }

  /**
   * Calculate Sortino ratio from equity curve
   */
  private calculateSortinoRatio(): number {
    if (this.equityCurve.length < 2) {
      return 0;
    }

    // Calculate returns
    const returns: number[] = [];
    for (let i = 1; i < this.equityCurve.length; i++) {
      const prevEquity = this.equityCurve[i - 1].equity;
      const currEquity = this.equityCurve[i].equity;
      if (prevEquity > 0) {
        returns.push((currEquity - prevEquity) / prevEquity);
      }
    }

    if (returns.length < 2) {
      return 0;
    }

    const meanReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;

    // Calculate downside deviation
    const negativeReturns = returns.filter(r => r < 0);
    if (negativeReturns.length === 0) {
      return meanReturn > 0 ? Infinity : 0;
    }

    const downsideVariance = negativeReturns.reduce((sum, r) => sum + Math.pow(r, 2), 0) / negativeReturns.length;
    const downsideDeviation = Math.sqrt(downsideVariance);

    if (downsideDeviation === 0) {
      return 0;
    }

    const annualizationFactor = Math.sqrt(8760);
    const excessReturn = meanReturn - (RISK_FREE_RATE / 8760);

    return (excessReturn / downsideDeviation) * annualizationFactor;
  }

  /**
   * Convert backtest trades to GridTrade format
   */
  private convertToGridTrades(): GridTrade[] {
    return this.trades
      .filter(t => t.exitPrice !== null)
      .map((t, index) => ({
        id: t.id,
        botId: 'backtest',
        symbol: this.config.symbol,
        entryPrice: t.entryPrice,
        entryQuantity: t.entryQuantity,
        entryTime: new Date(t.entryTime),
        entryReason: t.side === 'BUY' ? 'GRID_BUY' as const : 'GRID_SELL' as const,
        gridLevel: t.gridLevel,
        exitPrice: t.exitPrice ?? 0,
        exitQuantity: t.entryQuantity,
        exitTime: new Date(t.exitTime ?? t.entryTime),
        exitReason: t.side === 'BUY' ? 'GRID_SELL' as const : 'GRID_BUY' as const,
        pnl: t.pnl,
        pnlPercent: t.entryPrice > 0 ? ((t.exitPrice ?? 0) - t.entryPrice) / t.entryPrice * 100 : 0,
        fees: t.fees,
        funding: 0,
        status: 'CLOSED' as const,
        leverage: this.config.leverage,
        margin: (t.entryQuantity * t.entryPrice) / this.config.leverage,
      }));
  }
}

// =================--- HELPER FUNCTIONS -------------------//

/**
 * Create a default backtest configuration
 */
export function createDefaultBacktestConfig(
  symbol: string,
  lowerPrice: number,
  upperPrice: number
): GridBacktestConfig {
  return {
    symbol,
    timeframe: '1h',
    gridType: 'ARITHMETIC',
    upperPrice,
    lowerPrice,
    gridCount: 20,
    totalInvestment: 10000,
    leverage: 1,
    feeRate: 0.1,
    slippageModel: 'fixed',
    fixedSlippagePercent: 0.05,
    startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000), // 1 year ago
    endDate: new Date(),
  };
}

/**
 * Quick backtest helper function
 */
export async function quickBacktest(
  candles: Candle[],
  config: Partial<GridBacktestConfig> & { symbol: string; lowerPrice: number; upperPrice: number }
): Promise<GridBacktestResult> {
  const fullConfig: GridBacktestConfig = {
    ...createDefaultBacktestConfig(config.symbol, config.lowerPrice, config.upperPrice),
    ...config,
  };

  const engine = new GridBacktestEngine(fullConfig);
  return engine.run(candles);
}
