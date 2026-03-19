/**
 * DCA Bot API Routes
 * 
 * Endpoints for managing DCA (Dollar Cost Averaging) trading bots.
 * Enhanced with multi-timeframe support.
 */

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import {
  Timeframe,
  TIMEFRAME_ORDER,
  getTimeframeIndex,
  isHigherTimeframe,
  isValidTimeframe,
} from '@/lib/trading/types/timeframe';

// Default timeframe for DCA bots
const DEFAULT_TIMEFRAME: Timeframe = '1h';

// =============================================================================
// GET /api/bots/dca - List all DCA bots
// =============================================================================

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    // Use query param userId or session user id
    const targetUserId = userId || session.user.id;

    const bots = await db.dcaBot.findMany({
      where: { userId: targetUserId! },
      include: {
        dcaOrders: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Parse and validate timeframe data for each bot
    const parsedBots = bots.map((bot) => {
      // Parse timeframe from notes or use default
      let timeframe: Timeframe = DEFAULT_TIMEFRAME;
      let multiTimeframe: Timeframe[] = [];

      // Try to parse timeframe from description (temporary storage)
      if (bot.description) {
        try {
          const tfData = JSON.parse(bot.description);
          if (tfData.timeframe && isValidTimeframe(tfData.timeframe)) {
            timeframe = tfData.timeframe;
          }
          if (Array.isArray(tfData.multiTimeframe)) {
            multiTimeframe = tfData.multiTimeframe.filter((tf: string) =>
              isValidTimeframe(tf)
            ) as Timeframe[];
          }
        } catch {
          // Not JSON, ignore
        }
      }

      return {
        ...bot,
        timeframe,
        multiTimeframe,
        timeframeInfo: {
          label: getTimeframeLabel(timeframe),
          index: getTimeframeIndex(timeframe),
          mtfCount: multiTimeframe.length,
        },
      };
    });

    return NextResponse.json({ bots: parsedBots });
  } catch (error) {
    console.error('Error fetching DCA bots:', error);
    return NextResponse.json(
      { error: 'Failed to fetch DCA bots' },
      { status: 500 }
    );
  }
}

// =============================================================================
// POST /api/bots/dca - Create new DCA bot
// =============================================================================

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      name,
      symbol,
      exchange,
      accountType,
      baseOrderAmount,
      baseOrderType,
      safetyOrdersEnabled,
      safetyOrdersCount,
      safetyOrderPriceDeviation,
      safetyOrderVolumeScale,
      maxSafetyOrders,
      takeProfitEnabled,
      takeProfitPercent,
      takeProfitType,
      stopLossEnabled,
      stopLossPercent,
      trailingStopEnabled,
      trailingStopActivation,
      trailingStopDistance,
      averagingEnabled,
      averagingThreshold,
      averagingScale,
      leverage,
      maxDrawdown,
      maxDailyLoss,
      maxOpenTime,
      // Timeframe fields
      timeframe,
      multiTimeframe,
    } = body;

    // Validate timeframe
    let validatedTimeframe: Timeframe = DEFAULT_TIMEFRAME;
    if (timeframe && isValidTimeframe(timeframe)) {
      validatedTimeframe = timeframe as Timeframe;
    } else if (timeframe) {
      return NextResponse.json(
        { error: `Invalid timeframe: ${timeframe}` },
        { status: 400 }
      );
    }

    // Validate multi-timeframe (must be higher than main)
    let validatedMTF: Timeframe[] = [];
    if (Array.isArray(multiTimeframe)) {
      for (const tf of multiTimeframe) {
        if (!isValidTimeframe(tf)) {
          return NextResponse.json(
            { error: `Invalid multi-timeframe: ${tf}` },
            { status: 400 }
          );
        }

        if (!isHigherTimeframe(tf as Timeframe, validatedTimeframe)) {
          return NextResponse.json(
            {
              error: `Multi-timeframe ${tf} must be higher than main timeframe ${validatedTimeframe}`,
            },
            { status: 400 }
          );
        }

        validatedMTF.push(tf as Timeframe);
      }

      // Limit MTF to max 3
      if (validatedMTF.length > 3) {
        validatedMTF = validatedMTF.slice(0, 3);
      }
    }

    // Get account ID
    const account = await db.account.findFirst({
      where: {
        userId: session.user.id!,
        exchangeId: exchange || 'binance',
        accountType: accountType || 'DEMO',
      },
    });

    if (!account) {
      return NextResponse.json(
        { error: 'Account not found' },
        { status: 400 }
      );
    }

    // Store timeframe data in description temporarily
    // (In production, add timeframe and multiTimeframe fields to schema)
    const timeframeData = {
      timeframe: validatedTimeframe,
      multiTimeframe: validatedMTF,
    };

    const bot = await db.dcaBot.create({
      data: {
        userId: session.user.id!,
        accountId: account.id,
        name,
        description: JSON.stringify(timeframeData),
        symbol,
        exchangeId: exchange || 'binance',
        direction: 'LONG',
        entryType: 'MARKET',
        baseAmount: baseOrderAmount || 100,
        dcaLevels: safetyOrdersCount || 5,
        dcaPercent: safetyOrderPriceDeviation || 5,
        dcaMultiplier: safetyOrderVolumeScale || 1.5,
        tpType: 'PERCENT',
        tpValue: takeProfitPercent || 10,
        slEnabled: stopLossEnabled ?? false,
        slValue: stopLossPercent,
        leverage: leverage || 1,
        marginMode: 'ISOLATED',
        trailingEnabled: trailingStopEnabled || false,
        trailingPercent: trailingStopDistance,
        status: 'STOPPED',
        totalInvested: 0,
        totalAmount: 0,
        realizedPnL: 0,
        totalTrades: 0,
      },
    });

    // Return bot with parsed timeframe
    return NextResponse.json(
      {
        bot: {
          ...bot,
          timeframe: validatedTimeframe,
          multiTimeframe: validatedMTF,
          timeframeInfo: {
            label: getTimeframeLabel(validatedTimeframe),
            index: getTimeframeIndex(validatedTimeframe),
            mtfCount: validatedMTF.length,
          },
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating DCA bot:', error);
    return NextResponse.json(
      { error: 'Failed to create DCA bot' },
      { status: 500 }
    );
  }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Get human-readable label for timeframe.
 */
function getTimeframeLabel(timeframe: Timeframe): string {
  const labels: Record<Timeframe, string> = {
    '1m': '1 Minute',
    '3m': '3 Minutes',
    '5m': '5 Minutes',
    '15m': '15 Minutes',
    '30m': '30 Minutes',
    '1h': '1 Hour',
    '2h': '2 Hours',
    '4h': '4 Hours',
    '6h': '6 Hours',
    '12h': '12 Hours',
    '1d': '1 Day',
    '3d': '3 Days',
    '1w': '1 Week',
    '1M': '1 Month',
  };
  return labels[timeframe] || timeframe;
}
