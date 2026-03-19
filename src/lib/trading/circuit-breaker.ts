/**
 * Circuit Breaker Pattern for Trading Operations
 * 
 * Implements the circuit breaker pattern to prevent cascading failures
 * in trading operations. When failures exceed threshold, circuit opens
 * and blocks all operations until reset timeout passes.
 * 
 * States:
 * - CLOSED: Normal operation, all requests pass through
 * - OPEN: All requests blocked, waiting for reset timeout
 * - HALF_OPEN: Testing if service recovered, limited requests allowed
 * 
 * Inspired by resilience4j and institutional trading systems.
 */

import { db } from '@/lib/db';

// ==================== TYPES ====================

export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export interface CircuitBreakerConfig {
  /** Number of failures before opening circuit */
  failureThreshold: number;
  /** Number of successes in HALF_OPEN to close circuit */
  successThreshold: number;
  /** Time in ms before attempting to close circuit */
  resetTimeMs: number;
  /** Time in ms for HALF_OPEN state before returning to OPEN */
  halfOpenTimeMs: number;
  /** Whether to log state changes to database */
  logStateChanges: boolean;
  /** Custom error classifier */
  shouldCountFailure?: (error: Error) => boolean;
}

export interface CircuitBreakerStats {
  state: CircuitState;
  failures: number;
  successes: number;
  lastFailureTime: Date | null;
  lastSuccessTime: Date | null;
  totalRequests: number;
  totalFailures: number;
  totalSuccesses: number;
  lastStateChange: Date | null;
}

export interface CircuitBreakerEvent {
  type: 'STATE_CHANGE' | 'FAILURE' | 'SUCCESS' | 'BLOCKED';
  previousState?: CircuitState;
  newState?: CircuitState;
  error?: string;
  timestamp: Date;
}

// ==================== DEFAULT CONFIG ====================

const DEFAULT_CONFIG: CircuitBreakerConfig = {
  failureThreshold: 5,
  successThreshold: 3,
  resetTimeMs: 60000, // 1 minute
  halfOpenTimeMs: 30000, // 30 seconds
  logStateChanges: true,
};

// ==================== CIRCUIT BREAKER CLASS ====================

/**
 * Circuit Breaker for protecting trading operations
 * 
 * Usage:
 * ```typescript
 * const circuitBreaker = new CircuitBreaker('binance', {
 *   failureThreshold: 5,
 *   resetTimeMs: 60000
 * });
 * 
 * // Wrap trading operations
 * const result = await circuitBreaker.execute(async () => {
 *   return await exchangeClient.createOrder(params);
 * });
 * ```
 */
export class CircuitBreaker {
  private state: CircuitState = 'CLOSED';
  private failures = 0;
  private successes = 0;
  private lastFailureTime: Date | null = null;
  private lastSuccessTime: Date | null = null;
  private lastStateChange: Date | null = null;
  private totalRequests = 0;
  private totalFailures = 0;
  private totalSuccesses = 0;
  private halfOpenStartTime: Date | null = null;
  private events: CircuitBreakerEvent[] = [];
  private readonly maxEvents = 100;

  constructor(
    private readonly name: string,
    private readonly config: CircuitBreakerConfig = DEFAULT_CONFIG
  ) {
    this.lastStateChange = new Date();
  }

  /**
   * Execute an operation with circuit breaker protection
   */
  async execute<T>(operation: () => Promise<T>): Promise<T> {
    this.totalRequests++;

    // Check if circuit is open
    if (this.state === 'OPEN') {
      const timeSinceLastFailure = this.lastFailureTime
        ? Date.now() - this.lastFailureTime.getTime()
        : Infinity;

      if (timeSinceLastFailure >= this.config.resetTimeMs) {
        // Try to transition to HALF_OPEN
        this.transitionTo('HALF_OPEN');
      } else {
        // Circuit is still open, block the request
        this.recordEvent({
          type: 'BLOCKED',
          timestamp: new Date(),
        });
        throw new CircuitBreakerOpenError(
          `Circuit breaker [${this.name}] is OPEN. ` +
          `Retry after ${Math.ceil((this.config.resetTimeMs - timeSinceLastFailure) / 1000)}s`
        );
      }
    }

    // Check HALF_OPEN timeout
    if (this.state === 'HALF_OPEN') {
      const timeInHalfOpen = this.halfOpenStartTime
        ? Date.now() - this.halfOpenStartTime.getTime()
        : 0;

      if (timeInHalfOpen >= this.config.halfOpenTimeMs) {
        // HALF_OPEN timeout, go back to OPEN
        this.transitionTo('OPEN');
        throw new CircuitBreakerOpenError(
          `Circuit breaker [${this.name}] HALF_OPEN timeout exceeded`
        );
      }
    }

    // Execute the operation
    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure(error as Error);
      throw error;
    }
  }

  /**
   * Handle successful operation
   */
  private onSuccess(): void {
    this.successes++;
    this.totalSuccesses++;
    this.lastSuccessTime = new Date();

    this.recordEvent({
      type: 'SUCCESS',
      timestamp: new Date(),
    });

    if (this.state === 'HALF_OPEN') {
      if (this.successes >= this.config.successThreshold) {
        // Enough successes, close the circuit
        this.transitionTo('CLOSED');
      }
    } else if (this.state === 'CLOSED') {
      // Reset failure counter on success
      this.failures = 0;
    }
  }

  /**
   * Handle failed operation
   */
  private onFailure(error: Error): void {
    // Check if this error should count as a failure
    if (this.config.shouldCountFailure && !this.config.shouldCountFailure(error)) {
      return;
    }

    this.failures++;
    this.totalFailures++;
    this.lastFailureTime = new Date();

    this.recordEvent({
      type: 'FAILURE',
      error: error.message,
      timestamp: new Date(),
    });

    if (this.state === 'HALF_OPEN') {
      // Any failure in HALF_OPEN opens the circuit immediately
      this.transitionTo('OPEN');
    } else if (this.state === 'CLOSED') {
      if (this.failures >= this.config.failureThreshold) {
        // Threshold exceeded, open the circuit
        this.transitionTo('OPEN');
      }
    }
  }

  /**
   * Transition to a new state
   */
  private transitionTo(newState: CircuitState): void {
    const previousState = this.state;
    this.state = newState;
    this.lastStateChange = new Date();

    if (newState === 'HALF_OPEN') {
      this.halfOpenStartTime = new Date();
      this.successes = 0;
    } else if (newState === 'CLOSED') {
      this.failures = 0;
      this.successes = 0;
      this.halfOpenStartTime = null;
    } else if (newState === 'OPEN') {
      this.successes = 0;
      this.halfOpenStartTime = null;
    }

    this.recordEvent({
      type: 'STATE_CHANGE',
      previousState,
      newState,
      timestamp: new Date(),
    });

    // Log state change to database if enabled
    if (this.config.logStateChanges) {
      this.logStateChange(previousState, newState).catch(err => {
        console.error('[CircuitBreaker] Failed to log state change:', err);
      });
    }

    console.log(
      `[CircuitBreaker] [${this.name}] State changed: ${previousState} -> ${newState}`
    );
  }

  /**
   * Log state change to database
   */
  private async logStateChange(
    previousState: CircuitState,
    newState: CircuitState
  ): Promise<void> {
    try {
      await db.systemLog.create({
        data: {
          level: newState === 'OPEN' ? 'ERROR' : 'INFO',
          category: 'CIRCUIT_BREAKER',
          message: `Circuit breaker [${this.name}] state change: ${previousState} -> ${newState}`,
          details: JSON.stringify({
            name: this.name,
            previousState,
            newState,
            failures: this.failures,
            totalFailures: this.totalFailures,
            config: this.config,
          }),
        },
      });
    } catch {
      // Silently fail if database is unavailable
    }
  }

  /**
   * Record an event
   */
  private recordEvent(event: CircuitBreakerEvent): void {
    this.events.push(event);
    if (this.events.length > this.maxEvents) {
      this.events.shift();
    }
  }

  // ==================== PUBLIC METHODS ====================

  /**
   * Get current state
   */
  getState(): CircuitState {
    return this.state;
  }

  /**
   * Get statistics
   */
  getStats(): CircuitBreakerStats {
    return {
      state: this.state,
      failures: this.failures,
      successes: this.successes,
      lastFailureTime: this.lastFailureTime,
      lastSuccessTime: this.lastSuccessTime,
      totalRequests: this.totalRequests,
      totalFailures: this.totalFailures,
      totalSuccesses: this.totalSuccesses,
      lastStateChange: this.lastStateChange,
    };
  }

  /**
   * Get recent events
   */
  getEvents(limit: number = 20): CircuitBreakerEvent[] {
    return this.events.slice(-limit);
  }

  /**
   * Force open the circuit (admin override)
   */
  forceOpen(): void {
    if (this.state !== 'OPEN') {
      this.transitionTo('OPEN');
    }
  }

  /**
   * Force close the circuit (admin override)
   */
  forceClose(): void {
    if (this.state !== 'CLOSED') {
      this.transitionTo('CLOSED');
    }
  }

  /**
   * Reset all counters
   */
  reset(): void {
    this.failures = 0;
    this.successes = 0;
    this.transitionTo('CLOSED');
  }

  /**
   * Check if circuit allows requests
   */
  isAllowed(): boolean {
    if (this.state === 'CLOSED') return true;
    if (this.state === 'OPEN') {
      const timeSinceLastFailure = this.lastFailureTime
        ? Date.now() - this.lastFailureTime.getTime()
        : Infinity;
      return timeSinceLastFailure >= this.config.resetTimeMs;
    }
    // HALF_OPEN allows limited testing
    return true;
  }

  /**
   * Get time until circuit may close
   */
  getTimeUntilReset(): number {
    if (this.state === 'CLOSED') return 0;
    if (this.state === 'HALF_OPEN') return 0;

    const timeSinceLastFailure = this.lastFailureTime
      ? Date.now() - this.lastFailureTime.getTime()
      : Infinity;

    return Math.max(0, this.config.resetTimeMs - timeSinceLastFailure);
  }
}

// ==================== CUSTOM ERROR ====================

/**
 * Error thrown when circuit breaker is open
 */
export class CircuitBreakerOpenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CircuitBreakerOpenError';
  }
}

// ==================== CIRCUIT BREAKER MANAGER ====================

/**
 * Manages multiple circuit breakers per exchange/operation
 */
export class CircuitBreakerManager {
  private static instance: CircuitBreakerManager;
  private breakers: Map<string, CircuitBreaker> = new Map();

  private constructor() {}

  static getInstance(): CircuitBreakerManager {
    if (!CircuitBreakerManager.instance) {
      CircuitBreakerManager.instance = new CircuitBreakerManager();
    }
    return CircuitBreakerManager.instance;
  }

  /**
   * Get or create a circuit breaker
   */
  getBreaker(name: string, config?: Partial<CircuitBreakerConfig>): CircuitBreaker {
    let breaker = this.breakers.get(name);
    if (!breaker) {
      breaker = new CircuitBreaker(name, { ...DEFAULT_CONFIG, ...config });
      this.breakers.set(name, breaker);
    }
    return breaker;
  }

  /**
   * Get all circuit breakers
   */
  getAllBreakers(): Map<string, CircuitBreaker> {
    return new Map(this.breakers);
  }

  /**
   * Get all circuit breaker stats
   */
  getAllStats(): Record<string, CircuitBreakerStats> {
    const stats: Record<string, CircuitBreakerStats> = {};
    for (const [name, breaker] of this.breakers) {
      stats[name] = breaker.getStats();
    }
    return stats;
  }

  /**
   * Reset all circuit breakers
   */
  resetAll(): void {
    for (const breaker of this.breakers.values()) {
      breaker.reset();
    }
  }

  /**
   * Check if any circuit is open
   */
  hasOpenCircuit(): boolean {
    for (const breaker of this.breakers.values()) {
      if (breaker.getState() === 'OPEN') {
        return true;
      }
    }
    return false;
  }

  /**
   * Get all open circuits
   */
  getOpenCircuits(): string[] {
    const open: string[] = [];
    for (const [name, breaker] of this.breakers) {
      if (breaker.getState() === 'OPEN') {
        open.push(name);
      }
    }
    return open;
  }
}

// ==================== SINGLETON EXPORT ====================

export const circuitBreakerManager = CircuitBreakerManager.getInstance();

// ==================== PRE-CONFIGURED BREAKERS ====================

/**
 * Pre-configured circuit breaker configurations for different scenarios
 */
export const CIRCUIT_BREAKER_PRESETS = {
  /** For live trading - stricter thresholds */
  liveTrading: {
    failureThreshold: 3,
    successThreshold: 2,
    resetTimeMs: 120000, // 2 minutes
    halfOpenTimeMs: 60000, // 1 minute
  },
  /** For demo trading - more lenient */
  demoTrading: {
    failureThreshold: 10,
    successThreshold: 3,
    resetTimeMs: 30000, // 30 seconds
    halfOpenTimeMs: 15000, // 15 seconds
  },
  /** For API calls - balanced */
  apiCalls: {
    failureThreshold: 5,
    successThreshold: 3,
    resetTimeMs: 60000, // 1 minute
    halfOpenTimeMs: 30000, // 30 seconds
  },
  /** For order execution - strict */
  orderExecution: {
    failureThreshold: 3,
    successThreshold: 5,
    resetTimeMs: 180000, // 3 minutes
    halfOpenTimeMs: 60000, // 1 minute
  },
} as const;

// ==================== HELPER FUNCTIONS ====================

/**
 * Create a circuit breaker for a specific exchange
 */
export function createExchangeCircuitBreaker(
  exchangeId: string,
  operation: 'trading' | 'data' | 'account' = 'trading'
): CircuitBreaker {
  const preset = operation === 'trading'
    ? CIRCUIT_BREAKER_PRESETS.liveTrading
    : CIRCUIT_BREAKER_PRESETS.apiCalls;

  return circuitBreakerManager.getBreaker(
    `${exchangeId}:${operation}`,
    preset
  );
}

/**
 * Wrap an async function with circuit breaker protection
 */
export function withCircuitBreaker<T>(
  breaker: CircuitBreaker,
  fn: () => Promise<T>
): Promise<T> {
  return breaker.execute(fn);
}
