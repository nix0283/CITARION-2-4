/**
 * Order Flow Analytics API Endpoint
 * 
 * Provides real-time order flow analysis including VPIN, liquidity analysis,
 * and execution recommendations for trading operations.
 * 
 * @module app/api/order-flow/route
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  OrderFlowAnalyzer,
  type OrderBookSnapshot,
  type Trade,
  type LiquidityAnalysis,
  type VPINMetrics,
  type ExecutionRecommendation,
  type AggressiveFlowResult,
  type PriceMovementPrediction,
} from '@/lib/trading/order-flow/analytics';

// ============================================================================
// IN-MEMORY ANALYZER STORAGE
// ============================================================================

/**
 * Global analyzer instances per symbol
 * In production, this would be Redis or similar distributed cache
 */
const analyzers = new Map<string, OrderFlowAnalyzer>();

/**
 * Get or create analyzer for a symbol
 */
function getAnalyzer(symbol: string): OrderFlowAnalyzer {
  let analyzer = analyzers.get(symbol);
  if (!analyzer) {
    analyzer = new OrderFlowAnalyzer({
      maxBookSnapshots: 500,
      maxTrades: 5000,
      vpinBucketCount: 50,
    });
    analyzers.set(symbol, analyzer);
  }
  return analyzer;
}

// ============================================================================
// API TYPES
// ============================================================================

/**
 * Request body for updating order book
 */
interface UpdateOrderBookRequest {
  action: 'update_book';
  symbol: string;
  orderBook: OrderBookSnapshot;
}

/**
 * Request body for recording trades
 */
interface RecordTradesRequest {
  action: 'record_trades';
  symbol: string;
  trades: Trade[];
}

/**
 * Request body for getting analysis
 */
interface GetAnalysisRequest {
  action: 'analyze';
  symbol: string;
  depthPercent?: number;
  predictionHorizonMs?: number;
}

/**
 * Request body for execution recommendation
 */
interface GetRecommendationRequest {
  action: 'recommend';
  symbol: string;
  side: 'BUY' | 'SELL';
  size: number;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH';
}

/**
 * Request body for clearing analyzer
 */
interface ClearAnalyzerRequest {
  action: 'clear';
  symbol: string;
}

type RequestBody =
  | UpdateOrderBookRequest
  | RecordTradesRequest
  | GetAnalysisRequest
  | GetRecommendationRequest
  | ClearAnalyzerRequest;

/**
 * Full analysis response
 */
interface AnalysisResponse {
  success: true;
  data: {
    liquidity: LiquidityAnalysis;
    vpin: VPINMetrics;
    aggressiveFlow: AggressiveFlowResult;
    recommendation: ExecutionRecommendation;
    prediction?: PriceMovementPrediction;
    timestamp: number;
  };
  stats: {
    bookSnapshots: number;
    trades: number;
    vpinBuckets: number;
  };
}

// ============================================================================
// POST HANDLER
// ============================================================================

/**
 * Handle order flow analysis requests
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: RequestBody = await request.json();

    switch (body.action) {
      case 'update_book':
        return handleUpdateBook(body);
      case 'record_trades':
        return handleRecordTrades(body);
      case 'analyze':
        return handleAnalyze(body);
      case 'recommend':
        return handleRecommend(body);
      case 'clear':
        return handleClear(body);
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Order flow API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * Handle order book update
 */
function handleUpdateBook(body: UpdateOrderBookRequest): NextResponse {
  const { symbol, orderBook } = body;
  const analyzer = getAnalyzer(symbol);

  analyzer.updateOrderBook(orderBook);

  return NextResponse.json({
    success: true,
    message: 'Order book updated',
    stats: analyzer.getStats(),
  });
}

/**
 * Handle trade recording
 */
function handleRecordTrades(body: RecordTradesRequest): NextResponse {
  const { symbol, trades } = body;
  const analyzer = getAnalyzer(symbol);

  for (const trade of trades) {
    analyzer.recordTrade(trade);
  }

  return NextResponse.json({
    success: true,
    message: `Recorded ${trades.length} trades`,
    stats: analyzer.getStats(),
  });
}

/**
 * Handle full analysis request
 */
function handleAnalyze(body: GetAnalysisRequest): NextResponse {
  const { symbol, depthPercent, predictionHorizonMs } = body;
  const analyzer = getAnalyzer(symbol);
  const stats = analyzer.getStats();

  // Check if we have enough data
  if (stats.bookSnapshots === 0) {
    return NextResponse.json(
      {
        success: false,
        error: 'No order book data available. Update order book first.',
      },
      { status: 400 }
    );
  }

  // Get all analysis components
  const liquidity = analyzer.analyzeLiquidity(depthPercent);
  const vpin = analyzer.calculateVPIN();
  const aggressiveFlow = analyzer.getAggressiveFlow();
  const recommendation = analyzer.getExecutionRecommendation('BUY', 1000, 'MEDIUM');
  const prediction = analyzer.predictPriceMovement(predictionHorizonMs ?? 5000);

  const response: AnalysisResponse = {
    success: true,
    data: {
      liquidity,
      vpin,
      aggressiveFlow,
      recommendation,
      prediction,
      timestamp: Date.now(),
    },
    stats,
  };

  return NextResponse.json(response);
}

/**
 * Handle execution recommendation request
 */
function handleRecommend(body: GetRecommendationRequest): NextResponse {
  const { symbol, side, size, urgency } = body;
  const analyzer = getAnalyzer(symbol);

  const recommendation = analyzer.getExecutionRecommendation(side, size, urgency);

  return NextResponse.json({
    success: true,
    recommendation,
    stats: analyzer.getStats(),
  });
}

/**
 * Handle clear analyzer request
 */
function handleClear(body: ClearAnalyzerRequest): NextResponse {
  const { symbol } = body;

  analyzers.delete(symbol);

  return NextResponse.json({
    success: true,
    message: `Analyzer cleared for ${symbol}`,
  });
}

// ============================================================================
// GET HANDLER
// ============================================================================

/**
 * Get current analyzer stats for a symbol
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    // Return all analyzer stats
    const allStats = Object.fromEntries(
      Array.from(analyzers.entries()).map(([sym, analyzer]) => [
        sym,
        analyzer.getStats(),
      ])
    );

    return NextResponse.json({
      success: true,
      analyzers: allStats,
      count: analyzers.size,
    });
  }

  const analyzer = analyzers.get(symbol);

  if (!analyzer) {
    return NextResponse.json({
      success: true,
      exists: false,
      message: `No analyzer found for ${symbol}`,
    });
  }

  // Get quick analysis
  const stats = analyzer.getStats();
  const liquidity = analyzer.analyzeLiquidity();
  const vpin = analyzer.calculateVPIN();
  const ofi = analyzer.getOFI();
  const flow = analyzer.getAggressiveFlow();

  return NextResponse.json({
    success: true,
    exists: true,
    symbol,
    stats,
    quickAnalysis: {
      toxicity: vpin.toxicity,
      liquidityScore: liquidity.liquidityScore,
      ofi,
      buyRatio: flow.buyRatio,
      sellRatio: flow.sellRatio,
      midPrice: liquidity.midPrice,
      spread: liquidity.effectiveSpread,
    },
  });
}
