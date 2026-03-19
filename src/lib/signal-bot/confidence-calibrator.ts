/**
 * Signal Confidence Calibrator
 * 
 * Production-ready confidence calibration for trading signals.
 * Implements reliability calibration to ensure predicted confidence matches actual success rates.
 * 
 * Features:
 * - Reliability diagram calibration
 * - Over/under confidence detection
 * - Platt scaling for probability calibration
 * - Bin-based calibration analysis
 * - Confidence adjustment recommendations
 * 
 * @created 2025-01 - Task 1-d
 */

import type { Signal } from './performance-tracker';

// ============================================================================
// TYPES
// ============================================================================

/**
 * Calibration data point
 */
export interface CalibrationData {
  /** Signal identifier */
  signalId: string;
  /** Original confidence (0-100) */
  confidence: number;
  /** Whether the signal was successful */
  success: boolean;
  /** Timestamp of the calibration data */
  timestamp: number;
  /** Optional: Source of the signal */
  source?: string;
}

/**
 * Calibration bin for analysis
 */
export interface CalibrationBin {
  /** Confidence range [min, max] */
  range: [number, number];
  /** Expected success rate based on confidence */
  expectedRate: number;
  /** Actual observed success rate */
  actualRate: number;
  /** Number of samples in this bin */
  count: number;
  /** Calibration error for this bin */
  error: number;
}

/**
 * Calibration report with analysis
 */
export interface CalibrationReport {
  /** Total samples in calibration */
  totalSamples: number;
  /** Whether model is over-confident */
  overConfident: boolean;
  /** Whether model is under-confident */
  underConfident: boolean;
  /** Overall calibration error (lower is better) */
  calibrationError: number;
  /** Binned calibration analysis */
  bins: CalibrationBin[];
  /** Recommended confidence adjustment */
  adjustmentFactor: number;
  /** Whether model is well-calibrated */
  isCalibrated: boolean;
  /** Brier score (measure of calibration quality) */
  brierScore: number;
}

/**
 * Configuration for the calibrator
 */
export interface ConfidenceCalibratorConfig {
  /** Number of bins for calibration analysis */
  numBins: number;
  /** Minimum samples per bin for reliable statistics */
  minSamplesPerBin: number;
  /** Threshold for considering calibration acceptable */
  calibrationThreshold: number;
  /** Whether to use Platt scaling */
  enablePlattScaling: boolean;
  /** Learning rate for Platt scaling */
  plattLearningRate: number;
  /** Maximum calibration history size */
  maxHistorySize: number;
}

/**
 * Default configuration
 */
export const DEFAULT_CONFIDENCE_CALIBRATOR_CONFIG: ConfidenceCalibratorConfig = {
  numBins: 10,
  minSamplesPerBin: 10,
  calibrationThreshold: 0.1, // 10% error threshold
  enablePlattScaling: true,
  plattLearningRate: 0.01,
  maxHistorySize: 10000,
};

// ============================================================================
// SIGNAL CONFIDENCE CALIBRATOR
// ============================================================================

/**
 * Signal Confidence Calibrator
 * 
 * Calibrates signal confidence scores to match actual success rates.
 * Helps identify and correct systematic over/under confidence in signal sources.
 * 
 * @example
 * ```typescript
 * const calibrator = new SignalConfidenceCalibrator();
 * 
 * // Calibrate a signal's confidence
 * const calibratedConfidence = calibrator.calibrate(signal);
 * 
 * // Record outcome after trade completes
 * calibrator.recordOutcome(signal, true); // success
 * 
 * // Check calibration quality
 * const report = calibrator.getCalibrationReport();
 * console.log(`Calibration error: ${report.calibrationError}`);
 * ```
 */
export class SignalConfidenceCalibrator {
  private config: ConfidenceCalibratorConfig;
  
  /** Calibration data history */
  private calibrationData: CalibrationData[] = [];
  
  /** Platt scaling parameters */
  private plattA: number = 0;
  private plattB: number = 0;
  
  /** Whether Platt scaling has been fitted */
  private plattFitted: boolean = false;
  
  /** Cache for calibration report */
  private cachedReport: CalibrationReport | null = null;
  private cacheValid: boolean = false;

  constructor(config: Partial<ConfidenceCalibratorConfig> = {}) {
    this.config = { ...DEFAULT_CONFIDENCE_CALIBRATOR_CONFIG, ...config };
  }

  /**
   * Calibrate a signal's confidence score
   * 
   * @param signal - Signal to calibrate
   * @returns Calibrated confidence (0-100)
   */
  calibrate(signal: Signal): number {
    const rawConfidence = signal.confidence;
    
    // If not enough data or Platt not fitted, return original
    if (!this.plattFitted || this.calibrationData.length < this.config.minSamplesPerBin) {
      return rawConfidence;
    }

    // Apply Platt scaling
    const normalized = rawConfidence / 100;
    const scaled = this.plattScaling(normalized);
    
    return Math.round(scaled * 100);
  }

  /**
   * Platt scaling function
   * 
   * Applies the transformation: P(y=1|f) = 1 / (1 + exp(A * f + B))
   */
  private plattScaling(probability: number): number {
    const logit = Math.log(probability / (1 - probability + 1e-10) + 1e-10);
    const scaledLogit = this.plattA * logit + this.plattB;
    return 1 / (1 + Math.exp(-scaledLogit));
  }

  /**
   * Record a signal outcome for calibration
   * 
   * @param signal - The signal
   * @param success - Whether the trade was successful
   */
  recordOutcome(signal: Signal, success: boolean): void {
    const data: CalibrationData = {
      signalId: signal.id,
      confidence: signal.confidence,
      success,
      timestamp: Date.now(),
      source: signal.source,
    };

    this.calibrationData.push(data);

    // Trim old data
    if (this.calibrationData.length > this.config.maxHistorySize) {
      this.calibrationData = this.calibrationData.slice(-this.config.maxHistorySize);
    }

    // Invalidate cache
    this.cacheValid = false;

    // Refit Platt scaling periodically
    if (this.calibrationData.length % 100 === 0 && this.config.enablePlattScaling) {
      this.fitPlattScaling();
    }
  }

  /**
   * Fit Platt scaling parameters using gradient descent
   */
  private fitPlattScaling(): void {
    if (this.calibrationData.length < this.config.minSamplesPerBin * this.config.numBins) {
      return;
    }

    // Initialize parameters
    let a = 0;
    let b = Math.log(
      this.calibrationData.filter(d => d.success).length /
      (this.calibrationData.filter(d => !d.success).length + 1e-10)
    );

    const learningRate = this.config.plattLearningRate;
    const iterations = 100;

    for (let iter = 0; iter < iterations; iter++) {
      let gradA = 0;
      let gradB = 0;

      for (const data of this.calibrationData) {
        const p = data.confidence / 100;
        const logit = Math.log(p / (1 - p + 1e-10) + 1e-10);
        const scaledLogit = a * logit + b;
        const predicted = 1 / (1 + Math.exp(-scaledLogit));
        
        const target = data.success ? 1 : 0;
        const error = predicted - target;

        gradA += error * logit;
        gradB += error;
      }

      // Update parameters
      a -= learningRate * gradA / this.calibrationData.length;
      b -= learningRate * gradB / this.calibrationData.length;
    }

    this.plattA = a;
    this.plattB = b;
    this.plattFitted = true;
  }

  /**
   * Get calibration report with detailed analysis
   * 
   * @returns Calibration report
   */
  getCalibrationReport(): CalibrationReport {
    // Return cached report if valid
    if (this.cacheValid && this.cachedReport) {
      return this.cachedReport;
    }

    const report = this.calculateCalibrationReport();
    this.cachedReport = report;
    this.cacheValid = true;
    
    return report;
  }

  /**
   * Calculate calibration report
   */
  private calculateCalibrationReport(): CalibrationReport {
    const totalSamples = this.calibrationData.length;

    // Default empty report
    if (totalSamples < this.config.minSamplesPerBin) {
      return {
        totalSamples,
        overConfident: false,
        underConfident: false,
        calibrationError: 0,
        bins: [],
        adjustmentFactor: 1,
        isCalibrated: false,
        brierScore: 0,
      };
    }

    // Calculate bins
    const bins = this.calculateBins();

    // Calculate Expected Calibration Error (ECE)
    let calibrationError = 0;
    for (const bin of bins) {
      calibrationError += (bin.count / totalSamples) * Math.abs(bin.error);
    }

    // Calculate Brier score
    const brierScore = this.calculateBrierScore();

    // Determine over/under confidence
    const avgConfidence = this.calibrationData.reduce((sum, d) => sum + d.confidence, 0) / totalSamples;
    const avgSuccess = this.calibrationData.filter(d => d.success).length / totalSamples * 100;
    
    const overConfident = avgConfidence > avgSuccess + this.config.calibrationThreshold * 100;
    const underConfident = avgConfidence < avgSuccess - this.config.calibrationThreshold * 100;

    // Calculate adjustment factor
    const adjustmentFactor = this.calculateAdjustmentFactor(avgConfidence, avgSuccess);

    // Determine if well-calibrated
    const isCalibrated = calibrationError < this.config.calibrationThreshold;

    return {
      totalSamples,
      overConfident,
      underConfident,
      calibrationError: Math.round(calibrationError * 1000) / 1000,
      bins,
      adjustmentFactor: Math.round(adjustmentFactor * 1000) / 1000,
      isCalibrated,
      brierScore: Math.round(brierScore * 1000) / 1000,
    };
  }

  /**
   * Calculate calibration bins
   */
  private calculateBins(): CalibrationBin[] {
    const binWidth = 100 / this.config.numBins;
    const bins: CalibrationBin[] = [];

    for (let i = 0; i < this.config.numBins; i++) {
      const minConf = i * binWidth;
      const maxConf = (i + 1) * binWidth;
      const range: [number, number] = [minConf, maxConf];

      // Get data in this bin
      const binData = this.calibrationData.filter(
        d => d.confidence >= minConf && d.confidence < maxConf
      );

      // Handle edge case for last bin
      if (i === this.config.numBins - 1) {
        binData.push(...this.calibrationData.filter(d => d.confidence === 100));
      }

      const count = binData.length;

      if (count === 0) {
        bins.push({
          range,
          expectedRate: (minConf + maxConf) / 2,
          actualRate: 0,
          count: 0,
          error: 0,
        });
        continue;
      }

      // Expected rate is the midpoint of confidence range
      const expectedRate = (minConf + maxConf) / 2;

      // Actual rate is the fraction of successes
      const actualRate = (binData.filter(d => d.success).length / count) * 100;

      // Error is absolute difference
      const error = Math.abs(actualRate - expectedRate);

      bins.push({
        range,
        expectedRate,
        actualRate: Math.round(actualRate * 100) / 100,
        count,
        error: Math.round(error * 100) / 100,
      });
    }

    return bins;
  }

  /**
   * Calculate Brier score
   * 
   * Brier score = (1/N) * Σ(f_i - o_i)^2
   * Where f_i is forecast probability and o_i is outcome (0 or 1)
   */
  private calculateBrierScore(): number {
    if (this.calibrationData.length === 0) return 0;

    let sumSquaredError = 0;

    for (const data of this.calibrationData) {
      const forecast = data.confidence / 100;
      const outcome = data.success ? 1 : 0;
      sumSquaredError += Math.pow(forecast - outcome, 2);
    }

    return sumSquaredError / this.calibrationData.length;
  }

  /**
   * Calculate adjustment factor for confidence
   */
  private calculateAdjustmentFactor(avgConfidence: number, avgSuccess: number): number {
    if (avgConfidence === 0) return 1;

    // Adjustment factor to bring confidence closer to actual success rate
    // If overconfident, factor < 1; if underconfident, factor > 1
    return avgSuccess / avgConfidence;
  }

  /**
   * Check if the calibrator has enough data
   * 
   * @returns Whether calibrator is ready
   */
  isCalibrated(): boolean {
    const report = this.getCalibrationReport();
    return report.isCalibrated && this.plattFitted;
  }

  /**
   * Get calibration data for a specific source
   * 
   * @param source - Source identifier
   * @returns Calibration data for the source
   */
  getCalibrationDataForSource(source: string): CalibrationData[] {
    return this.calibrationData.filter(d => d.source === source);
  }

  /**
   * Get calibration report for a specific source
   * 
   * @param source - Source identifier
   * @returns Calibration report for the source
   */
  getSourceCalibrationReport(source: string): CalibrationReport {
    const sourceData = this.getCalibrationDataForSource(source);
    
    // Temporarily replace calibration data
    const originalData = this.calibrationData;
    this.calibrationData = sourceData;
    this.cacheValid = false;
    
    const report = this.getCalibrationReport();
    
    // Restore original data
    this.calibrationData = originalData;
    this.cacheValid = false;
    
    return report;
  }

  /**
   * Get reliability diagram data for visualization
   * 
   * @returns Data for plotting reliability diagram
   */
  getReliabilityDiagram(): {
    perfectCalibration: Array<{ x: number; y: number }>;
    actualCalibration: Array<{ x: number; y: number; count: number }>;
  } {
    const bins = this.calculateBins();
    
    // Perfect calibration line
    const perfectCalibration = bins.map(bin => ({
      x: bin.expectedRate,
      y: bin.expectedRate,
    }));

    // Actual calibration points
    const actualCalibration = bins
      .filter(bin => bin.count > 0)
      .map(bin => ({
        x: bin.expectedRate,
        y: bin.actualRate,
        count: bin.count,
      }));

    return {
      perfectCalibration,
      actualCalibration,
    };
  }

  /**
   * Get recommended confidence adjustment for a raw confidence value
   * 
   * @param rawConfidence - Original confidence (0-100)
   * @returns Adjusted confidence recommendation
   */
  getAdjustedConfidence(rawConfidence: number): number {
    const report = this.getCalibrationReport();

    if (!report.isCalibrated) {
      // Apply simple linear adjustment
      const adjusted = rawConfidence * report.adjustmentFactor;
      return Math.max(0, Math.min(100, Math.round(adjusted)));
    }

    // Use Platt scaling if available
    if (this.plattFitted) {
      const normalized = rawConfidence / 100;
      const scaled = this.plattScaling(normalized);
      return Math.round(scaled * 100);
    }

    return rawConfidence;
  }

  /**
   * Reset the calibrator
   */
  reset(): void {
    this.calibrationData = [];
    this.plattA = 0;
    this.plattB = 0;
    this.plattFitted = false;
    this.cachedReport = null;
    this.cacheValid = false;
  }

  /**
   * Get calibrator statistics
   */
  getStats(): {
    totalSamples: number;
    uniqueSources: number;
    avgConfidence: number;
    successRate: number;
    isReady: boolean;
  } {
    const totalSamples = this.calibrationData.length;
    const sources = new Set(this.calibrationData.map(d => d.source).filter(Boolean));
    
    const avgConfidence = totalSamples > 0
      ? this.calibrationData.reduce((sum, d) => sum + d.confidence, 0) / totalSamples
      : 0;
    
    const successRate = totalSamples > 0
      ? (this.calibrationData.filter(d => d.success).length / totalSamples) * 100
      : 0;

    return {
      totalSamples,
      uniqueSources: sources.size,
      avgConfidence: Math.round(avgConfidence * 100) / 100,
      successRate: Math.round(successRate * 100) / 100,
      isReady: totalSamples >= this.config.minSamplesPerBin * this.config.numBins,
    };
  }

  /**
   * Export calibration data
   * 
   * @returns Array of calibration data
   */
  exportData(): CalibrationData[] {
    return [...this.calibrationData];
  }

  /**
   * Import calibration data
   * 
   * @param data - Calibration data to import
   */
  importData(data: CalibrationData[]): void {
    this.calibrationData = [...data];
    this.cacheValid = false;
    
    // Refit Platt scaling
    if (this.config.enablePlattScaling && this.calibrationData.length >= this.config.minSamplesPerBin * this.config.numBins) {
      this.fitPlattScaling();
    }
  }

  /**
   * Export calibrator state
   * 
   * @returns Serialized calibrator state
   */
  exportState(): {
    plattA: number;
    plattB: number;
    plattFitted: boolean;
    dataCount: number;
  } {
    return {
      plattA: this.plattA,
      plattB: this.plattB,
      plattFitted: this.plattFitted,
      dataCount: this.calibrationData.length,
    };
  }

  /**
   * Import calibrator state
   * 
   * @param state - Calibrator state to import
   */
  importState(state: {
    plattA: number;
    plattB: number;
    plattFitted: boolean;
  }): void {
    this.plattA = state.plattA;
    this.plattB = state.plattB;
    this.plattFitted = state.plattFitted;
    this.cacheValid = false;
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default SignalConfidenceCalibrator;
