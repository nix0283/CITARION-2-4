/**
 * Learning Tools for DEMO Trading
 * Interactive tutorials, strategy playground, and performance feedback
 */

import { EventEmitter } from 'events';

// ============================================
// Tutorial Types
// ============================================

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  action: 'read' | 'click' | 'trade' | 'analyze' | 'configure';
  target?: string; // CSS selector or component ID
  hint?: string;
  completed: boolean;
  validation?: {
    type: 'exact' | 'contains' | 'custom';
    value: unknown;
  };
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: 'basics' | 'orders' | 'risk' | 'strategies' | 'advanced';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  steps: TutorialStep[];
  prerequisites: string[]; // Tutorial IDs
  rewards: {
    badge?: string;
    points: number;
    experience: number;
  };
  completedAt?: Date;
}

export interface TutorialProgress {
  tutorialId: string;
  currentStep: number;
  completed: boolean;
  startedAt: Date;
  completedAt?: Date;
  timeSpent: number; // seconds
  attempts: number;
}

// ============================================
// Strategy Playground Types
// ============================================

export interface StrategyPreset {
  id: string;
  name: string;
  description: string;
  category: 'momentum' | 'mean_reversion' | 'breakout' | 'scalping' | 'swing';
  config: {
    indicators: string[];
    entryRules: string[];
    exitRules: string[];
    riskManagement: {
      stopLoss: number;
      takeProfit: number;
      positionSize: number;
    };
  };
  targetMetrics: {
    expectedReturn: number;
    maxDrawdown: number;
    winRate: number;
  };
}

export interface PlaygroundScenario {
  id: string;
  name: string;
  description: string;
  marketCondition: 'bull' | 'bear' | 'sideways' | 'volatile';
  startingBalance: number;
  duration: number; // minutes
  objectives: PlaygroundObjective[];
  constraints: {
    maxPositions: number;
    maxLeverage: number;
    allowedSymbols: string[];
  };
}

export interface PlaygroundObjective {
  id: string;
  description: string;
  type: 'profit' | 'win_rate' | 'drawdown' | 'trades' | 'risk_ratio';
  target: number;
  current: number;
  completed: boolean;
}

export interface PlaygroundSession {
  id: string;
  scenarioId: string;
  userId: string;
  startedAt: Date;
  endedAt?: Date;
  trades: PlaygroundTrade[];
  objectives: PlaygroundObjective[];
  finalBalance: number;
  pnl: number;
  completed: boolean;
  score: number;
}

export interface PlaygroundTrade {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  price: number;
  timestamp: Date;
  pnl?: number;
}

// ============================================
// Performance Feedback Types
// ============================================

export interface PerformanceMetrics {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  winRate: number;
  totalPnL: number;
  averageWin: number;
  averageLoss: number;
  profitFactor: number;
  maxDrawdown: number;
  sharpeRatio: number;
  sortinoRatio: number;
  averageHoldingTime: number;
  largestWin: number;
  largestLoss: number;
  consecutiveWins: number;
  consecutiveLosses: number;
  averageRrr: number; // Risk-Reward Ratio
}

export interface PerformanceCategory {
  name: string;
  score: number; // 0-100
  grade: 'F' | 'D' | 'C' | 'B' | 'A' | 'S';
  description: string;
  suggestions: string[];
}

export interface PerformanceFeedback {
  overallScore: number;
  overallGrade: string;
  categories: {
    execution: PerformanceCategory;
    riskManagement: PerformanceCategory;
    timing: PerformanceCategory;
    profitability: PerformanceCategory;
    consistency: PerformanceCategory;
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  achievements: string[];
  nextSteps: string[];
}

// ============================================
// Tutorial Manager
// ============================================

export class TutorialManager extends EventEmitter {
  private tutorials: Map<string, Tutorial> = new Map();
  private progress: Map<string, TutorialProgress> = new Map();
  private userPoints: Map<string, number> = new Map();
  private userExperience: Map<string, number> = new Map();
  private userBadges: Map<string, string[]> = new Map();

  constructor() {
    super();
    this.initializeTutorials();
  }

  /**
   * Initialize built-in tutorials
   */
  private initializeTutorials(): void {
    const tutorials: Tutorial[] = [
      {
        id: 'intro_trading',
        title: 'Introduction to Trading',
        description: 'Learn the basics of trading in a risk-free environment',
        category: 'basics',
        difficulty: 'beginner',
        estimatedTime: 10,
        steps: [
          {
            id: 'step_1',
            title: 'Welcome to Demo Trading',
            description: 'Demo trading allows you to practice trading without risking real money. Your virtual balance simulates real market conditions.',
            action: 'read',
            completed: false
          },
          {
            id: 'step_2',
            title: 'Understanding the Dashboard',
            description: 'The dashboard shows your balance, open positions, and market data. Take a moment to explore each section.',
            action: 'click',
            target: '[data-tour="dashboard"]',
            hint: 'Look for the main dashboard panel',
            completed: false
          },
          {
            id: 'step_3',
            title: 'Your Virtual Balance',
            description: 'You start with $10,000 in virtual funds. This balance will change based on your trading performance.',
            action: 'read',
            completed: false
          }
        ],
        prerequisites: [],
        rewards: {
          badge: 'First Steps',
          points: 100,
          experience: 50
        }
      },
      {
        id: 'first_trade',
        title: 'Your First Trade',
        description: 'Execute your first buy order and understand order types',
        category: 'orders',
        difficulty: 'beginner',
        estimatedTime: 15,
        steps: [
          {
            id: 'step_1',
            title: 'Select a Trading Pair',
            description: 'Choose a trading pair from the market list. BTC/USDT is recommended for beginners.',
            action: 'click',
            target: '[data-tour="market-selector"]',
            completed: false
          },
          {
            id: 'step_2',
            title: 'Choose Order Type',
            description: 'Select Market order for instant execution, or Limit order to set a specific price.',
            action: 'click',
            target: '[data-tour="order-type"]',
            completed: false
          },
          {
            id: 'step_3',
            title: 'Set Position Size',
            description: 'Enter the amount you want to trade. Start small - 1-5% of your balance.',
            action: 'configure',
            hint: 'Try buying 0.01 BTC',
            completed: false,
            validation: {
              type: 'contains',
              value: { minSize: 0.001 }
            }
          },
          {
            id: 'step_4',
            title: 'Execute the Trade',
            description: 'Click the Buy button to execute your order. Watch how it fills!',
            action: 'trade',
            target: '[data-tour="buy-button"]',
            completed: false
          }
        ],
        prerequisites: ['intro_trading'],
        rewards: {
          badge: 'First Trade',
          points: 200,
          experience: 100
        }
      },
      {
        id: 'risk_management',
        title: 'Risk Management Basics',
        description: 'Learn how to protect your capital with stop-loss and position sizing',
        category: 'risk',
        difficulty: 'intermediate',
        estimatedTime: 20,
        steps: [
          {
            id: 'step_1',
            title: 'Understanding Risk',
            description: 'Never risk more than 1-2% of your capital on a single trade. This protects you from large losses.',
            action: 'read',
            completed: false
          },
          {
            id: 'step_2',
            title: 'Setting Stop-Loss',
            description: 'A stop-loss automatically closes your position at a predefined price to limit losses.',
            action: 'configure',
            target: '[data-tour="stop-loss"]',
            hint: 'Set a stop-loss 2% below your entry price',
            completed: false
          },
          {
            id: 'step_3',
            title: 'Position Sizing',
            description: 'Calculate your position size based on your risk tolerance and stop-loss distance.',
            action: 'analyze',
            completed: false
          },
          {
            id: 'step_4',
            title: 'Practice Risk Management',
            description: 'Open a position with proper risk management: small size, stop-loss, and take-profit.',
            action: 'trade',
            completed: false,
            validation: {
              type: 'custom',
              value: { hasStopLoss: true, riskPercent: { max: 2 } }
            }
          }
        ],
        prerequisites: ['first_trade'],
        rewards: {
          badge: 'Risk Manager',
          points: 300,
          experience: 150
        }
      },
      {
        id: 'margin_trading',
        title: 'Introduction to Margin Trading',
        description: 'Learn how leverage works and the risks involved',
        category: 'advanced',
        difficulty: 'intermediate',
        estimatedTime: 25,
        steps: [
          {
            id: 'step_1',
            title: 'What is Margin?',
            description: 'Margin allows you to trade with more capital than you have by borrowing funds. This amplifies both gains and losses.',
            action: 'read',
            completed: false
          },
          {
            id: 'step_2',
            title: 'Understanding Leverage',
            description: 'Leverage is expressed as a ratio (e.g., 10x). Higher leverage means higher risk and potential reward.',
            action: 'read',
            completed: false
          },
          {
            id: 'step_3',
            title: 'Liquidation Risk',
            description: 'If your position loses too much value, it will be liquidated. Watch the liquidation price indicator.',
            action: 'analyze',
            target: '[data-tour="liquidation-price"]',
            completed: false
          },
          {
            id: 'step_4',
            title: 'Try Margin Trading',
            description: 'Open a leveraged position with 2x leverage. Monitor your margin level closely.',
            action: 'trade',
            completed: false,
            validation: {
              type: 'custom',
              value: { leverage: { min: 2, max: 5 } }
            }
          }
        ],
        prerequisites: ['risk_management'],
        rewards: {
          badge: 'Margin Master',
          points: 400,
          experience: 200
        }
      },
      {
        id: 'technical_analysis',
        title: 'Technical Analysis Fundamentals',
        description: 'Learn to read charts and use basic indicators',
        category: 'strategies',
        difficulty: 'intermediate',
        estimatedTime: 30,
        steps: [
          {
            id: 'step_1',
            title: 'Reading Candlestick Charts',
            description: 'Each candle shows open, high, low, and close prices for a time period. Green = up, Red = down.',
            action: 'read',
            completed: false
          },
          {
            id: 'step_2',
            title: 'Support and Resistance',
            description: 'Support is a price level where buying pressure exceeds selling. Resistance is the opposite.',
            action: 'analyze',
            target: '[data-tour="chart"]',
            completed: false
          },
          {
            id: 'step_3',
            title: 'Moving Averages',
            description: 'Moving averages smooth price data to identify trends. Add a 20-period MA to your chart.',
            action: 'configure',
            target: '[data-tour="indicators"]',
            completed: false
          },
          {
            id: 'step_4',
            title: 'Trading with Trends',
            description: 'Practice trading in the direction of the trend using moving averages as guidance.',
            action: 'trade',
            completed: false
          }
        ],
        prerequisites: ['first_trade'],
        rewards: {
          badge: 'Technical Analyst',
          points: 350,
          experience: 175
        }
      }
    ];

    for (const tutorial of tutorials) {
      this.tutorials.set(tutorial.id, tutorial);
    }
  }

  /**
   * Get all tutorials
   */
  getTutorials(): Tutorial[] {
    return Array.from(this.tutorials.values());
  }

  /**
   * Get tutorials by category
   */
  getTutorialsByCategory(category: Tutorial['category']): Tutorial[] {
    return this.getTutorials().filter(t => t.category === category);
  }

  /**
   * Get tutorial by ID
   */
  getTutorial(id: string): Tutorial | undefined {
    return this.tutorials.get(id);
  }

  /**
   * Check if user can start tutorial (prerequisites met)
   */
  canStartTutorial(userId: string, tutorialId: string): boolean {
    const tutorial = this.tutorials.get(tutorialId);
    if (!tutorial) return false;

    for (const prereq of tutorial.prerequisites) {
      const prereqProgress = this.progress.get(`${userId}_${prereq}`);
      if (!prereqProgress || !prereqProgress.completed) {
        return false;
      }
    }

    return true;
  }

  /**
   * Start tutorial
   */
  startTutorial(userId: string, tutorialId: string): TutorialProgress | null {
    if (!this.canStartTutorial(userId, tutorialId)) {
      return null;
    }

    const progress: TutorialProgress = {
      tutorialId,
      currentStep: 0,
      completed: false,
      startedAt: new Date(),
      timeSpent: 0,
      attempts: 1
    };

    this.progress.set(`${userId}_${tutorialId}`, progress);
    this.emit('tutorial_started', { userId, tutorialId });

    return progress;
  }

  /**
   * Complete tutorial step
   */
  completeStep(userId: string, tutorialId: string, stepId: string): TutorialProgress | null {
    const tutorial = this.tutorials.get(tutorialId);
    const progress = this.progress.get(`${userId}_${tutorialId}`);

    if (!tutorial || !progress) return null;

    const stepIndex = tutorial.steps.findIndex(s => s.id === stepId);
    if (stepIndex === -1) return null;

    tutorial.steps[stepIndex].completed = true;
    progress.currentStep = stepIndex + 1;

    // Check if tutorial is complete
    if (progress.currentStep >= tutorial.steps.length) {
      progress.completed = true;
      progress.completedAt = new Date();

      // Award rewards
      this.awardRewards(userId, tutorial.rewards);

      this.emit('tutorial_completed', { userId, tutorialId, progress });
    } else {
      this.emit('step_completed', { userId, tutorialId, stepId, progress });
    }

    return progress;
  }

  /**
   * Award tutorial rewards
   */
  private awardRewards(userId: string, rewards: Tutorial['rewards']): void {
    // Add points
    const currentPoints = this.userPoints.get(userId) || 0;
    this.userPoints.set(userId, currentPoints + rewards.points);

    // Add experience
    const currentExp = this.userExperience.get(userId) || 0;
    this.userExperience.set(userId, currentExp + rewards.experience);

    // Add badge
    if (rewards.badge) {
      const badges = this.userBadges.get(userId) || [];
      badges.push(rewards.badge);
      this.userBadges.set(userId, badges);
    }

    this.emit('rewards_awarded', { userId, rewards });
  }

  /**
   * Get user progress
   */
  getUserProgress(userId: string): TutorialProgress[] {
    return Array.from(this.progress.entries())
      .filter(([key]) => key.startsWith(userId))
      .map(([, progress]) => progress);
  }

  /**
   * Get user stats
   */
  getUserStats(userId: string): {
    points: number;
    experience: number;
    level: number;
    badges: string[];
    completedTutorials: number;
  } {
    const points = this.userPoints.get(userId) || 0;
    const experience = this.userExperience.get(userId) || 0;
    const badges = this.userBadges.get(userId) || [];
    const completedTutorials = this.getUserProgress(userId).filter(p => p.completed).length;

    // Calculate level based on experience
    const level = Math.floor(experience / 500) + 1;

    return {
      points,
      experience,
      level,
      badges,
      completedTutorials
    };
  }

  /**
   * Reset tutorial progress
   */
  resetProgress(userId: string, tutorialId: string): void {
    const tutorial = this.tutorials.get(tutorialId);
    if (tutorial) {
      for (const step of tutorial.steps) {
        step.completed = false;
      }
    }
    this.progress.delete(`${userId}_${tutorialId}`);
  }
}

// ============================================
// Strategy Playground
// ============================================

export class StrategyPlayground extends EventEmitter {
  private presets: Map<string, StrategyPreset> = new Map();
  private scenarios: Map<string, PlaygroundScenario> = new Map();
  private sessions: Map<string, PlaygroundSession> = new Map();
  private tutorialManager: TutorialManager;

  constructor(tutorialManager: TutorialManager) {
    super();
    this.tutorialManager = tutorialManager;
    this.initializePresets();
    this.initializeScenarios();
  }

  /**
   * Initialize strategy presets
   */
  private initializePresets(): void {
    const presets: StrategyPreset[] = [
      {
        id: 'simple_momentum',
        name: 'Simple Momentum',
        description: 'Follow the trend using moving average crossover',
        category: 'momentum',
        config: {
          indicators: ['SMA_20', 'SMA_50'],
          entryRules: ['SMA_20 crosses above SMA_50 for long', 'SMA_20 crosses below SMA_50 for short'],
          exitRules: ['Opposite crossover', 'Stop loss 2%', 'Take profit 4%'],
          riskManagement: {
            stopLoss: 2,
            takeProfit: 4,
            positionSize: 2
          }
        },
        targetMetrics: {
          expectedReturn: 15,
          maxDrawdown: 10,
          winRate: 55
        }
      },
      {
        id: 'mean_reversion_bands',
        name: 'Bollinger Band Reversion',
        description: 'Trade price reversions to the mean',
        category: 'mean_reversion',
        config: {
          indicators: ['BB_20_2', 'RSI_14'],
          entryRules: ['Price touches lower band + RSI < 30 for long', 'Price touches upper band + RSI > 70 for short'],
          exitRules: ['Return to middle band', 'Stop loss 1.5%', 'Take profit 3%'],
          riskManagement: {
            stopLoss: 1.5,
            takeProfit: 3,
            positionSize: 1.5
          }
        },
        targetMetrics: {
          expectedReturn: 12,
          maxDrawdown: 8,
          winRate: 60
        }
      },
      {
        id: 'breakout_trading',
        name: 'Breakout Strategy',
        description: 'Capture momentum from range breakouts',
        category: 'breakout',
        config: {
          indicators: ['Donchian_20', 'Volume_SMA'],
          entryRules: ['Price breaks above 20-period high', 'Volume > 1.5x average'],
          exitRules: ['Price breaks below 20-period low', 'Stop loss 3%', 'Take profit 6%'],
          riskManagement: {
            stopLoss: 3,
            takeProfit: 6,
            positionSize: 1
          }
        },
        targetMetrics: {
          expectedReturn: 20,
          maxDrawdown: 15,
          winRate: 45
        }
      }
    ];

    for (const preset of presets) {
      this.presets.set(preset.id, preset);
    }
  }

  /**
   * Initialize playground scenarios
   */
  private initializeScenarios(): void {
    const scenarios: PlaygroundScenario[] = [
      {
        id: 'bull_market_basic',
        name: 'Bull Market Challenge',
        description: 'Navigate a trending bull market and maximize profits',
        marketCondition: 'bull',
        startingBalance: 10000,
        duration: 30,
        objectives: [
          { id: 'obj_1', description: 'Achieve 5% profit', type: 'profit', target: 5, current: 0, completed: false },
          { id: 'obj_2', description: 'Win rate above 50%', type: 'win_rate', target: 50, current: 0, completed: false },
          { id: 'obj_3', description: 'Keep drawdown under 10%', type: 'drawdown', target: 10, current: 0, completed: false }
        ],
        constraints: {
          maxPositions: 3,
          maxLeverage: 5,
          allowedSymbols: ['BTCUSDT', 'ETHUSDT']
        }
      },
      {
        id: 'volatile_market',
        name: 'Volatile Market Survival',
        description: 'Manage risk in a highly volatile market',
        marketCondition: 'volatile',
        startingBalance: 10000,
        duration: 20,
        objectives: [
          { id: 'obj_1', description: 'Protect capital (max 5% loss)', type: 'profit', target: -5, current: 0, completed: false },
          { id: 'obj_2', description: 'Execute 10 trades', type: 'trades', target: 10, current: 0, completed: false },
          { id: 'obj_3', description: 'Maintain risk/reward ratio above 1:2', type: 'risk_ratio', target: 2, current: 0, completed: false }
        ],
        constraints: {
          maxPositions: 2,
          maxLeverage: 3,
          allowedSymbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT']
        }
      },
      {
        id: 'bear_market_defense',
        name: 'Bear Market Defense',
        description: 'Protect your capital in a declining market',
        marketCondition: 'bear',
        startingBalance: 10000,
        duration: 25,
        objectives: [
          { id: 'obj_1', description: 'Limit losses to 3%', type: 'profit', target: -3, current: 0, completed: false },
          { id: 'obj_2', description: 'Win rate above 40%', type: 'win_rate', target: 40, current: 0, completed: false },
          { id: 'obj_3', description: 'Execute 5 profitable shorts', type: 'trades', target: 5, current: 0, completed: false }
        ],
        constraints: {
          maxPositions: 2,
          maxLeverage: 2,
          allowedSymbols: ['BTCUSDT', 'ETHUSDT']
        }
      }
    ];

    for (const scenario of scenarios) {
      this.scenarios.set(scenario.id, scenario);
    }
  }

  /**
   * Get all presets
   */
  getPresets(): StrategyPreset[] {
    return Array.from(this.presets.values());
  }

  /**
   * Get preset by ID
   */
  getPreset(id: string): StrategyPreset | undefined {
    return this.presets.get(id);
  }

  /**
   * Get all scenarios
   */
  getScenarios(): PlaygroundScenario[] {
    return Array.from(this.scenarios.values());
  }

  /**
   * Get scenario by ID
   */
  getScenario(id: string): PlaygroundScenario | undefined {
    return this.scenarios.get(id);
  }

  /**
   * Start playground session
   */
  startSession(userId: string, scenarioId: string): PlaygroundSession | null {
    const scenario = this.scenarios.get(scenarioId);
    if (!scenario) return null;

    const session: PlaygroundSession = {
      id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      scenarioId,
      userId,
      startedAt: new Date(),
      trades: [],
      objectives: scenario.objectives.map(o => ({ ...o })),
      finalBalance: scenario.startingBalance,
      pnl: 0,
      completed: false,
      score: 0
    };

    this.sessions.set(session.id, session);
    this.emit('session_started', { userId, scenarioId, session });

    return session;
  }

  /**
   * Record trade in session
   */
  recordTrade(sessionId: string, trade: PlaygroundTrade): void {
    const session = this.sessions.get(sessionId);
    if (!session) return;

    session.trades.push(trade);

    // Update objectives
    this.updateObjectives(session);

    this.emit('trade_recorded', { sessionId, trade });
  }

  /**
   * Update session objectives
   */
  private updateObjectives(session: PlaygroundSession): void {
    const trades = session.trades;
    const wins = trades.filter(t => (t.pnl || 0) > 0);

    for (const objective of session.objectives) {
      switch (objective.type) {
        case 'profit':
          const totalPnL = trades.reduce((sum, t) => sum + (t.pnl || 0), 0);
          objective.current = (totalPnL / session.finalBalance) * 100;
          break;

        case 'win_rate':
          objective.current = trades.length > 0 ? (wins.length / trades.length) * 100 : 0;
          break;

        case 'trades':
          objective.current = trades.length;
          break;

        case 'drawdown':
          // Calculate max drawdown
          let maxBalance = session.finalBalance;
          let maxDrawdown = 0;
          let currentBalance = session.finalBalance;

          for (const trade of trades) {
            currentBalance += trade.pnl || 0;
            maxBalance = Math.max(maxBalance, currentBalance);
            const drawdown = ((maxBalance - currentBalance) / maxBalance) * 100;
            maxDrawdown = Math.max(maxDrawdown, drawdown);
          }
          objective.current = maxDrawdown;
          break;

        case 'risk_ratio':
          const avgWin = wins.length > 0 
            ? wins.reduce((sum, t) => sum + (t.pnl || 0), 0) / wins.length 
            : 0;
          const losses = trades.filter(t => (t.pnl || 0) < 0);
          const avgLoss = losses.length > 0
            ? Math.abs(losses.reduce((sum, t) => sum + (t.pnl || 0), 0) / losses.length)
            : 0;
          objective.current = avgLoss > 0 ? avgWin / avgLoss : 0;
          break;
      }

      // Check if objective is completed
      if (objective.type === 'profit') {
        objective.completed = objective.target >= 0 
          ? objective.current >= objective.target
          : objective.current <= Math.abs(objective.target);
      } else {
        objective.completed = objective.current >= objective.target;
      }
    }
  }

  /**
   * End session
   */
  endSession(sessionId: string): PlaygroundSession | null {
    const session = this.sessions.get(sessionId);
    if (!session) return null;

    session.endedAt = new Date();
    session.completed = true;

    // Calculate final score
    const completedObjectives = session.objectives.filter(o => o.completed).length;
    session.score = (completedObjectives / session.objectives.length) * 100;

    // Calculate final PnL
    session.pnl = session.trades.reduce((sum, t) => sum + (t.pnl || 0), 0);
    session.finalBalance += session.pnl;

    this.emit('session_completed', { session });

    return session;
  }

  /**
   * Get session
   */
  getSession(sessionId: string): PlaygroundSession | undefined {
    return this.sessions.get(sessionId);
  }

  /**
   * Get user sessions
   */
  getUserSessions(userId: string): PlaygroundSession[] {
    return Array.from(this.sessions.values()).filter(s => s.userId === userId);
  }
}

// ============================================
// Performance Feedback Generator
// ============================================

export class PerformanceFeedbackGenerator {
  /**
   * Generate performance feedback from metrics
   */
  generateFeedback(metrics: PerformanceMetrics): PerformanceFeedback {
    const categories = {
      execution: this.evaluateExecution(metrics),
      riskManagement: this.evaluateRiskManagement(metrics),
      timing: this.evaluateTiming(metrics),
      profitability: this.evaluateProfitability(metrics),
      consistency: this.evaluateConsistency(metrics)
    };

    const overallScore = Object.values(categories).reduce((sum, cat) => sum + cat.score, 0) / 5;

    return {
      overallScore,
      overallGrade: this.getGrade(overallScore),
      categories,
      strengths: this.identifyStrengths(metrics, categories),
      weaknesses: this.identifyWeaknesses(metrics, categories),
      suggestions: this.generateSuggestions(metrics, categories),
      achievements: this.identifyAchievements(metrics),
      nextSteps: this.generateNextSteps(metrics, categories)
    };
  }

  /**
   * Evaluate execution
   */
  private evaluateExecution(metrics: PerformanceMetrics): PerformanceCategory {
    let score = 50;
    const suggestions: string[] = [];

    // Win rate contribution
    if (metrics.winRate >= 60) {
      score += 20;
    } else if (metrics.winRate >= 50) {
      score += 10;
    } else {
      suggestions.push('Focus on improving trade selection to increase win rate');
    }

    // Profit factor contribution
    if (metrics.profitFactor >= 2) {
      score += 20;
    } else if (metrics.profitFactor >= 1.5) {
      score += 10;
    } else {
      suggestions.push('Work on letting winners run and cutting losers short');
    }

    // Risk-reward ratio
    if (metrics.averageRrr >= 2) {
      score += 10;
    } else {
      suggestions.push('Aim for at least 2:1 risk-reward ratio on trades');
    }

    return {
      name: 'Execution',
      score: Math.min(100, score),
      grade: this.getGrade(score),
      description: 'How well you execute your trading strategy',
      suggestions
    };
  }

  /**
   * Evaluate risk management
   */
  private evaluateRiskManagement(metrics: PerformanceMetrics): PerformanceCategory {
    let score = 50;
    const suggestions: string[] = [];

    // Max drawdown
    if (metrics.maxDrawdown <= 5) {
      score += 30;
    } else if (metrics.maxDrawdown <= 10) {
      score += 20;
    } else if (metrics.maxDrawdown <= 20) {
      score += 10;
      suggestions.push('Reduce position sizes to limit drawdown');
    } else {
      suggestions.push('Your drawdown is too high - implement stricter risk controls');
    }

    // Largest loss relative to average
    const avgLossRatio = metrics.averageLoss > 0 ? metrics.largestLoss / metrics.averageLoss : 1;
    if (avgLossRatio <= 3) {
      score += 20;
    } else {
      suggestions.push('Avoid taking outsized losses - use stop-losses consistently');
    }

    return {
      name: 'Risk Management',
      score: Math.min(100, score),
      grade: this.getGrade(score),
      description: 'How well you manage and limit risk',
      suggestions
    };
  }

  /**
   * Evaluate timing
   */
  private evaluateTiming(metrics: PerformanceMetrics): PerformanceCategory {
    let score = 50;
    const suggestions: string[] = [];

    // Average holding time (assuming optimal is 1-24 hours for day trading)
    const optimalHoldingHours = metrics.averageHoldingTime >= 1 && metrics.averageHoldingTime <= 24;
    if (optimalHoldingHours) {
      score += 25;
    } else if (metrics.averageHoldingTime < 1) {
      suggestions.push('Holding trades longer may improve results');
    } else {
      suggestions.push('Consider shorter holding periods for better risk control');
    }

    // Win rate in different conditions (simplified)
    if (metrics.winRate >= 55) {
      score += 25;
    } else {
      suggestions.push('Improve entry timing by waiting for better setups');
    }

    return {
      name: 'Timing',
      score: Math.min(100, score),
      grade: this.getGrade(score),
      description: 'How well you time your entries and exits',
      suggestions
    };
  }

  /**
   * Evaluate profitability
   */
  private evaluateProfitability(metrics: PerformanceMetrics): PerformanceCategory {
    let score = 40;
    const suggestions: string[] = [];

    // Total PnL
    if (metrics.totalPnL > 0) {
      score += 20;
    } else {
      suggestions.push('Focus on becoming consistently profitable first');
    }

    // Profit factor
    if (metrics.profitFactor >= 1.5) {
      score += 20;
    } else if (metrics.profitFactor >= 1) {
      score += 10;
    }

    // Sharpe ratio
    if (metrics.sharpeRatio >= 2) {
      score += 20;
    } else if (metrics.sharpeRatio >= 1) {
      score += 10;
    } else {
      suggestions.push('Improve risk-adjusted returns');
    }

    return {
      name: 'Profitability',
      score: Math.min(100, score),
      grade: this.getGrade(score),
      description: 'How profitable your trading is',
      suggestions
    };
  }

  /**
   * Evaluate consistency
   */
  private evaluateConsistency(metrics: PerformanceMetrics): PerformanceCategory {
    let score = 50;
    const suggestions: string[] = [];

    // Consecutive wins vs losses
    const consecutiveRatio = metrics.consecutiveLosses > 0 
      ? metrics.consecutiveWins / metrics.consecutiveLosses 
      : metrics.consecutiveWins;

    if (consecutiveRatio >= 2) {
      score += 25;
    } else if (consecutiveRatio >= 1) {
      score += 10;
    } else {
      suggestions.push('Work on maintaining consistent performance');
    }

    // Win rate consistency (simplified)
    if (metrics.winRate >= 50 && metrics.winRate <= 70) {
      score += 25;
    } else if (metrics.winRate < 40 || metrics.winRate > 80) {
      suggestions.push('Aim for more consistent win rates between 50-70%');
    }

    return {
      name: 'Consistency',
      score: Math.min(100, score),
      grade: this.getGrade(score),
      description: 'How consistent your trading performance is',
      suggestions
    };
  }

  /**
   * Get grade from score
   */
  private getGrade(score: number): PerformanceCategory['grade'] {
    if (score >= 95) return 'S';
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  /**
   * Identify strengths
   */
  private identifyStrengths(
    metrics: PerformanceMetrics,
    categories: PerformanceFeedback['categories']
  ): string[] {
    const strengths: string[] = [];

    if (metrics.winRate >= 60) strengths.push('High win rate');
    if (metrics.profitFactor >= 2) strengths.push('Excellent profit factor');
    if (metrics.maxDrawdown <= 10) strengths.push('Good risk control');
    if (metrics.sharpeRatio >= 1.5) strengths.push('Strong risk-adjusted returns');
    if (metrics.averageRrr >= 2) strengths.push('Good risk-reward management');

    // Add category-based strengths
    for (const [name, category] of Object.entries(categories)) {
      if (category.score >= 80) {
        strengths.push(`Strong ${name.toLowerCase()}`);
      }
    }

    return strengths.length > 0 ? strengths : ['Room for improvement in all areas'];
  }

  /**
   * Identify weaknesses
   */
  private identifyWeaknesses(
    metrics: PerformanceMetrics,
    categories: PerformanceFeedback['categories']
  ): string[] {
    const weaknesses: string[] = [];

    if (metrics.winRate < 50) weaknesses.push('Low win rate');
    if (metrics.profitFactor < 1.5) weaknesses.push('Profit factor needs improvement');
    if (metrics.maxDrawdown > 20) weaknesses.push('High drawdown');
    if (metrics.consecutiveLosses > 5) weaknesses.push('Prone to losing streaks');
    if (metrics.averageRrr < 1.5) weaknesses.push('Poor risk-reward ratio');

    // Add category-based weaknesses
    for (const [name, category] of Object.entries(categories)) {
      if (category.score < 60) {
        weaknesses.push(`${name.charAt(0).toUpperCase() + name.slice(1)} needs work`);
      }
    }

    return weaknesses;
  }

  /**
   * Generate suggestions
   */
  private generateSuggestions(
    metrics: PerformanceMetrics,
    categories: PerformanceFeedback['categories']
  ): string[] {
    const suggestions: string[] = [];

    // Collect all category suggestions
    for (const category of Object.values(categories)) {
      suggestions.push(...category.suggestions);
    }

    // Add general suggestions
    if (metrics.totalTrades < 30) {
      suggestions.push('Trade more to get statistically significant results');
    }

    if (metrics.largestLoss > metrics.largestWin) {
      suggestions.push('Avoid large losses - your largest loss exceeds your largest win');
    }

    // Remove duplicates
    return [...new Set(suggestions)];
  }

  /**
   * Identify achievements
   */
  private identifyAchievements(metrics: PerformanceMetrics): string[] {
    const achievements: string[] = [];

    if (metrics.totalTrades >= 100) achievements.push('Century Trader: 100+ trades');
    if (metrics.winRate >= 70) achievements.push('Sharp Shooter: 70%+ win rate');
    if (metrics.profitFactor >= 3) achievements.push('Profit Master: 3x profit factor');
    if (metrics.maxDrawdown <= 5) achievements.push('Risk Guardian: <5% drawdown');
    if (metrics.sharpeRatio >= 2) achievements.push('Efficiency Expert: 2+ Sharpe ratio');
    if (metrics.consecutiveWins >= 10) achievements.push('Hot Streak: 10+ consecutive wins');
    if (metrics.totalPnL > 0) achievements.push('Profitable Trader');

    return achievements;
  }

  /**
   * Generate next steps
   */
  private generateNextSteps(
    metrics: PerformanceMetrics,
    categories: PerformanceFeedback['categories']
  ): string[] {
    const steps: string[] = [];

    // Find weakest category
    const sortedCategories = Object.entries(categories)
      .sort(([, a], [, b]) => a.score - b.score);

    if (sortedCategories.length > 0) {
      const [weakestName, weakest] = sortedCategories[0];
      steps.push(`Focus on improving ${weakestName} (${weakest.suggestions[0] || 'Practice more'})`);
    }

    if (metrics.totalTrades < 50) {
      steps.push('Continue practicing to build experience');
    }

    if (metrics.profitFactor < 1.5) {
      steps.push('Review and refine your exit strategy');
    }

    steps.push('Keep a trading journal to track your progress');

    return steps;
  }
}

// ============================================
// Export Factory Functions
// ============================================

export function createTutorialManager(): TutorialManager {
  return new TutorialManager();
}

export function createStrategyPlayground(tutorialManager: TutorialManager): StrategyPlayground {
  return new StrategyPlayground(tutorialManager);
}

export function createPerformanceFeedbackGenerator(): PerformanceFeedbackGenerator {
  return new PerformanceFeedbackGenerator();
}
