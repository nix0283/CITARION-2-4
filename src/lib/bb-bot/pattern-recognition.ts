/**
 * BB Bot Pattern Recognition
 * 
 * Detects common Bollinger Bands trading patterns for enhanced signal generation.
 * 
 * Patterns Detected:
 * - SQUEEZE: Low volatility period, potential breakout ahead
 * - BREAKOUT: Price breaking out of bands with momentum
 * - WALK: Price "walking the band" in a strong trend
 * - REVERSAL: Price reversing from band extremes
 * - DIVERGENCE: Price-oscillator divergence at band extremes
 * 
 * @created 2025-01 - Task 1-c
 */

import type { Candle } from '@/lib/common-types';

// ==================== TYPES ====================

/**
 * Types of BB patterns that can be detected
 */
export type BBPatternType = 'SQUEEZE' | 'BREAKOUT' | 'WALK' | 'REVERSAL' | 'DIVERGENCE';

/**
 * Detected BB pattern with details
 */
export interface BBPattern {
  /** Type of pattern detected */
  type: BBPatternType;
  /** Confidence level of the pattern (0-100) */
  confidence: number;
  /** Direction bias of the pattern */
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  /** Price at pattern detection */
  price: number;
  /** Timestamp of detection */
  timestamp: number;
  /** Additional pattern-specific metadata */
  metadata?: {
    /** Bandwidth at detection */
    bandwidth?: number;
    /** %B value at detection */
    percentB?: number;
    /** Duration of pattern in candles */
    duration?: number;
    /** Strength multiplier */
    strength?: number;
    /** Additional info */
    details?: string;
  };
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
  /** %B indicator (price position within bands, normalized 0-1) */
  percentB: number;
}

/**
 * Configuration for pattern recognition
 */
export interface PatternRecognitionConfig {
  /** Minimum confidence threshold to report patterns */
  minConfidence: number;
  /** Lookback period for pattern detection */
  lookbackPeriod: number;
  /** Squeeze threshold (bandwidth percentile) */
  squeezeThreshold: number;
  /** Minimum candles for walk pattern */
  walkMinCandles: number;
  /** Enable divergence detection */
  enableDivergence: boolean;
}

// ==================== BB PATTERN RECOGNIZER ====================

/**
 * Pattern recognizer for Bollinger Bands.
 * 
 * Analyzes price action relative to BB bands to detect trading patterns.
 * Maintains pattern history for analysis and signal confirmation.
 * 
 * @example
 * ```typescript
 * const recognizer = new BBPatternRecognizer();
 * const patterns = recognizer.detectPatterns(candles, bbValues);
 * 
 * for (const pattern of patterns) {
 *   if (pattern.confidence >= 70) {
 *     console.log(`Detected ${pattern.type} with ${pattern.confidence}% confidence`);
 *   }
 * }
 * ```
 */
export class BBPatternRecognizer {
  /** Configuration */
  private config: PatternRecognitionConfig;
  
  /** Pattern history for analysis */
  private patternHistory: BBPattern[] = [];
  
  /** Maximum patterns to keep in history */
  private readonly maxHistoryLength = 100;

  /** Default configuration */
  private static readonly DEFAULT_CONFIG: PatternRecognitionConfig = {
    minConfidence: 50,
    lookbackPeriod: 20,
    squeezeThreshold: 0.15,
    walkMinCandles: 3,
    enableDivergence: true,
  };

  constructor(config: Partial<PatternRecognitionConfig> = {}) {
    this.config = { ...BBPatternRecognizer.DEFAULT_CONFIG, ...config };
  }

  /**
   * Detect all BB patterns in the provided data.
   * 
   * @param candles - Array of candle data
   * @param bbValues - Array of corresponding BB values
   * @returns Array of detected patterns (may be empty)
   */
  detectPatterns(candles: Candle[], bbValues: BBValues[]): BBPattern[] {
    if (candles.length < 5 || bbValues.length < 5) {
      return [];
    }

    const patterns: BBPattern[] = [];
    const lastCandle = candles[candles.length - 1];
    const lastBB = bbValues[bbValues.length - 1];

    // Detect Squeeze
    if (this.isSqueeze(bbValues)) {
      patterns.push(this.createPattern(
        'SQUEEZE',
        'NEUTRAL',
        this.calculateSqueezeConfidence(bbValues),
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          duration: this.calculateSqueezeDuration(bbValues),
          details: 'Low volatility consolidation, potential breakout imminent',
        }
      ));
    }

    // Detect Breakout
    const breakoutPattern = this.isBreakout(candles, bbValues);
    if (breakoutPattern) {
      patterns.push(breakoutPattern);
    }

    // Detect Walk (trending along bands)
    const walkPattern = this.isWalk(candles, bbValues);
    if (walkPattern) {
      patterns.push(walkPattern);
    }

    // Detect Reversal
    const reversalPattern = this.isReversal(candles, bbValues);
    if (reversalPattern) {
      patterns.push(reversalPattern);
    }

    // Detect Divergence
    if (this.config.enableDivergence) {
      const divergencePattern = this.detectDivergence(candles, bbValues);
      if (divergencePattern) {
        patterns.push(divergencePattern);
      }
    }

    // Filter by minimum confidence
    const filteredPatterns = patterns.filter(p => p.confidence >= this.config.minConfidence);

    // Add to history
    for (const pattern of filteredPatterns) {
      this.addToHistory(pattern);
    }

    return filteredPatterns;
  }

  /**
   * Check if current market is in a squeeze pattern.
   * 
   * Squeeze: Bandwidth is at or near historical lows, indicating
   * consolidation and potential for a strong directional move.
   */
  private isSqueeze(bbValues: BBValues[]): boolean {
    const lookback = Math.min(this.config.lookbackPeriod, bbValues.length);
    const recentBB = bbValues.slice(-lookback);
    
    // Calculate bandwidth percentile
    const bandwidths = recentBB.map(bb => bb.bandwidth);
    const currentBandwidth = bandwidths[bandwidths.length - 1];
    
    // Count how many bandwidths are higher than current
    const higherCount = bandwidths.filter(b => b > currentBandwidth).length;
    const percentile = higherCount / (bandwidths.length - 1);
    
    return percentile <= this.config.squeezeThreshold;
  }

  /**
   * Calculate confidence for squeeze pattern.
   */
  private calculateSqueezeConfidence(bbValues: BBValues[]): number {
    const lookback = Math.min(this.config.lookbackPeriod, bbValues.length);
    const bandwidths = bbValues.slice(-lookback).map(bb => bb.bandwidth);
    const currentBandwidth = bandwidths[bandwidths.length - 1];
    
    // Lower bandwidth = higher confidence
    const minBandwidth = Math.min(...bandwidths);
    const maxBandwidth = Math.max(...bandwidths);
    const bandwidthRange = maxBandwidth - minBandwidth;
    
    if (bandwidthRange === 0) return 80;
    
    // Confidence based on how close current is to minimum
    const normalizedPosition = (currentBandwidth - minBandwidth) / bandwidthRange;
    return Math.round((1 - normalizedPosition) * 80 + 20);
  }

  /**
   * Calculate squeeze duration in candles.
   */
  private calculateSqueezeDuration(bbValues: BBValues[]): number {
    const avgBandwidth = bbValues.slice(-this.config.lookbackPeriod)
      .reduce((sum, bb) => sum + bb.bandwidth, 0) / this.config.lookbackPeriod;
    
    let duration = 0;
    for (let i = bbValues.length - 1; i >= 0; i--) {
      if (bbValues[i].bandwidth <= avgBandwidth) {
        duration++;
      } else {
        break;
      }
    }
    return duration;
  }

  /**
   * Check for breakout pattern.
   * 
   * Breakout: Price breaks above upper band or below lower band
   * with increased momentum.
   */
  private isBreakout(candles: Candle[], bbValues: BBValues[]): BBPattern | null {
    const lastCandle = candles[candles.length - 1];
    const lastBB = bbValues[bbValues.length - 1];
    const prevCandle = candles[candles.length - 2];
    const prevBB = bbValues[bbValues.length - 2];

    // Bullish breakout: price closes above upper band
    if (lastCandle.close > lastBB.upper && prevCandle.close <= prevBB.upper) {
      const momentum = this.calculateMomentum(candles, 5);
      const confidence = Math.min(90, 60 + momentum * 3);
      
      return this.createPattern(
        'BREAKOUT',
        'BULLISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          strength: momentum,
          details: 'Price broke above upper band with momentum',
        }
      );
    }

    // Bearish breakout: price closes below lower band
    if (lastCandle.close < lastBB.lower && prevCandle.close >= prevBB.lower) {
      const momentum = this.calculateMomentum(candles, 5);
      const confidence = Math.min(90, 60 + momentum * 3);
      
      return this.createPattern(
        'BREAKOUT',
        'BEARISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          strength: momentum,
          details: 'Price broke below lower band with momentum',
        }
      );
    }

    return null;
  }

  /**
   * Check for walk pattern (price walking along bands).
   * 
   * Walk: Price stays near upper/lower band for multiple candles,
   * indicating a strong trending move.
   */
  private isWalk(candles: Candle[], bbValues: BBValues[]): BBPattern | null {
    const minCandles = this.config.walkMinCandles;
    if (candles.length < minCandles + 1) return null;

    const lastCandle = candles[candles.length - 1];
    const lastBB = bbValues[bbValues.length - 1];

    // Check for upper band walk (bullish)
    let upperWalkCount = 0;
    let lowerWalkCount = 0;

    for (let i = bbValues.length - 1; i >= Math.max(0, bbValues.length - 10); i--) {
      const bb = bbValues[i];
      const candle = candles[candles.length - (bbValues.length - i)];
      
      // Upper band walk: price stays in upper 25% of band range
      if (bb.percentB >= 0.75) {
        upperWalkCount++;
      } else {
        break;
      }
    }

    for (let i = bbValues.length - 1; i >= Math.max(0, bbValues.length - 10); i--) {
      const bb = bbValues[i];
      
      // Lower band walk: price stays in lower 25% of band range
      if (bb.percentB <= 0.25) {
        lowerWalkCount++;
      } else {
        break;
      }
    }

    // Bullish walk
    if (upperWalkCount >= minCandles) {
      const confidence = Math.min(95, 50 + upperWalkCount * 8);
      return this.createPattern(
        'WALK',
        'BULLISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          duration: upperWalkCount,
          strength: upperWalkCount / 10,
          details: `Price walking upper band for ${upperWalkCount} candles`,
        }
      );
    }

    // Bearish walk
    if (lowerWalkCount >= minCandles) {
      const confidence = Math.min(95, 50 + lowerWalkCount * 8);
      return this.createPattern(
        'WALK',
        'BEARISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          duration: lowerWalkCount,
          strength: lowerWalkCount / 10,
          details: `Price walking lower band for ${lowerWalkCount} candles`,
        }
      );
    }

    return null;
  }

  /**
   * Check for reversal pattern.
   * 
   * Reversal: Price was at band extreme and is now moving back
   * toward the middle band.
   */
  private isReversal(candles: Candle[], bbValues: BBValues[]): BBPattern | null {
    if (candles.length < 3) return null;

    const lastCandle = candles[candles.length - 1];
    const lastBB = bbValues[bbValues.length - 1];
    const prevCandle = candles[candles.length - 2];
    const prevBB = bbValues[bbValues.length - 2];
    const prev2Candle = candles[candles.length - 3];
    const prev2BB = bbValues[bbValues.length - 3];

    // Bullish reversal: was at lower band, now moving up
    if (
      prev2BB.percentB <= 0.1 && // Was in extreme oversold
      lastBB.percentB > prevBB.percentB && // %B is rising
      lastCandle.close > prevCandle.close // Price is rising
    ) {
      const confidence = Math.round(50 + (0.1 - prev2BB.percentB) * 200);
      return this.createPattern(
        'REVERSAL',
        'BULLISH',
        Math.min(85, confidence),
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          details: 'Reversal from lower band extreme',
        }
      );
    }

    // Bearish reversal: was at upper band, now moving down
    if (
      prev2BB.percentB >= 0.9 && // Was in extreme overbought
      lastBB.percentB < prevBB.percentB && // %B is falling
      lastCandle.close < prevCandle.close // Price is falling
    ) {
      const confidence = Math.round(50 + (prev2BB.percentB - 0.9) * 200);
      return this.createPattern(
        'REVERSAL',
        'BEARISH',
        Math.min(85, confidence),
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          details: 'Reversal from upper band extreme',
        }
      );
    }

    return null;
  }

  /**
   * Detect divergence between price and BB position.
   * 
   * Divergence: Price makes new high/low but %B doesn't confirm,
   * indicating weakening momentum.
   */
  private detectDivergence(candles: Candle[], bbValues: BBValues[]): BBPattern | null {
    const lookback = Math.min(10, bbValues.length - 1);
    if (lookback < 5) return null;

    const lastCandle = candles[candles.length - 1];
    const lastBB = bbValues[bbValues.length - 1];
    
    const recentCandles = candles.slice(-lookback);
    const recentBB = bbValues.slice(-lookback);
    
    // Find price peaks and compare with %B
    const midPoint = Math.floor(lookback / 2);
    const firstHalfHighs = recentCandles.slice(0, midPoint).map(c => c.high);
    const secondHalfHighs = recentCandles.slice(midPoint).map(c => c.high);
    const firstHalfLows = recentCandles.slice(0, midPoint).map(c => c.low);
    const secondHalfLows = recentCandles.slice(midPoint).map(c => c.low);
    
    const firstHalfPercentB = recentBB.slice(0, midPoint).map(bb => bb.percentB);
    const secondHalfPercentB = recentBB.slice(midPoint).map(bb => bb.percentB);
    
    const maxHigh1 = Math.max(...firstHalfHighs);
    const maxHigh2 = Math.max(...secondHalfHighs);
    const minLow1 = Math.min(...firstHalfLows);
    const minLow2 = Math.min(...secondHalfLows);
    
    const maxPercentB1 = Math.max(...firstHalfPercentB);
    const maxPercentB2 = Math.max(...secondHalfPercentB);
    const minPercentB1 = Math.min(...firstHalfPercentB);
    const minPercentB2 = Math.min(...secondHalfPercentB);

    // Bearish divergence: price higher high, %B lower high
    if (maxHigh2 > maxHigh1 && maxPercentB2 < maxPercentB1 - 0.1) {
      const divergenceStrength = Math.abs(maxPercentB2 - maxPercentB1);
      const confidence = Math.min(80, 50 + divergenceStrength * 100);
      
      return this.createPattern(
        'DIVERGENCE',
        'BEARISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          strength: divergenceStrength,
          details: 'Bearish divergence: price higher high, %B lower high',
        }
      );
    }

    // Bullish divergence: price lower low, %B higher low
    if (minLow2 < minLow1 && minPercentB2 > minPercentB1 + 0.1) {
      const divergenceStrength = Math.abs(minPercentB2 - minPercentB1);
      const confidence = Math.min(80, 50 + divergenceStrength * 100);
      
      return this.createPattern(
        'DIVERGENCE',
        'BULLISH',
        confidence,
        lastCandle.close,
        lastCandle.timestamp,
        {
          bandwidth: lastBB.bandwidth,
          percentB: lastBB.percentB,
          strength: divergenceStrength,
          details: 'Bullish divergence: price lower low, %B higher low',
        }
      );
    }

    return null;
  }

  /**
   * Calculate price momentum (rate of change).
   */
  private calculateMomentum(candles: Candle[], period: number): number {
    if (candles.length < period + 1) return 0;
    
    const closes = candles.slice(-period - 1).map(c => c.close);
    const startPrice = closes[0];
    const endPrice = closes[closes.length - 1];
    
    if (startPrice === 0) return 0;
    
    // Return percentage change
    return ((endPrice - startPrice) / startPrice) * 100;
  }

  /**
   * Create a pattern object.
   */
  private createPattern(
    type: BBPatternType,
    direction: BBPattern['direction'],
    confidence: number,
    price: number,
    timestamp: number,
    metadata?: BBPattern['metadata']
  ): BBPattern {
    return {
      type,
      confidence: Math.round(confidence),
      direction,
      price,
      timestamp,
      metadata,
    };
  }

  /**
   * Add pattern to history.
   */
  private addToHistory(pattern: BBPattern): void {
    this.patternHistory.push(pattern);
    
    if (this.patternHistory.length > this.maxHistoryLength) {
      this.patternHistory = this.patternHistory.slice(-this.maxHistoryLength);
    }
  }

  /**
   * Get pattern history.
   */
  getPatternHistory(): BBPattern[] {
    return [...this.patternHistory];
  }

  /**
   * Clear pattern history.
   */
  clearHistory(): void {
    this.patternHistory = [];
  }

  /**
   * Update configuration.
   */
  updateConfig(config: Partial<PatternRecognitionConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get current configuration.
   */
  getConfig(): PatternRecognitionConfig {
    return { ...this.config };
  }

  /**
   * Get the most recent pattern of a specific type.
   */
  getLastPatternOfType(type: BBPatternType): BBPattern | null {
    for (let i = this.patternHistory.length - 1; i >= 0; i--) {
      if (this.patternHistory[i].type === type) {
        return this.patternHistory[i];
      }
    }
    return null;
  }

  /**
   * Get patterns within a time range.
   */
  getPatternsInRange(startTime: number, endTime: number): BBPattern[] {
    return this.patternHistory.filter(
      p => p.timestamp >= startTime && p.timestamp <= endTime
    );
  }

  /**
   * Calculate BB values from candles.
   * Utility method for calculating BB values when not provided.
   */
  static calculateBBValues(candles: Candle[], period: number, stdDev: number): BBValues[] {
    const bbValues: BBValues[] = [];
    const closes = candles.map(c => c.close);

    for (let i = period - 1; i < candles.length; i++) {
      const periodCloses = closes.slice(i - period + 1, i + 1);
      
      const middle = periodCloses.reduce((sum, val) => sum + val, 0) / period;
      
      const squaredDiffs = periodCloses.map(c => Math.pow(c - middle, 2));
      const variance = squaredDiffs.reduce((sum, val) => sum + val, 0) / period;
      const std = Math.sqrt(variance);
      
      const upper = middle + stdDev * std;
      const lower = middle - stdDev * std;
      
      const bandwidth = middle > 0 ? (upper - lower) / middle : 0;
      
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
}

export default BBPatternRecognizer;
