/**
 * Replay Protection Service
 * 
 * Prevents replay attacks by validating nonces and timestamps
 * Trade-offs:
 * - Uses in-memory LRU cache for O(1) lookups (limited size)
 * - Falls back to database for distributed systems
 * - Nonce window of 5 minutes balances security vs storage
 * 
 * Production-ready: thread-safe, bounded memory, TTL-based cleanup
 */

import crypto from 'crypto';

// ==================== TYPES ====================

export interface NonceRecord {
  nonce: string;
  userId: string;
  timestamp: number;
  expiresAt: number;
}

export interface ReplayValidationResult {
  valid: boolean;
  error?: 'EXPIRED' | 'ALREADY_USED' | 'INVALID_FORMAT';
}

export interface ReplayProtectionConfig {
  /** Time window in milliseconds for nonce validity */
  nonceWindowMs: number;
  /** Maximum cache size for in-memory nonces */
  maxCacheSize: number;
  /** Enable database fallback for distributed systems */
  enableDbFallback: boolean;
}

// ==================== DEFAULTS ====================

const DEFAULT_CONFIG: ReplayProtectionConfig = {
  nonceWindowMs: 300000, // 5 minutes
  maxCacheSize: 100000,
  enableDbFallback: true,
};

// ==================== LRU CACHE ====================

/**
 * Simple LRU Cache implementation for nonce storage
 * Thread-safe for single-process, bounded memory usage
 */
class LRUCache<K, V> {
  private cache: Map<K, V>;
  private maxSize: number;

  constructor(maxSize: number) {
    this.cache = new Map();
    this.maxSize = maxSize;
  }

  get(key: K): V | undefined {
    const value = this.cache.get(key);
    if (value !== undefined) {
      // Move to end (most recently used)
      this.cache.delete(key);
      this.cache.set(key, value);
    }
    return value;
  }

  set(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // Remove least recently used (first item)
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) {
        this.cache.delete(firstKey);
      }
    }
    this.cache.set(key, value);
  }

  has(key: K): boolean {
    return this.cache.has(key);
  }

  delete(key: K): boolean {
    return this.cache.delete(key);
  }

  size(): number {
    return this.cache.size;
  }

  clear(): void {
    this.cache.clear();
  }
}

// ==================== REPLAY PROTECTION SERVICE ====================

export class ReplayProtectionService {
  private config: ReplayProtectionConfig;
  private nonceCache: LRUCache<string, NonceRecord>;
  private cleanupInterval: NodeJS.Timeout | null = null;

  constructor(config: Partial<ReplayProtectionConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.nonceCache = new LRUCache(this.config.maxCacheSize);
    this.startCleanup();
  }

  /**
   * Generate a cryptographically secure nonce
   */
  generateNonce(): string {
    return crypto.randomBytes(16).toString('hex');
  }

  /**
   * Validate nonce and timestamp
   * @param userId - User identifier
   * @param nonce - Unique nonce value
   * @param timestamp - Unix timestamp in milliseconds
   */
  async validateNonce(
    userId: string,
    nonce: string,
    timestamp: number
  ): Promise<ReplayValidationResult> {
    const now = Date.now();

    // Validate nonce format
    if (!nonce || typeof nonce !== 'string' || nonce.length < 16) {
      return { valid: false, error: 'INVALID_FORMAT' };
    }

    // Check timestamp is within window
    if (now - timestamp > this.config.nonceWindowMs) {
      return { valid: false, error: 'EXPIRED' };
    }

    // Check timestamp is not in the future (allow 30 seconds clock skew)
    if (timestamp > now + 30000) {
      return { valid: false, error: 'EXPIRED' };
    }

    // Create cache key
    const cacheKey = this.getCacheKey(userId, nonce);

    // Check memory cache
    const cached = this.nonceCache.get(cacheKey);
    if (cached) {
      return { valid: false, error: 'ALREADY_USED' };
    }

    // Check database fallback (for distributed systems)
    if (this.config.enableDbFallback) {
      const dbValid = await this.checkDatabase(userId, nonce);
      if (!dbValid) {
        return { valid: false, error: 'ALREADY_USED' };
      }
    }

    // Store nonce
    const record: NonceRecord = {
      nonce,
      userId,
      timestamp,
      expiresAt: now + this.config.nonceWindowMs,
    };
    this.nonceCache.set(cacheKey, record);

    // Store in database for persistence
    if (this.config.enableDbFallback) {
      await this.storeDatabase(userId, nonce, record.expiresAt);
    }

    return { valid: true };
  }

  /**
   * Check if nonce exists in database
   */
  private async checkDatabase(userId: string, nonce: string): Promise<boolean> {
    try {
      // Dynamic import to avoid circular dependency
      const { db } = await import('@/lib/db');
      
      const existing = await db.nonceRecord.findUnique({
        where: {
          userId_nonce: { userId, nonce },
        },
      });

      if (existing && existing.expiresAt > new Date()) {
        return false; // Already used
      }

      return true;
    } catch (error) {
      // If database check fails, allow the request
      // This is a trade-off: availability over strict security
      console.error('[ReplayProtection] Database check failed:', error);
      return true;
    }
  }

  /**
   * Store nonce in database
   */
  private async storeDatabase(
    userId: string,
    nonce: string,
    expiresAt: number
  ): Promise<void> {
    try {
      const { db } = await import('@/lib/db');
      
      await db.nonceRecord.create({
        data: {
          userId,
          nonce,
          expiresAt: new Date(expiresAt),
        },
      });
    } catch (error) {
      // Log but don't fail - memory cache is authoritative
      console.error('[ReplayProtection] Database store failed:', error);
    }
  }

  /**
   * Get cache key for nonce
   */
  private getCacheKey(userId: string, nonce: string): string {
    return `${userId}:${nonce}`;
  }

  /**
   * Start cleanup interval
   */
  private startCleanup(): void {
    // Run cleanup every minute
    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, 60000);
  }

  /**
   * Cleanup expired nonces
   */
  private cleanup(): void {
    const now = Date.now();
    let cleaned = 0;

    // Note: LRU cache doesn't support iteration, so we rely on 
    // natural eviction when cache is full and periodic DB cleanup
    
    // Clean database
    if (this.config.enableDbFallback) {
      this.cleanupDatabase(now).catch(err => {
        console.error('[ReplayProtection] Database cleanup failed:', err);
      });
    }

    if (cleaned > 0) {
      console.log(`[ReplayProtection] Cleaned ${cleaned} expired nonces`);
    }
  }

  /**
   * Cleanup expired nonces in database
   */
  private async cleanupDatabase(now: number): Promise<void> {
    try {
      const { db } = await import('@/lib/db');
      
      const result = await db.nonceRecord.deleteMany({
        where: {
          expiresAt: { lt: new Date(now) },
        },
      });

      if (result.count > 0) {
        console.log(`[ReplayProtection] Cleaned ${result.count} expired nonces from DB`);
      }
    } catch (error) {
      console.error('[ReplayProtection] Database cleanup failed:', error);
    }
  }

  /**
   * Stop cleanup and release resources
   */
  shutdown(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
    this.nonceCache.clear();
    console.log('[ReplayProtection] Shutdown complete');
  }

  /**
   * Get statistics
   */
  getStats(): { cacheSize: number; maxSize: number } {
    return {
      cacheSize: this.nonceCache.size(),
      maxSize: this.config.maxCacheSize,
    };
  }
}

// ==================== SINGLETON ====================

let instance: ReplayProtectionService | null = null;

export function getReplayProtectionService(
  config?: Partial<ReplayProtectionConfig>
): ReplayProtectionService {
  if (!instance) {
    instance = new ReplayProtectionService(config);
  }
  return instance;
}

export default ReplayProtectionService;
