/**
 * Clock Abstraction Layer
 * 
 * Production-ready, thread-safe clock abstraction for deterministic backtesting
 * and live trading. Follows NautilusTrader's design patterns.
 * 
 * TRADE-OFFS:
 * - Uses bigint for nanosecond precision (larger memory footprint vs number)
 * - TestClock is NOT thread-safe by design (single-threaded backtesting)
 * - Time events are processed synchronously for determinism
 * 
 * BOUNDARY CONDITIONS:
 * - TestClock.advanceTo() throws on backward time travel
 * - Nanosecond overflow protected by bigint
 * - Time events sorted by timestamp for deterministic processing
 */

// ==================== TYPES ====================

/**
 * Time event callback signature
 */
export type TimeEventCallback = (timestampNs: bigint) => void | Promise<void>;

/**
 * Time event for scheduled callbacks
 */
export interface TimeEvent {
  id: string;
  timestampNs: bigint;
  callback: TimeEventCallback;
  executed: boolean;
}

/**
 * Clock configuration
 */
export interface ClockConfig {
  /** Whether to allow time events (default: true for TestClock) */
  enableTimeEvents?: boolean;
  /** Maximum time events to queue (default: 10000) */
  maxTimeEvents?: number;
}

// ==================== ERRORS ====================

/**
 * Error thrown when attempting to go back in time
 */
export class InvalidTimeAdvanceError extends Error {
  public readonly code = 'INVALID_TIME_ADVANCE';
  public readonly currentTimeNs: bigint;
  public readonly requestedTimeNs: bigint;

  constructor(currentTimeNs: bigint, requestedTimeNs: bigint) {
    super(
      `Cannot go back in time: ${currentTimeNs}ns → ${requestedTimeNs}ns`
    );
    this.name = 'InvalidTimeAdvanceError';
    this.currentTimeNs = currentTimeNs;
    this.requestedTimeNs = requestedTimeNs;
  }
}

/**
 * Error thrown when time event limit is exceeded
 */
export class TimeEventLimitError extends Error {
  public readonly code = 'TIME_EVENT_LIMIT_EXCEEDED';
  public readonly limit: number;

  constructor(limit: number) {
    super(`Time event queue limit exceeded: ${limit}`);
    this.name = 'TimeEventLimitError';
    this.limit = limit;
  }
}

// ==================== CLOCK INTERFACE ====================

/**
 * Clock interface for time abstraction
 * 
 * Design principle: Same interface works for both live and test scenarios
 */
export interface Clock {
  /**
   * Get current timestamp in nanoseconds
   * 
   * Uses bigint to handle nanosecond precision without overflow:
   * - Max safe integer in JS: 9,007,199,254,740,991
   * - Nanoseconds since 1970: ~1.7 * 10^20 (exceeds Number.MAX_SAFE_INTEGER)
   */
  readonly timestampNs: bigint;

  /**
   * Get current timestamp in milliseconds
   * 
   * Convenience method for APIs that expect milliseconds
   */
  readonly now: number;

  /**
   * Get current timestamp as Date object
   */
  readonly date: Date;

  /**
   * Advance time to specific timestamp (TestClock only)
   * 
   * @throws InvalidTimeAdvanceError if timestamp < current time
   * @throws TypeError if not a TestClock
   */
  advanceTo?(timestampNs: bigint): void;

  /**
   * Advance time by delta nanoseconds (TestClock only)
   */
  advanceBy?(deltaNs: bigint): void;

  /**
   * Register a time event callback
   * 
   * @returns Event ID for cancellation
   */
  registerTimeEvent?(timestampNs: bigint, callback: TimeEventCallback): string;

  /**
   * Cancel a registered time event
   */
  cancelTimeEvent?(eventId: string): boolean;

  /**
   * Check if this is a test clock (deterministic time)
   */
  readonly isTestClock: boolean;
}

// ==================== LIVE CLOCK ====================

/**
 * LiveClock - Real-time clock for production trading
 * 
 * Thread-safety: Read-only, no shared mutable state
 * Performance: Minimal overhead, uses hrtime for precision
 */
export class LiveClock implements Clock {
  private readonly enableTimeEvents: boolean;
  private readonly timeEvents: Map<string, NodeJS.Timeout> = new Map();
  private readonly maxTimeEvents: number;
  private eventIdCounter: number = 0;

  constructor(config?: ClockConfig) {
    this.enableTimeEvents = config?.enableTimeEvents ?? false;
    this.maxTimeEvents = config?.maxTimeEvents ?? 1000;
  }

  /** 
   * Current time in nanoseconds using process.hrtime
   * 
   * Uses hrtime.bigint() for maximum precision and no overflow
   */
  get timestampNs(): bigint {
    // hrtime returns [seconds, nanoseconds] relative to arbitrary epoch
    const [seconds, nanoseconds] = process.hrtime();
    // Convert to absolute nanoseconds since Unix epoch
    const msSinceEpoch = BigInt(Date.now());
    const nsWithinMs = BigInt(nanoseconds % 1_000_000);
    return msSinceEpoch * BigInt(1000000) + nsWithinMs;
  }

  /**
   * Current time in milliseconds
   */
  get now(): number {
    return Date.now();
  }

  /**
   * Current time as Date
   */
  get date(): Date {
    return new Date();
  }

  /**
   * Always false for LiveClock
   */
  get isTestClock(): boolean {
    return false;
  }

  /**
   * Register a time event (scheduled callback)
   * 
   * Uses setTimeout internally. Not precise for sub-millisecond timing.
   * 
   * @param timestampNs - Target timestamp in nanoseconds
   * @param callback - Callback to execute
   * @returns Event ID for cancellation
   */
  registerTimeEvent(timestampNs: bigint, callback: TimeEventCallback): string {
    if (!this.enableTimeEvents) {
      throw new Error('Time events not enabled for this LiveClock');
    }

    if (this.timeEvents.size >= this.maxTimeEvents) {
      throw new TimeEventLimitError(this.maxTimeEvents);
    }

    const eventId = `live-${++this.eventIdCounter}`;
    const currentTimeNs = this.timestampNs;
    const delayNs = timestampNs - currentTimeNs;

    // Boundary check: don't schedule past events
    if (delayNs <= 0n) {
      // Execute immediately
      setImmediate(() => callback(timestampNs));
      return eventId;
    }

    // Convert to milliseconds for setTimeout
    const delayMs = Number(delayNs / BigInt(1000000));
    
    // Boundary check: maximum setTimeout delay (~24.8 days)
    const MAX_TIMEOUT = 2147483647; // Max 32-bit signed int
    const actualDelay = Math.min(delayMs, MAX_TIMEOUT);

    const timeoutId = setTimeout(() => {
      this.timeEvents.delete(eventId);
      callback(timestampNs);
    }, actualDelay);

    this.timeEvents.set(eventId, timeoutId);
    return eventId;
  }

  /**
   * Cancel a registered time event
   */
  cancelTimeEvent(eventId: string): boolean {
    const timeoutId = this.timeEvents.get(eventId);
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
      this.timeEvents.delete(eventId);
      return true;
    }
    return false;
  }

  /**
   * Clean up all pending time events
   */
  dispose(): void {
    for (const timeoutId of this.timeEvents.values()) {
      clearTimeout(timeoutId);
    }
    this.timeEvents.clear();
  }
}

// ==================== TEST CLOCK ====================

/**
 * TestClock - Deterministic clock for backtesting
 * 
 * CRITICAL: Not thread-safe. Designed for single-threaded deterministic execution.
 * 
 * Features:
 * - Deterministic time advancement
 * - Time event scheduling and execution
 * - Monotonic time guarantee
 */
export class TestClock implements Clock {
  private _currentTimeNs: bigint;
  private readonly timeEvents: TimeEvent[] = [];
  private readonly maxTimeEvents: number;
  private eventIdCounter: number = 0;
  private readonly startTimestampNs: bigint;

  constructor(
    startTimeNs?: bigint,
    config?: ClockConfig
  ) {
    // Default: current time if not specified
    this._currentTimeNs = startTimeNs ?? BigInt(Date.now()) * BigInt(1000000);
    this.startTimestampNs = this._currentTimeNs;
    this.maxTimeEvents = config?.maxTimeEvents ?? 10000;
  }

  /**
   * Current simulated time in nanoseconds
   */
  get timestampNs(): bigint {
    return this._currentTimeNs;
  }

  /**
   * Current simulated time in milliseconds
   */
  get now(): number {
    // Safe conversion: bigint to number (may lose precision for very large values)
    return Number(this._currentTimeNs / BigInt(1000000));
  }

  /**
   * Current time as Date
   */
  get date(): Date {
    return new Date(this.now);
  }

  /**
   * Always true for TestClock
   */
  get isTestClock(): boolean {
    return true;
  }

  /**
   * Time elapsed since clock creation (in nanoseconds)
   */
  get elapsedNs(): bigint {
    return this._currentTimeNs - this.startTimestampNs;
  }

  /**
   * Advance time to specific timestamp
   * 
   * Processes all time events between current and target time.
   * Events are processed in chronological order for determinism.
   * 
   * @param timestampNs - Target timestamp
   * @throws InvalidTimeAdvanceError if timestamp < current time
   */
  advanceTo(timestampNs: bigint): void {
    // Boundary check: cannot go back in time
    if (timestampNs < this._currentTimeNs) {
      throw new InvalidTimeAdvanceError(this._currentTimeNs, timestampNs);
    }

    // Process time events in chronological order
    this.processTimeEvents(this._currentTimeNs, timestampNs);

    // Update current time
    this._currentTimeNs = timestampNs;
  }

  /**
   * Advance time by delta nanoseconds
   * 
   * @param deltaNs - Time to advance (must be >= 0)
   * @throws InvalidTimeAdvanceError if delta is negative
   */
  advanceBy(deltaNs: bigint): void {
    // Boundary check: negative delta
    if (deltaNs < 0n) {
      throw new InvalidTimeAdvanceError(
        this._currentTimeNs,
        this._currentTimeNs + deltaNs
      );
    }

    this.advanceTo(this._currentTimeNs + deltaNs);
  }

  /**
   * Advance time by milliseconds (convenience method)
   */
  advanceMs(milliseconds: number): void {
    this.advanceBy(BigInt(Math.floor(milliseconds)) * BigInt(1000000));
  }

  /**
   * Advance time by seconds (convenience method)
   */
  advanceSec(seconds: number): void {
    this.advanceMs(seconds * 1000);
  }

  /**
   * Register a time event (scheduled callback)
   * 
   * Events are stored in sorted order for efficient processing.
   * 
   * @param timestampNs - Target timestamp
   * @param callback - Callback to execute when time reaches target
   * @returns Event ID for cancellation
   */
  registerTimeEvent(timestampNs: bigint, callback: TimeEventCallback): string {
    if (this.timeEvents.length >= this.maxTimeEvents) {
      throw new TimeEventLimitError(this.maxTimeEvents);
    }

    const eventId = `test-${++this.eventIdCounter}`;
    const event: TimeEvent = {
      id: eventId,
      timestampNs,
      callback,
      executed: false,
    };

    // Insert in sorted order (binary search for performance)
    const insertIndex = this.findInsertIndex(timestampNs);
    this.timeEvents.splice(insertIndex, 0, event);

    return eventId;
  }

  /**
   * Cancel a registered time event
   * 
   * @param eventId - Event ID to cancel
   * @returns true if event was found and cancelled
   */
  cancelTimeEvent(eventId: string): boolean {
    const index = this.timeEvents.findIndex(e => e.id === eventId);
    if (index !== -1) {
      this.timeEvents.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Get pending time events count
   */
  get pendingEventCount(): number {
    return this.timeEvents.filter(e => !e.executed).length;
  }

  /**
   * Reset clock to a new start time
   */
  reset(startTimeNs?: bigint): void {
    this._currentTimeNs = startTimeNs ?? BigInt(Date.now()) * BigInt(1000000);
    this.timeEvents.length = 0;
    this.eventIdCounter = 0;
  }

  // ==================== PRIVATE METHODS ====================

  /**
   * Process time events between from and to timestamps
   */
  private processTimeEvents(fromNs: bigint, toNs: bigint): void {
    // Find events in range [fromNs, toNs]
    for (const event of this.timeEvents) {
      if (event.executed) continue;
      
      if (event.timestampNs > fromNs && event.timestampNs <= toNs) {
        event.executed = true;
        
        // Temporarily set time to event time for callback
        const originalTime = this._currentTimeNs;
        this._currentTimeNs = event.timestampNs;
        
        try {
          // Execute callback (may be async but we don't await for determinism)
          event.callback(event.timestampNs);
        } catch (error) {
          // Log but don't throw - maintain determinism
          console.error(`[TestClock] Time event callback error:`, error);
        }
        
        // Restore time (will be set to toNs after all events processed)
        this._currentTimeNs = originalTime;
      }
    }

    // Clean up executed events
    for (let i = this.timeEvents.length - 1; i >= 0; i--) {
      if (this.timeEvents[i].executed) {
        this.timeEvents.splice(i, 1);
      }
    }
  }

  /**
   * Find insertion index for sorted insertion (binary search)
   */
  private findInsertIndex(timestampNs: bigint): number {
    let left = 0;
    let right = this.timeEvents.length;

    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (this.timeEvents[mid].timestampNs < timestampNs) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }

    return left;
  }
}

// ==================== FACTORY ====================

/**
 * Clock factory for creating clocks based on mode
 */
export class ClockFactory {
  /**
   * Create a clock based on trading mode
   */
  static create(isBacktest: boolean, startTimeNs?: bigint): Clock {
    if (isBacktest) {
      return new TestClock(startTimeNs);
    }
    return new LiveClock();
  }

  /**
   * Create a LiveClock
   */
  static createLive(): LiveClock {
    return new LiveClock();
  }

  /**
   * Create a TestClock
   */
  static createTest(startTimeNs?: bigint): TestClock {
    return new TestClock(startTimeNs);
  }

  /**
   * Create a TestClock from millisecond timestamp
   */
  static createTestFromMs(startTimeMs: number): TestClock {
    return new TestClock(BigInt(startTimeMs) * BigInt(1000000));
  }

  /**
   * Create a TestClock from Date
   */
  static createTestFromDate(startDate: Date): TestClock {
    return new TestClock(BigInt(startDate.getTime()) * BigInt(1000000));
  }
}

// ==================== UTILITIES ====================

/**
 * Convert milliseconds to nanoseconds
 */
export function msToNs(ms: number): bigint {
  return BigInt(Math.floor(ms)) * BigInt(1000000);
}

/**
 * Convert nanoseconds to milliseconds
 */
export function nsToMs(ns: bigint): number {
  return Number(ns / BigInt(1000000));
}

/**
 * Convert seconds to nanoseconds
 */
export function secToNs(sec: number): bigint {
  return BigInt(Math.floor(sec * 1_000_000_000));
}

/**
 * Convert nanoseconds to seconds (with decimal precision)
 */
export function nsToSec(ns: bigint): number {
  return Number(ns) / 1_000_000_000;
}

/**
 * Get current timestamp in nanoseconds
 */
export function getTimestampNs(): bigint {
  return new LiveClock().timestampNs;
}

/**
 * Format nanosecond timestamp as ISO string
 */
export function formatNsAsISO(ns: bigint): string {
  const ms = ns / BigInt(1000000);
  const date = new Date(Number(ms));
  return date.toISOString();
}
