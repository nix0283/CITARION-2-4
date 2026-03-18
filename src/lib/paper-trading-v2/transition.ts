/**
 * Transition Manager
 * Paper to Live trading migration tools
 */

import { EventEmitter } from 'events';
import {
  TransitionChecklist,
  TransitionReadiness,
  TransitionStatus,
  MigrationConfig,
  MigrationResult,
  PaperPerformanceMetrics,
} from './types';

// ============================================
// Default Checklist
// ============================================

export const DEFAULT_TRANSITION_CHECKLIST: TransitionChecklist = {
  minTrades: 50,
  minWinRate: 50,
  maxDrawdown: 20,
  minProfitFactor: 1.2,
  minTradingDays: 14,
  emotionalControl: true
};

// ============================================
// Transition Readiness Evaluator
// ============================================

export class TransitionEvaluator {
  private checklist: TransitionChecklist;

  constructor(checklist: TransitionChecklist = DEFAULT_TRANSITION_CHECKLIST) {
    this.checklist = checklist;
  }

  /**
   * Evaluate readiness for transition
   */
  evaluate(metrics: PaperPerformanceMetrics): TransitionReadiness {
    const results = new Map<string, boolean>();
    const passed: string[] = [];
    const failed: string[] = [];
    const warnings: string[] = [];
    const recommendations: string[] = [];

    // Check minimum trades
    const tradesOk = metrics.totalTrades >= this.checklist.minTrades;
    results.set('minTrades', tradesOk);
    if (tradesOk) {
      passed.push(`Sufficient trades: ${metrics.totalTrades} >= ${this.checklist.minTrades}`);
    } else {
      failed.push(`Not enough trades: ${metrics.totalTrades} < ${this.checklist.minTrades}`);
      recommendations.push(`Complete at least ${this.checklist.minTrades - metrics.totalTrades} more trades`);
    }

    // Check win rate
    const winRateOk = metrics.winRate >= this.checklist.minWinRate;
    results.set('minWinRate', winRateOk);
    if (winRateOk) {
      passed.push(`Win rate acceptable: ${metrics.winRate.toFixed(1)}% >= ${this.checklist.minWinRate}%`);
    } else {
      failed.push(`Win rate too low: ${metrics.winRate.toFixed(1)}% < ${this.checklist.minWinRate}%`);
      recommendations.push('Improve strategy to increase win rate before going live');
    }

    // Check drawdown
    const drawdownOk = metrics.maxDrawdown <= this.checklist.maxDrawdown;
    results.set('maxDrawdown', drawdownOk);
    if (drawdownOk) {
      passed.push(`Drawdown controlled: ${metrics.maxDrawdown.toFixed(1)}% <= ${this.checklist.maxDrawdown}%`);
    } else {
      failed.push(`Drawdown too high: ${metrics.maxDrawdown.toFixed(1)}% > ${this.checklist.maxDrawdown}%`);
      recommendations.push('Reduce position sizes to limit drawdown');
    }

    // Check profit factor
    const profitFactorOk = metrics.profitFactor >= this.checklist.minProfitFactor;
    results.set('minProfitFactor', profitFactorOk);
    if (profitFactorOk) {
      passed.push(`Profit factor good: ${metrics.profitFactor.toFixed(2)} >= ${this.checklist.minProfitFactor}`);
    } else {
      failed.push(`Profit factor low: ${metrics.profitFactor.toFixed(2)} < ${this.checklist.minProfitFactor}`);
      recommendations.push('Optimize take-profit/stop-loss ratios');
    }

    // Check trading days
    const daysOk = metrics.tradingDays >= this.checklist.minTradingDays;
    results.set('minTradingDays', daysOk);
    if (daysOk) {
      passed.push(`Sufficient experience: ${metrics.tradingDays} days >= ${this.checklist.minTradingDays}`);
    } else {
      failed.push(`Not enough experience: ${metrics.tradingDays} days < ${this.checklist.minTradingDays}`);
      recommendations.push(`Continue paper trading for ${this.checklist.minTradingDays - metrics.tradingDays} more days`);
    }

    // Additional warnings
    if (metrics.avgSlippage > 0.1) {
      warnings.push('High slippage in paper trading may differ from live');
    }
    
    if (metrics.sharpeRatio < 1) {
      warnings.push('Sharpe ratio below 1 indicates high risk-adjusted volatility');
    }
    
    if (metrics.winRate > 80) {
      warnings.push('Suspiciously high win rate - verify strategy is realistic');
    }
    
    if (metrics.largestLoss < -metrics.avgLoss * 3) {
      warnings.push('Some large losses detected - ensure risk management is robust');
    }

    // Calculate score
    const totalChecks = results.size;
    const passedChecks = Array.from(results.values()).filter(v => v).length;
    const score = (passedChecks / totalChecks) * 100;

    // Determine status
    let status: TransitionStatus;
    if (score >= 100 && warnings.length === 0) {
      status = 'ready';
    } else if (score >= 100) {
      status = 'validated';
    } else if (score >= 70) {
      status = 'in_progress';
    } else if (score >= 50) {
      status = 'not_ready';
    } else {
      status = 'failed';
    }

    return {
      status,
      score,
      passed,
      failed,
      warnings,
      recommendations,
      checklist: this.checklist,
      checklistResults: results
    };
  }

  /**
   * Update checklist
   */
  updateChecklist(updates: Partial<TransitionChecklist>): void {
    Object.assign(this.checklist, updates);
  }

  /**
   * Get current checklist
   */
  getChecklist(): TransitionChecklist {
    return { ...this.checklist };
  }
}

// ============================================
// Migration Manager
// ============================================

export class MigrationManager extends EventEmitter {
  private evaluator: TransitionEvaluator;
  private migrations: Map<string, MigrationResult> = new Map();

  constructor(evaluator?: TransitionEvaluator) {
    super();
    this.evaluator = evaluator || new TransitionEvaluator();
  }

  /**
   * Check migration readiness
   */
  checkReadiness(metrics: PaperPerformanceMetrics): TransitionReadiness {
    return this.evaluator.evaluate(metrics);
  }

  /**
   * Prepare migration
   */
  prepareMigration(config: MigrationConfig): {
    ready: boolean;
    warnings: string[];
    suggestedConfig: Partial<MigrationConfig>;
  } {
    const warnings: string[] = [];
    const suggestedConfig: Partial<MigrationConfig> = {};

    // Validate API key
    if (!config.targetApiKey || config.targetApiKey.length < 10) {
      warnings.push('API key appears invalid or too short');
    }

    // Validate position size multiplier
    if (config.positionSizeMultiplier > 1) {
      warnings.push('Position size multiplier > 1 increases risk - consider starting smaller');
      suggestedConfig.positionSizeMultiplier = 0.5;
    }

    // Suggest risk reduction for first migration
    if (config.riskReductionFactor > 0.5) {
      warnings.push('Consider reducing risk further for first live trades');
      suggestedConfig.riskReductionFactor = 0.3;
    }

    // Check symbols
    if (config.symbols.length > 5) {
      warnings.push('Trading many symbols increases complexity - consider starting with fewer');
      suggestedConfig.symbols = config.symbols.slice(0, 3);
    }

    const ready = warnings.length === 0 || warnings.every(w => !w.includes('invalid'));

    return {
      ready,
      warnings,
      suggestedConfig
    };
  }

  /**
   * Execute migration
   */
  async executeMigration(config: MigrationConfig): Promise<MigrationResult> {
    const migrationId = `migration_${Date.now()}`;
    
    this.emit('migration_started', { migrationId, config });

    try {
      // Validate readiness
      const preparation = this.prepareMigration(config);
      if (!preparation.ready) {
        throw new Error('Migration not ready: ' + preparation.warnings.join('; '));
      }

      // Simulate migration steps
      let migratedPositions = 0;
      const errors: string[] = [];
      const warnings: string[] = [...preparation.warnings];

      // Check if we should migrate open positions
      if (config.migrateOpenPositions) {
        warnings.push('Open position migration is not recommended for first-time traders');
        migratedPositions = 0; // Would be actual count in real implementation
      }

      // Create live account configuration
      const liveConfig = this.createLiveConfig(config);
      
      // In real implementation, this would:
      // 1. Validate API credentials
      // 2. Create live trading account
      // 3. Transfer settings
      // 4. Optionally transfer open positions
      
      // Simulate success
      await this.delay(1000);

      const result: MigrationResult = {
        success: true,
        migratedPositions,
        migratedSettings: config.migrateSettings,
        errors,
        warnings,
        newAccountId: `live_${config.sourceAccountId}_${Date.now()}`
      };

      this.migrations.set(migrationId, result);
      this.emit('migration_completed', { migrationId, result });

      return result;

    } catch (error) {
      const result: MigrationResult = {
        success: false,
        migratedPositions: 0,
        migratedSettings: false,
        errors: [error instanceof Error ? error.message : 'Unknown error'],
        warnings: []
      };

      this.migrations.set(migrationId, result);
      this.emit('migration_failed', { migrationId, error });

      return result;
    }
  }

  /**
   * Create live configuration from paper config
   */
  private createLiveConfig(config: MigrationConfig): Record<string, unknown> {
    return {
      sourceAccountId: config.sourceAccountId,
      exchange: config.targetExchange,
      positionSizeMultiplier: config.positionSizeMultiplier,
      riskReductionFactor: config.riskReductionFactor,
      symbols: config.symbols,
      migratedAt: new Date(),
      settings: {
        // Would include actual trading settings
        autoTrading: false, // Start with manual
        riskPerTrade: 1 * config.riskReductionFactor, // Reduced risk
        maxPositions: 2, // Start conservative
        leverage: 1, // No leverage initially
      }
    };
  }

  /**
   * Get migration history
   */
  getMigrationHistory(): MigrationResult[] {
    return Array.from(this.migrations.values());
  }

  /**
   * Delay helper
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// ============================================
// Gradual Transition Helper
// ============================================

export class GradualTransition {
  private steps: Array<{
    phase: number;
    positionSizeMultiplier: number;
    riskPerTrade: number;
    maxPositions: number;
    leverage: number;
    duration: number; // days
  }> = [
    { phase: 1, positionSizeMultiplier: 0.1, riskPerTrade: 0.5, maxPositions: 1, leverage: 1, duration: 7 },
    { phase: 2, positionSizeMultiplier: 0.25, riskPerTrade: 0.75, maxPositions: 2, leverage: 1, duration: 14 },
    { phase: 3, positionSizeMultiplier: 0.5, riskPerTrade: 1, maxPositions: 3, leverage: 2, duration: 21 },
    { phase: 4, positionSizeMultiplier: 0.75, riskPerTrade: 1.5, maxPositions: 4, leverage: 3, duration: 30 },
    { phase: 5, positionSizeMultiplier: 1, riskPerTrade: 2, maxPositions: 5, leverage: 5, duration: Infinity }
  ];

  /**
   * Get current phase based on days since migration
   */
  getCurrentPhase(daysSinceMigration: number): typeof this.steps[0] {
    let cumulativeDays = 0;
    
    for (const step of this.steps) {
      cumulativeDays += step.duration;
      if (daysSinceMigration < cumulativeDays) {
        return step;
      }
    }
    
    return this.steps[this.steps.length - 1];
  }

  /**
   * Get all phases
   */
  getAllPhases(): typeof this.steps {
    return [...this.steps];
  }

  /**
   * Calculate progress to full size
   */
  getProgress(daysSinceMigration: number): {
    phase: number;
    progressPercent: number;
    currentSize: number;
    targetSize: number;
    daysRemaining: number;
  } {
    const currentPhase = this.getCurrentPhase(daysSinceMigration);
    const previousPhases = this.steps.filter(s => s.phase < currentPhase.phase);
    const daysInPreviousPhases = previousPhases.reduce((sum, s) => sum + s.duration, 0);
    const daysInCurrentPhase = daysSinceMigration - daysInPreviousPhases;
    const progressInPhase = currentPhase.duration === Infinity 
      ? 1 
      : daysInCurrentPhase / currentPhase.duration;
    
    // Total progress across all phases
    const totalProgress = (currentPhase.phase - 1 + progressInPhase) / this.steps.length;
    
    const remainingPhases = this.steps.filter(s => s.phase > currentPhase.phase);
    const daysRemaining = remainingPhases.reduce((sum, s) => sum + s.duration, 0);

    return {
      phase: currentPhase.phase,
      progressPercent: totalProgress * 100,
      currentSize: currentPhase.positionSizeMultiplier,
      targetSize: 1,
      daysRemaining
    };
  }
}

// ============================================
// Export Factory Functions
// ============================================

export function createTransitionEvaluator(checklist?: TransitionChecklist): TransitionEvaluator {
  return new TransitionEvaluator(checklist);
}

export function createMigrationManager(evaluator?: TransitionEvaluator): MigrationManager {
  return new MigrationManager(evaluator);
}

export function createGradualTransition(): GradualTransition {
  return new GradualTransition();
}
