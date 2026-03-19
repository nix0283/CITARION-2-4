/**
 * CITARION Trading Platform - Base Bot Class
 * 
 * Production-ready abstract base class for all trading bots.
 * Provides timeframe awareness, multi-timeframe analysis, and signal generation.
 * 
 * @module bots/base-bot
 * @created 2025-01 - Timeframe Awareness Implementation
 */

import type { Candle } from '@/lib/common-types';
import {
  type Timeframe,
  type TimeframeConfig,
  type MultiTimeframeAlignment,
  getTimeframeMs,
  getTimeframeIndex,
  isHigherTimeframe,
  isValidTimeframe,
  getCandleOpenTime,
} from '@/lib/trading/types/timeframe';
import {
  type Signal,
  SignalType,
  createSignal,
  createHoldSignal,
} from './signal-types';

// =============================================================================
// BOT CONFIGURATION TYPES
// =============================================================================

/**
 * Base configuration for all trading bots.
 */
export interface BaseBotConfig {
  /** Unique bot identifier */
  id: string;
  /** Bot name */
  name: string;
  /** Trading symbol (e.g., 'BTCUSDT') */
  symbol: string;
  /** Exchange identifier */
  exchange: string;
  /** Account ID for the bot */
  accountId: string;
  /** Timeframe configuration */
  timeframeConfig: TimeframeConfig;
  /** Whether the bot is enabled */
  enabled?: boolean;
  /** Maximum position size */
  maxPositionSize?: number;
  /** Risk per trade as percentage (0-100) */
  riskPerTrade?: number;
  /** Custom strategy parameters */
  strategyParams?: Record<string, unknown>;
}

/**
 * Bot state enumeration.
 */
export enum BotState {
  INITIALIZING = 'INITIALIZING',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
  STOPPED = 'STOPPED',
  ERROR = 'ERROR',
}

/**
 * Bot status information.
 */
export interface BotStatus {
  /** Current state */
  state: BotState;
  /** Whether bot is actively trading */
  isActive: boolean;
  /** Last activity timestamp */
  lastActivity: number;
  /** Error message if in ERROR state */
  error?: string;
  /** Uptime in milliseconds */
  uptime: number;
  /** Number of candles stored per timeframe */
  candleCounts: Map<Timeframe, number>;
}

// =============================================================================
// ABSTRACT BASE BOT CLASS
// =============================================================================

/**
 * Abstract base class for all trading bots.
 * Provides timeframe awareness, candle management, and signal generation framework.
 * 
 * @remarks
 * Subclasses must implement:
 * - onNewCandle(): Called when a new candle is received
 * - generateSignal(): Generate trading signals based on current state
 * - executeSignal(): Execute a generated signal
 * 
 * @example
 * ```typescript
 * class MyBot extends BaseBot {
 *   protected async onNewCandle(timeframe: Timeframe, candle: Candle): Promise<void> {
 *     // Process new candle
 *   }
 *   
 *   protected async generateSignal(): Promise<Signal | null> {
 *     // Generate signal based on analysis
 *     return createSignal(SignalType.BUY, this.config.symbol, this.getTimeframe(), 50000);
 *   }
 *   
 *   protected async executeSignal(signal: Signal): Promise<void> {
 *     // Execute the signal
 *   }
 * }
 * ```
 */
export abstract class BaseBot {
  // ===========================================================================
  // PROTECTED PROPERTIES
  // ===========================================================================

  /** Bot configuration */
  protected readonly config: BaseBotConfig;
  
  /** Primary trading timeframe */
  protected readonly primaryTimeframe: Timeframe;
  
  /** Multi-timeframe configuration */
  protected readonly multiTimeframes: Timeframe[];
  
  /** Candle storage per timeframe */
  protected readonly candles: Map<Timeframe, Candle[]>;
  
  /** Maximum candles to store per timeframe */
  protected readonly maxCandles: number;
  
  /** Current bot state */
  protected state: BotState = BotState.INITIALIZING;
  
  /** Bot start time */
  protected startTime: number = 0;
  
  /** Last activity timestamp */
  protected lastActivity: number = 0;
  
  /** Error message if any */
  protected lastError: string | undefined;
  
  /** Active streaming subscriptions */
  protected subscriptions: Map<Timeframe, () => void> = new Map();
  
  /** Whether the bot is running */
  protected isRunning: boolean = false;

  // ===========================================================================
  // CONSTRUCTOR
  // ===========================================================================

  /**
   * Creates a new BaseBot instance.
   * 
   * @param config - Bot configuration
   * @throws Error if configuration is invalid
   */
  constructor(config: BaseBotConfig) {
    this.config = config;
    this.primaryTimeframe = config.timeframeConfig.timeframe;
    this.multiTimeframes = config.timeframeConfig.multiTimeframe ?? [];
    this.maxCandles = config.timeframeConfig.candleCount;
    
    // Initialize candle storage for all timeframes
    this.candles = new Map();
    this.candles.set(this.primaryTimeframe, []);
    
    for (const tf of this.multiTimeframes) {
      this.candles.set(tf, []);
    }
    
    this.validateConfig();
  }

  // ===========================================================================
  // PROTECTED METHODS - CONFIGURATION VALIDATION
  // ===========================================================================

  /**
   * Validates the bot configuration.
   * @throws Error if configuration is invalid
   */
  protected validateConfig(): void {
    if (!this.config.id) {
      throw new Error('Bot ID is required');
    }
    
    if (!this.config.symbol) {
      throw new Error('Symbol is required');
    }
    
    if (!this.config.exchange) {
      throw new Error('Exchange is required');
    }
    
    if (!isValidTimeframe(this.primaryTimeframe)) {
      throw new Error(`Invalid primary timeframe: ${this.primaryTimeframe}`);
    }
    
    // Validate multi-timeframes
    for (const tf of this.multiTimeframes) {
      if (!isValidTimeframe(tf)) {
        throw new Error(`Invalid multi-timeframe: ${tf}`);
      }
      
      if (!isHigherTimeframe(tf, this.primaryTimeframe)) {
        throw new Error(
          `Multi-timeframe ${tf} must be higher than primary timeframe ${this.primaryTimeframe}`
        );
      }
    }
  }

  // ===========================================================================
  // PUBLIC METHODS - LIFECYCLE
  // ===========================================================================

  /**
   * Starts the bot.
   * Loads historical candles and starts streaming.
   */
  public async start(): Promise<void> {
    if (this.isRunning) {
      console.warn(`Bot ${this.config.id} is already running`);
      return;
    }
    
    try {
      this.state = BotState.INITIALIZING;
      this.startTime = Date.now();
      this.lastError = undefined;
      
      // Load historical candles for all configured timeframes
      await this.loadHistoricalCandles();
      
      // Start candle streaming for all timeframes
      await this.startCandleStream();
      
      this.state = BotState.RUNNING;
      this.isRunning = true;
      this.lastActivity = Date.now();
      
    } catch (error) {
      this.state = BotState.ERROR;
      this.lastError = error instanceof Error ? error.message : 'Unknown error';
      throw error;
    }
  }

  /**
   * Stops the bot.
   * Cleans up all subscriptions.
   */
  public async stop(): Promise<void> {
    this.isRunning = false;
    
    // Unsubscribe from all candle streams
    for (const [timeframe, unsubscribe] of this.subscriptions) {
      try {
        unsubscribe();
      } catch (error) {
        console.error(`Error unsubscribing from ${timeframe}:`, error);
      }
    }
    this.subscriptions.clear();
    
    this.state = BotState.STOPPED;
    this.lastActivity = Date.now();
  }

  /**
   * Pauses the bot.
   * Maintains subscriptions but stops signal generation.
   */
  public pause(): void {
    if (this.state === BotState.RUNNING) {
      this.state = BotState.PAUSED;
      this.lastActivity = Date.now();
    }
  }

  /**
   * Resumes the bot from paused state.
   */
  public resume(): void {
    if (this.state === BotState.PAUSED) {
      this.state = BotState.RUNNING;
      this.lastActivity = Date.now();
    }
  }

  // ===========================================================================
  // PROTECTED METHODS - CANDLE MANAGEMENT
  // ===========================================================================

  /**
   * Loads historical candles for all configured timeframes.
   * Override this method in subclasses to implement actual data fetching.
   */
  protected async loadHistoricalCandles(): Promise<void> {
    // Implementation note: This should be overridden by subclasses
    // to fetch historical candles from exchange or data provider
    
    // Example implementation structure:
    // for (const timeframe of this.getAllTimeframes()) {
    //   const candles = await this.fetchCandles(timeframe, this.maxCandles);
    //   this.candles.set(timeframe, candles);
    // }
  }

  /**
   * Starts candle streaming for all configured timeframes.
   * Override this method in subclasses to implement actual streaming.
   */
  protected async startCandleStream(): Promise<void> {
    // Implementation note: This should be overridden by subclasses
    // to subscribe to candle updates from exchange websocket
    
    // Example implementation structure:
    // for (const timeframe of this.getAllTimeframes()) {
    //   const unsubscribe = await this.subscribeToCandles(timeframe, (candle) => {
    //     this.onCandleUpdate(timeframe, candle);
    //   });
    //   this.subscriptions.set(timeframe, unsubscribe);
    // }
  }

  /**
   * Handles incoming candle updates.
   * Validates, stores, and triggers signal generation.
   * 
   * @param timeframe - Timeframe of the candle
   * @param candle - New candle data
   */
  protected async onCandleUpdate(timeframe: Timeframe, candle: Candle): Promise<void> {
    // Validate timeframe
    if (!this.isValidTimeframe(timeframe)) {
      console.warn(`Received candle for unconfigured timeframe: ${timeframe}`);
      return;
    }
    
    // Validate candle data
    if (!this.validateCandle(candle)) {
      console.warn(`Invalid candle data for ${timeframe}:`, candle);
      return;
    }
    
    // Get existing candles for this timeframe
    const existingCandles = this.candles.get(timeframe) ?? [];
    
    // Check if this is a new candle or an update to the current candle
    const currentCandle = existingCandles[existingCandles.length - 1];
    
    if (currentCandle && this.isSameCandle(currentCandle, candle, timeframe)) {
      // Update existing candle
      existingCandles[existingCandles.length - 1] = candle;
    } else {
      // New candle - add to history
      existingCandles.push(candle);
      
      // Trim to max size
      if (existingCandles.length > this.maxCandles) {
        existingCandles.shift();
      }
      
      // Store updated candles
      this.candles.set(timeframe, existingCandles);
      
      // Trigger new candle handler
      await this.onNewCandle(timeframe, candle);
    }
    
    this.lastActivity = Date.now();
  }

  /**
   * Validates candle data.
   * 
   * @param candle - Candle to validate
   * @returns True if candle is valid
   */
  protected validateCandle(candle: Candle): boolean {
    return (
      typeof candle.timestamp === 'number' &&
      candle.timestamp > 0 &&
      typeof candle.open === 'number' &&
      candle.open > 0 &&
      typeof candle.high === 'number' &&
      candle.high > 0 &&
      typeof candle.low === 'number' &&
      candle.low > 0 &&
      typeof candle.close === 'number' &&
      candle.close > 0 &&
      typeof candle.volume === 'number' &&
      candle.volume >= 0 &&
      candle.high >= candle.low &&
      candle.high >= candle.open &&
      candle.high >= candle.close &&
      candle.low <= candle.open &&
      candle.low <= candle.close
    );
  }

  /**
   * Checks if two candles are the same (same period).
   * 
   * @param candle1 - First candle
   * @param candle2 - Second candle
   * @param timeframe - Timeframe for comparison
   * @returns True if candles are from the same period
   */
  protected isSameCandle(candle1: Candle, candle2: Candle, timeframe: Timeframe): boolean {
    const openTime1 = getCandleOpenTime(candle1.timestamp, timeframe);
    const openTime2 = getCandleOpenTime(candle2.timestamp, timeframe);
    return openTime1 === openTime2;
  }

  /**
   * Checks if a timeframe is configured for this bot.
   * 
   * @param timeframe - Timeframe to check
   * @returns True if timeframe is configured
   */
  protected isValidTimeframe(timeframe: Timeframe): boolean {
    return timeframe === this.primaryTimeframe || this.multiTimeframes.includes(timeframe);
  }

  // ===========================================================================
  // PUBLIC METHODS - DATA ACCESS
  // ===========================================================================

  /**
   * Gets the primary timeframe.
   * 
   * @returns Primary trading timeframe
   */
  public getTimeframe(): Timeframe {
    return this.primaryTimeframe;
  }

  /**
   * Gets all configured multi-timeframes.
   * 
   * @returns Array of higher timeframes
   */
  public getMultiTimeframes(): Timeframe[] {
    return [...this.multiTimeframes];
  }

  /**
   * Gets all timeframes (primary + multi).
   * 
   * @returns Array of all configured timeframes
   */
  public getAllTimeframes(): Timeframe[] {
    return [this.primaryTimeframe, ...this.multiTimeframes];
  }

  /**
   * Gets candles for a specific timeframe.
   * 
   * @param timeframe - Timeframe to get candles for (defaults to primary)
   * @returns Array of candles or undefined if not found
   */
  public getCandles(timeframe?: Timeframe): Candle[] {
    const tf = timeframe ?? this.primaryTimeframe;
    return this.candles.get(tf) ?? [];
  }

  /**
   * Gets the current (latest) candle for a timeframe.
   * 
   * @param timeframe - Timeframe to get current candle for
   * @returns Latest candle or undefined if no candles
   */
  public getCurrentCandle(timeframe?: Timeframe): Candle | undefined {
    const candles = this.getCandles(timeframe);
    return candles.length > 0 ? candles[candles.length - 1] : undefined;
  }

  /**
   * Gets the previous candle for a timeframe.
   * 
   * @param timeframe - Timeframe to get previous candle for
   * @returns Previous candle or undefined
   */
  public getPreviousCandle(timeframe?: Timeframe): Candle | undefined {
    const candles = this.getCandles(timeframe);
    return candles.length > 1 ? candles[candles.length - 2] : undefined;
  }

  /**
   * Gets bot status information.
   * 
   * @returns Bot status object
   */
  public getStatus(): BotStatus {
    const candleCounts = new Map<Timeframe, number>();
    for (const [tf, candles] of this.candles) {
      candleCounts.set(tf, candles.length);
    }
    
    return {
      state: this.state,
      isActive: this.isRunning && this.state === BotState.RUNNING,
      lastActivity: this.lastActivity,
      error: this.lastError,
      uptime: this.startTime > 0 ? Date.now() - this.startTime : 0,
      candleCounts,
    };
  }

  /**
   * Gets the bot configuration.
   * 
   * @returns Bot configuration
   */
  public getConfig(): BaseBotConfig {
    return { ...this.config };
  }

  // ===========================================================================
  // PROTECTED METHODS - MULTI-TIMEFRAME ANALYSIS
  // ===========================================================================

  /**
   * Gets multi-timeframe confirmation data.
   * Analyzes trend alignment across all configured timeframes.
   * 
   * @returns Multi-timeframe alignment data
   */
  protected getMultiTimeframeConfirmation(): MultiTimeframeAlignment {
    const confirmations = new Map<Timeframe, {
      trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
      strength: number;
      timestamp: number;
    }>();
    
    // Analyze primary timeframe
    const primaryTrend = this.analyzeTrend(this.primaryTimeframe);
    confirmations.set(this.primaryTimeframe, {
      trend: primaryTrend,
      strength: this.calculateTrendStrength(this.primaryTimeframe),
      timestamp: Date.now(),
    });
    
    // Analyze higher timeframes
    for (const tf of this.multiTimeframes) {
      const trend = this.analyzeTrend(tf);
      confirmations.set(tf, {
        trend,
        strength: this.calculateTrendStrength(tf),
        timestamp: Date.now(),
      });
    }
    
    // Calculate alignment score
    const alignmentScore = this.calculateAlignmentScore(confirmations, primaryTrend);
    
    // Check if aligned
    const isAligned = alignmentScore >= 0.7 && primaryTrend !== 'NEUTRAL';
    
    return {
      primaryTrend,
      confirmations,
      alignmentScore,
      isAligned,
      timestamp: Date.now(),
    };
  }

  /**
   * Checks if multi-timeframe analysis shows alignment.
   * 
   * @param confirmation - MTF confirmation data
   * @returns True if all timeframes are aligned
   */
  protected isMultiTimeframeAligned(confirmation: MultiTimeframeAlignment): boolean {
    return confirmation.isAligned;
  }

  /**
   * Analyzes trend direction for a timeframe.
   * Override this method to implement custom trend analysis.
   * 
   * @param timeframe - Timeframe to analyze
   * @returns Trend direction
   */
  protected analyzeTrend(timeframe: Timeframe): 'BULLISH' | 'BEARISH' | 'NEUTRAL' {
    const candles = this.getCandles(timeframe);
    
    if (candles.length < 3) {
      return 'NEUTRAL';
    }
    
    // Simple trend analysis based on recent price action
    const recent = candles.slice(-10);
    let bullishCount = 0;
    let bearishCount = 0;
    
    for (const candle of recent) {
      if (candle.close > candle.open) {
        bullishCount++;
      } else if (candle.close < candle.open) {
        bearishCount++;
      }
    }
    
    const total = bullishCount + bearishCount;
    if (total === 0) return 'NEUTRAL';
    
    const bullishRatio = bullishCount / total;
    
    if (bullishRatio >= 0.7) return 'BULLISH';
    if (bullishRatio <= 0.3) return 'BEARISH';
    return 'NEUTRAL';
  }

  /**
   * Calculates trend strength for a timeframe.
   * Override this method to implement custom strength calculation.
   * 
   * @param timeframe - Timeframe to analyze
   * @returns Trend strength (0-1)
   */
  protected calculateTrendStrength(timeframe: Timeframe): number {
    const candles = this.getCandles(timeframe);
    
    if (candles.length < 2) {
      return 0;
    }
    
    // Calculate price change percentage
    const current = candles[candles.length - 1].close;
    const previous = candles[0].close;
    
    const change = Math.abs(current - previous) / previous;
    
    // Normalize to 0-1 range (assuming 5% change is strong)
    return Math.min(1, change / 0.05);
  }

  /**
   * Calculates alignment score across timeframes.
   * 
   * @param confirmations - Trend confirmations per timeframe
   * @param primaryTrend - Primary timeframe trend
   * @returns Alignment score (0-1)
   */
  private calculateAlignmentScore(
    confirmations: Map<Timeframe, { trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL'; strength: number; timestamp: number }>,
    primaryTrend: 'BULLISH' | 'BEARISH' | 'NEUTRAL'
  ): number {
    if (primaryTrend === 'NEUTRAL') {
      return 0;
    }
    
    let alignedCount = 0;
    let totalCount = 0;
    
    for (const [tf, data] of confirmations) {
      if (tf === this.primaryTimeframe) continue; // Skip primary
      
      totalCount++;
      if (data.trend === primaryTrend) {
        alignedCount++;
      } else if (data.trend === 'NEUTRAL') {
        // Neutral counts as partial alignment
        alignedCount += 0.5;
      }
    }
    
    if (totalCount === 0) {
      return 1; // No MTF configured, assume aligned
    }
    
    return alignedCount / totalCount;
  }

  // ===========================================================================
  // ABSTRACT METHODS - TO BE IMPLEMENTED BY SUBCLASSES
  // ===========================================================================

  /**
   * Called when a new candle is received.
   * Override to implement custom candle processing logic.
   * 
   * @param timeframe - Timeframe of the new candle
   * @param candle - The new candle data
   */
  protected abstract onNewCandle(timeframe: Timeframe, candle: Candle): Promise<void>;

  /**
   * Generates a trading signal based on current state.
   * Must be implemented by subclasses.
   * 
   * @returns Generated signal or null if no signal
   */
  public abstract generateSignal(): Promise<Signal | null>;

  /**
   * Executes a generated signal.
   * Must be implemented by subclasses.
   * 
   * @param signal - Signal to execute
   */
  protected abstract executeSignal(signal: Signal): Promise<void>;

  // ===========================================================================
  // PROTECTED HELPER METHODS
  // ===========================================================================

  /**
   * Creates a hold signal for the current state.
   * 
   * @param reason - Reason for holding
   * @returns HOLD signal
   */
  protected createHoldSignal(reason: string): Signal {
    const currentCandle = this.getCurrentCandle();
    const price = currentCandle?.close ?? 0;
    
    return createHoldSignal(
      this.config.symbol,
      this.primaryTimeframe,
      price,
      reason
    );
  }

  /**
   * Creates a trading signal with common defaults.
   * 
   * @param type - Signal type
   * @param price - Signal price
   * @param options - Additional options
   * @returns Signal object
   */
  protected createSignal(
    type: SignalType,
    price: number,
    options: {
      quantity?: number;
      confidence?: number;
      metadata?: Record<string, unknown>;
    } = {}
  ): Signal {
    return createSignal(type, this.config.symbol, this.primaryTimeframe, price, options);
  }

  /**
   * Logs a message with bot context.
   * 
   * @param level - Log level
   * @param message - Message to log
   * @param data - Additional data
   */
  protected log(
    level: 'debug' | 'info' | 'warn' | 'error',
    message: string,
    data?: Record<string, unknown>
  ): void {
    const prefix = `[Bot:${this.config.id}:${this.config.symbol}]`;
    const logData = data ? ` ${JSON.stringify(data)}` : '';
    
    switch (level) {
      case 'debug':
        console.debug(`${prefix} ${message}${logData}`);
        break;
      case 'info':
        console.info(`${prefix} ${message}${logData}`);
        break;
      case 'warn':
        console.warn(`${prefix} ${message}${logData}`);
        break;
      case 'error':
        console.error(`${prefix} ${message}${logData}`);
        break;
    }
  }

  /**
   * Calculates suggested position size based on risk parameters.
   * 
   * @param entryPrice - Entry price
   * @param stopLossPrice - Stop loss price
   * @param accountBalance - Account balance
   * @returns Suggested position size
   */
  protected calculatePositionSize(
    entryPrice: number,
    stopLossPrice: number,
    accountBalance: number
  ): number {
    const riskPercent = this.config.riskPerTrade ?? 1; // Default 1% risk
    const riskAmount = (accountBalance * riskPercent) / 100;
    
    const priceDiff = Math.abs(entryPrice - stopLossPrice);
    if (priceDiff === 0) return 0;
    
    return riskAmount / priceDiff;
  }
}
