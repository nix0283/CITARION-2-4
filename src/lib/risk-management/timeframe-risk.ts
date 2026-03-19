/**
 * CITARION Trading Platform - Timeframe-Specific Risk Management
 * 
 * Production-ready risk management system tailored to specific timeframes.
 * Implements institutional standards for position sizing, leverage, and risk limits.
 * 
 * @module risk-management/timeframe-risk
 * @created 2025-01 - Timeframe Risk + Normalized DB Implementation
 */

import Decimal from 'decimal.js';
import { Timeframe, TIMEFRAME_MS, getTimeframeIndex, isHigherTimeframe } from '@/lib/trading/types/timeframe';

// =============================================================================
// TYPES AND INTERFACES
// =============================================================================

/**
 * Configuration for timeframe-specific risk parameters.
 * Each timeframe has its own risk profile based on trading characteristics.
 */
export interface TimeframeRiskConfig {
  /** The timeframe this config applies to */
  timeframe: Timeframe;
  
  // -------------------------------------------------------------------------
  // Position Limits
  // -------------------------------------------------------------------------
  
  /** Maximum position size in USD */
  maxPositionSize: Decimal;
  /** Maximum position as percentage of portfolio (0-100) */
  maxPositionPercent: number;
  
  // -------------------------------------------------------------------------
  // Risk Limits
  // -------------------------------------------------------------------------
  
  /** Maximum allowed drawdown percentage (0-100) */
  maxDrawdownPercent: number;
  /** Maximum daily loss in USD */
  maxDailyLoss: Decimal;
  /** Maximum loss per trade in USD */
  maxTradeLoss: Decimal;
  
  // -------------------------------------------------------------------------
  // Leverage Settings
  // -------------------------------------------------------------------------
  
  /** Maximum allowed leverage */
  maxLeverage: number;
  /** Recommended leverage for this timeframe */
  recommendedLeverage: number;
  
  // -------------------------------------------------------------------------
  // Stop Loss Settings
  // -------------------------------------------------------------------------
  
  /** Default stop loss percentage from entry */
  defaultStopLossPercent: number;
  /** Trailing stop percentage */
  trailingStopPercent: number;
  
  // -------------------------------------------------------------------------
  // Entry Rules
  // -------------------------------------------------------------------------
  
  /** Minimum liquidity required in USD */
  minLiquidityUsd: Decimal;
  /** Maximum acceptable slippage in basis points */
  maxSlippageBps: number;
  
  // -------------------------------------------------------------------------
  // Time-Based Rules
  // -------------------------------------------------------------------------
  
  /** Trading hours (UTC) - optional restriction */
  tradingHours?: { start: number; end: number };
  /** Avoid trading during news events */
  avoidNewsEvents: boolean;
  /** Minutes before/after news to avoid trading */
  newsBlackoutMinutes: number;
  
  // -------------------------------------------------------------------------
  // Multi-Timeframe Rules
  // -------------------------------------------------------------------------
  
  /** Require MTF confirmation before entry */
  requireMtfConfirmation: boolean;
  /** Timeframes to check for MTF alignment */
  mtfTimeframes: Timeframe[];
  /** Minimum alignment threshold (0-1) */
  mtfAlignmentThreshold: number;
}

/**
 * News event for blackout period calculation.
 */
export interface NewsEvent {
  /** Event identifier */
  id: string;
  /** Event name/title */
  name: string;
  /** Currency affected (e.g., 'USD', 'BTC') */
  currency: string;
  /** Impact level: LOW, MEDIUM, HIGH, EXTREME */
  impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  /** Scheduled time of the event (Unix timestamp ms) */
  scheduledTime: number;
  /** Actual release time if available */
  actualTime?: number;
  /** Whether the event has been released */
  isReleased: boolean;
}

/**
 * Snapshot of current portfolio state for risk calculations.
 */
export interface PortfolioSnapshot {
  /** Total portfolio value in USD */
  totalValue: Decimal;
  /** Available cash in USD */
  availableCash: Decimal;
  /** Current unrealized PnL */
  unrealizedPnL: Decimal;
  /** Current realized PnL today */
  realizedPnLToday: Decimal;
  /** Current open positions */
  openPositions: PositionInfo[];
  /** Total exposure across all positions */
  totalExposure: Decimal;
  /** Current drawdown from peak */
  currentDrawdown: Decimal;
  /** Peak portfolio value */
  peakValue: Decimal;
  /** Timestamp of snapshot */
  timestamp: number;
}

/**
 * Position information for risk calculations.
 */
export interface PositionInfo {
  /** Position identifier */
  id: string;
  /** Trading pair symbol */
  symbol: string;
  /** Position side */
  side: 'LONG' | 'SHORT';
  /** Position size in base currency */
  size: Decimal;
  /** Position value in USD */
  value: Decimal;
  /** Entry price */
  entryPrice: Decimal;
  /** Current price */
  currentPrice: Decimal;
  /** Leverage used */
  leverage: number;
  /** Stop loss price if set */
  stopLoss?: Decimal;
  /** Take profit price if set */
  takeProfit?: Decimal;
  /** Unrealized PnL */
  unrealizedPnL: Decimal;
  /** Position opening timestamp */
  openedAt: number;
  /** Timeframe the position was opened on */
  timeframe?: Timeframe;
}

/**
 * Trade validation request.
 */
export interface TradeValidationRequest {
  /** Timeframe for the trade */
  timeframe: Timeframe;
  /** Trading pair symbol */
  symbol: string;
  /** Trade side */
  side: 'BUY' | 'SELL';
  /** Position size in base currency */
  size: Decimal;
  /** Entry price */
  price: Decimal;
  /** Requested leverage */
  leverage: number;
  /** Current portfolio state */
  currentPortfolio: PortfolioSnapshot;
}

/**
 * Result of trade validation.
 */
export interface TradeValidationResult {
  /** Whether the trade is allowed */
  allowed: boolean;
  /** Warning messages */
  warnings: string[];
  /** Error messages (preventing trade) */
  errors: string[];
  /** Adjusted size if original was too large */
  adjustedSize?: Decimal;
  /** Risk score for this trade (0-100) */
  riskScore?: number;
  /** Recommended stop loss price */
  recommendedStopLoss?: Decimal;
  /** MTF alignment status if checked */
  mtfAlignment?: {
    aligned: boolean;
    score: number;
    details: Map<Timeframe, { trend: string; aligned: boolean }>;
  };
}

/**
 * Stop loss levels for a position.
 */
export interface StopLossLevels {
  /** Hard stop loss price (maximum acceptable loss) */
  hardStop: Decimal;
  /** Trailing stop activation price */
  trailingStop: Decimal;
  /** Recommended stop loss (based on ATR/support) */
  recommendedStop: Decimal;
  /** Stop loss percentage from entry */
  stopLossPercent: number;
}

/**
 * Current risk state for a timeframe.
 */
export interface CurrentRiskState {
  /** Current drawdown percentage */
  currentDrawdown: Decimal;
  /** Daily PnL */
  dailyPnL: Decimal;
  /** Number of open positions */
  openPositions: number;
  /** Total exposure in USD */
  totalExposure: Decimal;
  /** Last update timestamp */
  lastUpdate: number;
  /** Risk score (0-100) */
  riskScore: number;
  /** Whether trading is blocked */
  isBlocked: boolean;
  /** Reason for blocking if applicable */
  blockReason?: string;
}

/**
 * MTF requirements for a timeframe.
 */
export interface MTFRequirements {
  /** Whether MTF confirmation is required */
  required: boolean;
  /** Timeframes to check */
  timeframes: Timeframe[];
  /** Minimum alignment threshold */
  threshold: number;
}

// =============================================================================
// DEFAULT TIMEFRAME RISK CONFIGURATIONS
// =============================================================================

/**
 * Default risk configurations by timeframe.
 * Based on institutional trading standards and risk management best practices.
 * 
 * Key principles:
 * - Lower timeframes = tighter risk limits (faster moves, less time to react)
 * - Higher timeframes = more relaxed limits (slower moves, more time to manage)
 * - Scalping (1m): Very tight stops, small positions, high MTF requirement
 * - Day trading (5m-1h): Moderate risk, MTF confirmation important
 * - Swing trading (4h-1d): Wider stops, larger positions acceptable
 * - Position trading (1w-1M): Maximum flexibility
 */
export const TIMEFRAME_RISK_DEFAULTS: Record<Timeframe, TimeframeRiskConfig> = {
  '1m': {
    timeframe: '1m',
    maxPositionSize: new Decimal(5000),
    maxPositionPercent: 2,
    maxDrawdownPercent: 5,
    maxDailyLoss: new Decimal(500),
    maxTradeLoss: new Decimal(200),
    maxLeverage: 5,
    recommendedLeverage: 2,
    defaultStopLossPercent: 0.5,
    trailingStopPercent: 0.3,
    minLiquidityUsd: new Decimal(100000),
    maxSlippageBps: 5,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 5,
    requireMtfConfirmation: true,
    mtfTimeframes: ['5m', '15m'],
    mtfAlignmentThreshold: 0.7,
  },
  '3m': {
    timeframe: '3m',
    maxPositionSize: new Decimal(7500),
    maxPositionPercent: 3,
    maxDrawdownPercent: 6,
    maxDailyLoss: new Decimal(750),
    maxTradeLoss: new Decimal(300),
    maxLeverage: 7,
    recommendedLeverage: 3,
    defaultStopLossPercent: 0.75,
    trailingStopPercent: 0.4,
    minLiquidityUsd: new Decimal(150000),
    maxSlippageBps: 6,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 7,
    requireMtfConfirmation: true,
    mtfTimeframes: ['5m', '15m'],
    mtfAlignmentThreshold: 0.7,
  },
  '5m': {
    timeframe: '5m',
    maxPositionSize: new Decimal(10000),
    maxPositionPercent: 5,
    maxDrawdownPercent: 8,
    maxDailyLoss: new Decimal(1000),
    maxTradeLoss: new Decimal(500),
    maxLeverage: 10,
    recommendedLeverage: 3,
    defaultStopLossPercent: 1,
    trailingStopPercent: 0.5,
    minLiquidityUsd: new Decimal(250000),
    maxSlippageBps: 8,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 10,
    requireMtfConfirmation: true,
    mtfTimeframes: ['15m', '1h'],
    mtfAlignmentThreshold: 0.7,
  },
  '15m': {
    timeframe: '15m',
    maxPositionSize: new Decimal(25000),
    maxPositionPercent: 10,
    maxDrawdownPercent: 10,
    maxDailyLoss: new Decimal(2000),
    maxTradeLoss: new Decimal(1000),
    maxLeverage: 15,
    recommendedLeverage: 5,
    defaultStopLossPercent: 1.5,
    trailingStopPercent: 0.8,
    minLiquidityUsd: new Decimal(500000),
    maxSlippageBps: 10,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 15,
    requireMtfConfirmation: true,
    mtfTimeframes: ['1h', '4h'],
    mtfAlignmentThreshold: 0.7,
  },
  '30m': {
    timeframe: '30m',
    maxPositionSize: new Decimal(40000),
    maxPositionPercent: 15,
    maxDrawdownPercent: 12,
    maxDailyLoss: new Decimal(3000),
    maxTradeLoss: new Decimal(1500),
    maxLeverage: 20,
    recommendedLeverage: 7,
    defaultStopLossPercent: 2,
    trailingStopPercent: 1,
    minLiquidityUsd: new Decimal(750000),
    maxSlippageBps: 12,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 20,
    requireMtfConfirmation: true,
    mtfTimeframes: ['1h', '4h'],
    mtfAlignmentThreshold: 0.65,
  },
  '1h': {
    timeframe: '1h',
    maxPositionSize: new Decimal(50000),
    maxPositionPercent: 20,
    maxDrawdownPercent: 15,
    maxDailyLoss: new Decimal(4000),
    maxTradeLoss: new Decimal(2000),
    maxLeverage: 25,
    recommendedLeverage: 10,
    defaultStopLossPercent: 2.5,
    trailingStopPercent: 1.2,
    minLiquidityUsd: new Decimal(1000000),
    maxSlippageBps: 15,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 30,
    requireMtfConfirmation: true,
    mtfTimeframes: ['4h', '1d'],
    mtfAlignmentThreshold: 0.65,
  },
  '2h': {
    timeframe: '2h',
    maxPositionSize: new Decimal(75000),
    maxPositionPercent: 25,
    maxDrawdownPercent: 18,
    maxDailyLoss: new Decimal(5000),
    maxTradeLoss: new Decimal(2500),
    maxLeverage: 30,
    recommendedLeverage: 12,
    defaultStopLossPercent: 3,
    trailingStopPercent: 1.5,
    minLiquidityUsd: new Decimal(1500000),
    maxSlippageBps: 18,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 45,
    requireMtfConfirmation: true,
    mtfTimeframes: ['4h', '1d'],
    mtfAlignmentThreshold: 0.6,
  },
  '4h': {
    timeframe: '4h',
    maxPositionSize: new Decimal(100000),
    maxPositionPercent: 30,
    maxDrawdownPercent: 20,
    maxDailyLoss: new Decimal(7500),
    maxTradeLoss: new Decimal(4000),
    maxLeverage: 35,
    recommendedLeverage: 15,
    defaultStopLossPercent: 4,
    trailingStopPercent: 2,
    minLiquidityUsd: new Decimal(2000000),
    maxSlippageBps: 20,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 60,
    requireMtfConfirmation: true,
    mtfTimeframes: ['1d', '1w'],
    mtfAlignmentThreshold: 0.6,
  },
  '6h': {
    timeframe: '6h',
    maxPositionSize: new Decimal(125000),
    maxPositionPercent: 35,
    maxDrawdownPercent: 22,
    maxDailyLoss: new Decimal(10000),
    maxTradeLoss: new Decimal(5000),
    maxLeverage: 40,
    recommendedLeverage: 15,
    defaultStopLossPercent: 5,
    trailingStopPercent: 2.5,
    minLiquidityUsd: new Decimal(2500000),
    maxSlippageBps: 22,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 90,
    requireMtfConfirmation: false,
    mtfTimeframes: ['1d', '1w'],
    mtfAlignmentThreshold: 0.55,
  },
  '12h': {
    timeframe: '12h',
    maxPositionSize: new Decimal(150000),
    maxPositionPercent: 40,
    maxDrawdownPercent: 25,
    maxDailyLoss: new Decimal(12000),
    maxTradeLoss: new Decimal(6000),
    maxLeverage: 50,
    recommendedLeverage: 20,
    defaultStopLossPercent: 6,
    trailingStopPercent: 3,
    minLiquidityUsd: new Decimal(3000000),
    maxSlippageBps: 25,
    avoidNewsEvents: true,
    newsBlackoutMinutes: 120,
    requireMtfConfirmation: false,
    mtfTimeframes: ['1d', '1w'],
    mtfAlignmentThreshold: 0.55,
  },
  '1d': {
    timeframe: '1d',
    maxPositionSize: new Decimal(200000),
    maxPositionPercent: 50,
    maxDrawdownPercent: 30,
    maxDailyLoss: new Decimal(15000),
    maxTradeLoss: new Decimal(10000),
    maxLeverage: 60,
    recommendedLeverage: 25,
    defaultStopLossPercent: 8,
    trailingStopPercent: 4,
    minLiquidityUsd: new Decimal(5000000),
    maxSlippageBps: 30,
    avoidNewsEvents: false,
    newsBlackoutMinutes: 0,
    requireMtfConfirmation: false,
    mtfTimeframes: ['1w', '1M'],
    mtfAlignmentThreshold: 0.5,
  },
  '3d': {
    timeframe: '3d',
    maxPositionSize: new Decimal(300000),
    maxPositionPercent: 60,
    maxDrawdownPercent: 35,
    maxDailyLoss: new Decimal(20000),
    maxTradeLoss: new Decimal(15000),
    maxLeverage: 75,
    recommendedLeverage: 30,
    defaultStopLossPercent: 12,
    trailingStopPercent: 5,
    minLiquidityUsd: new Decimal(7500000),
    maxSlippageBps: 35,
    avoidNewsEvents: false,
    newsBlackoutMinutes: 0,
    requireMtfConfirmation: false,
    mtfTimeframes: ['1w', '1M'],
    mtfAlignmentThreshold: 0.5,
  },
  '1w': {
    timeframe: '1w',
    maxPositionSize: new Decimal(500000),
    maxPositionPercent: 75,
    maxDrawdownPercent: 40,
    maxDailyLoss: new Decimal(30000),
    maxTradeLoss: new Decimal(25000),
    maxLeverage: 100,
    recommendedLeverage: 40,
    defaultStopLossPercent: 15,
    trailingStopPercent: 6,
    minLiquidityUsd: new Decimal(10000000),
    maxSlippageBps: 40,
    avoidNewsEvents: false,
    newsBlackoutMinutes: 0,
    requireMtfConfirmation: false,
    mtfTimeframes: ['1M'],
    mtfAlignmentThreshold: 0.45,
  },
  '1M': {
    timeframe: '1M',
    maxPositionSize: new Decimal(1000000),
    maxPositionPercent: 100,
    maxDrawdownPercent: 50,
    maxDailyLoss: new Decimal(50000),
    maxTradeLoss: new Decimal(40000),
    maxLeverage: 125,
    recommendedLeverage: 50,
    defaultStopLossPercent: 20,
    trailingStopPercent: 8,
    minLiquidityUsd: new Decimal(20000000),
    maxSlippageBps: 50,
    avoidNewsEvents: false,
    newsBlackoutMinutes: 0,
    requireMtfConfirmation: false,
    mtfTimeframes: [],
    mtfAlignmentThreshold: 0.4,
  },
};

// =============================================================================
// TIMEFRAME RISK MANAGER CLASS
// =============================================================================

/**
 * Timeframe-specific risk management system.
 * Validates trades against timeframe-specific rules and tracks risk state.
 * 
 * @example
 * ```typescript
 * const riskManager = new TimeframeRiskManager();
 * 
 * // Validate a trade
 * const result = riskManager.validateTrade({
 *   timeframe: '5m',
 *   symbol: 'BTCUSDT',
 *   side: 'BUY',
 *   size: new Decimal(0.1),
 *   price: new Decimal(50000),
 *   leverage: 5,
 *   currentPortfolio: portfolioSnapshot,
 * });
 * 
 * if (result.allowed) {
 *   // Execute trade
 * } else {
 *   console.log('Trade rejected:', result.errors);
 * }
 * ```
 */
export class TimeframeRiskManager {
  private config: Map<Timeframe, TimeframeRiskConfig>;
  private currentRisk: Map<Timeframe, CurrentRiskState>;
  private customConfigs: Partial<Record<Timeframe, Partial<TimeframeRiskConfig>>>;

  /**
   * Creates a new TimeframeRiskManager instance.
   * 
   * @param customConfigs - Optional custom configurations to override defaults
   */
  constructor(customConfigs?: Partial<Record<Timeframe, Partial<TimeframeRiskConfig>>>) {
    this.config = new Map();
    this.currentRisk = new Map();
    this.customConfigs = customConfigs ?? {};

    // Initialize with defaults merged with custom configs
    this.initializeConfigs();
  }

  /**
   * Initialize configurations by merging defaults with custom overrides.
   */
  private initializeConfigs(): void {
    const timeframes = Object.keys(TIMEFRAME_RISK_DEFAULTS) as Timeframe[];
    
    for (const tf of timeframes) {
      const defaultConfig = TIMEFRAME_RISK_DEFAULTS[tf];
      const customConfig = this.customConfigs[tf];
      
      if (customConfig) {
        // Merge custom config with defaults
        this.config.set(tf, {
          ...defaultConfig,
          ...customConfig,
          // Ensure Decimal values are properly merged
          maxPositionSize: customConfig.maxPositionSize ?? defaultConfig.maxPositionSize,
          maxDailyLoss: customConfig.maxDailyLoss ?? defaultConfig.maxDailyLoss,
          maxTradeLoss: customConfig.maxTradeLoss ?? defaultConfig.maxTradeLoss,
          minLiquidityUsd: customConfig.minLiquidityUsd ?? defaultConfig.minLiquidityUsd,
        });
      } else {
        this.config.set(tf, defaultConfig);
      }

      // Initialize risk state
      this.currentRisk.set(tf, {
        currentDrawdown: new Decimal(0),
        dailyPnL: new Decimal(0),
        openPositions: 0,
        totalExposure: new Decimal(0),
        lastUpdate: Date.now(),
        riskScore: 0,
        isBlocked: false,
      });
    }
  }

  /**
   * Gets the risk configuration for a specific timeframe.
   * 
   * @param timeframe - The timeframe to get config for
   * @returns The risk configuration
   */
  getConfig(timeframe: Timeframe): TimeframeRiskConfig {
    const config = this.config.get(timeframe);
    if (!config) {
      throw new Error(`No configuration found for timeframe: ${timeframe}`);
    }
    return config;
  }

  /**
   * Updates the risk configuration for a specific timeframe.
   * 
   * @param timeframe - The timeframe to update
   * @param updates - Partial configuration updates
   */
  updateConfig(timeframe: Timeframe, updates: Partial<TimeframeRiskConfig>): void {
    const currentConfig = this.getConfig(timeframe);
    this.config.set(timeframe, {
      ...currentConfig,
      ...updates,
    });
  }

  /**
   * Validates a trade request against timeframe-specific rules.
   * 
   * @param request - The trade validation request
   * @returns Validation result with allowed status, warnings, errors, and adjustments
   */
  validateTrade(request: TradeValidationRequest): TradeValidationResult {
    const { timeframe, symbol, side, size, price, leverage, currentPortfolio } = request;
    const config = this.getConfig(timeframe);
    const riskState = this.currentRisk.get(timeframe);
    
    const errors: string[] = [];
    const warnings: string[] = [];
    let adjustedSize: Decimal | undefined;
    let riskScore = 0;

    // Calculate position value
    const positionValue = size.times(price);

    // -------------------------------------------------------------------------
    // Check 1: Maximum Position Size
    // -------------------------------------------------------------------------
    if (positionValue.gt(config.maxPositionSize)) {
      const maxAllowed = config.maxPositionSize.div(price);
      errors.push(
        `Position size ${positionValue.toFixed(2)} USD exceeds maximum ${config.maxPositionSize.toFixed(2)} USD for ${timeframe}`
      );
      adjustedSize = maxAllowed;
    }

    // -------------------------------------------------------------------------
    // Check 2: Maximum Position Percent of Portfolio
    // -------------------------------------------------------------------------
    const positionPercent = positionValue.div(currentPortfolio.totalValue).times(100).toNumber();
    if (positionPercent > config.maxPositionPercent) {
      const maxAllowed = currentPortfolio.totalValue
        .times(config.maxPositionPercent)
        .div(100)
        .div(price);
      
      if (!adjustedSize || maxAllowed.lt(adjustedSize)) {
        adjustedSize = maxAllowed;
      }
      warnings.push(
        `Position size ${positionPercent.toFixed(2)}% of portfolio exceeds recommended ${config.maxPositionPercent}% for ${timeframe}`
      );
    }

    // -------------------------------------------------------------------------
    // Check 3: Maximum Leverage
    // -------------------------------------------------------------------------
    if (leverage > config.maxLeverage) {
      errors.push(
        `Leverage ${leverage}x exceeds maximum ${config.maxLeverage}x for ${timeframe}`
      );
    } else if (leverage > config.recommendedLeverage) {
      warnings.push(
        `Leverage ${leverage}x exceeds recommended ${config.recommendedLeverage}x for ${timeframe}`
      );
      riskScore += 10;
    }

    // -------------------------------------------------------------------------
    // Check 4: Daily Loss Limit
    // -------------------------------------------------------------------------
    if (riskState && currentPortfolio.realizedPnLToday.plus(riskState.dailyPnL).lt(config.maxDailyLoss.negated())) {
      errors.push(
        `Daily loss limit of ${config.maxDailyLoss.toFixed(2)} USD reached for ${timeframe}`
      );
    }

    // -------------------------------------------------------------------------
    // Check 5: Maximum Trade Loss
    // -------------------------------------------------------------------------
    const potentialLoss = positionValue.times(leverage).times(config.defaultStopLossPercent).div(100);
    if (potentialLoss.gt(config.maxTradeLoss)) {
      warnings.push(
        `Potential trade loss ${potentialLoss.toFixed(2)} USD exceeds recommended ${config.maxTradeLoss.toFixed(2)} USD for ${timeframe}`
      );
      riskScore += 15;
    }

    // -------------------------------------------------------------------------
    // Check 6: Maximum Drawdown
    // -------------------------------------------------------------------------
    if (riskState && riskState.currentDrawdown.toNumber() >= config.maxDrawdownPercent) {
      errors.push(
        `Maximum drawdown ${config.maxDrawdownPercent}% reached for ${timeframe}`
      );
    }

    // -------------------------------------------------------------------------
    // Check 7: Risk Score Calculation
    // -------------------------------------------------------------------------
    riskScore += this.calculateTradeRiskScore(timeframe, positionValue, leverage, currentPortfolio);

    // -------------------------------------------------------------------------
    // Check 8: News Blackout
    // -------------------------------------------------------------------------
    // This would need to be integrated with a news service
    // For now, we just note it in the validation

    // -------------------------------------------------------------------------
    // Determine if trade is allowed
    // -------------------------------------------------------------------------
    const allowed = errors.length === 0;

    // Calculate recommended stop loss
    const recommendedStopLoss = this.getStopLossLevels(timeframe, price, side === 'BUY' ? 'LONG' : 'SHORT');

    return {
      allowed,
      warnings,
      errors,
      adjustedSize,
      riskScore,
      recommendedStopLoss: recommendedStopLoss.recommendedStop,
    };
  }

  /**
   * Gets the maximum position size for a timeframe based on portfolio value.
   * 
   * @param timeframe - The timeframe to check
   * @param portfolioValue - Current portfolio value
   * @returns Maximum position size in quote currency (USD)
   */
  getMaxPositionSize(timeframe: Timeframe, portfolioValue: Decimal): Decimal {
    const config = this.getConfig(timeframe);
    
    // Take the minimum of absolute max and percentage-based max
    const percentBased = portfolioValue.times(config.maxPositionPercent).div(100);
    
    return Decimal.min(config.maxPositionSize, percentBased);
  }

  /**
   * Calculates stop loss levels for a position.
   * 
   * @param timeframe - The timeframe for the position
   * @param entryPrice - Entry price
   * @param side - Position side (LONG or SHORT)
   * @returns Stop loss levels
   */
  getStopLossLevels(timeframe: Timeframe, entryPrice: Decimal, side: 'LONG' | 'SHORT'): StopLossLevels {
    const config = this.getConfig(timeframe);
    const slPercent = config.defaultStopLossPercent;
    const trailPercent = config.trailingStopPercent;

    if (side === 'LONG') {
      // For longs, stop loss is below entry
      const hardStop = entryPrice.times(1 - slPercent / 100);
      const trailingStop = entryPrice.times(1 - trailPercent / 100);
      
      return {
        hardStop,
        trailingStop,
        recommendedStop: hardStop,
        stopLossPercent: slPercent,
      };
    } else {
      // For shorts, stop loss is above entry
      const hardStop = entryPrice.times(1 + slPercent / 100);
      const trailingStop = entryPrice.times(1 + trailPercent / 100);
      
      return {
        hardStop,
        trailingStop,
        recommendedStop: hardStop,
        stopLossPercent: slPercent,
      };
    }
  }

  /**
   * Checks if a news blackout is active for the given timeframe.
   * 
   * @param timeframe - The timeframe to check
   * @param newsEvents - List of news events
   * @returns Whether trading should be blocked due to news
   */
  isNewsBlackoutActive(timeframe: Timeframe, newsEvents: NewsEvent[]): boolean {
    const config = this.getConfig(timeframe);
    
    if (!config.avoidNewsEvents || config.newsBlackoutMinutes === 0) {
      return false;
    }

    const now = Date.now();
    const blackoutMs = config.newsBlackoutMinutes * 60 * 1000;

    for (const event of newsEvents) {
      // Check if event is within blackout window
      const eventTime = event.scheduledTime;
      const timeDiff = Math.abs(now - eventTime);

      if (timeDiff <= blackoutMs && (event.impact === 'HIGH' || event.impact === 'EXTREME')) {
        return true;
      }

      // Check post-event blackout for released events
      if (event.isReleased && event.actualTime) {
        const postEventDiff = now - event.actualTime;
        if (postEventDiff <= blackoutMs) {
          return true;
        }
      }
    }

    return false;
  }

  /**
   * Gets MTF (Multi-Timeframe) requirements for a timeframe.
   * 
   * @param timeframe - The timeframe to check
   * @returns MTF requirements including required status and timeframes
   */
  getMTFRequirements(timeframe: Timeframe): MTFRequirements {
    const config = this.getConfig(timeframe);
    
    return {
      required: config.requireMtfConfirmation,
      timeframes: config.mtfTimeframes,
      threshold: config.mtfAlignmentThreshold,
    };
  }

  /**
   * Calculates a risk score (0-100) for a position on a given timeframe.
   * 
   * @param timeframe - The timeframe for the position
   * @param position - Position information
   * @param portfolio - Portfolio snapshot
   * @returns Risk score from 0 (lowest risk) to 100 (highest risk)
   */
  calculateRiskScore(
    timeframe: Timeframe,
    position: PositionInfo,
    portfolio: PortfolioSnapshot
  ): number {
    const config = this.getConfig(timeframe);
    let score = 0;

    // Position size risk (0-25 points)
    const positionPercent = position.value.div(portfolio.totalValue).times(100).toNumber();
    const sizeRisk = Math.min(25, (positionPercent / config.maxPositionPercent) * 25);
    score += sizeRisk;

    // Leverage risk (0-25 points)
    const leverageRisk = Math.min(25, (position.leverage / config.maxLeverage) * 25);
    score += leverageRisk;

    // Drawdown risk (0-25 points)
    const drawdownRisk = Math.min(25, (portfolio.currentDrawdown.div(portfolio.peakValue).times(100).toNumber() / config.maxDrawdownPercent) * 25);
    score += drawdownRisk;

    // Daily PnL risk (0-25 points)
    const dailyLoss = portfolio.realizedPnLToday.negated();
    const pnlRisk = Math.min(25, (dailyLoss.div(config.maxDailyLoss).toNumber()) * 25);
    score += pnlRisk;

    return Math.min(100, Math.round(score));
  }

  /**
   * Calculates risk score for a potential trade.
   */
  private calculateTradeRiskScore(
    timeframe: Timeframe,
    positionValue: Decimal,
    leverage: number,
    portfolio: PortfolioSnapshot
  ): number {
    const config = this.getConfig(timeframe);
    let score = 0;

    // Position size contribution
    const maxSize = this.getMaxPositionSize(timeframe, portfolio.totalValue);
    const sizeRatio = positionValue.div(maxSize).toNumber();
    score += Math.min(25, sizeRatio * 25);

    // Leverage contribution
    const leverageRatio = leverage / config.maxLeverage;
    score += Math.min(25, leverageRatio * 25);

    // Existing exposure contribution
    const exposureRatio = portfolio.totalExposure.div(portfolio.totalValue).toNumber();
    score += Math.min(25, exposureRatio * 25);

    // Drawdown contribution
    const drawdownRatio = portfolio.currentDrawdown.div(portfolio.peakValue).times(100).toNumber() / config.maxDrawdownPercent;
    score += Math.min(25, drawdownRatio * 25);

    return Math.min(100, Math.round(score));
  }

  /**
   * Updates the risk state for a timeframe.
   * 
   * @param timeframe - The timeframe to update
   * @param updates - Partial state updates
   */
  updateRiskState(timeframe: Timeframe, updates: Partial<CurrentRiskState>): void {
    const currentState = this.currentRisk.get(timeframe);
    if (currentState) {
      this.currentRisk.set(timeframe, {
        ...currentState,
        ...updates,
        lastUpdate: Date.now(),
      });
    }
  }

  /**
   * Gets the current risk state for a timeframe.
   * 
   * @param timeframe - The timeframe to get state for
   * @returns Current risk state or undefined
   */
  getRiskState(timeframe: Timeframe): CurrentRiskState | undefined {
    return this.currentRisk.get(timeframe);
  }

  /**
   * Checks if trading is allowed for a timeframe based on trading hours.
   * 
   * @param timeframe - The timeframe to check
   * @param currentHour - Current hour in UTC (0-23)
   * @returns Whether trading is allowed
   */
  isWithinTradingHours(timeframe: Timeframe, currentHour?: number): boolean {
    const config = this.getConfig(timeframe);
    
    if (!config.tradingHours) {
      return true; // No restrictions
    }

    const hour = currentHour ?? new Date().getUTCHours();
    const { start, end } = config.tradingHours;

    if (start <= end) {
      return hour >= start && hour < end;
    } else {
      // Handles overnight trading hours (e.g., 22:00 - 04:00)
      return hour >= start || hour < end;
    }
  }

  /**
   * Validates that MTF timeframes are properly configured.
   * 
   * @param timeframe - The main timeframe
   * @returns Whether MTF configuration is valid
   */
  validateMTFConfig(timeframe: Timeframe): { valid: boolean; errors: string[] } {
    const config = this.getConfig(timeframe);
    const errors: string[] = [];

    for (const mtfTf of config.mtfTimeframes) {
      // MTF timeframes should be higher than the main timeframe
      if (!isHigherTimeframe(mtfTf, timeframe)) {
        errors.push(`MTF timeframe ${mtfTf} must be higher than main timeframe ${timeframe}`);
      }

      // MTF alignment threshold should be valid
      if (config.mtfAlignmentThreshold < 0 || config.mtfAlignmentThreshold > 1) {
        errors.push(`MTF alignment threshold must be between 0 and 1, got ${config.mtfAlignmentThreshold}`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Gets recommended position size based on risk parameters.
   * 
   * @param timeframe - The timeframe for trading
   * @param portfolio - Current portfolio snapshot
   * @param riskTolerance - Risk tolerance multiplier (0-1)
   * @returns Recommended position size in quote currency
   */
  getRecommendedPositionSize(
    timeframe: Timeframe,
    portfolio: PortfolioSnapshot,
    riskTolerance: number = 0.5
  ): Decimal {
    const config = this.getConfig(timeframe);
    const maxSize = this.getMaxPositionSize(timeframe, portfolio.totalValue);
    
    // Adjust for current drawdown
    const drawdownFactor = Math.max(0.1, 1 - (portfolio.currentDrawdown.div(portfolio.peakValue).toNumber()));
    
    // Adjust for daily PnL
    const dailyPnLFactor = config.maxDailyLoss.gt(0)
      ? Math.max(0.1, 1 - (portfolio.realizedPnLToday.negated().div(config.maxDailyLoss).toNumber()))
      : 1;

    // Apply risk tolerance and adjustments
    return maxSize
      .times(riskTolerance)
      .times(drawdownFactor)
      .times(dailyPnLFactor);
  }

  /**
   * Resets daily risk state (should be called at market open or midnight UTC).
   */
  resetDailyRiskState(): void {
    for (const [tf] of this.currentRisk) {
      const state = this.currentRisk.get(tf);
      if (state) {
        this.currentRisk.set(tf, {
          ...state,
          dailyPnL: new Decimal(0),
          lastUpdate: Date.now(),
        });
      }
    }
  }
}

// =============================================================================
// SINGLETON INSTANCE
// =============================================================================

let defaultManager: TimeframeRiskManager | null = null;

/**
 * Gets the default TimeframeRiskManager instance.
 * Creates one if it doesn't exist.
 * 
 * @param customConfigs - Optional custom configurations (only used on first call)
 * @returns The default TimeframeRiskManager instance
 */
export function getTimeframeRiskManager(
  customConfigs?: Partial<Record<Timeframe, Partial<TimeframeRiskConfig>>>
): TimeframeRiskManager {
  if (!defaultManager) {
    defaultManager = new TimeframeRiskManager(customConfigs);
  }
  return defaultManager;
}

/**
 * Resets the default manager (useful for testing).
 */
export function resetTimeframeRiskManager(): void {
  defaultManager = null;
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Quickly validates if a trade is within basic timeframe limits.
 * Useful for pre-filtering before full validation.
 * 
 * @param timeframe - The timeframe for the trade
 * @param positionValue - Position value in USD
 * @param leverage - Requested leverage
 * @returns Whether the trade passes basic checks
 */
export function quickValidateTrade(
  timeframe: Timeframe,
  positionValue: number,
  leverage: number
): boolean {
  const config = TIMEFRAME_RISK_DEFAULTS[timeframe];
  if (!config) return false;

  return (
    positionValue <= config.maxPositionSize.toNumber() &&
    leverage <= config.maxLeverage
  );
}

/**
 * Gets a summary of risk limits for a timeframe.
 * Useful for display purposes.
 * 
 * @param timeframe - The timeframe to summarize
 * @returns Human-readable risk summary
 */
export function getTimeframeRiskSummary(timeframe: Timeframe): string {
  const config = TIMEFRAME_RISK_DEFAULTS[timeframe];
  if (!config) return `No configuration for ${timeframe}`;

  return [
    `${timeframe}:`,
    `  Max Position: $${config.maxPositionSize.toFixed(0)}`,
    `  Max Leverage: ${config.maxLeverage}x`,
    `  Recommended Leverage: ${config.recommendedLeverage}x`,
    `  Default Stop: ${config.defaultStopLossPercent}%`,
    `  Max Drawdown: ${config.maxDrawdownPercent}%`,
    `  MTF Required: ${config.requireMtfConfirmation ? 'Yes' : 'No'}`,
  ].join('\n');
}
