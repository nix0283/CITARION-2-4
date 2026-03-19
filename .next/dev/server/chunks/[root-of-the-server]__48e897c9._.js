module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const db = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]();
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = db;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/crypto/key-encryptor.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KeyEncryptor",
    ()=>KeyEncryptor,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getKeyEncryptor",
    ()=>getKeyEncryptor,
    "keyEncryptor",
    ()=>keyEncryptor,
    "resetKeyEncryptor",
    ()=>resetKeyEncryptor
]);
/**
 * Cryptographic Key Encryptor
 * 
 * AES-256-GCM encryption for API keys and sensitive credentials
 * Provides secure storage and retrieval of exchange API credentials
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
const ALGORITHM = 'aes-256-gcm';
const ENCRYPTION_KEY_LENGTH = 32;
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const SALT_LENGTH = 32;
const ITERATIONS = 100000;
class KeyEncryptor {
    key;
    algorithm;
    iterations;
    constructor(config){
        const envKey = config?.encryptionKey ?? process.env.ENCRYPTION_KEY;
        if (!envKey) {
            // Generate a random key for development/demo mode
            // In production, ENCRYPTION_KEY must be set
            console.warn('[KeyEncryptor] WARNING: ENCRYPTION_KEY not set, using generated key. Set ENCRYPTION_KEY in production!');
            this.key = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(ENCRYPTION_KEY_LENGTH);
        } else {
            // Derive key from environment variable using PBKDF2
            const salt = process.env.ENCRYPTION_SALT || 'citarion-encryption-salt-2026';
            this.key = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].pbkdf2Sync(envKey, salt, config?.iterations ?? ITERATIONS, ENCRYPTION_KEY_LENGTH, 'sha256');
        }
        this.algorithm = config?.algorithm ?? ALGORITHM;
        this.iterations = config?.iterations ?? ITERATIONS;
    }
    /**
   * Encrypt a string value
   * 
   * @param value - Plain text to encrypt
   * @returns Encrypted data object
   */ encrypt(value) {
        const iv = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(IV_LENGTH);
        const cipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createCipheriv(this.algorithm, this.key, iv);
        let encrypted = cipher.update(value, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const authTag = cipher.getAuthTag();
        return {
            ciphertext: encrypted,
            iv: iv.toString('hex'),
            authTag: authTag.toString('hex')
        };
    }
    /**
   * Decrypt an encrypted value
   * 
   * @param encrypted - Encrypted data object
   * @returns Decrypted plain text
   * @throws Error if decryption fails
   */ decrypt(encrypted) {
        try {
            const ivBuffer = Buffer.from(encrypted.iv, 'hex');
            const authTagBuffer = Buffer.from(encrypted.authTag, 'hex');
            const decipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createDecipheriv(this.algorithm, this.key, ivBuffer);
            decipher.setAuthTag(authTagBuffer);
            let decrypted = decipher.update(encrypted.ciphertext, 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        } catch (error) {
            throw new Error(`Decryption failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Encrypt an API key with metadata
   * 
   * @param key - API key to encrypt
   * @returns Encrypted API key object
   */ encryptApiKey(key) {
        const { ciphertext, iv, authTag } = this.encrypt(key);
        return {
            ciphertext,
            iv,
            authTag,
            version: 1,
            createdAt: Date.now()
        };
    }
    /**
   * Decrypt an API key
   * 
   * @param encrypted - Encrypted API key object
   * @returns Decrypted API key string
   */ decryptApiKey(encrypted) {
        return this.decrypt({
            ciphertext: encrypted.ciphertext,
            iv: encrypted.iv,
            authTag: encrypted.authTag
        });
    }
    /**
   * Verify encryption is working correctly
   * 
   * @returns True if encryption/decryption works
   */ verifyEncryption() {
        const testData = 'test-key-' + Date.now();
        const encrypted = this.encrypt(testData);
        const decrypted = this.decrypt(encrypted);
        return decrypted === testData;
    }
    /**
   * Generate a new encryption key for environment setup
   * 
   * @returns Hex encoded 256-bit key
   */ static generateKey() {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(ENCRYPTION_KEY_LENGTH).toString('hex');
    }
    /**
   * Hash a value using SHA-256 (for API key prefix storage)
   * 
   * @param value - Value to hash
   * @returns Hex encoded hash
   */ static hash(value) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(value).digest('hex');
    }
    /**
   * Generate a secure random token
   * 
   * @param length - Token length in bytes
   * @returns Hex encoded random token
   */ static generateToken(length = 32) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(length).toString('hex');
    }
}
// Singleton instance
let keyEncryptorInstance = null;
function getKeyEncryptor() {
    if (!keyEncryptorInstance) {
        keyEncryptorInstance = new KeyEncryptor();
    }
    return keyEncryptorInstance;
}
function resetKeyEncryptor() {
    keyEncryptorInstance = null;
}
const keyEncryptor = new KeyEncryptor();
const __TURBOPACK__default__export__ = keyEncryptor;
}),
"[project]/src/lib/api-keys/credential-manager.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CredentialManager",
    ()=>CredentialManager,
    "credentialManager",
    ()=>credentialManager,
    "default",
    ()=>__TURBOPACK__default__export__
]);
/**
 * Credential Manager
 * 
 * Secure management of exchange API credentials
 * Handles encryption, storage, retrieval, and validation of API keys
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/crypto/key-encryptor.ts [app-route] (ecmascript)");
;
;
/**
 * Exchange configurations for credential validation
 */ const EXCHANGE_CONFIGS = {
    binance: {
        name: 'Binance',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://testnet.binance.vision',
        liveUrl: 'https://api.binance.com'
    },
    bybit: {
        name: 'Bybit',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://api-testnet.bybit.com',
        liveUrl: 'https://api.bybit.com'
    },
    okx: {
        name: 'OKX',
        requiresPassphrase: true,
        requiresUid: false,
        testUrl: 'https://www.okx.com',
        liveUrl: 'https://www.okx.com'
    },
    bitget: {
        name: 'Bitget',
        requiresPassphrase: true,
        requiresUid: false,
        testUrl: 'https://api.bitget.com',
        liveUrl: 'https://api.bitget.com'
    },
    kucoin: {
        name: 'KuCoin',
        requiresPassphrase: true,
        requiresUid: false,
        testUrl: 'https://openapi-sandbox.kucoin.com',
        liveUrl: 'https://api.kucoin.com'
    },
    bingx: {
        name: 'BingX',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://open-api.bingx.com',
        liveUrl: 'https://open-api.bingx.com'
    },
    coinbase: {
        name: 'Coinbase',
        requiresPassphrase: true,
        requiresUid: false,
        testUrl: 'https://api-public.sandbox.exchange.coinbase.com',
        liveUrl: 'https://api.exchange.coinbase.com'
    },
    huobi: {
        name: 'Huobi',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://api.huobi.pro',
        liveUrl: 'https://api.huobi.pro'
    },
    hyperliquid: {
        name: 'HyperLiquid',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://api.hyperliquid-testnet.xyz',
        liveUrl: 'https://api.hyperliquid.xyz'
    },
    bitmex: {
        name: 'BitMEX',
        requiresPassphrase: false,
        requiresUid: false,
        testUrl: 'https://testnet.bitmex.com',
        liveUrl: 'https://www.bitmex.com'
    },
    blofin: {
        name: 'BloFin',
        requiresPassphrase: true,
        requiresUid: false,
        testUrl: 'https://openapi.blofin.com',
        liveUrl: 'https://openapi.blofin.com'
    }
};
class CredentialManager {
    static instance = null;
    encryptionVersion = 1;
    constructor(){}
    /**
   * Get singleton instance
   */ static getInstance() {
        if (!CredentialManager.instance) {
            CredentialManager.instance = new CredentialManager();
        }
        return CredentialManager.instance;
    }
    /**
   * Encrypt credentials to a JSON string for database storage
   * 
   * @param credentials - API credentials to encrypt
   * @returns JSON string with encrypted credentials
   */ encryptCredentials(credentials) {
        const encrypted = {};
        if (credentials.apiKey) {
            const encryptedKey = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].encryptApiKey(credentials.apiKey);
            encrypted.encryptedApiKey = {
                ...encryptedKey,
                version: this.encryptionVersion,
                createdAt: Date.now()
            };
        }
        if (credentials.apiSecret) {
            const encryptedSecret = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].encryptApiKey(credentials.apiSecret);
            encrypted.encryptedApiSecret = {
                ...encryptedSecret,
                version: this.encryptionVersion,
                createdAt: Date.now()
            };
        }
        if (credentials.passphrase) {
            const encryptedPassphrase = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].encryptApiKey(credentials.passphrase);
            encrypted.encryptedPassphrase = {
                ...encryptedPassphrase,
                version: this.encryptionVersion,
                createdAt: Date.now()
            };
        }
        if (credentials.uid) {
            const encryptedUid = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].encryptApiKey(credentials.uid);
            encrypted.encryptedUid = {
                ...encryptedUid,
                version: this.encryptionVersion,
                createdAt: Date.now()
            };
        }
        return JSON.stringify({
            version: this.encryptionVersion,
            ...encrypted
        });
    }
    /**
   * Decrypt credentials from database storage
   * 
   * @param encryptedString - JSON string with encrypted credentials
   * @returns Decrypted API credentials
   */ decryptCredentials(encryptedString) {
        if (!encryptedString) {
            return {};
        }
        try {
            const parsed = JSON.parse(encryptedString);
            const credentials = {};
            if (parsed.encryptedApiKey) {
                credentials.apiKey = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].decryptApiKey({
                    ciphertext: parsed.encryptedApiKey.ciphertext,
                    iv: parsed.encryptedApiKey.iv,
                    authTag: parsed.encryptedApiKey.authTag
                });
            }
            if (parsed.encryptedApiSecret) {
                credentials.apiSecret = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].decryptApiKey({
                    ciphertext: parsed.encryptedApiSecret.ciphertext,
                    iv: parsed.encryptedApiSecret.iv,
                    authTag: parsed.encryptedApiSecret.authTag
                });
            }
            if (parsed.encryptedPassphrase) {
                credentials.passphrase = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].decryptApiKey({
                    ciphertext: parsed.encryptedPassphrase.ciphertext,
                    iv: parsed.encryptedPassphrase.iv,
                    authTag: parsed.encryptedPassphrase.authTag
                });
            }
            if (parsed.encryptedUid) {
                credentials.uid = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$crypto$2f$key$2d$encryptor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].decryptApiKey({
                    ciphertext: parsed.encryptedUid.ciphertext,
                    iv: parsed.encryptedUid.iv,
                    authTag: parsed.encryptedUid.authTag
                });
            }
            return credentials;
        } catch (error) {
            console.error('[CredentialManager] Failed to decrypt credentials:', error);
            return {};
        }
    }
    /**
   * Save credentials to database (encrypted)
   * 
   * @param accountId - Account ID
   * @param credentials - API credentials to save
   */ async saveCredentials(accountId, credentials) {
        const encryptedString = this.encryptCredentials(credentials);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: accountId
            },
            data: {
                encryptedApiCredentials: encryptedString,
                encryptionVersion: this.encryptionVersion,
                updatedAt: new Date()
            }
        });
    }
    /**
   * Get credentials from database (decrypted)
   * 
   * @param accountId - Account ID
   * @returns Decrypted API credentials
   */ async getCredentials(accountId) {
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
            where: {
                id: accountId
            },
            select: {
                encryptedApiCredentials: true,
                encryptionVersion: true
            }
        });
        if (!account || !account.encryptedApiCredentials) {
            return null;
        }
        return this.decryptCredentials(account.encryptedApiCredentials);
    }
    /**
   * Check if credentials exist for an account
   * 
   * @param accountId - Account ID
   * @returns True if credentials exist
   */ async hasCredentials(accountId) {
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
            where: {
                id: accountId
            },
            select: {
                encryptedApiCredentials: true
            }
        });
        return !!account?.encryptedApiCredentials;
    }
    /**
   * Delete credentials from database
   * 
   * @param accountId - Account ID
   */ async deleteCredentials(accountId) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: accountId
            },
            data: {
                encryptedApiCredentials: null,
                encryptionVersion: null,
                updatedAt: new Date()
            }
        });
    }
    /**
   * Validate credentials format
   * 
   * @param exchangeId - Exchange identifier
   * @param credentials - Credentials to validate
   * @returns Validation result
   */ validateFormat(exchangeId, credentials) {
        const errors = [];
        const config = EXCHANGE_CONFIGS[exchangeId];
        if (!config) {
            errors.push(`Unknown exchange: ${exchangeId}`);
            return {
                valid: false,
                errors
            };
        }
        // Check required fields
        if (!credentials.apiKey) {
            errors.push('API Key is required');
        } else if (credentials.apiKey.length < 16) {
            errors.push('API Key appears to be too short');
        }
        if (!credentials.apiSecret) {
            errors.push('API Secret is required');
        } else if (credentials.apiSecret.length < 16) {
            errors.push('API Secret appears to be too short');
        }
        // Check exchange-specific requirements
        if (config.requiresPassphrase && !credentials.passphrase) {
            errors.push(`${config.name} requires a passphrase`);
        }
        if (config.requiresUid && !credentials.uid) {
            errors.push(`${config.name} requires a UID`);
        }
        return {
            valid: errors.length === 0,
            errors
        };
    }
    /**
   * Get masked API key for display (shows only first 8 and last 4 characters)
   * 
   * @param apiKey - API key to mask
   * @returns Masked API key
   */ maskApiKey(apiKey) {
        if (!apiKey || apiKey.length < 12) {
            return '****';
        }
        return `${apiKey.slice(0, 8)}...${apiKey.slice(-4)}`;
    }
    /**
   * Get exchange configuration
   * 
   * @param exchangeId - Exchange identifier
   * @returns Exchange configuration or undefined
   */ getExchangeConfig(exchangeId) {
        return EXCHANGE_CONFIGS[exchangeId];
    }
    /**
   * Get all supported exchanges
   * 
   * @returns List of supported exchanges
   */ getSupportedExchanges() {
        return Object.values(EXCHANGE_CONFIGS);
    }
    /**
   * Migrate legacy plaintext credentials to encrypted format
   * 
   * @param accountId - Account ID
   * @param legacyApiKey - Legacy plaintext API key
   * @param legacyApiSecret - Legacy plaintext API secret
   * @param legacyPassphrase - Legacy plaintext passphrase
   * @param legacyUid - Legacy plaintext UID
   */ async migrateLegacyCredentials(accountId, legacyApiKey, legacyApiSecret, legacyPassphrase, legacyUid) {
        // Check if already migrated
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
            where: {
                id: accountId
            },
            select: {
                encryptedApiCredentials: true
            }
        });
        if (account?.encryptedApiCredentials) {
            console.log(`[CredentialManager] Account ${accountId} already has encrypted credentials`);
            return;
        }
        // Check if has legacy credentials
        if (!legacyApiKey && !legacyApiSecret) {
            console.log(`[CredentialManager] No legacy credentials to migrate for account ${accountId}`);
            return;
        }
        // Encrypt and save
        const credentials = {};
        if (legacyApiKey) credentials.apiKey = legacyApiKey;
        if (legacyApiSecret) credentials.apiSecret = legacyApiSecret;
        if (legacyPassphrase) credentials.passphrase = legacyPassphrase;
        if (legacyUid) credentials.uid = legacyUid;
        await this.saveCredentials(accountId, credentials);
        // Clear legacy fields
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id: accountId
            },
            data: {
                apiKey: null,
                apiSecret: null,
                apiPassphrase: null,
                apiUid: null
            }
        });
        console.log(`[CredentialManager] Migrated credentials for account ${accountId}`);
    }
    /**
   * Migrate all accounts with legacy credentials
   * 
   * @returns Number of accounts migrated
   */ async migrateAllLegacyCredentials() {
        const accounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findMany({
            where: {
                OR: [
                    {
                        apiKey: {
                            not: null
                        }
                    },
                    {
                        apiSecret: {
                            not: null
                        }
                    }
                ],
                encryptedApiCredentials: null
            },
            select: {
                id: true,
                apiKey: true,
                apiSecret: true,
                apiPassphrase: true,
                apiUid: true
            }
        });
        let migrated = 0;
        for (const account of accounts){
            try {
                await this.migrateLegacyCredentials(account.id, account.apiKey, account.apiSecret, account.apiPassphrase, account.apiUid);
                migrated++;
            } catch (error) {
                console.error(`[CredentialManager] Failed to migrate account ${account.id}:`, error);
            }
        }
        return migrated;
    }
}
const credentialManager = CredentialManager.getInstance();
const __TURBOPACK__default__export__ = credentialManager;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:events [external] (node:events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:events", () => require("node:events"));

module.exports = mod;
}),
"[externals]/node:net [external] (node:net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:net", () => require("node:net"));

module.exports = mod;
}),
"[externals]/node:tls [external] (node:tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:tls", () => require("node:tls"));

module.exports = mod;
}),
"[externals]/node:timers/promises [external] (node:timers/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:timers/promises", () => require("node:timers/promises"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/dns/promises [external] (dns/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns/promises", () => require("dns/promises"));

module.exports = mod;
}),
"[externals]/node:assert [external] (node:assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:assert", () => require("node:assert"));

module.exports = mod;
}),
"[externals]/node:diagnostics_channel [external] (node:diagnostics_channel, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:diagnostics_channel", () => require("node:diagnostics_channel"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/node:url [external] (node:url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:url", () => require("node:url"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[project]/src/lib/cache/redis-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "redisCache",
    ()=>redisCache
]);
/**
 * Redis Cache Client
 * Stage 3.2: Redis caching implementation
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$redis$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/redis/dist/index.js [app-route] (ecmascript)");
;
// ============================================================================
// REDIS CLIENT
// ============================================================================
class RedisCacheClient {
    client = null;
    subscriber = null;
    publisher = null;
    connected = false;
    stats = {
        hits: 0,
        misses: 0,
        sets: 0,
        deletes: 0,
        hitRate: 0
    };
    // Connection
    async connect(url) {
        const redisUrl = url || process.env.REDIS_URL || 'redis://localhost:6379';
        this.client = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$redis$2f$dist$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createClient"])({
            url: redisUrl
        });
        this.subscriber = this.client.duplicate();
        this.publisher = this.client.duplicate();
        this.client.on('error', (err)=>console.error('Redis Client Error:', err));
        this.client.on('connect', ()=>{
            this.connected = true;
        });
        this.client.on('disconnect', ()=>{
            this.connected = false;
        });
        await Promise.all([
            this.client.connect(),
            this.subscriber.connect(),
            this.publisher.connect()
        ]);
        console.log('✅ Redis connected');
    }
    async disconnect() {
        if (this.client) await this.client.quit();
        if (this.subscriber) await this.subscriber.quit();
        if (this.publisher) await this.publisher.quit();
        this.connected = false;
    }
    isConnected() {
        return this.connected;
    }
    // ============================================================================
    // BASIC OPERATIONS
    // ============================================================================
    async set(key, value, options) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = options?.prefix ? `${options.prefix}:${key}` : key;
        const serialized = JSON.stringify(value);
        if (options?.ttl) {
            await this.client.setEx(fullKey, options.ttl, serialized);
        } else {
            await this.client.set(fullKey, serialized);
        }
        this.stats.sets++;
    }
    async get(key, options) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = options?.prefix ? `${options.prefix}:${key}` : key;
        const value = await this.client.get(fullKey);
        if (value === null) {
            this.stats.misses++;
            this.updateHitRate();
            return null;
        }
        if (options?.refresh && options?.ttl) {
            await this.client.expire(fullKey, options.ttl);
        }
        this.stats.hits++;
        this.updateHitRate();
        return JSON.parse(value);
    }
    async delete(key, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        const result = await this.client.del(fullKey);
        this.stats.deletes++;
        return result > 0;
    }
    async exists(key, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        const result = await this.client.exists(fullKey);
        return result === 1;
    }
    async ttl(key, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        return this.client.ttl(fullKey);
    }
    // ============================================================================
    // CACHE-ASIDE PATTERN
    // ============================================================================
    async getOrSet(key, fetcher, options) {
        const cached = await this.get(key, options);
        if (cached !== null) return cached;
        const value = await fetcher();
        await this.set(key, value, options);
        return value;
    }
    async getOrSetWithLock(key, fetcher, options) {
        const cached = await this.get(key, options);
        if (cached !== null) return cached;
        // Try to acquire lock
        const lockKey = `lock:${key}`;
        const lockAcquired = await this.setNX(lockKey, '1', options?.lockTimeout || 10);
        if (lockAcquired) {
            try {
                const value = await fetcher();
                await this.set(key, value, options);
                return value;
            } finally{
                await this.delete(lockKey);
            }
        } else {
            // Wait and retry
            await new Promise((r)=>setTimeout(r, 100));
            return this.getOrSetWithLock(key, fetcher, options);
        }
    }
    // ============================================================================
    // HASH OPERATIONS
    // ============================================================================
    async hSet(key, field, value, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        await this.client.hSet(fullKey, field, JSON.stringify(value));
    }
    async hGet(key, field, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        const value = await this.client.hGet(fullKey, field);
        return value ? JSON.parse(value) : null;
    }
    async hGetAll(key, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        const values = await this.client.hGetAll(fullKey);
        const result = {};
        for (const [field, value] of Object.entries(values)){
            result[field] = JSON.parse(value);
        }
        return result;
    }
    async hDel(key, field, prefix) {
        if (!this.client) throw new Error('Redis not connected');
        const fullKey = prefix ? `${prefix}:${key}` : key;
        await this.client.hDel(fullKey, field);
    }
    // ============================================================================
    // ORDERBOOK CACHING
    // ============================================================================
    async cacheOrderbook(symbol, exchange, orderbook, ttl = 5) {
        const key = `orderbook:${exchange}:${symbol}`;
        await this.set(key, orderbook, {
            ttl
        });
    }
    async getOrderbook(symbol, exchange) {
        const key = `orderbook:${exchange}:${symbol}`;
        return this.get(key);
    }
    // ============================================================================
    // PRICE CACHING
    // ============================================================================
    async cachePrice(symbol, exchange, price, ttl = 60) {
        const key = `price:${exchange}:${symbol}`;
        await this.set(key, price, {
            ttl
        });
    }
    async getPrice(symbol, exchange) {
        const key = `price:${exchange}:${symbol}`;
        return this.get(key);
    }
    async cachePrices(prices, exchange, ttl = 60) {
        const pipeline = this.client?.multi();
        if (!pipeline) return;
        for (const [symbol, price] of Object.entries(prices)){
            const key = `price:${exchange}:${symbol}`;
            pipeline.setEx(key, ttl, JSON.stringify(price));
        }
        await pipeline.exec();
    }
    // ============================================================================
    // TICKER CACHING
    // ============================================================================
    async cacheTicker(symbol, exchange, ticker, ttl = 10) {
        const key = `ticker:${exchange}:${symbol}`;
        await this.set(key, ticker, {
            ttl
        });
    }
    async getTicker(symbol, exchange) {
        const key = `ticker:${exchange}:${symbol}`;
        return this.get(key);
    }
    // ============================================================================
    // PUB/SUB
    // ============================================================================
    async publish(channel, message) {
        if (!this.publisher) throw new Error('Redis not connected');
        await this.publisher.publish(channel, JSON.stringify(message));
    }
    async subscribe(channel, handler) {
        if (!this.subscriber) throw new Error('Redis not connected');
        await this.subscriber.subscribe(channel, (message)=>{
            try {
                const parsed = JSON.parse(message);
                handler(parsed, channel);
            } catch (e) {
                console.error(`Error parsing message on ${channel}:`, e);
            }
        });
    }
    async unsubscribe(channel) {
        if (!this.subscriber) return;
        await this.subscriber.unsubscribe(channel);
    }
    // ============================================================================
    // STREAMS (Event Log)
    // ============================================================================
    async xAdd(stream, data) {
        if (!this.client) throw new Error('Redis not connected');
        return this.client.xAdd(stream, '*', Object.entries(data).flat());
    }
    async xRead(stream, count = 10) {
        if (!this.client) throw new Error('Redis not connected');
        const result = await this.client.xRead({
            key: stream,
            id: '0'
        }, {
            COUNT: count
        });
        return result || [];
    }
    async xTrim(stream, maxlen = 1000) {
        if (!this.client) return;
        await this.client.xTrim(stream, 'MAXLEN', maxlen);
    }
    // ============================================================================
    // RATE LIMITING
    // ============================================================================
    async checkRateLimit(key, limit, window// seconds
    ) {
        if (!this.client) throw new Error('Redis not connected');
        const now = Date.now();
        const windowStart = now - window * 1000;
        // Remove old entries
        await this.client.zRemRangeByScore(key, 0, windowStart);
        // Count current entries
        const count = await this.client.zCard(key);
        if (count < limit) {
            // Add new entry
            await this.client.zAdd(key, {
                score: now,
                value: `${now}-${Math.random()}`
            });
            await this.client.expire(key, window);
            return {
                allowed: true,
                remaining: limit - count - 1,
                resetAt: now + window * 1000
            };
        }
        return {
            allowed: false,
            remaining: 0,
            resetAt: now + window * 1000
        };
    }
    // ============================================================================
    // UTILITIES
    // ============================================================================
    async setNX(key, value, ttl) {
        if (!this.client) throw new Error('Redis not connected');
        const result = await this.client.setNX(key, value);
        if (result && ttl) await this.client.expire(key, ttl);
        return result;
    }
    updateHitRate() {
        const total = this.stats.hits + this.stats.misses;
        this.stats.hitRate = total > 0 ? this.stats.hits / total : 0;
    }
    getStats() {
        return {
            ...this.stats
        };
    }
    async flush(prefix) {
        if (!this.client) return;
        if (prefix) {
            const keys = await this.client.keys(`${prefix}:*`);
            if (keys.length > 0) await this.client.del(keys);
        } else {
            await this.client.flushDb();
        }
    }
}
const redisCache = new RedisCacheClient();
const __TURBOPACK__default__export__ = redisCache;
}),
"[project]/src/lib/cache/unified/cache-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "unifiedCache",
    ()=>unifiedCache
]);
/**
 * Unified Cache Service
 * 
 * Provides a unified caching layer for CITARION using Redis.
 * Caches prices, positions, tickers, and other frequently accessed data.
 * 
 * Features:
 * - Price caching with automatic expiry
 * - Position caching for fast lookups
 * - Orderbook caching
 * - Ticker caching
 * - Cache invalidation strategies
 * - Fallback to in-memory cache when Redis is unavailable
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cache/redis-client.ts [app-route] (ecmascript)");
;
// ============================================================================
// IN-MEMORY FALLBACK CACHE
// ============================================================================
class MemoryCache {
    cache = new Map();
    cleanupInterval = null;
    constructor(){
        // Cleanup expired entries every minute
        this.cleanupInterval = setInterval(()=>this.cleanup(), 60000);
    }
    set(key, value, ttlSeconds) {
        this.cache.set(key, {
            value,
            expiry: Date.now() + ttlSeconds * 1000
        });
    }
    get(key) {
        const entry = this.cache.get(key);
        if (!entry) return null;
        if (Date.now() > entry.expiry) {
            this.cache.delete(key);
            return null;
        }
        return entry.value;
    }
    delete(key) {
        return this.cache.delete(key);
    }
    deletePattern(pattern) {
        let count = 0;
        const regex = new RegExp(`^${pattern.replace(/\*/g, '.*')}$`);
        for (const key of this.cache.keys()){
            if (regex.test(key)) {
                this.cache.delete(key);
                count++;
            }
        }
        return count;
    }
    clear() {
        this.cache.clear();
    }
    cleanup() {
        const now = Date.now();
        for (const [key, entry] of this.cache.entries()){
            if (now > entry.expiry) {
                this.cache.delete(key);
            }
        }
    }
    destroy() {
        if (this.cleanupInterval) {
            clearInterval(this.cleanupInterval);
        }
    }
}
// ============================================================================
// UNIFIED CACHE SERVICE
// ============================================================================
class UnifiedCacheService {
    config = {
        priceTTL: 60,
        positionTTL: 30,
        tickerTTL: 10,
        orderbookTTL: 5,
        enableFallback: true
    };
    memoryCache;
    redisAvailable = false;
    constructor(){
        this.memoryCache = new MemoryCache();
        this.checkRedisConnection();
    }
    /**
   * Check Redis connection status
   */ async checkRedisConnection() {
        try {
            this.redisAvailable = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].isConnected();
            if (!this.redisAvailable && this.config.enableFallback) {
                console.log('⚠️ Redis not available, using in-memory cache fallback');
            }
        } catch  {
            this.redisAvailable = false;
        }
    }
    /**
   * Configure cache settings
   */ configure(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    // ============================================================================
    // PRICE CACHING
    // ============================================================================
    /**
   * Cache a single price
   */ async cachePrice(symbol, exchange, price, bidPrice, askPrice) {
        const cachedPrice = {
            symbol,
            exchange,
            price,
            bidPrice,
            askPrice,
            timestamp: Date.now()
        };
        const key = `price:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].set(key, cachedPrice, {
                    ttl: this.config.priceTTL
                });
            } catch  {
                this.memoryCache.set(key, cachedPrice, this.config.priceTTL);
            }
        } else if (this.config.enableFallback) {
            this.memoryCache.set(key, cachedPrice, this.config.priceTTL);
        }
    }
    /**
   * Cache multiple prices at once
   */ async cachePrices(prices) {
        for (const p of prices){
            await this.cachePrice(p.symbol, p.exchange, p.price, p.bidPrice, p.askPrice);
        }
    }
    /**
   * Get cached price
   */ async getPrice(symbol, exchange) {
        const key = `price:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].get(key);
            } catch  {
            // Fallback to memory cache
            }
        }
        return this.memoryCache.get(key);
    }
    /**
   * Get multiple cached prices
   */ async getPrices(symbols, exchange) {
        const result = new Map();
        for (const symbol of symbols){
            const price = await this.getPrice(symbol, exchange);
            if (price) {
                result.set(symbol, price);
            }
        }
        return result;
    }
    // ============================================================================
    // POSITION CACHING
    // ============================================================================
    /**
   * Cache a position
   */ async cachePosition(accountId, position) {
        const key = `position:${accountId}:${position.id}`;
        const indexKey = `positions:${accountId}`;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].set(key, position, {
                    ttl: this.config.positionTTL
                });
                // Add to index
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].hSet(indexKey, position.id, position.symbol);
            } catch  {
                this.memoryCache.set(key, position, this.config.positionTTL);
            }
        } else if (this.config.enableFallback) {
            this.memoryCache.set(key, position, this.config.positionTTL);
        }
    }
    /**
   * Cache multiple positions
   */ async cachePositions(accountId, positions) {
        for (const position of positions){
            await this.cachePosition(accountId, position);
        }
    }
    /**
   * Get cached position
   */ async getPosition(accountId, positionId) {
        const key = `position:${accountId}:${positionId}`;
        if (this.redisAvailable) {
            try {
                return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].get(key);
            } catch  {
            // Fallback
            }
        }
        return this.memoryCache.get(key);
    }
    /**
   * Get all cached positions for an account
   */ async getPositions(accountId) {
        const positions = [];
        if (this.redisAvailable) {
            try {
                const index = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].hGetAll(`positions:${accountId}`);
                for (const positionId of Object.keys(index)){
                    const position = await this.getPosition(accountId, positionId);
                    if (position) {
                        positions.push(position);
                    }
                }
            } catch  {
            // Fallback
            }
        }
        return positions;
    }
    /**
   * Invalidate position cache
   */ async invalidatePosition(accountId, positionId) {
        const key = `position:${accountId}:${positionId}`;
        const indexKey = `positions:${accountId}`;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].delete(key);
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].hDel(indexKey, positionId);
            } catch  {
            // Ignore
            }
        }
        this.memoryCache.delete(key);
    }
    /**
   * Invalidate all positions for an account
   */ async invalidatePositions(accountId) {
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].flush(`position:${accountId}`);
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].delete(`positions:${accountId}`);
            } catch  {
            // Ignore
            }
        }
        this.memoryCache.deletePattern(`position:${accountId}:*`);
    }
    // ============================================================================
    // TICKER CACHING
    // ============================================================================
    /**
   * Cache ticker data
   */ async cacheTicker(symbol, exchange, ticker) {
        const cachedTicker = {
            ...ticker,
            symbol,
            exchange,
            timestamp: Date.now()
        };
        const key = `ticker:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].set(key, cachedTicker, {
                    ttl: this.config.tickerTTL
                });
            } catch  {
                this.memoryCache.set(key, cachedTicker, this.config.tickerTTL);
            }
        } else if (this.config.enableFallback) {
            this.memoryCache.set(key, cachedTicker, this.config.tickerTTL);
        }
    }
    /**
   * Get cached ticker
   */ async getTicker(symbol, exchange) {
        const key = `ticker:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].get(key);
            } catch  {
            // Fallback
            }
        }
        return this.memoryCache.get(key);
    }
    // ============================================================================
    // ORDERBOOK CACHING
    // ============================================================================
    /**
   * Cache orderbook
   */ async cacheOrderbook(symbol, exchange, orderbook) {
        const key = `orderbook:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].set(key, orderbook, {
                    ttl: this.config.orderbookTTL
                });
            } catch  {
                this.memoryCache.set(key, orderbook, this.config.orderbookTTL);
            }
        } else if (this.config.enableFallback) {
            this.memoryCache.set(key, orderbook, this.config.orderbookTTL);
        }
    }
    /**
   * Get cached orderbook
   */ async getOrderbook(symbol, exchange) {
        const key = `orderbook:${exchange}:${symbol}`;
        if (this.redisAvailable) {
            try {
                return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].get(key);
            } catch  {
            // Fallback
            }
        }
        return this.memoryCache.get(key);
    }
    // ============================================================================
    // UTILITY METHODS
    // ============================================================================
    /**
   * Get or set with fetcher
   */ async getOrSet(key, fetcher, ttlSeconds) {
        // Try to get from cache
        if (this.redisAvailable) {
            try {
                const cached = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].get(key);
                if (cached !== null) {
                    return cached;
                }
            } catch  {
            // Ignore
            }
        } else {
            const cached = this.memoryCache.get(key);
            if (cached !== null) {
                return cached;
            }
        }
        // Fetch new value
        const value = await fetcher();
        // Cache it
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].set(key, value, {
                    ttl: ttlSeconds
                });
            } catch  {
            // Ignore
            }
        } else if (this.config.enableFallback) {
            this.memoryCache.set(key, value, ttlSeconds);
        }
        return value;
    }
    /**
   * Invalidate cache by pattern
   */ async invalidatePattern(pattern) {
        let count = 0;
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].flush(pattern);
                count = 1; // Redis doesn't return count
            } catch  {
            // Ignore
            }
        }
        count += this.memoryCache.deletePattern(pattern);
        return count;
    }
    /**
   * Clear all cache
   */ async clearAll() {
        if (this.redisAvailable) {
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].flush();
            } catch  {
            // Ignore
            }
        }
        this.memoryCache.clear();
    }
    /**
   * Get cache statistics
   */ getStats() {
        return {
            redis: {
                available: this.redisAvailable,
                stats: this.redisAvailable ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$redis$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["redisCache"].getStats() : undefined
            }
        };
    }
    /**
   * Cleanup resources
   */ destroy() {
        this.memoryCache.destroy();
    }
}
const unifiedCache = new UnifiedCacheService();
const __TURBOPACK__default__export__ = unifiedCache;
}),
"[project]/src/lib/cache/unified/index.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
/**
 * Unified Cache Module
 * 
 * Provides a unified caching layer for CITARION platform.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cache/unified/cache-service.ts [app-route] (ecmascript)");
;
;
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"];
}),
"[project]/src/lib/price-service/cached-price-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cachedPriceService",
    ()=>cachedPriceService,
    "default",
    ()=>__TURBOPACK__default__export__
]);
/**
 * Cached Price Service
 * 
 * High-performance price service using Redis caching.
 * Provides real-time price updates with intelligent caching.
 * 
 * Features:
 * - Multi-exchange price fetching
 * - Redis caching with fallback
 * - Batch price updates
 * - Automatic cache invalidation
 * - WebSocket integration support
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/cache/unified/index.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cache/unified/cache-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
;
// ============================================================================
// EXCHANGE PRICE FETCHERS
// ============================================================================
async function fetchBinancePrice(symbol) {
    try {
        const response = await fetch(`https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=${symbol.toUpperCase()}`);
        const data = await response.json();
        if (data.symbol) {
            return {
                symbol,
                exchange: 'binance',
                price: parseFloat(data.lastPrice),
                bidPrice: parseFloat(data.bidPrice),
                askPrice: parseFloat(data.askPrice),
                priceChange24h: parseFloat(data.priceChange),
                volume24h: parseFloat(data.volume),
                high24h: parseFloat(data.highPrice),
                low24h: parseFloat(data.lowPrice)
            };
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch Binance price for ${symbol}:`, error);
        return null;
    }
}
async function fetchBybitPrice(symbol) {
    try {
        const response = await fetch(`https://api.bybit.com/v5/market/tickers?category=linear&symbol=${symbol.toUpperCase()}`);
        const data = await response.json();
        if (data.result?.list?.[0]) {
            const ticker = data.result.list[0];
            return {
                symbol,
                exchange: 'bybit',
                price: parseFloat(ticker.lastPrice),
                bidPrice: parseFloat(ticker.bid1Price),
                askPrice: parseFloat(ticker.ask1Price),
                priceChange24h: parseFloat(ticker.price24hPcnt) * parseFloat(ticker.lastPrice),
                volume24h: parseFloat(ticker.volume24h),
                high24h: parseFloat(ticker.highPrice24h),
                low24h: parseFloat(ticker.lowPrice24h)
            };
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch Bybit price for ${symbol}:`, error);
        return null;
    }
}
async function fetchOkxPrice(symbol) {
    try {
        const instId = symbol.replace('USDT', '-USDT-SWAP');
        const response = await fetch(`https://www.okx.com/api/v5/market/ticker?instId=${instId}`);
        const data = await response.json();
        if (data.data?.[0]) {
            const ticker = data.data[0];
            return {
                symbol,
                exchange: 'okx',
                price: parseFloat(ticker.last),
                bidPrice: parseFloat(ticker.bidPx),
                askPrice: parseFloat(ticker.askPx),
                priceChange24h: parseFloat(ticker.open24h) - parseFloat(ticker.last),
                volume24h: parseFloat(ticker.vol24h),
                high24h: parseFloat(ticker.high24h),
                low24h: parseFloat(ticker.low24h)
            };
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch OKX price for ${symbol}:`, error);
        return null;
    }
}
async function fetchBitgetPrice(symbol) {
    try {
        const response = await fetch(`https://api.bitget.com/api/v2/mix/market/ticker?productType=USDT-FUTURES&symbol=${symbol.toUpperCase()}`);
        const data = await response.json();
        if (data.data?.[0]) {
            const ticker = data.data[0];
            return {
                symbol,
                exchange: 'bitget',
                price: parseFloat(ticker.lastPr),
                bidPrice: parseFloat(ticker.bidPr),
                askPrice: parseFloat(ticker.askPr),
                priceChange24h: parseFloat(ticker.change24h),
                volume24h: parseFloat(ticker.baseVolume),
                high24h: parseFloat(ticker.high24h),
                low24h: parseFloat(ticker.low24h)
            };
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch Bitget price for ${symbol}:`, error);
        return null;
    }
}
async function fetchBingxPrice(symbol) {
    try {
        const response = await fetch(`https://open-api.bingx.com/openApi/swap/v2/quote/ticker?symbol=${symbol.toUpperCase()}`);
        const data = await response.json();
        if (data.data) {
            const ticker = data.data;
            return {
                symbol,
                exchange: 'bingx',
                price: parseFloat(ticker.lastPrice),
                priceChange24h: parseFloat(ticker.priceChange),
                volume24h: parseFloat(ticker.volume),
                high24h: parseFloat(ticker.highPrice),
                low24h: parseFloat(ticker.lowPrice)
            };
        }
        return null;
    } catch (error) {
        console.error(`Failed to fetch BingX price for ${symbol}:`, error);
        return null;
    }
}
const EXCHANGE_FETCHERS = {
    binance: fetchBinancePrice,
    bybit: fetchBybitPrice,
    okx: fetchOkxPrice,
    bitget: fetchBitgetPrice,
    bingx: fetchBingxPrice
};
// ============================================================================
// PRICE SERVICE
// ============================================================================
class CachedPriceService {
    config = {
        cacheTTL: 60,
        batchSize: 50,
        updateInterval: 5000,
        exchanges: [
            'binance',
            'bybit',
            'okx',
            'bitget',
            'bingx'
        ]
    };
    subscriptions = new Map();
    updateTimer = null;
    isRunning = false;
    /**
   * Configure the price service
   */ configure(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    /**
   * Get price for a symbol from cache or fetch
   */ async getPrice(symbol, exchange = 'binance', forceRefresh = false) {
        // Check cache first
        if (!forceRefresh) {
            const cached = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].getPrice(symbol, exchange);
            if (cached) {
                return cached;
            }
        }
        // Fetch from exchange
        const fetcher = EXCHANGE_FETCHERS[exchange];
        if (!fetcher) {
            console.error(`Unknown exchange: ${exchange}`);
            return null;
        }
        const update = await fetcher(symbol);
        if (!update) {
            return null;
        }
        // Cache the result
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].cachePrice(symbol, exchange, update.price, update.bidPrice, update.askPrice);
        // Also cache ticker data
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].cacheTicker(symbol, exchange, {
            lastPrice: update.price,
            priceChange24h: update.priceChange24h || 0,
            priceChangePercent24h: update.priceChange24h && update.price ? update.priceChange24h / update.price * 100 : 0,
            volume24h: update.volume24h || 0,
            high24h: update.high24h || update.price,
            low24h: update.low24h || update.price
        });
        return {
            symbol,
            exchange,
            price: update.price,
            bidPrice: update.bidPrice,
            askPrice: update.askPrice,
            timestamp: Date.now()
        };
    }
    /**
   * Get prices for multiple symbols
   */ async getPrices(symbols, exchange = 'binance', forceRefresh = false) {
        const result = new Map();
        // Process in batches
        for(let i = 0; i < symbols.length; i += this.config.batchSize){
            const batch = symbols.slice(i, i + this.config.batchSize);
            const promises = batch.map((s)=>this.getPrice(s, exchange, forceRefresh));
            const prices = await Promise.all(promises);
            for(let j = 0; j < batch.length; j++){
                const price = prices[j];
                if (price) {
                    result.set(batch[j], price);
                }
            }
        }
        return result;
    }
    /**
   * Get ticker data
   */ async getTicker(symbol, exchange = 'binance') {
        // Ensure we have fresh data
        await this.getPrice(symbol, exchange);
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].getTicker(symbol, exchange);
    }
    /**
   * Get best price across exchanges
   */ async getBestPrice(symbol, side) {
        const prices = await Promise.all(this.config.exchanges.map((e)=>this.getPrice(symbol, e)));
        let bestPrice = null;
        let bestExchange = null;
        for (const price of prices){
            if (!price) continue;
            const relevantPrice = side === 'BUY' ? price.askPrice : price.bidPrice;
            if (relevantPrice === undefined) continue;
            if (bestPrice === null) {
                bestPrice = relevantPrice;
                bestExchange = price.exchange;
                continue;
            }
            // For BUY, we want the lowest ask price
            // For SELL, we want the highest bid price
            if (side === 'BUY' && relevantPrice < bestPrice) {
                bestPrice = relevantPrice;
                bestExchange = price.exchange;
            } else if (side === 'SELL' && relevantPrice > bestPrice) {
                bestPrice = relevantPrice;
                bestExchange = price.exchange;
            }
        }
        return bestPrice !== null && bestExchange !== null ? {
            price: bestPrice,
            exchange: bestExchange
        } : null;
    }
    /**
   * Subscribe to price updates
   */ subscribe(symbol, exchange, callback) {
        const key = `${exchange}:${symbol}`;
        if (!this.subscriptions.has(key)) {
            this.subscriptions.set(key, new Set());
        }
        this.subscriptions.get(key).add(callback);
        // Start update loop if not running
        if (!this.isRunning) {
            this.startUpdateLoop();
        }
        // Return unsubscribe function
        return ()=>{
            this.subscriptions.get(key)?.delete(callback);
            if (this.subscriptions.get(key)?.size === 0) {
                this.subscriptions.delete(key);
            }
            if (this.subscriptions.size === 0) {
                this.stopUpdateLoop();
            }
        };
    }
    /**
   * Start the update loop
   */ startUpdateLoop() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.updateTimer = setInterval(()=>this.updatePrices(), this.config.updateInterval);
    }
    /**
   * Stop the update loop
   */ stopUpdateLoop() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
        }
        this.isRunning = false;
    }
    /**
   * Update prices for all subscribed symbols
   */ async updatePrices() {
        const updates = [];
        for (const [key, callbacks] of this.subscriptions){
            const [exchange, symbol] = key.split(':');
            updates.push((async ()=>{
                const price = await this.getPrice(symbol, exchange, true);
                if (price) {
                    const update = {
                        symbol,
                        exchange,
                        price: price.price,
                        bidPrice: price.bidPrice,
                        askPrice: price.askPrice
                    };
                    for (const callback of callbacks){
                        try {
                            callback(update);
                        } catch (error) {
                            console.error('Price callback error:', error);
                        }
                    }
                }
            })());
        }
        await Promise.all(updates);
    }
    /**
   * Invalidate price cache
   */ async invalidatePrice(symbol, exchange) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].invalidatePattern(`price:${exchange}:${symbol}`);
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].invalidatePattern(`ticker:${exchange}:${symbol}`);
    }
    /**
   * Invalidate all price caches
   */ async invalidateAllPrices() {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].invalidatePattern('price:*');
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].invalidatePattern('ticker:*');
    }
    /**
   * Store price to database
   */ async storePriceToDb(symbol, exchange, price) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].marketPrice.upsert({
                where: {
                    symbol
                },
                update: {
                    price,
                    lastUpdate: new Date()
                },
                create: {
                    symbol,
                    exchange: exchange.toUpperCase(),
                    price,
                    lastUpdate: new Date()
                }
            });
        } catch (error) {
            console.error('Failed to store price to database:', error);
        }
    }
    /**
   * Sync prices from database to cache
   */ async syncPricesFromDb() {
        const prices = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].marketPrice.findMany();
        for (const p of prices){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cache$2f$unified$2f$cache$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedCache"].cachePrice(p.symbol, p.exchange.toLowerCase(), p.price, p.bidPrice ?? undefined, p.askPrice ?? undefined);
        }
        return prices.length;
    }
}
const cachedPriceService = new CachedPriceService();
const __TURBOPACK__default__export__ = cachedPriceService;
}),
"[project]/src/lib/price-service/index.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
/**
 * Price Service Module
 * 
 * Provides cached price services for CITARION platform.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$service$2f$cached$2d$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/price-service/cached-price-service.ts [app-route] (ecmascript)");
;
;
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$service$2f$cached$2d$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cachedPriceService"];
}),
"[project]/src/lib/trading/trading-errors.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Trading Errors - Professional Error Handling
 * 
 * Hierarchical error types for trading operations.
 * Each error type is recoverable or not, allowing for proper retry logic.
 */ /**
 * Base trading error class with classification
 */ __turbopack_context__.s([
    "BalanceError",
    ()=>BalanceError,
    "DEFAULT_RETRY_CONFIG",
    ()=>DEFAULT_RETRY_CONFIG,
    "ExchangeError",
    ()=>ExchangeError,
    "OrderError",
    ()=>OrderError,
    "PositionError",
    ()=>PositionError,
    "RiskError",
    ()=>RiskError,
    "SignalError",
    ()=>SignalError,
    "TimeoutError",
    ()=>TimeoutError,
    "TradingError",
    ()=>TradingError,
    "isAuthError",
    ()=>isAuthError,
    "isRateLimitError",
    ()=>isRateLimitError,
    "isRecoverableError",
    ()=>isRecoverableError,
    "withRetry",
    ()=>withRetry,
    "withTimeout",
    ()=>withTimeout
]);
class TradingError extends Error {
    code;
    recoverable;
    httpStatus;
    details;
    timestamp;
    constructor(message, code, recoverable = false, httpStatus = 500, details){
        super(message);
        this.name = 'TradingError';
        this.code = code;
        this.recoverable = recoverable;
        this.httpStatus = httpStatus;
        this.details = details;
        this.timestamp = new Date();
        // Maintain proper stack trace in V8 environments
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            code: this.code,
            recoverable: this.recoverable,
            httpStatus: this.httpStatus,
            details: this.details,
            timestamp: this.timestamp.toISOString(),
            stack: this.stack
        };
    }
}
class BalanceError extends TradingError {
    constructor(message, code, details){
        super(message, code, code === 'BALANCE_SYNC_ERROR', 500, details);
        this.name = 'BalanceError';
    }
}
class OrderError extends TradingError {
    constructor(message, code, recoverable = false, details){
        super(message, code, recoverable || code === 'ORDER_TIMEOUT', 500, details);
        this.name = 'OrderError';
    }
}
class ExchangeError extends TradingError {
    constructor(message, code, details){
        const recoverable = code === 'EXCHANGE_UNREACHABLE' || code === 'EXCHANGE_RATE_LIMITED';
        const httpStatus = code === 'EXCHANGE_RATE_LIMITED' ? 429 : 500;
        super(message, code, recoverable, httpStatus, details);
        this.name = 'ExchangeError';
    }
}
class PositionError extends TradingError {
    constructor(message, code, details){
        super(message, code, false, 500, details);
        this.name = 'PositionError';
    }
}
class SignalError extends TradingError {
    constructor(message, code, details){
        super(message, code, false, 400, details);
        this.name = 'SignalError';
    }
}
class RiskError extends TradingError {
    constructor(message, code, details){
        super(message, code, false, 400, details);
        this.name = 'RiskError';
    }
}
class TimeoutError extends TradingError {
    timeoutMs;
    constructor(operation, timeoutMs){
        super(`${operation} timed out after ${timeoutMs}ms`, 'TIMEOUT', true, 408, {
            operation,
            timeoutMs
        });
        this.name = 'TimeoutError';
        this.timeoutMs = timeoutMs;
    }
}
function isRecoverableError(error) {
    if (error instanceof TradingError) {
        return error.recoverable;
    }
    // Network errors are generally recoverable
    if (error instanceof Error) {
        const message = error.message.toLowerCase();
        if (message.includes('network') || message.includes('timeout') || message.includes('econnrefused') || message.includes('econnreset') || message.includes('socket hang up')) {
            return true;
        }
    }
    return false;
}
function isRateLimitError(error) {
    if (error instanceof ExchangeError && error.code === 'EXCHANGE_RATE_LIMITED') {
        return true;
    }
    if (error instanceof Error) {
        const message = error.message.toLowerCase();
        return message.includes('rate limit') || message.includes('too many requests');
    }
    return false;
}
function isAuthError(error) {
    if (error instanceof ExchangeError && error.code === 'EXCHANGE_AUTH_FAILED') {
        return true;
    }
    if (error instanceof Error) {
        const message = error.message.toLowerCase();
        return message.includes('unauthorized') || message.includes('invalid api key') || message.includes('invalid signature') || message.includes('permission denied');
    }
    return false;
}
async function withTimeout(operation, timeoutMs, operationName) {
    let timeoutId;
    const timeoutPromise = new Promise((_, reject)=>{
        timeoutId = setTimeout(()=>{
            reject(new TimeoutError(operationName, timeoutMs));
        }, timeoutMs);
    });
    try {
        const result = await Promise.race([
            operation,
            timeoutPromise
        ]);
        clearTimeout(timeoutId);
        return result;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}
const DEFAULT_RETRY_CONFIG = {
    maxRetries: 3,
    baseDelayMs: 1000,
    maxDelayMs: 30000,
    backoffMultiplier: 2,
    retryableErrors: [
        'TIMEOUT',
        'EXCHANGE_UNREACHABLE',
        'EXCHANGE_RATE_LIMITED',
        'ORDER_TIMEOUT',
        'BALANCE_SYNC_ERROR'
    ]
};
async function withRetry(operation, config = {}, operationName = 'operation') {
    const finalConfig = {
        ...DEFAULT_RETRY_CONFIG,
        ...config
    };
    let lastError = null;
    let delay = finalConfig.baseDelayMs;
    for(let attempt = 1; attempt <= finalConfig.maxRetries + 1; attempt++){
        try {
            return await operation();
        } catch (error) {
            lastError = error instanceof Error ? error : new Error(String(error));
            // Check if error is retryable
            const errorCode = error instanceof TradingError ? error.code : '';
            const isRetryable = isRecoverableError(error) || finalConfig.retryableErrors.includes(errorCode);
            if (!isRetryable || attempt > finalConfig.maxRetries) {
                throw error;
            }
            console.warn(`[Retry] ${operationName} attempt ${attempt}/${finalConfig.maxRetries + 1} failed: ${lastError.message}. Retrying in ${delay}ms...`);
            // Wait before retry
            await new Promise((resolve)=>setTimeout(resolve, delay));
            // Exponential backoff
            delay = Math.min(delay * finalConfig.backoffMultiplier, finalConfig.maxDelayMs);
        }
    }
    throw lastError;
}
}),
"[project]/src/lib/trading/unified-engine.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoTradeHandler",
    ()=>DemoTradeHandler,
    "LiveTradeHandler",
    ()=>LiveTradeHandler,
    "PaperTradeHandler",
    ()=>PaperTradeHandler,
    "SignalParser",
    ()=>SignalParser,
    "TRAILING_PRESETS",
    ()=>TRAILING_PRESETS,
    "UnifiedTradingEngine",
    ()=>UnifiedTradingEngine,
    "default",
    ()=>__TURBOPACK__default__export__,
    "demoHandler",
    ()=>demoHandler,
    "liveHandler",
    ()=>liveHandler,
    "paperHandler",
    ()=>paperHandler,
    "unifiedTradingEngine",
    ()=>unifiedTradingEngine
]);
/**
 * Unified Trading Engine for CITARION Platform
 * 
 * Single engine with SEPARATE MODE HANDLERS: LIVE, DEMO, PAPER
 * Used by: Built-in Chat, Telegram Bot, Manual Trading, Auto Trading
 * 
 * Architecture v4 - Mode-Specific Handlers:
 * 
 * ┌─────────────────────────────────────────────────────────────┐
 * │                    UnifiedTradingEngine                     │
 * ├─────────────────────────────────────────────────────────────┤
 * │  executeTrade(request)                                      │
 * │      │                                                      │
 * │      ├── mode === 'LIVE'  ──► LiveTradeHandler             │
 * │      │                         - Real exchange API calls    │
 * │      │                         - Real balance checks        │
 * │      │                         - Real order execution       │
 * │      │                                                      │
 * │      ├── mode === 'DEMO'  ──► DemoTradeHandler             │
 * │      │                         - Virtual balance            │
 * │      │                         - Slippage (0.05%)           │
 * │      │                         - Fees (maker/taker)         │
 * │      │                         - Basic liquidation          │
 * │      │                                                      │
 * │      └── mode === 'PAPER' ──► PaperTradeHandler            │
 * │                                  - Virtual balance          │
 * │                                  - Full simulation          │
 * │                                  - Funding rate (8h)        │
 * │                                  - Equity curve             │
 * │                                  - Sharpe/Sortino metrics   │
 * │                                  - Advanced liquidation     │
 * └─────────────────────────────────────────────────────────────┘
 * 
 * Features:
 * - Multi-mode support (LIVE/DEMO/PAPER)
 * - Cornix signal format parsing
 * - Signal filtering and validation
 * - Smart order execution
 * - Position management
 * - Trailing stop (5 modes)
 * - TP Grace (retry unfilled TP orders)
 * - Position monitoring
 * - Risk management integration
 * - Multi-exchange support
 * 
 * Note: TESTNET mode has been merged into DEMO mode.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$keys$2f$credential$2d$manager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api-keys/credential-manager.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$service$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/price-service/index.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$service$2f$cached$2d$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/price-service/cached-price-service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/trading-errors.ts [app-route] (ecmascript)");
;
;
;
;
// ==================== CONSTANTS ====================
const DEFAULT_SIGNAL_FILTER = {
    requireSL: false,
    requireTP: false,
    maxLeverage: 125,
    minLeverage: 1
};
const EXCHANGE_CLIENTS = {
    binance: '@/lib/exchange/binance-client',
    bybit: '@/lib/exchange/bybit-client',
    okx: '@/lib/exchange/okx-client',
    bitget: '@/lib/exchange/bitget-client',
    kucoin: '@/lib/exchange/kucoin-client',
    bingx: '@/lib/exchange/bingx-client',
    coinbase: '@/lib/exchange/coinbase-client',
    huobi: '@/lib/exchange/huobi-client',
    hyperliquid: '@/lib/exchange/hyperliquid-client',
    bitmex: '@/lib/exchange/bitmex-client',
    blofin: '@/lib/exchange/blofin-client',
    gate: '@/lib/exchange/gate-client',
    mexc: '@/lib/exchange/mexc-client'
};
const TRAILING_PRESETS = {
    conservativeBreakeven: {
        enabled: true,
        type: 'BREAKEVEN',
        triggerType: 'TARGET_REACHED',
        triggerValue: 1
    },
    moderateMovingTarget: {
        enabled: true,
        type: 'MOVING_TARGET',
        triggerType: 'TARGET_REACHED',
        triggerValue: 1
    },
    aggressivePercent: {
        enabled: true,
        type: 'PERCENT_BELOW_HIGHEST',
        triggerType: 'PERCENT_ABOVE_ENTRY',
        triggerValue: 5,
        trailingPercent: 2
    },
    scalping: {
        enabled: true,
        type: 'PERCENT_BELOW_TRIGGER',
        triggerType: 'PERCENT_ABOVE_ENTRY',
        triggerValue: 2,
        trailingPercent: 1
    },
    swing: {
        enabled: true,
        type: 'MOVING_2_TARGET',
        triggerType: 'TARGET_REACHED',
        triggerValue: 2
    }
};
class SignalParser {
    static parse(text) {
        const upperText = text.toUpperCase();
        const marketType = /\bSPOT\b/i.test(text) ? 'SPOT' : 'FUTURES';
        const symbolMatch = text.match(/#?([A-Z][A-Z0-9]{1,9})[\/\-]?([A-Z]{2,10})?/i);
        let symbol = '';
        if (symbolMatch) {
            const base = symbolMatch[1].toUpperCase();
            const quote = symbolMatch[2]?.toUpperCase() || 'USDT';
            symbol = base.includes('USDT') || base.includes('USD') ? base : `${base}${quote}`;
        }
        if (!symbol) return null;
        let direction = 'LONG';
        if (/\bSHORT\b|\bSELL\b|шорт/i.test(text)) {
            direction = 'SHORT';
        }
        const action = direction === 'LONG' ? 'BUY' : 'SELL';
        const signalType = /\bBREAKOUT\b|\bENTER ABOVE\b|\bENTER BELOW\b/i.test(text) ? 'BREAKOUT' : 'REGULAR';
        const entryPrices = [];
        const numberedEntries = text.matchAll(/(?:^|\n)\s*(\d+)\)\s*(\d+(?:\.\d+)?)/gm);
        for (const match of numberedEntries){
            const price = parseFloat(match[2]);
            if (!isNaN(price)) entryPrices.push(price);
        }
        if (entryPrices.length === 0) {
            const entryMatch = text.match(/(?:ENTRY|BUY|ВХОД)[:\s]+([\d\s.,]+)/i);
            if (entryMatch) {
                const prices = entryMatch[1].split(/[\s,]+/).map((n)=>parseFloat(n)).filter((n)=>!isNaN(n));
                entryPrices.push(...prices);
            }
        }
        if (entryPrices.length === 0) {
            const tpEntries = text.matchAll(/ENTRY\s*(\d+)[:\s]+(\d+(?:\.\d+)?)/gi);
            for (const match of tpEntries){
                const price = parseFloat(match[2]);
                if (!isNaN(price)) entryPrices.push(price);
            }
        }
        let entryZone;
        const zoneMatch = text.match(/(?:ENTRY ZONE|BUY ZONE)[:\s]+(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)/i);
        if (zoneMatch) {
            const min = parseFloat(zoneMatch[1]);
            const max = parseFloat(zoneMatch[2]);
            if (!isNaN(min) && !isNaN(max)) {
                entryZone = {
                    min: Math.min(min, max),
                    max: Math.max(min, max)
                };
                if (entryPrices.length === 0) {
                    entryPrices.push((min + max) / 2);
                }
            }
        }
        const takeProfits = [];
        const tpMatches = [];
        const numberedTPs = text.matchAll(/(?:^|\n)\s*(\d+)\)\s*(\d+(?:\.\d+)?)/gm);
        for (const match of numberedTPs){
            const contextBefore = text.substring(Math.max(0, match.index - 50), match.index);
            if (/TAKE.?PROFIT|TP|TARGET|ЦЕЛЬ/i.test(contextBefore)) {
                const price = parseFloat(match[2]);
                if (!isNaN(price)) tpMatches.push(price);
            }
        }
        if (tpMatches.length === 0) {
            const tpMatch = text.match(/(?:TAKE.?PROFIT|TP|TARGET|ЦЕЛЬ)[:\s]+([\d\s.,]+)/i);
            if (tpMatch) {
                const prices = tpMatch[1].split(/[\s,]+/).map((n)=>parseFloat(n)).filter((n)=>!isNaN(n));
                tpMatches.push(...prices);
            }
        }
        if (tpMatches.length === 0) {
            const tpN = text.matchAll(/TP\s*(\d+)[:\s]+(\d+(?:\.\d+)?)/gi);
            for (const match of tpN){
                const price = parseFloat(match[2]);
                if (!isNaN(price)) tpMatches.push(price);
            }
        }
        const totalTP = tpMatches.length;
        for(let i = 0; i < tpMatches.length; i++){
            const percentage = totalTP > 0 ? 100 / totalTP : 100;
            takeProfits.push({
                price: tpMatches[i],
                percentage
            });
        }
        let stopLoss;
        const slMatch = text.match(/(?:STOP.?LOSS|SL|STOP|СТОП)[:\s]+(\d+(?:\.\d+)?)/i);
        if (slMatch) {
            stopLoss = parseFloat(slMatch[1]);
        }
        if (!stopLoss) {
            const numberedSL = text.match(/STOP\s*TARGETS?:\s*\n?\s*1\)\s*(\d+(?:\.\d+)?)/i);
            if (numberedSL) {
                stopLoss = parseFloat(numberedSL[1]);
            }
        }
        if (entryPrices.length > 0 && stopLoss) {
            const entryPrice = entryPrices[0];
            if (stopLoss > entryPrice && direction === 'LONG') {
                direction = 'SHORT';
            } else if (stopLoss < entryPrice && direction === 'SHORT') {
                direction = 'LONG';
            }
        }
        let leverage = 10;
        const levMatch = text.match(/(?:LEVERAGE|LEV|ПЛЕЧО)[:\s]*(?:ISOLATED|CROSS)?[:\s]*(\d+)/i) || text.match(/(?:ISOLATED|CROSS)[:\s]*(\d+)/i) || text.match(/X(\d+)/i) || text.match(/(\d+)X/i);
        if (levMatch) {
            leverage = parseInt(levMatch[1]) || 10;
        }
        let marginMode = 'isolated';
        if (/\bCROSS\b/i.test(text)) {
            marginMode = 'cross';
        }
        const exchanges = [];
        const exchangeMatch = text.match(/EXCHANGES?[:\s]+([A-Za-z,\s]+)/i);
        if (exchangeMatch) {
            const exchangeList = exchangeMatch[1].split(/[,]+/).map((e)=>e.trim().toLowerCase());
            for (const ex of exchangeList){
                if (ex.includes('binance')) exchanges.push('binance');
                else if (ex.includes('bybit')) exchanges.push('bybit');
                else if (ex.includes('okx')) exchanges.push('okx');
                else if (ex.includes('bitget')) exchanges.push('bitget');
                else if (ex.includes('kucoin')) exchanges.push('kucoin');
                else if (ex.includes('bingx')) exchanges.push('bingx');
                else if (ex.includes('gate')) exchanges.push('gate');
                else if (ex.includes('mexc')) exchanges.push('mexc');
            }
        }
        let amountPercent;
        const amountMatch = text.match(/(?:AMOUNT|CAPITAL|RISK)[:\s]*(\d+(?:\.\d+)?)\s*%/i);
        if (amountMatch) {
            amountPercent = Math.min(parseFloat(amountMatch[1]), 20);
        }
        let riskPercent;
        const riskMatch = text.match(/RISK\s*(?:MANAGEMENT)?[:\s]*(\d+(?:\.\d+)?)\s*%/i);
        if (riskMatch) {
            riskPercent = Math.min(parseFloat(riskMatch[1]), 20);
        }
        let trailingConfig;
        if (/TRAILING/i.test(text)) {
            trailingConfig = {
                enabled: true,
                type: 'PERCENT_BELOW_HIGHEST',
                triggerType: 'PERCENT_ABOVE_ENTRY',
                triggerValue: 1,
                trailingPercent: 0.5
            };
            const trailPercentMatch = text.match(/TRAILING[^%]*?(\d+(?:\.\d+)?)\s*%/i);
            if (trailPercentMatch) {
                trailingConfig.trailingPercent = parseFloat(trailPercentMatch[1]);
            }
        }
        return {
            symbol,
            direction,
            action,
            entryPrices,
            entryZone,
            takeProfits,
            stopLoss,
            leverage,
            marginMode,
            marketType,
            exchanges: exchanges.length > 0 ? exchanges : undefined,
            signalType,
            amountPercent,
            riskPercent,
            trailingConfig,
            rawText: text
        };
    }
    static validate(signal, filter) {
        const filters = [];
        let score = 50;
        if (filter.requireSL && !signal.stopLoss) {
            filters.push({
                name: 'SL_REQUIRED',
                passed: false,
                reason: 'Stop loss is required'
            });
        } else {
            filters.push({
                name: 'SL_REQUIRED',
                passed: true
            });
            if (signal.stopLoss) score += 10;
        }
        if (filter.requireTP && signal.takeProfits.length === 0) {
            filters.push({
                name: 'TP_REQUIRED',
                passed: false,
                reason: 'Take profit is required'
            });
        } else {
            filters.push({
                name: 'TP_REQUIRED',
                passed: true
            });
            if (signal.takeProfits.length >= 3) score += 10;
            else if (signal.takeProfits.length >= 2) score += 5;
        }
        if (filter.maxLeverage && signal.leverage > filter.maxLeverage) {
            filters.push({
                name: 'LEVERAGE_MAX',
                passed: false,
                reason: `Leverage ${signal.leverage}x exceeds max ${filter.maxLeverage}x`
            });
        } else {
            filters.push({
                name: 'LEVERAGE_MAX',
                passed: true
            });
        }
        if (filter.allowedSymbols && filter.allowedSymbols.length > 0) {
            if (!filter.allowedSymbols.includes(signal.symbol)) {
                filters.push({
                    name: 'SYMBOL_ALLOWED',
                    passed: false,
                    reason: `Symbol ${signal.symbol} not in allowed list`
                });
            } else {
                filters.push({
                    name: 'SYMBOL_ALLOWED',
                    passed: true
                });
            }
        }
        if (filter.blockedSymbols && filter.blockedSymbols.includes(signal.symbol)) {
            filters.push({
                name: 'SYMBOL_BLOCKED',
                passed: false,
                reason: `Symbol ${signal.symbol} is blocked`
            });
        }
        if (filter.directionFilter && filter.directionFilter !== 'BOTH') {
            if (signal.direction !== filter.directionFilter) {
                filters.push({
                    name: 'DIRECTION',
                    passed: false,
                    reason: `Only ${filter.directionFilter} signals allowed`
                });
            } else {
                filters.push({
                    name: 'DIRECTION',
                    passed: true
                });
            }
        }
        if (signal.entryPrices.length > 0 && signal.stopLoss && signal.takeProfits.length > 0) {
            const entryPrice = signal.entryPrices[0];
            const tpPrice = signal.takeProfits[0].price;
            const risk = signal.direction === 'LONG' ? Math.abs(entryPrice - signal.stopLoss) / entryPrice : Math.abs(signal.stopLoss - entryPrice) / entryPrice;
            const reward = signal.direction === 'LONG' ? Math.abs(tpPrice - entryPrice) / entryPrice : Math.abs(entryPrice - tpPrice) / entryPrice;
            const rr = risk > 0 ? reward / risk : 0;
            if (filter.minRiskRewardRatio && rr < filter.minRiskRewardRatio) {
                filters.push({
                    name: 'RR_MIN',
                    passed: false,
                    reason: `R:R ${rr.toFixed(2)} below minimum ${filter.minRiskRewardRatio}`
                });
            } else {
                filters.push({
                    name: 'RR_MIN',
                    passed: true
                });
                if (rr >= 3) score += 20;
                else if (rr >= 2) score += 15;
                else if (rr >= 1.5) score += 10;
            }
        }
        const valid = filters.every((f)=>f.passed);
        return {
            valid,
            score: Math.min(100, score),
            filters
        };
    }
}
class UnifiedTradingEngine {
    static instance;
    clientCache = new Map();
    positionMonitors = new Map();
    // ==================== v3: SIMULATION PROPERTIES ====================
    /** Virtual balances for DEMO/PAPER mode */ virtualBalances = new Map();
    /** Equity curve tracking */ equityCurves = new Map();
    /** Pending limit orders for matching */ pendingOrders = new Map();
    /** Last funding settlement time per symbol */ lastFundingTime = new Map();
    /** Peak equity for drawdown calculation */ peakEquity = new Map();
    /** Trade history for metrics */ tradeHistory = new Map();
    /** Default simulation config */ DEFAULT_SIMULATION_CONFIG = {
        slippagePercent: 0.05,
        makerFeePercent: 0.02,
        takerFeePercent: 0.04,
        enableFunding: true,
        fundingIntervalMs: 8 * 60 * 60 * 1000,
        baseFundingRate: 0.01,
        maintenanceMarginPercent: 0.5
    };
    constructor(){
        // Initialize virtual balances for common currencies
        this.initializeVirtualBalances();
    }
    /**
   * Initialize virtual balances with default starting capital
   */ initializeVirtualBalances() {
        const defaultBalance = {
            currency: 'USDT',
            total: 10000,
            available: 10000,
            frozen: 0
        };
    // Will be set per account when needed
    }
    static getInstance() {
        if (!UnifiedTradingEngine.instance) {
            UnifiedTradingEngine.instance = new UnifiedTradingEngine();
        }
        return UnifiedTradingEngine.instance;
    }
    async executeTrade(request) {
        const { signal, config, source, userId, accountId, entryOrderType, triggerPrice } = request;
        const warnings = [];
        try {
            const filterConfig = {
                ...DEFAULT_SIGNAL_FILTER,
                ...config.signalFilter
            };
            const validation = SignalParser.validate(signal, filterConfig);
            if (!validation.valid) {
                return {
                    success: false,
                    error: 'Signal validation failed',
                    errorCode: 'SIGNAL_FILTERED',
                    warnings: validation.filters.filter((f)=>!f.passed).map((f)=>f.reason || f.name)
                };
            }
            let account = await this.getOrCreateAccount(userId, config, accountId);
            if (!account) {
                return {
                    success: false,
                    error: 'Failed to get or create trading account',
                    errorCode: 'ACCOUNT_NOT_FOUND'
                };
            }
            const client = await this.getExchangeClient(account.id, config);
            if (!client && config.mode !== 'PAPER' && config.mode !== 'DEMO') {
                return {
                    success: false,
                    error: 'Failed to initialize exchange client',
                    errorCode: 'CLIENT_INIT_FAILED'
                };
            }
            const currentPrice = await this.getCurrentPrice(signal.symbol, config.exchangeId, client);
            if (!currentPrice) {
                return {
                    success: false,
                    error: 'Failed to get current price',
                    errorCode: 'PRICE_UNAVAILABLE'
                };
            }
            const positionSize = await this.calculatePositionSize(signal, account, currentPrice, config, client);
            if (positionSize <= 0) {
                return {
                    success: false,
                    error: 'Invalid position size',
                    errorCode: 'INVALID_SIZE'
                };
            }
            const orderResult = await this.executeEntryOrder(signal, positionSize, currentPrice, config, client, account, entryOrderType || 'MARKET', triggerPrice);
            if (!orderResult.success) {
                return {
                    success: false,
                    error: orderResult.error || 'Order execution failed',
                    errorCode: orderResult.errorCode || 'ORDER_FAILED'
                };
            }
            const position = await this.createPositionRecord(signal, orderResult, positionSize, account.id, config, source);
            if (signal.takeProfits.length > 0) {
                const tpResult = await this.setTakeProfitOrders(signal, position, positionSize, config, client);
                if (!tpResult.success) {
                    warnings.push(`TP orders: ${tpResult.error}`);
                }
            }
            if (signal.stopLoss) {
                const slResult = await this.setStopLossOrder(signal, position, positionSize, config, client);
                if (!slResult.success) {
                    warnings.push(`SL order: ${slResult.error}`);
                }
            }
            if (signal.trailingConfig?.enabled) {
                await this.setupTrailingStop(position.id, signal, currentPrice);
            }
            await this.logExecution(signal, orderResult, position, source, userId);
            this.startPositionMonitoring(position.id, config);
            return {
                success: true,
                tradeId: position.id,
                orderId: orderResult.order?.id,
                positionId: position.id,
                symbol: signal.symbol,
                direction: signal.direction,
                quantity: positionSize,
                entryPrice: orderResult.order?.avgPrice || currentPrice,
                takeProfits: signal.takeProfits,
                stopLoss: signal.stopLoss,
                leverage: signal.leverage,
                warnings
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            console.error('[UnifiedTradingEngine] Trade execution failed:', error);
            return {
                success: false,
                error: errorMessage,
                errorCode: 'EXECUTION_ERROR',
                warnings
            };
        }
    }
    async closePosition(positionId, userId, reason = 'MANUAL') {
        try {
            const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                where: {
                    id: positionId
                },
                include: {
                    account: true
                }
            });
            if (!position) {
                return {
                    success: false,
                    error: 'Position not found',
                    errorCode: 'POSITION_NOT_FOUND'
                };
            }
            if (position.status !== 'OPEN' && position.status !== 'ACTIVE' && position.status !== 'OPENING') {
                return {
                    success: false,
                    error: 'Position is not active',
                    errorCode: 'POSITION_NOT_ACTIVE'
                };
            }
            const config = {
                mode: position.isDemo ? 'DEMO' : 'LIVE',
                exchangeId: position.account.exchangeId,
                marketType: 'FUTURES'
            };
            const client = await this.getExchangeClient(position.accountId, config);
            const currentPrice = await this.getCurrentPrice(position.symbol, position.account.exchangeId, client);
            let closeResult = {
                success: true
            };
            if (client && config.mode !== 'PAPER' && config.mode !== 'DEMO') {
                const side = position.direction === 'LONG' ? 'sell' : 'buy';
                closeResult = await client.createOrder({
                    symbol: position.symbol,
                    side,
                    type: 'market',
                    quantity: position.filledAmount,
                    reduceOnly: true,
                    positionSide: position.direction.toLowerCase(),
                    clientOrderId: `close-${Date.now()}`
                });
            }
            if (!closeResult.success) {
                return {
                    success: false,
                    error: closeResult.error || 'Close order failed',
                    errorCode: closeResult.errorCode || 'CLOSE_FAILED'
                };
            }
            const entryPrice = position.avgEntryPrice;
            const closePrice = closeResult.order?.avgPrice || currentPrice || entryPrice;
            const quantity = position.filledAmount;
            const leverage = position.leverage;
            let pnl;
            if (position.direction === 'LONG') {
                pnl = (closePrice - entryPrice) * quantity * leverage;
            } else {
                pnl = (entryPrice - closePrice) * quantity * leverage;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                where: {
                    id: positionId
                },
                data: {
                    status: 'CLOSED',
                    closedAt: new Date(),
                    closeReason: reason,
                    realizedPnl: pnl
                }
            });
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].trade.create({
                data: {
                    userId: position.account.userId,
                    accountId: position.accountId,
                    positionId: position.id,
                    symbol: position.symbol,
                    direction: position.direction,
                    status: 'CLOSED',
                    entryPrice: position.avgEntryPrice,
                    entryTime: position.createdAt,
                    amount: quantity,
                    leverage: position.leverage,
                    exitPrice: closePrice,
                    exitTime: new Date(),
                    closeReason: reason,
                    stopLoss: position.stopLoss,
                    takeProfits: position.takeProfit ? JSON.stringify([
                        {
                            price: position.takeProfit,
                            percentage: 100
                        }
                    ]) : null,
                    pnl,
                    pnlPercent: entryPrice > 0 ? pnl / (entryPrice * quantity) * 100 : 0,
                    fee: closeResult.order?.fee || 0,
                    signalSource: position.source,
                    isDemo: position.isDemo
                }
            });
            this.stopPositionMonitoring(positionId);
            return {
                success: true,
                tradeId: positionId,
                symbol: position.symbol,
                direction: position.direction,
                quantity,
                entryPrice
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            console.error('[UnifiedTradingEngine] Close position failed:', error);
            return {
                success: false,
                error: errorMessage,
                errorCode: 'CLOSE_ERROR'
            };
        }
    }
    async closeAllPositions(userId, config, symbol, direction) {
        const errors = [];
        let closed = 0;
        let totalPnL = 0;
        try {
            const whereClause = {
                account: {
                    userId
                },
                status: {
                    in: [
                        'OPEN',
                        'ACTIVE',
                        'OPENING'
                    ]
                }
            };
            if (symbol) whereClause.symbol = symbol;
            if (direction) whereClause.direction = direction;
            const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
                where: whereClause,
                include: {
                    account: true
                }
            });
            for (const position of positions){
                const result = await this.closePosition(position.id, userId, 'MANUAL');
                if (result.success) {
                    closed++;
                } else {
                    errors.push(`${position.symbol}: ${result.error}`);
                }
            }
            return {
                closed,
                totalPnL,
                errors
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            errors.push(errorMessage);
            return {
                closed,
                totalPnL,
                errors
            };
        }
    }
    async getOpenPositions(userId, config) {
        const whereClause = {
            account: {
                userId
            },
            status: {
                in: [
                    'OPEN',
                    'ACTIVE',
                    'OPENING',
                    'PENDING'
                ]
            }
        };
        if (config?.mode === 'DEMO' || config?.mode === 'PAPER') {
            whereClause.isDemo = true;
        } else if (config?.mode === 'LIVE') {
            whereClause.isDemo = false;
        }
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: whereClause,
            orderBy: {
                createdAt: 'desc'
            }
        });
        const positionInfos = [];
        for (const pos of positions){
            const currentPrice = await this.getCurrentPrice(pos.symbol, pos.account?.exchangeId || 'binance');
            let unrealizedPnl = 0;
            if (currentPrice && pos.avgEntryPrice) {
                if (pos.direction === 'LONG') {
                    unrealizedPnl = (currentPrice - pos.avgEntryPrice) * pos.filledAmount * pos.leverage;
                } else {
                    unrealizedPnl = (pos.avgEntryPrice - currentPrice) * pos.filledAmount * pos.leverage;
                }
            }
            positionInfos.push({
                id: pos.id,
                accountId: pos.accountId,
                symbol: pos.symbol,
                direction: pos.direction,
                status: pos.status,
                totalAmount: pos.totalAmount,
                filledAmount: pos.filledAmount,
                avgEntryPrice: pos.avgEntryPrice,
                currentPrice,
                unrealizedPnl,
                realizedPnl: pos.realizedPnl || 0,
                leverage: pos.leverage,
                marginMode: 'isolated',
                stopLoss: pos.stopLoss || undefined,
                takeProfit: pos.takeProfit || undefined,
                trailingStop: pos.trailingStop ? JSON.parse(pos.trailingStop) : undefined,
                trailingActivated: pos.trailingActivated || false,
                highestPrice: pos.highestPrice || undefined,
                lowestPrice: pos.lowestPrice || undefined,
                openedAt: pos.createdAt,
                closedAt: pos.closedAt || undefined,
                closeReason: pos.closeReason || undefined,
                isDemo: pos.isDemo
            });
        }
        return positionInfos;
    }
    async updatePosition(positionId, updates) {
        try {
            const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
                where: {
                    id: positionId
                },
                include: {
                    account: true
                }
            });
            if (!position) {
                return {
                    success: false,
                    error: 'Position not found',
                    errorCode: 'POSITION_NOT_FOUND'
                };
            }
            const updateData = {};
            if (updates.stopLoss !== undefined) {
                updateData.stopLoss = updates.stopLoss;
            }
            if (updates.takeProfit !== undefined) {
                updateData.takeProfit = updates.takeProfit;
            }
            if (updates.trailingStop !== undefined) {
                updateData.trailingStop = JSON.stringify(updates.trailingStop);
                updateData.trailingActivated = updates.trailingStop.enabled;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                where: {
                    id: positionId
                },
                data: updateData
            });
            return {
                success: true,
                positionId,
                symbol: position.symbol,
                direction: position.direction
            };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            return {
                success: false,
                error: errorMessage,
                errorCode: 'UPDATE_ERROR'
            };
        }
    }
    // ==================== PRIVATE METHODS ====================
    async getOrCreateAccount(userId, config, accountId) {
        try {
            if (accountId) {
                const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
                    where: {
                        id: accountId
                    },
                    select: {
                        id: true,
                        exchangeId: true,
                        accountType: true,
                        isTestnet: true
                    }
                });
                if (account) {
                    return {
                        id: account.id,
                        exchangeId: account.exchangeId,
                        isDemo: account.accountType === 'DEMO'
                    };
                }
            }
            if (config.mode === 'PAPER') {
                let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                    where: {
                        userId,
                        accountType: 'PAPER',
                        exchangeId: config.exchangeId
                    }
                });
                if (!account) {
                    account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                        data: {
                            userId,
                            exchangeId: config.exchangeId,
                            accountType: 'PAPER',
                            name: 'Paper Trading Account',
                            isTestnet: false
                        }
                    });
                }
                return {
                    id: account.id,
                    exchangeId: account.exchangeId,
                    isDemo: true
                };
            }
            if (config.mode === 'DEMO') {
                let account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                    where: {
                        userId,
                        accountType: 'DEMO',
                        exchangeId: config.exchangeId
                    }
                });
                if (!account) {
                    account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
                        data: {
                            userId,
                            exchangeId: config.exchangeId,
                            accountType: 'DEMO',
                            name: 'Demo Account',
                            isTestnet: false
                        }
                    });
                }
                return {
                    id: account.id,
                    exchangeId: account.exchangeId,
                    isDemo: true
                };
            }
            const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                where: {
                    userId,
                    exchangeId: config.exchangeId,
                    accountType: 'LIVE',
                    isTestnet: false
                }
            });
            if (!account) {
                return null;
            }
            return {
                id: account.id,
                exchangeId: account.exchangeId,
                isDemo: false
            };
        } catch (error) {
            console.error('[UnifiedTradingEngine] Get account failed:', error);
            return null;
        }
    }
    async getExchangeClient(accountId, config) {
        if (config.mode === 'PAPER' || config.mode === 'DEMO') {
            return null;
        }
        const cacheKey = `${accountId}-${config.exchangeId}`;
        if (this.clientCache.has(cacheKey)) {
            return this.clientCache.get(cacheKey);
        }
        try {
            const credentials = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2d$keys$2f$credential$2d$manager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["credentialManager"].getCredentials(accountId);
            if (!credentials?.apiKey || !credentials?.apiSecret) {
                console.error(`[UnifiedTradingEngine] No credentials for account ${accountId}`);
                return null;
            }
            const clientPath = EXCHANGE_CLIENTS[config.exchangeId];
            if (!clientPath) {
                console.error(`[UnifiedTradingEngine] Unknown exchange: ${config.exchangeId}`);
                return null;
            }
            const clientModule = await __turbopack_context__.f({
                "@/lib/exchange/binance-client": {
                    id: ()=>"[project]/src/lib/exchange/binance-client.ts [app-route] (ecmascript, async loader)",
                    module: ()=>__turbopack_context__.A("[project]/src/lib/exchange/binance-client.ts [app-route] (ecmascript, async loader)")
                }
            }).import(clientPath);
            const ClientClass = clientModule[Object.keys(clientModule)[0]];
            const client = new ClientClass({
                apiKey: credentials.apiKey,
                apiSecret: credentials.apiSecret,
                passphrase: credentials.passphrase,
                uid: credentials.uid
            }, config.marketType === 'SPOT' ? 'spot' : 'futures', false // TESTNET merged into DEMO - always use production
            );
            this.clientCache.set(cacheKey, client);
            return client;
        } catch (error) {
            console.error(`[UnifiedTradingEngine] Failed to load client:`, error);
            return null;
        }
    }
    async getCurrentPrice(symbol, exchangeId, client) {
        try {
            if (client) {
                const ticker = await client.getTicker(symbol);
                if (ticker?.last) return ticker.last;
            }
            const priceData = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$price$2d$service$2f$cached$2d$price$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cachedPriceService"].getPrice(symbol, exchangeId);
            // cachedPriceService.getPrice returns CachedPrice object { symbol, exchange, price, bidPrice, askPrice, timestamp }
            if (priceData && typeof priceData.price === 'number' && !isNaN(priceData.price)) {
                return priceData.price;
            }
            return null;
        } catch  {
            return null;
        }
    }
    async calculatePositionSize(signal, account, currentPrice, config, client) {
        // Validate currentPrice FIRST
        if (!currentPrice || isNaN(currentPrice) || currentPrice <= 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TradingError"](`Invalid current price: ${currentPrice}`, 'INVALID_PRICE', false, 400, {
                symbol: signal.symbol,
                currentPrice
            });
        }
        // Get available balance - NO DEFAULT FALLBACK
        let availableBalance;
        if (client && !account.isDemo) {
            // LIVE mode - fetch real balance with timeout
            try {
                const accountInfo = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withTimeout"])(Promise.resolve(client.getAccountInfo()), 10000, 'getAccountInfo');
                availableBalance = accountInfo.availableMargin;
            } catch (error) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BalanceError"](`Failed to fetch account balance for LIVE trading`, 'BALANCE_FETCH_FAILED', {
                    accountId: account.id,
                    originalError: error instanceof Error ? error.message : String(error)
                });
            }
        } else {
            // DEMO/PAPER mode - get from paper account
            const paperAccount = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].paperAccount.findUnique({
                where: {
                    accountId: account.id
                }
            });
            if (!paperAccount) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BalanceError"](`Paper account not found: ${account.id}`, 'BALANCE_FETCH_FAILED', {
                    accountId: account.id
                });
            }
            availableBalance = paperAccount.balance;
        }
        // Validate availableBalance - THROW ERROR instead of fallback
        if (isNaN(availableBalance) || availableBalance <= 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BalanceError"](`Invalid or zero balance: ${availableBalance}. Cannot calculate position size.`, 'INSUFFICIENT_BALANCE', false, {
                accountId: account.id,
                availableBalance
            });
        }
        const amountPercent = signal.amountPercent || config.defaultAmountPercent || 2;
        const tradeValue = availableBalance * (amountPercent / 100);
        let positionSize;
        if (signal.stopLoss && signal.entryPrices.length > 0) {
            const riskPercent = signal.riskPercent || amountPercent;
            const riskAmount = availableBalance * (riskPercent / 100);
            const entryPrice = signal.entryPrices[0] || currentPrice;
            const priceDiff = Math.abs(entryPrice - signal.stopLoss);
            const riskPerUnit = priceDiff / currentPrice;
            positionSize = riskPerUnit > 0 ? riskAmount / riskPerUnit : tradeValue / currentPrice;
        } else {
            positionSize = tradeValue / currentPrice;
        }
        // Apply leverage
        const leverage = signal.leverage && !isNaN(signal.leverage) ? signal.leverage : 1;
        positionSize *= leverage;
        // Round to 8 decimal places
        positionSize = Math.floor(positionSize * 1e8) / 1e8;
        // Ensure non-negative
        if (isNaN(positionSize) || positionSize < 0) {
            positionSize = 0;
        }
        // Apply max position size limit
        if (config.maxPositionSize && positionSize > config.maxPositionSize) {
            positionSize = config.maxPositionSize;
        }
        return Math.max(0, positionSize);
    }
    async executeEntryOrder(signal, quantity, currentPrice, config, client, account, orderType = 'MARKET', triggerPrice) {
        const side = signal.direction === 'LONG' ? 'buy' : 'sell';
        const entryPrice = signal.entryPrices[0] || currentPrice;
        // For PAPER/DEMO mode - simulate order execution with realistic conditions
        if (!client || account.isDemo) {
            return this.executeSimulatedOrder(signal, quantity, currentPrice, account.id, orderType, entryPrice, triggerPrice);
        }
        // Live trading - send order to exchange
        const clientOrderId = `citarion-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        // Handle different order types
        switch(orderType){
            case 'LIMIT':
                return await client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'limit',
                    quantity,
                    price: entryPrice,
                    leverage: signal.leverage,
                    marginMode: signal.marginMode,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId,
                    timeInForce: 'GTC'
                });
            case 'STOP_LIMIT':
                return await client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'stop_limit',
                    quantity,
                    price: entryPrice,
                    stopPrice: triggerPrice || entryPrice,
                    leverage: signal.leverage,
                    marginMode: signal.marginMode,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId,
                    timeInForce: 'GTC'
                });
            case 'STOP_MARKET':
                return await client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'stop_market',
                    quantity,
                    stopPrice: triggerPrice || entryPrice,
                    leverage: signal.leverage,
                    marginMode: signal.marginMode,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId
                });
            case 'MARKET':
            default:
                return await client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'market',
                    quantity,
                    leverage: signal.leverage,
                    marginMode: signal.marginMode,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId
                });
        }
    }
    async createPositionRecord(signal, orderResult, quantity, accountId, config, source) {
        // Validate and sanitize all numeric values to prevent NaN in database
        const safeQuantity = isNaN(quantity) || quantity <= 0 ? 0 : quantity;
        const entryPrice = orderResult.order?.avgPrice || signal.entryPrices[0] || 0;
        const safeEntryPrice = isNaN(entryPrice) ? 0 : entryPrice;
        const safeLeverage = isNaN(signal.leverage) || signal.leverage < 1 ? 1 : signal.leverage;
        const safeStopLoss = signal.stopLoss && !isNaN(signal.stopLoss) ? signal.stopLoss : null;
        const safeTakeProfit = signal.takeProfits[0]?.price && !isNaN(signal.takeProfits[0].price) ? signal.takeProfits[0].price : null;
        if (safeQuantity <= 0) {
            throw new Error(`Invalid position size: ${quantity}. Cannot create position record.`);
        }
        if (safeEntryPrice <= 0) {
            throw new Error(`Invalid entry price: ${entryPrice}. Cannot create position record.`);
        }
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
            data: {
                accountId,
                symbol: signal.symbol,
                direction: signal.direction,
                status: 'OPEN',
                totalAmount: safeQuantity,
                filledAmount: safeQuantity,
                avgEntryPrice: safeEntryPrice,
                leverage: safeLeverage,
                stopLoss: safeStopLoss,
                takeProfit: safeTakeProfit,
                trailingStop: signal.trailingConfig ? JSON.stringify(signal.trailingConfig) : null,
                trailingActivated: signal.trailingConfig?.enabled || false,
                highestPrice: safeEntryPrice,
                lowestPrice: safeEntryPrice,
                isDemo: config.mode === 'PAPER' || config.mode === 'DEMO',
                source: source
            }
        });
    }
    async setTakeProfitOrders(signal, position, totalQuantity, config, client) {
        if (!client || config.mode === 'PAPER' || config.mode === 'DEMO') {
            return {
                success: true
            };
        }
        try {
            for (const tp of signal.takeProfits){
                const side = signal.direction === 'LONG' ? 'sell' : 'buy';
                const quantity = totalQuantity * (tp.percentage / 100);
                await client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'limit',
                    quantity,
                    price: tp.price,
                    reduceOnly: true,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId: `tp-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
                });
            }
            return {
                success: true
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'TP order failed'
            };
        }
    }
    async setStopLossOrder(signal, position, quantity, config, client) {
        if (!client || config.mode === 'PAPER' || config.mode === 'DEMO') {
            return {
                success: true
            };
        }
        const side = signal.direction === 'LONG' ? 'sell' : 'buy';
        return await client.createOrder({
            symbol: signal.symbol,
            side,
            type: 'stop_market',
            quantity,
            stopPrice: signal.stopLoss,
            reduceOnly: true,
            positionSide: signal.direction.toLowerCase(),
            clientOrderId: `sl-${Date.now()}`
        });
    }
    async setupTrailingStop(positionId, signal, currentPrice) {
    // Trailing stop is configured in position record
    }
    startPositionMonitoring(positionId, config) {
        this.stopPositionMonitoring(positionId);
        const monitor = setInterval(async ()=>{
            try {
                await this.checkPosition(positionId);
            } catch (error) {
                console.error(`[UnifiedTradingEngine] Position monitor error for ${positionId}:`, error);
            }
        }, 5000);
        this.positionMonitors.set(positionId, monitor);
    }
    stopPositionMonitoring(positionId) {
        const monitor = this.positionMonitors.get(positionId);
        if (monitor) {
            clearInterval(monitor);
            this.positionMonitors.delete(positionId);
        }
    }
    async checkPosition(positionId) {
        const position = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findUnique({
            where: {
                id: positionId
            },
            include: {
                account: true
            }
        });
        if (!position || position.status !== 'OPEN' && position.status !== 'ACTIVE') {
            this.stopPositionMonitoring(positionId);
            return;
        }
        const currentPrice = await this.getCurrentPrice(position.symbol, position.account?.exchangeId || 'binance');
        if (!currentPrice) return;
        const updates = {};
        if (currentPrice > (position.highestPrice || 0)) {
            updates.highestPrice = currentPrice;
        }
        if (currentPrice < (position.lowestPrice || Infinity)) {
            updates.lowestPrice = currentPrice;
        }
        if (position.trailingActivated && position.trailingStop) {
            const trailingConfig = JSON.parse(position.trailingStop);
            const shouldUpdate = this.checkTrailingStop(currentPrice, position.avgEntryPrice, position.highestPrice || position.avgEntryPrice, position.lowestPrice || position.avgEntryPrice, position.stopLoss, trailingConfig, position.direction);
            if (shouldUpdate.newSL) {
                updates.stopLoss = shouldUpdate.newSL;
                updates.trailingActivated = true;
            }
            if (shouldUpdate.shouldClose) {
                await this.closePosition(positionId, position.account.userId, 'SL');
                return;
            }
        }
        if (position.stopLoss) {
            const slTriggered = position.direction === 'LONG' ? currentPrice <= position.stopLoss : currentPrice >= position.stopLoss;
            if (slTriggered) {
                await this.closePosition(positionId, position.account.userId, 'SL');
                return;
            }
        }
        if (position.takeProfit) {
            const tpTriggered = position.direction === 'LONG' ? currentPrice >= position.takeProfit : currentPrice <= position.takeProfit;
            if (tpTriggered) {
                await this.closePosition(positionId, position.account.userId, 'TP');
                return;
            }
        }
        if (Object.keys(updates).length > 0) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                where: {
                    id: positionId
                },
                data: updates
            });
        }
    }
    checkTrailingStop(currentPrice, entryPrice, highestPrice, lowestPrice, currentSL, config, direction) {
        let newSL = null;
        let shouldClose = false;
        const profitPercent = direction === 'LONG' ? (currentPrice - entryPrice) / entryPrice * 100 : (entryPrice - currentPrice) / entryPrice * 100;
        let shouldActivate = false;
        if (config.triggerType === 'PERCENT_ABOVE_ENTRY') {
            shouldActivate = profitPercent >= (config.triggerValue || 1);
        }
        if (!shouldActivate && !currentSL) {
            return {
                newSL: null,
                shouldClose: false
            };
        }
        switch(config.type){
            case 'BREAKEVEN':
                newSL = entryPrice;
                break;
            case 'PERCENT_BELOW_HIGHEST':
                if (direction === 'LONG') {
                    newSL = highestPrice * (1 - (config.trailingPercent || 2) / 100);
                } else {
                    newSL = lowestPrice * (1 + (config.trailingPercent || 2) / 100);
                }
                break;
            case 'PERCENT_BELOW_TRIGGER':
                const triggerPrice = entryPrice * (1 + (config.triggerValue || 1) / 100);
                if (direction === 'LONG') {
                    newSL = triggerPrice * (1 - (config.trailingPercent || 1) / 100);
                } else {
                    newSL = triggerPrice * (1 + (config.trailingPercent || 1) / 100);
                }
                break;
            default:
                break;
        }
        if (newSL && currentSL) {
            if (direction === 'LONG' && newSL <= currentSL) {
                newSL = null;
            } else if (direction === 'SHORT' && newSL >= currentSL) {
                newSL = null;
            }
        }
        return {
            newSL,
            shouldClose
        };
    }
    async logExecution(signal, orderResult, position, source, userId) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
                data: {
                    level: 'INFO',
                    category: 'TRADE',
                    message: `Trade executed: ${signal.symbol} ${signal.direction} via ${source}`,
                    details: JSON.stringify({
                        symbol: signal.symbol,
                        direction: signal.direction,
                        quantity: position.totalAmount,
                        entryPrice: orderResult.order?.avgPrice,
                        leverage: signal.leverage,
                        source
                    }),
                    userId
                }
            });
        } catch (error) {
            console.error('[UnifiedTradingEngine] Failed to log execution:', error);
        }
    }
    // ==================== v3: SIMULATION METHODS ====================
    /**
   * Execute simulated order with slippage, fees, and realistic conditions
   */ async executeSimulatedOrder(signal, quantity, currentPrice, accountId, orderType, entryPrice, triggerPrice) {
        const side = signal.direction === 'LONG' ? 'buy' : 'sell';
        const simConfig = this.DEFAULT_SIMULATION_CONFIG;
        // For limit/stop-limit orders, create pending order for matching
        if (orderType === 'LIMIT' || orderType === 'STOP_LIMIT') {
            const pendingOrder = {
                id: `pending-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
                symbol: signal.symbol,
                direction: signal.direction,
                type: orderType,
                price: entryPrice,
                triggerPrice,
                quantity,
                leverage: signal.leverage,
                stopLoss: signal.stopLoss,
                takeProfit: signal.takeProfits[0]?.price,
                createdAt: new Date()
            };
            if (!this.pendingOrders.has(accountId)) {
                this.pendingOrders.set(accountId, []);
            }
            this.pendingOrders.get(accountId).push(pendingOrder);
            return {
                success: true,
                order: {
                    id: pendingOrder.id,
                    symbol: signal.symbol,
                    side: side,
                    type: orderType.toLowerCase(),
                    status: 'new',
                    price: entryPrice,
                    avgPrice: entryPrice,
                    quantity,
                    filledQuantity: 0,
                    fee: 0,
                    feeCurrency: 'USDT',
                    createdAt: new Date()
                }
            };
        }
        // Market order - execute immediately with slippage
        const executedPrice = this.applySlippage(currentPrice, signal.direction, simConfig.slippagePercent);
        const positionValue = quantity * executedPrice;
        const fee = this.calculateFee(positionValue, 'taker', simConfig);
        // Check and deduct from virtual balance
        const balance = this.getInternalVirtualBalance(accountId);
        const marginRequired = positionValue / signal.leverage;
        if (balance.available < marginRequired + fee) {
            return {
                success: false,
                error: `Insufficient balance. Required: ${(marginRequired + fee).toFixed(2)} USDT, Available: ${balance.available.toFixed(2)} USDT`,
                errorCode: 'INSUFFICIENT_BALANCE'
            };
        }
        // Update virtual balance
        this.updateVirtualBalance(accountId, -(marginRequired + fee));
        // Record equity point
        await this.updateEquityCurve(accountId, executedPrice);
        return {
            success: true,
            order: {
                id: `sim-${Date.now()}`,
                symbol: signal.symbol,
                side: side,
                type: 'market',
                status: 'filled',
                price: executedPrice,
                avgPrice: executedPrice,
                quantity,
                filledQuantity: quantity,
                fee,
                feeCurrency: 'USDT',
                createdAt: new Date()
            }
        };
    }
    /**
   * Apply slippage to execution price
   * For LONG (buy): price goes up
   * For SHORT (sell): price goes down
   */ applySlippage(price, direction, slippagePercent) {
        const slippageFactor = direction === 'LONG' ? 1 + slippagePercent / 100 : 1 - slippagePercent / 100;
        return price * slippageFactor;
    }
    /**
   * Calculate trading fee based on order type
   */ calculateFee(positionValue, orderType, config) {
        const feePercent = orderType === 'maker' ? config.makerFeePercent : config.takerFeePercent;
        return positionValue * (feePercent / 100);
    }
    /**
   * Check if position should be liquidated
   */ checkLiquidation(entryPrice, currentPrice, leverage, direction, maintenanceMarginPercent) {
        // Liquidation price = Entry * (1 - 1/leverage + maintenance_margin)
        // For LONG: liquidate when price drops to liquidation price
        // For SHORT: liquidate when price rises to liquidation price
        const liquidationPrice = direction === 'LONG' ? entryPrice * (1 - 1 / leverage + maintenanceMarginPercent / 100) : entryPrice * (1 + 1 / leverage - maintenanceMarginPercent / 100);
        const isLiquidated = direction === 'LONG' ? currentPrice <= liquidationPrice : currentPrice >= liquidationPrice;
        return {
            isLiquidated,
            liquidationPrice
        };
    }
    /**
   * Settle funding rate for open positions
   * Called every 8 hours (00:00, 08:00, 16:00 UTC)
   */ async settleFunding(accountId, symbol, positionValue, direction, config) {
        if (!config.enableFunding) return 0;
        const key = `${accountId}:${symbol}`;
        const now = new Date();
        const lastFunding = this.lastFundingTime.get(key);
        // Check if funding interval has passed
        if (lastFunding && now.getTime() - lastFunding.getTime() < config.fundingIntervalMs) {
            return 0;
        }
        // Simulate funding rate with random variation
        const fundingRate = config.baseFundingRate * (0.5 + Math.random()); // 0.005% - 0.015%
        // Funding payment: LONG pays if rate > 0, SHORT receives
        // This simulates real futures funding mechanism
        const fundingPayment = direction === 'LONG' ? -positionValue * (fundingRate / 100) : positionValue * (fundingRate / 100);
        // Update last funding time
        this.lastFundingTime.set(key, now);
        // Update virtual balance
        this.updateVirtualBalance(accountId, fundingPayment);
        console.log(`[Simulation] Funding settled for ${symbol}: ${direction} rate=${fundingRate.toFixed(4)}% payment=${fundingPayment.toFixed(2)} USDT`);
        return fundingPayment;
    }
    /**
   * Update equity curve with current position state
   */ async updateEquityCurve(accountId, currentPrice) {
        // MAX_EQUITY_POINTS - prevents memory leak
        const MAX_EQUITY_POINTS = 10000; // ~10k points max per account
        try {
            // Get account state
            const balance = this.getInternalVirtualBalance(accountId);
            // Get open positions for this account
            const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
                where: {
                    accountId,
                    status: {
                        in: [
                            'OPEN',
                            'ACTIVE'
                        ]
                    },
                    isDemo: true
                }
            });
            let unrealizedPnl = 0;
            for (const pos of positions){
                if (currentPrice && pos.symbol) {
                    const pnl = pos.direction === 'LONG' ? (currentPrice - pos.avgEntryPrice) * pos.filledAmount * pos.leverage : (pos.avgEntryPrice - currentPrice) * pos.filledAmount * pos.leverage;
                    unrealizedPnl += pnl;
                }
            }
            const equity = balance.total + unrealizedPnl;
            // Update peak equity
            const currentPeak = this.peakEquity.get(accountId) || balance.total;
            const newPeak = Math.max(currentPeak, equity);
            this.peakEquity.set(accountId, newPeak);
            // Calculate drawdown
            const drawdown = newPeak - equity;
            const drawdownPercent = newPeak > 0 ? drawdown / newPeak * 100 : 0;
            // Get realized PnL from trade history
            const trades = this.tradeHistory.get(accountId) || [];
            const realizedPnl = trades.reduce((sum, t)=>sum + t.pnl, 0);
            const point = {
                timestamp: new Date(),
                balance: balance.total,
                equity,
                unrealizedPnl,
                realizedPnl,
                drawdown,
                drawdownPercent,
                openPositions: positions.length
            };
            // Add to equity curve with SIZE LIMIT to prevent memory leak
            if (!this.equityCurves.has(accountId)) {
                this.equityCurves.set(accountId, []);
            }
            const curve = this.equityCurves.get(accountId);
            curve.push(point);
            // MEMORY LEAK FIX: Trim old points if exceeds max
            if (curve.length > MAX_EQUITY_POINTS) {
                // Keep the last MAX_EQUITY_POINTS
                curve.splice(0, curve.length - MAX_EQUITY_POINTS);
            }
        } catch (error) {
            console.error('[Simulation] Failed to update equity curve:', error);
        }
    }
    /**
   * Calculate performance metrics from trade history
   */ calculatePerformanceMetrics(accountId) {
        const trades = this.tradeHistory.get(accountId) || [];
        const equityCurve = this.equityCurves.get(accountId) || [];
        const wins = trades.filter((t)=>t.pnl > 0);
        const losses = trades.filter((t)=>t.pnl <= 0);
        const totalPnl = trades.reduce((sum, t)=>sum + t.pnl, 0);
        const grossProfit = wins.reduce((sum, t)=>sum + t.pnl, 0);
        const grossLoss = Math.abs(losses.reduce((sum, t)=>sum + t.pnl, 0));
        // Win rate
        const winRate = trades.length > 0 ? wins.length / trades.length * 100 : 0;
        // Profit factor
        const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
        // Sharpe Ratio calculation
        const returns = [];
        for(let i = 1; i < equityCurve.length; i++){
            const prevEquity = equityCurve[i - 1].equity;
            const currEquity = equityCurve[i].equity;
            if (prevEquity > 0) {
                returns.push((currEquity - prevEquity) / prevEquity);
            }
        }
        const avgReturn = returns.length > 0 ? returns.reduce((a, b)=>a + b, 0) / returns.length : 0;
        const stdReturn = returns.length > 1 ? Math.sqrt(returns.reduce((sum, r)=>sum + Math.pow(r - avgReturn, 2), 0) / (returns.length - 1)) : 0;
        // Annualized Sharpe (assuming daily returns, 252 trading days)
        const sharpeRatio = stdReturn > 0 ? avgReturn / stdReturn * Math.sqrt(252) : 0;
        // Sortino Ratio (only negative returns for denominator)
        const negativeReturns = returns.filter((r)=>r < 0);
        const downsideDeviation = negativeReturns.length > 1 ? Math.sqrt(negativeReturns.reduce((sum, r)=>sum + Math.pow(r, 2), 0) / negativeReturns.length) : 0;
        const sortinoRatio = downsideDeviation > 0 ? avgReturn / downsideDeviation * Math.sqrt(252) : 0;
        // Drawdown metrics
        const drawdowns = equityCurve.map((p)=>p.drawdownPercent);
        const maxDrawdownPercent = drawdowns.length > 0 ? Math.max(...drawdowns) : 0;
        const avgDrawdown = drawdowns.length > 0 ? drawdowns.reduce((a, b)=>a + b, 0) / drawdowns.length : 0;
        // Max drawdown in absolute terms
        const maxDrawdown = Math.max(...equityCurve.map((p)=>p.drawdown), 0);
        // Time in drawdown
        const inDrawdown = equityCurve.filter((p)=>p.drawdownPercent > 0).length;
        const timeInDrawdown = equityCurve.length > 0 ? inDrawdown / equityCurve.length * 100 : 0;
        // Streaks
        let maxWinStreak = 0;
        let maxLossStreak = 0;
        let currentWinStreak = 0;
        let currentLossStreak = 0;
        for (const trade of trades){
            if (trade.pnl > 0) {
                currentWinStreak++;
                currentLossStreak = 0;
                maxWinStreak = Math.max(maxWinStreak, currentWinStreak);
            } else {
                currentLossStreak++;
                currentWinStreak = 0;
                maxLossStreak = Math.max(maxLossStreak, currentLossStreak);
            }
        }
        // Average trade duration
        const avgTradeDuration = trades.length > 0 ? trades.reduce((sum, t)=>sum + t.duration, 0) / trades.length : 0;
        // Total PnL percent (from initial balance)
        const initialBalance = 10000; // Default
        const totalPnlPercent = totalPnl / initialBalance * 100;
        return {
            totalTrades: trades.length,
            winningTrades: wins.length,
            losingTrades: losses.length,
            winRate,
            totalPnl,
            totalPnlPercent,
            avgWin: wins.length > 0 ? grossProfit / wins.length : 0,
            avgLoss: losses.length > 0 ? grossLoss / losses.length : 0,
            profitFactor,
            sharpeRatio,
            sortinoRatio,
            maxDrawdown,
            maxDrawdownPercent,
            avgDrawdown,
            timeInDrawdown,
            maxWinStreak,
            maxLossStreak,
            avgTradeDuration
        };
    }
    /**
   * Match pending limit orders against current price
   */ async matchPendingOrders(accountId, prices) {
        const orders = this.pendingOrders.get(accountId) || [];
        let matchedCount = 0;
        for(let i = orders.length - 1; i >= 0; i--){
            const order = orders[i];
            const currentPrice = prices[order.symbol];
            if (!currentPrice) continue;
            let shouldMatch = false;
            // Check if limit price is reached
            if (order.type === 'LIMIT') {
                if (order.direction === 'LONG' && currentPrice <= order.price) {
                    shouldMatch = true;
                } else if (order.direction === 'SHORT' && currentPrice >= order.price) {
                    shouldMatch = true;
                }
            }
            // Check stop-limit trigger
            if (order.type === 'STOP_LIMIT' && order.triggerPrice) {
                if (order.direction === 'LONG' && currentPrice >= order.triggerPrice) {
                    // Stop triggered, now check limit price
                    if (currentPrice <= order.price) {
                        shouldMatch = true;
                    }
                } else if (order.direction === 'SHORT' && currentPrice <= order.triggerPrice) {
                    if (currentPrice >= order.price) {
                        shouldMatch = true;
                    }
                }
            }
            if (shouldMatch) {
                // Execute the order
                const executedPrice = this.applySlippage(order.price, order.direction, this.DEFAULT_SIMULATION_CONFIG.slippagePercent);
                const positionValue = order.quantity * executedPrice;
                const fee = this.calculateFee(positionValue, 'maker', this.DEFAULT_SIMULATION_CONFIG);
                // Update balance
                const marginRequired = positionValue / order.leverage;
                this.updateVirtualBalance(accountId, -(marginRequired + fee));
                // Create position in DB
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.create({
                    data: {
                        accountId,
                        symbol: order.symbol,
                        direction: order.direction,
                        status: 'OPEN',
                        totalAmount: order.quantity,
                        filledAmount: order.quantity,
                        avgEntryPrice: executedPrice,
                        leverage: order.leverage,
                        stopLoss: order.stopLoss || null,
                        takeProfit: order.takeProfit || null,
                        isDemo: true,
                        source: 'MANUAL'
                    }
                });
                // Remove from pending
                orders.splice(i, 1);
                matchedCount++;
                console.log(`[Simulation] Limit order matched: ${order.symbol} ${order.direction} @ ${executedPrice}`);
            }
        }
        return matchedCount;
    }
    /**
   * Get internal virtual balance from cache
   */ getInternalVirtualBalance(accountId) {
        let balance = this.virtualBalances.get(accountId);
        if (!balance) {
            // Initialize with default balance
            balance = {
                currency: 'USDT',
                total: 10000,
                available: 10000,
                frozen: 0
            };
            this.virtualBalances.set(accountId, balance);
        }
        return balance;
    }
    /**
   * Update virtual balance
   */ updateVirtualBalance(accountId, delta) {
        const balance = this.getInternalVirtualBalance(accountId);
        balance.total += delta;
        balance.available += delta;
        // Ensure non-negative
        if (balance.total < 0) balance.total = 0;
        if (balance.available < 0) balance.available = 0;
        this.virtualBalances.set(accountId, balance);
    }
    /**
   * Get equity curve for account
   */ getEquityCurve(accountId) {
        return this.equityCurves.get(accountId) || [];
    }
    /**
   * Get performance metrics for account
   */ getPerformanceMetrics(accountId) {
        return this.calculatePerformanceMetrics(accountId);
    }
    /**
   * Get virtual balance (public method)
   */ getAccountBalance(accountId) {
        return this.getInternalVirtualBalance(accountId);
    }
    /**
   * Set initial balance for simulation
   */ setInitialBalance(accountId, amount) {
        this.virtualBalances.set(accountId, {
            currency: 'USDT',
            total: amount,
            available: amount,
            frozen: 0
        });
        this.peakEquity.set(accountId, amount);
    }
    /**
   * Record trade for metrics calculation
   */ recordTrade(accountId, pnl, durationMinutes) {
        if (!this.tradeHistory.has(accountId)) {
            this.tradeHistory.set(accountId, []);
        }
        this.tradeHistory.get(accountId).push({
            pnl,
            timestamp: new Date(),
            duration: durationMinutes
        });
    }
    /**
   * Get simulation config
   */ getSimulationConfig() {
        return {
            ...this.DEFAULT_SIMULATION_CONFIG
        };
    }
    /**
   * Update simulation config
   */ updateSimulationConfig(updates) {
        Object.assign(this.DEFAULT_SIMULATION_CONFIG, updates);
    }
    /**
   * Process price update for simulation (matching, funding, liquidation)
   */ async processPriceUpdate(accountId, symbol, price) {
        const result = {
            matchedOrders: 0,
            fundingPayment: 0,
            liquidations: []
        };
        // Match pending orders
        result.matchedOrders = await this.matchPendingOrders(accountId, {
            [symbol]: price
        });
        // Check funding
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: {
                accountId,
                symbol,
                status: 'OPEN',
                isDemo: true
            }
        });
        for (const pos of positions){
            const positionValue = pos.filledAmount * price;
            result.fundingPayment += await this.settleFunding(accountId, symbol, positionValue, pos.direction, this.DEFAULT_SIMULATION_CONFIG);
            // Check liquidation
            const { isLiquidated, liquidationPrice } = this.checkLiquidation(pos.avgEntryPrice, price, pos.leverage, pos.direction, this.DEFAULT_SIMULATION_CONFIG.maintenanceMarginPercent);
            if (isLiquidated) {
                // Close position at liquidation price
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.update({
                    where: {
                        id: pos.id
                    },
                    data: {
                        status: 'LIQUIDATED',
                        closedAt: new Date(),
                        closeReason: 'LIQUIDATION',
                        realizedPnl: -pos.avgEntryPrice * pos.filledAmount / pos.leverage
                    }
                });
                result.liquidations.push(pos.id);
                console.warn(`[Simulation] Position liquidated: ${symbol} ${pos.direction} @ ${liquidationPrice.toFixed(2)}`);
            }
        }
        // Update equity curve
        await this.updateEquityCurve(accountId, price);
        return result;
    }
    // ==================== MODE HANDLER ACCESS ====================
    /**
   * Get mode-specific handler
   */ getModeHandler(mode) {
        return getModeHandler(mode);
    }
    /**
   * Get LIVE handler for configuration
   */ getLiveHandler() {
        return liveHandler;
    }
    /**
   * Get DEMO handler for configuration
   */ getDemoHandler() {
        return demoHandler;
    }
    /**
   * Get PAPER handler for configuration and metrics
   */ getPaperHandler() {
        return paperHandler;
    }
    /**
   * Configure LIVE mode
   */ configureLiveMode(config) {
        liveHandler.updateConfig(config);
    }
    /**
   * Configure DEMO mode
   */ configureDemoMode(config) {
        demoHandler.updateConfig(config);
    }
    /**
   * Configure PAPER mode
   */ configurePaperMode(config) {
        paperHandler.updateConfig(config);
    }
    /**
   * Get PAPER mode equity curve
   */ getPaperEquityCurve(accountId) {
        return paperHandler.getEquityCurve(accountId);
    }
    /**
   * Get PAPER mode performance metrics
   */ getPaperPerformanceMetrics(accountId) {
        return paperHandler.getPerformanceMetrics(accountId);
    }
    /**
   * Set initial balance for DEMO/PAPER mode
   */ setVirtualBalance(accountId, amount, mode = 'PAPER') {
        if (mode === 'DEMO') {
            demoHandler.setInitialBalance(accountId, amount);
        } else {
            paperHandler.setInitialBalance(accountId, amount);
        }
    }
    /**
   * Get virtual balance for DEMO/PAPER mode
   */ getVirtualBalance(accountId, mode = 'PAPER') {
        if (mode === 'DEMO') {
            return demoHandler.getBalance(accountId);
        }
        return paperHandler.getBalance(accountId);
    }
    clearCache() {
        this.clientCache.clear();
    }
}
// ==================== MODE-SPECIFIC HANDLERS ====================
/**
 * LIVE Mode Handler
 * Real trading with actual exchange API
 * 
 * CRITICAL: Uses timeout and retry for production safety
 */ class LiveTradeHandler {
    config = {
        requireConfirmation: true,
        maxPositionSize: 100000,
        syncBalance: true,
        orderTimeout: 30000
    };
    async execute(signal, quantity, currentPrice, client, account) {
        const side = signal.direction === 'LONG' ? 'buy' : 'sell';
        const clientOrderId = `citarion-live-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        console.log(`[LIVE] Executing ${signal.direction} ${quantity} ${signal.symbol} @ ~${currentPrice}`);
        try {
            // CRITICAL: Wrap order execution with timeout
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withRetry"])(async ()=>{
                return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withTimeout"])(Promise.resolve(client.createOrder({
                    symbol: signal.symbol,
                    side,
                    type: 'market',
                    quantity,
                    leverage: signal.leverage,
                    marginMode: signal.marginMode,
                    positionSide: signal.direction.toLowerCase(),
                    clientOrderId
                })), this.config.orderTimeout, `LIVE order ${signal.symbol}`);
            }, {
                maxRetries: 2,
                baseDelayMs: 1000,
                retryableErrors: [
                    'TIMEOUT',
                    'EXCHANGE_UNREACHABLE',
                    'ORDER_TIMEOUT'
                ]
            }, `LIVE order ${signal.symbol}`);
            if (result.success) {
                console.log(`[LIVE] Order filled: ${result.order?.id} @ ${result.order?.avgPrice}`);
            } else {
                console.error(`[LIVE] Order failed: ${result.error}`);
            }
            return result;
        } catch (error) {
            // Classify error properly
            if (error instanceof TimeoutError) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OrderError"](`Order timeout after ${this.config.orderTimeout}ms`, 'ORDER_TIMEOUT', true, {
                    symbol: signal.symbol,
                    timeout: this.config.orderTimeout
                });
            }
            const errorMsg = error instanceof Error ? error.message : 'Unknown error';
            console.error(`[LIVE] Execution error:`, errorMsg);
            // Check for rate limiting
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isRateLimitError"])(error)) {
                throw new ExchangeError('Exchange rate limited - please wait', 'EXCHANGE_RATE_LIMITED', {
                    symbol: signal.symbol
                });
            }
            return {
                success: false,
                error: errorMsg,
                errorCode: 'LIVE_EXECUTION_ERROR'
            };
        }
    }
    async closePosition(position, client) {
        const side = position.direction === 'LONG' ? 'sell' : 'buy';
        // CRITICAL: Wrap close order with timeout and retry
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withRetry"])(async ()=>{
            return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$trading$2d$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withTimeout"])(Promise.resolve(client.createOrder({
                symbol: position.symbol,
                side,
                type: 'market',
                quantity: position.filledAmount,
                reduceOnly: true,
                positionSide: position.direction.toLowerCase(),
                clientOrderId: `close-live-${Date.now()}`
            })), this.config.orderTimeout, `Close position ${position.symbol}`);
        }, {
            maxRetries: 2
        }, `Close position ${position.symbol}`);
    }
    updateConfig(updates) {
        Object.assign(this.config, updates);
    }
    getConfig() {
        return {
            ...this.config
        };
    }
}
/**
 * DEMO Mode Handler
 * Basic simulation with slippage and fees
 * Suitable for: Quick testing, learning, strategy validation
 */ class DemoTradeHandler {
    config = {
        initialBalance: 10000,
        slippagePercent: 0.05,
        makerFeePercent: 0.02,
        takerFeePercent: 0.04,
        enableLiquidation: true,
        maintenanceMarginPercent: 0.5
    };
    virtualBalances = new Map();
    pendingOrders = new Map();
    async execute(signal, quantity, currentPrice, accountId) {
        const side = signal.direction === 'LONG' ? 'buy' : 'sell';
        // Apply slippage
        const slippageFactor = signal.direction === 'LONG' ? 1 + this.config.slippagePercent / 100 : 1 - this.config.slippagePercent / 100;
        const executedPrice = currentPrice * slippageFactor;
        // Calculate costs
        const positionValue = quantity * executedPrice;
        const fee = positionValue * (this.config.takerFeePercent / 100);
        const marginRequired = positionValue / signal.leverage;
        // Check balance
        const balance = this.getBalance(accountId);
        if (balance.available < marginRequired + fee) {
            return {
                success: false,
                error: `Insufficient balance. Required: ${(marginRequired + fee).toFixed(2)}, Available: ${balance.available.toFixed(2)}`,
                errorCode: 'INSUFFICIENT_BALANCE'
            };
        }
        // Deduct from balance
        this.updateBalance(accountId, -(marginRequired + fee));
        console.log(`[DEMO] Executed ${signal.direction} ${quantity} ${signal.symbol} @ ${executedPrice.toFixed(2)} (slippage: ${this.config.slippagePercent}%)`);
        return {
            success: true,
            order: {
                id: `demo-${Date.now()}`,
                symbol: signal.symbol,
                side: side,
                type: 'market',
                status: 'filled',
                price: currentPrice,
                avgPrice: executedPrice,
                quantity,
                filledQuantity: quantity,
                fee,
                feeCurrency: 'USDT',
                createdAt: new Date()
            }
        };
    }
    async closePosition(position, currentPrice) {
        const side = position.direction === 'LONG' ? 'sell' : 'buy';
        // Calculate PnL
        const pnl = position.direction === 'LONG' ? (currentPrice - position.avgEntryPrice) * position.filledAmount : (position.avgEntryPrice - currentPrice) * position.filledAmount;
        // Apply closing fee
        const closeFee = position.filledAmount * currentPrice * (this.config.takerFeePercent / 100);
        const netPnl = pnl - closeFee;
        // Return margin + PnL
        const margin = position.avgEntryPrice * position.filledAmount / position.leverage;
        this.updateBalance(position.accountId, margin + netPnl);
        console.log(`[DEMO] Closed position ${position.symbol} PnL: ${netPnl.toFixed(2)} USDT`);
        return {
            success: true,
            order: {
                id: `demo-close-${Date.now()}`,
                symbol: position.symbol,
                side: side,
                type: 'market',
                status: 'filled',
                price: currentPrice,
                avgPrice: currentPrice,
                quantity: position.filledAmount,
                filledQuantity: position.filledAmount,
                fee: closeFee,
                feeCurrency: 'USDT',
                createdAt: new Date()
            }
        };
    }
    checkLiquidation(entryPrice, currentPrice, leverage, direction) {
        if (!this.config.enableLiquidation) {
            return {
                isLiquidated: false,
                liquidationPrice: 0
            };
        }
        const liquidationPrice = direction === 'LONG' ? entryPrice * (1 - 1 / leverage + this.config.maintenanceMarginPercent / 100) : entryPrice * (1 + 1 / leverage - this.config.maintenanceMarginPercent / 100);
        const isLiquidated = direction === 'LONG' ? currentPrice <= liquidationPrice : currentPrice >= liquidationPrice;
        return {
            isLiquidated,
            liquidationPrice
        };
    }
    getBalance(accountId) {
        let balance = this.virtualBalances.get(accountId);
        if (!balance) {
            balance = {
                currency: 'USDT',
                total: this.config.initialBalance,
                available: this.config.initialBalance,
                frozen: 0
            };
            this.virtualBalances.set(accountId, balance);
        }
        return balance;
    }
    updateBalance(accountId, delta) {
        const balance = this.getBalance(accountId);
        balance.total += delta;
        balance.available += delta;
        balance.total = Math.max(0, balance.total);
        balance.available = Math.max(0, balance.available);
        this.virtualBalances.set(accountId, balance);
    }
    setInitialBalance(accountId, amount) {
        this.virtualBalances.set(accountId, {
            currency: 'USDT',
            total: amount,
            available: amount,
            frozen: 0
        });
    }
    updateConfig(updates) {
        Object.assign(this.config, updates);
    }
    getConfig() {
        return {
            ...this.config
        };
    }
}
/**
 * PAPER Mode Handler
 * Full simulation with metrics, equity tracking, and funding
 * Suitable for: Serious backtesting, strategy development, performance analysis
 */ class PaperTradeHandler {
    config = {
        initialBalance: 10000,
        slippagePercent: 0.05,
        makerFeePercent: 0.02,
        takerFeePercent: 0.04,
        enableFunding: true,
        fundingIntervalMs: 8 * 60 * 60 * 1000,
        baseFundingRate: 0.01,
        maintenanceMarginPercent: 0.5,
        trackEquityCurve: true,
        equityRecordInterval: 60000,
        calculateMetrics: true
    };
    virtualBalances = new Map();
    pendingOrders = new Map();
    equityCurves = new Map();
    lastFundingTime = new Map();
    peakEquity = new Map();
    tradeHistory = new Map();
    async execute(signal, quantity, currentPrice, accountId) {
        const side = signal.direction === 'LONG' ? 'buy' : 'sell';
        // Apply slippage
        const slippageFactor = signal.direction === 'LONG' ? 1 + this.config.slippagePercent / 100 : 1 - this.config.slippagePercent / 100;
        const executedPrice = currentPrice * slippageFactor;
        // Calculate costs
        const positionValue = quantity * executedPrice;
        const fee = positionValue * (this.config.takerFeePercent / 100);
        const marginRequired = positionValue / signal.leverage;
        // Check balance
        const balance = this.getBalance(accountId);
        if (balance.available < marginRequired + fee) {
            return {
                success: false,
                error: `Insufficient balance. Required: ${(marginRequired + fee).toFixed(2)}, Available: ${balance.available.toFixed(2)}`,
                errorCode: 'INSUFFICIENT_BALANCE'
            };
        }
        // Deduct from balance
        this.updateBalance(accountId, -(marginRequired + fee));
        // Record equity point
        if (this.config.trackEquityCurve) {
            await this.recordEquityPoint(accountId, executedPrice);
        }
        console.log(`[PAPER] Executed ${signal.direction} ${quantity} ${signal.symbol} @ ${executedPrice.toFixed(2)}`);
        return {
            success: true,
            order: {
                id: `paper-${Date.now()}`,
                symbol: signal.symbol,
                side: side,
                type: 'market',
                status: 'filled',
                price: currentPrice,
                avgPrice: executedPrice,
                quantity,
                filledQuantity: quantity,
                fee,
                feeCurrency: 'USDT',
                createdAt: new Date()
            }
        };
    }
    async closePosition(position, currentPrice, accountId) {
        const side = position.direction === 'LONG' ? 'sell' : 'buy';
        // Calculate PnL
        const pnl = position.direction === 'LONG' ? (currentPrice - position.avgEntryPrice) * position.filledAmount : (position.avgEntryPrice - currentPrice) * position.filledAmount;
        // Apply closing fee
        const closeFee = position.filledAmount * currentPrice * (this.config.takerFeePercent / 100);
        const netPnl = pnl - closeFee;
        // Return margin + PnL
        const margin = position.avgEntryPrice * position.filledAmount / position.leverage;
        this.updateBalance(accountId, margin + netPnl);
        // Record trade for metrics
        const duration = position.openedAt ? (Date.now() - new Date(position.openedAt).getTime()) / 60000 : 0;
        this.recordTrade(accountId, netPnl, duration);
        // Record equity point
        if (this.config.trackEquityCurve) {
            await this.recordEquityPoint(accountId, currentPrice);
        }
        console.log(`[PAPER] Closed position ${position.symbol} PnL: ${netPnl.toFixed(2)} USDT (duration: ${duration.toFixed(0)} min)`);
        return {
            success: true,
            order: {
                id: `paper-close-${Date.now()}`,
                symbol: position.symbol,
                side: side,
                type: 'market',
                status: 'filled',
                price: currentPrice,
                avgPrice: currentPrice,
                quantity: position.filledAmount,
                filledQuantity: position.filledAmount,
                fee: closeFee,
                feeCurrency: 'USDT',
                createdAt: new Date()
            }
        };
    }
    async settleFunding(accountId, symbol, positionValue, direction) {
        if (!this.config.enableFunding) return 0;
        const key = `${accountId}:${symbol}`;
        const now = new Date();
        const lastFunding = this.lastFundingTime.get(key);
        if (lastFunding && now.getTime() - lastFunding.getTime() < this.config.fundingIntervalMs) {
            return 0;
        }
        // Simulate funding rate
        const fundingRate = this.config.baseFundingRate * (0.5 + Math.random());
        // LONG pays, SHORT receives (when rate > 0)
        const fundingPayment = direction === 'LONG' ? -positionValue * (fundingRate / 100) : positionValue * (fundingRate / 100);
        this.updateBalance(accountId, fundingPayment);
        this.lastFundingTime.set(key, now);
        console.log(`[PAPER] Funding ${symbol}: ${direction} rate=${fundingRate.toFixed(4)}% payment=${fundingPayment.toFixed(2)} USDT`);
        return fundingPayment;
    }
    checkLiquidation(entryPrice, currentPrice, leverage, direction) {
        const liquidationPrice = direction === 'LONG' ? entryPrice * (1 - 1 / leverage + this.config.maintenanceMarginPercent / 100) : entryPrice * (1 + 1 / leverage - this.config.maintenanceMarginPercent / 100);
        const isLiquidated = direction === 'LONG' ? currentPrice <= liquidationPrice : currentPrice >= liquidationPrice;
        // Calculate margin ratio for warnings
        const marginRatio = direction === 'LONG' ? (currentPrice - liquidationPrice) / liquidationPrice * 100 : (liquidationPrice - currentPrice) / liquidationPrice * 100;
        return {
            isLiquidated,
            liquidationPrice,
            marginRatio
        };
    }
    getBalance(accountId) {
        let balance = this.virtualBalances.get(accountId);
        if (!balance) {
            balance = {
                currency: 'USDT',
                total: this.config.initialBalance,
                available: this.config.initialBalance,
                frozen: 0
            };
            this.virtualBalances.set(accountId, balance);
            this.peakEquity.set(accountId, this.config.initialBalance);
        }
        return balance;
    }
    updateBalance(accountId, delta) {
        const balance = this.getBalance(accountId);
        balance.total += delta;
        balance.available += delta;
        balance.total = Math.max(0, balance.total);
        balance.available = Math.max(0, balance.available);
        this.virtualBalances.set(accountId, balance);
    }
    setInitialBalance(accountId, amount) {
        this.virtualBalances.set(accountId, {
            currency: 'USDT',
            total: amount,
            available: amount,
            frozen: 0
        });
        this.peakEquity.set(accountId, amount);
    }
    async recordEquityPoint(accountId, currentPrice) {
        const balance = this.getBalance(accountId);
        // Get open positions
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: {
                accountId,
                status: 'OPEN',
                isDemo: true
            }
        });
        let unrealizedPnl = 0;
        for (const pos of positions){
            if (currentPrice) {
                const pnl = pos.direction === 'LONG' ? (currentPrice - pos.avgEntryPrice) * pos.filledAmount * pos.leverage : (pos.avgEntryPrice - currentPrice) * pos.filledAmount * pos.leverage;
                unrealizedPnl += pnl;
            }
        }
        const equity = balance.total + unrealizedPnl;
        const peak = Math.max(this.peakEquity.get(accountId) || balance.total, equity);
        this.peakEquity.set(accountId, peak);
        const drawdown = peak - equity;
        const drawdownPercent = peak > 0 ? drawdown / peak * 100 : 0;
        const trades = this.tradeHistory.get(accountId) || [];
        const realizedPnl = trades.reduce((sum, t)=>sum + t.pnl, 0);
        const point = {
            timestamp: new Date(),
            balance: balance.total,
            equity,
            unrealizedPnl,
            realizedPnl,
            drawdown,
            drawdownPercent,
            openPositions: positions.length
        };
        if (!this.equityCurves.has(accountId)) {
            this.equityCurves.set(accountId, []);
        }
        this.equityCurves.get(accountId).push(point);
    }
    recordTrade(accountId, pnl, duration) {
        if (!this.tradeHistory.has(accountId)) {
            this.tradeHistory.set(accountId, []);
        }
        this.tradeHistory.get(accountId).push({
            pnl,
            timestamp: new Date(),
            duration
        });
    }
    getEquityCurve(accountId) {
        return this.equityCurves.get(accountId) || [];
    }
    getPerformanceMetrics(accountId) {
        const trades = this.tradeHistory.get(accountId) || [];
        const equityCurve = this.equityCurves.get(accountId) || [];
        const wins = trades.filter((t)=>t.pnl > 0);
        const losses = trades.filter((t)=>t.pnl <= 0);
        const totalPnl = trades.reduce((sum, t)=>sum + t.pnl, 0);
        const grossProfit = wins.reduce((sum, t)=>sum + t.pnl, 0);
        const grossLoss = Math.abs(losses.reduce((sum, t)=>sum + t.pnl, 0));
        // Win rate
        const winRate = trades.length > 0 ? wins.length / trades.length * 100 : 0;
        // Profit factor
        const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
        // Sharpe Ratio
        const returns = [];
        for(let i = 1; i < equityCurve.length; i++){
            const prev = equityCurve[i - 1].equity;
            const curr = equityCurve[i].equity;
            if (prev > 0) returns.push((curr - prev) / prev);
        }
        const avgReturn = returns.length > 0 ? returns.reduce((a, b)=>a + b, 0) / returns.length : 0;
        const stdReturn = returns.length > 1 ? Math.sqrt(returns.reduce((sum, r)=>sum + Math.pow(r - avgReturn, 2), 0) / (returns.length - 1)) : 0;
        const sharpeRatio = stdReturn > 0 ? avgReturn / stdReturn * Math.sqrt(252) : 0;
        // Sortino Ratio
        const negativeReturns = returns.filter((r)=>r < 0);
        const downsideDeviation = negativeReturns.length > 1 ? Math.sqrt(negativeReturns.reduce((sum, r)=>sum + Math.pow(r, 2), 0) / negativeReturns.length) : 0;
        const sortinoRatio = downsideDeviation > 0 ? avgReturn / downsideDeviation * Math.sqrt(252) : 0;
        // Drawdown
        const drawdowns = equityCurve.map((p)=>p.drawdownPercent);
        const maxDrawdownPercent = drawdowns.length > 0 ? Math.max(...drawdowns) : 0;
        const avgDrawdown = drawdowns.length > 0 ? drawdowns.reduce((a, b)=>a + b, 0) / drawdowns.length : 0;
        const maxDrawdown = Math.max(...equityCurve.map((p)=>p.drawdown), 0);
        // Time in drawdown
        const inDrawdown = equityCurve.filter((p)=>p.drawdownPercent > 0).length;
        const timeInDrawdown = equityCurve.length > 0 ? inDrawdown / equityCurve.length * 100 : 0;
        // Streaks
        let maxWinStreak = 0, maxLossStreak = 0, currentWinStreak = 0, currentLossStreak = 0;
        for (const trade of trades){
            if (trade.pnl > 0) {
                currentWinStreak++;
                currentLossStreak = 0;
                maxWinStreak = Math.max(maxWinStreak, currentWinStreak);
            } else {
                currentLossStreak++;
                currentWinStreak = 0;
                maxLossStreak = Math.max(maxLossStreak, currentLossStreak);
            }
        }
        const avgTradeDuration = trades.length > 0 ? trades.reduce((sum, t)=>sum + t.duration, 0) / trades.length : 0;
        const totalPnlPercent = totalPnl / this.config.initialBalance * 100;
        return {
            totalTrades: trades.length,
            winningTrades: wins.length,
            losingTrades: losses.length,
            winRate,
            totalPnl,
            totalPnlPercent,
            avgWin: wins.length > 0 ? grossProfit / wins.length : 0,
            avgLoss: losses.length > 0 ? grossLoss / losses.length : 0,
            profitFactor,
            sharpeRatio,
            sortinoRatio,
            maxDrawdown,
            maxDrawdownPercent,
            avgDrawdown,
            timeInDrawdown,
            maxWinStreak,
            maxLossStreak,
            avgTradeDuration
        };
    }
    updateConfig(updates) {
        Object.assign(this.config, updates);
    }
    getConfig() {
        return {
            ...this.config
        };
    }
}
// ==================== MODE HANDLER FACTORY ====================
/**
 * Get mode-specific handler
 */ function getModeHandler(mode) {
    switch(mode){
        case 'LIVE':
            return liveHandler;
        case 'DEMO':
            return demoHandler;
        case 'PAPER':
            return paperHandler;
        default:
            return demoHandler;
    }
}
// Singleton handlers
const liveHandler = new LiveTradeHandler();
const demoHandler = new DemoTradeHandler();
const paperHandler = new PaperTradeHandler();
const unifiedTradingEngine = UnifiedTradingEngine.getInstance();
;
const __TURBOPACK__default__export__ = unifiedTradingEngine;
}),
"[project]/src/lib/auth-utils.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_RATE_LIMIT",
    ()=>DEFAULT_RATE_LIMIT,
    "TRADE_RATE_LIMIT",
    ()=>TRADE_RATE_LIMIT,
    "authenticateRequest",
    ()=>authenticateRequest,
    "constantTimeCompare",
    ()=>constantTimeCompare,
    "generateApiKey",
    ()=>generateApiKey,
    "getDefaultUser",
    ()=>getDefaultUser,
    "hashApiKey",
    ()=>hashApiKey,
    "listApiKeys",
    ()=>listApiKeys,
    "rateLimiter",
    ()=>rateLimiter,
    "revokeApiKey",
    ()=>revokeApiKey,
    "withAuth",
    ()=>withAuth
]);
/**
 * Authentication Utilities for API Routes
 * 
 * Provides session-based and API key authentication for trade endpoints.
 * Supports NextAuth.js sessions for web users and X-API-Key header for bot/service access.
 * 
 * Features:
 * - Session-based authentication for web users
 * - API key authentication for bots/services
 * - Rate limiting per user/API key
 * - Authentication attempt logging
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
;
;
// ==================== CONSTANTS ====================
const DEFAULT_RATE_LIMIT = {
    maxRequests: 100,
    windowMs: 60 * 1000
};
const TRADE_RATE_LIMIT = {
    maxRequests: 30,
    windowMs: 60 * 1000
};
// ==================== RATE LIMITER ====================
class InMemoryRateLimiter {
    requests = new Map();
    cleanupInterval = null;
    constructor(){
        // Cleanup old entries every 5 minutes
        this.cleanupInterval = setInterval(()=>this.cleanup(), 5 * 60 * 1000);
    }
    cleanup() {
        const now = Date.now();
        for (const [key, timestamps] of this.requests.entries()){
            const validTimestamps = timestamps.filter((t)=>now - t < 60 * 60 * 1000);
            if (validTimestamps.length === 0) {
                this.requests.delete(key);
            } else {
                this.requests.set(key, validTimestamps);
            }
        }
    }
    checkLimit(identifier, config) {
        const now = Date.now();
        const windowStart = now - config.windowMs;
        let timestamps = this.requests.get(identifier) || [];
        timestamps = timestamps.filter((t)=>t > windowStart);
        if (timestamps.length < config.maxRequests) {
            timestamps.push(now);
            this.requests.set(identifier, timestamps);
            return {
                allowed: true,
                remaining: config.maxRequests - timestamps.length,
                resetAt: now + config.windowMs
            };
        }
        const oldestTimestamp = Math.min(...timestamps);
        return {
            allowed: false,
            remaining: 0,
            resetAt: oldestTimestamp + config.windowMs
        };
    }
    reset(identifier) {
        this.requests.delete(identifier);
    }
}
const rateLimiter = new InMemoryRateLimiter();
// ==================== HASH UTILITIES ====================
function hashApiKey(key) {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHash"])("sha256").update(key).digest("hex");
}
function constantTimeCompare(a, b) {
    try {
        return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["timingSafeEqual"])(Buffer.from(a), Buffer.from(b));
    } catch  {
        return false;
    }
}
// ==================== SESSION AUTHENTICATION ====================
/**
 * Validate NextAuth session from request
 */ async function validateSession(request) {
    try {
        // Get session token from cookies
        const sessionToken = request.cookies.get("next-auth.session-token")?.value || request.cookies.get("__Secure-next-auth.session-token")?.value;
        if (!sessionToken) {
            return {
                success: false,
                error: "No session token found",
                statusCode: 401
            };
        }
        // Look up session in database
        const session = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].session.findUnique({
            where: {
                token: sessionToken
            },
            include: {
                user: true
            }
        });
        if (!session) {
            return {
                success: false,
                error: "Invalid session",
                statusCode: 401
            };
        }
        // Check if session is expired
        if (session.expiresAt < new Date()) {
            // Delete expired session
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].session.delete({
                where: {
                    id: session.id
                }
            });
            return {
                success: false,
                error: "Session expired",
                statusCode: 401
            };
        }
        return {
            success: true,
            userId: session.userId,
            authType: "session",
            rateLimit: {
                remaining: 0,
                resetAt: 0
            }
        };
    } catch (error) {
        console.error("[Auth] Session validation error:", error);
        return {
            success: false,
            error: "Session validation failed",
            statusCode: 500
        };
    }
}
// ==================== API KEY AUTHENTICATION ====================
/**
 * Validate API key from request headers
 * 
 * Header format: X-API-Key: <api_key>
 */ async function validateApiKey(request) {
    try {
        const apiKey = request.headers.get("X-API-Key");
        if (!apiKey) {
            return {
                success: false,
                error: "No API key provided",
                statusCode: 401
            };
        }
        // Validate API key format (ck_xxx)
        if (!apiKey.startsWith("ck_") || apiKey.length < 20) {
            await logAuthAttempt(null, "api_key", false, "Invalid API key format", request);
            return {
                success: false,
                error: "Invalid API key format",
                statusCode: 401
            };
        }
        // Hash the key for lookup
        const keyHash = hashApiKey(apiKey);
        // Look up API key in database
        const storedKey = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.findUnique({
            where: {
                keyHash
            },
            include: {
                user: true
            }
        });
        if (!storedKey) {
            await logAuthAttempt(null, "api_key", false, "API key not found", request);
            return {
                success: false,
                error: "Invalid API key",
                statusCode: 401
            };
        }
        // Check if API key is active
        if (!storedKey.isActive) {
            await logAuthAttempt(storedKey.userId, "api_key", false, "API key inactive", request);
            return {
                success: false,
                error: "API key is inactive",
                statusCode: 401
            };
        }
        // Check if API key is expired
        if (storedKey.expiresAt && storedKey.expiresAt < new Date()) {
            await logAuthAttempt(storedKey.userId, "api_key", false, "API key expired", request);
            return {
                success: false,
                error: "API key has expired",
                statusCode: 401
            };
        }
        // Update last used timestamp
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.update({
            where: {
                id: storedKey.id
            },
            data: {
                lastUsedAt: new Date()
            }
        });
        await logAuthAttempt(storedKey.userId, "api_key", true, "Success", request);
        return {
            success: true,
            userId: storedKey.userId,
            authType: "api_key",
            apiKeyId: storedKey.id,
            rateLimit: {
                remaining: 0,
                resetAt: 0
            }
        };
    } catch (error) {
        console.error("[Auth] API key validation error:", error);
        return {
            success: false,
            error: "API key validation failed",
            statusCode: 500
        };
    }
}
// ==================== AUTHENTICATION LOGGING ====================
async function logAuthAttempt(userId, authType, success, message, request) {
    try {
        const ipAddress = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
        const userAgent = request.headers.get("user-agent") || "unknown";
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
            data: {
                level: success ? "INFO" : "WARNING",
                category: "AUTH",
                message: `Auth attempt: ${authType} - ${message}`,
                userId: userId,
                details: JSON.stringify({
                    authType,
                    success,
                    ipAddress: Array.isArray(ipAddress) ? ipAddress[0] : ipAddress,
                    userAgent: userAgent.slice(0, 200),
                    path: request.nextUrl.pathname,
                    method: request.method
                })
            }
        });
    } catch (error) {
        console.error("[Auth] Failed to log auth attempt:", error);
    }
}
async function authenticateRequest(request, config = {}) {
    const rateLimitConfig = config.rateLimit || TRADE_RATE_LIMIT;
    // Check for API key first
    const apiKeyHeader = request.headers.get("X-API-Key");
    let authResult;
    if (apiKeyHeader) {
        // API key authentication
        authResult = await validateApiKey(request);
    } else if (config.requireApiKey) {
        // API key required but not provided
        return {
            success: false,
            error: "API key required for this endpoint",
            statusCode: 401
        };
    } else {
        // Session authentication
        authResult = await validateSession(request);
    }
    if (!authResult.success) {
        return authResult;
    }
    // Apply rate limiting
    const identifier = authResult.authType === "api_key" ? `api_key:${authResult.apiKeyId}` : `session:${authResult.userId}`;
    const rateLimitResult = rateLimiter.checkLimit(identifier, rateLimitConfig);
    if (!rateLimitResult.allowed && !config.skipRateLimit) {
        await logAuthAttempt(authResult.userId, authResult.authType, false, "Rate limit exceeded", request);
        return {
            success: false,
            error: "Rate limit exceeded. Please try again later.",
            statusCode: 429
        };
    }
    return {
        ...authResult,
        rateLimit: rateLimitResult
    };
}
function withAuth(handler, config = {}) {
    return async (request)=>{
        const authResult = await authenticateRequest(request, config);
        if (!authResult.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: authResult.error
            }, {
                status: authResult.statusCode
            });
        }
        const context = {
            userId: authResult.userId,
            authType: authResult.authType,
            apiKeyId: authResult.apiKeyId
        };
        try {
            return await handler(request, context);
        } catch (error) {
            console.error("[Auth] Handler error:", error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Internal server error"
            }, {
                status: 500
            });
        }
    };
}
async function generateApiKey(userId, name, permissions = [
    "trade:read",
    "trade:write"
], expiresAt) {
    // Generate key and secret
    const keyBytes = new Uint8Array(16);
    const secretBytes = new Uint8Array(32);
    crypto.getRandomValues(keyBytes);
    crypto.getRandomValues(secretBytes);
    const key = `ck_${Buffer.from(keyBytes).toString("hex")}`;
    const secret = `cs_${Buffer.from(secretBytes).toString("hex")}`;
    // Hash for storage
    const keyHash = hashApiKey(key);
    // Store in database
    const apiKey = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.create({
        data: {
            userId,
            name,
            keyHash,
            keyPrefix: key.slice(0, 10),
            permissions: JSON.stringify(permissions),
            isActive: true,
            expiresAt
        }
    });
    return {
        key,
        secret,
        id: apiKey.id
    };
}
async function revokeApiKey(keyId, userId) {
    try {
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.updateMany({
            where: {
                id: keyId,
                userId
            },
            data: {
                isActive: false
            }
        });
        return result.count > 0;
    } catch (error) {
        console.error("[Auth] Failed to revoke API key:", error);
        return false;
    }
}
async function listApiKeys(userId) {
    const keys = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].apiKey.findMany({
        where: {
            userId
        },
        select: {
            id: true,
            name: true,
            keyPrefix: true,
            permissions: true,
            isActive: true,
            lastUsedAt: true,
            expiresAt: true,
            createdAt: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    return keys.map((k)=>({
            ...k,
            permissions: JSON.parse(k.permissions || "[]")
        }));
}
async function getDefaultUser() {
    const defaultEmail = "user@citarion.local";
    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findFirst({
        where: {
            email: defaultEmail
        }
    });
    if (!user) {
        user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
            data: {
                email: defaultEmail,
                name: "Default User",
                currentMode: "DEMO"
            }
        });
    }
    return user;
}
;
}),
"[project]/src/app/api/trading/unified/positions/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
/**
 * Unified Trading Positions API
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$unified$2d$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/unified-engine.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth-utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
;
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const mode = searchParams.get('mode');
        const exchangeId = searchParams.get('exchangeId');
        const symbol = searchParams.get('symbol');
        const direction = searchParams.get('direction');
        const accountId = searchParams.get('accountId');
        // Get user ID - use default user if no session
        let userId;
        try {
            const defaultUser = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2d$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUser"])();
            userId = defaultUser.id;
        } catch  {
            userId = 'system';
        }
        // Build query - include both OPEN and ACTIVE status
        const whereClause = {
            account: {
                userId
            },
            status: {
                in: [
                    'OPEN',
                    'ACTIVE'
                ]
            }
        };
        if (mode === 'DEMO' || mode === 'PAPER') {
            whereClause.isDemo = true;
        } else if (mode === 'LIVE') {
            whereClause.isDemo = false;
        }
        if (accountId) {
            whereClause.accountId = accountId;
        }
        // Fetch positions from database
        const positions = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].position.findMany({
            where: whereClause,
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                account: {
                    select: {
                        exchangeId: true,
                        exchangeName: true
                    }
                }
            }
        });
        // Filter by symbol if provided
        let filteredPositions = positions;
        if (symbol) {
            filteredPositions = filteredPositions.filter((p)=>p.symbol === symbol);
        }
        if (direction) {
            filteredPositions = filteredPositions.filter((p)=>p.direction === direction);
        }
        const totalUnrealizedPnl = filteredPositions.reduce((sum, p)=>sum + (p.unrealizedPnl || 0), 0);
        const totalRealizedPnl = filteredPositions.reduce((sum, p)=>sum + (p.realizedPnl || 0), 0);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            count: filteredPositions.length,
            positions: filteredPositions.map((p)=>({
                    id: p.id,
                    accountId: p.accountId,
                    symbol: p.symbol,
                    direction: p.direction,
                    status: p.status,
                    totalAmount: p.totalAmount,
                    filledAmount: p.filledAmount,
                    avgEntryPrice: p.avgEntryPrice,
                    currentPrice: p.currentPrice,
                    leverage: p.leverage,
                    stopLoss: p.stopLoss,
                    takeProfit: p.takeProfit,
                    trailingStop: p.trailingStop ? JSON.parse(p.trailingStop) : null,
                    trailingActivated: p.trailingActivated,
                    highestPrice: p.highestPrice,
                    lowestPrice: p.lowestPrice,
                    unrealizedPnl: p.unrealizedPnl,
                    realizedPnl: p.realizedPnl,
                    isDemo: p.isDemo,
                    source: p.source,
                    openedAt: p.createdAt,
                    exchangeId: p.account?.exchangeId,
                    exchangeName: p.account?.exchangeName
                })),
            summary: {
                totalUnrealizedPnl,
                totalRealizedPnl,
                totalPnl: totalUnrealizedPnl + totalRealizedPnl
            }
        });
    } catch (error) {
        console.error('[PositionsAPI] GET error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error',
            errorCode: 'SERVER_ERROR'
        }, {
            status: 500
        });
    }
}
async function PATCH(request) {
    try {
        const body = await request.json();
        const { positionId, stopLoss, takeProfit, trailingStop } = body;
        if (!positionId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Position ID is required',
                errorCode: 'MISSING_POSITION_ID'
            }, {
                status: 400
            });
        }
        let userId = 'system';
        try {
            const session = await getServerSession();
            if (session?.user?.id) {
                userId = session.user.id;
            }
        } catch  {}
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$unified$2d$engine$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["unifiedTradingEngine"].updatePosition(positionId, {
            stopLoss,
            takeProfit,
            trailingStop: trailingStop
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (error) {
        console.error('[PositionsAPI] PATCH error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error',
            errorCode: 'SERVER_ERROR'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__48e897c9._.js.map