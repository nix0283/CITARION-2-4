/**
 * Funding Rate Simulator
 * 
 * Production-ready funding rate simulation for backtesting perpetual futures.
 * Supports historical data loading, prediction models, and position tracking.
 * 
 * PROBLEM:
 * Backtests of perpetual futures positions need to account for funding payments.
 * Without funding rate simulation, backtests will significantly overstate returns
 * for positions held across funding intervals.
 * 
 * SOLUTION:
 * Three modes of operation:
 * 1. Historical - Load actual historical funding rates
 * 2. Prediction - Predict funding rates from basis/volatility
 * 3. Hybrid - Use historical when available, predict otherwise
 * 
 * SUPPORTED EXCHANGES:
 * - Binance: 8h intervals
 * - Bybit: 8h intervals
 * - OKX: 8h intervals
 * - Bitget: 8h intervals
 * - BingX: 8h intervals
 * 
 * FUNDING RATE FORMULA:
 * Funding Payment = Position Size × Funding Rate × (8 hours / settlement interval)
 * For a position of 1 BTC at -0.01% funding rate: payment = 1 × -0.0001 = -0.0001 BTC
 * 
 * TRADE-OFFS:
 * - Historical: Most accurate but requires data
 * - Prediction: Less accurate but works for any time period
 * - Simple prediction: Fast but ignores market conditions
 * - EMA basis: Better accuracy but requires basis calculation
 * - Mean-reverting: Best for stable markets
 * 
 * BOUNDARY CONDITIONS:
 * - Missing data returns predicted rate
 * - Extreme rates are capped at configurable max
 * - Zero position returns zero payment
 */

import { randomUUID } from 'crypto';

// ==================== TYPES ====================

/**
 * Supported exchanges with funding rates
 */
export type FundingExchange = 'binance' | 'bybit' | 'okx' | 'bitget' | 'bingx';

/**
 * Funding interval
 */
export type FundingInterval = '1h' | '4h' | '8h';

/**
 * Prediction model type
 */
export type FundingPredictionModel = 'simple' | 'ema_basis' | 'mean_reverting';

/**
 * Historical funding rate record
 */
export interface FundingRateRecord {
  symbol: string;
  exchange: FundingExchange;
  timestamp: number; // ms
  rate: number; // decimal, e.g., 0.0001 = 0.01%
  interval: FundingInterval;
}

/**
 * Position for funding calculation
 */
export interface FundingPosition {
  id: string;
  symbol: string;
  exchange: FundingExchange;
  side: 'LONG' | 'SHORT';
  quantity: number;
  entryPrice: number;
  openTime: number; // ms
  leverage: number;
}

/**
 * Funding payment record
 */
export interface FundingPayment {
  id: string;
  positionId: string;
  symbol: string;
  exchange: FundingExchange;
  timestamp: number;
  rate: number;
  payment: number; // Positive = receive, Negative = pay
  positionValue: number;
  source: 'historical' | 'predicted';
}

/**
 * Simulator configuration
 */
export interface FundingRateSimulatorConfig {
  defaultInterval: FundingInterval;
  predictionModel: FundingPredictionModel;
  maxFundingRateBps: number; // Max rate in basis points (default: 500 = 5%)
  useHistoricalFirst: boolean;
  emaPeriod: number; // For EMA basis model
  meanReversionFactor: number; // For mean-reverting model
}

/**
 * Simulator statistics
 */
export interface FundingStats {
  totalPayments: number; // Net funding paid (negative) or received (positive)
  totalPaymentsLong: number;
  totalPaymentsShort: number;
  paymentCount: number;
  averageRate: number;
  maxRate: number;
  minRate: number;
  dataSourceBreakdown: {
    historical: number;
    predicted: number;
  };
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: FundingRateSimulatorConfig = {
  defaultInterval: '8h',
  predictionModel: 'ema_basis',
  maxFundingRateBps: 500,
  useHistoricalFirst: true,
  emaPeriod: 24, // 24 funding periods = 3 days at 8h
  meanReversionFactor: 0.3,
};

// Exchange funding interval mapping
const EXCHANGE_INTERVALS: Record<FundingExchange, FundingInterval> = {
  binance: '8h',
  bybit: '8h',
  okx: '8h',
  bitget: '8h',
  bingx: '8h',
};

// Funding settlement times (UTC hours)
const FUNDING_HOURS = [0, 8, 16];

// ==================== FUNDING RATE SIMULATOR ====================

/**
 * Funding Rate Simulator for backtesting
 * 
 * Thread-safety: Not thread-safe. Use external synchronization for concurrent access.
 * 
 * Usage:
 * ```typescript
 * const simulator = new FundingRateSimulator();
 * 
 * // Load historical data
 * await simulator.loadHistoricalRates('binance', 'BTCUSDT', records);
 * 
 * // Process funding during backtest
 * for (const candle of candles) {
 *   const payments = simulator.processFunding(candle.timestamp, positions);
 *   totalFunding += payments.reduce((sum, p) => sum + p.payment, 0);
 * }
 * ```
 */
export class FundingRateSimulator {
  private readonly config: FundingRateSimulatorConfig;
  
  // Historical data storage: exchange -> symbol -> timestamp -> rate
  private readonly historicalRates: Map<string, Map<string, Map<number, number>>> = new Map();
  
  // Position tracking for funding calculations
  private readonly activePositions: Map<string, FundingPosition> = new Map();
  
  // Payment history
  private readonly paymentHistory: FundingPayment[] = [];
  
  // Statistics
  private stats: FundingStats = {
    totalPayments: 0,
    totalPaymentsLong: 0,
    totalPaymentsShort: 0,
    paymentCount: 0,
    averageRate: 0,
    maxRate: 0,
    minRate: 0,
    dataSourceBreakdown: { historical: 0, predicted: 0 },
  };
  
  // Rate accumulator for average calculation
  private rateSum = 0;
  private rateCount = 0;
  
  // EMA state for prediction model
  private emaBasis: Map<string, number> = new Map();
  
  constructor(config?: Partial<FundingRateSimulatorConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  // ==================== HISTORICAL DATA MANAGEMENT ====================

  /**
   * Load historical funding rates
   */
  async loadHistoricalRates(
    exchange: FundingExchange,
    symbol: string,
    records: FundingRateRecord[]
  ): Promise<number> {
    const key = this.getStorageKey(exchange, symbol);
    
    if (!this.historicalRates.has(key)) {
      this.historicalRates.set(key, new Map());
    }
    
    const symbolMap = this.historicalRates.get(key)!;
    let loaded = 0;
    
    for (const record of records) {
      if (record.exchange !== exchange || record.symbol !== symbol) continue;
      
      const timestamp = this.normalizeToSettlementTime(record.timestamp);
      symbolMap.set(timestamp, record.rate);
      loaded++;
    }
    
    console.log(`[FundingRateSimulator] Loaded ${loaded} historical rates for ${key}`);
    return loaded;
  }

  /**
   * Get historical rate for a specific time
   */
  getHistoricalRate(
    exchange: FundingExchange,
    symbol: string,
    timestamp: number
  ): number | null {
    const key = this.getStorageKey(exchange, symbol);
    const symbolMap = this.historicalRates.get(key);
    
    if (!symbolMap) return null;
    
    const normalizedTime = this.normalizeToSettlementTime(timestamp);
    return symbolMap.get(normalatedTime) ?? null;
  }

  // ==================== RATE PREDICTION ====================

  /**
   * Predict funding rate based on market conditions
   * 
   * @param exchange - Exchange
   * @param symbol - Trading symbol
   * @param timestamp - Timestamp to predict for
   * @param spotPrice - Current spot price (optional, for basis calculation)
   * @param futuresPrice - Current futures price (optional)
   * @param volatility - Recent volatility (optional)
   */
  predictRate(
    exchange: FundingExchange,
    symbol: string,
    timestamp: number,
    spotPrice?: number,
    futuresPrice?: number,
    volatility?: number
  ): number {
    switch (this.config.predictionModel) {
      case 'simple':
        return this.predictSimple(symbol);
      case 'ema_basis':
        return this.predictEmaBasis(symbol, spotPrice, futuresPrice);
      case 'mean_reverting':
        return this.predictMeanReverting(symbol, volatility);
      default:
        return this.predictSimple(symbol);
    }
  }

  /**
   * Simple prediction: Use average historical rate
   */
  private predictSimple(symbol: string): number {
    // Typical funding rates by asset class
    const defaultRates: Record<string, number> = {
      'BTCUSDT': 0.0001, // 0.01%
      'ETHUSDT': 0.0001,
      'BNBUSDT': 0.00015,
    };
    
    // Find matching default or use generic
    for (const [key, rate] of Object.entries(defaultRates)) {
      if (symbol.startsWith(key.slice(0, 3))) {
        // Apply random variation ±50%
        const variation = 1 + (Math.random() - 0.5);
        return rate * variation;
      }
    }
    
    return 0.0001; // Default 0.01%
  }

  /**
   * EMA basis prediction: Use basis between spot and futures
   * 
   * When futures > spot (contango): Longs pay shorts (positive funding)
   * When futures < spot (backwardation): Shorts pay longs (negative funding)
   */
  private predictEmaBasis(
    symbol: string,
    spotPrice?: number,
    futuresPrice?: number
  ): number {
    if (!spotPrice || !futuresPrice) {
      return this.predictSimple(symbol);
    }
    
    // Calculate basis as percentage
    const basis = (futuresPrice - spotPrice) / spotPrice;
    
    // Update EMA
    const prevEma = this.emaBasis.get(symbol) ?? basis;
    const alpha = 2 / (this.config.emaPeriod + 1);
    const newEma = alpha * basis + (1 - alpha) * prevEma;
    this.emaBasis.set(symbol, newEma);
    
    // Convert basis to funding rate (scaled)
    // Basis over 8h annualized = basis * 3 * 365
    // Typical funding rate is ~1/1000 of annualized basis
    const predictedRate = newEma * 0.001;
    
    // Cap at maximum
    return this.capRate(predictedRate);
  }

  /**
   * Mean-reverting prediction: Rates tend to return to 0
   */
  private predictMeanReverting(symbol: string, volatility?: number): number {
    // Get recent average rate if available
    const avgRate = this.rateCount > 0 ? this.rateSum / this.rateCount : 0;
    
    // Mean reversion: predict opposite of recent trend
    const baseRate = -avgRate * this.config.meanReversionFactor;
    
    // Add volatility-based noise
    const noise = volatility ? (Math.random() - 0.5) * volatility * 0.001 : 0;
    
    return this.capRate(baseRate + noise);
  }

  /**
   * Cap rate at maximum allowed
   */
  private capRate(rate: number): number {
    const maxRate = this.config.maxFundingRateBps / 10000; // Convert bps to decimal
    return Math.max(-maxRate, Math.min(maxRate, rate));
  }

  // ==================== FUNDING PROCESSING ====================

  /**
   * Process funding payments for all active positions
   * 
   * Should be called at each funding settlement time (0:00, 8:00, 16:00 UTC)
   * 
   * @param timestamp - Current timestamp
   * @param positions - Active positions (optional, uses tracked positions if not provided)
   * @returns Array of funding payments
   */
  processFunding(
    timestamp: number,
    positions?: FundingPosition[]
  ): FundingPayment[] {
    // Check if it's a funding time
    if (!this.isFundingTime(timestamp)) {
      return [];
    }
    
    const usePositions = positions ?? Array.from(this.activePositions.values());
    const payments: FundingPayment[] = [];
    
    for (const position of usePositions) {
      const payment = this.calculatePayment(position, timestamp);
      if (payment) {
        payments.push(payment);
        this.recordPayment(payment);
      }
    }
    
    return payments;
  }

  /**
   * Calculate funding payment for a position
   */
  private calculatePayment(
    position: FundingPosition,
    timestamp: number
  ): FundingPayment | null {
    // Get rate
    let rate: number;
    let source: 'historical' | 'predicted';
    
    const historicalRate = this.getHistoricalRate(
      position.exchange,
      position.symbol,
      timestamp
    );
    
    if (historicalRate !== null && this.config.useHistoricalFirst) {
      rate = historicalRate;
      source = 'historical';
    } else {
      rate = this.predictRate(position.exchange, position.symbol, timestamp);
      source = 'predicted';
    }
    
    // Calculate payment
    const positionValue = position.quantity * position.entryPrice;
    
    // Funding payment formula:
    // For LONG: payment = position_value * funding_rate (positive rate = pay, negative = receive)
    // For SHORT: payment = position_value * (-funding_rate) (opposite)
    const directionMultiplier = position.side === 'LONG' ? 1 : -1;
    const payment = positionValue * rate * directionMultiplier;
    
    // Update statistics
    this.updateStats(rate, payment, position.side, source);
    
    return {
      id: `fp-${randomUUID()}`,
      positionId: position.id,
      symbol: position.symbol,
      exchange: position.exchange,
      timestamp,
      rate,
      payment,
      positionValue,
      source,
    };
  }

  /**
   * Record payment and update tracking
   */
  private recordPayment(payment: FundingPayment): void {
    this.paymentHistory.push(payment);
  }

  /**
   * Update statistics
   */
  private updateStats(
    rate: number,
    payment: number,
    side: 'LONG' | 'SHORT',
    source: 'historical' | 'predicted'
  ): void {
    this.stats.totalPayments += payment;
    
    if (side === 'LONG') {
      this.stats.totalPaymentsLong += payment;
    } else {
      this.stats.totalPaymentsShort += payment;
    }
    
    this.stats.paymentCount++;
    this.stats.maxRate = Math.max(this.stats.maxRate, rate);
    this.stats.minRate = Math.min(this.stats.minRate, rate);
    this.stats.dataSourceBreakdown[source]++;
    
    this.rateSum += rate;
    this.rateCount++;
    this.stats.averageRate = this.rateSum / this.rateCount;
  }

  // ==================== POSITION TRACKING ====================

  /**
   * Add a position for tracking
   */
  addPosition(position: FundingPosition): void {
    this.activePositions.set(position.id, position);
  }

  /**
   * Remove a tracked position
   */
  removePosition(positionId: string): void {
    this.activePositions.delete(positionId);
  }

  /**
   * Get all tracked positions
   */
  getTrackedPositions(): FundingPosition[] {
    return Array.from(this.activePositions.values());
  }

  // ==================== HELPERS ====================

  /**
   * Check if timestamp is at a funding settlement time
   */
  private isFundingTime(timestamp: number): boolean {
    const date = new Date(timestamp);
    const hour = date.getUTCHours();
    const minute = date.getUTCMinutes();
    const second = date.getUTCSeconds();
    
    // Funding occurs at exactly 0:00, 8:00, 16:00 UTC
    return FUNDING_HOURS.includes(hour) && minute === 0 && second === 0;
  }

  /**
   * Normalize timestamp to the nearest funding settlement time
   */
  private normalizeToSettlementTime(timestamp: number): number {
    const date = new Date(timestamp);
    const hour = date.getUTCHours();
    
    // Find nearest funding hour (round down)
    const fundingHour = Math.floor(hour / 8) * 8;
    
    date.setUTCHours(fundingHour, 0, 0, 0);
    return date.getTime();
  }

  /**
   * Get storage key for exchange/symbol pair
   */
  private getStorageKey(exchange: FundingExchange, symbol: string): string {
    return `${exchange}:${symbol}`;
  }

  // ==================== STATISTICS ====================

  /**
   * Get current statistics
   */
  getStats(): FundingStats {
    return { ...this.stats };
  }

  /**
   * Get payment history
   */
  getPaymentHistory(): FundingPayment[] {
    return [...this.paymentHistory];
  }

  /**
   * Get payments for a specific position
   */
  getPositionPayments(positionId: string): FundingPayment[] {
    return this.paymentHistory.filter(p => p.positionId === positionId);
  }

  /**
   * Calculate total funding paid/received for a position
   */
  getPositionFundingTotal(positionId: string): number {
    return this.getPositionPayments(positionId)
      .reduce((sum, p) => sum + p.payment, 0);
  }

  /**
   * Reset all state
   */
  reset(): void {
    this.historicalRates.clear();
    this.activePositions.clear();
    this.paymentHistory.length = 0;
    this.emaBasis.clear();
    this.rateSum = 0;
    this.rateCount = 0;
    this.stats = {
      totalPayments: 0,
      totalPaymentsLong: 0,
      totalPaymentsShort: 0,
      paymentCount: 0,
      averageRate: 0,
      maxRate: 0,
      minRate: 0,
      dataSourceBreakdown: { historical: 0, predicted: 0 },
    };
  }
}

// ==================== EXPORTS ====================

export default FundingRateSimulator;
