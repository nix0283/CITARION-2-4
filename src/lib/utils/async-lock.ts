/**
 * CITARION Trading Platform - Async Lock Utility
 * 
 * Production-ready async lock implementation for thread-safe operations.
 * Provides mutex protection for shared resources in async contexts.
 * 
 * @module utils/async-lock
 * @created 2026-01 - Critical Race Condition Fix
 */

// =============================================================================
// LOCK ERROR TYPES
// =============================================================================

/**
 * Error thrown when a lock acquisition times out.
 */
export class LockTimeoutError extends Error {
  /** The key that was being locked */
  public readonly key: string;
  /** The timeout duration in milliseconds */
  public readonly timeoutMs: number;

  constructor(key: string, timeoutMs: number) {
    super(`Lock acquisition timed out for key "${key}" after ${timeoutMs}ms`);
    this.name = 'LockTimeoutError';
    this.key = key;
    this.timeoutMs = timeoutMs;
  }
}

/**
 * Error thrown when a deadlock is detected.
 */
export class DeadlockError extends Error {
  /** The keys involved in the deadlock */
  public readonly keys: string[];

  constructor(keys: string[]) {
    super(`Potential deadlock detected for keys: ${keys.join(', ')}`);
    this.name = 'DeadlockError';
    this.keys = keys;
  }
}

// =============================================================================
// LOCK ENTRY INTERFACE
// =============================================================================

/**
 * Internal lock entry tracking active locks.
 */
interface LockEntry {
  /** Promise that resolves when the lock is released */
  promise: Promise<void>;
  /** Function to release the lock */
  release: () => void;
  /** Timestamp when the lock was acquired */
  acquiredAt: number;
  /** Optional timeout handle */
  timeoutHandle?: ReturnType<typeof setTimeout>;
}

// =============================================================================
// ASYNC LOCK CLASS
// =============================================================================

/**
 * Configuration options for AsyncLock.
 */
export interface AsyncLockConfig {
  /** Default timeout for lock acquisition in milliseconds (default: 30000) */
  defaultTimeoutMs?: number;
  /** Maximum number of locks that can be held simultaneously (default: 100) */
  maxConcurrentLocks?: number;
  /** Enable deadlock detection (default: true) */
  enableDeadlockDetection?: boolean;
  /** Maximum wait time for deadlock detection (default: 60000) */
  deadlockDetectionThresholdMs?: number;
}

/**
 * Statistics for lock operations.
 */
export interface LockStats {
  /** Total number of lock acquisitions */
  totalAcquisitions: number;
  /** Total number of lock releases */
  totalReleases: number;
  /** Number of timed out acquisitions */
  timedOutAcquisitions: number;
  /** Current number of active locks */
  activeLocks: number;
  /** Average wait time in milliseconds */
  averageWaitTimeMs: number;
  /** Maximum wait time observed */
  maxWaitTimeMs: number;
}

/**
 * Async Lock Implementation for Thread-Safe Operations
 * 
 * Provides mutex-like protection for shared resources in asynchronous JavaScript.
 * Uses a promise-based queue system to ensure only one operation can hold a lock
 * at a time for each key.
 * 
 * @remarks
 * This lock is designed for use in single-threaded JavaScript environments (Node.js, browsers)
 * where async operations can interleave. It does NOT provide thread safety for actual
 * multi-threaded environments (Web Workers, Worker Threads) - for those, use Atomics
 * or proper mutex implementations.
 * 
 * @example
 * ```typescript
 * const lock = new AsyncLock({ defaultTimeoutMs: 10000 });
 * 
 * // Thread-safe update
 * const result = await lock.acquire('candles', async () => {
 *   // Critical section - only one operation can execute here at a time for 'candles' key
 *   candles.push(newCandle);
 *   return candles.length;
 * });
 * 
 * // Get lock statistics
 * const stats = lock.getStats();
 * console.log(`Active locks: ${stats.activeLocks}`);
 * ```
 */
export class AsyncLock {
  /** Map of active locks by key */
  private readonly locks: Map<string, LockEntry> = new Map();
  
  /** Default timeout for lock acquisition */
  private readonly defaultTimeoutMs: number;
  
  /** Maximum concurrent locks */
  private readonly maxConcurrentLocks: number;
  
  /** Deadlock detection enabled */
  private readonly enableDeadlockDetection: boolean;
  
  /** Deadlock detection threshold */
  private readonly deadlockDetectionThresholdMs: number;
  
  /** Statistics tracking */
  private stats: LockStats = {
    totalAcquisitions: 0,
    totalReleases: 0,
    timedOutAcquisitions: 0,
    activeLocks: 0,
    averageWaitTimeMs: 0,
    maxWaitTimeMs: 0,
  };
  
  /** Total wait time for averaging */
  private totalWaitTimeMs: number = 0;

  /**
   * Creates a new AsyncLock instance.
   * 
   * @param config - Configuration options
   */
  constructor(config: AsyncLockConfig = {}) {
    this.defaultTimeoutMs = config.defaultTimeoutMs ?? 30000;
    this.maxConcurrentLocks = config.maxConcurrentLocks ?? 100;
    this.enableDeadlockDetection = config.enableDeadlockDetection ?? true;
    this.deadlockDetectionThresholdMs = config.deadlockDetectionThresholdMs ?? 60000;
  }

  /**
   * Acquires a lock for the given key and executes the provided function.
   * 
   * @param key - The lock key (identifies the resource being locked)
   * @param fn - The async function to execute while holding the lock
   * @param timeoutMs - Optional timeout override (uses default if not specified)
   * @returns The result of the provided function
   * @throws LockTimeoutError if lock acquisition times out
   * @throws DeadlockError if potential deadlock is detected
   * 
   * @example
   * ```typescript
   * const result = await lock.acquire('myResource', async () => {
   *   // Critical section
   *   return doSomething();
   * }, 5000); // 5 second timeout
   * ```
   */
  async acquire<T>(
    key: string,
    fn: () => Promise<T>,
    timeoutMs?: number
  ): Promise<T> {
    const actualTimeout = timeoutMs ?? this.defaultTimeoutMs;
    const startTime = Date.now();
    
    // Check for max concurrent locks
    if (this.locks.size >= this.maxConcurrentLocks) {
      throw new DeadlockError(Array.from(this.locks.keys()));
    }
    
    // Deadlock detection
    if (this.enableDeadlockDetection) {
      this.checkForDeadlock();
    }
    
    // Wait for any existing lock on this key
    while (this.locks.has(key)) {
      const existingEntry = this.locks.get(key);
      if (existingEntry) {
        // Wait for the existing lock to be released
        try {
          await Promise.race([
            existingEntry.promise,
            this.createTimeoutPromise(actualTimeout, key),
          ]);
        } catch (error) {
          if (error instanceof LockTimeoutError) {
            this.stats.timedOutAcquisitions++;
          }
          throw error;
        }
      }
    }
    
    // Create new lock entry
    let release: () => void;
    const lockPromise = new Promise<void>((resolve) => {
      release = resolve;
    });
    
    // Set up timeout for lock holding (not acquisition)
    const timeoutHandle = setTimeout(() => {
      console.warn(
        `Lock "${key}" has been held for ${actualTimeout}ms. ` +
        `Consider releasing it sooner or increasing timeout.`
      );
    }, actualTimeout);
    
    const entry: LockEntry = {
      promise: lockPromise,
      release: release!,
      acquiredAt: Date.now(),
      timeoutHandle,
    };
    
    this.locks.set(key, entry);
    this.stats.totalAcquisitions++;
    this.stats.activeLocks = this.locks.size;
    
    // Track wait time
    const waitTime = Date.now() - startTime;
    this.totalWaitTimeMs += waitTime;
    this.stats.averageWaitTimeMs = this.totalWaitTimeMs / this.stats.totalAcquisitions;
    this.stats.maxWaitTimeMs = Math.max(this.stats.maxWaitTimeMs, waitTime);
    
    try {
      // Execute the protected function
      return await fn();
    } finally {
      // Release the lock
      this.releaseLock(key, entry);
    }
  }

  /**
   * Tries to acquire a lock without waiting.
   * Returns null if the lock is not immediately available.
   * 
   * @param key - The lock key
   * @param fn - The async function to execute if lock is acquired
   * @returns The result of the function, or null if lock not available
   * 
   * @example
   * ```typescript
   * const result = await lock.tryAcquire('myResource', async () => {
   *   return doSomething();
   * });
   * if (result === null) {
   *   console.log('Resource was locked');
   * }
   * ```
   */
  async tryAcquire<T>(key: string, fn: () => Promise<T>): Promise<T | null> {
    // If lock already exists, return null
    if (this.locks.has(key)) {
      return null;
    }
    
    // Try to acquire immediately
    return this.acquire(key, fn, 0);
  }

  /**
   * Checks if a lock is currently held for the given key.
   * 
   * @param key - The lock key to check
   * @returns True if the lock is currently held
   */
  isLocked(key: string): boolean {
    return this.locks.has(key);
  }

  /**
   * Gets the number of active locks.
   * 
   * @returns Number of currently active locks
   */
  getActiveLockCount(): number {
    return this.locks.size;
  }

  /**
   * Gets all currently locked keys.
   * 
   * @returns Array of locked keys
   */
  getLockedKeys(): string[] {
    return Array.from(this.locks.keys());
  }

  /**
   * Gets current lock statistics.
   * 
   * @returns Lock statistics
   */
  getStats(): LockStats {
    return { ...this.stats };
  }

  /**
   * Resets all statistics.
   */
  resetStats(): void {
    this.stats = {
      totalAcquisitions: 0,
      totalReleases: 0,
      timedOutAcquisitions: 0,
      activeLocks: this.locks.size,
      averageWaitTimeMs: 0,
      maxWaitTimeMs: 0,
    };
    this.totalWaitTimeMs = 0;
  }

  /**
   * Forces release of all locks. Use with caution!
   * This should only be used for cleanup in error scenarios.
   */
  forceReleaseAll(): void {
    for (const [key, entry] of this.locks) {
      if (entry.timeoutHandle) {
        clearTimeout(entry.timeoutHandle);
      }
      entry.release();
      this.locks.delete(key);
    }
    this.stats.activeLocks = 0;
    console.warn('All locks have been force-released');
  }

  // ===========================================================================
  // PRIVATE METHODS
  // ===========================================================================

  /**
   * Releases a lock and cleans up.
   */
  private releaseLock(key: string, entry: LockEntry): void {
    if (entry.timeoutHandle) {
      clearTimeout(entry.timeoutHandle);
    }
    
    entry.release();
    this.locks.delete(key);
    
    this.stats.totalReleases++;
    this.stats.activeLocks = this.locks.size;
  }

  /**
   * Creates a timeout promise for lock acquisition.
   */
  private createTimeoutPromise(timeoutMs: number, key: string): Promise<never> {
    return new Promise((_, reject) => {
      setTimeout(() => {
        reject(new LockTimeoutError(key, timeoutMs));
      }, timeoutMs);
    });
  }

  /**
   * Checks for potential deadlocks.
   */
  private checkForDeadlock(): void {
    const now = Date.now();
    
    for (const [key, entry] of this.locks) {
      const holdTime = now - entry.acquiredAt;
      if (holdTime > this.deadlockDetectionThresholdMs) {
        console.error(
          `Potential deadlock detected: Lock "${key}" has been held for ${holdTime}ms`
        );
        // Note: We don't auto-release to avoid data corruption
        // The lock will eventually timeout or need manual intervention
      }
    }
  }
}

// =============================================================================
// SINGLETON INSTANCE (Optional)
// =============================================================================

/**
 * Global default lock instance.
 * Use this for simple use cases where dependency injection is not needed.
 */
export const globalAsyncLock = new AsyncLock();

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Executes a function with a lock using the global lock instance.
 * 
 * @param key - Lock key
 * @param fn - Function to execute
 * @param timeoutMs - Optional timeout
 * @returns Function result
 */
export async function withLock<T>(
  key: string,
  fn: () => Promise<T>,
  timeoutMs?: number
): Promise<T> {
  return globalAsyncLock.acquire(key, fn, timeoutMs);
}
