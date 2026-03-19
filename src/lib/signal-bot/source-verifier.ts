/**
 * Signal Source Verifier
 * 
 * Production-ready verification and trust management for signal sources.
 * Provides whitelisting, blacklisting, and dynamic trust scoring.
 * 
 * Features:
 * - Source verification with trust scores
 * - Whitelist/blacklist management
 * - Dynamic trust score adjustment
 * - Warning and flagging system
 * - Verification expiration
 * 
 * @created 2025-01 - Task 1-d
 */

import type { Signal } from './performance-tracker';

// ============================================================================
// TYPES
// ============================================================================

/**
 * Verification status for a signal source
 */
export interface SourceVerification {
  /** Source identifier */
  source: string;
  /** Whether source is verified */
  verified: boolean;
  /** Confidence level (0-100) */
  confidence: number;
  /** Trust score (0-100) */
  trustScore: number;
  /** Total signals received from this source */
  totalSignals: number;
  /** Success rate of signals */
  successRate: number;
  /** Expiration timestamp for verification */
  expiresAt: number;
  /** Warning messages */
  warnings: string[];
  /** When source was first seen */
  firstSeenAt: number;
  /** When source was last active */
  lastActiveAt: number;
  /** Source type classification */
  type: 'TRUSTED' | 'VERIFIED' | 'UNVERIFIED' | 'SUSPICIOUS' | 'BLACKLISTED';
}

/**
 * Result of a verification check
 */
export interface VerificationResult {
  /** Whether the source is verified */
  verified: boolean;
  /** Confidence level for this verification */
  confidence: number;
  /** Reason for the verification status */
  reason: string;
  /** Whether manual review is required */
  requiresReview?: boolean;
  /** Recommended action */
  action?: 'ALLOW' | 'WARN' | 'BLOCK' | 'REVIEW';
}

/**
 * Configuration for the source verifier
 */
export interface SourceVerifierConfig {
  /** Default verification expiration time (ms) */
  verificationExpirationMs: number;
  /** Minimum signals required for auto-verification */
  minSignalsForVerification: number;
  /** Minimum success rate for auto-verification */
  minSuccessRateForVerification: number;
  /** Trust score threshold for trusted status */
  trustedThreshold: number;
  /** Trust score threshold for suspicious status */
  suspiciousThreshold: number;
  /** Decay factor for trust score */
  trustDecayFactor: number;
}

/**
 * Default configuration
 */
export const DEFAULT_SOURCE_VERIFIER_CONFIG: SourceVerifierConfig = {
  verificationExpirationMs: 30 * 24 * 60 * 60 * 1000, // 30 days
  minSignalsForVerification: 20,
  minSuccessRateForVerification: 55, // 55%
  trustedThreshold: 80,
  suspiciousThreshold: 30,
  trustDecayFactor: 0.99,
};

/**
 * Source event for audit logging
 */
interface SourceEvent {
  source: string;
  event: 'WHITELISTED' | 'BLACKLISTED' | 'FLAGGED' | 'VERIFIED' | 'UNVERIFIED' | 'WARNING_ADDED';
  reason: string;
  timestamp: number;
  previousState?: Partial<SourceVerification>;
}

// ============================================================================
// SIGNAL SOURCE VERIFIER
// ============================================================================

/**
 * Signal Source Verifier
 * 
 * Manages trust and verification of signal sources to protect against
 * malicious or low-quality signal providers.
 * 
 * @example
 * ```typescript
 * const verifier = new SignalSourceVerifier();
 * 
 * // Verify a signal source
 * const result = await verifier.verifySource('tradingview_channel_x', signal);
 * 
 * // Whitelist a trusted source
 * verifier.whitelistSource('official_provider', 95);
 * 
 * // Blacklist a malicious source
 * verifier.blacklistSource('scam_channel', 'Consistent losses detected');
 * ```
 */
export class SignalSourceVerifier {
  private config: SourceVerifierConfig;
  
  /** Verification data by source */
  private verifications: Map<string, SourceVerification> = new Map();
  
  /** Whitelisted sources with high confidence */
  private whitelist: Map<string, number> = new Map(); // source -> confidence
  
  /** Blacklisted sources with reasons */
  private blacklist: Map<string, string> = new Map(); // source -> reason
  
  /** Event log for audit */
  private eventLog: SourceEvent[] = [];
  
  /** Maximum events to keep */
  private readonly maxEventLogSize = 1000;

  constructor(config: Partial<SourceVerifierConfig> = {}) {
    this.config = { ...DEFAULT_SOURCE_VERIFIER_CONFIG, ...config };
  }

  /**
   * Verify a signal source
   * 
   * @param source - Source identifier
   * @param signal - The signal being verified
   * @returns Verification result
   */
  async verifySource(source: string, signal: Signal): Promise<VerificationResult> {
    // Check blacklist first
    if (this.blacklist.has(source)) {
      return {
        verified: false,
        confidence: 0,
        reason: `Source is blacklisted: ${this.blacklist.get(source)}`,
        action: 'BLOCK',
      };
    }

    // Check whitelist
    if (this.whitelist.has(source)) {
      const confidence = this.whitelist.get(source)!;
      this.updateVerification(source, signal);
      
      return {
        verified: true,
        confidence,
        reason: 'Source is whitelisted',
        action: 'ALLOW',
      };
    }

    // Get or create verification record
    let verification = this.verifications.get(source);
    
    if (!verification) {
      verification = this.createVerification(source, signal);
      this.verifications.set(source, verification);
    }

    // Update activity
    verification.lastActiveAt = Date.now();
    verification.totalSignals++;

    // Check if verification has expired
    if (verification.expiresAt < Date.now()) {
      verification.verified = false;
      verification.type = 'UNVERIFIED';
      this.logEvent(source, 'UNVERIFIED', 'Verification expired');
    }

    // Calculate verification result
    const result = this.calculateVerificationResult(verification);
    
    // Update verification status
    this.verifications.set(source, verification);

    return result;
  }

  /**
   * Create initial verification record
   */
  private createVerification(source: string, signal: Signal): SourceVerification {
    return {
      source,
      verified: false,
      confidence: 0,
      trustScore: 50, // Start neutral
      totalSignals: 0,
      successRate: 0,
      expiresAt: Date.now() + this.config.verificationExpirationMs,
      warnings: [],
      firstSeenAt: Date.now(),
      lastActiveAt: Date.now(),
      type: 'UNVERIFIED',
    };
  }

  /**
   * Calculate verification result from verification record
   */
  private calculateVerificationResult(verification: SourceVerification): VerificationResult {
    // Check trust score thresholds
    if (verification.type === 'BLACKLISTED') {
      return {
        verified: false,
        confidence: 0,
        reason: 'Source is blacklisted',
        action: 'BLOCK',
      };
    }

    if (verification.trustScore < this.config.suspiciousThreshold) {
      return {
        verified: false,
        confidence: verification.trustScore,
        reason: 'Source trust score below threshold',
        requiresReview: true,
        action: 'BLOCK',
      };
    }

    if (verification.type === 'SUSPICIOUS') {
      return {
        verified: false,
        confidence: verification.trustScore,
        reason: `Suspicious source with ${verification.warnings.length} warnings`,
        requiresReview: true,
        action: 'REVIEW',
      };
    }

    // Check verification requirements
    const hasEnoughSignals = verification.totalSignals >= this.config.minSignalsForVerification;
    const hasGoodSuccessRate = verification.successRate >= this.config.minSuccessRateForVerification;

    if (verification.type === 'TRUSTED') {
      return {
        verified: true,
        confidence: verification.trustScore,
        reason: 'Source is trusted',
        action: 'ALLOW',
      };
    }

    if (verification.type === 'VERIFIED' || (hasEnoughSignals && hasGoodSuccessRate)) {
      verification.verified = true;
      verification.type = 'VERIFIED';
      
      return {
        verified: true,
        confidence: verification.trustScore,
        reason: 'Source meets verification requirements',
        action: 'ALLOW',
      };
    }

    if (verification.warnings.length > 0) {
      return {
        verified: verification.trustScore >= this.config.suspiciousThreshold + 10,
        confidence: verification.trustScore,
        reason: `Unverified source with ${verification.warnings.length} warnings`,
        requiresReview: true,
        action: 'WARN',
      };
    }

    // New or unverified source
    return {
      verified: false,
      confidence: verification.trustScore,
      reason: 'Source not yet verified',
      requiresReview: verification.totalSignals < 5,
      action: verification.totalSignals < 5 ? 'REVIEW' : 'WARN',
    };
  }

  /**
   * Update verification with signal data
   */
  private updateVerification(source: string, signal: Signal): void {
    const verification = this.verifications.get(source);
    
    if (!verification) return;

    verification.lastActiveAt = Date.now();
    verification.totalSignals++;

    this.verifications.set(source, verification);
  }

  /**
   * Update source with trade result
   * 
   * @param source - Source identifier
   * @param success - Whether the trade was successful
   */
  updateSourcePerformance(source: string, success: boolean): void {
    const verification = this.verifications.get(source);
    
    if (!verification) return;

    // Update success rate with exponential moving average
    const alpha = 0.1;
    const successValue = success ? 1 : 0;
    verification.successRate = verification.successRate * (1 - alpha) + successValue * alpha * 100;

    // Update trust score
    const trustDelta = success ? 2 : -3; // Lose trust faster than gain
    verification.trustScore = Math.max(0, Math.min(100, verification.trustScore + trustDelta));

    // Update type based on trust score
    if (verification.trustScore >= this.config.trustedThreshold) {
      verification.type = 'TRUSTED';
    } else if (verification.trustScore < this.config.suspiciousThreshold) {
      verification.type = 'SUSPICIOUS';
      this.logEvent(source, 'FLAGGED', 'Trust score dropped below threshold', verification);
    }

    // Check for auto-verification
    if (
      verification.totalSignals >= this.config.minSignalsForVerification &&
      verification.successRate >= this.config.minSuccessRateForVerification &&
      !verification.verified
    ) {
      verification.verified = true;
      verification.type = 'VERIFIED';
      verification.expiresAt = Date.now() + this.config.verificationExpirationMs;
      this.logEvent(source, 'VERIFIED', 'Auto-verified based on performance', verification);
    }

    this.verifications.set(source, verification);
  }

  /**
   * Flag a source with a warning
   * 
   * @param source - Source identifier
   * @param reason - Reason for flagging
   */
  async flagSource(source: string, reason: string): Promise<void> {
    const verification = this.verifications.get(source);
    
    if (!verification) {
      // Create verification for unknown source
      this.verifications.set(source, {
        source,
        verified: false,
        confidence: 0,
        trustScore: 0,
        totalSignals: 0,
        successRate: 0,
        expiresAt: Date.now() + this.config.verificationExpirationMs,
        warnings: [reason],
        firstSeenAt: Date.now(),
        lastActiveAt: Date.now(),
        type: 'SUSPICIOUS',
      });
      return;
    }

    // Add warning
    verification.warnings.push(reason);
    
    // Reduce trust score
    verification.trustScore = Math.max(0, verification.trustScore - 15);
    
    // Update type
    if (verification.trustScore < this.config.suspiciousThreshold) {
      verification.type = 'SUSPICIOUS';
    }

    this.logEvent(source, 'WARNING_ADDED', reason, verification);
    this.verifications.set(source, verification);
  }

  /**
   * Whitelist a source with a confidence level
   * 
   * @param source - Source identifier
   * @param confidence - Confidence level (0-100)
   */
  whitelistSource(source: string, confidence: number): void {
    const clampedConfidence = Math.max(0, Math.min(100, confidence));
    
    this.whitelist.set(source, clampedConfidence);
    this.blacklist.delete(source);

    // Update or create verification
    const verification = this.verifications.get(source);
    
    if (verification) {
      verification.verified = true;
      verification.confidence = clampedConfidence;
      verification.trustScore = Math.max(verification.trustScore, clampedConfidence);
      verification.type = 'TRUSTED';
      verification.expiresAt = Date.now() + this.config.verificationExpirationMs;
      this.verifications.set(source, verification);
    } else {
      this.verifications.set(source, {
        source,
        verified: true,
        confidence: clampedConfidence,
        trustScore: clampedConfidence,
        totalSignals: 0,
        successRate: 0,
        expiresAt: Date.now() + this.config.verificationExpirationMs,
        warnings: [],
        firstSeenAt: Date.now(),
        lastActiveAt: Date.now(),
        type: 'TRUSTED',
      });
    }

    this.logEvent(source, 'WHITELISTED', `Whitelisted with confidence ${clampedConfidence}`);
  }

  /**
   * Blacklist a source with a reason
   * 
   * @param source - Source identifier
   * @param reason - Reason for blacklisting
   */
  blacklistSource(source: string, reason: string): void {
    this.blacklist.set(source, reason);
    this.whitelist.delete(source);

    // Update verification
    const verification = this.verifications.get(source);
    
    if (verification) {
      const previousState = { ...verification };
      verification.verified = false;
      verification.confidence = 0;
      verification.trustScore = 0;
      verification.type = 'BLACKLISTED';
      this.verifications.set(source, verification);
      this.logEvent(source, 'BLACKLISTED', reason, previousState);
    } else {
      this.verifications.set(source, {
        source,
        verified: false,
        confidence: 0,
        trustScore: 0,
        totalSignals: 0,
        successRate: 0,
        expiresAt: Date.now() + this.config.verificationExpirationMs,
        warnings: [reason],
        firstSeenAt: Date.now(),
        lastActiveAt: Date.now(),
        type: 'BLACKLISTED',
      });
      this.logEvent(source, 'BLACKLISTED', reason);
    }
  }

  /**
   * Remove source from whitelist
   * 
   * @param source - Source identifier
   * @returns Whether the source was in the whitelist
   */
  removeFromWhitelist(source: string): boolean {
    const existed = this.whitelist.delete(source);
    
    if (existed) {
      const verification = this.verifications.get(source);
      if (verification && verification.type === 'TRUSTED') {
        verification.type = verification.verified ? 'VERIFIED' : 'UNVERIFIED';
        this.verifications.set(source, verification);
      }
    }
    
    return existed;
  }

  /**
   * Remove source from blacklist
   * 
   * @param source - Source identifier
   * @returns Whether the source was in the blacklist
   */
  removeFromBlacklist(source: string): boolean {
    const existed = this.blacklist.delete(source);
    
    if (existed) {
      const verification = this.verifications.get(source);
      if (verification && verification.type === 'BLACKLISTED') {
        verification.type = 'UNVERIFIED';
        verification.trustScore = 50; // Reset to neutral
        this.verifications.set(source, verification);
      }
    }
    
    return existed;
  }

  /**
   * Get verification for a source
   * 
   * @param source - Source identifier
   * @returns Verification data or null
   */
  getVerification(source: string): SourceVerification | null {
    return this.verifications.get(source) ?? null;
  }

  /**
   * Get all verified sources
   * 
   * @returns Array of verified sources
   */
  getAllVerified(): SourceVerification[] {
    return Array.from(this.verifications.values()).filter(v => v.verified);
  }

  /**
   * Get all sources by type
   * 
   * @param type - Source type to filter by
   * @returns Array of verifications matching the type
   */
  getSourcesByType(type: SourceVerification['type']): SourceVerification[] {
    return Array.from(this.verifications.values()).filter(v => v.type === type);
  }

  /**
   * Get all whitelisted sources
   * 
   * @returns Map of whitelisted sources with confidence levels
   */
  getWhitelistedSources(): Map<string, number> {
    return new Map(this.whitelist);
  }

  /**
   * Get all blacklisted sources
   * 
   * @returns Map of blacklisted sources with reasons
   */
  getBlacklistedSources(): Map<string, string> {
    return new Map(this.blacklist);
  }

  /**
   * Get sources requiring review
   * 
   * @returns Array of verifications requiring manual review
   */
  getSourcesRequiringReview(): SourceVerification[] {
    return Array.from(this.verifications.values()).filter(
      v => v.warnings.length > 0 || v.trustScore < this.config.suspiciousThreshold + 20
    );
  }

  /**
   * Log a source event
   */
  private logEvent(
    source: string,
    event: SourceEvent['event'],
    reason: string,
    previousState?: Partial<SourceVerification>
  ): void {
    this.eventLog.push({
      source,
      event,
      reason,
      timestamp: Date.now(),
      previousState,
    });

    // Trim old events
    if (this.eventLog.length > this.maxEventLogSize) {
      this.eventLog = this.eventLog.slice(-this.maxEventLogSize);
    }
  }

  /**
   * Get event log
   * 
   * @param source - Optional source filter
   * @returns Array of events
   */
  getEventLog(source?: string): SourceEvent[] {
    if (source) {
      return this.eventLog.filter(e => e.source === source);
    }
    return [...this.eventLog];
  }

  /**
   * Apply trust decay to all sources
   * Should be called periodically (e.g., daily)
   */
  applyTrustDecay(): void {
    for (const [source, verification] of this.verifications) {
      // Only decay for inactive sources
      const daysSinceActive = (Date.now() - verification.lastActiveAt) / (24 * 60 * 60 * 1000);
      
      if (daysSinceActive > 7) {
        // Apply decay
        verification.trustScore *= Math.pow(
          this.config.trustDecayFactor,
          Math.floor(daysSinceActive / 7)
        );
        verification.trustScore = Math.round(verification.trustScore);
        
        // Update type if needed
        if (verification.trustScore < this.config.suspiciousThreshold && verification.type !== 'BLACKLISTED') {
          verification.type = 'SUSPICIOUS';
        }
        
        this.verifications.set(source, verification);
      }
    }
  }

  /**
   * Get verifier statistics
   */
  getStats(): {
    totalSources: number;
    verifiedCount: number;
    trustedCount: number;
    suspiciousCount: number;
    blacklistedCount: number;
    whitelistedCount: number;
  } {
    const verifications = Array.from(this.verifications.values());
    
    return {
      totalSources: verifications.length,
      verifiedCount: verifications.filter(v => v.verified).length,
      trustedCount: verifications.filter(v => v.type === 'TRUSTED').length,
      suspiciousCount: verifications.filter(v => v.type === 'SUSPICIOUS').length,
      blacklistedCount: this.blacklist.size,
      whitelistedCount: this.whitelist.size,
    };
  }

  /**
   * Export verification data
   * 
   * @returns Object with all verification data
   */
  exportData(): {
    verifications: SourceVerification[];
    whitelist: Array<{ source: string; confidence: number }>;
    blacklist: Array<{ source: string; reason: string }>;
    eventLog: SourceEvent[];
  } {
    return {
      verifications: Array.from(this.verifications.values()),
      whitelist: Array.from(this.whitelist.entries()).map(([source, confidence]) => ({
        source,
        confidence,
      })),
      blacklist: Array.from(this.blacklist.entries()).map(([source, reason]) => ({
        source,
        reason,
      })),
      eventLog: this.eventLog,
    };
  }

  /**
   * Import verification data
   * 
   * @param data - Data to import
   */
  importData(data: {
    verifications?: SourceVerification[];
    whitelist?: Array<{ source: string; confidence: number }>;
    blacklist?: Array<{ source: string; reason: string }>;
  }): void {
    if (data.verifications) {
      for (const v of data.verifications) {
        this.verifications.set(v.source, v);
      }
    }

    if (data.whitelist) {
      for (const { source, confidence } of data.whitelist) {
        this.whitelist.set(source, confidence);
      }
    }

    if (data.blacklist) {
      for (const { source, reason } of data.blacklist) {
        this.blacklist.set(source, reason);
      }
    }
  }

  /**
   * Clear all data
   */
  reset(): void {
    this.verifications.clear();
    this.whitelist.clear();
    this.blacklist.clear();
    this.eventLog = [];
  }
}

// ============================================================================
// EXPORTS
// ============================================================================

export default SignalSourceVerifier;
