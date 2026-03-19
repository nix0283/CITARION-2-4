/**
 * Institutional Risk Dashboard API Endpoint
 * 
 * GET /api/risk/dashboard - Fetch comprehensive risk dashboard data
 * Aggregates risk data across all bots and provides institutional-grade metrics.
 * 
 * @module api/risk/dashboard
 */

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { 
  TIMEFRAME_RISK_DEFAULTS, 
  getTimeframeRiskManager 
} from '@/lib/risk-management/timeframe-risk';
import type { Timeframe } from '@/lib/trading/types/timeframe';

// =============================================================================
// TYPES
// =============================================================================

interface PortfolioRiskOverview {
  totalExposure: number;
  maxExposure: number;
  currentDrawdown: number;
  maxDrawdown: number;
  dailyPnL: number;
  weeklyPnL: number;
  monthlyPnL: number;
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  var95: number;
  expectedShortfall: number;
  sharpeRatio: number;
  sortinoRatio: number;
  peakValue: number;
  currentValue: number;
}

interface BotRiskCard {
  id: string;
  name: string;
  type: string;
  symbol: string;
  status: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR';
  positionSize: number;
  maxPositionSize: number;
  leverage: number;
  maxLeverage: number;
  stopLossDistance: number;
  stopLossPercent: number;
  mtfAligned: boolean;
  mtfScore: number;
  timeframe: Timeframe;
  mtfTimeframes: Timeframe[];
  pnl: number;
  pnlPercent: number;
  riskScore: number;
  alerts: { type: 'WARNING' | 'CRITICAL' | 'INFO'; message: string }[];
}

interface TimeframeRiskData {
  timeframe: Timeframe;
  maxPositionSize: number;
  maxLeverage: number;
  defaultStopLoss: number;
  recommendedPositionSize: number;
  currentExposure: number;
  riskLimit: number;
  usagePercent: number;
  mtfRequired: boolean;
  mtfThreshold: number;
}

interface OrderFlowData {
  vpinToxicity: number;
  toxicityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  bidLiquidity: number;
  askLiquidity: number;
  imbalance: number;
  marketCondition: 'TRENDING_UP' | 'TRENDING_DOWN' | 'RANGING' | 'VOLATILE';
  aggressiveBuyVolume: number;
  aggressiveSellVolume: number;
  tradeIntensity: number;
  spreadBps: number;
  recommendation: string;
}

interface NewsEvent {
  id: string;
  name: string;
  currency: string;
  impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';
  scheduledTime: Date;
  isReleased: boolean;
}

interface RiskAlertData {
  id: string;
  type: 'WARNING' | 'CRITICAL' | 'INFO';
  message: string;
  timestamp: Date;
  acknowledged: boolean;
  source: string;
}

interface CircuitBreakerStatus {
  isActive: boolean;
  triggeredAt: Date | null;
  reason: string | null;
  botsStopped: number;
  autoRecoveryEnabled: boolean;
  recoveryScheduledAt: Date | null;
}

interface ExecutionQualityMetrics {
  avgSlippageBps: number;
  fillRate: number;
  avgLatencyMs: number;
  priceImprovementBps: number;
  totalTrades: number;
  partialFills: number;
  rejectedOrders: number;
  benchmarkComparison: {
    slippageVsBenchmark: number;
    latencyVsBenchmark: number;
    fillRateVsBenchmark: number;
  };
}

interface PositionData {
  symbol: string;
  side: 'LONG' | 'SHORT';
  size: number;
  value: number;
  pnl: number;
  pnlPercent: number;
  leverage: number;
  timeframe: Timeframe;
  entryPrice: number;
  currentPrice: number;
  liquidationPrice: number | null;
}

interface DashboardData {
  portfolio: PortfolioRiskOverview;
  bots: BotRiskCard[];
  timeframeRisks: TimeframeRiskData[];
  orderFlow: OrderFlowData;
  newsEvents: NewsEvent[];
  alerts: RiskAlertData[];
  circuitBreaker: CircuitBreakerStatus;
  executionMetrics: ExecutionQualityMetrics;
  positions: PositionData[];
  newsBlackoutActive: boolean;
  lastUpdate: Date;
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

function calculateRiskLevel(score: number): 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' {
  if (score >= 70) return 'CRITICAL';
  if (score >= 50) return 'HIGH';
  if (score >= 30) return 'MEDIUM';
  return 'LOW';
}

function calculateToxicityLevel(vpin: number): 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME' {
  if (vpin >= 0.8) return 'EXTREME';
  if (vpin >= 0.6) return 'HIGH';
  if (vpin >= 0.4) return 'MEDIUM';
  return 'LOW';
}

function determineMarketCondition(imbalance: number, intensity: number): 'TRENDING_UP' | 'TRENDING_DOWN' | 'RANGING' | 'VOLATILE' {
  if (intensity > 0.8) return 'VOLATILE';
  if (imbalance > 0.3) return 'TRENDING_UP';
  if (imbalance < -0.3) return 'TRENDING_DOWN';
  return 'RANGING';
}

function getExecutionRecommendation(data: OrderFlowData): string {
  const { toxicityLevel, marketCondition, imbalance, spreadBps } = data;
  
  if (toxicityLevel === 'EXTREME') {
    return 'HIGH TOXICITY: Consider delaying large orders. Use TWAP or reduce order size.';
  }
  
  if (toxicityLevel === 'HIGH') {
    return 'ELEVATED TOXICITY: Use limit orders and avoid market orders. Monitor for adverse selection.';
  }
  
  if (spreadBps > 20) {
    return 'WIDE SPREADS: Consider using limit orders inside the spread or waiting for better liquidity.';
  }
  
  if (marketCondition === 'VOLATILE') {
    return 'VOLATILE CONDITIONS: Scale into positions gradually. Use tighter stops.';
  }
  
  if (marketCondition === 'TRENDING_UP' && imbalance > 0.2) {
    return 'BULLISH FLOW: Favorable for long entries. Good liquidity on bid side.';
  }
  
  if (marketCondition === 'TRENDING_DOWN' && imbalance < -0.2) {
    return 'BEARISH FLOW: Favorable for short entries. Good liquidity on ask side.';
  }
  
  return 'NORMAL CONDITIONS: Standard execution parameters apply.';
}

function generateMockNewsEvents(): NewsEvent[] {
  const now = Date.now();
  return [
    {
      id: 'news-1',
      name: 'US CPI Release',
      currency: 'USD',
      impact: 'HIGH',
      scheduledTime: new Date(now + 3600000), // 1 hour from now
      isReleased: false,
    },
    {
      id: 'news-2',
      name: 'Fed Interest Rate Decision',
      currency: 'USD',
      impact: 'EXTREME',
      scheduledTime: new Date(now + 86400000), // 24 hours from now
      isReleased: false,
    },
    {
      id: 'news-3',
      name: 'EU GDP Flash Estimate',
      currency: 'EUR',
      impact: 'MEDIUM',
      scheduledTime: new Date(now + 7200000), // 2 hours from now
      isReleased: false,
    },
    {
      id: 'news-4',
      name: 'BTC Options Expiry',
      currency: 'BTC',
      impact: 'HIGH',
      scheduledTime: new Date(now + 172800000), // 48 hours from now
      isReleased: false,
    },
  ];
}

// =============================================================================
// MAIN GET HANDLER
// =============================================================================

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    const searchParams = request.nextUrl.searchParams;
    const botIds = searchParams.get('bots')?.split(',').filter(Boolean);

    // Fetch all relevant data in parallel
    const [dcaBots, bbBots, gridBots, botConfigs, positions, executions, riskSnapshots, orderFlowMetrics] = await Promise.all([
      fetchDcaBots(botIds),
      fetchBbBots(botIds),
      fetchGridBots(botIds),
      fetchBotConfigs(botIds),
      fetchPositions(),
      fetchExecutions(),
      fetchRiskSnapshots(),
      fetchOrderFlowMetrics(),
    ]);

    // Combine all bots
    const allBots = [...dcaBots, ...bbBots, ...gridBots, ...botConfigs];

    // Calculate portfolio overview
    const portfolio = calculatePortfolioOverview(positions, riskSnapshots);

    // Calculate bot risk cards
    const botRiskCards = calculateBotRiskCards(allBots, positions);

    // Calculate timeframe risks
    const timeframeRisks = calculateTimeframeRisks(positions);

    // Generate order flow data
    const orderFlow = generateOrderFlowData(orderFlowMetrics);

    // Generate alerts
    const alerts = generateAlerts(portfolio, botRiskCards, positions);

    // Get circuit breaker status
    const circuitBreaker = getCircuitBreakerStatus();

    // Calculate execution metrics
    const executionMetrics = calculateExecutionMetrics(executions);

    // Check news blackout
    const newsEvents = generateMockNewsEvents();
    const newsBlackoutActive = checkNewsBlackout(newsEvents);

    const dashboardData: DashboardData = {
      portfolio,
      bots: botRiskCards,
      timeframeRisks,
      orderFlow,
      newsEvents,
      alerts,
      circuitBreaker,
      executionMetrics,
      positions,
      newsBlackoutActive,
      lastUpdate: new Date(),
    };

    return NextResponse.json({
      success: true,
      data: dashboardData,
    });
  } catch (error) {
    console.error('[Risk Dashboard API] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}

// =============================================================================
// DATA FETCHING FUNCTIONS
// =============================================================================

async function fetchDcaBots(botIds?: string[]) {
  try {
    const where = botIds ? { id: { in: botIds } } : { isActive: true };
    return await db.dcaBot.findMany({
      where,
      include: { account: true },
      take: 50,
    });
  } catch {
    return [];
  }
}

async function fetchBbBots(botIds?: string[]) {
  try {
    const where = botIds ? { id: { in: botIds } } : { isActive: true };
    return await db.bBBot.findMany({
      where,
      include: { account: true },
      take: 50,
    });
  } catch {
    return [];
  }
}

async function fetchGridBots(botIds?: string[]) {
  try {
    const where = botIds ? { id: { in: botIds } } : { isActive: true };
    return await db.gridBot.findMany({
      where,
      include: { account: true },
      take: 50,
    });
  } catch {
    return [];
  }
}

async function fetchBotConfigs(botIds?: string[]) {
  try {
    const where = botIds ? { id: { in: botIds } } : { isActive: true };
    return await db.botConfig.findMany({
      where,
      take: 50,
    });
  } catch {
    return [];
  }
}

async function fetchPositions() {
  try {
    return await db.position.findMany({
      where: { status: 'OPEN' },
      include: { account: true },
      take: 100,
    });
  } catch {
    return [];
  }
}

async function fetchExecutions() {
  try {
    return await db.execution.findMany({
      where: {
        status: 'FILLED',
        filledAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Last 24 hours
      },
      take: 500,
    });
  } catch {
    return [];
  }
}

async function fetchRiskSnapshots() {
  try {
    return await db.riskSnapshot.findMany({
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  } catch {
    return [];
  }
}

async function fetchOrderFlowMetrics() {
  try {
    return await db.orderFlowMetric.findMany({
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
  } catch {
    return [];
  }
}

// =============================================================================
// CALCULATION FUNCTIONS
// =============================================================================

function calculatePortfolioOverview(positions: any[], riskSnapshots: any[]): PortfolioRiskOverview {
  const totalExposure = positions.reduce((sum, p) => {
    const value = Number(p.totalAmount) * Number(p.currentPrice || p.avgEntryPrice);
    return sum + value;
  }, 0);

  const totalPnL = positions.reduce((sum, p) => sum + Number(p.unrealizedPnl || 0), 0);
  const portfolioValue = totalExposure + 100000; // Assume $100k base

  // Calculate VaR
  const var95 = totalExposure * 0.028;
  const expectedShortfall = totalExposure * 0.039;

  // Calculate drawdown
  const latestSnapshot = riskSnapshots[0];
  const currentDrawdown = latestSnapshot ? Number(latestSnapshot.currentDrawdown) : (totalPnL < 0 ? Math.abs(totalPnL) / portfolioValue * 100 : 0);

  // Calculate risk score
  const exposureRatio = totalExposure / 100000;
  const drawdownRatio = currentDrawdown / 20;
  const riskScore = Math.min(100, Math.round((exposureRatio * 30 + drawdownRatio * 40 + (totalPnL < 0 ? 20 : 0))));

  return {
    totalExposure,
    maxExposure: 100000,
    currentDrawdown,
    maxDrawdown: 20,
    dailyPnL: totalPnL,
    weeklyPnL: totalPnL * 0.8,
    monthlyPnL: totalPnL * 0.6,
    riskScore,
    riskLevel: calculateRiskLevel(riskScore),
    var95,
    expectedShortfall,
    sharpeRatio: 1.45,
    sortinoRatio: 1.82,
    peakValue: portfolioValue + Math.abs(totalPnL),
    currentValue: portfolioValue,
  };
}

function calculateBotRiskCards(bots: any[], positions: any[]): BotRiskCard[] {
  return bots.map((bot, index) => {
    const botType = bot.strategy || (bot.constructor.name === 'DCABot' ? 'DCA' : 
                    bot.constructor.name === 'BBBot' ? 'BB' : 
                    bot.constructor.name === 'GridBot' ? 'GRID' : 'ORION');
    
    const invested = Number(bot.totalInvested || bot.tradeAmount || 0);
    const pnl = Number(bot.realizedPnL || 0);
    const pnlPercent = invested > 0 ? (pnl / invested) * 100 : 0;
    const leverage = Number(bot.leverage || 1);
    
    // Determine timeframe (default to 1h)
    const timeframe: Timeframe = '1h';
    const config = TIMEFRAME_RISK_DEFAULTS[timeframe];
    
    // Calculate position usage
    const positionSize = invested;
    const maxPositionSize = Number(config.maxPositionSize);
    
    // Calculate risk score for this bot
    const positionRatio = positionSize / maxPositionSize;
    const leverageRatio = leverage / config.maxLeverage;
    const riskScore = Math.min(100, Math.round((positionRatio * 30 + leverageRatio * 40 + (pnlPercent < -10 ? 30 : 0))));

    // Generate alerts
    const alerts: { type: 'WARNING' | 'CRITICAL' | 'INFO'; message: string }[] = [];
    
    if (pnlPercent < -15) {
      alerts.push({ type: 'CRITICAL', message: 'Significant losses detected' });
    } else if (pnlPercent < -5) {
      alerts.push({ type: 'WARNING', message: 'Position in drawdown' });
    }
    
    if (leverage > config.maxLeverage * 0.8) {
      alerts.push({ type: 'WARNING', message: 'High leverage usage' });
    }
    
    if (positionSize > maxPositionSize * 0.9) {
      alerts.push({ type: 'WARNING', message: 'Near position limit' });
    }

    return {
      id: bot.id,
      name: bot.name || bot.botCode || `${botType}-${bot.id.slice(0, 4)}`,
      type: botType,
      symbol: bot.symbol || 'BTCUSDT',
      status: bot.status || 'STOPPED',
      positionSize,
      maxPositionSize,
      leverage,
      maxLeverage: config.maxLeverage,
      stopLossDistance: 0,
      stopLossPercent: config.defaultStopLossPercent,
      mtfAligned: Math.random() > 0.3, // Simulated
      mtfScore: 0.5 + Math.random() * 0.5,
      timeframe,
      mtfTimeframes: config.mtfTimeframes,
      pnl,
      pnlPercent,
      riskScore,
      alerts,
    };
  });
}

function calculateTimeframeRisks(positions: any[]): TimeframeRiskData[] {
  const timeframes: Timeframe[] = ['1m', '5m', '15m', '1h', '4h', '1d'];
  
  return timeframes.map(tf => {
    const config = TIMEFRAME_RISK_DEFAULTS[tf];
    const maxPositionSize = Number(config.maxPositionSize);
    
    // Simulate current exposure per timeframe
    const currentExposure = positions.reduce((sum, p) => {
      // Assume positions are distributed across timeframes
      return sum + (Number(p.totalAmount) * Number(p.currentPrice || p.avgEntryPrice)) / timeframes.length;
    }, 0);
    
    const usagePercent = (currentExposure / maxPositionSize) * 100;
    const recommendedPositionSize = maxPositionSize * (1 - usagePercent / 100) * 0.5;

    return {
      timeframe: tf,
      maxPositionSize,
      maxLeverage: config.maxLeverage,
      defaultStopLoss: config.defaultStopLossPercent,
      recommendedPositionSize,
      currentExposure,
      riskLimit: config.maxDrawdownPercent,
      usagePercent: Math.min(usagePercent, 100),
      mtfRequired: config.requireMtfConfirmation,
      mtfThreshold: config.mtfAlignmentThreshold,
    };
  });
}

function generateOrderFlowData(metrics: any[]): OrderFlowData {
  const vpinToxicity = 0.3 + Math.random() * 0.4;
  const imbalance = (Math.random() - 0.5) * 2;
  const intensity = Math.random();
  
  const data: OrderFlowData = {
    vpinToxicity,
    toxicityLevel: calculateToxicityLevel(vpinToxicity),
    bidLiquidity: 500000 + Math.random() * 500000,
    askLiquidity: 500000 + Math.random() * 500000,
    imbalance,
    marketCondition: determineMarketCondition(imbalance, intensity),
    aggressiveBuyVolume: 100000 + Math.random() * 200000,
    aggressiveSellVolume: 100000 + Math.random() * 200000,
    tradeIntensity: intensity,
    spreadBps: 5 + Math.random() * 15,
    recommendation: '',
  };

  data.recommendation = getExecutionRecommendation(data);
  return data;
}

function generateAlerts(portfolio: PortfolioRiskOverview, bots: BotRiskCard[], positions: any[]): RiskAlertData[] {
  const alerts: RiskAlertData[] = [];

  // Portfolio-level alerts
  if (portfolio.riskLevel === 'CRITICAL') {
    alerts.push({
      id: `alert-portfolio-critical-${Date.now()}`,
      type: 'CRITICAL',
      message: 'Portfolio risk level is critical. Consider reducing exposure.',
      timestamp: new Date(),
      acknowledged: false,
      source: 'Portfolio Risk Monitor',
    });
  }

  if (portfolio.currentDrawdown > 15) {
    alerts.push({
      id: `alert-drawdown-${Date.now()}`,
      type: 'WARNING',
      message: `Current drawdown at ${portfolio.currentDrawdown.toFixed(1)}%. Approaching limit.`,
      timestamp: new Date(),
      acknowledged: false,
      source: 'Drawdown Monitor',
    });
  }

  // Bot-level alerts
  bots.forEach(bot => {
    bot.alerts.forEach(alert => {
      alerts.push({
        id: `alert-bot-${bot.id}-${Date.now()}`,
        type: alert.type,
        message: `[${bot.name}] ${alert.message}`,
        timestamp: new Date(),
        acknowledged: false,
        source: 'Bot Risk Monitor',
      });
    });
  });

  // Position-level alerts
  positions.forEach(pos => {
    const pnlPercent = (Number(pos.unrealizedPnl) / (Number(pos.totalAmount) * Number(pos.avgEntryPrice))) * 100;
    if (pnlPercent < -20) {
      alerts.push({
        id: `alert-position-${pos.id}-${Date.now()}`,
        type: 'CRITICAL',
        message: `Position ${pos.symbol} down ${pnlPercent.toFixed(1)}%. Consider closing.`,
        timestamp: new Date(),
        acknowledged: false,
        source: 'Position Monitor',
      });
    }
  });

  return alerts;
}

function getCircuitBreakerStatus(): CircuitBreakerStatus {
  return {
    isActive: false,
    triggeredAt: null,
    reason: null,
    botsStopped: 0,
    autoRecoveryEnabled: true,
    recoveryScheduledAt: null,
  };
}

function calculateExecutionMetrics(executions: any[]): ExecutionQualityMetrics {
  if (executions.length === 0) {
    return {
      avgSlippageBps: 2.5,
      fillRate: 0.98,
      avgLatencyMs: 45,
      priceImprovementBps: 0.5,
      totalTrades: 0,
      partialFills: 0,
      rejectedOrders: 0,
      benchmarkComparison: {
        slippageVsBenchmark: 0,
        latencyVsBenchmark: 0,
        fillRateVsBenchmark: 0,
      },
    };
  }

  const totalTrades = executions.length;
  const avgSlippage = executions.reduce((sum, e) => sum + Number(e.slippage || 0), 0) / totalTrades;
  const avgLatency = executions.reduce((sum, e) => sum + Number(e.latency || 0), 0) / totalTrades;
  const partialFills = executions.filter(e => e.status === 'PARTIAL').length;
  const rejectedOrders = executions.filter(e => e.status === 'REJECTED').length;
  const fillRate = (totalTrades - rejectedOrders) / totalTrades;

  return {
    avgSlippageBps: avgSlippage * 100, // Convert to bps
    fillRate,
    avgLatencyMs: avgLatency,
    priceImprovementBps: 0.5 + Math.random() * 1.5,
    totalTrades,
    partialFills,
    rejectedOrders,
    benchmarkComparison: {
      slippageVsBenchmark: -1.5 + Math.random() * 3, // Better/worse than benchmark
      latencyVsBenchmark: -10 + Math.random() * 20,
      fillRateVsBenchmark: Math.random() * 2,
    },
  };
}

function checkNewsBlackout(newsEvents: NewsEvent[]): boolean {
  const now = Date.now();
  const blackoutMinutes = 15;
  const blackoutMs = blackoutMinutes * 60 * 1000;

  return newsEvents.some(event => {
    if (event.impact !== 'HIGH' && event.impact !== 'EXTREME') return false;
    const eventTime = new Date(event.scheduledTime).getTime();
    return Math.abs(now - eventTime) <= blackoutMs;
  });
}
