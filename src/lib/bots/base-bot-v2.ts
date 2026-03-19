/**
 * CITARION Trading Platform - Base Bot V2
 * 
 * Production-ready abstract base class for all trading bots.
 * Fixes critical vulnerabilities found in timeframe awareness implementation:
 * 
 * 1. RACE CONDITION FIX: AsyncLock mechanism for thread-safe candle updates
 * 2. MEMORY LEAK FIX: CircularBuffer with max 1000 candles per timeframe
 * 3. GHOST CANDLE FIX: Sequence numbers + exchange server time sync
 * 4. MTF LOGIC FIX: Proper hierarchical analysis for different bot types
 * 
 * @module bots/base-bot-v2
 * @created 2026-01 - Critical Fixes Implementation
 */

import { AsyncLock, LockTimeoutError } from '@/lib/utils/async-lock';
import { CircularBuffer } from '@/lib/utils/circular-buffer';
import {
  type Timeframe,
  TIMEFRAME_MS,
  getTimeframeIndex,
  isHigherTimeframe,
} from '@/lib/trading/types/timeframe';
import type { Candle } from '@/lib/common-types';

// =============================================================================
// BOT CONFIGURATION TYPES
// =============================================================================

/**
 * Bot mode enumeration.
 */
export type BotMode = 'LIVE' | 'DEMO' | 'PAPER';

/**
 * Bot type enumeration for MTF-specific logic.
 */
export type BotType = 'DCA' | 'BB' | 'TREND' | 'RANGE' | 'GRID' | 'HFT' | 'SIGNAL';

/**
 * Configuration for the BaseBotV2.
 */
export interface BotConfig {
  /** Unique bot identifier */
  id: string;
  /** Trading symbol (e.g., 'BTCUSDT') */
  symbol: string;
  /** Primary trading timeframe */
  timeframe: Timeframe;
  /** Additional timeframes for multi-timeframe analysis */
  multiTimeframe?: Timeframe[];
  /** Exchange identifier */
  exchangeId: string;
  /** User ID that owns this bot */
  userId: string;
  /** Bot mode: LIVE, DEMO, or PAPER */
  mode: BotMode;
  /** Bot type for MTF-specific logic */
  botType?: BotType;
  /** Maximum candles per timeframe (default: 1000) */
  maxCandlesPerTimeframe?: number;
  /** Stale data timeout in milliseconds (default: 30000) */
  staleDataTimeoutMs?: number;
  /** Lock timeout in milliseconds (default: 5000) */
  lockTimeoutMs?: number;
  /** Enable TSDB offloading for old candles */
  enableTsdbOffload?: boolean;
  /** TSDB offload threshold (candles before offloading) */
  tsdbOffloadThreshold?: number;
}

// =============================================================================
// CANDLE METADATA TYPES
// =============================================================================

/**
 * Metadata for tracking candle updates and detecting ghost candles.
 */
export interface CandleMetadata {
  /** Sequence number from exchange (incremental) */
  sequenceNumber: number;
  /** Exchange server timestamp when candle was created/updated */
  exchangeTime: number;
  /** Local timestamp when we received the update */
  localTime: number;
  /** Whether this candle is considered stale */
  isStale: boolean;
  /** Number of updates to this candle */
  updateCount: number;
}

// =============================================================================
// TIMEFRAME ANALYSIS TYPES
// =============================================================================

/**
 * Market structure analysis results.
 */
export interface MarketStructure {
  /** Whether we're making higher highs */
  higherHighs: boolean;
  /** Whether we're making higher lows */
  higherLows: boolean;
  /** Whether we're making lower highs */
  lowerHighs: boolean;
  /** Whether we're making lower lows */
  lowerLows: boolean;
  /** Number of swing points analyzed */
  swingPoints: number;
  /** Current structure type */
  structureType: 'UPTREND' | 'DOWNTREND' | 'RANGING' | 'UNDEFINED';
}

/**
 * Volume analysis results.
 */
export interface VolumeAnalysis {
  /** Relative volume vs 20-period average */
  relative: number;
  /** Volume trend direction */
  trend: 'INCREASING' | 'DECREASING' | 'STABLE';
  /** Average volume over period */
  average: number;
  /** Current volume */
  current: number;
}

/**
 * Complete timeframe analysis results.
 */
export interface TimeframeAnalysis {
  /** The timeframe being analyzed */
  timeframe: Timeframe;
  /** Trend direction */
  trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  /** Trend strength (0-100) */
  strength: number;
  /** Market structure analysis */
  structure: MarketStructure;
  /** Volatility (ATR-based) */
  volatility: number;
  /** Volume analysis */
  volume: VolumeAnalysis;
  /** Last update timestamp */
  lastUpdate: number;
  /** Number of candles analyzed */
  candleCount: number;
  /** Whether the data is stale */
  isStale: boolean;
}

// =============================================================================
// HIERARCHICAL MTF RESULT
// =============================================================================

/**
 * Result of hierarchical multi-timeframe analysis.
 */
export interface HierarchicalMTFResult {
  /** Overall direction based on highest timeframe */
  direction: 'LONG' | 'SHORT' | 'NEUTRAL';
  /** Confidence level (0-1) */
  confidence: number;
  /** Analysis per timeframe */
  structure: Map<Timeframe, TimeframeAnalysis>;
  /** Trading recommendation */
  recommendation: string;
  /** Entry timing quality (for lower timeframes) */
  entryTiming: 'OPTIMAL' | 'EARLY' | 'LATE' | 'UNCLEAR';
  /** Risk level based on MTF alignment */
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  /** Warnings about the analysis */
  warnings: string[];
}

// =============================================================================
// BOT STATE TYPES
// =============================================================================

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
  /** Candle counts per timeframe */
  candleCounts: Map<Timeframe, number>;
  /** Whether data is stale */
  isDataStale: boolean;
  /** Server time offset */
  serverTimeOffset: number;
}

// =============================================================================
// TSDB OFFLOAD INTERFACE
// =============================================================================

/**
 * Interface for TSDB offloading implementation.
 * Users can implement this to store old candles in TimescaleDB.
 */
export interface ITsdbOffloader {
  /**
   * Offload candles to TSDB.
   * @param symbol - Trading symbol
   * @param timeframe - Timeframe
   * @param candles - Candles to offload
   */
  offload(symbol: string, timeframe: Timeframe, candles: Candle[]): Promise<void>;

  /**
   * Load candles from TSDB.
   * @param symbol - Trading symbol
   * @param timeframe - Timeframe
   * @param from - Start timestamp
   * @param to - End timestamp
   */
  load(symbol: string, timeframe: Timeframe, from: number, to: number): Promise<Candle[]>;
}

// =============================================================================
// ABSTRACT BASE BOT V2 CLASS
// =============================================================================

/**
 * Production-ready abstract base class for all trading bots.
 * 
 * CRITICAL FIXES IMPLEMENTED:
 * 
 * 1. RACE CONDITION FIX
 *    - Uses AsyncLock for all candle updates
 *    - Prevents corrupted state under high-frequency updates
 *    - Configurable lock timeout with deadlock prevention
 * 
 * 2. MEMORY LEAK FIX
 *    - CircularBuffer with configurable max size (default 1000)
 *    - Automatic eviction of oldest candles
 *    - Optional TSDB offloading for historical data
 * 
 * 3. GHOST CANDLE FIX
 *    - Sequence number validation prevents duplicate/stale candles
 *    - Exchange server time sync for accurate timestamps
 *    - Stale data detection with configurable timeout
 * 
 * 4. MTF LOGIC FIX
 *    - Bot-type-specific MTF analysis
 *    - Hierarchical top-down analysis (1d -> 4h -> 1h)
 *    - Proper entry timing based on bot type
 * 
 * @remarks
 * Subclasses must implement:
 * - analyzeStructure(): Market structure detection
 * - detectTrend(): Trend detection algorithm
 * - calculateATR(): ATR calculation
 * - analyzeVolume(): Volume analysis
 * - generateRecommendation(): Generate trading recommendation
 * - onNewCandle(): Called when new candle is received
 * - generateSignal(): Generate trading signals
 * - executeSignal(): Execute generated signals
 * 
 * @example
 * ```typescript
 * class MyBot extends BaseBotV2 {
 *   protected analyzeStructure(candles: Candle[]): MarketStructure {
 *     // Implementation
 *   }
 *   // ... other abstract methods
 * }
 * 
 * const bot = new MyBot({
 *   id: 'bot-1',
 *   symbol: 'BTCUSDT',
 *   timeframe: '1h',
 *   multiTimeframe: ['4h', '1d'],
 *   exchangeId: 'binance',
 *   userId: 'user-1',
 *   mode: 'LIVE',
 *   botType: 'TREND',
 * });
 * 
 * await bot.start();
 * ```
 */
export abstract class BaseBotV2 {
  // ===========================================================================
  // PROTECTED PROPERTIES
  // ===========================================================================

  /** Bot configuration */
  protected readonly config: BotConfig;
  
  /** Thread-safe candle storage using circular buffers */
  protected readonly candles: Map<Timeframe, CircularBuffer<Candle>>;
  
  /** Metadata for each candle */
  protected readonly candleMetadata: Map<Timeframe, CircularBuffer<CandleMetadata>>;
  
  /** Last sequence number per timeframe (for ghost candle prevention) */
  protected readonly lastSequenceNumber: Map<Timeframe, number>;
  
  /** Last candle open time per timeframe */
  protected readonly lastCandleOpenTime: Map<Timeframe, number>;
  
  /** Async lock for race condition prevention */
  protected readonly lock: AsyncLock;
  
  /** Server time offset (local - server) */
  protected serverTimeOffset: number = 0;
  
  /** Last time sync timestamp */
  protected lastTimeSync: number = 0;
  
  /** Stale data timeout */
  protected readonly staleDataTimeoutMs: number;
  
  /** Lock timeout */
  protected readonly lockTimeoutMs: number;
  
  /** Bot state */
  protected state: BotState = BotState.INITIALIZING;
  
  /** Whether the bot is running */
  protected isRunning: boolean = false;
  
  /** Bot start time */
  protected startTime: number = 0;
  
  /** Last activity timestamp */
  protected lastActivity: number = 0;
  
  /** Last error message */
  protected lastError: string | undefined;
  
  /** Active subscriptions */
  protected subscriptions: Map<Timeframe, () => void> = new Map();
  
  /** TSDB offloader instance */
  protected tsdbOffloader?: ITsdbOffloader;
  
  /** Maximum candles per timeframe */
  protected readonly maxCandlesPerTimeframe: number;

  // ===========================================================================
  // CONSTRUCTOR
  // ===========================================================================

  /**
   * Creates a new BaseBotV2 instance.
   * 
   * @param config - Bot configuration
   * @throws Error if configuration is invalid
   */
  constructor(config: BotConfig) {
    this.config = config;
    this.maxCandlesPerTimeframe = config.maxCandlesPerTimeframe ?? 1000;
    this.staleDataTimeoutMs = config.staleDataTimeoutMs ?? 30000;
    this.lockTimeoutMs = config.lockTimeoutMs ?? 5000;
    
    // Initialize async lock
    this.lock = new AsyncLock({
      defaultTimeoutMs: this.lockTimeoutMs,
      enableDeadlockDetection: true,
    });
    
    // Initialize storage maps
    this.candles = new Map();
    this.candleMetadata = new Map();
    this.lastSequenceNumber = new Map();
    this.lastCandleOpenTime = new Map();
    
    // Initialize buffers for all timeframes
    this.initializeTimeframes();
    
    // Validate configuration
    this.validateConfig();
  }

  // ===========================================================================
  // INITIALIZATION METHODS
  // ===========================================================================

  /**
   * Initializes circular buffers for all configured timeframes.
   */
  protected initializeTimeframes(): void {
    const allTimeframes = this.getAllTimeframes();
    
    for (const tf of allTimeframes) {
      this.candles.set(tf, new CircularBuffer<Candle>(this.maxCandlesPerTimeframe));
      this.candleMetadata.set(tf, new CircularBuffer<CandleMetadata>(this.maxCandlesPerTimeframe));
      this.lastSequenceNumber.set(tf, 0);
      this.lastCandleOpenTime.set(tf, 0);
    }
  }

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
    
    if (!this.config.exchangeId) {
      throw new Error('Exchange ID is required');
    }
    
    if (!this.config.userId) {
      throw new Error('User ID is required');
    }
    
    // Validate timeframe exists in TIMEFRAME_MS
    if (!(this.config.timeframe in TIMEFRAME_MS)) {
      throw new Error(`Invalid primary timeframe: ${this.config.timeframe}`);
    }
    
    // Validate multi-timeframes are higher than primary
    if (this.config.multiTimeframe) {
      for (const tf of this.config.multiTimeframe) {
        if (!(tf in TIMEFRAME_MS)) {
          throw new Error(`Invalid multi-timeframe: ${tf}`);
        }
        
        if (!isHigherTimeframe(tf, this.config.timeframe)) {
          throw new Error(
            `Multi-timeframe ${tf} must be higher than primary timeframe ${this.config.timeframe}`
          );
        }
      }
    }
    
    // Validate max candles
    if (this.maxCandlesPerTimeframe < 10) {
      throw new Error('maxCandlesPerTimeframe must be at least 10');
    }
    
    if (this.maxCandlesPerTimeframe > 10000) {
      console.warn(
        `maxCandlesPerTimeframe (${this.maxCandlesPerTimeframe}) is very large. ` +
        `Consider using TSDB offloading for historical data.`
      );
    }
  }

  // ===========================================================================
  // LIFECYCLE METHODS
  // ===========================================================================

  /**
   * Starts the bot.
   * Loads historical candles and begins streaming.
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
      
      // Sync server time
      await this.syncServerTime();
      
      // Load historical candles
      await this.loadHistoricalCandles();
      
      // Start candle streaming
      await this.startCandleStream();
      
      // Start stale data checker
      this.startStaleDataChecker();
      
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
    
    // Unsubscribe from all streams
    for (const [timeframe, unsubscribe] of this.subscriptions) {
      try {
        unsubscribe();
      } catch (error) {
        console.error(`Error unsubscribing from ${timeframe}:`, error);
      }
    }
    this.subscriptions.clear();
    
    // Release all locks
    this.lock.forceReleaseAll();
    
    this.state = BotState.STOPPED;
    this.lastActivity = Date.now();
  }

  /**
   * Pauses the bot.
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
  // CANDLE MANAGEMENT (THREAD-SAFE)
  // ===========================================================================

  /**
   * Updates a candle in a thread-safe manner.
   * 
   * CRITICAL FIX: Uses AsyncLock to prevent race conditions.
   * Implements sequence number validation to prevent ghost candles.
   * 
   * @param timeframe - Timeframe of the candle
   * @param candle - Candle data
   * @param metadata - Candle metadata (sequence number, timestamps)
   * @returns True if update was successful
   */
  protected async updateCandle(
    timeframe: Timeframe,
    candle: Candle,
    metadata: Partial<CandleMetadata>
  ): Promise<boolean> {
    try {
      return await this.lock.acquire(
        `candles-${timeframe}`,
        async () => {
          const buffer = this.candles.get(timeframe);
          const metadataBuffer = this.candleMetadata.get(timeframe);
          
          if (!buffer || !metadataBuffer) {
            console.warn(`No buffer for timeframe ${timeframe}`);
            return false;
          }
          
          // Validate sequence number (prevent ghost candles)
          const lastSeq = this.lastSequenceNumber.get(timeframe) ?? 0;
          if (metadata.sequenceNumber !== undefined) {
            if (metadata.sequenceNumber <= lastSeq) {
              // Ghost candle - older than what we already have
              return false;
            }
          }
          
          // Calculate candle open time
          const candleOpenTime = this.getCandleOpenTime(candle.timestamp, timeframe);
          const lastOpenTime = this.lastCandleOpenTime.get(timeframe) ?? 0;
          
          const lastCandle = buffer.last();
          
          if (lastCandle) {
            if (candleOpenTime === lastOpenTime) {
              // Same candle - update in place
              buffer.updateLast(candle);
              
              // Update metadata
              const lastMeta = metadataBuffer.last();
              if (lastMeta) {
                metadataBuffer.updateLast({
                  sequenceNumber: metadata.sequenceNumber ?? lastMeta.sequenceNumber,
                  exchangeTime: metadata.exchangeTime ?? lastMeta.exchangeTime,
                  localTime: Date.now(),
                  isStale: false,
                  updateCount: lastMeta.updateCount + 1,
                });
              }
            } else if (candleOpenTime > lastOpenTime) {
              // New candle - push to buffer
              buffer.push(candle);
              metadataBuffer.push({
                sequenceNumber: metadata.sequenceNumber ?? 0,
                exchangeTime: metadata.exchangeTime ?? candle.timestamp,
                localTime: Date.now(),
                isStale: false,
                updateCount: 1,
              });
              
              // Update tracking
              this.lastCandleOpenTime.set(timeframe, candleOpenTime);
              
              // Check for TSDB offload
              if (buffer.size > (this.config.tsdbOffloadThreshold ?? this.maxCandlesPerTimeframe * 0.8)) {
                await this.offloadOldCandles(timeframe);
              }
              
              // Trigger new candle handler
              await this.onNewCandle(timeframe, candle);
            } else {
              // Old candle (candleOpenTime < lastOpenTime) - ghost candle, ignore
              return false;
            }
          } else {
            // First candle
            buffer.push(candle);
            metadataBuffer.push({
              sequenceNumber: metadata.sequenceNumber ?? 0,
              exchangeTime: metadata.exchangeTime ?? candle.timestamp,
              localTime: Date.now(),
              isStale: false,
              updateCount: 1,
            });
            this.lastCandleOpenTime.set(timeframe, candleOpenTime);
          }
          
          // Update sequence number
          if (metadata.sequenceNumber !== undefined) {
            this.lastSequenceNumber.set(timeframe, metadata.sequenceNumber);
          }
          
          this.lastActivity = Date.now();
          return true;
        },
        this.lockTimeoutMs
      );
    } catch (error) {
      if (error instanceof LockTimeoutError) {
        console.error(`Lock timeout updating candle for ${timeframe}:`, error.message);
        return false;
      }
      throw error;
    }
  }

  /**
   * Gets the candle open time for a given timestamp and timeframe.
   */
  protected getCandleOpenTime(timestamp: number, timeframe: Timeframe): number {
    const tfMs = TIMEFRAME_MS[timeframe];
    return Math.floor(timestamp / tfMs) * tfMs;
  }

  /**
   * Offloads old candles to TSDB.
   */
  protected async offloadOldCandles(timeframe: Timeframe): Promise<void> {
    if (!this.tsdbOffloader || !this.config.enableTsdbOffload) {
      return;
    }
    
    const buffer = this.candles.get(timeframe);
    if (!buffer || buffer.size < this.maxCandlesPerTimeframe * 0.5) {
      return;
    }
    
    // Get oldest 20% of candles for offloading
    const offloadCount = Math.floor(buffer.size * 0.2);
    const oldCandles = buffer.firstN(offloadCount);
    
    if (oldCandles.length > 0) {
      try {
        await this.tsdbOffloader.offload(
          this.config.symbol,
          timeframe,
          oldCandles
        );
        
        // Note: We don't remove from buffer as CircularBuffer handles eviction
        console.log(`Offloaded ${oldCandles.length} candles to TSDB for ${timeframe}`);
      } catch (error) {
        console.error(`Failed to offload candles to TSDB:`, error);
      }
    }
  }

  // ===========================================================================
  // STALE DATA DETECTION
  // ===========================================================================

  /**
   * Checks if data for a timeframe is stale.
   */
  protected isDataStale(timeframe: Timeframe): boolean {
    const buffer = this.candles.get(timeframe);
    const lastCandle = buffer?.last();
    
    if (!lastCandle) {
      return true;
    }
    
    const now = Date.now() + this.serverTimeOffset;
    const age = now - lastCandle.timestamp;
    
    return age > this.staleDataTimeoutMs;
  }

  /**
   * Starts the stale data checker interval.
   */
  protected startStaleDataChecker(): void {
    setInterval(() => {
      if (!this.isRunning) return;
      
      for (const tf of this.getAllTimeframes()) {
        if (this.isDataStale(tf)) {
          console.warn(`Stale data detected for ${tf} on bot ${this.config.id}`);
        }
      }
    }, this.staleDataTimeoutMs / 2);
  }

  // ===========================================================================
  // SERVER TIME SYNC
  // ===========================================================================

  /**
   * Synchronizes with exchange server time.
   * Override this method to implement actual NTP-like sync.
   */
  protected async syncServerTime(): Promise<void> {
    // Implementation should:
    // 1. Get server time from exchange
    // 2. Calculate offset: localTime - serverTime
    // 3. Update this.serverTimeOffset
    // 4. Update this.lastTimeSync
    
    // Placeholder - subclasses should override
    this.lastTimeSync = Date.now();
  }

  // ===========================================================================
  // MULTI-TIMEFRAME ANALYSIS
  // ===========================================================================

  /**
   * Analyzes a specific timeframe.
   */
  async analyzeTimeframe(timeframe: Timeframe): Promise<TimeframeAnalysis> {
    return await this.lock.acquire(
      `analysis-${timeframe}`,
      async () => {
        const buffer = this.candles.get(timeframe);
        
        if (!buffer || buffer.size < 20) {
          throw new Error(`Insufficient candles for ${timeframe}: ${buffer?.size ?? 0}`);
        }
        
        const candles = buffer.toArray();
        
        // Analyze market structure
        const structure = this.analyzeStructure(candles);
        
        // Detect trend
        const trendResult = this.detectTrend(candles, structure);
        
        // Calculate volatility
        const volatility = this.calculateATR(candles, 14);
        
        // Analyze volume
        const volume = this.analyzeVolume(candles);
        
        // Check if stale
        const isStale = this.isDataStale(timeframe);
        
        return {
          timeframe,
          trend: trendResult.direction,
          strength: trendResult.strength,
          structure,
          volatility,
          volume,
          lastUpdate: Date.now(),
          candleCount: candles.length,
          isStale,
        };
      },
      this.lockTimeoutMs
    );
  }

  /**
   * Performs hierarchical multi-timeframe analysis.
   * 
   * CRITICAL FIX: Top-down approach (1d -> 4h -> 1h).
   * Highest timeframe determines direction, lower timeframes provide entry timing.
   */
  async hierarchicalAnalysis(): Promise<HierarchicalMTFResult> {
    // Sort timeframes from highest to lowest
    const timeframes = this.getAllTimeframes().sort(
      (a, b) => getTimeframeIndex(b) - getTimeframeIndex(a)
    );
    
    const structure = new Map<Timeframe, TimeframeAnalysis>();
    const warnings: string[] = [];
    
    // Analyze each timeframe
    for (const tf of timeframes) {
      try {
        const analysis = await this.analyzeTimeframe(tf);
        structure.set(tf, analysis);
        
        if (analysis.isStale) {
          warnings.push(`Stale data on ${tf}`);
        }
      } catch (error) {
        warnings.push(`Failed to analyze ${tf}: ${error instanceof Error ? error.message : 'Unknown'}`);
      }
    }
    
    // Determine direction from highest timeframe
    const highestTf = timeframes[0];
    const highestAnalysis = structure.get(highestTf);
    
    let direction: 'LONG' | 'SHORT' | 'NEUTRAL' = 'NEUTRAL';
    let confidence = 0;
    
    if (highestAnalysis) {
      direction = highestAnalysis.trend === 'BULLISH' ? 'LONG' :
                  highestAnalysis.trend === 'BEARISH' ? 'SHORT' : 'NEUTRAL';
    }
    
    // Check alignment from highest to lowest
    let alignedCount = 0;
    let totalTf = 0;
    
    for (const [tf, analysis] of structure) {
      if (tf === highestTf) continue;
      
      totalTf++;
      const tfDirection = analysis.trend === 'BULLISH' ? 'LONG' :
                          analysis.trend === 'BEARISH' ? 'SHORT' : 'NEUTRAL';
      
      if (tfDirection === direction || tfDirection === 'NEUTRAL') {
        alignedCount++;
      }
    }
    
    // Calculate confidence based on alignment
    if (totalTf > 0) {
      confidence = alignedCount / totalTf;
    } else {
      confidence = 0.5; // Single timeframe
    }
    
    // Apply bot-type-specific logic
    const botType = this.config.botType ?? 'TREND';
    const mtfResult = this.applyBotTypeLogic(direction, confidence, structure, botType);
    
    // Determine entry timing from lower timeframes
    const entryTiming = this.determineEntryTiming(structure, direction);
    
    // Determine risk level
    const riskLevel = this.determineRiskLevel(structure, confidence);
    
    return {
      direction: mtfResult.direction,
      confidence: mtfResult.confidence,
      structure,
      recommendation: this.generateRecommendation(mtfResult.direction, mtfResult.confidence, structure),
      entryTiming,
      riskLevel,
      warnings,
    };
  }

  /**
   * Applies bot-type-specific logic to MTF analysis.
   * 
   * CRITICAL FIX: Each bot type has specific MTF requirements.
   */
  protected applyBotTypeLogic(
    direction: 'LONG' | 'SHORT' | 'NEUTRAL',
    confidence: number,
    structure: Map<Timeframe, TimeframeAnalysis>,
    botType: BotType
  ): { direction: 'LONG' | 'SHORT' | 'NEUTRAL'; confidence: number } {
    switch (botType) {
      case 'DCA':
        // DCA: Don't use RSI on candles for market timing
        // DCA should average in based on price levels, not timing
        // Reduce confidence for DCA bots as MTF timing is less relevant
        return {
          direction,
          confidence: confidence * 0.7, // Reduce confidence for DCA
        };
        
      case 'BB':
        // BB: Entry after candle close = end of move (lag problem)
        // Use intra-candle signals for BB entries
        // Check if we're entering at the end of a move
        const bbAnalysis = structure.get(this.config.timeframe);
        if (bbAnalysis && bbAnalysis.strength > 70) {
          // High trend strength means we might be late
          return {
            direction,
            confidence: confidence * 0.6, // Reduce confidence for strong trends
          };
        }
        return { direction, confidence };
        
      case 'TREND':
        // Trend: Entry on 4h candle close = parabola entry (overbought)
        // Check for parabolic conditions
        const trendAnalysis = structure.get(this.config.timeframe);
        if (trendAnalysis) {
          if (trendAnalysis.structure.structureType === 'UPTREND' && 
              trendAnalysis.strength > 80) {
            // Strong uptrend - risk of buying top
            return {
              direction,
              confidence: confidence * 0.65,
            };
          }
        }
        return { direction, confidence };
        
      case 'RANGE':
        // Range: No breakout protection = liquidation risk
        // Ensure we're not entering during a breakout
        const rangeAnalysis = structure.get(this.config.timeframe);
        if (rangeAnalysis && rangeAnalysis.volatility > 0) {
          // Check for high volatility (potential breakout)
          const avgVolatility = this.calculateAverageVolatility(structure);
          if (rangeAnalysis.volatility > avgVolatility * 1.5) {
            // High volatility - breakout risk
            return {
              direction: 'NEUTRAL',
              confidence: confidence * 0.3,
            };
          }
        }
        return { direction, confidence };
        
      case 'GRID':
        // Grid bots need ranging conditions
        const gridAnalysis = structure.get(this.config.timeframe);
        if (gridAnalysis && gridAnalysis.structure.structureType !== 'RANGING') {
          // Not ranging - grid bot may not perform well
          return {
            direction: 'NEUTRAL',
            confidence: confidence * 0.4,
          };
        }
        return { direction, confidence };
        
      case 'HFT':
        // HFT: Use tight MTF confirmation
        return { direction, confidence };
        
      case 'SIGNAL':
        // Signal: Trust external signal, use MTF for confirmation only
        return { direction, confidence };
        
      default:
        return { direction, confidence };
    }
  }

  /**
   * Calculates average volatility across all timeframes.
   */
  protected calculateAverageVolatility(structure: Map<Timeframe, TimeframeAnalysis>): number {
    let total = 0;
    let count = 0;
    
    for (const analysis of structure.values()) {
      if (analysis.volatility > 0) {
        total += analysis.volatility;
        count++;
      }
    }
    
    return count > 0 ? total / count : 0;
  }

  /**
   * Determines entry timing quality based on lower timeframes.
   */
  protected determineEntryTiming(
    structure: Map<Timeframe, TimeframeAnalysis>,
    direction: 'LONG' | 'SHORT' | 'NEUTRAL'
  ): 'OPTIMAL' | 'EARLY' | 'LATE' | 'UNCLEAR' {
    if (direction === 'NEUTRAL') {
      return 'UNCLEAR';
    }
    
    const primaryAnalysis = structure.get(this.config.timeframe);
    if (!primaryAnalysis) {
      return 'UNCLEAR';
    }
    
    // Check for entry timing based on structure
    const { strength, trend, structure: marketStruct } = primaryAnalysis;
    
    if (trend === 'NEUTRAL') {
      return 'UNCLEAR';
    }
    
    // Check for optimal entry conditions
    const isPullback = direction === 'LONG' 
      ? marketStruct.lowerLows && !marketStruct.lowerHighs
      : marketStruct.lowerHighs && !marketStruct.lowerLows;
    
    if (strength < 40) {
      return 'EARLY'; // Trend not yet established
    }
    
    if (strength > 80) {
      return 'LATE'; // Trend may be overextended
    }
    
    if (isPullback) {
      return 'OPTIMAL'; // Entry on pullback
    }
    
    return 'EARLY';
  }

  /**
   * Determines risk level based on MTF alignment.
   */
  protected determineRiskLevel(
    structure: Map<Timeframe, TimeframeAnalysis>,
    confidence: number
  ): 'LOW' | 'MEDIUM' | 'HIGH' {
    if (confidence >= 0.8) {
      return 'LOW';
    }
    
    if (confidence >= 0.5) {
      return 'MEDIUM';
    }
    
    return 'HIGH';
  }

  // ===========================================================================
  // DATA ACCESS METHODS
  // ===========================================================================

  /**
   * Gets the primary timeframe.
   */
  public getTimeframe(): Timeframe {
    return this.config.timeframe;
  }

  /**
   * Gets all configured timeframes.
   */
  public getAllTimeframes(): Timeframe[] {
    return [this.config.timeframe, ...(this.config.multiTimeframe ?? [])];
  }

  /**
   * Gets candles for a timeframe.
   */
  public getCandles(timeframe?: Timeframe): Candle[] {
    const tf = timeframe ?? this.config.timeframe;
    return this.candles.get(tf)?.toArray() ?? [];
  }

  /**
   * Gets the current candle for a timeframe.
   */
  public getCurrentCandle(timeframe?: Timeframe): Candle | undefined {
    const tf = timeframe ?? this.config.timeframe;
    return this.candles.get(tf)?.last();
  }

  /**
   * Gets the previous candle for a timeframe.
   */
  public getPreviousCandle(timeframe?: Timeframe): Candle | undefined {
    const tf = timeframe ?? this.config.timeframe;
    return this.candles.get(tf)?.get(-2);
  }

  /**
   * Gets bot status.
   */
  public getStatus(): BotStatus {
    const candleCounts = new Map<Timeframe, number>();
    let isDataStale = false;
    
    for (const tf of this.getAllTimeframes()) {
      const count = this.candles.get(tf)?.size ?? 0;
      candleCounts.set(tf, count);
      
      if (this.isDataStale(tf)) {
        isDataStale = true;
      }
    }
    
    return {
      state: this.state,
      isActive: this.isRunning && this.state === BotState.RUNNING,
      lastActivity: this.lastActivity,
      error: this.lastError,
      uptime: this.startTime > 0 ? Date.now() - this.startTime : 0,
      candleCounts,
      isDataStale,
      serverTimeOffset: this.serverTimeOffset,
    };
  }

  /**
   * Gets the bot configuration.
   */
  public getConfig(): BotConfig {
    return { ...this.config };
  }

  // ===========================================================================
  // ABSTRACT METHODS - TO BE IMPLEMENTED BY SUBCLASSES
  // ===========================================================================

  /**
   * Analyzes market structure from candles.
   * Must be implemented by subclasses.
   */
  protected abstract analyzeStructure(candles: Candle[]): MarketStructure;

  /**
   * Detects trend direction and strength.
   * Must be implemented by subclasses.
   */
  protected abstract detectTrend(
    candles: Candle[],
    structure: MarketStructure
  ): { direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL'; strength: number };

  /**
   * Calculates Average True Range.
   * Must be implemented by subclasses.
   */
  protected abstract calculateATR(candles: Candle[], period: number): number;

  /**
   * Analyzes volume.
   * Must be implemented by subclasses.
   */
  protected abstract analyzeVolume(candles: Candle[]): VolumeAnalysis;

  /**
   * Generates trading recommendation.
   * Must be implemented by subclasses.
   */
  protected abstract generateRecommendation(
    direction: string,
    confidence: number,
    structure: Map<Timeframe, TimeframeAnalysis>
  ): string;

  /**
   * Called when a new candle is received.
   * Must be implemented by subclasses.
   */
  protected abstract onNewCandle(timeframe: Timeframe, candle: Candle): Promise<void>;

  /**
   * Generates trading signals.
   * Must be implemented by subclasses.
   */
  public abstract generateSignal(): Promise<{
    type: 'BUY' | 'SELL' | 'HOLD' | 'EXIT';
    price?: number;
    quantity?: number;
    confidence?: number;
    metadata?: Record<string, unknown>;
  } | null>;

  /**
   * Executes a trading signal.
   * Must be implemented by subclasses.
   */
  protected abstract executeSignal(signal: {
    type: 'BUY' | 'SELL' | 'HOLD' | 'EXIT';
    price?: number;
    quantity?: number;
    confidence?: number;
    metadata?: Record<string, unknown>;
  }): Promise<void>;

  /**
   * Loads historical candles.
   * Must be implemented by subclasses.
   */
  protected abstract loadHistoricalCandles(): Promise<void>;

  /**
   * Starts candle streaming.
   * Must be implemented by subclasses.
   */
  protected abstract startCandleStream(): Promise<void>;

  // ===========================================================================
  // HELPER METHODS
  // ===========================================================================

  /**
   * Calculates suggested position size based on risk parameters.
   */
  protected calculatePositionSize(
    entryPrice: number,
    stopLossPrice: number,
    accountBalance: number,
    riskPercent: number = 1
  ): number {
    const riskAmount = (accountBalance * riskPercent) / 100;
    const priceDiff = Math.abs(entryPrice - stopLossPrice);
    
    if (priceDiff === 0) return 0;
    
    return riskAmount / priceDiff;
  }

  /**
   * Logs a message with bot context.
   */
  protected log(
    level: 'debug' | 'info' | 'warn' | 'error',
    message: string,
    data?: Record<string, unknown>
  ): void {
    const prefix = `[BotV2:${this.config.id}:${this.config.symbol}]`;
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
}

// =============================================================================
// EXPORTS
// =============================================================================

export default BaseBotV2;
