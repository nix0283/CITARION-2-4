/**
 * CITARION Trading Platform - Circular Buffer Utility
 * 
 * Production-ready circular buffer implementation for bounded memory usage.
 * Provides O(1) operations for add, get, and update operations.
 * 
 * @module utils/circular-buffer
 * @created 2026-01 - Critical Memory Leak Fix
 */

// =============================================================================
// CIRCULAR BUFFER ERROR TYPES
// =============================================================================

/**
 * Error thrown when buffer operations fail.
 */
export class CircularBufferError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CircularBufferError';
  }
}

// =============================================================================
// BUFFER STATISTICS INTERFACE
// =============================================================================

/**
 * Statistics for buffer operations.
 */
export interface BufferStats {
  /** Current number of items in the buffer */
  count: number;
  /** Maximum capacity of the buffer */
  capacity: number;
  /** Total items ever pushed */
  totalPushed: number;
  /** Total items evicted due to overflow */
  totalEvicted: number;
  /** Total items updated */
  totalUpdated: number;
  /** Whether the buffer has wrapped around */
  hasWrapped: boolean;
  /** Fill percentage (0-100) */
  fillPercent: number;
}

// =============================================================================
// RANGE OPTIONS INTERFACE
// =============================================================================

/**
 * Options for range operations.
 */
export interface RangeOptions {
  /** Start index (inclusive, negative = from end) */
  start?: number;
  /** End index (exclusive, negative = from end) */
  end?: number;
}

// =============================================================================
// CIRCULAR BUFFER CLASS
// =============================================================================

/**
 * Circular Buffer Implementation for Bounded Memory Usage
 * 
 * A fixed-size buffer that overwrites the oldest data when full.
 * Provides O(1) time complexity for all operations.
 * 
 * @typeParam T - The type of elements stored in the buffer
 * 
 * @remarks
 * Thread Safety: This class is NOT thread-safe. For concurrent access,
 * wrap operations with an AsyncLock from '@/lib/utils/async-lock'.
 * 
 * Memory: The buffer pre-allocates the full capacity on creation.
 * Use `capacity` wisely to balance memory usage vs performance.
 * 
 * @example
 * ```typescript
 * // Create a buffer for 1000 candles
 * const candleBuffer = new CircularBuffer<Candle>(1000);
 * 
 * // Push candles
 * candleBuffer.push(newCandle);
 * 
 * // Update last candle
 * candleBuffer.updateLast(updatedCandle);
 * 
 * // Get last 100 candles
 * const recent = candleBuffer.slice(-100);
 * 
 * // Check statistics
 * console.log(candleBuffer.getStats());
 * ```
 */
export class CircularBuffer<T> {
  /** Internal storage array */
  private readonly buffer: (T | undefined)[];
  
  /** Index of the next write position */
  private head: number = 0;
  
  /** Current number of items in the buffer */
  private count: number = 0;
  
  /** Whether the buffer has wrapped around at least once */
  private hasWrapped: boolean = false;
  
  /** Statistics tracking */
  private totalPushed: number = 0;
  private totalEvicted: number = 0;
  private totalUpdated: number = 0;

  /**
   * Creates a new CircularBuffer instance.
   * 
   * @param capacity - Maximum number of items the buffer can hold
   * @throws CircularBufferError if capacity is less than 1
   * 
   * @example
   * ```typescript
   * const buffer = new CircularBuffer<number>(100);
   * ```
   */
  constructor(
    /** Maximum capacity of the buffer */
    public readonly capacity: number
  ) {
    if (capacity < 1) {
      throw new CircularBufferError(`Capacity must be at least 1, got ${capacity}`);
    }
    if (!Number.isInteger(capacity)) {
      throw new CircularBufferError(`Capacity must be an integer, got ${capacity}`);
    }
    
    // Pre-allocate the buffer with undefined values
    this.buffer = new Array<T | undefined>(capacity);
  }

  // ===========================================================================
  // CORE OPERATIONS
  // ===========================================================================

  /**
   * Adds an item to the buffer.
   * If the buffer is full, the oldest item is overwritten.
   * 
   * @param item - The item to add
   * @returns The evicted item if buffer was full, undefined otherwise
   * 
   * @example
   * ```typescript
   * const evicted = buffer.push(newItem);
   * if (evicted !== undefined) {
   *   console.log('Oldest item was evicted:', evicted);
   * }
   * ```
   */
  push(item: T): T | undefined {
    let evicted: T | undefined;
    
    // Check if we're about to evict an item
    if (this.count >= this.capacity) {
      evicted = this.buffer[this.head];
      this.totalEvicted++;
    }
    
    // Store the item at the current head position
    this.buffer[this.head] = item;
    
    // Move head forward, wrapping around if necessary
    this.head = (this.head + 1) % this.capacity;
    
    // Update count (up to capacity)
    if (this.count < this.capacity) {
      this.count++;
    }
    
    // Mark as wrapped if we've filled the buffer
    if (this.head === 0 && this.count === this.capacity) {
      this.hasWrapped = true;
    }
    
    this.totalPushed++;
    
    return evicted;
  }

  /**
   * Updates the last added item in place.
   * Useful for updating the current candle without creating a new entry.
   * 
   * @param item - The updated item
   * @returns True if update was successful, false if buffer is empty
   * 
   * @example
   * ```typescript
   * // Update the current candle with new data
   * buffer.updateLast({ ...currentCandle, close: newPrice });
   * ```
   */
  updateLast(item: T): boolean {
    if (this.count === 0) {
      return false;
    }
    
    // Calculate the index of the last item
    const lastIndex = this.head === 0 ? this.capacity - 1 : this.head - 1;
    this.buffer[lastIndex] = item;
    this.totalUpdated++;
    
    return true;
  }

  /**
   * Gets the last item without removing it.
   * 
   * @returns The last item, or undefined if buffer is empty
   * 
   * @example
   * ```typescript
   * const lastCandle = buffer.last();
   * if (lastCandle) {
   *   console.log('Latest close:', lastCandle.close);
   * }
   * ```
   */
  last(): T | undefined {
    if (this.count === 0) {
      return undefined;
    }
    
    const lastIndex = this.head === 0 ? this.capacity - 1 : this.head - 1;
    return this.buffer[lastIndex];
  }

  /**
   * Gets the first (oldest) item without removing it.
   * 
   * @returns The first item, or undefined if buffer is empty
   */
  first(): T | undefined {
    if (this.count === 0) {
      return undefined;
    }
    
    // If we haven't wrapped, the first item is at index 0
    // If we have wrapped, the first item is at head position
    const firstIndex = this.hasWrapped ? this.head : 0;
    return this.buffer[firstIndex];
  }

  /**
   * Gets an item at a specific index.
   * Index 0 is the oldest item, index (count-1) is the newest.
   * 
   * @param index - The index of the item to get (supports negative indexing)
   * @returns The item at the index, or undefined if out of bounds
   * 
   * @example
   * ```typescript
   * const oldest = buffer.get(0);
   * const newest = buffer.get(-1);
   * const secondNewest = buffer.get(-2);
   * ```
   */
  get(index: number): T | undefined {
    if (this.count === 0) {
      return undefined;
    }
    
    // Handle negative indexing
    if (index < 0) {
      index = this.count + index;
    }
    
    // Bounds check
    if (index < 0 || index >= this.count) {
      return undefined;
    }
    
    // Calculate the actual buffer index
    const actualIndex = this.hasWrapped
      ? (this.head + index) % this.capacity
      : index;
    
    return this.buffer[actualIndex];
  }

  /**
   * Removes and returns the last item.
   * 
   * @returns The last item, or undefined if buffer is empty
   * 
   * @example
   * ```typescript
   * const removed = buffer.pop();
   * ```
   */
  pop(): T | undefined {
    if (this.count === 0) {
      return undefined;
    }
    
    // Move head back
    this.head = this.head === 0 ? this.capacity - 1 : this.head - 1;
    
    // Get and clear the item
    const item = this.buffer[this.head];
    this.buffer[this.head] = undefined;
    
    this.count--;
    
    return item;
  }

  // ===========================================================================
  // BATCH OPERATIONS
  // ===========================================================================

  /**
   * Gets all items as an array in chronological order (oldest first).
   * 
   * @returns Array of all items
   * 
   * @example
   * ```typescript
   * const allCandles = buffer.toArray();
   * ```
   */
  toArray(): T[] {
    const result: T[] = new Array(this.count);
    
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      result[i] = this.buffer[actualIndex]!;
    }
    
    return result;
  }

  /**
   * Gets a slice of items.
   * 
   * @param start - Start index (inclusive, default: 0)
   * @param end - End index (exclusive, default: count)
   * @returns Array of items in the specified range
   * 
   * @example
   * ```typescript
   * // Get last 100 items
   * const recent = buffer.slice(-100);
   * 
   * // Get items 10-20
   * const middle = buffer.slice(10, 20);
   * ```
   */
  slice(start?: number, end?: number): T[] {
    // Handle default values
    let actualStart = start ?? 0;
    let actualEnd = end ?? this.count;
    
    // Handle negative indexing
    if (actualStart < 0) {
      actualStart = Math.max(0, this.count + actualStart);
    }
    if (actualEnd < 0) {
      actualEnd = Math.max(0, this.count + actualEnd);
    }
    
    // Clamp to valid range
    actualStart = Math.max(0, actualStart);
    actualEnd = Math.min(this.count, actualEnd);
    
    if (actualStart >= actualEnd || actualStart >= this.count) {
      return [];
    }
    
    const length = actualEnd - actualStart;
    const result: T[] = new Array(length);
    
    for (let i = 0; i < length; i++) {
      const bufferIndex = this.hasWrapped
        ? (this.head + actualStart + i) % this.capacity
        : actualStart + i;
      result[i] = this.buffer[bufferIndex]!;
    }
    
    return result;
  }

  /**
   * Gets the last N items.
   * 
   * @param n - Number of items to get
   * @returns Array of the last N items
   */
  lastN(n: number): T[] {
    if (n <= 0) return [];
    if (n >= this.count) return this.toArray();
    return this.slice(-n);
  }

  /**
   * Gets the first N items.
   * 
   * @param n - Number of items to get
   * @returns Array of the first N items
   */
  firstN(n: number): T[] {
    if (n <= 0) return [];
    if (n >= this.count) return this.toArray();
    return this.slice(0, n);
  }

  // ===========================================================================
  // QUERY OPERATIONS
  // ===========================================================================

  /**
   * Checks if the buffer is empty.
   * 
   * @returns True if buffer is empty
   */
  isEmpty(): boolean {
    return this.count === 0;
  }

  /**
   * Checks if the buffer is full.
   * 
   * @returns True if buffer is at capacity
   */
  isFull(): boolean {
    return this.count === this.capacity;
  }

  /**
   * Clears all items from the buffer.
   */
  clear(): void {
    this.buffer.fill(undefined);
    this.head = 0;
    this.count = 0;
    this.hasWrapped = false;
  }

  /**
   * Returns the number of items in the buffer.
   */
  get size(): number {
    return this.count;
  }

  /**
   * Returns the current fill percentage (0-100).
   */
  get fillPercent(): number {
    return (this.count / this.capacity) * 100;
  }

  // ===========================================================================
  // STATISTICS
  // ===========================================================================

  /**
   * Gets buffer statistics.
   * 
   * @returns Buffer statistics object
   */
  getStats(): BufferStats {
    return {
      count: this.count,
      capacity: this.capacity,
      totalPushed: this.totalPushed,
      totalEvicted: this.totalEvicted,
      totalUpdated: this.totalUpdated,
      hasWrapped: this.hasWrapped,
      fillPercent: this.fillPercent,
    };
  }

  /**
   * Resets statistics counters (except count and capacity).
   */
  resetStats(): void {
    this.totalPushed = 0;
    this.totalEvicted = 0;
    this.totalUpdated = 0;
  }

  // ===========================================================================
  // ITERATION
  // ===========================================================================

  /**
   * Creates an iterator for the buffer.
   * Iterates from oldest to newest.
   */
  *[Symbol.iterator](): Iterator<T> {
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      yield this.buffer[actualIndex]!;
    }
  }

  /**
   * Finds an item in the buffer.
   * 
   * @param predicate - Function to test each item
   * @returns The found item or undefined
   */
  find(predicate: (item: T, index: number) => boolean): T | undefined {
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      const item = this.buffer[actualIndex]!;
      if (predicate(item, i)) {
        return item;
      }
    }
    return undefined;
  }

  /**
   * Finds the index of an item in the buffer.
   * 
   * @param predicate - Function to test each item
   * @returns The index of the found item, or -1 if not found
   */
  findIndex(predicate: (item: T, index: number) => boolean): number {
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      const item = this.buffer[actualIndex]!;
      if (predicate(item, i)) {
        return i;
      }
    }
    return -1;
  }

  /**
   * Iterates over each item in the buffer.
   * 
   * @param callback - Function to call for each item
   */
  forEach(callback: (item: T, index: number) => void): void {
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      callback(this.buffer[actualIndex]!, i);
    }
  }

  /**
   * Maps each item in the buffer to a new value.
   * 
   * @typeParam U - The type of the mapped values
   * @param callback - Function to map each item
   * @returns Array of mapped values
   */
  map<U>(callback: (item: T, index: number) => U): U[] {
    const result: U[] = new Array(this.count);
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      result[i] = callback(this.buffer[actualIndex]!, i);
    }
    return result;
  }

  /**
   * Filters items in the buffer.
   * 
   * @param predicate - Function to test each item
   * @returns Array of items that pass the test
   */
  filter(predicate: (item: T, index: number) => boolean): T[] {
    const result: T[] = [];
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      const item = this.buffer[actualIndex]!;
      if (predicate(item, i)) {
        result.push(item);
      }
    }
    return result;
  }

  /**
   * Reduces the buffer to a single value.
   * 
   * @typeParam U - The type of the accumulator
   * @param callback - Reducer function
   * @param initialValue - Initial accumulator value
   * @returns The final accumulated value
   */
  reduce<U>(callback: (acc: U, item: T, index: number) => U, initialValue: U): U {
    let accumulator = initialValue;
    for (let i = 0; i < this.count; i++) {
      const actualIndex = this.hasWrapped
        ? (this.head + i) % this.capacity
        : i;
      accumulator = callback(accumulator, this.buffer[actualIndex]!, i);
    }
    return accumulator;
  }
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Creates a new CircularBuffer with the given initial items.
 * 
 * @typeParam T - The type of elements
 * @param items - Initial items to populate
 * @param capacity - Optional capacity (defaults to items.length * 2)
 * @returns A new CircularBuffer instance
 */
export function createCircularBuffer<T>(
  items: T[],
  capacity?: number
): CircularBuffer<T> {
  const actualCapacity = capacity ?? Math.max(items.length, items.length * 2);
  const buffer = new CircularBuffer<T>(actualCapacity);
  
  for (const item of items) {
    buffer.push(item);
  }
  
  return buffer;
}
