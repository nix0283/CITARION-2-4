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
"[project]/src/lib/encryption.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ALGORITHM",
    ()=>ALGORITHM,
    "AUTH_TAG_LENGTH",
    ()=>AUTH_TAG_LENGTH,
    "IV_LENGTH",
    ()=>IV_LENGTH,
    "SALT_LENGTH",
    ()=>SALT_LENGTH,
    "decryptApiCredentials",
    ()=>decryptApiCredentials,
    "decryptApiKey",
    ()=>decryptApiKey,
    "encryptApiCredentials",
    ()=>encryptApiCredentials,
    "encryptApiKey",
    ()=>encryptApiKey,
    "generateSecureKey",
    ()=>generateSecureKey,
    "getSupportedExchangesForValidation",
    ()=>getSupportedExchangesForValidation,
    "maskApiKey",
    ()=>maskApiKey,
    "resetEncryptionKeyCache",
    ()=>resetEncryptionKeyCache,
    "retrieveApiCredentials",
    ()=>retrieveApiCredentials,
    "storeApiCredentials",
    ()=>storeApiCredentials,
    "validateApiKeyDetailed",
    ()=>validateApiKeyDetailed,
    "validateApiKeyFormat",
    ()=>validateApiKeyFormat,
    "validateApiSecretDetailed",
    ()=>validateApiSecretDetailed,
    "validateCredentials",
    ()=>validateCredentials,
    "validateEncryptionSetup",
    ()=>validateEncryptionSetup,
    "validatePassphrase",
    ()=>validatePassphrase
]);
/**
 * Encryption utilities for API keys and secrets
 * 
 * Uses AES-256-GCM for encryption
 * Keys are encrypted before storing in the database
 * 
 * @security CRITICAL SECURITY NOTICE
 * 
 * This module handles encryption of sensitive API keys and secrets.
 * 
 * IMPORTANT SECURITY REQUIREMENTS:
 * 1. NEVER use a default/hardcoded encryption key in production
 * 2. The API_KEY_ENCRYPTION_KEY environment variable MUST be set in production
 * 3. The encryption key should be a securely generated 32-byte random key
 * 4. Rotating the encryption key requires re-encrypting all stored secrets
 * 
 * FAILURE TO SET A PROPER ENCRYPTION KEY IN PRODUCTION WILL:
 * - Cause the application to fail to start (by design)
 * - Prevent potential data breaches from hardcoded keys
 * 
 * For development, use generateSecureKey() to create a key for your .env file
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
// ==================== ENVIRONMENT VALIDATION ====================
/**
 * Check if the application is running in production mode
 */ function isProduction() {
    return ("TURBOPACK compile-time value", "development") === "production";
}
/**
 * Get and validate the encryption key from environment
 * 
 * @throws Error if key is not set in production environment
 */ function getEncryptionKey() {
    const key = process.env.API_KEY_ENCRYPTION_KEY;
    if (!key) {
        if (isProduction()) //TURBOPACK unreachable
        ;
        // In development, generate a temporary key with a warning
        console.warn("\n" + "=".repeat(70) + "\n" + "WARNING: API_KEY_ENCRYPTION_KEY is not set.\n" + "A temporary development key is being used.\n" + "This is NOT secure and should NEVER happen in production.\n" + "To fix this, add the following to your .env file:\n" + `API_KEY_ENCRYPTION_KEY="${generateSecureKey()}"\n` + "=".repeat(70) + "\n");
        // Generate a temporary key for development only
        return generateSecureKey();
    }
    // Validate key length (should be at least 32 characters for AES-256)
    if (key.length < 32) {
        throw new Error("API_KEY_ENCRYPTION_KEY must be at least 32 characters long. " + "Current length: " + key.length + ". " + "Generate a new key using generateSecureKey().");
    }
    return key;
}
// ==================== CONFIGURATION ====================
// Encryption algorithm configuration
const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 16; // Initialization vector length
const AUTH_TAG_LENGTH = 16; // GCM authentication tag length
const SALT_LENGTH = 32;
// Lazy-loaded encryption key to allow validation at runtime
let _encryptionKey = null;
/**
 * Get the encryption key (lazy-loaded with validation)
 */ function getEffectiveEncryptionKey() {
    if (_encryptionKey === null) {
        _encryptionKey = getEncryptionKey();
    }
    return _encryptionKey;
}
function resetEncryptionKeyCache() {
    _encryptionKey = null;
}
function generateSecureKey() {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(32).toString("hex");
}
function validateEncryptionSetup() {
    const result = {
        isValid: true,
        isProduction: isProduction(),
        keyIsSet: !!process.env.API_KEY_ENCRYPTION_KEY,
        keyLength: 0,
        error: undefined,
        warning: undefined
    };
    const key = process.env.API_KEY_ENCRYPTION_KEY;
    if (key) {
        result.keyLength = key.length;
    }
    // Check for missing key
    if (!key) {
        if (result.isProduction) {
            result.isValid = false;
            result.error = "API_KEY_ENCRYPTION_KEY is not set in production environment. " + "This is a critical security vulnerability.";
        } else {
            result.isValid = true; // Valid for development (will generate temp key)
            result.warning = "API_KEY_ENCRYPTION_KEY is not set. A temporary development key will be used. " + "This is not secure and should be fixed before production deployment.";
        }
        return result;
    }
    // Check key length
    if (key.length < 32) {
        result.isValid = false;
        result.error = `API_KEY_ENCRYPTION_KEY is too short (${key.length} characters). ` + "Key must be at least 32 characters for AES-256 encryption.";
        return result;
    }
    // Check for weak/default keys
    const weakPatterns = [
        "default",
        "test",
        "dev",
        "development",
        "password",
        "secret",
        "12345",
        "changeme",
        "example"
    ];
    const lowerKey = key.toLowerCase();
    const containsWeakPattern = weakPatterns.some((pattern)=>lowerKey.includes(pattern));
    if (containsWeakPattern) {
        result.isValid = result.isProduction ? false : true;
        if (result.isProduction) {
            result.error = "API_KEY_ENCRYPTION_KEY appears to contain a weak pattern. " + "Please use a securely generated random key.";
        } else {
            result.warning = "API_KEY_ENCRYPTION_KEY appears to contain a weak pattern. " + "Consider using a securely generated random key.";
        }
    }
    return result;
}
// Derive a proper key from the encryption key string using PBKDF2
function deriveKey(secret, salt) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].pbkdf2Sync(secret, salt, 100000, 32, "sha512");
}
function encryptApiKey(plaintext) {
    if (!plaintext) {
        throw new Error("Cannot encrypt empty string");
    }
    // Get the encryption key (will throw in production if not set)
    const encryptionKey = getEffectiveEncryptionKey();
    // Generate random salt and IV
    const salt = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(SALT_LENGTH);
    const iv = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].randomBytes(IV_LENGTH);
    // Derive key from secret
    const key = deriveKey(encryptionKey, salt);
    // Create cipher
    const cipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createCipheriv(ALGORITHM, key, iv, {
        authTagLength: AUTH_TAG_LENGTH
    });
    // Encrypt
    const encrypted = Buffer.concat([
        cipher.update(plaintext, "utf8"),
        cipher.final()
    ]);
    // Get authentication tag
    const authTag = cipher.getAuthTag();
    // Return as base64 encoded components
    return [
        salt.toString("base64"),
        iv.toString("base64"),
        authTag.toString("base64"),
        encrypted.toString("base64")
    ].join(":");
}
function decryptApiKey(encryptedData) {
    if (!encryptedData) {
        throw new Error("Cannot decrypt empty string");
    }
    // Get the encryption key (will throw in production if not set)
    const encryptionKey = getEffectiveEncryptionKey();
    try {
        // Parse components
        const [saltB64, ivB64, authTagB64, encryptedB64] = encryptedData.split(":");
        if (!saltB64 || !ivB64 || !authTagB64 || !encryptedB64) {
            throw new Error("Invalid encrypted data format");
        }
        // Decode from base64
        const salt = Buffer.from(saltB64, "base64");
        const iv = Buffer.from(ivB64, "base64");
        const authTag = Buffer.from(authTagB64, "base64");
        const encrypted = Buffer.from(encryptedB64, "base64");
        // Derive key from secret
        const key = deriveKey(encryptionKey, salt);
        // Create decipher
        const decipher = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createDecipheriv(ALGORITHM, key, iv, {
            authTagLength: AUTH_TAG_LENGTH
        });
        // Set authentication tag
        decipher.setAuthTag(authTag);
        // Decrypt
        const decrypted = Buffer.concat([
            decipher.update(encrypted),
            decipher.final()
        ]);
        return decrypted.toString("utf8");
    } catch (error) {
        // Don't expose sensitive details in error messages
        console.error("[Security] Decryption failed - this may indicate a key mismatch or corrupted data");
        throw new Error("Failed to decrypt data. Key may be corrupted or encryption key changed.");
    }
}
function maskApiKey(apiKey) {
    if (!apiKey || apiKey.length < 12) {
        return "****";
    }
    const start = apiKey.slice(0, 4);
    const end = apiKey.slice(-4);
    const middle = "*".repeat(Math.min(apiKey.length - 8, 20));
    return `${start}${middle}${end}`;
}
/**
 * API Key Format Specifications by Exchange
 * Based on official exchange API documentation
 */ const API_KEY_SPECS = {
    binance: {
        minLength: 64,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9]{64}$/,
        description: "Binance API ключ должен содержать ровно 64 символа (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (64 символа)"
    },
    bybit: {
        minLength: 20,
        maxLength: 48,
        pattern: /^[a-zA-Z0-9]{20,48}$/,
        description: "Bybit API ключ должен содержать от 20 до 48 символов (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (20-48 символов)"
    },
    okx: {
        minLength: 36,
        maxLength: 48,
        pattern: /^[a-zA-Z0-9-]{36,48}$/,
        description: "OKX API ключ должен содержать от 36 до 48 символов (буквы, цифры и дефисы)",
        exampleFormat: "Пример: aBc-123...XYZ (36-48 символов с дефисами)"
    },
    bitget: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9]{32,64}$/,
        description: "Bitget API ключ должен содержать от 32 до 64 символов (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (32-64 символа)"
    },
    bingx: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9_-]{32,64}$/,
        description: "BingX API ключ должен содержать от 32 до 64 символов (буквы, цифры, дефисы и подчёркивания)",
        exampleFormat: "Пример: aBc_123-XYZ (32-64 символа)"
    },
    kucoin: {
        minLength: 24,
        maxLength: 32,
        pattern: /^[a-zA-Z0-9]{24,32}$/,
        description: "KuCoin API ключ должен содержать от 24 до 32 символов (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (24-32 символа)"
    },
    coinbase: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9/+]{32,64}$/,
        description: "Coinbase API ключ должен содержать от 32 до 64 символов (буквы, цифры, + и /)",
        exampleFormat: "Пример: aBc/+123XYZ (32-64 символа)"
    },
    huobi: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9-]{32,64}$/,
        description: "HTX (Huobi) API ключ должен содержать от 32 до 64 символов (буквы, цифры и дефисы)",
        exampleFormat: "Пример: aBc-123...XYZ (32-64 символа)"
    },
    hyperliquid: {
        minLength: 42,
        maxLength: 42,
        pattern: /^0x[a-fA-F0-9]{40}$/,
        description: "HyperLiquid использует адрес кошелька Ethereum (начинается с 0x, 42 символа)",
        exampleFormat: "Пример: 0x1234567890abcdef... (42 символа)"
    },
    bitmex: {
        minLength: 24,
        maxLength: 48,
        pattern: /^[a-zA-Z0-9_-]{24,48}$/,
        description: "BitMEX API ключ должен содержать от 24 до 48 символов (буквы, цифры, дефисы и подчёркивания)",
        exampleFormat: "Пример: aBc_123-XYZ (24-48 символов)"
    },
    blofin: {
        minLength: 36,
        maxLength: 48,
        pattern: /^[a-zA-Z0-9-]{36,48}$/,
        description: "BloFin API ключ должен содержать от 36 до 48 символов (буквы, цифры и дефисы)",
        exampleFormat: "Пример: aBc-123...XYZ (36-48 символов)"
    },
    gate: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9]{32,64}$/,
        description: "Gate.io API ключ должен содержать от 32 до 64 символов (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (32-64 символа)"
    },
    aster: {
        minLength: 32,
        maxLength: 64,
        pattern: /^[a-zA-Z0-9]{32,64}$/,
        description: "Aster DEX API ключ должен содержать от 32 до 64 символов (буквы и цифры)",
        exampleFormat: "Пример: aBc123...XYZ (32-64 символа)"
    }
};
/**
 * API Secret Format Specifications by Exchange
 */ const API_SECRET_SPECS = {
    binance: {
        minLength: 64,
        description: "Binance API Secret должен содержать минимум 64 символа"
    },
    bybit: {
        minLength: 32,
        description: "Bybit API Secret должен содержать минимум 32 символа"
    },
    okx: {
        minLength: 32,
        description: "OKX API Secret должен содержать минимум 32 символа"
    },
    bitget: {
        minLength: 32,
        description: "Bitget API Secret должен содержать минимум 32 символа"
    },
    bingx: {
        minLength: 32,
        description: "BingX API Secret должен содержать минимум 32 символа"
    },
    kucoin: {
        minLength: 32,
        description: "KuCoin API Secret должен содержать минимум 32 символа"
    },
    coinbase: {
        minLength: 32,
        description: "Coinbase API Secret должен содержать минимум 32 символа"
    },
    huobi: {
        minLength: 32,
        description: "HTX (Huobi) API Secret должен содержать минимум 32 символа"
    },
    hyperliquid: {
        minLength: 64,
        description: "HyperLiquid приватный ключ должен содержать минимум 64 символа"
    },
    bitmex: {
        minLength: 32,
        description: "BitMEX API Secret должен содержать минимум 32 символа"
    },
    blofin: {
        minLength: 32,
        description: "BloFin API Secret должен содержать минимум 32 символа"
    },
    gate: {
        minLength: 32,
        description: "Gate.io API Secret должен содержать минимум 32 символа"
    },
    aster: {
        minLength: 32,
        description: "Aster DEX API Secret должен содержать минимум 32 символа"
    }
};
function validateApiKeyFormat(key, exchange) {
    const result = validateApiKeyDetailed(key, exchange);
    return result.isValid;
}
function validateApiKeyDetailed(key, exchange) {
    const normalizedExchange = exchange.toLowerCase();
    // Basic checks
    if (!key) {
        return {
            isValid: false,
            error: "API ключ не указан",
            errorKey: "api_key.required",
            details: {
                exchange: normalizedExchange
            }
        };
    }
    // Check for whitespace
    if (key !== key.trim()) {
        return {
            isValid: false,
            error: "API ключ содержит пробелы в начале или конце. Удалите их.",
            errorKey: "api_key.whitespace",
            details: {
                exchange: normalizedExchange
            }
        };
    }
    // Check minimum length for any exchange
    if (key.length < 10) {
        return {
            isValid: false,
            error: "API ключ слишком короткий (минимум 10 символов)",
            errorKey: "api_key.too_short",
            details: {
                actualLength: key.length,
                exchange: normalizedExchange
            }
        };
    }
    // Get exchange-specific spec
    const spec = API_KEY_SPECS[normalizedExchange];
    if (!spec) {
        // Unknown exchange - use basic validation
        if (key.length >= 10) {
            return {
                isValid: true
            };
        }
        return {
            isValid: false,
            error: `Неизвестная биржа: ${exchange}. API ключ должен содержать минимум 10 символов.`,
            errorKey: "api_key.unknown_exchange",
            details: {
                exchange: normalizedExchange
            }
        };
    }
    // Check length
    if (key.length < spec.minLength || key.length > spec.maxLength) {
        return {
            isValid: false,
            error: spec.description,
            errorKey: "api_key.invalid_length",
            details: {
                expectedLength: spec.minLength === spec.maxLength ? spec.minLength : `${spec.minLength}-${spec.maxLength}`,
                actualLength: key.length,
                expectedFormat: spec.exampleFormat,
                exchange: normalizedExchange
            }
        };
    }
    // Check pattern
    if (!spec.pattern.test(key)) {
        return {
            isValid: false,
            error: spec.description,
            errorKey: "api_key.invalid_format",
            details: {
                expectedFormat: spec.exampleFormat,
                exchange: normalizedExchange
            }
        };
    }
    return {
        isValid: true
    };
}
function validateApiSecretDetailed(secret, exchange) {
    const normalizedExchange = exchange.toLowerCase();
    // Basic checks
    if (!secret) {
        return {
            isValid: false,
            error: "API Secret не указан",
            errorKey: "api_secret.required",
            details: {
                exchange: normalizedExchange
            }
        };
    }
    // Check for whitespace
    if (secret !== secret.trim()) {
        return {
            isValid: false,
            error: "API Secret содержит пробелы в начале или конце. Удалите их.",
            errorKey: "api_secret.whitespace",
            details: {
                exchange: normalizedExchange
            }
        };
    }
    // Get exchange-specific spec
    const spec = API_SECRET_SPECS[normalizedExchange];
    if (!spec) {
        // Unknown exchange - use basic validation
        if (secret.length >= 16) {
            return {
                isValid: true
            };
        }
        return {
            isValid: false,
            error: `API Secret слишком короткий (минимум 16 символов)`,
            errorKey: "api_secret.too_short",
            details: {
                actualLength: secret.length,
                exchange: normalizedExchange
            }
        };
    }
    // Check minimum length
    if (secret.length < spec.minLength) {
        return {
            isValid: false,
            error: spec.description,
            errorKey: "api_secret.too_short",
            details: {
                expectedLength: `минимум ${spec.minLength}`,
                actualLength: secret.length,
                exchange: normalizedExchange
            }
        };
    }
    return {
        isValid: true
    };
}
function validatePassphrase(passphrase, exchange) {
    const normalizedExchange = exchange.toLowerCase();
    const exchangesRequiringPassphrase = [
        'okx',
        'kucoin',
        'bitget',
        'blofin'
    ];
    if (exchangesRequiringPassphrase.includes(normalizedExchange)) {
        if (!passphrase || passphrase.trim().length === 0) {
            return {
                isValid: false,
                error: `${exchange.toUpperCase()} требует API Passphrase. Укажите его в настройках API ключа.`,
                errorKey: "passphrase.required",
                details: {
                    exchange: normalizedExchange
                }
            };
        }
        if (passphrase.length < 8) {
            return {
                isValid: false,
                error: "API Passphrase должен содержать минимум 8 символов",
                errorKey: "passphrase.too_short",
                details: {
                    actualLength: passphrase.length,
                    exchange: normalizedExchange
                }
            };
        }
    }
    return {
        isValid: true
    };
}
function validateCredentials(credentials, exchange) {
    const errors = [];
    // Validate API Key
    const keyResult = validateApiKeyDetailed(credentials.apiKey, exchange);
    if (!keyResult.isValid) {
        errors.push(keyResult);
    }
    // Validate API Secret
    const secretResult = validateApiSecretDetailed(credentials.apiSecret, exchange);
    if (!secretResult.isValid) {
        errors.push(secretResult);
    }
    // Validate Passphrase if required
    const passphraseResult = validatePassphrase(credentials.passphrase, exchange);
    if (!passphraseResult.isValid) {
        errors.push(passphraseResult);
    }
    return {
        isValid: errors.length === 0,
        errors
    };
}
function getSupportedExchangesForValidation() {
    return Object.keys(API_KEY_SPECS);
}
async function storeApiCredentials(params) {
    const { accountId, apiKey, apiSecret, apiPassphrase, apiUid } = params;
    // Validate encryption is properly configured before storing
    const validation = validateEncryptionSetup();
    if (!validation.isValid) {
        throw new Error(`Cannot store credentials: ${validation.error}`);
    }
    // Encrypt all credentials
    const encryptedKey = encryptApiKey(apiKey);
    const encryptedSecret = encryptApiKey(apiSecret);
    const encryptedPassphrase = apiPassphrase ? encryptApiKey(apiPassphrase) : null;
    const encryptedUid = apiUid ? encryptApiKey(apiUid) : null;
    console.log(`[Security] API credentials encrypted for account ${accountId}`);
    console.log(`[Security] API Key (masked): ${maskApiKey(apiKey)}`);
}
async function retrieveApiCredentials(account) {
    if (!account.apiKey || !account.apiSecret) {
        return null;
    }
    try {
        return {
            apiKey: decryptApiKey(account.apiKey),
            apiSecret: decryptApiKey(account.apiSecret),
            apiPassphrase: account.apiPassphrase ? decryptApiKey(account.apiPassphrase) : undefined,
            apiUid: account.apiUid ? decryptApiKey(account.apiUid) : undefined
        };
    } catch (error) {
        console.error("[Security] Failed to decrypt API credentials");
        return null;
    }
}
async function decryptApiCredentials(encryptedCredentials) {
    // Handle string input (JSON)
    let credentials;
    if (typeof encryptedCredentials === 'string') {
        try {
            credentials = JSON.parse(encryptedCredentials);
        } catch  {
            throw new Error('Invalid encrypted credentials format');
        }
    } else {
        credentials = encryptedCredentials;
    }
    return {
        apiKey: decryptApiKey(credentials.encryptedApiKey),
        apiSecret: decryptApiKey(credentials.encryptedApiSecret),
        passphrase: credentials.encryptedPassphrase ? decryptApiKey(credentials.encryptedPassphrase) : undefined,
        uid: credentials.encryptedUid ? decryptApiKey(credentials.encryptedUid) : undefined
    };
}
function encryptApiCredentials(credentials) {
    return {
        encryptedApiKey: encryptApiKey(credentials.apiKey),
        encryptedApiSecret: encryptApiKey(credentials.apiSecret),
        encryptedPassphrase: credentials.passphrase ? encryptApiKey(credentials.passphrase) : undefined,
        encryptedUid: credentials.uid ? encryptApiKey(credentials.uid) : undefined
    };
}
;
}),
"[project]/src/lib/default-user.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDefaultUserId",
    ()=>getDefaultUserId,
    "getDefaultUserIdSync",
    ()=>getDefaultUserIdSync
]);
/**
 * Default User Helper
 * 
 * Для личной платформы - обеспечивает наличие дефолтного пользователя
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
;
const DEFAULT_USER_ID = "default-user";
const DEFAULT_USER_EMAIL = "user@citarion.local";
async function getDefaultUserId() {
    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findUnique({
        where: {
            id: DEFAULT_USER_ID
        }
    });
    if (!user) {
        try {
            user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.create({
                data: {
                    id: DEFAULT_USER_ID,
                    email: DEFAULT_USER_EMAIL,
                    name: "User"
                }
            });
        } catch (error) {
            // Handle race condition - another request may have created the user
            if (error instanceof __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["Prisma"].PrismaClientKnownRequestError && error.code === 'P2002') {
                // Unique constraint violation - user already exists, fetch it
                user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].user.findUnique({
                    where: {
                        id: DEFAULT_USER_ID
                    }
                });
                if (!user) {
                    throw new Error('Failed to get default user after constraint violation');
                }
            } else {
                throw error;
            }
        }
    }
    return user.id;
}
function getDefaultUserIdSync() {
    return DEFAULT_USER_ID;
}
}),
"[project]/src/app/api/exchange/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/encryption.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/default-user.ts [app-route] (ecmascript)");
;
;
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const accountType = searchParams.get("accountType"); // DEMO or REAL
        const where = {};
        if (accountType) {
            where.accountType = accountType;
        }
        const accounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findMany({
            where,
            orderBy: {
                createdAt: "desc"
            }
        });
        // Mask sensitive data and map account types back to UI types
        const safeAccounts = accounts.map((acc)=>{
            // Map database types back to UI types:
            // REAL + isTestnet=true -> TESTNET
            // REAL + isTestnet=false -> LIVE
            // DEMO + exchangeType contains "-paper-" -> PAPER
            // DEMO without "-paper-" -> DEMO
            let uiAccountType = acc.accountType;
            const isPaperAccount = acc.exchangeType.includes("-paper-");
            if (acc.accountType === "REAL" && acc.isTestnet) {
                uiAccountType = "TESTNET";
            } else if (acc.accountType === "REAL" && !acc.isTestnet) {
                uiAccountType = "LIVE";
            } else if (acc.accountType === "DEMO") {
                // Check if it's a PAPER account by looking for the paper suffix
                uiAccountType = isPaperAccount ? "PAPER" : "DEMO";
            }
            return {
                ...acc,
                accountType: uiAccountType,
                apiKey: acc.apiKey ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskApiKey"])(acc.apiKey) : null,
                apiSecret: acc.apiSecret ? "••••••••" : null
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            accounts: safeAccounts,
            count: safeAccounts.length
        });
    } catch (error) {
        console.error("Get exchanges error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to get exchanges"
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { exchangeId, exchangeType = "futures", exchangeName, apiKey, apiSecret, apiPassphrase, apiUid, subAccount, isTestnet = false, accountType = "REAL", initialBalanceCurrency = "USDT", initialBalanceAmount = 10000 } = body;
        // Validate required fields
        // PAPER accounts don't need API keys (internal simulation)
        // TESTNET uses testnet API keys (optional validation)
        // DEMO uses exchange demo mode (may or may not need keys depending on exchange)
        // REAL requires API keys
        const needsApiKeys = accountType === "REAL" || accountType === "TESTNET" || accountType === "DEMO";
        if (needsApiKeys) {
            if (!exchangeId) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Exchange ID is required"
                }, {
                    status: 400
                });
            }
            if (accountType === "REAL" && (!apiKey || !apiSecret)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "API Key and API Secret are required for REAL accounts"
                }, {
                    status: 400
                });
            }
        } else if (!exchangeId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Exchange ID is required"
            }, {
                status: 400
            });
        }
        // Map account types to database schema
        // Schema only supports REAL or DEMO, so we map:
        // - LIVE -> REAL
        // - TESTNET -> REAL with isTestnet=true
        // - DEMO -> DEMO
        // - PAPER -> DEMO with virtualBalance
        let dbAccountType;
        let dbIsTestnet = isTestnet;
        let virtualBalance = null;
        switch(accountType){
            case "LIVE":
                dbAccountType = "REAL";
                break;
            case "TESTNET":
                dbAccountType = "REAL";
                dbIsTestnet = true;
                break;
            case "PAPER":
                dbAccountType = "DEMO";
                // Use provided initial balance configuration
                virtualBalance = JSON.stringify({
                    [initialBalanceCurrency]: initialBalanceAmount
                });
                break;
            case "DEMO":
            default:
                dbAccountType = "DEMO";
                virtualBalance = JSON.stringify({
                    USDT: 10000
                });
                break;
        }
        // Encrypt API credentials for accounts with real keys
        let encryptedKey = apiKey || null;
        let encryptedSecret = apiSecret || null;
        let encryptedPassphrase = apiPassphrase || null;
        let encryptedUid = apiUid || null;
        if (apiKey && apiSecret) {
            try {
                encryptedKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["encryptApiKey"])(apiKey);
                encryptedSecret = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["encryptApiKey"])(apiSecret);
                if (apiPassphrase) encryptedPassphrase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["encryptApiKey"])(apiPassphrase);
                if (apiUid) encryptedUid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["encryptApiKey"])(apiUid);
            } catch (error) {
                console.error("Failed to encrypt API credentials:", error);
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Failed to secure API credentials"
                }, {
                    status: 500
                });
            }
        }
        // Check if this exchange already exists for this account type
        // For PAPER accounts, always create new (skip existing check)
        if (accountType !== "PAPER") {
            const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findFirst({
                where: {
                    exchangeId,
                    exchangeType,
                    accountType: dbAccountType,
                    isTestnet: dbIsTestnet
                }
            });
            if (existing) {
                // Update existing account
                const updateData = {
                    apiKey: encryptedKey,
                    apiSecret: encryptedSecret,
                    apiPassphrase: encryptedPassphrase,
                    apiUid: encryptedUid,
                    subAccount,
                    isTestnet: dbIsTestnet,
                    lastSyncAt: null,
                    lastError: null,
                    isActive: true
                };
                if (virtualBalance) {
                    updateData.virtualBalance = virtualBalance;
                }
                const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
                    where: {
                        id: existing.id
                    },
                    data: updateData
                });
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: true,
                    account: {
                        ...updated,
                        accountType,
                        apiKey: apiKey ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskApiKey"])(apiKey) : null,
                        apiSecret: "••••••••"
                    },
                    message: `Аккаунт ${exchangeName || exchangeId} обновлён`
                });
            }
        }
        // Create new account
        const userId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
        // For PAPER accounts, add unique suffix to exchangeType to bypass unique constraint
        // @@unique([userId, exchangeId, exchangeType])
        // This allows multiple PAPER accounts for the same exchange
        const paperSuffix = accountType === "PAPER" ? `-paper-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}` : "";
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.create({
            data: {
                userId,
                accountType: dbAccountType,
                exchangeId,
                exchangeType: exchangeType + paperSuffix,
                exchangeName: exchangeName || exchangeId,
                apiKey: encryptedKey,
                apiSecret: encryptedSecret,
                apiPassphrase: encryptedPassphrase,
                apiUid: encryptedUid,
                subAccount,
                isTestnet: dbIsTestnet,
                isActive: true,
                virtualBalance
            }
        });
        // Create PaperAccount for PAPER accounts
        if (accountType === "PAPER") {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].paperAccount.create({
                data: {
                    accountId: account.id,
                    initialBalanceCurrency,
                    initialBalanceAmount,
                    currentBalances: JSON.stringify({
                        [initialBalanceCurrency]: initialBalanceAmount
                    }),
                    peakBalance: initialBalanceAmount
                }
            });
        }
        // Log the action
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
            data: {
                level: "INFO",
                category: "SYSTEM",
                message: `Exchange connected: ${exchangeId} (${exchangeType}) - ${accountType}`,
                details: JSON.stringify({
                    accountId: account.id,
                    isTestnet: dbIsTestnet,
                    originalType: accountType
                })
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            account: {
                ...account,
                accountType,
                apiKey: apiKey ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["maskApiKey"])(apiKey) : null,
                apiSecret: "••••••••"
            },
            message: accountType === "PAPER" ? `Виртуальный аккаунт ${exchangeName || exchangeId} создан` : `Биржа ${exchangeName || exchangeId} успешно подключена`
        });
    } catch (error) {
        console.error("Connect exchange error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to connect exchange",
            details: error instanceof Error ? error.message : "Unknown error"
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const body = await request.json();
        const { id, isActive, apiKey, apiSecret, apiPassphrase, subAccount, isTestnet, hedgeMode } = body;
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Account ID is required"
            }, {
                status: 400
            });
        }
        const updateData = {};
        if (isActive !== undefined) updateData.isActive = isActive;
        if (apiKey) updateData.apiKey = apiKey;
        if (apiSecret) updateData.apiSecret = apiSecret;
        if (apiPassphrase !== undefined) updateData.apiPassphrase = apiPassphrase;
        if (subAccount !== undefined) updateData.subAccount = subAccount;
        if (isTestnet !== undefined) updateData.isTestnet = isTestnet;
        if (hedgeMode !== undefined) updateData.hedgeMode = hedgeMode;
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.update({
            where: {
                id
            },
            data: updateData
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            account: {
                ...account,
                apiKey: account.apiKey ? `${account.apiKey.slice(0, 8)}...${account.apiKey.slice(-4)}` : null,
                apiSecret: account.apiSecret ? "••••••••" : null
            },
            message: "Настройки обновлены"
        });
    } catch (error) {
        console.error("Update exchange error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to update exchange"
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Account ID is required"
            }, {
                status: 400
            });
        }
        // Get account info before deleting
        const account = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findUnique({
            where: {
                id
            }
        });
        if (!account) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Account not found"
            }, {
                status: 404
            });
        }
        // Delete account
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.delete({
            where: {
                id
            }
        });
        // Log the action
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
            data: {
                level: "INFO",
                category: "SYSTEM",
                message: `Exchange disconnected: ${account.exchangeId}`,
                details: JSON.stringify({
                    accountId: id
                })
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: `Биржа ${account.exchangeName || account.exchangeId} отключена`
        });
    } catch (error) {
        console.error("Disconnect exchange error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to disconnect exchange"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0885cd07._.js.map