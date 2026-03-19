/**
 * Bot Timeframe API Routes
 * 
 * Endpoints for managing bot timeframe settings.
 * Supports updating and retrieving timeframe configuration for trading bots.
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
  getRecommendedHigherTimeframes,
  getTimeframeMs,
} from '@/lib/trading/types/timeframe';

// =============================================================================
// Types
// =============================================================================

interface TimeframeUpdateRequest {
  timeframe?: string;
  multiTimeframe?: string[];
  mtfAlignmentThreshold?: number;
}

interface TimeframeInfo {
  timeframe: Timeframe;
  multiTimeframe: Timeframe[];
  mtfAlignmentThreshold: number;
  timeframeMs: number;
  label: string;
  mtfLabels: string[];
  currentAlignment?: {
    score: number;
    isAligned: boolean;
    details: Record<Timeframe, { trend: string; weight: number }>;
  };
}

// =============================================================================
// GET /api/bots/[botId]/timeframe - Get bot timeframe info
// =============================================================================

export async function GET(
  request: NextRequest,
  { params }: { params: { botId: string } }
) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { botId } = params;

    // Find bot - check all bot types
    const bot = await findBot(botId, session.user.id!);

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
    }

    // Parse timeframe data
    const tfInfo = parseTimeframeFromBot(bot);

    // Get current MTF alignment status (placeholder - would need real-time data)
    const alignmentStatus = {
      score: 0.75,
      isAligned: true,
      details: {} as Record<Timeframe, { trend: string; weight: number }>,
    };

    // Add alignment details for each MTF
    for (const tf of tfInfo.multiTimeframe) {
      alignmentStatus.details[tf] = {
        trend: 'BULLISH',
        weight: getTimeframeWeight(tf, tfInfo.timeframe),
      };
    }

    return NextResponse.json({
      success: true,
      botId,
      botType: bot.type,
      timeframeInfo: {
        ...tfInfo,
        currentAlignment: alignmentStatus,
      },
      recommendations: {
        recommendedMTF: getRecommendedHigherTimeframes(tfInfo.timeframe),
        timeframeOptions: TIMEFRAME_ORDER,
      },
    });
  } catch (error) {
    console.error('Error fetching bot timeframe:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bot timeframe info' },
      { status: 500 }
    );
  }
}

// =============================================================================
// PATCH /api/bots/[botId]/timeframe - Update bot timeframe settings
// =============================================================================

export async function PATCH(
  request: NextRequest,
  { params }: { params: { botId: string } }
) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { botId } = params;
    const body: TimeframeUpdateRequest = await request.json();

    // Find bot
    const bot = await findBot(botId, session.user.id!);

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404 });
    }

    // Parse current timeframe data
    const currentTf = parseTimeframeFromBot(bot);
    let newTimeframe = currentTf.timeframe;
    let newMTF = currentTf.multiTimeframe;
    let newThreshold = currentTf.mtfAlignmentThreshold;

    // Validate and update timeframe
    if (body.timeframe) {
      if (!isValidTimeframe(body.timeframe)) {
        return NextResponse.json(
          { error: `Invalid timeframe: ${body.timeframe}` },
          { status: 400 }
        );
      }
      newTimeframe = body.timeframe as Timeframe;
    }

    // Validate and update multi-timeframe
    if (body.multiTimeframe !== undefined) {
      const validatedMTF: Timeframe[] = [];

      for (const tf of body.multiTimeframe) {
        if (!isValidTimeframe(tf)) {
          return NextResponse.json(
            { error: `Invalid multi-timeframe: ${tf}` },
            { status: 400 }
          );
        }

        if (!isHigherTimeframe(tf as Timeframe, newTimeframe)) {
          return NextResponse.json(
            {
              error: `Multi-timeframe ${tf} must be higher than main timeframe ${newTimeframe}`,
            },
            { status: 400 }
          );
        }

        validatedMTF.push(tf as Timeframe);
      }

      // Limit to max 3 MTF
      if (validatedMTF.length > 3) {
        return NextResponse.json(
          { error: 'Maximum 3 multi-timeframes allowed' },
          { status: 400 }
        );
      }

      newMTF = validatedMTF;
    } else if (body.timeframe && body.multiTimeframe === undefined) {
      // If timeframe changed but MTF not specified, clear MTF that are no longer valid
      newMTF = currentTf.multiTimeframe.filter((tf) =>
        isHigherTimeframe(tf, newTimeframe)
      );
    }

    // Validate and update threshold
    if (body.mtfAlignmentThreshold !== undefined) {
      if (
        body.mtfAlignmentThreshold < 0 ||
        body.mtfAlignmentThreshold > 1
      ) {
        return NextResponse.json(
          { error: 'MTF alignment threshold must be between 0 and 1' },
          { status: 400 }
        );
      }
      newThreshold = body.mtfAlignmentThreshold;
    }

    // Update bot with new timeframe data
    const updatedBot = await updateBotTimeframe(botId, bot.type, {
      timeframe: newTimeframe,
      multiTimeframe: newMTF,
      mtfAlignmentThreshold: newThreshold,
    });

    if (!updatedBot) {
      return NextResponse.json(
        { error: 'Failed to update bot' },
        { status: 500 }
      );
    }

    // Check if bot is running and needs restart
    const needsRestart = bot.status === 'RUNNING';
    if (needsRestart) {
      // In production, would trigger bot restart through bot manager
      console.log(`Bot ${botId} needs restart due to timeframe change`);
    }

    return NextResponse.json({
      success: true,
      botId,
      timeframeInfo: {
        timeframe: newTimeframe,
        multiTimeframe: newMTF,
        mtfAlignmentThreshold: newThreshold,
        timeframeMs: getTimeframeMs(newTimeframe),
        label: getTimeframeLabel(newTimeframe),
        mtfLabels: newMTF.map((tf) => getTimeframeLabel(tf)),
      },
      restartRequired: needsRestart,
      message: needsRestart
        ? 'Bot timeframe updated. Restart required to apply changes.'
        : 'Bot timeframe updated successfully.',
    });
  } catch (error) {
    console.error('Error updating bot timeframe:', error);
    return NextResponse.json(
      { error: 'Failed to update bot timeframe' },
      { status: 500 }
    );
  }
}

// =============================================================================
// Helper Functions
// =============================================================================

/**
 * Find bot by ID across all bot types.
 */
async function findBot(
  botId: string,
  userId: string
): Promise<{ type: string; status: string; description?: string | null } | null> {
  // Try DCA Bot
  const dcaBot = await db.dcaBot.findFirst({
    where: { id: botId, userId },
    select: { id: true, status: true, description: true },
  });

  if (dcaBot) {
    return { type: 'DCA', ...dcaBot };
  }

  // Try Grid Bot
  const gridBot = await db.gridBot.findFirst({
    where: { id: botId, userId },
    select: { id: true, status: true, description: true },
  });

  if (gridBot) {
    return { type: 'GRID', ...gridBot };
  }

  // Try BB Bot
  const bbBot = await db.bBBot.findFirst({
    where: { id: botId, userId },
    select: { id: true, status: true, description: true },
  });

  if (bbBot) {
    return { type: 'BB', ...bbBot };
  }

  // Try Vision Bot
  const visionBot = await db.visionBot.findFirst({
    where: { id: botId, userId },
    select: { id: true, status: true, description: true },
  });

  if (visionBot) {
    return { type: 'VISION', ...visionBot };
  }

  return null;
}

/**
 * Update bot timeframe data.
 */
async function updateBotTimeframe(
  botId: string,
  botType: string,
  tfData: {
    timeframe: Timeframe;
    multiTimeframe: Timeframe[];
    mtfAlignmentThreshold: number;
  }
): Promise<unknown> {
  const tfJson = JSON.stringify(tfData);

  switch (botType) {
    case 'DCA':
      return db.dcaBot.update({
        where: { id: botId },
        data: { description: tfJson },
      });

    case 'GRID':
      return db.gridBot.update({
        where: { id: botId },
        data: { description: tfJson },
      });

    case 'BB':
      return db.bBBot.update({
        where: { id: botId },
        data: { description: tfJson },
      });

    case 'VISION':
      return db.visionBot.update({
        where: { id: botId },
        data: { description: tfJson },
      });

    default:
      return null;
  }
}

/**
 * Parse timeframe data from bot.
 */
function parseTimeframeFromBot(bot: {
  type: string;
  status: string;
  description?: string | null;
}): TimeframeInfo {
  const defaultTimeframe: Timeframe = '1h';
  const defaultMTF: Timeframe[] = [];
  const defaultThreshold = 0.7;

  if (!bot.description) {
    return {
      timeframe: defaultTimeframe,
      multiTimeframe: defaultMTF,
      mtfAlignmentThreshold: defaultThreshold,
      timeframeMs: getTimeframeMs(defaultTimeframe),
      label: getTimeframeLabel(defaultTimeframe),
      mtfLabels: defaultMTF.map((tf) => getTimeframeLabel(tf)),
    };
  }

  try {
    const data = JSON.parse(bot.description);

    const timeframe: Timeframe =
      data.timeframe && isValidTimeframe(data.timeframe)
        ? data.timeframe
        : defaultTimeframe;

    const multiTimeframe: Timeframe[] = Array.isArray(data.multiTimeframe)
      ? data.multiTimeframe.filter(
          (tf: string) => isValidTimeframe(tf) && isHigherTimeframe(tf as Timeframe, timeframe)
        ) as Timeframe[]
      : defaultMTF;

    const mtfAlignmentThreshold: number =
      typeof data.mtfAlignmentThreshold === 'number' &&
      data.mtfAlignmentThreshold >= 0 &&
      data.mtfAlignmentThreshold <= 1
        ? data.mtfAlignmentThreshold
        : defaultThreshold;

    return {
      timeframe,
      multiTimeframe,
      mtfAlignmentThreshold,
      timeframeMs: getTimeframeMs(timeframe),
      label: getTimeframeLabel(timeframe),
      mtfLabels: multiTimeframe.map((tf) => getTimeframeLabel(tf)),
    };
  } catch {
    return {
      timeframe: defaultTimeframe,
      multiTimeframe: defaultMTF,
      mtfAlignmentThreshold: defaultThreshold,
      timeframeMs: getTimeframeMs(defaultTimeframe),
      label: getTimeframeLabel(defaultTimeframe),
      mtfLabels: defaultMTF.map((tf) => getTimeframeLabel(tf)),
    };
  }
}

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

/**
 * Get weight for timeframe in MTF analysis.
 */
function getTimeframeWeight(tf: Timeframe, mainTf: Timeframe): number {
  const tfIndex = getTimeframeIndex(tf);
  const mainIndex = getTimeframeIndex(mainTf);
  return 1 + (tfIndex - mainIndex) * 0.2;
}
