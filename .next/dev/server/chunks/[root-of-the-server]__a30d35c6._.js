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
"[project]/src/lib/exchange/types.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Exchange Client Types
 * 
 * Common types for all exchange implementations
 * Updated with 2026 testnet/demo configurations for all exchanges
 * 
 * TIER 1 (Custom Clients): Binance, Bybit, OKX, Bitget, BingX - Full features including Earn/Copy Trading
 * TIER 2 (CCXT Adapter): Gate.io, MEXC, Hyperliquid, Blofin, KuCoin - Standard features via CCXT
 * DISABLED: Coinbase, Huobi, BitMEX, Aster
 */ // ==================== COMMON TYPES ====================
/**
 * Active exchange IDs - shown in UI
 * 
 * Tier 1: Custom clients with full features (Earn, Copy Trading)
 * Tier 2: CCXT adapter with standard features
 */ __turbopack_context__.s([
    "CURRENT_API_VERSIONS",
    ()=>CURRENT_API_VERSIONS,
    "EXCHANGE_CONFIGS",
    ()=>EXCHANGE_CONFIGS,
    "EXCHANGE_ERROR_CODES",
    ()=>EXCHANGE_ERROR_CODES,
    "EXCHANGE_RATE_LIMITS",
    ()=>EXCHANGE_RATE_LIMITS,
    "fromDemoSymbol",
    ()=>fromDemoSymbol,
    "getActiveExchangeIds",
    ()=>getActiveExchangeIds,
    "getDemoCurrency",
    ()=>getDemoCurrency,
    "getTestnetUrl",
    ()=>getTestnetUrl,
    "hasDemoMode",
    ()=>hasDemoMode,
    "hasTestnetSupport",
    ()=>hasTestnetSupport,
    "isDemoSymbol",
    ()=>isDemoSymbol,
    "toDemoSymbol",
    ()=>toDemoSymbol
]);
const EXCHANGE_RATE_LIMITS = {
    // === TIER 1 EXCHANGES (Custom Clients) ===
    binance: {
        // Testnet has stricter limits - check X-MBX-USED-WEIGHT-1M header
        general: {
            maxRequests: 1200,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 50,
            windowMs: 10000,
            cost: 1
        },
        ordersWeight: 1,
        defaultWeight: 1
    },
    bybit: {
        general: {
            maxRequests: 120,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 100,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    okx: {
        general: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        orders: {
            maxRequests: 60,
            windowMs: 2000,
            cost: 1
        },
        defaultWeight: 1
    },
    bitget: {
        general: {
            maxRequests: 15,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 30,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    bingx: {
        // 10 requests per second for orders (2026)
        general: {
            maxRequests: 10,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 10,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    // === TIER 2 EXCHANGES (CCXT Adapter) ===
    gate: {
        // Gate.io V4 API
        general: {
            maxRequests: 1000,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 100,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    mexc: {
        // MEXC - 20 requests per 2 seconds
        general: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        orders: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        defaultWeight: 1
    },
    hyperliquid: {
        // HyperLiquid - L2 exchange, high throughput
        general: {
            maxRequests: 1200,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    blofin: {
        // BloFin - OKX-compatible API
        general: {
            maxRequests: 20,
            windowMs: 2000,
            cost: 1
        },
        orders: {
            maxRequests: 60,
            windowMs: 2000,
            cost: 1
        },
        defaultWeight: 1
    },
    kucoin: {
        // KuCoin - Sandbox often has stricter limits
        general: {
            maxRequests: 2000,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 180,
            windowMs: 3000,
            cost: 1
        },
        defaultWeight: 1
    },
    // === DISABLED EXCHANGES (kept for future use) ===
    coinbase: {
        // Coinbase - Sandbox: ~5 requests per second
        general: {
            maxRequests: 5,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 5,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    },
    huobi: {
        // Huobi - Testnet: 10-50 requests per minute (stricter than main)
        general: {
            maxRequests: 50,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    bitmex: {
        // BitMEX - Uses "points" system, check x-ratelimit-remaining header
        general: {
            maxRequests: 120,
            windowMs: 60000,
            cost: 1
        },
        orders: {
            maxRequests: 300,
            windowMs: 60000,
            cost: 1
        },
        defaultWeight: 1
    },
    aster: {
        // Aster DEX via Orderly Network
        general: {
            maxRequests: 100,
            windowMs: 1000,
            cost: 1
        },
        orders: {
            maxRequests: 50,
            windowMs: 1000,
            cost: 1
        },
        defaultWeight: 1
    }
};
const CURRENT_API_VERSIONS = {
    // Tier 1
    binance: "v3",
    bybit: "v5",
    okx: "v5",
    bitget: "v2",
    bingx: "v2",
    // Tier 2
    gate: "v4",
    mexc: "v3",
    hyperliquid: "v1",
    blofin: "v1",
    kucoin: "v2",
    // Disabled
    coinbase: "v3",
    huobi: "v2",
    bitmex: "v1",
    aster: "v1"
};
const EXCHANGE_CONFIGS = {
    // ============================================================
    // ACTIVE EXCHANGES (Binance, Bybit, OKX, Bitget, BingX)
    // ============================================================
    binance: {
        id: "binance",
        name: "Binance",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v3",
        spotUrl: "https://api.binance.com",
        futuresUrl: "https://fapi.binance.com",
        inverseUrl: "https://dapi.binance.com",
        spotTestnetUrl: "https://testnet.binance.vision",
        futuresTestnetUrl: "https://testnet.binancefuture.com",
        wsUrl: "wss://stream.binance.com",
        wsTestnetUrl: "wss://stream.binancefuture.com",
        testnetConfig: {
            supported: true,
            separateRegistration: true,
            registrationUrl: "https://testnet.binancefuture.com",
            initialBalance: 15000,
            balanceCurrency: "USDT",
            hasFaucet: true
        },
        docsUrl: "https://binance-docs.github.io/apidocs/",
        rateLimits: EXCHANGE_RATE_LIMITS.binance
    },
    bybit: {
        id: "bybit",
        name: "Bybit",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v5",
        spotUrl: "https://api.bybit.com",
        futuresUrl: "https://api.bybit.com",
        inverseUrl: "https://api.bybit.com",
        spotTestnetUrl: "https://api-testnet.bybit.com",
        futuresTestnetUrl: "https://api-testnet.bybit.com",
        wsUrl: "wss://stream.bybit.com",
        wsTestnetUrl: "wss://stream-testnet.bybit.com",
        testnetConfig: {
            supported: true,
            separateRegistration: true,
            registrationUrl: "https://testnet.bybit.com",
            initialBalance: 50000,
            balanceCurrency: "USDT",
            hasFaucet: true
        },
        docsUrl: "https://bybit-exchange.github.io/docs/",
        rateLimits: EXCHANGE_RATE_LIMITS.bybit
    },
    okx: {
        id: "okx",
        name: "OKX",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v5",
        spotUrl: "https://www.okx.com",
        futuresUrl: "https://www.okx.com",
        inverseUrl: "https://www.okx.com",
        wsUrl: "wss://wspap.okx.com",
        demoConfig: {
            supported: true,
            type: "simulation",
            demoCurrency: "USDT",
            initialBalance: 10000,
            specialHeader: {
                name: "x-simulated-trading",
                value: "1"
            },
            demoApiKeyRequired: true
        },
        docsUrl: "https://www.okx.com/docs-v5/",
        rateLimits: EXCHANGE_RATE_LIMITS.okx
    },
    bitget: {
        id: "bitget",
        name: "Bitget",
        markets: [
            "spot",
            "futures",
            "inverse"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v2",
        spotUrl: "https://api.bitget.com",
        futuresUrl: "https://api.bitget.com",
        inverseUrl: "https://api.bitget.com",
        // Bitget Demo: Uses S-prefix symbols (SBTCUSDT, SETHUSDT)
        demoConfig: {
            supported: true,
            type: "simulation",
            symbolPrefix: "S",
            demoCurrency: "SUSDT",
            initialBalance: 50000,
            rechargeCooldownHours: 72
        },
        docsUrl: "https://bitgetlimited.github.io/apidoc/",
        rateLimits: EXCHANGE_RATE_LIMITS.bitget
    },
    bingx: {
        id: "bingx",
        name: "BingX",
        markets: [
            "spot",
            "futures"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: false,
        apiVersion: "v2",
        spotUrl: "https://open-api.bingx.com",
        futuresUrl: "https://open-api.bingx.com",
        // BingX Demo: Uses VST (Virtual Simulation Token)
        demoConfig: {
            supported: true,
            type: "simulation",
            demoCurrency: "VST",
            initialBalance: 100000,
            minBalanceForRecharge: 20000,
            rechargeCooldownHours: 168
        },
        docsUrl: "https://bingx-api.github.io/docs/",
        rateLimits: EXCHANGE_RATE_LIMITS.bingx
    },
    // ============================================================
    // TIER 2 EXCHANGES (via CCXT Adapter)
    // Standard features: Trading, Positions, Balance, Market Data
    // Note: Earn/Savings and Copy Trading NOT available for Tier 2
    // ============================================================
    gate: {
        id: "gate",
        name: "Gate.io",
        markets: [
            "spot",
            "futures"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v4",
        spotUrl: "https://api.gateio.ws/api/v4",
        futuresUrl: "https://api.gateio.ws/api/v4",
        spotTestnetUrl: "https://fx-api-testnet.gateio.ws/api/v4",
        futuresTestnetUrl: "https://fx-api-testnet.gateio.ws/api/v4",
        wsUrl: "wss://api.gateio.ws/ws/v4/",
        testnetConfig: {
            supported: true,
            separateRegistration: false,
            registrationUrl: "https://www.gate.io/testnet/futures_trade/USDT",
            hasFaucet: true
        },
        docsUrl: "https://www.gate.io/docs/developers/apiv4/en/",
        rateLimits: EXCHANGE_RATE_LIMITS.gate
    },
    mexc: {
        id: "mexc",
        name: "MEXC Global",
        markets: [
            "spot",
            "futures"
        ],
        hasTestnet: false,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v3",
        spotUrl: "https://api.mexc.com",
        futuresUrl: "https://contract.mexc.com",
        docsUrl: "https://mexcdevelop.github.io/apidocs/",
        rateLimits: EXCHANGE_RATE_LIMITS.mexc
    },
    hyperliquid: {
        id: "hyperliquid",
        name: "HyperLiquid",
        markets: [
            "futures"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: false,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v1",
        futuresUrl: "https://api.hyperliquid.xyz",
        futuresTestnetUrl: "https://api.hyperliquid-testnet.xyz",
        // HyperLiquid uses wallet-based auth (EIP-712 signing)
        testnetConfig: {
            supported: true,
            separateRegistration: false,
            registrationUrl: "https://app.hyperliquid-testnet.xyz",
            hasFaucet: true
        },
        docsUrl: "https://hyperliquid.gitbook.io/hyperliquid-docs/",
        rateLimits: EXCHANGE_RATE_LIMITS.hyperliquid
    },
    blofin: {
        id: "blofin",
        name: "BloFin",
        markets: [
            "futures"
        ],
        hasTestnet: false,
        hasDemo: true,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v1",
        futuresUrl: "https://openapi.blofin.com",
        demoConfig: {
            supported: true,
            type: "simulation",
            demoCurrency: "USDT",
            initialBalance: 100000,
            demoApiKeyRequired: true
        },
        docsUrl: "https://blofin.com/docs",
        rateLimits: EXCHANGE_RATE_LIMITS.blofin
    },
    kucoin: {
        id: "kucoin",
        name: "KuCoin",
        markets: [
            "spot",
            "futures"
        ],
        hasTestnet: true,
        hasDemo: false,
        requiresPassphrase: true,
        requiresUid: false,
        supportsHedgeMode: true,
        supportsTrailingStop: true,
        supportsReduceOnly: true,
        apiVersion: "v2",
        spotUrl: "https://api.kucoin.com",
        futuresUrl: "https://api-futures.kucoin.com",
        spotTestnetUrl: "https://openapi-sandbox.kucoin.com",
        futuresTestnetUrl: "https://openapi-sandbox.kucoin.com",
        testnetConfig: {
            supported: true,
            separateRegistration: true,
            registrationUrl: "https://sandbox.kucoin.com",
            initialBalance: 10000,
            balanceCurrency: "USDT",
            hasFaucet: true
        },
        docsUrl: "https://docs.kucoin.com/",
        rateLimits: EXCHANGE_RATE_LIMITS.kucoin
    }
};
const EXCHANGE_ERROR_CODES = {
    // Common error codes
    INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE",
    INVALID_SYMBOL: "INVALID_SYMBOL",
    INVALID_QUANTITY: "INVALID_QUANTITY",
    ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
    POSITION_NOT_FOUND: "POSITION_NOT_FOUND",
    RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
    API_KEY_INVALID: "API_KEY_INVALID",
    API_KEY_EXPIRED: "API_KEY_EXPIRED",
    PERMISSION_DENIED: "PERMISSION_DENIED",
    SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
    DEMO_MODE_REQUIRED: "DEMO_MODE_REQUIRED",
    SYMBOL_NOT_IN_DEMO: "SYMBOL_NOT_IN_DEMO",
    TIMESTAMP_EXPIRED: "TIMESTAMP_EXPIRED",
    // Exchange-specific
    BINANCE_NEW_ORDER_REJECTED: "NEW_ORDER_REJECTED",
    BYBIT_REQUEST_EXPIRED: "10002",
    BYBIT_INSUFFICIENT_MARGIN: "110007",
    OKX_ORDER_FAILED: "51000",
    BITGET_ORDER_FAIL: "40001",
    KUCOIN_ORDER_FAILED: "200000",
    BINGX_DEMO_BALANCE_LOW: "100501",
    BITMEX_RATE_LIMIT: "429"
};
function toDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix && !symbol.startsWith(config.demoConfig.symbolPrefix)) {
        return config.demoConfig.symbolPrefix + symbol;
    }
    return symbol;
}
function fromDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix && symbol.startsWith(config.demoConfig.symbolPrefix)) {
        return symbol.slice(config.demoConfig.symbolPrefix.length);
    }
    return symbol;
}
function isDemoSymbol(symbol, exchangeId) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (config?.demoConfig?.symbolPrefix) {
        return symbol.startsWith(config.demoConfig.symbolPrefix);
    }
    return false;
}
function getDemoCurrency(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.demoConfig?.demoCurrency;
}
function hasDemoMode(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.hasDemo ?? false;
}
function hasTestnetSupport(exchangeId) {
    return EXCHANGE_CONFIGS[exchangeId]?.hasTestnet ?? false;
}
function getTestnetUrl(exchangeId, marketType) {
    const config = EXCHANGE_CONFIGS[exchangeId];
    if (!config) return undefined;
    switch(marketType){
        case "spot":
            return config.spotTestnetUrl;
        case "futures":
            return config.futuresTestnetUrl;
        case "inverse":
            return config.inverseTestnetUrl;
    }
}
function getActiveExchangeIds() {
    return Object.keys(EXCHANGE_CONFIGS);
}
}),
"[project]/src/lib/exchange/exchange-circuit-breaker.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Exchange Circuit Breaker
 * 
 * Implements the circuit breaker pattern for exchange API calls to prevent
 * flooding a failing exchange with retry attempts.
 * 
 * States:
 * - CLOSED: Normal operation, all requests pass through
 * - OPEN: All requests are blocked, waiting for timeout
 * - HALF_OPEN: Limited requests allowed to test if exchange recovered
 * 
 * Features:
 * - Per-exchange circuit breaker instances
 * - Configurable failure/success thresholds
 * - Half-open state for recovery testing
 * - Automatic state transitions
 */ __turbopack_context__.s([
    "CircuitBreakerOpenError",
    ()=>CircuitBreakerOpenError,
    "ExchangeCircuitBreaker",
    ()=>ExchangeCircuitBreaker,
    "circuitBreakerManager",
    ()=>circuitBreakerManager
]);
/**
 * Default configuration
 */ const DEFAULT_CONFIG = {
    failureThreshold: 5,
    successThreshold: 1,
    openTimeout: 30000,
    halfOpenMaxCalls: 3,
    enableLogging: true
};
class ExchangeCircuitBreaker {
    exchangeId;
    config;
    state;
    constructor(exchangeId, config = {}){
        this.exchangeId = exchangeId;
        this.config = {
            ...DEFAULT_CONFIG,
            ...config
        };
        this.state = {
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0,
            totalFailures: 0,
            totalSuccesses: 0,
            totalCalls: 0
        };
    }
    /**
   * Get current circuit breaker state
   */ getState() {
        this.checkStateTransition();
        return this.state.state;
    }
    /**
   * Check if a request can be executed
   * Returns true if the circuit is CLOSED or HALF_OPEN (with available test calls)
   */ canExecute() {
        this.checkStateTransition();
        this.state.totalCalls++;
        switch(this.state.state){
            case "CLOSED":
                return true;
            case "OPEN":
                return false;
            case "HALF_OPEN":
                // Allow limited test calls in half-open state
                if (this.state.halfOpenCalls < this.config.halfOpenMaxCalls) {
                    this.state.halfOpenCalls++;
                    return true;
                }
                return false;
            default:
                return false;
        }
    }
    /**
   * Record a successful request
   * Transitions HALF_OPEN -> CLOSED after successThreshold successes
   */ recordSuccess() {
        this.state.lastSuccessTime = new Date();
        this.state.totalSuccesses++;
        switch(this.state.state){
            case "CLOSED":
                // Reset failure count on success
                this.state.failureCount = 0;
                break;
            case "HALF_OPEN":
                this.state.successCount++;
                if (this.state.successCount >= this.config.successThreshold) {
                    this.transitionToClosed();
                }
                break;
            case "OPEN":
                // Should not happen, but handle gracefully
                this.log("Unexpected success in OPEN state");
                break;
        }
    }
    /**
   * Record a failed request
   * Transitions CLOSED -> OPEN after failureThreshold failures
   * Transitions HALF_OPEN -> OPEN on any failure
   */ recordFailure() {
        this.state.lastFailureTime = new Date();
        this.state.totalFailures++;
        this.state.failureCount++;
        switch(this.state.state){
            case "CLOSED":
                if (this.state.failureCount >= this.config.failureThreshold) {
                    this.transitionToOpen();
                }
                break;
            case "HALF_OPEN":
                // Any failure in half-open immediately opens the circuit
                this.transitionToOpen();
                break;
            case "OPEN":
                break;
        }
    }
    /**
   * Force the circuit breaker to OPEN state
   * Use for manual intervention or external signals
   */ forceOpen() {
        if (this.state.state !== "OPEN") {
            this.transitionToOpen();
            this.log("Circuit breaker forced OPEN");
        }
    }
    /**
   * Force the circuit breaker to CLOSED state
   * Use for manual reset after fixing issues
   */ forceClose() {
        if (this.state.state !== "CLOSED") {
            this.transitionToClosed();
            this.log("Circuit breaker forced CLOSED");
        }
    }
    /**
   * Get detailed statistics about the circuit breaker
   */ getStats() {
        return {
            exchangeId: this.exchangeId,
            state: this.state.state,
            failureCount: this.state.failureCount,
            successCount: this.state.successCount,
            lastFailureTime: this.state.lastFailureTime,
            lastSuccessTime: this.state.lastSuccessTime,
            openedAt: this.state.openedAt,
            halfOpenCalls: this.state.halfOpenCalls,
            totalFailures: this.state.totalFailures,
            totalSuccesses: this.state.totalSuccesses,
            totalCalls: this.state.totalCalls,
            config: {
                ...this.config
            }
        };
    }
    /**
   * Reset all counters and state
   */ reset() {
        this.state = {
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0,
            totalFailures: 0,
            totalSuccesses: 0,
            totalCalls: 0
        };
        this.log("Circuit breaker reset");
    }
    /**
   * Update configuration
   */ updateConfig(config) {
        this.config = {
            ...this.config,
            ...config
        };
    }
    // ==================== PRIVATE METHODS ====================
    /**
   * Check if state should transition (OPEN -> HALF_OPEN based on timeout)
   */ checkStateTransition() {
        if (this.state.state === "OPEN" && this.state.openedAt) {
            const elapsed = Date.now() - this.state.openedAt.getTime();
            if (elapsed >= this.config.openTimeout) {
                this.transitionToHalfOpen();
            }
        }
    }
    /**
   * Transition to CLOSED state
   */ transitionToClosed() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "CLOSED",
            failureCount: 0,
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> CLOSED`);
    }
    /**
   * Transition to OPEN state
   */ transitionToOpen() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "OPEN",
            openedAt: new Date(),
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> OPEN (failures: ${this.state.failureCount})`);
    }
    /**
   * Transition to HALF_OPEN state
   */ transitionToHalfOpen() {
        const previousState = this.state.state;
        this.state = {
            ...this.state,
            state: "HALF_OPEN",
            successCount: 0,
            halfOpenCalls: 0
        };
        this.log(`State transition: ${previousState} -> HALF_OPEN`);
    }
    /**
   * Log message if logging is enabled
   */ log(message) {
        if (this.config.enableLogging) {
            console.log(`[CircuitBreaker:${this.exchangeId}] ${message}`);
        }
    }
}
// ==================== CIRCUIT BREAKER MANAGER ====================
/**
 * Manages circuit breaker instances per exchange
 * Singleton pattern for global access
 */ class CircuitBreakerManager {
    instances = new Map();
    defaultConfig = {};
    /**
   * Get or create circuit breaker for an exchange
   */ get(exchangeId, config) {
        const key = exchangeId;
        if (!this.instances.has(key)) {
            this.instances.set(key, new ExchangeCircuitBreaker(exchangeId, {
                ...this.defaultConfig,
                ...config
            }));
        }
        return this.instances.get(key);
    }
    /**
   * Get all circuit breaker instances
   */ getAll() {
        return new Map(this.instances);
    }
    /**
   * Get statistics for all circuit breakers
   */ getAllStats() {
        return Array.from(this.instances.values()).map((cb)=>cb.getStats());
    }
    /**
   * Set default configuration for new circuit breakers
   */ setDefaultConfig(config) {
        this.defaultConfig = config;
    }
    /**
   * Reset all circuit breakers
   */ resetAll() {
        this.instances.forEach((cb)=>cb.reset());
    }
    /**
   * Remove circuit breaker instance
   */ remove(exchangeId) {
        return this.instances.delete(exchangeId);
    }
    /**
   * Clear all instances
   */ clear() {
        this.instances.clear();
    }
}
const circuitBreakerManager = new CircuitBreakerManager();
class CircuitBreakerOpenError extends Error {
    exchangeId;
    state;
    stats;
    constructor(circuitBreaker){
        const stats = circuitBreaker.getStats();
        super(("TURBOPACK compile-time truthy", 1) ? `Open since: ${stats.openedAt.toISOString()}` : "TURBOPACK unreachable");
        this.name = "CircuitBreakerOpenError";
        this.exchangeId = stats.exchangeId;
        this.state = stats.state;
        this.stats = stats;
    }
}
}),
"[project]/src/lib/trading/core/clock.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
 */ // ==================== TYPES ====================
/**
 * Time event callback signature
 */ __turbopack_context__.s([
    "ClockFactory",
    ()=>ClockFactory,
    "InvalidTimeAdvanceError",
    ()=>InvalidTimeAdvanceError,
    "LiveClock",
    ()=>LiveClock,
    "TestClock",
    ()=>TestClock,
    "TimeEventLimitError",
    ()=>TimeEventLimitError,
    "formatNsAsISO",
    ()=>formatNsAsISO,
    "getTimestampNs",
    ()=>getTimestampNs,
    "msToNs",
    ()=>msToNs,
    "nsToMs",
    ()=>nsToMs,
    "nsToSec",
    ()=>nsToSec,
    "secToNs",
    ()=>secToNs
]);
class InvalidTimeAdvanceError extends Error {
    code = 'INVALID_TIME_ADVANCE';
    currentTimeNs;
    requestedTimeNs;
    constructor(currentTimeNs, requestedTimeNs){
        super(`Cannot go back in time: ${currentTimeNs}ns → ${requestedTimeNs}ns`);
        this.name = 'InvalidTimeAdvanceError';
        this.currentTimeNs = currentTimeNs;
        this.requestedTimeNs = requestedTimeNs;
    }
}
class TimeEventLimitError extends Error {
    code = 'TIME_EVENT_LIMIT_EXCEEDED';
    limit;
    constructor(limit){
        super(`Time event queue limit exceeded: ${limit}`);
        this.name = 'TimeEventLimitError';
        this.limit = limit;
    }
}
class LiveClock {
    enableTimeEvents;
    timeEvents = new Map();
    maxTimeEvents;
    eventIdCounter = 0;
    constructor(config){
        this.enableTimeEvents = config?.enableTimeEvents ?? false;
        this.maxTimeEvents = config?.maxTimeEvents ?? 1000;
    }
    /** 
   * Current time in nanoseconds using process.hrtime
   * 
   * Uses hrtime.bigint() for maximum precision and no overflow
   */ get timestampNs() {
        // hrtime returns [seconds, nanoseconds] relative to arbitrary epoch
        const [seconds, nanoseconds] = process.hrtime();
        // Convert to absolute nanoseconds since Unix epoch
        const msSinceEpoch = BigInt(Date.now());
        const nsWithinMs = BigInt(nanoseconds % 1_000_000);
        return msSinceEpoch * BigInt(1000000) + nsWithinMs;
    }
    /**
   * Current time in milliseconds
   */ get now() {
        return Date.now();
    }
    /**
   * Current time as Date
   */ get date() {
        return new Date();
    }
    /**
   * Always false for LiveClock
   */ get isTestClock() {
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
   */ registerTimeEvent(timestampNs, callback) {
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
            setImmediate(()=>callback(timestampNs));
            return eventId;
        }
        // Convert to milliseconds for setTimeout
        const delayMs = Number(delayNs / BigInt(1000000));
        // Boundary check: maximum setTimeout delay (~24.8 days)
        const MAX_TIMEOUT = 2147483647; // Max 32-bit signed int
        const actualDelay = Math.min(delayMs, MAX_TIMEOUT);
        const timeoutId = setTimeout(()=>{
            this.timeEvents.delete(eventId);
            callback(timestampNs);
        }, actualDelay);
        this.timeEvents.set(eventId, timeoutId);
        return eventId;
    }
    /**
   * Cancel a registered time event
   */ cancelTimeEvent(eventId) {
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
   */ dispose() {
        for (const timeoutId of this.timeEvents.values()){
            clearTimeout(timeoutId);
        }
        this.timeEvents.clear();
    }
}
class TestClock {
    _currentTimeNs;
    timeEvents = [];
    maxTimeEvents;
    eventIdCounter = 0;
    startTimestampNs;
    constructor(startTimeNs, config){
        // Default: current time if not specified
        this._currentTimeNs = startTimeNs ?? BigInt(Date.now()) * BigInt(1000000);
        this.startTimestampNs = this._currentTimeNs;
        this.maxTimeEvents = config?.maxTimeEvents ?? 10000;
    }
    /**
   * Current simulated time in nanoseconds
   */ get timestampNs() {
        return this._currentTimeNs;
    }
    /**
   * Current simulated time in milliseconds
   */ get now() {
        // Safe conversion: bigint to number (may lose precision for very large values)
        return Number(this._currentTimeNs / BigInt(1000000));
    }
    /**
   * Current time as Date
   */ get date() {
        return new Date(this.now);
    }
    /**
   * Always true for TestClock
   */ get isTestClock() {
        return true;
    }
    /**
   * Time elapsed since clock creation (in nanoseconds)
   */ get elapsedNs() {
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
   */ advanceTo(timestampNs) {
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
   */ advanceBy(deltaNs) {
        // Boundary check: negative delta
        if (deltaNs < 0n) {
            throw new InvalidTimeAdvanceError(this._currentTimeNs, this._currentTimeNs + deltaNs);
        }
        this.advanceTo(this._currentTimeNs + deltaNs);
    }
    /**
   * Advance time by milliseconds (convenience method)
   */ advanceMs(milliseconds) {
        this.advanceBy(BigInt(Math.floor(milliseconds)) * BigInt(1000000));
    }
    /**
   * Advance time by seconds (convenience method)
   */ advanceSec(seconds) {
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
   */ registerTimeEvent(timestampNs, callback) {
        if (this.timeEvents.length >= this.maxTimeEvents) {
            throw new TimeEventLimitError(this.maxTimeEvents);
        }
        const eventId = `test-${++this.eventIdCounter}`;
        const event = {
            id: eventId,
            timestampNs,
            callback,
            executed: false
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
   */ cancelTimeEvent(eventId) {
        const index = this.timeEvents.findIndex((e)=>e.id === eventId);
        if (index !== -1) {
            this.timeEvents.splice(index, 1);
            return true;
        }
        return false;
    }
    /**
   * Get pending time events count
   */ get pendingEventCount() {
        return this.timeEvents.filter((e)=>!e.executed).length;
    }
    /**
   * Reset clock to a new start time
   */ reset(startTimeNs) {
        this._currentTimeNs = startTimeNs ?? BigInt(Date.now()) * BigInt(1000000);
        this.timeEvents.length = 0;
        this.eventIdCounter = 0;
    }
    // ==================== PRIVATE METHODS ====================
    /**
   * Process time events between from and to timestamps
   */ processTimeEvents(fromNs, toNs) {
        // Find events in range [fromNs, toNs]
        for (const event of this.timeEvents){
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
        for(let i = this.timeEvents.length - 1; i >= 0; i--){
            if (this.timeEvents[i].executed) {
                this.timeEvents.splice(i, 1);
            }
        }
    }
    /**
   * Find insertion index for sorted insertion (binary search)
   */ findInsertIndex(timestampNs) {
        let left = 0;
        let right = this.timeEvents.length;
        while(left < right){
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
class ClockFactory {
    /**
   * Create a clock based on trading mode
   */ static create(isBacktest, startTimeNs) {
        if (isBacktest) {
            return new TestClock(startTimeNs);
        }
        return new LiveClock();
    }
    /**
   * Create a LiveClock
   */ static createLive() {
        return new LiveClock();
    }
    /**
   * Create a TestClock
   */ static createTest(startTimeNs) {
        return new TestClock(startTimeNs);
    }
    /**
   * Create a TestClock from millisecond timestamp
   */ static createTestFromMs(startTimeMs) {
        return new TestClock(BigInt(startTimeMs) * BigInt(1000000));
    }
    /**
   * Create a TestClock from Date
   */ static createTestFromDate(startDate) {
        return new TestClock(BigInt(startDate.getTime()) * BigInt(1000000));
    }
}
function msToNs(ms) {
    return BigInt(Math.floor(ms)) * BigInt(1000000);
}
function nsToMs(ns) {
    return Number(ns / BigInt(1000000));
}
function secToNs(sec) {
    return BigInt(Math.floor(sec * 1_000_000_000));
}
function nsToSec(ns) {
    return Number(ns) / 1_000_000_000;
}
function getTimestampNs() {
    return new LiveClock().timestampNs;
}
function formatNsAsISO(ns) {
    const ms = ns / BigInt(1000000);
    const date = new Date(Number(ms));
    return date.toISOString();
}
}),
"[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseExchangeClient",
    ()=>BaseExchangeClient,
    "RateLimiter",
    ()=>RateLimiter
]);
/**
 * Base Exchange Client
 * 
 * Provides common functionality for all exchange implementations:
 * - Rate limiting with request queues
 * - Request signing and authentication
 * - Error handling and retries
 * - Logging of all operations
 * - Support for LIVE, TESTNET, and DEMO trading modes
 * - Circuit breaker pattern to prevent flooding failing exchanges
 * - Clock abstraction for deterministic backtesting
 * 
 * TRADE-OFFS:
 * - Optional clock parameter allows backward compatibility
 * - Default LiveClock used when no clock provided
 * - Clock is read-only after construction for thread safety
 * 
 * BOUNDARY CONDITIONS:
 * - Clock must be provided for backtesting scenarios
 * - Timestamps are always in milliseconds for API compatibility
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/types.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/exchange-circuit-breaker.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$core$2f$clock$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading/core/clock.ts [app-route] (ecmascript)");
;
;
;
;
;
class RateLimiter {
    requests = [];
    config;
    exchangeId;
    constructor(exchangeId){
        this.exchangeId = exchangeId;
        this.config = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["EXCHANGE_RATE_LIMITS"][exchangeId];
    }
    /**
   * Check if we can make a request, wait if necessary
   */ async acquire(cost = 1, isOrder = false) {
        const now = Date.now();
        const limit = isOrder && this.config.orders ? this.config.orders : this.config.general;
        // Clean old entries
        this.requests = this.requests.filter((r)=>now - r.timestamp < limit.windowMs);
        // Calculate current usage
        const currentUsage = this.requests.reduce((sum, r)=>sum + r.cost, 0);
        // Check if we need to wait
        if (currentUsage + cost > limit.maxRequests) {
            const oldestRequest = this.requests[0];
            const waitTime = oldestRequest ? oldestRequest.timestamp + limit.windowMs - now : limit.windowMs;
            if (waitTime > 0) {
                console.log(`[RateLimit] ${this.exchangeId} waiting ${waitTime}ms`);
                await this.sleep(waitTime);
            }
        }
        // Record this request
        this.requests.push({
            timestamp: Date.now(),
            cost
        });
    }
    sleep(ms) {
        return new Promise((resolve)=>setTimeout(resolve, ms));
    }
    /**
   * Get current rate limit status
   */ getStatus() {
        const now = Date.now();
        this.requests = this.requests.filter((r)=>now - r.timestamp < this.config.general.windowMs);
        const used = this.requests.reduce((sum, r)=>sum + r.cost, 0);
        const oldestRequest = this.requests[0];
        const resetIn = oldestRequest ? Math.max(0, oldestRequest.timestamp + this.config.general.windowMs - now) : 0;
        return {
            used,
            limit: this.config.general.maxRequests,
            resetIn
        };
    }
}
class BaseExchangeClient {
    exchangeId;
    credentials;
    marketType;
    testnet;
    tradingMode;
    rateLimiter;
    /** Circuit breaker instance for this exchange */ circuitBreaker;
    /** 
   * Clock abstraction for deterministic time operations
   * - LiveClock: Real-time for production/live trading
   * - TestClock: Controlled time for backtesting
   */ _clock;
    constructor(exchangeId, credentials, marketType = "futures", testnet = false, tradingMode, circuitBreakerConfig, clock){
        this.exchangeId = exchangeId;
        this.credentials = credentials;
        this.marketType = marketType;
        this.testnet = testnet;
        // Determine trading mode
        if (tradingMode) {
            this.tradingMode = tradingMode;
        } else if (testnet) {
            this.tradingMode = "TESTNET";
        } else {
            this.tradingMode = "LIVE";
        }
        this.rateLimiter = new RateLimiter(exchangeId);
        // Initialize circuit breaker from manager or create new instance
        this.circuitBreaker = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["circuitBreakerManager"].get(exchangeId, circuitBreakerConfig);
        // Initialize clock - use provided clock or default to LiveClock
        // For backtesting, pass a TestClock instance
        this._clock = clock ?? new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2f$core$2f$clock$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["LiveClock"]();
        // Validate credentials
        this.validateCredentials();
    }
    /**
   * Get the clock instance for time operations
   * 
   * Use this instead of Date.now() for:
   * - Timestamp generation for API requests
   * - Order creation timestamps
   * - Any time-dependent operations that need to be deterministic in backtesting
   */ get clock() {
        return this._clock;
    }
    /**
   * Get current timestamp in milliseconds
   * 
   * Convenience method for clock.now()
   * Use this instead of Date.now() for deterministic backtesting
   */ getTimestamp() {
        return this._clock.now;
    }
    /**
   * Get current timestamp in nanoseconds
   * 
   * For high-precision timing requirements
   */ getTimestampNs() {
        return this._clock.timestampNs;
    }
    // ==================== EARN / SAVINGS METHODS ====================
    /**
   * Check if exchange supports Earn/Savings products
   * Default: false (override in subclass if supported)
   */ supportsEarn() {
        return false;
    }
    /**
   * Get available earn products for subscription
   * Default implementation throws error - override in subclass
   */ async getEarnProducts(asset, type) {
        throw new Error(`Earn products not supported on ${this.exchangeId}`);
    }
    /**
   * Get user's active earn positions
   * Default implementation throws error - override in subclass
   */ async getEarnPositions(asset) {
        throw new Error(`Earn positions not supported on ${this.exchangeId}`);
    }
    /**
   * Subscribe to an earn product
   * Default implementation throws error - override in subclass
   */ async subscribeEarn(params) {
        throw new Error(`Earn subscription not supported on ${this.exchangeId}`);
    }
    /**
   * Redeem from an earn position
   * Default implementation throws error - override in subclass
   */ async redeemEarn(params) {
        throw new Error(`Earn redemption not supported on ${this.exchangeId}`);
    }
    /**
   * Get earn transaction history
   * Default implementation returns empty array
   */ async getEarnHistory(limit) {
        return [];
    }
    // ==================== COPY TRADING METHODS ====================
    /**
   * Get Lead/Master Trader status for the authenticated account
   * Default implementation returns inactive status
   */ async getLeadTraderStatus() {
        return {
            isLeadTrader: false
        };
    }
    /**
   * Get list of top traders for copy trading (public data)
   * Default implementation returns empty array
   */ async getCopyTraderList(limit, sortBy) {
        return [];
    }
    /**
   * Get statistics for a specific trader
   * Default implementation throws error
   */ async getCopyTraderStats(traderId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get current positions of a master trader
   * Default implementation returns empty array
   */ async getCopyTraderPositions(traderId) {
        return [];
    }
    /**
   * Get trade history of a master trader
   * Default implementation returns empty array
   */ async getCopyTraderTradeHistory(traderId, limit, startTime) {
        return [];
    }
    /**
   * Subscribe to copy a trader (as follower)
   * Default implementation throws error
   */ async copyTraderSubscribe(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Unsubscribe from a trader (as follower)
   * Default implementation throws error
   */ async copyTraderUnsubscribe(traderId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get follower's copy trading settings
   * Default implementation returns empty array
   */ async getCopyFollowerSettings(traderId) {
        return [];
    }
    /**
   * Update follower's copy trading settings
   * Default implementation throws error
   */ async updateCopyFollowerSettings(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get list of followers (for master trader)
   * Default implementation returns empty array
   */ async getCopyFollowers(limit) {
        return [];
    }
    /**
   * Remove a follower (as master trader)
   * Default implementation throws error
   */ async removeCopyFollower(followerId) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Get profit summary for master trader
   * Default implementation returns empty array
   */ async getCopyTraderProfitSummary(startDate, endDate) {
        return [];
    }
    /**
   * Get symbols available for copy trading
   * Default implementation returns empty array
   */ async getCopyTradingSymbols() {
        return [];
    }
    /**
   * Close position (for master trader, broadcasts to followers)
   * Default implementation throws error
   */ async copyClosePosition(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    /**
   * Modify TP/SL for position (for master trader)
   * Default implementation throws error
   */ async copyModifyTpsl(params) {
        throw new Error(`Copy trading not supported on ${this.exchangeId}`);
    }
    // ==================== MASTER TRADER METHODS ====================
    /**
   * Apply to become a Master/Lead Trader
   * Default implementation throws error
   */ async applyAsMasterTrader(application) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get Master Trader settings
   * Default implementation returns null
   */ async getMasterTraderSettings() {
        return null;
    }
    /**
   * Update Master Trader settings
   * Default implementation throws error
   */ async updateMasterTraderSettings(settings) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get list of followers (for Master Trader)
   * Default implementation returns empty array
   */ async getMasterFollowers(limit) {
        return [];
    }
    /**
   * Remove a follower (for Master Trader)
   * Default implementation throws error
   */ async removeMasterFollower(followerId) {
        throw new Error(`Master trader not supported on ${this.exchangeId}`);
    }
    /**
   * Get profit summary (for Master Trader)
   * Default implementation returns empty array
   */ async getMasterProfitSummary(startDate, endDate) {
        return [];
    }
    /**
   * Get Master Trader positions with follower info
   * Default implementation returns empty array
   */ async getMasterPositions() {
        return [];
    }
    // ==================== COMMON METHODS ====================
    validateCredentials() {
        if (!this.credentials.apiKey || !this.credentials.apiSecret) {
            throw new Error(`${this.exchangeId}: API Key and Secret are required`);
        }
    }
    /**
   * Get base URL based on market type and trading mode
   * Override in subclass for exchange-specific URLs
   */ getBaseUrl() {
        // Override in subclasses
        return "";
    }
    /**
   * Get additional headers for demo mode
   * Override in subclass for exchange-specific headers
   */ getDemoHeaders() {
        return {};
    }
    /**
   * Get trading mode
   */ getTradingMode() {
        return this.tradingMode;
    }
    /**
   * Set trading mode
   */ setTradingMode(mode) {
        this.tradingMode = mode;
        if (mode === "TESTNET") {
            this.testnet = true;
        }
    }
    async rateLimit(cost = 1, isOrder = false) {
        await this.rateLimiter.acquire(cost, isOrder);
    }
    // ==================== HTTP METHODS ====================
    /**
   * Make an HTTP request to the exchange API
   * 
   * This method implements:
   * 1. Circuit breaker check - blocks requests if exchange is failing
   * 2. Rate limiting - prevents exceeding API rate limits
   * 3. Retry logic - retries retriable errors with exponential backoff
   * 4. Request logging - logs all requests for audit trail
   * 
   * @throws CircuitBreakerOpenError if circuit breaker is open
   */ async request(method, endpoint, params = {}, isSigned = true, isOrder = false) {
        // Check circuit breaker before making request
        if (!this.circuitBreaker.canExecute()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$exchange$2d$circuit$2d$breaker$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CircuitBreakerOpenError"](this.circuitBreaker);
        }
        const startTime = Date.now();
        let lastError = null;
        const maxRetries = 3;
        for(let attempt = 1; attempt <= maxRetries; attempt++){
            try {
                await this.rateLimit(1, isOrder);
                const url = new URL(endpoint, this.getBaseUrl());
                let body;
                const headers = {
                    "Content-Type": "application/json",
                    ...this.getDemoHeaders()
                };
                if (method === "GET" && Object.keys(params).length > 0) {
                    Object.entries(params).forEach(([key, value])=>{
                        if (value !== undefined && value !== null) {
                            url.searchParams.append(key, String(value));
                        }
                    });
                }
                if (isSigned) {
                    const signedHeaders = this.signRequest(method, url.pathname + url.search, params);
                    Object.assign(headers, signedHeaders);
                }
                if (method !== "GET" && Object.keys(params).length > 0) {
                    body = JSON.stringify(params);
                }
                const response = await fetch(url.toString(), {
                    method,
                    headers,
                    body
                });
                const data = await response.json();
                const duration = Date.now() - startTime;
                // Log the request
                await this.logRequest({
                    operation: isOrder ? "create_order" : "api_call",
                    params: {
                        method,
                        endpoint,
                        ...params
                    },
                    result: response.ok ? "success" : "failure",
                    response: response.ok ? data : undefined,
                    error: response.ok ? undefined : JSON.stringify(data),
                    duration
                });
                if (!response.ok) {
                    const error = this.parseError(data);
                    // Record failure in circuit breaker
                    this.circuitBreaker.recordFailure();
                    throw error;
                }
                // Record success in circuit breaker
                this.circuitBreaker.recordSuccess();
                return {
                    data,
                    headers: response.headers
                };
            } catch (error) {
                lastError = error instanceof Error ? error : new Error(String(error));
                // Record failure in circuit breaker for network/connection errors
                if (this.isNetworkError(lastError)) {
                    this.circuitBreaker.recordFailure();
                }
                // Check if error is retriable
                if (this.isRetriable(lastError) && attempt < maxRetries) {
                    const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
                    console.log(`[Exchange] ${this.exchangeId} retry ${attempt}/${maxRetries} after ${delay}ms`);
                    await new Promise((r)=>setTimeout(r, delay));
                    continue;
                }
                throw lastError;
            }
        }
        // All retries failed
        throw lastError;
    }
    /**
   * Check if an error is a network/connection error
   */ isNetworkError(error) {
        const message = error.message.toLowerCase();
        return message.includes("econnrefused") || message.includes("enotfound") || message.includes("etimedout") || message.includes("network") || message.includes("socket hang up") || message.includes("fetch failed");
    }
    // ==================== SIGNING ====================
    signRequest(method, path, params) {
        // Default HMAC-SHA256 signing (used by most exchanges)
        // Override in subclasses for exchange-specific signing
        const timestamp = Date.now();
        const queryString = Object.entries(params).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        const message = method === "GET" ? `${path}?${queryString}` : JSON.stringify(params);
        const signature = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(message).digest("hex");
        return {
            "X-MBX-APIKEY": this.credentials.apiKey,
            "X-MBX-SIGNATURE": signature,
            "X-MBX-TIMESTAMP": String(timestamp)
        };
    }
    // ==================== ERROR HANDLING ====================
    parseError(response) {
        const error = response;
        const code = String(error.code || "UNKNOWN");
        const message = error.msg || error.message || "Unknown error";
        return {
            exchange: this.exchangeId,
            code,
            message,
            timestamp: new Date(),
            retriable: this.isRetriableByCode(code)
        };
    }
    isRetriable(error) {
        const message = error.message.toLowerCase();
        return message.includes("rate limit") || message.includes("timeout") || message.includes("econnrefused") || message.includes("503") || message.includes("502") || message.includes("500");
    }
    isRetriableByCode(code) {
        const retriableCodes = [
            "429",
            "500",
            "502",
            "503",
            "504",
            "ETIMEDOUT",
            "10002"
        ];
        return retriableCodes.includes(code);
    }
    // ==================== LOGGING ====================
    async logRequest(log) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].systemLog.create({
                data: {
                    level: log.result === "success" ? "INFO" : "WARNING",
                    category: "TRADE",
                    message: `[${this.exchangeId.toUpperCase()}] ${log.operation || "api_call"}: ${log.result}`,
                    details: JSON.stringify({
                        exchange: this.exchangeId,
                        marketType: this.marketType,
                        tradingMode: this.tradingMode,
                        testnet: this.testnet,
                        ...log
                    })
                }
            });
        } catch (error) {
            console.error("Failed to log request:", error);
        }
    }
    // ==================== UTILITY METHODS ====================
    getSymbolFormatted(symbol) {
        // Override in subclasses for exchange-specific formatting
        return symbol.toUpperCase();
    }
    getSideFormatted(side) {
        return side.toUpperCase();
    }
    getRateLimitStatus() {
        return this.rateLimiter.getStatus();
    }
    getExchangeInfo() {
        return {
            id: this.exchangeId,
            marketType: this.marketType,
            testnet: this.testnet,
            tradingMode: this.tradingMode
        };
    }
    /**
   * Check if current mode is demo
   */ isDemo() {
        return this.tradingMode === "DEMO";
    }
    /**
   * Check if current mode is testnet
   */ isTestnet() {
        return this.tradingMode === "TESTNET" || this.testnet;
    }
    // ==================== CIRCUIT BREAKER METHODS ====================
    /**
   * Get circuit breaker state
   */ getCircuitBreakerState() {
        return this.circuitBreaker.getState();
    }
    /**
   * Get circuit breaker statistics
   */ getCircuitBreakerStats() {
        return this.circuitBreaker.getStats();
    }
    /**
   * Force open the circuit breaker (stop all requests)
   */ forceCircuitBreakerOpen() {
        this.circuitBreaker.forceOpen();
    }
    /**
   * Force close the circuit breaker (allow all requests)
   */ forceCircuitBreakerClose() {
        this.circuitBreaker.forceClose();
    }
    /**
   * Reset circuit breaker
   */ resetCircuitBreaker() {
        this.circuitBreaker.reset();
    }
    // ==================== ORPHANED ORDER DETECTION ====================
    /**
   * Detect orphaned orders - orders that exist locally but not on exchange
   * 
   * Orphaned orders can occur when:
   * - Network issues cause local state to be out of sync
   * - Exchange API returns incomplete data
   * - System crashes before state is updated
   * 
   * @param localOrders - Orders from local database/state
   * @param symbols - Symbols to check (optional, checks all if not provided)
   * @returns Orphaned orders that need reconciliation
   */ async detectOrphanedOrders(localOrders, symbols) {
        const result = {
            orphaned: [],
            confirmed: [],
            errors: [],
            timestamp: new Date()
        };
        try {
            // Get all open orders from exchange
            const symbolsToCheck = symbols || [
                ...new Set(localOrders.map((o)=>o.symbol))
            ];
            for (const symbol of symbolsToCheck){
                try {
                    const exchangeOrders = await this.getOpenOrders(symbol);
                    const exchangeOrderIds = new Set(exchangeOrders.map((o)=>o.id));
                    // Find local orders not on exchange
                    for (const localOrder of localOrders.filter((o)=>o.symbol === symbol)){
                        // Only check orders that should be open
                        if (![
                            'open',
                            'pending',
                            'partial'
                        ].includes(localOrder.status.toLowerCase())) {
                            continue;
                        }
                        if (!exchangeOrderIds.has(localOrder.orderId)) {
                            result.orphaned.push({
                                localId: localOrder.id,
                                orderId: localOrder.orderId,
                                symbol: localOrder.symbol,
                                reason: 'NOT_FOUND_ON_EXCHANGE',
                                detectedAt: new Date()
                            });
                        } else {
                            result.confirmed.push({
                                localId: localOrder.id,
                                orderId: localOrder.orderId,
                                symbol: localOrder.symbol
                            });
                        }
                    }
                } catch (error) {
                    result.errors.push({
                        symbol,
                        error: error instanceof Error ? error.message : 'Unknown error'
                    });
                }
            }
            console.log(`[BaseClient] Orphan detection: ${result.orphaned.length} orphaned, ${result.confirmed.length} confirmed, ${result.errors.length} errors`);
        } catch (error) {
            console.error('[BaseClient] Error detecting orphaned orders:', error);
            result.errors.push({
                symbol: 'ALL',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
        return result;
    }
    /**
   * Reconcile orphaned orders with exchange state
   * 
   * @param orphanedOrders - List of orphaned orders to reconcile
   * @param reconciliationStrategy - How to handle orphaned orders
   * @returns Reconciliation result
   */ async reconcileOrphanedOrders(orphanedOrders, reconciliationStrategy = 'CHECK_HISTORY') {
        const result = {
            reconciled: [],
            failed: [],
            strategy: reconciliationStrategy
        };
        for (const orphan of orphanedOrders){
            try {
                let finalStatus = 'CANCELLED'; // Default assumption
                let filledQuantity = 0;
                let avgPrice = 0;
                if (reconciliationStrategy === 'CHECK_HISTORY') {
                    // Try to find order in history to determine actual final state
                    try {
                        const history = await this.getOrderHistory(orphan.symbol, 100);
                        const historicalOrder = history.find((o)=>o.id === orphan.orderId);
                        if (historicalOrder) {
                            finalStatus = historicalOrder.status.toUpperCase();
                            filledQuantity = historicalOrder.filledQuantity;
                            avgPrice = historicalOrder.avgPrice;
                        }
                    } catch (historyError) {
                        console.warn(`[BaseClient] Could not fetch history for ${orphan.orderId}:`, historyError);
                    }
                }
                result.reconciled.push({
                    localId: orphan.localId,
                    orderId: orphan.orderId,
                    symbol: orphan.symbol,
                    finalStatus,
                    filledQuantity,
                    avgPrice,
                    reconciledAt: new Date()
                });
                console.log(`[BaseClient] Reconciled order ${orphan.orderId} as ${finalStatus}`);
            } catch (error) {
                result.failed.push({
                    localId: orphan.localId,
                    orderId: orphan.orderId,
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        }
        return result;
    }
    /**
   * Schedule periodic orphan detection
   * 
   * @param intervalMs - Interval in milliseconds (default: 5 minutes)
   * @param localOrdersProvider - Function to get local orders
   * @param onOrphaned - Callback when orphaned orders are detected
   * @returns Cleanup function to stop periodic checks
   */ scheduleOrphanDetection(intervalMs, localOrdersProvider, onOrphaned) {
        const interval = setInterval(async ()=>{
            try {
                const localOrders = await localOrdersProvider();
                const result = await this.detectOrphanedOrders(localOrders);
                if (result.orphaned.length > 0 && onOrphaned) {
                    await onOrphaned(result);
                }
            } catch (error) {
                console.error('[BaseClient] Periodic orphan detection error:', error);
            }
        }, intervalMs);
        console.log(`[BaseClient] Scheduled orphan detection every ${intervalMs}ms`);
        return ()=>{
            clearInterval(interval);
            console.log('[BaseClient] Stopped periodic orphan detection');
        };
    }
}
;
}),
"[project]/src/lib/exchange/binance-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BinanceClient",
    ()=>BinanceClient
]);
/**
 * Binance Exchange Client
 * 
 * Supports:
 * - Spot Trading (api.binance.com)
 * - USDT-M Futures (fapi.binance.com)
 * - Coin-M Inverse (dapi.binance.com)
 * - Testnet for all markets
 * 
 * Testnet Details:
 * - Futures: testnet.binancefuture.com (15,000 USDT initial balance)
 * - Spot: testnet.binance.vision
 * - Requires separate registration on testnet
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
;
;
class BinanceClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    recvWindow = 5000;
    constructor(credentials, marketType = "futures", testnet = false, tradingMode, clock){
        super("binance", credentials, marketType, testnet, tradingMode, undefined, clock);
    }
    // ==================== SIGNING ====================
    async signedRequest(method, endpoint, params = {}, isOrder = false) {
        const timestamp = this.getTimestamp();
        const allParams = {
            ...params,
            timestamp,
            recvWindow: this.recvWindow
        };
        const queryString = Object.entries(allParams).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        const signature = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(queryString).digest("hex");
        const signedParams = {
            ...allParams,
            signature
        };
        const url = new URL(endpoint, this.getBaseUrl());
        if (method === "GET") {
            Object.entries(signedParams).forEach(([key, value])=>{
                url.searchParams.append(key, String(value));
            });
        }
        await this.rateLimit(1, isOrder);
        const response = await fetch(url.toString(), {
            method,
            headers: {
                "X-MBX-APIKEY": this.credentials.apiKey,
                "Content-Type": "application/json"
            },
            body: method !== "GET" ? JSON.stringify(signedParams) : undefined
        });
        const data = await response.json();
        // Check for rate limit in headers (important for testnet)
        const usedWeight = response.headers.get("X-MBX-USED-WEIGHT-1M");
        if (usedWeight && parseInt(usedWeight) > 1000) {
            console.warn(`[Binance] Rate limit usage: ${usedWeight}/1200`);
        }
        if (!response.ok) {
            throw this.parseError(data);
        }
        return data;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = "/api/v3/account";
        } else if (this.marketType === "futures") {
            endpoint = "/fapi/v2/account";
        } else {
            endpoint = "/dapi/v2/account";
        }
        const data = await this.signedRequest("GET", endpoint);
        const balances = [];
        if (this.marketType === "spot" && data.balances) {
            for (const b of data.balances){
                const total = parseFloat(b.free) + parseFloat(b.locked);
                if (total > 0) {
                    balances.push({
                        currency: b.asset,
                        total,
                        available: parseFloat(b.free),
                        frozen: parseFloat(b.locked),
                        isDemo: this.isTestnet()
                    });
                }
            }
        } else if (data.assets) {
            for (const a of data.assets){
                const total = parseFloat(a.walletBalance);
                if (total > 0) {
                    balances.push({
                        currency: a.asset,
                        total,
                        available: parseFloat(a.availableBalance),
                        frozen: total - parseFloat(a.availableBalance),
                        isDemo: this.isTestnet()
                    });
                }
            }
        }
        return {
            exchange: "binance",
            balances,
            totalEquity: parseFloat(data.totalWalletBalance || "0"),
            availableMargin: parseFloat(data.totalAvailableBalance || "0"),
            marginUsed: 0,
            unrealizedPnl: parseFloat(data.totalUnrealizedProfit || "0"),
            isDemo: this.isTestnet()
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            let endpoint;
            const orderParams = {
                symbol: params.symbol,
                side: params.side.toUpperCase(),
                type: params.type.toUpperCase(),
                quantity: params.quantity
            };
            if (this.marketType === "spot") {
                endpoint = "/api/v3/order";
                if (params.type === "limit") {
                    orderParams.timeInForce = params.timeInForce || "GTC";
                    orderParams.price = params.price;
                }
            } else {
                endpoint = this.marketType === "futures" ? "/fapi/v1/order" : "/dapi/v1/order";
                if (params.positionSide && params.positionSide !== "both") {
                    orderParams.positionSide = params.positionSide.toUpperCase();
                }
                if (params.reduceOnly) {
                    orderParams.reduceOnly = true;
                }
                // Stop orders
                if (params.type === "stop_market" || params.type === "stop_limit") {
                    orderParams.stopPrice = params.stopPrice;
                }
            }
            if (params.clientOrderId) {
                orderParams.newClientOrderId = params.clientOrderId;
            }
            if (params.price && params.type !== "market") {
                orderParams.price = params.price;
            }
            const data = await this.signedRequest("POST", endpoint, orderParams, true);
            return {
                success: true,
                order: {
                    id: String(data.orderId),
                    clientOrderId: data.clientOrderId,
                    exchange: "binance",
                    symbol: data.symbol,
                    side: data.side.toLowerCase(),
                    type: data.type.toLowerCase(),
                    status: this.parseOrderStatus(data.status),
                    price: parseFloat(data.price) || parseFloat(data.avgPrice || "0"),
                    averagePrice: parseFloat(data.avgPrice || "0"),
                    quantity: parseFloat(data.origQty),
                    filledQuantity: parseFloat(data.executedQty),
                    remainingQuantity: parseFloat(data.origQty) - parseFloat(data.executedQty),
                    createdAt: new Date(),
                    updatedAt: new Date(data.updateTime),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    async cancelOrder(params) {
        try {
            let endpoint;
            const cancelParams = {
                symbol: params.symbol
            };
            if (this.marketType === "spot") {
                endpoint = "/api/v3/order";
            } else {
                endpoint = this.marketType === "futures" ? "/fapi/v1/order" : "/dapi/v1/order";
            }
            if (params.orderId) {
                cancelParams.orderId = params.orderId;
            }
            if (params.clientOrderId) {
                cancelParams.origClientOrderId = params.clientOrderId;
            }
            const data = await this.signedRequest("DELETE", endpoint, cancelParams);
            return {
                success: true,
                order: {
                    id: String(data.orderId),
                    exchange: "binance",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Positions are not available for spot trading");
        }
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.marketType === "spot") {
            return [];
        }
        const endpoint = this.marketType === "futures" ? "/fapi/v2/positionRisk" : "/dapi/v2/positionRisk";
        const data = await this.signedRequest("GET", endpoint);
        return data.filter((p)=>parseFloat(p.positionAmt) !== 0).map((p)=>({
                id: `${p.symbol}-${p.positionSide}`,
                exchange: "binance",
                symbol: p.symbol,
                side: p.positionSide.toLowerCase(),
                quantity: Math.abs(parseFloat(p.positionAmt)),
                entryPrice: parseFloat(p.entryPrice),
                markPrice: parseFloat(p.markPrice),
                unrealizedPnl: parseFloat(p.unRealizedProfit),
                realizedPnl: 0,
                leverage: parseInt(p.leverage),
                marginMode: p.marginType.toLowerCase() === "isolated" ? "isolated" : "cross",
                margin: parseFloat(p.positionInitialMargin),
                liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                createdAt: new Date(),
                updatedAt: new Date(p.updateTime)
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "sell" : "buy";
        const quantity = params.quantity || position.quantity;
        return this.createOrder({
            symbol: params.symbol,
            side: closeSide,
            type: "market",
            quantity,
            positionSide: position.side,
            reduceOnly: true
        });
    }
    async setLeverage(params) {
        if (this.marketType === "spot") {
            throw new Error("Leverage is not available for spot trading");
        }
        const endpoint = this.marketType === "futures" ? "/fapi/v1/leverage" : "/dapi/v1/leverage";
        await this.signedRequest("POST", endpoint, {
            symbol: params.symbol,
            leverage: params.leverage
        });
        // Set margin mode if specified
        if (params.marginMode) {
            const marginEndpoint = this.marketType === "futures" ? "/fapi/v1/marginType" : "/dapi/v1/marginType";
            try {
                await this.signedRequest("POST", marginEndpoint, {
                    symbol: params.symbol,
                    marginType: params.marginMode === "isolated" ? "ISOLATED" : "CROSSED"
                });
            } catch  {
            // Ignore if already set
            }
        }
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== POSITION MODE ====================
    /**
   * Get current position mode (One-Way or Hedge)
   */ async getPositionMode() {
        const endpoint = this.marketType === "futures" ? "/fapi/v1/positionSide/dual" : "/dapi/v1/positionSide/dual";
        const data = await this.signedRequest("GET", endpoint);
        return data;
    }
    /**
   * Set position mode
   */ async setPositionMode(hedgeMode) {
        const endpoint = this.marketType === "futures" ? "/fapi/v1/positionSide/dual" : "/dapi/v1/positionSide/dual";
        await this.signedRequest("POST", endpoint, {
            dualSidePosition: hedgeMode
        });
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = `/api/v3/ticker/24hr?symbol=${symbol}`;
        } else if (this.marketType === "futures") {
            endpoint = `/fapi/v1/ticker/24hr?symbol=${symbol}`;
        } else {
            endpoint = `/dapi/v1/ticker/24hr?symbol=${symbol}`;
        }
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        return {
            symbol: data.symbol,
            exchange: "binance",
            bid: parseFloat(data.bidPrice),
            ask: parseFloat(data.askPrice),
            last: parseFloat(data.lastPrice),
            high24h: parseFloat(data.highPrice),
            low24h: parseFloat(data.lowPrice),
            volume24h: parseFloat(data.volume),
            change24h: parseFloat(data.priceChange),
            changePercent24h: parseFloat(data.priceChangePercent),
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        if (this.marketType !== "futures") {
            throw new Error("Funding rate is only available for futures");
        }
        const response = await fetch(`${this.getBaseUrl()}/fapi/v1/premiumIndex?symbol=${symbol}`);
        const data = await response.json();
        return {
            symbol: data.symbol,
            exchange: "binance",
            rate: parseFloat(data.lastFundingRate),
            nextFundingTime: new Date(data.nextFundingTime),
            markPrice: parseFloat(data.markPrice),
            indexPrice: parseFloat(data.indexPrice),
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = `/api/v3/depth?symbol=${symbol}&limit=${depth}`;
        } else if (this.marketType === "futures") {
            endpoint = `/fapi/v1/depth?symbol=${symbol}&limit=${depth}`;
        } else {
            endpoint = `/dapi/v1/depth?symbol=${symbol}&limit=${depth}`;
        }
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        const bids = (data.bids || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        const asks = (data.asks || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        return {
            symbol,
            exchange: "binance",
            bids: bids.sort((a, b)=>b.price - a.price),
            asks: asks.sort((a, b)=>a.price - b.price),
            timestamp: new Date()
        };
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            const endpoint = this.marketType === "spot" ? "/api/v3/ping" : this.marketType === "futures" ? "/fapi/v1/ping" : "/dapi/v1/ping";
            const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
            const data = await response.json();
            if (data) {
                // Test API key
                await this.getAccountInfo();
                return {
                    success: true,
                    message: this.isTestnet() ? "Testnet connection successful" : "Connection successful"
                };
            }
            return {
                success: false,
                message: "Invalid response"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== HELPERS ====================
    parseOrderStatus(status) {
        const statusMap = {
            NEW: "open",
            PARTIALLY_FILLED: "partial",
            FILLED: "filled",
            CANCELED: "cancelled",
            EXPIRED: "expired",
            REJECTED: "rejected"
        };
        return statusMap[status] || "open";
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        if (this.marketType !== "futures") {
            // Temporarily switch to futures
            const originalMarketType = this.marketType;
            this.marketType = "futures";
            try {
                const positions = await this.getPositions();
                return positions.filter((p)=>p.quantity > 0).map((p)=>({
                        symbol: p.symbol,
                        direction: p.side === "long" ? "LONG" : "SHORT",
                        size: p.quantity,
                        entryPrice: p.entryPrice,
                        markPrice: p.markPrice,
                        unrealizedPnl: p.unrealizedPnl,
                        leverage: p.leverage,
                        marginMode: p.marginMode ? p.marginMode.toUpperCase() : undefined,
                        liquidationPrice: p.liquidationPrice,
                        updatedAt: p.updatedAt
                    }));
            } finally{
                this.marketType = originalMarketType;
            }
        }
        const positions = await this.getPositions();
        return positions.filter((p)=>p.quantity > 0).map((p)=>({
                symbol: p.symbol,
                direction: p.side === "long" ? "LONG" : "SHORT",
                size: p.quantity,
                entryPrice: p.entryPrice,
                markPrice: p.markPrice,
                unrealizedPnl: p.unrealizedPnl,
                leverage: p.leverage,
                marginMode: p.marginMode ? p.marginMode.toUpperCase() : undefined,
                liquidationPrice: p.liquidationPrice,
                updatedAt: p.updatedAt
            }));
    }
    async getSpotPositions() {
        // For spot, we get balances and treat non-zero balances as "positions"
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            if (balance.total > 0 && balance.currency !== "USDT" && !balance.currency.startsWith("LD")) {
                // Get current price (approximate - in production you'd want to fetch actual prices)
                const symbol = `${balance.currency}USDT`;
                try {
                    const ticker = await this.getTicker(symbol);
                    const currentValue = balance.total * ticker.last;
                    positions.push({
                        symbol,
                        direction: "LONG",
                        size: balance.total,
                        entryPrice: 0,
                        markPrice: ticker.last,
                        unrealizedPnl: 0,
                        leverage: 1,
                        updatedAt: new Date()
                    });
                } catch  {
                // Skip if we can't get price
                }
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        const endpoint = this.marketType === "spot" ? `/api/v3/ticker/24hr?symbol=${symbol}` : this.marketType === "futures" ? `/fapi/v1/premiumIndex?symbol=${symbol}` : `/dapi/v1/premiumIndex?symbol=${symbol}`;
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Failed to get mark price: ${JSON.stringify(data)}`);
        }
        return {
            symbol,
            exchange: "binance",
            markPrice: parseFloat(data.markPrice || data.lastPrice || "0"),
            indexPrice: parseFloat(data.indexPrice || "0"),
            estimatedSettlePrice: data.estimatedSettlePrice ? parseFloat(data.estimatedSettlePrice) : undefined,
            timestamp: new Date(data.time || data.closeTime || Date.now())
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const endpoint = this.marketType === "spot" ? "/api/v3/openOrders" : this.marketType === "futures" ? "/fapi/v1/openOrders" : "/dapi/v1/openOrders";
        const params = {};
        if (symbol) params.symbol = symbol;
        const data = await this.signedRequest("GET", endpoint, params);
        return data.map((o)=>({
                id: String(o.orderId),
                clientOrderId: o.clientOrderId,
                exchange: "binance",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty),
                fee: 0,
                feeCurrency: "",
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.isTestnet()
            }));
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const endpoint = this.marketType === "spot" ? "/api/v3/allOrders" : this.marketType === "futures" ? "/fapi/v1/allOrders" : "/dapi/v1/allOrders";
        const params = {
            limit
        };
        if (symbol) params.symbol = symbol;
        if (startTime) params.startTime = startTime.getTime();
        if (endTime) params.endTime = endTime.getTime();
        // Binance requires symbol for spot orders
        if (this.marketType === "spot" && !symbol) {
            // Return empty for spot without symbol - Binance limitation
            return [];
        }
        const data = await this.signedRequest("GET", endpoint, params);
        return data.map((o)=>({
                id: String(o.orderId),
                clientOrderId: o.clientOrderId,
                exchange: "binance",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty),
                fee: parseFloat(o.commission || "0"),
                feeCurrency: o.commissionAsset || "USDT",
                realizedPnl: o.realizedProfit ? parseFloat(o.realizedProfit) : undefined,
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.isTestnet()
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // Binance doesn't have a direct balance history API
        // We can use /sapi/v1/asset/getFundingAsset or /sapi/v1/capital/deposit/hisrec
        // For now, return empty as this requires special permissions
        // Alternative: Use income history for futures
        if (this.marketType === "futures") {
            try {
                const data = await this.signedRequest("GET", "/fapi/v1/income", {
                    limit: params?.limit || 100,
                    startTime: params?.startTime?.getTime(),
                    endTime: params?.endTime?.getTime()
                });
                return data.map((item, index)=>({
                        id: `binance-income-${index}`,
                        exchange: "binance",
                        accountId: "",
                        currency: item.asset,
                        changeType: this.mapIncomeTypeToChangeType(item.type),
                        amount: parseFloat(item.income),
                        balanceBefore: 0,
                        balanceAfter: 0,
                        relatedId: item.tranId ? String(item.tranId) : undefined,
                        relatedType: item.type.includes("REALIZED_PNL") ? "TRADE" : "FUNDING",
                        timestamp: new Date(item.time),
                        description: item.info || item.type
                    }));
            } catch  {
                return [];
            }
        }
        return [];
    }
    mapIncomeTypeToChangeType(type) {
        switch(type){
            case "TRANSFER":
                return "TRANSFER";
            case "WELCOME_BONUS":
            case "REALIZED_PNL":
                return "TRADE";
            case "FUNDING_FEE":
                return "FUNDING";
            case "COMMISSION":
            case "COMMISSION_REBATE":
                return "FEE";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        const endpoint = this.marketType === "futures" ? `/fapi/v1/openInterest?symbol=${symbol}` : `/dapi/v1/openInterest?symbol=${symbol}`;
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Failed to get open interest: ${JSON.stringify(data)}`);
        }
        // Get current price for USD calculation
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        const openInterest = parseFloat(data.openInterest);
        return {
            symbol,
            exchange: "binance",
            openInterest,
            openInterestUsd: price > 0 ? openInterest * price : undefined,
            timestamp: new Date(data.time),
            price
        };
    }
    // ==================== EARN / SAVINGS ====================
    /**
   * Binance supports Simple Earn (Flexible + Locked)
   */ supportsEarn() {
        return true;
    }
    /**
   * Get available earn products
   */ async getEarnProducts(asset, type) {
        const products = [];
        // Fetch flexible products
        if (!type || type === "FLEXIBLE") {
            try {
                const flexibleData = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/list", {
                    asset,
                    size: 100
                });
                if (flexibleData.rows) {
                    for (const row of flexibleData.rows){
                        products.push({
                            productId: row.productId,
                            exchange: "binance",
                            type: "FLEXIBLE",
                            asset: row.asset,
                            apy: parseFloat(row.apy),
                            minAmount: parseFloat(row.minPurchaseAmount),
                            maxAmount: row.maxPurchaseAmount ? parseFloat(row.maxPurchaseAmount) : undefined,
                            remainingQuota: row.remainingQuota ? parseFloat(row.remainingQuota) : undefined,
                            status: this.mapEarnStatus(row.status),
                            timestamp: new Date()
                        });
                    }
                }
            } catch (error) {
                console.error("[Binance] Error fetching flexible products:", error);
            }
        }
        // Fetch locked products
        if (!type || type === "LOCKED") {
            try {
                const lockedData = await this.signedRequest("GET", "/sapi/v1/simple-earn/locked/list", {
                    asset,
                    size: 100
                });
                if (lockedData.rows) {
                    for (const row of lockedData.rows){
                        products.push({
                            productId: row.projectId,
                            exchange: "binance",
                            type: "LOCKED",
                            asset: row.asset,
                            apy: parseFloat(row.apy),
                            minAmount: parseFloat(row.minPurchaseAmount),
                            maxAmount: row.maxPurchaseAmount ? parseFloat(row.maxPurchaseAmount) : undefined,
                            remainingQuota: row.remainingQuota ? parseFloat(row.remainingQuota) : undefined,
                            lockDuration: row.duration,
                            status: this.mapEarnStatus(row.status),
                            timestamp: new Date()
                        });
                    }
                }
            } catch (error) {
                console.error("[Binance] Error fetching locked products:", error);
            }
        }
        return {
            exchange: "binance",
            products,
            hasMore: false,
            timestamp: new Date()
        };
    }
    /**
   * Get user's active earn positions
   */ async getEarnPositions(asset) {
        const positions = [];
        let totalFlexible = 0;
        let totalLocked = 0;
        // Fetch flexible positions
        try {
            const flexibleData = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/position", {
                asset,
                size: 100
            });
            if (flexibleData.rows) {
                for (const row of flexibleData.rows){
                    const principal = parseFloat(row.amount);
                    const pendingInterest = parseFloat(row.totalAmount) - principal;
                    positions.push({
                        positionId: row.positionId,
                        exchange: "binance",
                        productId: row.productId,
                        type: "FLEXIBLE",
                        asset: row.asset,
                        principal,
                        pendingInterest,
                        totalInterest: parseFloat(row.totalInterest),
                        totalValue: parseFloat(row.totalAmount),
                        apy: parseFloat(row.apy),
                        subscribeTime: new Date(row.subscribeTime),
                        canRedeem: row.status === "PURCHASE_SUCCESS",
                        timestamp: new Date()
                    });
                    totalFlexible += parseFloat(row.totalAmount);
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching flexible positions:", error);
        }
        // Fetch locked positions
        try {
            const lockedData = await this.signedRequest("GET", "/sapi/v1/simple-earn/locked/position", {
                asset,
                size: 100
            });
            if (lockedData.rows) {
                for (const row of lockedData.rows){
                    const principal = parseFloat(row.amount);
                    positions.push({
                        positionId: row.positionId,
                        exchange: "binance",
                        productId: row.projectId,
                        type: "LOCKED",
                        asset: row.asset,
                        principal,
                        pendingInterest: 0,
                        totalInterest: parseFloat(row.totalInterest),
                        totalValue: principal + parseFloat(row.totalInterest),
                        apy: parseFloat(row.apy),
                        subscribeTime: new Date(row.subscribeTime),
                        maturityTime: row.maturityTime ? new Date(row.maturityTime) : undefined,
                        lockDuration: row.duration,
                        canRedeem: row.status === "MATURITY",
                        autoRenew: row.autoRenew,
                        timestamp: new Date()
                    });
                    totalLocked += principal + parseFloat(row.totalInterest);
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching locked positions:", error);
        }
        const totalPrincipal = positions.reduce((sum, p)=>sum + p.principal, 0);
        const totalPendingInterest = positions.reduce((sum, p)=>sum + p.pendingInterest, 0);
        const totalInterestEarned = positions.reduce((sum, p)=>sum + p.totalInterest, 0);
        return {
            exchange: "binance",
            totalPrincipal,
            totalPendingInterest,
            totalInterestEarned,
            totalValue: totalPrincipal + totalPendingInterest + totalInterestEarned,
            totalFlexible,
            totalLocked,
            positionCount: positions.length,
            positions,
            timestamp: new Date()
        };
    }
    /**
   * Subscribe to earn product
   */ async subscribeEarn(params) {
        try {
            const endpoint = params.type === "FLEXIBLE" ? "/sapi/v1/simple-earn/flexible/subscribe" : "/sapi/v1/simple-earn/locked/subscribe";
            const requestParams = {
                amount: params.amount
            };
            if (params.type === "FLEXIBLE") {
                requestParams.productId = params.productId;
            } else {
                requestParams.projectId = params.productId;
                if (params.autoRenew !== undefined) {
                    requestParams.autoRenew = params.autoRenew;
                }
            }
            const data = await this.signedRequest("POST", endpoint, requestParams);
            return {
                success: true,
                transactionId: data.purchaseId
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    /**
   * Redeem from earn position
   */ async redeemEarn(params) {
        try {
            const endpoint = params.type === "FLEXIBLE" ? "/sapi/v1/simple-earn/flexible/redeem" : "/sapi/v1/simple-earn/locked/redeem";
            const requestParams = {
                positionId: params.positionId
            };
            if (params.amount) {
                requestParams.amount = params.amount;
            }
            if (params.earlyRedemption && params.type === "LOCKED") {
                requestParams.destAccount = "SPOT";
            }
            const data = await this.signedRequest("POST", endpoint, requestParams);
            return {
                success: true,
                transactionId: data.redemptionId
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    /**
   * Get earn history
   */ async getEarnHistory(limit = 100) {
        const history = [];
        // Fetch flexible history
        try {
            const data = await this.signedRequest("GET", "/sapi/v1/simple-earn/flexible/history/subscriptionRecord", {
                size: limit
            });
            if (data.rows) {
                for (const row of data.rows){
                    history.push({
                        id: row.id,
                        exchange: "binance",
                        productId: row.productId,
                        asset: row.asset,
                        type: "FLEXIBLE",
                        operation: this.mapHistoryOperation(row.type),
                        amount: parseFloat(row.amount),
                        timestamp: new Date(row.time),
                        status: this.mapHistoryStatus(row.status)
                    });
                }
            }
        } catch (error) {
            console.error("[Binance] Error fetching flexible history:", error);
        }
        return history.sort((a, b)=>b.timestamp.getTime() - a.timestamp.getTime()).slice(0, limit);
    }
    mapEarnStatus(status) {
        const statusMap = {
            PURCHASE_SUCCESS: "SUBSCRIBABLE",
            SUBSCRIBABLE: "SUBSCRIBABLE",
            UNSUBSCRIBABLE: "UNSUBSCRIBABLE",
            SOLD_OUT: "SOLD_OUT",
            PAUSED: "PAUSED"
        };
        return statusMap[status] || "UNSUBSCRIBABLE";
    }
    mapHistoryOperation(type) {
        const opMap = {
            SUBSCRIPTION: "SUBSCRIBE",
            REDEMPTION: "REDEEM",
            INTEREST: "INTEREST_CREDIT",
            AUTO_RENEW: "AUTO_RENEW"
        };
        return opMap[type] || "SUBSCRIBE";
    }
    mapHistoryStatus(status) {
        const statusMap = {
            PENDING: "PENDING",
            SUCCESS: "SUCCESS",
            FAILED: "FAILED",
            CONFIRMED: "SUCCESS"
        };
        return statusMap[status] || "PENDING";
    }
    // ==================== BASE URL ====================
    getBaseUrl() {
        if (this.testnet) {
            return this.marketType === "spot" ? "https://testnet.binance.vision" : "https://testnet.binancefuture.com";
        }
        switch(this.marketType){
            case "spot":
                return "https://api.binance.com";
            case "futures":
                return "https://fapi.binance.com";
            case "inverse":
                return "https://dapi.binance.com";
        }
    }
}
}),
"[project]/src/lib/exchange/bybit-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BybitClient",
    ()=>BybitClient
]);
/**
 * Bybit Exchange Client
 * 
 * Supports:
 * - Spot Trading
 * - USDT-M Futures (Linear)
 * - Inverse Futures
 * - Testnet: api-testnet.bybit.com
 * 
 * Uses V5 API (unified for all markets)
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
;
;
class BybitClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    category;
    constructor(credentials, marketType = "futures", testnet = false, tradingMode, clock){
        super("bybit", credentials, marketType, testnet, tradingMode, undefined, clock);
        // Determine category for V5 API
        if (marketType === "spot") {
            this.category = "spot";
        } else if (marketType === "futures") {
            this.category = "linear";
        } else {
            this.category = "inverse";
        }
    }
    generateSignature(timestamp, apiKey, recvWindow, queryString) {
        const message = timestamp + apiKey + recvWindow + (queryString || "");
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(message).digest("hex");
    }
    async signedRequest(method, endpoint, params = {}, isOrder = false) {
        await this.rateLimit(1, isOrder);
        const timestamp = this.getTimestamp().toString();
        const recvWindow = 10000; // Increased for testnet time sync issues
        let queryString = "";
        let body;
        if (method === "GET" && Object.keys(params).length > 0) {
            queryString = Object.entries(params).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        } else if (method !== "GET") {
            body = JSON.stringify(params);
            queryString = JSON.stringify(params);
        }
        const signature = this.generateSignature(timestamp, this.credentials.apiKey, recvWindow, queryString);
        const url = new URL(endpoint, this.getBaseUrl());
        if (method === "GET" && queryString) {
            url.search = queryString;
        }
        const headers = {
            "X-BAPI-API-KEY": this.credentials.apiKey,
            "X-BAPI-TIMESTAMP": timestamp,
            "X-BAPI-SIGN": signature,
            "X-BAPI-RECV-WINDOW": String(recvWindow),
            "Content-Type": "application/json"
        };
        const response = await fetch(url.toString(), {
            method,
            headers,
            body
        });
        const data = await response.json();
        if (data.retCode !== 0) {
            // Special handling for timestamp issues
            if (data.retCode === 10002) {
                console.warn("[Bybit] Timestamp expired, consider syncing server time");
            }
            throw {
                exchange: "bybit",
                code: String(data.retCode),
                message: data.retMsg,
                timestamp: new Date(),
                retriable: data.retCode === 10002 || data.retCode === 429
            };
        }
        return data.result;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        const data = await this.signedRequest("GET", "/v5/account/wallet-balance", {
            accountType: this.category === "spot" ? "UNIFIED" : "UNIFIED"
        });
        const account = data.list?.[0];
        const balances = (account?.coin || []).filter((c)=>parseFloat(c.walletBalance) > 0).map((c)=>({
                currency: c.coin,
                total: parseFloat(c.walletBalance),
                available: parseFloat(c.availableToWithdraw),
                frozen: parseFloat(c.locked),
                usdValue: parseFloat(c.equity),
                isDemo: this.isTestnet()
            }));
        return {
            exchange: "bybit",
            balances,
            totalEquity: parseFloat(account?.totalEquity || "0"),
            availableMargin: parseFloat(account?.totalAvailableBalance || "0"),
            marginUsed: parseFloat(account?.totalInitialMargin || "0"),
            unrealizedPnl: 0,
            isDemo: this.isTestnet()
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            const orderParams = {
                category: this.category,
                symbol: params.symbol,
                side: params.side.toUpperCase(),
                orderType: params.type === "market" ? "Market" : "Limit",
                qty: String(params.quantity),
                timeInForce: params.timeInForce || "GTC"
            };
            // For futures
            if (this.category !== "spot") {
                if (params.positionSide && params.positionSide !== "both") {
                    orderParams.positionIdx = params.positionSide === "long" ? 1 : 2;
                }
                if (params.reduceOnly) {
                    orderParams.reduceOnly = true;
                }
                if (params.leverage) {
                    // Set leverage first
                    await this.setLeverage({
                        symbol: params.symbol,
                        leverage: params.leverage
                    });
                }
            }
            if (params.price && params.type !== "market") {
                orderParams.price = String(params.price);
            }
            if (params.stopPrice) {
                orderParams.triggerPrice = String(params.stopPrice);
                orderParams.triggerDirection = params.side === "buy" ? 1 : 2;
            }
            if (params.clientOrderId) {
                orderParams.orderLinkId = params.clientOrderId;
            }
            const data = await this.signedRequest("POST", "/v5/order/create", orderParams, true);
            return {
                success: true,
                order: {
                    id: data.orderId,
                    clientOrderId: data.orderLinkId,
                    exchange: "bybit",
                    symbol: params.symbol,
                    side: params.side,
                    type: params.type,
                    status: "open",
                    price: params.price || 0,
                    quantity: params.quantity,
                    filledQuantity: 0,
                    remainingQuantity: params.quantity,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            const err = error;
            return {
                success: false,
                error: err.message || "Unknown error",
                errorCode: err.code
            };
        }
    }
    async cancelOrder(params) {
        try {
            const cancelParams = {
                category: this.category,
                symbol: params.symbol
            };
            if (params.orderId) {
                cancelParams.orderId = params.orderId;
            }
            if (params.clientOrderId) {
                cancelParams.orderLinkId = params.clientOrderId;
            }
            await this.signedRequest("POST", "/v5/order/cancel", cancelParams, true);
            return {
                success: true,
                order: {
                    id: params.orderId || "",
                    exchange: "bybit",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isTestnet()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.category === "spot") {
            return [];
        }
        const data = await this.signedRequest("GET", "/v5/position/list", {
            category: this.category,
            settleCoin: "USDT"
        });
        return (data.list || []).filter((p)=>parseFloat(p.size) !== 0).map((p)=>({
                id: p.symbol,
                exchange: "bybit",
                symbol: p.symbol,
                side: p.side.toLowerCase(),
                quantity: parseFloat(p.size),
                entryPrice: parseFloat(p.avgPrice),
                markPrice: parseFloat(p.markPrice),
                unrealizedPnl: parseFloat(p.unrealisedPnl),
                realizedPnl: 0,
                leverage: parseInt(p.leverage),
                marginMode: "cross",
                margin: parseFloat(p.positionIM),
                liquidationPrice: parseFloat(p.liqPrice) || undefined,
                stopLoss: parseFloat(p.stopLoss) || undefined,
                takeProfit: parseFloat(p.takeProfit) || undefined,
                createdAt: new Date(parseInt(p.createdTime)),
                updatedAt: new Date(parseInt(p.updatedTime))
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "sell" : "buy";
        return this.createOrder({
            symbol: params.symbol,
            side: closeSide,
            type: "market",
            quantity: params.quantity || position.quantity,
            positionSide: position.side,
            reduceOnly: true
        });
    }
    // ==================== LEVERAGE ====================
    async setLeverage(params) {
        if (this.category === "spot") {
            throw new Error("Leverage not available for spot trading");
        }
        await this.signedRequest("POST", "/v5/position/set-leverage", {
            category: this.category,
            symbol: params.symbol,
            buyLeverage: String(params.leverage),
            sellLeverage: String(params.leverage)
        });
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        const response = await fetch(`${this.getBaseUrl()}/v5/market/tickers?category=${this.category}&symbol=${symbol}`);
        const data = await response.json();
        if (data.retCode !== 0 || !data.result.list?.[0]) {
            throw new Error(`Ticker not found for ${symbol}`);
        }
        const ticker = data.result.list[0];
        return {
            symbol,
            exchange: "bybit",
            bid: parseFloat(ticker.bid1Price),
            ask: parseFloat(ticker.ask1Price),
            last: parseFloat(ticker.lastPrice),
            high24h: parseFloat(ticker.highPrice24h),
            low24h: parseFloat(ticker.lowPrice24h),
            volume24h: parseFloat(ticker.volume24h),
            change24h: parseFloat(ticker.price24hPcnt) * parseFloat(ticker.lastPrice),
            changePercent24h: parseFloat(ticker.price24hPcnt) * 100,
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        const response = await fetch(`${this.getBaseUrl()}/v5/market/funding/history?category=linear&symbol=${symbol}&limit=1`);
        const data = await response.json();
        const funding = data.result.list?.[0];
        return {
            symbol,
            exchange: "bybit",
            rate: funding ? parseFloat(funding.fundingRate) : 0,
            nextFundingTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
            markPrice: 0,
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        const response = await fetch(`${this.getBaseUrl()}/v5/market/orderbook?category=${this.category}&symbol=${symbol}&limit=${Math.min(depth, 200)}`);
        const data = await response.json();
        if (data.retCode !== 0) {
            throw new Error(`Bybit orderbook error: ${data.retCode}`);
        }
        const bids = (data.result?.b || []).map(([price, size])=>({
                price: parseFloat(price),
                quantity: parseFloat(size)
            }));
        const asks = (data.result?.a || []).map(([price, size])=>({
                price: parseFloat(price),
                quantity: parseFloat(size)
            }));
        return {
            symbol,
            exchange: "bybit",
            bids: bids.sort((a, b)=>b.price - a.price),
            asks: asks.sort((a, b)=>a.price - b.price),
            timestamp: new Date()
        };
    }
    // ==================== SERVER TIME SYNC ====================
    async getServerTime() {
        const response = await fetch(`${this.getBaseUrl()}/v5/market/time`);
        const data = await response.json();
        return parseInt(data.result.timeSecond) * 1000;
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            await this.getAccountInfo();
            return {
                success: true,
                message: this.isTestnet() ? "Testnet connection successful" : "Connection successful"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        const positions = await this.getPositions();
        return positions.map((p)=>({
                symbol: p.symbol,
                direction: p.side === "long" ? "LONG" : "SHORT",
                size: p.quantity,
                entryPrice: p.entryPrice,
                markPrice: p.markPrice,
                unrealizedPnl: p.unrealizedPnl,
                leverage: p.leverage,
                marginMode: p.marginMode === "isolated" ? "ISOLATED" : "CROSS",
                liquidationPrice: p.liquidationPrice,
                updatedAt: p.updatedAt
            }));
    }
    async getSpotPositions() {
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            if (balance.total > 0 && balance.currency !== "USDT") {
                positions.push({
                    symbol: `${balance.currency}USDT`,
                    direction: "LONG",
                    size: balance.total,
                    entryPrice: 0,
                    markPrice: balance.usdValue ? balance.usdValue / balance.total : 0,
                    unrealizedPnl: 0,
                    leverage: 1,
                    updatedAt: new Date()
                });
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        const response = await fetch(`${this.getBaseUrl()}/v5/market/tickers?category=${this.category}&symbol=${symbol}`);
        const data = await response.json();
        if (data.retCode !== 0 || !data.result.list?.[0]) {
            throw new Error(`Failed to get mark price for ${symbol}`);
        }
        const ticker = data.result.list[0];
        return {
            symbol,
            exchange: "bybit",
            markPrice: parseFloat(ticker.markPrice || ticker.lastPrice || "0"),
            indexPrice: parseFloat(ticker.indexPrice || "0"),
            fundingRate: ticker.fundingRate ? parseFloat(ticker.fundingRate) : undefined,
            nextFundingTime: ticker.nextFundingTime ? new Date(parseInt(ticker.nextFundingTime)) : undefined,
            timestamp: new Date()
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const params = {
            category: this.category,
            settleCoin: "USDT"
        };
        if (symbol) params.symbol = symbol;
        const data = await this.signedRequest("GET", "/v5/order/realtime", params);
        return (data.list || []).map((o)=>({
                id: o.orderId,
                clientOrderId: o.orderLinkId,
                exchange: "bybit",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.orderType.toLowerCase(),
                status: this.parseOrderStatus(o.orderStatus),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.qty),
                filledQuantity: parseFloat(o.cumExecQty || "0"),
                remainingQuantity: parseFloat(o.qty) - parseFloat(o.cumExecQty || "0"),
                fee: 0,
                feeCurrency: "USDT",
                createdAt: new Date(parseInt(o.createdTime)),
                updatedAt: new Date(parseInt(o.updatedTime)),
                stopPrice: o.triggerPrice ? parseFloat(o.triggerPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionIdx === 1 ? "long" : o.positionIdx === 2 ? "short" : undefined,
                takeProfitPrice: o.takeProfit ? parseFloat(o.takeProfit) : undefined,
                stopLossPrice: o.stopLoss ? parseFloat(o.stopLoss) : undefined,
                isDemo: this.isTestnet()
            }));
    }
    parseOrderStatus(status) {
        const statusMap = {
            "New": "open",
            "PartiallyFilled": "partial",
            "Filled": "filled",
            "Cancelled": "cancelled",
            "Rejected": "rejected",
            "Deactivated": "expired"
        };
        return statusMap[status] || "open";
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const params = {
            category: this.category,
            limit
        };
        if (symbol) params.symbol = symbol;
        if (startTime) params.startTime = startTime.getTime();
        if (endTime) params.endTime = endTime.getTime();
        const data = await this.signedRequest("GET", "/v5/order/history", params);
        return (data.list || []).map((o)=>({
                id: o.orderId,
                clientOrderId: o.orderLinkId,
                exchange: "bybit",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.orderType.toLowerCase(),
                status: this.parseOrderStatus(o.orderStatus),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.qty),
                filledQuantity: parseFloat(o.cumExecQty || "0"),
                remainingQuantity: parseFloat(o.qty) - parseFloat(o.cumExecQty || "0"),
                fee: parseFloat(o.cumExecFee || "0"),
                feeCurrency: o.feeCurrency || "USDT",
                realizedPnl: o.closedPnl ? parseFloat(o.closedPnl) : undefined,
                createdAt: new Date(parseInt(o.createdTime)),
                updatedAt: new Date(parseInt(o.updatedTime)),
                stopPrice: o.triggerPrice ? parseFloat(o.triggerPrice) : undefined,
                timeInForce: o.timeInForce,
                reduceOnly: o.reduceOnly,
                positionSide: o.positionIdx === 1 ? "long" : o.positionIdx === 2 ? "short" : undefined,
                isDemo: this.isTestnet()
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // Bybit provides transaction history via /v5/account/transaction-logs
        try {
            const requestParams = {
                accountType: "UNIFIED",
                limit: params?.limit || 50
            };
            if (params?.currency) requestParams.coin = params.currency;
            if (params?.startTime) requestParams.startTime = params.startTime.getTime();
            if (params?.endTime) requestParams.endTime = params.endTime.getTime();
            const data = await this.signedRequest("GET", "/v5/account/transaction-logs", requestParams);
            return (data.list || []).map((item)=>({
                    id: item.id,
                    exchange: "bybit",
                    accountId: "",
                    currency: item.coin,
                    changeType: this.mapTransactionTypeToChangeType(item.type),
                    amount: parseFloat(item.amount),
                    balanceBefore: 0,
                    balanceAfter: item.walletBalance ? parseFloat(item.walletBalance) : 0,
                    timestamp: new Date(parseInt(item.transactionTime)),
                    description: item.info || item.type
                }));
        } catch  {
            return [];
        }
    }
    mapTransactionTypeToChangeType(type) {
        switch(type){
            case "TRANSFER_IN":
            case "TRANSFER_OUT":
                return "TRANSFER";
            case "TRADE":
                return "TRADE";
            case "FUNDING":
                return "FUNDING";
            case "FEE":
                return "FEE";
            case "LIQUIDATION":
                return "LIQUIDATION";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        const response = await fetch(`${this.getBaseUrl()}/v5/market/open-interest?category=${this.category}&symbol=${symbol}&intervalTime=5min`);
        const data = await response.json();
        if (data.retCode !== 0) {
            throw new Error(`Failed to get open interest for ${symbol}: ${data.retMsg || data.retCode}`);
        }
        // Get the most recent data point (first in the list)
        const latestOi = data.result.list?.[0];
        if (!latestOi) {
            throw new Error(`No open interest data available for ${symbol}`);
        }
        const openInterest = parseFloat(latestOi.openInterest);
        // Get current price for USD calculation
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        return {
            symbol,
            exchange: "bybit",
            openInterest,
            openInterestUsd: price > 0 ? openInterest * price : undefined,
            timestamp: new Date(parseInt(latestOi.timestamp)),
            price
        };
    }
}
}),
"[project]/src/lib/exchange/okx-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OKXClient",
    ()=>OKXClient
]);
/**
 * OKX Exchange Client
 * 
 * Supports:
 * - Spot Trading
 * - USDT-M Futures (Swap)
 * - Inverse Futures
 * - Demo Trading: Same endpoints with x-simulated-trading header
 * 
 * Uses V5 API
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
;
;
class OKXClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    instType;
    constructor(credentials, marketType = "futures", testnet = false, tradingMode, clock){
        super("okx", credentials, marketType, testnet, tradingMode, undefined, clock);
        // Determine instrument type
        if (marketType === "spot") {
            this.instType = "SPOT";
        } else if (marketType === "futures") {
            this.instType = "SWAP";
        } else {
            this.instType = "FUTURES";
        }
    }
    generateSignature(timestamp, method, path, body) {
        const message = timestamp + method + path + (body || "");
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(message).digest("base64");
    }
    getHeaders(method, path, body) {
        const timestamp = new Date(this.getTimestamp()).toISOString();
        const signature = this.generateSignature(timestamp, method, path, body);
        const headers = {
            "OK-ACCESS-KEY": this.credentials.apiKey,
            "OK-ACCESS-SIGN": signature,
            "OK-ACCESS-TIMESTAMP": timestamp,
            "OK-ACCESS-PASSPHRASE": this.credentials.passphrase || "",
            "Content-Type": "application/json"
        };
        // Add demo trading header if in demo mode
        if (this.tradingMode === "DEMO") {
            headers["x-simulated-trading"] = "1";
        }
        return headers;
    }
    async signedRequest(method, path, params = {}, isOrder = false) {
        await this.rateLimit(1, isOrder);
        let fullPath = path;
        let body;
        if (method === "GET" && Object.keys(params).length > 0) {
            const queryString = Object.entries(params).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
            fullPath = `${path}?${queryString}`;
        } else if (method !== "GET") {
            body = JSON.stringify(params);
        }
        const headers = this.getHeaders(method, fullPath, body);
        const response = await fetch(`${this.getBaseUrl()}${fullPath}`, {
            method,
            headers,
            body
        });
        const data = await response.json();
        if (data.code !== "0") {
            throw {
                exchange: "okx",
                code: data.code,
                message: data.msg,
                timestamp: new Date(),
                retriable: data.code === "50011" || data.code === "50014"
            };
        }
        return data.data;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        const data = await this.signedRequest("GET", "/api/v5/account/balance");
        const account = data?.[0];
        const balances = (account?.details || []).filter((d)=>parseFloat(d.cashBal) > 0 || parseFloat(d.frozenBal) > 0).map((d)=>({
                currency: d.ccy,
                total: parseFloat(d.cashBal),
                available: parseFloat(d.availBal),
                frozen: parseFloat(d.frozenBal),
                usdValue: parseFloat(d.eqUsd),
                isDemo: this.isDemo()
            }));
        return {
            exchange: "okx",
            balances,
            totalEquity: parseFloat(account?.totalEq || "0"),
            availableMargin: balances.reduce((s, b)=>s + b.available, 0),
            marginUsed: balances.reduce((s, b)=>s + b.frozen, 0),
            unrealizedPnl: 0,
            isDemo: this.isDemo()
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            // Convert symbol format: BTCUSDT -> BTC-USDT-SWAP
            let instId = params.symbol;
            if (this.marketType === "futures" && !instId.includes("-")) {
                instId = params.symbol.replace("USDT", "-USDT-SWAP");
            } else if (this.marketType === "spot" && !instId.includes("-")) {
                instId = params.symbol.replace("USDT", "-USDT");
            }
            const orderParams = {
                instId,
                tdMode: params.marginMode === "isolated" ? "isolated" : "cross",
                side: params.side === "buy" ? "buy" : "sell",
                ordType: params.type === "market" ? "market" : "limit",
                sz: String(params.quantity)
            };
            // Position side for futures
            if (this.marketType !== "spot" && params.positionSide) {
                orderParams.posSide = params.positionSide === "long" ? "long" : "short";
            }
            if (params.price && params.type !== "market") {
                orderParams.px = String(params.price);
            }
            if (params.stopPrice) {
                orderParams.triggerPx = String(params.stopPrice);
                orderParams.ordType = params.type === "stop_limit" ? "trigger" : "market";
            }
            if (params.clientOrderId) {
                orderParams.clOrdId = params.clientOrderId;
            }
            if (params.reduceOnly) {
                orderParams.reduceOnly = true;
            }
            const data = await this.signedRequest("POST", "/api/v5/trade/order", orderParams, true);
            return {
                success: true,
                order: {
                    id: data.ordId,
                    clientOrderId: data.clOrdId,
                    exchange: "okx",
                    symbol: params.symbol,
                    side: params.side,
                    type: params.type,
                    status: "open",
                    price: params.price || 0,
                    quantity: params.quantity,
                    filledQuantity: 0,
                    remainingQuantity: params.quantity,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isDemo()
                }
            };
        } catch (error) {
            const err = error;
            return {
                success: false,
                error: err.message || "Unknown error",
                errorCode: err.code
            };
        }
    }
    async cancelOrder(params) {
        try {
            // Convert symbol format
            let instId = params.symbol;
            if (this.marketType === "futures" && !instId.includes("-")) {
                instId = params.symbol.replace("USDT", "-USDT-SWAP");
            }
            const cancelParams = {
                instId
            };
            if (params.orderId) {
                cancelParams.ordId = params.orderId;
            }
            if (params.clientOrderId) {
                cancelParams.clOrdId = params.clientOrderId;
            }
            await this.signedRequest("POST", "/api/v5/trade/cancel-order", cancelParams, true);
            return {
                success: true,
                order: {
                    id: params.orderId || "",
                    exchange: "okx",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.isDemo()
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.marketType === "spot") {
            return [];
        }
        const data = await this.signedRequest("GET", "/api/v5/account/positions", {
            instType: this.instType
        });
        return (data || []).filter((p)=>parseFloat(p.pos) !== 0).map((p)=>({
                id: p.instId,
                exchange: "okx",
                symbol: p.instId,
                side: p.posSide.toLowerCase(),
                quantity: Math.abs(parseFloat(p.pos)),
                entryPrice: parseFloat(p.avgPx),
                markPrice: parseFloat(p.markPx),
                unrealizedPnl: parseFloat(p.upl),
                realizedPnl: 0,
                leverage: parseInt(p.lever),
                marginMode: "cross",
                margin: parseFloat(p.margin),
                liquidationPrice: parseFloat(p.liqPx) || undefined,
                stopLoss: parseFloat(p.slTriggerPx) || undefined,
                takeProfit: parseFloat(p.tpTriggerPx) || undefined,
                createdAt: new Date(parseInt(p.cTime)),
                updatedAt: new Date(parseInt(p.uTime))
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "sell" : "buy";
        return this.createOrder({
            symbol: params.symbol,
            side: closeSide,
            type: "market",
            quantity: params.quantity || position.quantity,
            positionSide: position.side,
            reduceOnly: true
        });
    }
    // ==================== LEVERAGE ====================
    async setLeverage(params) {
        // Convert symbol format
        let instId = params.symbol;
        if (!instId.includes("-")) {
            instId = params.symbol.replace("USDT", "-USDT-SWAP");
        }
        await this.signedRequest("POST", "/api/v5/account/set-leverage", {
            instId,
            lever: String(params.leverage),
            mgnMode: params.marginMode === "isolated" ? "isolated" : "cross"
        });
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        // Convert symbol format
        let instId = symbol;
        if (this.marketType === "futures" && !instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT-SWAP");
        } else if (this.marketType === "spot" && !instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT");
        }
        const response = await fetch(`${this.getBaseUrl()}/api/v5/market/tickers?instType=${this.instType}`);
        const data = await response.json();
        const ticker = data.data?.find((t)=>t.instId === instId);
        if (!ticker) {
            throw new Error(`Ticker not found for ${symbol}`);
        }
        const openPrice = parseFloat(ticker.open24h);
        const lastPrice = parseFloat(ticker.last);
        return {
            symbol,
            exchange: "okx",
            bid: parseFloat(ticker.bidPx),
            ask: parseFloat(ticker.askPx),
            last: lastPrice,
            high24h: parseFloat(ticker.high24h),
            low24h: parseFloat(ticker.low24h),
            volume24h: parseFloat(ticker.vol24h),
            change24h: lastPrice - openPrice,
            changePercent24h: openPrice > 0 ? (lastPrice - openPrice) / openPrice * 100 : 0,
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        // Convert symbol format
        let instId = symbol;
        if (!instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT-SWAP");
        }
        const response = await fetch(`${this.getBaseUrl()}/api/v5/public/funding-rate?instId=${instId}`);
        const data = await response.json();
        if (data.code !== "0") {
            throw new Error("Failed to fetch funding rate");
        }
        return {
            symbol,
            exchange: "okx",
            rate: parseFloat(data.data.fundingRate),
            nextFundingTime: new Date(parseInt(data.data.fundingTime)),
            markPrice: 0,
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        const instType = this.marketType === "spot" ? "SPOT" : "SWAP";
        const response = await fetch(`${this.getBaseUrl()}/api/v5/market/books?instType=${instType}&instId=${symbol}&sz=${depth}`);
        const data = await response.json();
        const bids = (data.data?.[0]?.bids || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        const asks = (data.data?.[0]?.asks || []).map(([price, qty])=>({
                price: parseFloat(price),
                quantity: parseFloat(qty)
            }));
        return {
            symbol,
            exchange: "okx",
            bids: bids.sort((a, b)=>b.price - a.price),
            asks: asks.sort((a, b)=>a.price - b.price),
            timestamp: new Date()
        };
    }
    // ==================== ACCOUNT CONFIG ====================
    async getAccountConfig() {
        const data = await this.signedRequest("GET", "/api/v5/account/config");
        return data;
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            await this.getAccountInfo();
            return {
                success: true,
                message: this.isDemo() ? "Demo connection successful (x-simulated-trading: 1)" : "Connection successful"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        // Temporarily switch to futures if needed
        const originalMarketType = this.marketType;
        if (this.marketType === "spot") {
            this.marketType = "futures";
            this.instType = "SWAP";
        }
        try {
            const data = await this.signedRequest("GET", "/api/v5/account/positions", {
                instType: "SWAP"
            });
            return (data || []).filter((p)=>parseFloat(p.pos) !== 0).map((p)=>({
                    symbol: p.instId,
                    direction: p.posSide.toLowerCase() === "long" ? "LONG" : "SHORT",
                    size: Math.abs(parseFloat(p.pos)),
                    entryPrice: parseFloat(p.avgPx),
                    markPrice: parseFloat(p.markPx),
                    unrealizedPnl: parseFloat(p.upl),
                    leverage: parseInt(p.lever),
                    marginMode: p.mgnMode?.toUpperCase(),
                    liquidationPrice: parseFloat(p.liqPx) || undefined,
                    updatedAt: new Date(parseInt(p.uTime))
                }));
        } finally{
            // Restore original market type
            if (originalMarketType === "spot") {
                this.marketType = originalMarketType;
                this.instType = "SPOT";
            }
        }
    }
    async getSpotPositions() {
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            if (balance.total > 0 && balance.currency !== "USDT" && !balance.currency.startsWith("LD")) {
                // Convert symbol format: BTC -> BTC-USDT for OKX
                const symbol = `${balance.currency}-USDT`;
                try {
                    const ticker = await this.getTicker(symbol.replace("-", ""));
                    positions.push({
                        symbol: `${balance.currency}USDT`,
                        direction: "LONG",
                        size: balance.total,
                        entryPrice: 0,
                        markPrice: ticker.last,
                        unrealizedPnl: 0,
                        leverage: 1,
                        updatedAt: new Date()
                    });
                } catch  {
                // Skip if we can't get price
                }
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        // Convert symbol format if needed
        let instId = symbol;
        if (this.marketType === "futures" && !instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT-SWAP");
        } else if (this.marketType === "spot" && !instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT");
        }
        // Get mark price from mark-price endpoint
        const markResponse = await fetch(`${this.getBaseUrl()}/api/v5/public/mark-price?instId=${instId}`);
        const markData = await markResponse.json();
        if (markData.code !== "0" || !markData.data?.[0]) {
            throw new Error(`Failed to get mark price for ${symbol}`);
        }
        const markPx = parseFloat(markData.data[0].markPx);
        const timestamp = new Date(parseInt(markData.data[0].ts));
        // Get index price from tickers endpoint (OKX separates these)
        let indexPx = 0;
        try {
            const tickerResponse = await fetch(`${this.getBaseUrl()}/api/v5/market/ticker?instId=${instId}`);
            const tickerData = await tickerResponse.json();
            if (tickerData.code === "0" && tickerData.data?.[0]?.idxPx) {
                indexPx = parseFloat(tickerData.data[0].idxPx);
            }
        } catch  {
        // Index price not available, use 0
        }
        return {
            symbol,
            exchange: "okx",
            markPrice: markPx,
            indexPrice: indexPx,
            timestamp
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const params = {
            instType: this.instType
        };
        // Convert symbol format if provided
        if (symbol) {
            let instId = symbol;
            if (this.marketType === "futures" && !instId.includes("-")) {
                instId = symbol.replace("USDT", "-USDT-SWAP");
            } else if (this.marketType === "spot" && !instId.includes("-")) {
                instId = symbol.replace("USDT", "-USDT");
            }
            params.instId = instId;
        }
        const data = await this.signedRequest("GET", "/api/v5/trade/orders-pending", params);
        return (data.data || []).map((o)=>({
                id: o.ordId,
                clientOrderId: o.clOrdId,
                exchange: "okx",
                symbol: o.instId.replace("-USDT-SWAP", "USDT").replace("-USDT", "USDT"),
                side: o.side.toLowerCase(),
                type: o.ordType.toLowerCase(),
                status: this.parseOrderStatus(o.state),
                price: parseFloat(o.px),
                avgPrice: parseFloat(o.avgPx || "0"),
                quantity: parseFloat(o.sz),
                filledQuantity: parseFloat(o.accFillSz || "0"),
                remainingQuantity: parseFloat(o.sz) - parseFloat(o.accFillSz || "0"),
                fee: 0,
                feeCurrency: "USDT",
                createdAt: new Date(parseInt(o.cTime)),
                updatedAt: new Date(parseInt(o.uTime)),
                stopPrice: o.slTriggerPx ? parseFloat(o.slTriggerPx) : o.tpTriggerPx ? parseFloat(o.tpTriggerPx) : undefined,
                reduceOnly: o.reduceOnly,
                positionSide: o.posSide?.toLowerCase(),
                takeProfitPrice: o.tpTriggerPx ? parseFloat(o.tpTriggerPx) : undefined,
                stopLossPrice: o.slTriggerPx ? parseFloat(o.slTriggerPx) : undefined,
                isDemo: this.isDemo()
            }));
    }
    parseOrderStatus(state) {
        const statusMap = {
            "live": "open",
            "partially_filled": "partial",
            "filled": "filled",
            "canceled": "cancelled",
            "expired": "expired",
            "failed": "rejected"
        };
        return statusMap[state] || "open";
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const params = {
            instType: this.instType,
            limit
        };
        // Convert symbol format if provided
        if (symbol) {
            let instId = symbol;
            if (this.marketType === "futures" && !instId.includes("-")) {
                instId = symbol.replace("USDT", "-USDT-SWAP");
            } else if (this.marketType === "spot" && !instId.includes("-")) {
                instId = symbol.replace("USDT", "-USDT");
            }
            params.instId = instId;
        }
        if (startTime) params.before = startTime.getTime().toString();
        if (endTime) params.after = endTime.getTime().toString();
        const data = await this.signedRequest("GET", "/api/v5/trade/orders-history", params);
        return (data.data || []).map((o)=>({
                id: o.ordId,
                clientOrderId: o.clOrdId,
                exchange: "okx",
                symbol: o.instId.replace("-USDT-SWAP", "USDT").replace("-USDT", "USDT"),
                side: o.side.toLowerCase(),
                type: o.ordType.toLowerCase(),
                status: this.parseOrderStatus(o.state),
                price: parseFloat(o.px),
                avgPrice: parseFloat(o.avgPx || "0"),
                quantity: parseFloat(o.sz),
                filledQuantity: parseFloat(o.accFillSz || "0"),
                remainingQuantity: parseFloat(o.sz) - parseFloat(o.accFillSz || "0"),
                fee: parseFloat(o.fee || "0"),
                feeCurrency: o.feeCcy || "USDT",
                realizedPnl: o.pnl ? parseFloat(o.pnl) : undefined,
                createdAt: new Date(parseInt(o.cTime)),
                updatedAt: new Date(parseInt(o.uTime)),
                stopPrice: o.slTriggerPx ? parseFloat(o.slTriggerPx) : o.tpTriggerPx ? parseFloat(o.tpTriggerPx) : undefined,
                reduceOnly: o.reduceOnly,
                positionSide: o.posSide?.toLowerCase(),
                isDemo: this.isDemo()
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // OKX provides bills via /api/v5/account/bills
        try {
            const requestParams = {
                limit: params?.limit || 100
            };
            if (params?.currency) requestParams.ccy = params.currency;
            if (params?.startTime) requestParams.before = params.startTime.getTime().toString();
            if (params?.endTime) requestParams.after = params.endTime.getTime().toString();
            const data = await this.signedRequest("GET", "/api/v5/account/bills", requestParams);
            return (data.data || []).map((item)=>({
                    id: item.billId,
                    exchange: "okx",
                    accountId: "",
                    currency: item.ccy,
                    changeType: this.mapBillTypeToChangeType(item.type),
                    amount: parseFloat(item.amt),
                    balanceBefore: 0,
                    balanceAfter: parseFloat(item.bal),
                    relatedId: item.ordId,
                    relatedType: item.type.includes("trade") ? "TRADE" : "FUNDING",
                    timestamp: new Date(parseInt(item.ts))
                }));
        } catch  {
            return [];
        }
    }
    mapBillTypeToChangeType(type) {
        switch(type){
            case "1":
                return "TRANSFER";
            case "2":
                return "TRADE";
            case "3":
                return "FUNDING";
            case "4":
                return "FEE";
            case "5":
                return "LIQUIDATION";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        // Convert symbol format if needed
        let instId = symbol;
        if (!instId.includes("-")) {
            instId = symbol.replace("USDT", "-USDT-SWAP");
        }
        const response = await fetch(`${this.getBaseUrl()}/api/v5/public/open-interest?instType=SWAP&instId=${instId}`);
        const data = await response.json();
        if (data.code !== "0" || !data.data?.[0]) {
            throw new Error(`Failed to get open interest for ${symbol}`);
        }
        const oiData = data.data[0];
        // Get current price for USD calculation
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        // OKX returns oi in contracts, oiCcy in currency
        const openInterest = parseFloat(oiData.oi);
        const openInterestUsd = parseFloat(oiData.oiCcy);
        return {
            symbol,
            exchange: "okx",
            openInterest,
            openInterestUsd: openInterestUsd > 0 ? openInterestUsd : price > 0 ? openInterest * price : undefined,
            timestamp: new Date(parseInt(oiData.ts)),
            price
        };
    }
    // ==================== COPY TRADING (LEGACY - FOLLOWER) ====================
    async getLeadTraderStatus() {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getLeadTraderStatus();
    }
    async getCopyTraderList(limit, sortBy) {
        // OKX may expose public trader ranking data
        console.warn("[OKX] getCopyTraderList: Limited public API access");
        return [];
    }
    async getCopyTraderStats(traderId) {
        try {
            const data = await this.signedRequest("GET", "/api/v5/copytrading/public-config", {
                uniqueCode: traderId
            });
            return {
                traderId: data.uniqueCode || traderId,
                nickname: data.nickName,
                avatar: data.avatarUrl,
                exchange: "okx",
                roi: parseFloat(data.roi || "0"),
                winRate: parseFloat(data.winRate || "0"),
                totalTrades: 0,
                followersCount: parseInt(data.followerNum || "0"),
                totalPnl: parseFloat(data.totalPnl || "0"),
                tradingDays: parseInt(data.tradingDays || "0"),
                positionSide: "both",
                timestamp: new Date()
            };
        } catch (error) {
            throw new Error(`Failed to get trader stats: ${error}`);
        }
    }
    async getCopyTraderPositions(traderId) {
        try {
            const data = await this.signedRequest("GET", "/api/v5/copytrading/public-current-subpositions", {
                uniqueCode: traderId
            });
            return (data || []).map((p)=>({
                    positionId: p.subPosId || "",
                    exchange: "okx",
                    traderId,
                    symbol: p.instId || "",
                    side: p.posSide?.toLowerCase() || "long",
                    quantity: parseFloat(p.posSz || "0"),
                    entryPrice: parseFloat(p.avgPx || "0"),
                    markPrice: parseFloat(p.markPx || "0"),
                    unrealizedPnl: parseFloat(p.upl || "0"),
                    leverage: parseFloat(p.lever || "1"),
                    marginMode: p.mgnMode?.toLowerCase() || "cross",
                    margin: 0,
                    openedAt: new Date(parseInt(p.cTime || "0")),
                    updatedAt: new Date()
                }));
        } catch  {
            return [];
        }
    }
    async getCopyTraderTradeHistory(traderId, limit, startTime) {
        return [];
    }
    async copyTraderSubscribe(params) {
        return {
            success: false,
            error: "Use OKX Master Trader methods"
        };
    }
    async copyTraderUnsubscribe(traderId) {
        return {
            success: false,
            error: "Use OKX Master Trader methods"
        };
    }
    async getCopyFollowerSettings(traderId) {
        return [];
    }
    async updateCopyFollowerSettings(params) {
        return {
            success: false,
            error: "Not supported"
        };
    }
    async getCopyFollowers(limit) {
        const masterTrader = await this.getMasterTrader();
        const followers = await masterTrader.getFollowers(limit);
        return followers.map((f)=>({
                followerId: f.followerId,
                exchange: "okx",
                traderId: "",
                subscribedAt: f.subscribedAt,
                active: f.active,
                totalPnl: f.totalPnl,
                copiedTradesCount: f.totalCopiedTrades,
                totalVolume: f.totalVolume
            }));
    }
    async removeCopyFollower(followerId) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.removeFollower(followerId);
    }
    async getCopyTraderProfitSummary(startDate, endDate) {
        return [];
    }
    async getCopyTradingSymbols() {
        try {
            const data = await this.signedRequest("GET", "/api/v5/public/instruments", {
                instType: "SWAP"
            });
            return (data || []).map((s)=>({
                    symbol: s.instId,
                    exchange: "okx",
                    enabled: true,
                    maxLeverage: s.lever ? parseFloat(s.lever) : 125,
                    minQuantity: s.minSz ? parseFloat(s.minSz) : undefined,
                    maxQuantity: s.maxSz ? parseFloat(s.maxSz) : undefined,
                    quantityPrecision: s.lotSz ? Math.ceil(-Math.log10(parseFloat(s.lotSz))) : 0,
                    pricePrecision: s.tickSz ? Math.ceil(-Math.log10(parseFloat(s.tickSz))) : 0
                }));
        } catch  {
            return [];
        }
    }
    async copyClosePosition(params) {
        try {
            const closeParams = {
                instId: params.symbol
            };
            if (params.trackingNumber) closeParams.clOrdId = params.trackingNumber;
            const data = await this.signedRequest("POST", "/api/v5/trade/close-position", closeParams);
            return {
                success: true,
                data
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Failed"
            };
        }
    }
    async copyModifyTpsl(params) {
        try {
            const modifyParams = {
                instId: params.symbol
            };
            if (params.takeProfit) modifyParams.tpTriggerPx = params.takeProfit.toString();
            if (params.stopLoss) modifyParams.slTriggerPx = params.stopLoss.toString();
            const data = await this.signedRequest("POST", "/api/v5/trade/order-algo", modifyParams);
            return {
                success: true,
                data
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Failed"
            };
        }
    }
    // ==================== MASTER TRADER METHODS ====================
    masterTrader = null;
    async getMasterTrader() {
        if (!this.masterTrader) {
            const { OKXMasterTrader } = await __turbopack_context__.A("[project]/src/lib/exchange/copy-trading/okx-master-trader.ts [app-route] (ecmascript, async loader)");
            this.masterTrader = new OKXMasterTrader(this.signedRequest.bind(this));
        }
        return this.masterTrader;
    }
    async applyAsMasterTrader(application) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.applyAsLeadTrader(application);
    }
    async getMasterTraderSettings() {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getMasterTraderSettings();
    }
    async updateMasterTraderSettings(settings) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.updateMasterTraderSettings(settings);
    }
    async getMasterFollowers(limit) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getFollowers(limit);
    }
    async removeMasterFollower(followerId) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.removeFollower(followerId);
    }
    async getMasterProfitSummary(startDate, endDate) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getProfitSharingDetails(startDate, endDate);
    }
    async getMasterPositions() {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getMasterPositions();
    }
}
}),
"[project]/src/lib/exchange/bitget-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BitgetClient",
    ()=>BitgetClient
]);
/**
 * Bitget Exchange Client
 * 
 * Supports:
 * - Spot Trading
 * - USDT-M Futures
 * - Coin-M Inverse
 * - Demo Trading (2026): Uses S-prefixed symbols (SBTCUSDT, SETHUSDT)
 * 
 * Demo Mode Details:
 * - Uses same API endpoint: https://api.bitget.com
 * - Trading pairs with "S" prefix simulate real market
 * - Virtual balance: 50,000 SUSDT (rechargeable every 72 hours)
 * - Set leverage via POST /api/v2/mix/account/set-leverage
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/types.ts [app-route] (ecmascript)");
;
;
;
class BitgetClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    productType;
    demoMode;
    constructor(credentials, marketType = "futures", testnet = false, demoMode = false, clock){
        super("bitget", credentials, marketType, testnet, undefined, undefined, clock);
        this.demoMode = demoMode;
        if (marketType === "spot") {
            this.productType = "SPOT";
        } else if (marketType === "futures") {
            this.productType = "USDT-FUTURES";
        } else {
            this.productType = "COIN-FUTURES";
        }
    }
    /**
   * Check if demo mode is active
   */ isDemoMode() {
        return this.demoMode;
    }
    /**
   * Enable or disable demo mode
   */ setDemoMode(enabled) {
        this.demoMode = enabled;
    }
    /**
   * Convert symbol to demo symbol if in demo mode
   */ getSymbol(symbol) {
        if (this.demoMode) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toDemoSymbol"])(symbol, "bitget");
        }
        return symbol;
    }
    generateSignature(timestamp, method, path, body) {
        const message = timestamp + method.toUpperCase() + path + (body || "");
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(message).digest("base64");
    }
    getHeaders(method, path, body) {
        const timestamp = this.getTimestamp().toString();
        const signature = this.generateSignature(timestamp, method, path, body);
        return {
            "ACCESS-KEY": this.credentials.apiKey,
            "ACCESS-SIGN": signature,
            "ACCESS-TIMESTAMP": timestamp,
            "ACCESS-PASSPHRASE": this.credentials.passphrase || "",
            "Content-Type": "application/json",
            "locale": "en-US"
        };
    }
    async signedRequest(method, path, params = {}, isOrder = false) {
        await this.rateLimit(1, isOrder);
        let fullPath = path;
        let body;
        if (method === "GET" && Object.keys(params).length > 0) {
            const queryString = Object.entries(params).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
            fullPath = `${path}?${queryString}`;
        } else if (method !== "GET") {
            body = JSON.stringify(params);
        }
        const headers = this.getHeaders(method, fullPath, body);
        const response = await fetch(`${this.getBaseUrl()}${fullPath}`, {
            method,
            headers,
            body
        });
        const data = await response.json();
        if (data.code !== "00000") {
            throw {
                exchange: "bitget",
                code: data.code,
                message: data.msg,
                timestamp: new Date(),
                retriable: false
            };
        }
        return data.data;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        if (this.marketType === "spot") {
            const data = await this.signedRequest("GET", "/api/v2/spot/account/assets");
            const balances = data.filter((b)=>parseFloat(b.available) > 0 || parseFloat(b.frozen) > 0).map((b)=>({
                    currency: b.coin,
                    total: parseFloat(b.available) + parseFloat(b.frozen),
                    available: parseFloat(b.available),
                    frozen: parseFloat(b.frozen),
                    isDemo: this.demoMode && (b.coin === "SUSDT" || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isDemoSymbol"])(b.coin, "bitget"))
                }));
            return {
                exchange: "bitget",
                balances,
                totalEquity: balances.reduce((s, b)=>s + b.total, 0),
                availableMargin: balances.find((b)=>b.currency === (this.demoMode ? "SUSDT" : "USDT"))?.available || 0,
                marginUsed: 0,
                unrealizedPnl: 0,
                isDemo: this.demoMode
            };
        }
        // Futures account
        const data = await this.signedRequest("GET", "/api/v2/mix/account/accounts", {
            productType: this.productType
        });
        const balances = [];
        const account = data[0];
        if (account) {
            balances.push({
                currency: account.marginCoin,
                total: parseFloat(account.totalEquity),
                available: parseFloat(account.accountAvailable),
                frozen: parseFloat(account.accountFrozen),
                isDemo: this.demoMode
            });
        }
        return {
            exchange: "bitget",
            balances,
            totalEquity: parseFloat(account?.totalEquity || "0"),
            availableMargin: parseFloat(account?.accountAvailable || "0"),
            marginUsed: parseFloat(account?.accountFrozen || "0"),
            unrealizedPnl: parseFloat(account?.unrealizedPL || "0"),
            isDemo: this.demoMode
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            const symbol = this.getSymbol(params.symbol);
            // For futures, determine side based on direction
            let side;
            if (this.marketType === "spot") {
                side = params.side === "buy" ? "buy" : "sell";
            } else {
                // Futures: open_long, open_short, close_long, close_short
                if (params.side === "buy") {
                    side = params.reduceOnly ? "close_short" : "open_long";
                } else {
                    side = params.reduceOnly ? "close_long" : "open_short";
                }
            }
            const orderParams = {
                symbol,
                productType: this.productType,
                marginMode: params.marginMode || "crossed",
                marginCoin: this.demoMode ? "SUSDT" : "USDT",
                size: String(params.quantity),
                side,
                orderType: params.type === "market" ? "market" : "limit",
                price: params.price ? String(params.price) : undefined,
                clientOid: params.clientOrderId || `bot_${Date.now()}`
            };
            // Add stop price for trigger orders
            if (params.stopPrice && (params.type === "stop_market" || params.type === "stop_limit" || params.type === "trigger")) {
                orderParams.triggerPrice = String(params.stopPrice);
                orderParams.orderType = params.type === "stop_limit" ? "limit" : "market";
            }
            const endpoint = this.marketType === "spot" ? "/api/v2/spot/trade/place-order" : "/api/v2/mix/order/place-order";
            const data = await this.signedRequest("POST", endpoint, orderParams, true);
            return {
                success: true,
                order: {
                    id: data.orderId,
                    clientOrderId: data.clientOid,
                    exchange: "bitget",
                    symbol: params.symbol,
                    side: params.side,
                    type: params.type,
                    status: "open",
                    price: params.price || 0,
                    quantity: params.quantity,
                    filledQuantity: 0,
                    remainingQuantity: params.quantity,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: this.demoMode ? "SUSDT" : "USDT",
                    isDemo: this.demoMode
                }
            };
        } catch (error) {
            const err = error;
            return {
                success: false,
                error: err.message || "Unknown error",
                errorCode: err.code
            };
        }
    }
    async cancelOrder(params) {
        try {
            const symbol = this.getSymbol(params.symbol);
            const endpoint = this.marketType === "spot" ? "/api/v2/spot/trade/cancel-order" : "/api/v2/mix/order/cancel-order";
            await this.signedRequest("POST", endpoint, {
                symbol,
                productType: this.productType,
                orderId: params.orderId,
                clientOid: params.clientOrderId
            }, true);
            return {
                success: true,
                order: {
                    id: params.orderId || "",
                    exchange: "bitget",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.demoMode
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.marketType === "spot") {
            return [];
        }
        const data = await this.signedRequest("GET", "/api/v2/mix/position/all-position", {
            productType: this.productType
        });
        return data.filter((p)=>parseFloat(p.total) !== 0).map((p)=>({
                id: p.symbol,
                exchange: "bitget",
                symbol: p.symbol,
                side: p.holdSide.toLowerCase(),
                quantity: parseFloat(p.total),
                entryPrice: parseFloat(p.averageOpenPrice),
                markPrice: parseFloat(p.marketPrice),
                unrealizedPnl: parseFloat(p.unrealizedPL),
                realizedPnl: 0,
                leverage: parseInt(p.leverage),
                marginMode: "cross",
                margin: parseFloat(p.marginSize),
                liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                createdAt: new Date(parseInt(p.cTime)),
                updatedAt: new Date(parseInt(p.uTime))
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "close_long" : "close_short";
        try {
            const symbol = this.getSymbol(params.symbol);
            const data = await this.signedRequest("POST", "/api/v2/mix/order/place-order", {
                symbol,
                productType: this.productType,
                marginMode: "crossed",
                marginCoin: this.demoMode ? "SUSDT" : "USDT",
                size: String(params.quantity || position.quantity),
                side: closeSide,
                orderType: params.market !== false ? "market" : "limit"
            }, true);
            return {
                success: true,
                order: {
                    id: data.orderId,
                    exchange: "bitget",
                    symbol: params.symbol,
                    side: position.side === "long" ? "sell" : "buy",
                    type: "market",
                    status: "open",
                    price: 0,
                    quantity: params.quantity || position.quantity,
                    filledQuantity: 0,
                    remainingQuantity: params.quantity || position.quantity,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.demoMode
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== LEVERAGE ====================
    async setLeverage(params) {
        const symbol = this.getSymbol(params.symbol);
        await this.signedRequest("POST", "/api/v2/mix/account/set-leverage", {
            symbol,
            productType: this.productType,
            marginCoin: this.demoMode ? "SUSDT" : "USDT",
            leverage: String(params.leverage)
        });
        // Set margin mode if specified
        if (params.marginMode) {
            try {
                await this.signedRequest("POST", "/api/v2/mix/account/set-margin-mode", {
                    symbol,
                    productType: this.productType,
                    marginCoin: this.demoMode ? "SUSDT" : "USDT",
                    marginMode: params.marginMode === "isolated" ? "isolated" : "crossed"
                });
            } catch  {
            // Ignore if already set
            }
        }
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        const apiSymbol = this.getSymbol(symbol);
        let endpoint;
        if (this.marketType === "spot") {
            endpoint = `/api/v2/spot/market/tickers?symbol=${apiSymbol}`;
        } else {
            endpoint = `/api/v2/mix/market/tickers?productType=${this.productType}&symbol=${apiSymbol}`;
        }
        const response = await fetch(`${this.getBaseUrl()}${endpoint}`);
        const data = await response.json();
        if (data.code !== "00000" || !data.data?.[0]) {
            throw new Error(`Ticker not found for ${symbol}`);
        }
        const ticker = data.data[0];
        return {
            symbol,
            exchange: "bitget",
            bid: parseFloat(ticker.bidPr || "0"),
            ask: parseFloat(ticker.askPr || "0"),
            last: parseFloat(ticker.lastPr || "0"),
            high24h: parseFloat(ticker.high24h || "0"),
            low24h: parseFloat(ticker.low24h || "0"),
            volume24h: parseFloat(ticker.baseVolume || ticker.quoteVolume || "0"),
            change24h: parseFloat(ticker.change24h || "0"),
            changePercent24h: parseFloat(ticker.changeUtc24h || "0"),
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        const apiSymbol = this.getSymbol(symbol);
        // Bitget V2 API: funding rate is included in ticker endpoint
        const response = await fetch(`${this.getBaseUrl()}/api/v2/mix/market/tickers?productType=${this.productType}&symbol=${apiSymbol}`);
        const data = await response.json();
        if (data.code !== "00000" || !data.data?.[0]) {
            throw new Error("Failed to fetch funding rate");
        }
        const ticker = data.data[0];
        return {
            symbol,
            exchange: "bitget",
            rate: parseFloat(ticker.fundingRate || "0"),
            nextFundingTime: ticker.nextFundingTime ? new Date(parseInt(ticker.nextFundingTime)) : new Date(Date.now() + 8 * 60 * 60 * 1000),
            markPrice: parseFloat(ticker.markPrice || "0"),
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        throw new Error("getOrderbook not implemented for bitget");
    }
    // ==================== DEMO SPECIFIC ====================
    /**
   * Get list of demo symbols available
   */ async getDemoSymbols() {
        if (!this.demoMode) {
            return [];
        }
        const response = await fetch(`${this.getBaseUrl()}/api/v2/mix/market/contracts?productType=${this.productType}`);
        const data = await response.json();
        if (data.code !== "00000") {
            return [];
        }
        return data.data.filter((s)=>s.symbol.startsWith("S")).map((s)=>s.symbol);
    }
    /**
   * Check demo account balance
   */ async getDemoBalance() {
        if (!this.demoMode) {
            throw new Error("Not in demo mode");
        }
        const accountInfo = await this.getAccountInfo();
        const susdtBalance = accountInfo.balances.find((b)=>b.currency === "SUSDT");
        return {
            available: susdtBalance?.available || 0,
            frozen: susdtBalance?.frozen || 0
        };
    }
    /**
   * Get plan orders (TP/SL)
   */ async getPlanOrders(symbol) {
        const apiSymbol = symbol ? this.getSymbol(symbol) : undefined;
        const data = await this.signedRequest("GET", "/api/v2/mix/order/plan-order-list", {
            symbol: apiSymbol,
            productType: this.productType
        });
        return data;
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            await this.getAccountInfo();
            return {
                success: true,
                message: this.demoMode ? "Demo connection successful (S-prefixed symbols)" : "Connection successful"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        // Temporarily switch to futures if needed
        const originalMarketType = this.marketType;
        const originalProductType = this.productType;
        if (this.marketType === "spot") {
            this.marketType = "futures";
            this.productType = "USDT-FUTURES";
        }
        try {
            const data = await this.signedRequest("GET", "/api/v2/mix/position/all-position", {
                productType: "USDT-FUTURES"
            });
            return (data || []).filter((p)=>parseFloat(p.total) !== 0).map((p)=>({
                    symbol: p.symbol,
                    direction: p.holdSide.toLowerCase() === "long" ? "LONG" : "SHORT",
                    size: parseFloat(p.total),
                    entryPrice: parseFloat(p.averageOpenPrice),
                    markPrice: parseFloat(p.marketPrice),
                    unrealizedPnl: parseFloat(p.unrealizedPL),
                    leverage: parseInt(p.leverage),
                    marginMode: p.marginMode?.toUpperCase(),
                    liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                    updatedAt: new Date(parseInt(p.uTime))
                }));
        } finally{
            // Restore original settings
            if (originalMarketType === "spot") {
                this.marketType = originalMarketType;
                this.productType = originalProductType;
            }
        }
    }
    async getSpotPositions() {
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            // Skip USDT and demo currency, focus on actual crypto holdings
            const currency = balance.currency;
            if (balance.total > 0 && currency !== "USDT" && currency !== "SUSDT" && !currency.startsWith("LD")) {
                const symbol = `${currency}USDT`;
                try {
                    const ticker = await this.getTicker(symbol);
                    positions.push({
                        symbol,
                        direction: "LONG",
                        size: balance.total,
                        entryPrice: 0,
                        markPrice: ticker.last,
                        unrealizedPnl: 0,
                        leverage: 1,
                        updatedAt: new Date()
                    });
                } catch  {
                // Skip if we can't get price
                }
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        const apiSymbol = this.getSymbol(symbol);
        const response = await fetch(`${this.getBaseUrl()}/api/v2/mix/market/tickers?productType=${this.productType}&symbol=${apiSymbol}`);
        const data = await response.json();
        if (data.code !== "00000" || !data.data?.[0]) {
            throw new Error(`Failed to get mark price for ${symbol}`);
        }
        const ticker = data.data[0];
        return {
            symbol,
            exchange: "bitget",
            markPrice: parseFloat(ticker.markPrice || ticker.lastPr || "0"),
            indexPrice: parseFloat(ticker.indexPrice || "0"),
            fundingRate: ticker.fundingRate ? parseFloat(ticker.fundingRate) : undefined,
            timestamp: ticker.ts ? new Date(ticker.ts) : new Date()
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const endpoint = this.marketType === "spot" ? "/api/v2/spot/trade/unfilled-orders" : "/api/v2/mix/order/current";
        const params = {
            productType: this.productType
        };
        if (symbol) {
            params.symbol = this.getSymbol(symbol);
        }
        const data = await this.signedRequest("GET", endpoint, params);
        const orders = data.orderList || [];
        return orders.map((o)=>({
                id: o.orderId,
                clientOrderId: o.clientOid,
                exchange: "bitget",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.orderType.toLowerCase(),
                status: this.parseOrderStatus(o.state),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.priceAvg || o.avgPrice || "0"),
                quantity: parseFloat(o.size),
                filledQuantity: parseFloat(o.baseVolume || "0"),
                remainingQuantity: parseFloat(o.size) - parseFloat(o.baseVolume || "0"),
                fee: 0,
                feeCurrency: this.demoMode ? "SUSDT" : "USDT",
                createdAt: new Date(parseInt(o.cTime)),
                updatedAt: new Date(parseInt(o.uTime)),
                stopPrice: o.triggerPrice ? parseFloat(o.triggerPrice) : undefined,
                reduceOnly: o.reduceOnly,
                isDemo: this.demoMode
            }));
    }
    parseOrderStatus(state) {
        const statusMap = {
            "live": "open",
            "partially_filled": "partial",
            "filled": "filled",
            "cancelled": "cancelled",
            "canceled": "cancelled",
            "expired": "expired",
            "failed": "rejected"
        };
        return statusMap[state] || "open";
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const endpoint = this.marketType === "spot" ? "/api/v2/spot/trade/orderHistory" : "/api/v2/mix/order/history";
        const params = {
            productType: this.productType,
            limit
        };
        if (symbol) {
            params.symbol = this.getSymbol(symbol);
        }
        if (startTime) params.startTime = startTime.getTime();
        if (endTime) params.endTime = endTime.getTime();
        const data = await this.signedRequest("GET", endpoint, params);
        const orders = data.orderList || [];
        return orders.map((o)=>({
                id: o.orderId,
                clientOrderId: o.clientOid,
                exchange: "bitget",
                symbol: o.symbol,
                side: o.side.toLowerCase(),
                type: o.orderType.toLowerCase(),
                status: this.parseOrderStatus(o.state),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.priceAvg || "0"),
                quantity: parseFloat(o.size),
                filledQuantity: parseFloat(o.baseVolume || "0"),
                remainingQuantity: parseFloat(o.size) - parseFloat(o.baseVolume || "0"),
                fee: parseFloat(o.fee || "0"),
                feeCurrency: o.feeCcy || (this.demoMode ? "SUSDT" : "USDT"),
                realizedPnl: o.profit ? parseFloat(o.profit) : undefined,
                createdAt: new Date(parseInt(o.cTime)),
                updatedAt: new Date(parseInt(o.uTime)),
                stopPrice: o.triggerPrice ? parseFloat(o.triggerPrice) : undefined,
                reduceOnly: o.reduceOnly,
                isDemo: this.demoMode
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // Bitget provides bills via /api/v2/account/bill
        try {
            const requestParams = {
                limit: params?.limit || 100
            };
            if (params?.currency) requestParams.coin = params.currency;
            if (params?.startTime) requestParams.startTime = params.startTime.getTime();
            if (params?.endTime) requestParams.endTime = params.endTime.getTime();
            const data = await this.signedRequest("GET", "/api/v2/account/bill", requestParams);
            return (data.billList || []).map((item)=>({
                    id: item.id,
                    exchange: "bitget",
                    accountId: "",
                    currency: item.coin,
                    changeType: this.mapBillTypeToChangeType(item.type),
                    amount: parseFloat(item.amount),
                    balanceBefore: 0,
                    balanceAfter: parseFloat(item.balance),
                    relatedId: item.orderId,
                    timestamp: new Date(parseInt(item.cTime)),
                    fee: item.fee ? parseFloat(item.fee) : undefined
                }));
        } catch  {
            return [];
        }
    }
    mapBillTypeToChangeType(type) {
        switch(type.toLowerCase()){
            case "transfer":
                return "TRANSFER";
            case "trade":
                return "TRADE";
            case "funding":
            case "funding_fee":
                return "FUNDING";
            case "fee":
                return "FEE";
            case "liquidation":
                return "LIQUIDATION";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        const apiSymbol = this.getSymbol(symbol);
        const response = await fetch(`${this.getBaseUrl()}/api/v2/mix/market/open-interest?productType=${this.productType}&symbol=${apiSymbol}`);
        const data = await response.json();
        if (data.code !== "00000") {
            throw new Error(`Failed to get open interest for ${symbol}: ${data.msg || data.code}`);
        }
        const oiData = data.data?.openInterestList?.[0];
        if (!oiData) {
            throw new Error(`No open interest data for ${symbol}`);
        }
        const openInterest = parseFloat(oiData.size || oiData.openInterest || "0");
        // Get current price for USD calculation
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        return {
            symbol,
            exchange: "bitget",
            openInterest,
            openInterestUsd: price > 0 ? openInterest * price : undefined,
            timestamp: data.data?.ts ? new Date(parseInt(data.data.ts)) : new Date(),
            price
        };
    }
    // ==================== COPY TRADING (LEGACY - FOLLOWER) ====================
    async getLeadTraderStatus() {
        try {
            const data = await this.signedRequest("GET", "/api/mix/v1/trace/currentTrack", {});
            return {
                isLeadTrader: true,
                active: true
            };
        } catch  {
            return {
                isLeadTrader: false
            };
        }
    }
    async getCopyTraderList(limit, sortBy) {
        try {
            const data = await this.signedRequest("GET", "/api/mix/v1/trace/traderList", {
                pageSize: limit || 20
            });
            if (!data.data?.result) return [];
            return data.data.result.map((t)=>({
                    traderId: t.traderId || "",
                    nickname: t.nickName,
                    avatar: t.avatar,
                    exchange: "bitget",
                    roi: parseFloat(t.roi || "0"),
                    winRate: parseFloat(t.winRate || "0"),
                    totalTrades: t.totalTrades || 0,
                    followersCount: t.followerNum || 0,
                    tradingDays: t.traderDays,
                    totalPnl: parseFloat(t.totalPnl || "0"),
                    maxDrawdown: parseFloat(t.maxDrawdown || "0"),
                    positionSide: "both",
                    timestamp: new Date()
                }));
        } catch  {
            return [];
        }
    }
    async getCopyTraderStats(traderId) {
        const data = await this.signedRequest("GET", "/api/mix/v1/trace/traderDetail", {
            traderId
        });
        throw new Error("Not implemented");
    }
    async getCopyTraderPositions(traderId) {
        return [];
    }
    async getCopyTraderTradeHistory(traderId, limit, startTime) {
        return [];
    }
    async copyTraderSubscribe(params) {
        return {
            success: false,
            error: "Use Bitget Master Trader methods"
        };
    }
    async copyTraderUnsubscribe(traderId) {
        return {
            success: false,
            error: "Use Bitget Master Trader methods"
        };
    }
    async getCopyFollowerSettings(traderId) {
        return [];
    }
    async updateCopyFollowerSettings(params) {
        return {
            success: false,
            error: "Not supported"
        };
    }
    async getCopyFollowers(limit) {
        return [];
    }
    async removeCopyFollower(followerId) {
        return {
            success: false,
            error: "Use removeMasterFollower instead"
        };
    }
    async getCopyTraderProfitSummary(startDate, endDate) {
        return [];
    }
    async getCopyTradingSymbols() {
        try {
            const data = await this.signedRequest("GET", "/api/mix/v1/trace/traderSymbols", {});
            if (!data.data?.traderSymbols) return [];
            return data.data.traderSymbols.map((s)=>({
                    symbol: s.symbol || "",
                    exchange: "bitget",
                    enabled: true,
                    maxLeverage: s.maxLeverage,
                    minQuantity: s.minAmount ? parseFloat(s.minAmount) : undefined,
                    maxQuantity: s.maxAmount ? parseFloat(s.maxAmount) : undefined
                }));
        } catch  {
            return [];
        }
    }
    async copyClosePosition(params) {
        try {
            const closeParams = {
                symbol: params.symbol
            };
            if (params.trackingNumber) closeParams.trackingNo = params.trackingNumber;
            const data = await this.signedRequest("POST", "/api/mix/v1/trace/closeTrackOrder", closeParams);
            return {
                success: true,
                data
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Failed"
            };
        }
    }
    async copyModifyTpsl(params) {
        try {
            const modifyParams = {
                symbol: params.symbol
            };
            if (params.trackingNumber) modifyParams.trackingNo = params.trackingNumber;
            if (params.takeProfit) modifyParams.takeProfitPrice = params.takeProfit.toString();
            if (params.stopLoss) modifyParams.stopLossPrice = params.stopLoss.toString();
            const data = await this.signedRequest("POST", "/api/mix/v1/trace/modifyTPSL", modifyParams);
            return {
                success: true,
                data
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Failed"
            };
        }
    }
    // ==================== MASTER TRADER METHODS ====================
    masterTrader = null;
    async getMasterTrader() {
        if (!this.masterTrader) {
            const { BitgetMasterTrader } = await __turbopack_context__.A("[project]/src/lib/exchange/copy-trading/bitget-master-trader.ts [app-route] (ecmascript, async loader)");
            this.masterTrader = new BitgetMasterTrader(this.signedRequest.bind(this));
        }
        return this.masterTrader;
    }
    async applyAsMasterTrader(application) {
        const masterTrader = await this.getMasterTrader();
        // Bitget doesn't support profit share percent directly - use TP/SL ratio instead
        return masterTrader.updateMasterTraderSettings({
            enabled: true
        });
    }
    async getMasterTraderSettings() {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getMasterTraderSettings();
    }
    async updateMasterTraderSettings(settings) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.updateMasterTraderSettings(settings);
    }
    async getMasterFollowers(limit) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getFollowers(limit);
    }
    async removeMasterFollower(followerId) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.removeFollower(followerId);
    }
    async getMasterProfitSummary(startDate, endDate) {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getProfitSummary(startDate, endDate);
    }
    async getMasterPositions() {
        const masterTrader = await this.getMasterTrader();
        return masterTrader.getMasterPositions();
    }
}
}),
"[project]/src/lib/exchange/bingx-client.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BingxClient",
    ()=>BingxClient
]);
/**
 * BingX Exchange Client
 * 
 * Supports:
 * - Spot Trading
 * - Futures Trading (Swap V2 API)
 * - Demo Trading via VST (Virtual Simulation Token)
 * 
 * Demo Mode Details (2026):
 * - Uses same API endpoint: https://open-api.bingx.com
 * - Virtual currency: VST (Virtual Simulation Token)
 * - Initial balance: 100,000 VST
 * - Recharge: Available every 7 days if balance < 20,000 VST
 * - Rate limit: 10 requests/second for orders
 * 
 * Note: From March 2, 2026, BingX introduces updated API trading fees (up to 50%)
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/base-client.ts [app-route] (ecmascript)");
;
;
class BingxClient extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$base$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseExchangeClient"] {
    demoMode;
    constructor(credentials, marketType = "futures", testnet = false, demoMode = false, clock){
        super("bingx", credentials, marketType, testnet, undefined, undefined, clock);
        this.demoMode = demoMode;
    }
    /**
   * Check if demo mode is active
   */ isDemoMode() {
        return this.demoMode;
    }
    /**
   * Enable or disable demo mode
   */ setDemoMode(enabled) {
        this.demoMode = enabled;
    }
    generateSignature(queryString) {
        return __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", this.credentials.apiSecret).update(queryString).digest("hex");
    }
    async signedRequest(method, path, params = {}, isOrder = false) {
        await this.rateLimit(1, isOrder);
        const timestamp = Date.now().toString();
        const allParams = {
            ...params,
            timestamp,
            recvWindow: 5000
        };
        const queryString = Object.entries(allParams).filter(([_, v])=>v !== undefined && v !== null).map(([k, v])=>`${k}=${v}`).join("&");
        const signature = this.generateSignature(queryString);
        const url = `${this.getBaseUrl()}${path}?${queryString}&signature=${signature}`;
        const response = await fetch(url, {
            method,
            headers: {
                "X-BX-APIKEY": this.credentials.apiKey,
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();
        if (data.code !== 0) {
            throw {
                exchange: "bingx",
                code: String(data.code),
                message: data.msg,
                timestamp: new Date(),
                retriable: false
            };
        }
        return data.data;
    }
    // ==================== ACCOUNT INFO ====================
    async getAccountInfo() {
        if (this.marketType === "spot") {
            const data = await this.signedRequest("GET", "/openApi/spot/v1/account/balance");
            const balances = (data.balances || []).filter((b)=>parseFloat(b.free) > 0 || parseFloat(b.locked) > 0).map((b)=>({
                    currency: b.asset,
                    total: parseFloat(b.free) + parseFloat(b.locked),
                    available: parseFloat(b.free),
                    frozen: parseFloat(b.locked),
                    isDemo: this.demoMode && b.asset === "VST"
                }));
            return {
                exchange: "bingx",
                balances,
                totalEquity: balances.reduce((s, b)=>s + b.total, 0),
                availableMargin: balances.find((b)=>b.currency === (this.demoMode ? "VST" : "USDT"))?.available || 0,
                marginUsed: 0,
                unrealizedPnl: 0,
                isDemo: this.demoMode
            };
        }
        // Futures account
        const data = await this.signedRequest("GET", "/openApi/swap/v2/user/balance");
        const balances = (data.balance || []).map((b)=>({
                currency: b.asset,
                total: parseFloat(b.totalAmount),
                available: parseFloat(b.availableAmount),
                frozen: parseFloat(b.frozenAmount),
                isDemo: this.demoMode && b.asset === "VST"
            }));
        return {
            exchange: "bingx",
            balances,
            totalEquity: balances.reduce((s, b)=>s + b.total, 0),
            availableMargin: balances.find((b)=>b.currency === (this.demoMode ? "VST" : "USDT"))?.available || 0,
            marginUsed: balances.reduce((s, b)=>s + b.frozen, 0),
            unrealizedPnl: 0,
            isDemo: this.demoMode
        };
    }
    // ==================== ORDER MANAGEMENT ====================
    async createOrder(params) {
        try {
            if (this.marketType === "spot") {
                const data = await this.signedRequest("POST", "/openApi/spot/v1/trade/order", {
                    symbol: params.symbol,
                    side: params.side.toUpperCase(),
                    type: params.type.toUpperCase(),
                    quantity: params.quantity,
                    quoteOrderQty: params.type === "market" ? params.quantity : undefined,
                    price: params.price,
                    newClientOrderId: params.clientOrderId
                }, true);
                return {
                    success: true,
                    order: {
                        id: String(data.orderId),
                        exchange: "bingx",
                        symbol: params.symbol,
                        side: params.side,
                        type: params.type,
                        status: "open",
                        price: params.price || 0,
                        quantity: params.quantity,
                        filledQuantity: 0,
                        remainingQuantity: params.quantity,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                        fee: 0,
                        feeCurrency: this.demoMode ? "VST" : "USDT",
                        isDemo: this.demoMode
                    }
                };
            }
            // Futures order
            const data = await this.signedRequest("POST", "/openApi/swap/v2/trade/order", {
                symbol: params.symbol,
                side: params.side.toUpperCase(),
                type: params.type.toUpperCase(),
                quantity: params.quantity,
                price: params.price,
                positionSide: params.positionSide?.toUpperCase(),
                reduceOnly: params.reduceOnly,
                clientOrderId: params.clientOrderId
            }, true);
            return {
                success: true,
                order: {
                    id: data.orderId,
                    exchange: "bingx",
                    symbol: params.symbol,
                    side: params.side,
                    type: params.type,
                    status: "open",
                    price: params.price || 0,
                    quantity: params.quantity,
                    filledQuantity: 0,
                    remainingQuantity: params.quantity,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: this.demoMode ? "VST" : "USDT",
                    isDemo: this.demoMode
                }
            };
        } catch (error) {
            const err = error;
            return {
                success: false,
                error: err.message || "Unknown error",
                errorCode: err.code
            };
        }
    }
    async cancelOrder(params) {
        try {
            const endpoint = this.marketType === "spot" ? "/openApi/spot/v1/trade/cancelOrder" : "/openApi/swap/v2/trade/order";
            await this.signedRequest("DELETE", endpoint, {
                symbol: params.symbol,
                orderId: params.orderId,
                clientOrderId: params.clientOrderId
            }, true);
            return {
                success: true,
                order: {
                    id: params.orderId || "",
                    exchange: "bingx",
                    symbol: params.symbol,
                    side: "buy",
                    type: "limit",
                    status: "cancelled",
                    price: 0,
                    quantity: 0,
                    filledQuantity: 0,
                    remainingQuantity: 0,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                    fee: 0,
                    feeCurrency: "",
                    isDemo: this.demoMode
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error"
            };
        }
    }
    // ==================== POSITION MANAGEMENT ====================
    async getPosition(symbol) {
        const positions = await this.getPositions();
        return positions.find((p)=>p.symbol === symbol) || null;
    }
    async getPositions() {
        if (this.marketType === "spot") {
            return [];
        }
        const data = await this.signedRequest("GET", "/openApi/swap/v2/user/positions", {
            symbol: undefined
        });
        return (data || []).filter((p)=>parseFloat(p.positionAmt) !== 0).map((p)=>({
                id: p.symbol,
                exchange: "bingx",
                symbol: p.symbol,
                side: p.positionSide.toLowerCase(),
                quantity: Math.abs(parseFloat(p.positionAmt)),
                entryPrice: parseFloat(p.entryPrice),
                markPrice: parseFloat(p.markPrice),
                unrealizedPnl: parseFloat(p.unRealizedProfit),
                realizedPnl: 0,
                leverage: parseInt(p.leverage),
                marginMode: "cross",
                margin: parseFloat(p.initialMargin),
                liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                createdAt: new Date(),
                updatedAt: new Date(parseInt(p.updateTime))
            }));
    }
    async closePosition(params) {
        const position = await this.getPosition(params.symbol);
        if (!position) {
            return {
                success: false,
                error: "Position not found"
            };
        }
        const closeSide = position.side === "long" ? "sell" : "buy";
        return this.createOrder({
            symbol: params.symbol,
            side: closeSide,
            type: "market",
            quantity: params.quantity || position.quantity,
            reduceOnly: true
        });
    }
    // ==================== LEVERAGE ====================
    async setLeverage(params) {
        await this.signedRequest("POST", "/openApi/swap/v2/trade/leverage", {
            symbol: params.symbol,
            leverage: params.leverage
        });
        return {
            success: true,
            leverage: params.leverage
        };
    }
    // ==================== MARKET DATA ====================
    async getTicker(symbol) {
        if (this.marketType === "spot") {
            const response = await fetch(`${this.getBaseUrl()}/openApi/spot/v1/ticker/price?symbol=${symbol}`);
            const data = await response.json();
            return {
                symbol,
                exchange: "bingx",
                bid: parseFloat(data.data.price),
                ask: parseFloat(data.data.price),
                last: parseFloat(data.data.price),
                high24h: 0,
                low24h: 0,
                volume24h: 0,
                change24h: 0,
                changePercent24h: 0,
                timestamp: new Date()
            };
        }
        const response = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/price?symbol=${symbol}`);
        const data = await response.json();
        return {
            symbol,
            exchange: "bingx",
            bid: parseFloat(data.data.bidPrice || data.data.price),
            ask: parseFloat(data.data.askPrice || data.data.price),
            last: parseFloat(data.data.price),
            high24h: parseFloat(data.data.high24h || "0"),
            low24h: parseFloat(data.data.low24h || "0"),
            volume24h: parseFloat(data.data.volume24h || "0"),
            change24h: 0,
            changePercent24h: 0,
            timestamp: new Date()
        };
    }
    async getFundingRate(symbol) {
        const response = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/fundingRate?symbol=${symbol}`);
        const data = await response.json();
        return {
            symbol,
            exchange: "bingx",
            rate: parseFloat(data.data.fundingRate),
            nextFundingTime: new Date(parseInt(data.data.nextFundingTime)),
            markPrice: parseFloat(data.data.markPrice),
            indexPrice: data.data.indexPrice ? parseFloat(data.data.indexPrice) : undefined,
            timestamp: new Date()
        };
    }
    async getOrderbook(symbol, depth = 100) {
        if (this.marketType === "spot") {
            const response = await fetch(`${this.getBaseUrl()}/openApi/spot/v1/depth?symbol=${symbol}&limit=${depth}`);
            const data = await response.json();
            if (data.code !== 0) {
                throw new Error(`BingX spot orderbook error: ${data.code}`);
            }
            const bids = (data.data?.bids || []).map((b)=>({
                    price: parseFloat(b.price),
                    quantity: parseFloat(b.qty)
                }));
            const asks = (data.data?.asks || []).map((a)=>({
                    price: parseFloat(a.price),
                    quantity: parseFloat(a.qty)
                }));
            return {
                symbol,
                exchange: "bingx",
                bids: bids.sort((a, b)=>b.price - a.price),
                asks: asks.sort((a, b)=>a.price - b.price),
                timestamp: new Date()
            };
        }
        // Futures orderbook (Swap V2 API)
        const response = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/depth?symbol=${symbol}&limit=${depth}`);
        const data = await response.json();
        if (data.code !== 0) {
            throw new Error(`BingX futures orderbook error: ${data.code}`);
        }
        const bids = (data.data?.bids || []).map((b)=>({
                price: parseFloat(b.price),
                quantity: parseFloat(b.qty)
            }));
        const asks = (data.data?.asks || []).map((a)=>({
                price: parseFloat(a.price),
                quantity: parseFloat(a.qty)
            }));
        return {
            symbol,
            exchange: "bingx",
            bids: bids.sort((a, b)=>b.price - a.price),
            asks: asks.sort((a, b)=>a.price - b.price),
            timestamp: new Date()
        };
    }
    // ==================== DEMO SPECIFIC ====================
    /**
   * Get VST balance for demo trading
   */ async getVSTBalance() {
        const accountInfo = await this.getAccountInfo();
        const vstBalance = accountInfo.balances.find((b)=>b.currency === "VST");
        return {
            available: vstBalance?.available || 0,
            total: vstBalance?.total || 0
        };
    }
    /**
   * Check if VST recharge is available
   * Available every 7 days if balance < 20,000 VST
   */ async checkRechargeStatus() {
        const { available } = await this.getVSTBalance();
        return {
            eligible: available < 20000,
            currentBalance: available,
            minRequired: 20000
        };
    }
    /**
   * Get trade history for demo account
   */ async getTradeHistory(symbol) {
        const endpoint = this.marketType === "spot" ? "/openApi/spot/v1/trade/myTrades" : "/openApi/swap/v2/trade/userTradeRecord";
        const data = await this.signedRequest("GET", endpoint, {
            symbol
        });
        return data;
    }
    /**
   * Set position mode (One-Way or Hedge)
   */ async setPositionMode(hedgeMode) {
        await this.signedRequest("POST", "/openApi/swap/v2/trade/positionSide/dual", {
            dualSidePosition: hedgeMode ? "true" : "false"
        });
        return {
            success: true
        };
    }
    // ==================== CONNECTION TEST ====================
    async testConnection() {
        try {
            await this.getAccountInfo();
            return {
                success: true,
                message: this.demoMode ? "Demo connection successful (VST balance)" : "Connection successful"
            };
        } catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : "Connection failed"
            };
        }
    }
    // ==================== POSITION SYNC METHODS ====================
    async getFuturesPositions() {
        // Temporarily switch to futures if needed
        const originalMarketType = this.marketType;
        if (this.marketType === "spot") {
            this.marketType = "futures";
        }
        try {
            const data = await this.signedRequest("GET", "/openApi/swap/v2/user/positions", {});
            return (data || []).filter((p)=>parseFloat(p.positionAmt) !== 0).map((p)=>({
                    symbol: p.symbol,
                    direction: p.positionSide.toLowerCase() === "long" ? "LONG" : "SHORT",
                    size: Math.abs(parseFloat(p.positionAmt)),
                    entryPrice: parseFloat(p.entryPrice),
                    markPrice: parseFloat(p.markPrice),
                    unrealizedPnl: parseFloat(p.unRealizedProfit),
                    leverage: parseInt(p.leverage),
                    marginMode: "CROSS",
                    liquidationPrice: parseFloat(p.liquidationPrice) || undefined,
                    updatedAt: new Date(parseInt(p.updateTime))
                }));
        } finally{
            // Restore original market type
            if (originalMarketType === "spot") {
                this.marketType = originalMarketType;
            }
        }
    }
    async getSpotPositions() {
        const accountInfo = await this.getAccountInfo();
        const positions = [];
        for (const balance of accountInfo.balances){
            // Skip USDT and VST (demo currency), focus on actual crypto holdings
            const currency = balance.currency;
            if (balance.total > 0 && currency !== "USDT" && currency !== "VST" && !currency.startsWith("LD")) {
                const symbol = `${currency}USDT`;
                try {
                    const ticker = await this.getTicker(symbol);
                    positions.push({
                        symbol,
                        direction: "LONG",
                        size: balance.total,
                        entryPrice: 0,
                        markPrice: ticker.last,
                        unrealizedPnl: 0,
                        leverage: 1,
                        updatedAt: new Date()
                    });
                } catch  {
                // Skip if we can't get price
                }
            }
        }
        return positions;
    }
    // ==================== MARK PRICE ====================
    async getMarkPrice(symbol) {
        // BingX uses different symbol format for futures
        const apiSymbol = this.marketType === "spot" ? symbol : symbol.replace("USDT", "-USDT");
        // Get mark price from price endpoint
        const response = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/price?symbol=${apiSymbol}`);
        const data = await response.json();
        if (data.code !== 0) {
            throw new Error(`Failed to get mark price for ${symbol}`);
        }
        // BingX doesn't provide index price in public API
        // Mark price is returned as 'price' in the response
        const markPrice = parseFloat(data.data.markPrice || data.data.price || "0");
        // Try to get index price from funding rate endpoint
        let indexPrice = 0;
        try {
            const fundingResponse = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/fundingRate?symbol=${apiSymbol}`);
            const fundingData = await fundingResponse.json();
            if (fundingData.code === 0 && fundingData.data?.[0]) {
            // BingX funding rate endpoint also only returns markPrice, not indexPrice
            // Index price is not publicly available
            }
        } catch  {
        // Index price not available
        }
        return {
            symbol,
            exchange: "bingx",
            markPrice,
            indexPrice,
            fundingRate: data.data.fundingRate ? parseFloat(data.data.fundingRate) : undefined,
            nextFundingTime: data.data.nextFundingTime ? new Date(parseInt(data.data.nextFundingTime)) : undefined,
            timestamp: new Date()
        };
    }
    // ==================== OPEN ORDERS ====================
    async getOpenOrders(symbol) {
        const endpoint = this.marketType === "spot" ? "/openApi/spot/v1/trade/openOrders" : "/openApi/swap/v2/trade/openOrders";
        const params = {};
        if (symbol) {
            params.symbol = this.marketType === "spot" ? symbol : symbol.replace("USDT", "-USDT");
        }
        const data = await this.signedRequest("GET", endpoint, params);
        return (data.orders || []).map((o)=>({
                id: o.orderId,
                clientOrderId: o.clientOrderId,
                exchange: "bingx",
                symbol: o.symbol.replace("-USDT", "USDT"),
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty || "0"),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty || "0"),
                fee: 0,
                feeCurrency: this.demoMode ? "VST" : "USDT",
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.demoMode
            }));
    }
    parseOrderStatus(status) {
        const statusMap = {
            "NEW": "open",
            "PARTIALLY_FILLED": "partial",
            "FILLED": "filled",
            "CANCELED": "cancelled",
            "EXPIRED": "expired",
            "REJECTED": "rejected"
        };
        return statusMap[status] || "open";
    }
    // ==================== ORDER HISTORY ====================
    async getOrderHistory(symbol, limit = 100, startTime, endTime) {
        const endpoint = this.marketType === "spot" ? "/openApi/spot/v1/trade/historyOrders" : "/openApi/swap/v1/trade/allOrders";
        const params = {
            limit
        };
        if (symbol) {
            params.symbol = this.marketType === "spot" ? symbol : symbol.replace("USDT", "-USDT");
        }
        if (startTime) params.startTime = startTime.getTime();
        if (endTime) params.endTime = endTime.getTime();
        const data = await this.signedRequest("GET", endpoint, params);
        return (data.orders || []).map((o)=>({
                id: o.orderId,
                clientOrderId: o.clientOrderId,
                exchange: "bingx",
                symbol: o.symbol.replace("-USDT", "USDT"),
                side: o.side.toLowerCase(),
                type: o.type.toLowerCase(),
                status: this.parseOrderStatus(o.status),
                price: parseFloat(o.price),
                avgPrice: parseFloat(o.avgPrice || "0"),
                quantity: parseFloat(o.origQty),
                filledQuantity: parseFloat(o.executedQty || "0"),
                remainingQuantity: parseFloat(o.origQty) - parseFloat(o.executedQty || "0"),
                fee: parseFloat(o.commission || "0"),
                feeCurrency: o.commissionAsset || (this.demoMode ? "VST" : "USDT"),
                realizedPnl: o.realizedProfit ? parseFloat(o.realizedProfit) : undefined,
                createdAt: new Date(o.time),
                updatedAt: new Date(o.updateTime),
                stopPrice: o.stopPrice ? parseFloat(o.stopPrice) : undefined,
                positionSide: o.positionSide?.toLowerCase(),
                isDemo: this.demoMode
            }));
    }
    // ==================== BALANCE HISTORY ====================
    async getBalanceHistory(params) {
        // BingX doesn't have a dedicated balance history API
        // We can use income history for futures
        if (this.marketType === "spot") {
            return [];
        }
        try {
            const requestParams = {
                limit: params?.limit || 100
            };
            if (params?.startTime) requestParams.startTime = params.startTime.getTime();
            if (params?.endTime) requestParams.endTime = params.endTime.getTime();
            const data = await this.signedRequest("GET", "/openApi/swap/v1/user/income", requestParams);
            return (data.income || []).map((item, index)=>({
                    id: item.incomeId || `bingx-income-${index}`,
                    exchange: "bingx",
                    accountId: "",
                    currency: item.asset,
                    changeType: this.mapIncomeTypeToChangeType(item.incomeType),
                    amount: parseFloat(item.income),
                    balanceBefore: 0,
                    balanceAfter: 0,
                    relatedId: item.tranId,
                    relatedType: item.incomeType.includes("REALIZED_PNL") ? "TRADE" : "FUNDING",
                    timestamp: new Date(item.time),
                    description: item.incomeType
                }));
        } catch  {
            return [];
        }
    }
    mapIncomeTypeToChangeType(type) {
        switch(type){
            case "TRANSFER":
                return "TRANSFER";
            case "REALIZED_PNL":
                return "TRADE";
            case "FUNDING_FEE":
                return "FUNDING";
            case "COMMISSION":
            case "COMMISSION_REBATE":
                return "FEE";
            case "LIQUIDATION":
                return "LIQUIDATION";
            default:
                return "OTHER";
        }
    }
    // ==================== OPEN INTEREST ====================
    async getOpenInterest(symbol) {
        if (this.marketType === "spot") {
            throw new Error("Open Interest is only available for futures");
        }
        // BingX uses BTC-USDT format for futures
        const apiSymbol = symbol.replace("USDT", "-USDT");
        const response = await fetch(`${this.getBaseUrl()}/openApi/swap/v2/quote/openInterest?symbol=${apiSymbol}`);
        const data = await response.json();
        if (data.code !== 0) {
            throw new Error(`Failed to get open interest for ${symbol}: ${data.msg || data.code}`);
        }
        // BingX returns openInterest in USDT value
        const openInterestUsd = parseFloat(data.data.openInterest);
        // Get current price to calculate OI in contracts
        let price = 0;
        try {
            const ticker = await this.getTicker(symbol);
            price = ticker.last;
        } catch  {
        // Price not available
        }
        // OI in contracts = OI in USDT / price
        const openInterest = price > 0 ? openInterestUsd / price : 0;
        return {
            symbol,
            exchange: "bingx",
            openInterest,
            openInterestUsd,
            timestamp: new Date(data.data.time),
            price
        };
    }
}
}),
"[project]/src/lib/exchange/price-fetcher.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Exchange Price Fetcher
 * 
 * Fetches real-time prices from multiple exchanges for Paper Trading.
 * Supports: Binance, Bybit, OKX, Bitget, BingX
 * 
 * All exchanges provide public price data without API keys.
 * 
 * Markets: FUTURES (perpetual) and SPOT
 */ __turbopack_context__.s([
    "PriceFetcher",
    ()=>PriceFetcher,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchAssetPrices",
    ()=>fetchAssetPrices,
    "fetchMultiplePrices",
    ()=>fetchMultiplePrices,
    "fetchPriceFromExchange",
    ()=>fetchPriceFromExchange,
    "fetchPriceWithFallback",
    ()=>fetchPriceWithFallback,
    "getCachedPrice",
    ()=>getCachedPrice,
    "updateCachedPrice",
    ()=>updateCachedPrice
]);
/**
 * Exchange API endpoints for public price data
 * Supports both FUTURES and SPOT markets
 */ const EXCHANGE_PRICE_URLS = {
    binance: (symbol, market)=>market === "futures" ? `https://fapi.binance.com/fapi/v1/ticker/price?symbol=${symbol}` : `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`,
    bybit: (symbol, market)=>market === "futures" ? `https://api.bybit.com/v5/market/tickers?category=linear&symbol=${symbol}` : `https://api.bybit.com/v5/market/tickers?category=spot&symbol=${symbol}`,
    okx: (symbol, market)=>market === "futures" ? `https://www.okx.com/api/v5/market/ticker?instId=${symbol}` : `https://www.okx.com/api/v5/market/ticker?instId=${symbol}`,
    bitget: (symbol, market)=>market === "futures" ? `https://api.bitget.com/api/v2/mix/market/ticker?symbol=${symbol}&productType=umcbl` : `https://api.bitget.com/api/v2/spot/market/tickers?symbol=${symbol}`,
    bingx: (symbol, market)=>market === "futures" ? `https://open-api.bingx.com/openApi/swap/v2/quote/ticker?symbol=${symbol}` : `https://open-api.bingx.com/openApi/spot/v1/ticker/24hr?symbol=${symbol}`
};
/**
 * Symbol formatters for each exchange
 * Supports both FUTURES and SPOT markets
 */ const formatSymbolForExchange = (symbol, exchange, market = "futures")=>{
    const normalized = symbol.toUpperCase().replace(/[-_]/g, "");
    switch(exchange){
        case "okx":
            if (market === "futures") {
                // OKX uses BTC-USDT-SWAP format for perpetuals
                if (normalized.endsWith("USDT")) {
                    const base = normalized.replace("USDT", "");
                    return `${base}-USDT-SWAP`;
                }
            } else {
                // OKX spot uses BTC-USDT format
                if (normalized.endsWith("USDT")) {
                    const base = normalized.replace("USDT", "");
                    return `${base}-USDT`;
                }
            }
            return normalized;
        case "bitget":
            // Bitget uses BTCUSDT format for both
            return normalized;
        case "bingx":
            // BingX uses BTC-USDT format for both
            if (normalized.endsWith("USDT")) {
                const base = normalized.replace("USDT", "");
                return `${base}-USDT`;
            }
            return normalized;
        default:
            return normalized;
    }
};
/**
 * Parse price response from each exchange
 */ const parsePriceResponse = (exchange, data, symbol, market = "futures")=>{
    try {
        switch(exchange){
            case "binance":
                {
                    // Binance futures: { symbol: "BTCUSDT", price: "50000.00" }
                    // Binance spot: { symbol: "BTCUSDT", price: "50000.00" }
                    if (data.symbol && data.price) {
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(data.price),
                            timestamp: Date.now()
                        };
                    }
                    // Try 24hr ticker format
                    if (data.lastPrice !== undefined) {
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(data.lastPrice),
                            high24h: data.highPrice ? parseFloat(data.highPrice) : undefined,
                            low24h: data.lowPrice ? parseFloat(data.lowPrice) : undefined,
                            volume24h: data.volume ? parseFloat(data.volume) : undefined,
                            change24h: data.priceChangePercent ? parseFloat(data.priceChangePercent) : undefined,
                            timestamp: Date.now()
                        };
                    }
                    return null;
                }
            case "bybit":
                {
                    // Bybit returns { result: { list: [{ lastPrice: "50000.00" }] } }
                    const list = data?.result?.list;
                    if (list && list.length > 0) {
                        const ticker = list[0];
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(ticker.lastPrice),
                            bid: ticker.bid1Price ? parseFloat(ticker.bid1Price) : undefined,
                            ask: ticker.ask1Price ? parseFloat(ticker.ask1Price) : undefined,
                            high24h: ticker.highPrice24h ? parseFloat(ticker.highPrice24h) : undefined,
                            low24h: ticker.lowPrice24h ? parseFloat(ticker.lowPrice24h) : undefined,
                            volume24h: ticker.volume24h ? parseFloat(ticker.volume24h) : undefined,
                            timestamp: Date.now()
                        };
                    }
                    return null;
                }
            case "okx":
                {
                    // OKX returns { data: [{ last: "50000.00", bidPx: "...", askPx: "..." }] }
                    const tickers = data?.data;
                    if (tickers && tickers.length > 0) {
                        const ticker = tickers[0];
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(ticker.last),
                            bid: ticker.bidPx ? parseFloat(ticker.bidPx) : undefined,
                            ask: ticker.askPx ? parseFloat(ticker.askPx) : undefined,
                            high24h: ticker.high24h ? parseFloat(ticker.high24h) : undefined,
                            low24h: ticker.low24h ? parseFloat(ticker.low24h) : undefined,
                            volume24h: ticker.vol24h ? parseFloat(ticker.vol24h) : undefined,
                            change24h: ticker.change24h ? parseFloat(ticker.change24h) : undefined,
                            timestamp: Date.now()
                        };
                    }
                    return null;
                }
            case "bitget":
                {
                    // Bitget returns { data: { list: [{ lastPr: "50000.00" }] } } for futures
                    // Bitget spot returns { data: [{ lastPr: "50000.00" }] }
                    const list = data?.data?.list || (Array.isArray(data?.data) ? data.data : null);
                    if (list && list.length > 0) {
                        const ticker = list[0];
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(ticker.lastPr || ticker.last),
                            bid: ticker.bidPr ? parseFloat(ticker.bidPr) : undefined,
                            ask: ticker.askPr ? parseFloat(ticker.askPr) : undefined,
                            high24h: ticker.high24h ? parseFloat(ticker.high24h) : undefined,
                            low24h: ticker.low24h ? parseFloat(ticker.low24h) : undefined,
                            volume24h: ticker.baseVolume ? parseFloat(ticker.baseVolume) : undefined,
                            timestamp: Date.now()
                        };
                    }
                    return null;
                }
            case "bingx":
                {
                    // BingX returns { data: { lastPrice: "50000.00" } } for futures
                    // BingX spot returns similar format in data
                    const ticker = data?.data;
                    if (ticker && (ticker.lastPrice || ticker.last)) {
                        return {
                            symbol,
                            exchange,
                            market,
                            price: parseFloat(ticker.lastPrice || ticker.last),
                            bid: ticker.bidPrice ? parseFloat(ticker.bidPrice) : undefined,
                            ask: ticker.askPrice ? parseFloat(ticker.askPrice) : undefined,
                            high24h: ticker.highPrice ? parseFloat(ticker.highPrice) : undefined,
                            low24h: ticker.lowPrice ? parseFloat(ticker.lowPrice) : undefined,
                            volume24h: ticker.volume ? parseFloat(ticker.volume) : undefined,
                            change24h: ticker.priceChangePercent ? parseFloat(ticker.priceChangePercent) : undefined,
                            timestamp: Date.now()
                        };
                    }
                    return null;
                }
            default:
                return null;
        }
    } catch (error) {
        console.error(`[PriceFetcher] Error parsing ${exchange} response:`, error);
        return null;
    }
};
async function fetchPriceFromExchange(symbol, exchange, market = "futures") {
    try {
        const formattedSymbol = formatSymbolForExchange(symbol, exchange, market);
        const url = EXCHANGE_PRICE_URLS[exchange](formattedSymbol, market);
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
            // Cache for 1 second
            next: {
                revalidate: 1
            }
        });
        if (!response.ok) {
            console.error(`[PriceFetcher] ${exchange} returned ${response.status}`);
            return null;
        }
        const data = await response.json();
        return parsePriceResponse(exchange, data, symbol, market);
    } catch (error) {
        console.error(`[PriceFetcher] Error fetching from ${exchange}:`, error);
        return null;
    }
}
async function fetchPriceWithFallback(symbol, preferredExchange, market = "futures") {
    // Order of preference
    const exchanges = preferredExchange ? [
        preferredExchange,
        "binance",
        "bybit",
        "okx",
        "bitget",
        "bingx"
    ] : [
        "binance",
        "bybit",
        "okx",
        "bitget",
        "bingx"
    ];
    // Remove duplicates
    const uniqueExchanges = [
        ...new Set(exchanges)
    ];
    for (const exchange of uniqueExchanges){
        const price = await fetchPriceFromExchange(symbol, exchange, market);
        if (price) {
            return price;
        }
    }
    return null;
}
async function fetchMultiplePrices(symbols, exchange = "binance", market = "futures") {
    const results = new Map();
    // Fetch in parallel with Promise.all
    const promises = symbols.map(async (symbol)=>{
        const price = await fetchPriceFromExchange(symbol, exchange, market);
        if (price) {
            results.set(symbol, price);
        }
    });
    await Promise.all(promises);
    return results;
}
async function fetchAssetPrices(assets, preferredExchange = "binance") {
    const results = new Map();
    // USDT is always 1
    results.set("USDT", 1);
    results.set("USDC", 1);
    results.set("BUSD", 1);
    // Filter out stablecoins
    const nonStableAssets = assets.filter((a)=>![
            "USDT",
            "USDC",
            "BUSD",
            "VST",
            "SUSDT"
        ].includes(a.toUpperCase()));
    // Convert to trading pairs: BTC -> BTCUSDT
    const symbols = nonStableAssets.map((a)=>`${a.toUpperCase()}USDT`);
    // Fetch prices
    const priceData = await fetchMultiplePrices(symbols, preferredExchange, "spot");
    // Map back to asset names
    for (const asset of nonStableAssets){
        const symbol = `${asset.toUpperCase()}USDT`;
        const data = priceData.get(symbol);
        if (data) {
            results.set(asset.toUpperCase(), data.price);
        }
    }
    return results;
}
async function getCachedPrice(symbol) {
    try {
        // Import db only when needed
        const { db } = await __turbopack_context__.A("[project]/src/lib/db.ts [app-route] (ecmascript, async loader)");
        const marketPrice = await db.marketPrice.findUnique({
            where: {
                symbol
            }
        });
        if (marketPrice) {
            return marketPrice.price;
        }
        return null;
    } catch (error) {
        console.error("[PriceFetcher] Error getting cached price:", error);
        return null;
    }
}
async function updateCachedPrice(symbol, price, exchange = "BINANCE") {
    try {
        const { db } = await __turbopack_context__.A("[project]/src/lib/db.ts [app-route] (ecmascript, async loader)");
        await db.marketPrice.upsert({
            where: {
                symbol
            },
            update: {
                price,
                lastUpdate: new Date()
            },
            create: {
                symbol,
                exchange,
                price,
                lastUpdate: new Date()
            }
        });
    } catch (error) {
        console.error("[PriceFetcher] Error updating cached price:", error);
    }
}
class PriceFetcher {
    symbol;
    exchange;
    currentPrice = 0;
    lastUpdate = 0;
    updateInterval = null;
    listeners = [];
    constructor(symbol, exchange = "binance"){
        this.symbol = symbol;
        this.exchange = exchange;
    }
    async start(intervalMs = 3000) {
        // Initial fetch
        await this.fetch();
        // Start interval
        this.updateInterval = setInterval(async ()=>{
            await this.fetch();
        }, intervalMs);
    }
    stop() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
        this.listeners = [];
    }
    async fetch() {
        const priceData = await fetchPriceFromExchange(this.symbol, this.exchange, "futures");
        if (priceData) {
            this.currentPrice = priceData.price;
            this.lastUpdate = priceData.timestamp;
            // Notify listeners
            for (const listener of this.listeners){
                listener(priceData);
            }
        }
    }
    getPrice() {
        return this.currentPrice;
    }
    subscribe(callback) {
        this.listeners.push(callback);
        // Return unsubscribe function
        return ()=>{
            const index = this.listeners.indexOf(callback);
            if (index > -1) {
                this.listeners.splice(index, 1);
            }
        };
    }
}
const __TURBOPACK__default__export__ = {
    fetchPriceFromExchange,
    fetchPriceWithFallback,
    fetchMultiplePrices,
    fetchAssetPrices,
    getCachedPrice,
    updateCachedPrice,
    PriceFetcher
};
}),
"[project]/src/app/api/portfolio/balances/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
/**
 * Portfolio Balances API
 * 
 * Production-ready endpoint for fetching real-time balances from all connected exchanges.
 * Supports DEMO, TESTNET, and REAL account types with proper error handling and caching.
 * 
 * Features:
 * - Parallel balance fetching from multiple exchanges
 * - In-memory caching with configurable TTL
 * - Automatic retry mechanism for failed requests
 * - Graceful fallback for partial failures
 * - Support for testnet and demo accounts
 * 
 * @author CITARION Team
 * @version 1.0.0
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/encryption.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/default-user.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$binance$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/binance-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bybit$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/bybit-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$okx$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/okx-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bitget$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/bitget-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bingx$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/bingx-client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$price$2d$fetcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/exchange/price-fetcher.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
// ==================== CONFIGURATION ====================
const CONFIG = {
    // Cache TTL in milliseconds (30 seconds for real-time feel)
    CACHE_TTL: 30_000,
    // Maximum concurrent exchange requests
    MAX_CONCURRENT_REQUESTS: 5,
    // Request timeout per exchange (10 seconds)
    REQUEST_TIMEOUT: 10_000,
    // Retry configuration
    RETRY: {
        maxAttempts: 2,
        delayMs: 1000
    },
    // Supported exchanges with their client mapping
    EXCHANGE_CLIENTS: {
        binance: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$binance$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BinanceClient"],
        bybit: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bybit$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BybitClient"],
        okx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$okx$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["OKXClient"],
        bitget: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bitget$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BitgetClient"],
        bingx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$bingx$2d$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BingxClient"]
    }
};
// In-memory cache for balances
const balanceCache = new Map();
// ==================== CACHE MANAGEMENT ====================
function getCacheKey(userId, exchangeId, accountType) {
    return `${userId}:${exchangeId}:${accountType}`;
}
function getFromCache(key) {
    const cached = balanceCache.get(key);
    if (!cached) return null;
    const now = Date.now();
    if (now - cached.timestamp > cached.ttl) {
        balanceCache.delete(key);
        return null;
    }
    return cached.data;
}
function setCache(key, data) {
    balanceCache.set(key, {
        data,
        timestamp: Date.now(),
        ttl: CONFIG.CACHE_TTL
    });
}
function invalidateCache(userId) {
    for (const key of balanceCache.keys()){
        if (key.startsWith(userId)) {
            balanceCache.delete(key);
        }
    }
}
// ==================== EXCHANGE CLIENT FACTORY ====================
function createExchangeClient(exchangeId, credentials, options) {
    const ClientClass = CONFIG.EXCHANGE_CLIENTS[exchangeId];
    if (!ClientClass) {
        console.warn(`[Portfolio] Unsupported exchange: ${exchangeId}`);
        return null;
    }
    return new ClientClass({
        apiKey: credentials.apiKey,
        apiSecret: credentials.apiSecret,
        passphrase: credentials.passphrase
    }, options.marketType || "futures", options.testnet || false);
}
// ==================== BALANCE FETCHING ====================
async function fetchExchangeBalance(account, userId) {
    const { exchangeId, exchangeName, exchangeType, accountType, isTestnet } = account;
    try {
        // Handle DEMO accounts with virtual balance
        if (accountType === "DEMO" && account.virtualBalance) {
            return {
                exchange: exchangeId,
                balance: createDemoBalance(exchangeId, exchangeName, account.virtualBalance)
            };
        }
        // Check for API credentials
        if (!account.apiKey || !account.apiSecret) {
            return {
                exchange: exchangeId,
                error: "API credentials not configured"
            };
        }
        // Decrypt API credentials
        let decryptedKey;
        let decryptedSecret;
        let decryptedPassphrase;
        let decryptedUid;
        try {
            decryptedKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decryptApiKey"])(account.apiKey);
            decryptedSecret = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decryptApiKey"])(account.apiSecret);
            if (account.apiPassphrase) {
                decryptedPassphrase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decryptApiKey"])(account.apiPassphrase);
            }
            if (account.apiUid) {
                decryptedUid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$encryption$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decryptApiKey"])(account.apiUid);
            }
        } catch (decryptError) {
            console.error(`[Portfolio] Failed to decrypt credentials for ${exchangeId}:`, decryptError);
            return {
                exchange: exchangeId,
                error: "Failed to decrypt API credentials"
            };
        }
        // Create exchange client
        const client = createExchangeClient(exchangeId, {
            apiKey: decryptedKey,
            apiSecret: decryptedSecret,
            passphrase: decryptedPassphrase,
            uid: decryptedUid
        }, {
            testnet: isTestnet,
            marketType: exchangeType
        });
        if (!client) {
            return {
                exchange: exchangeId,
                error: `Exchange ${exchangeId} not supported`
            };
        }
        // Fetch account info with timeout
        const accountInfo = await Promise.race([
            client.getAccountInfo(),
            new Promise((_, reject)=>setTimeout(()=>reject(new Error("Request timeout")), CONFIG.REQUEST_TIMEOUT))
        ]);
        // Transform to our format
        const balance = transformAccountInfo(accountInfo, {
            exchangeId,
            exchangeName,
            accountType: accountType,
            marketType: exchangeType,
            isTestnet
        });
        // Cache the result
        const cacheKey = getCacheKey(userId, exchangeId, accountType);
        setCache(cacheKey, balance);
        return {
            exchange: exchangeId,
            balance
        };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        console.error(`[Portfolio] Error fetching ${exchangeId} balance:`, errorMessage);
        return {
            exchange: exchangeId,
            error: errorMessage
        };
    }
}
function createDemoBalance(exchangeId, exchangeName, virtualBalance) {
    let balances = {
        USDT: 10000
    }; // Default
    try {
        balances = JSON.parse(virtualBalance);
    } catch  {
        console.warn(`[Portfolio] Failed to parse virtual balance for ${exchangeId}`);
    }
    const assets = Object.entries(balances).filter(([_, amount])=>amount > 0).map(([symbol, total])=>({
            symbol,
            name: getAssetName(symbol),
            total,
            available: total,
            inOrder: 0,
            inPosition: 0,
            priceUSDT: symbol === "USDT" ? 1 : 0,
            valueUSDT: symbol === "USDT" ? total : 0,
            change24h: 0,
            isDemo: true
        }));
    const totalBalanceUSDT = assets.reduce((sum, a)=>sum + a.valueUSDT, 0);
    return {
        exchange: exchangeId,
        exchangeName,
        accountType: "DEMO",
        marketType: "futures",
        isTestnet: false,
        totalBalanceUSDT,
        availableUSDT: totalBalanceUSDT,
        inOrderUSDT: 0,
        inPositionUSDT: 0,
        unrealizedPnl: 0,
        todayPnl: 0,
        todayPnlPercent: 0,
        assets,
        lastSync: new Date(),
        apiStatus: "connected"
    };
}
function transformAccountInfo(accountInfo, meta) {
    const assets = accountInfo.balances.filter((b)=>b.total > 0).map((b)=>({
            symbol: b.currency,
            name: getAssetName(b.currency),
            total: b.total,
            available: b.available,
            inOrder: b.frozen,
            inPosition: 0,
            priceUSDT: b.usdValue ? b.usdValue / b.total : 0,
            valueUSDT: b.usdValue || 0,
            change24h: 0,
            isDemo: b.isDemo || meta.isTestnet
        }));
    return {
        exchange: meta.exchangeId,
        exchangeName: meta.exchangeName,
        accountType: meta.accountType,
        marketType: meta.marketType,
        isTestnet: meta.isTestnet,
        totalBalanceUSDT: accountInfo.totalEquity,
        availableUSDT: accountInfo.availableMargin,
        inOrderUSDT: 0,
        inPositionUSDT: accountInfo.marginUsed,
        unrealizedPnl: accountInfo.unrealizedPnl,
        todayPnl: 0,
        todayPnlPercent: 0,
        assets,
        lastSync: new Date(),
        apiStatus: "connected"
    };
}
function getAssetName(symbol) {
    const names = {
        BTC: "Bitcoin",
        ETH: "Ethereum",
        BNB: "BNB",
        SOL: "Solana",
        XRP: "Ripple",
        ADA: "Cardano",
        DOGE: "Dogecoin",
        AVAX: "Avalanche",
        LINK: "Chainlink",
        MATIC: "Polygon",
        USDT: "Tether",
        USDC: "USD Coin",
        BUSD: "Binance USD",
        VST: "Virtual USDT (Test)",
        SUSDT: "Simulated USDT"
    };
    return names[symbol] || symbol;
}
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const forceRefresh = searchParams.get("force") === "true";
        const exchangesFilter = searchParams.get("exchanges")?.split(",").filter(Boolean);
        const accountTypeFilter = searchParams.get("accountType");
        // Get user ID (in production, this would come from auth)
        const userId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
        // Fetch all connected accounts
        const accounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].account.findMany({
            where: {
                userId,
                isActive: true,
                ...accountTypeFilter && {
                    accountType: accountTypeFilter
                }
            },
            orderBy: [
                {
                    accountType: "asc"
                },
                {
                    exchangeId: "asc"
                }
            ]
        });
        if (accounts.length === 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                balances: [],
                totalBalanceUSDT: 0,
                message: "No connected exchanges found"
            });
        }
        // Filter exchanges if specified
        const filteredAccounts = exchangesFilter ? accounts.filter((a)=>exchangesFilter.includes(a.exchangeId)) : accounts;
        // Check cache first (unless force refresh)
        const balances = [];
        const accountsToFetch = [];
        if (!forceRefresh) {
            for (const account of filteredAccounts){
                const cacheKey = getCacheKey(userId, account.exchangeId, account.accountType);
                const cached = getFromCache(cacheKey);
                if (cached) {
                    balances.push(cached);
                } else {
                    accountsToFetch.push(account);
                }
            }
        } else {
            accountsToFetch.push(...filteredAccounts);
            invalidateCache(userId);
        }
        // Fetch balances for accounts not in cache
        if (accountsToFetch.length > 0) {
            // Parallel fetching with concurrency limit
            const fetchPromises = accountsToFetch.map((account)=>fetchExchangeBalance(account, userId));
            const results = await Promise.allSettled(fetchPromises);
            for (const result of results){
                if (result.status === "fulfilled") {
                    const { balance, error, exchange } = result.value;
                    if (balance) {
                        balances.push(balance);
                    } else if (error) {
                        // Add error entry
                        balances.push({
                            exchange,
                            exchangeName: exchange.toUpperCase(),
                            accountType: "REAL",
                            marketType: "futures",
                            isTestnet: false,
                            totalBalanceUSDT: 0,
                            availableUSDT: 0,
                            inOrderUSDT: 0,
                            inPositionUSDT: 0,
                            unrealizedPnl: 0,
                            todayPnl: 0,
                            todayPnlPercent: 0,
                            assets: [],
                            lastSync: new Date(),
                            apiStatus: "error",
                            error
                        });
                    }
                }
            }
        }
        // ==================== ENRICH WITH PRICES ====================
        // Collect all unique asset symbols from balances
        const allAssetSymbols = new Set();
        for (const balance of balances){
            for (const asset of balance.assets){
                allAssetSymbols.add(asset.symbol);
            }
        }
        // Fetch prices for all assets (with fallback chain across exchanges)
        let assetPrices = new Map();
        try {
            assetPrices = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$exchange$2f$price$2d$fetcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchAssetPrices"])(Array.from(allAssetSymbols), "binance");
            console.log(`[Portfolio] Fetched prices for ${assetPrices.size} assets`);
        } catch (priceError) {
            console.error("[Portfolio] Failed to fetch asset prices:", priceError);
        // Continue without prices - will use usdValue from exchange if available
        }
        // Enrich assets with prices and calculate USD values
        for (const balance of balances){
            for (const asset of balance.assets){
                // Skip if already has USD value from exchange
                if (asset.valueUSDT > 0) continue;
                const price = assetPrices.get(asset.symbol.toUpperCase());
                if (price && price > 0) {
                    asset.priceUSDT = price;
                    asset.valueUSDT = asset.total * price;
                }
            }
            // Recalculate total balance in USDT for this exchange
            const calculatedTotal = balance.assets.reduce((sum, a)=>sum + a.valueUSDT, 0);
            if (calculatedTotal > 0 && balance.totalBalanceUSDT === 0) {
                balance.totalBalanceUSDT = calculatedTotal;
            }
        }
        // Calculate totals
        const totalBalanceUSDT = balances.reduce((sum, b)=>sum + b.totalBalanceUSDT, 0);
        const totalAvailableUSDT = balances.reduce((sum, b)=>sum + b.availableUSDT, 0);
        const totalInPosition = balances.reduce((sum, b)=>sum + b.inPositionUSDT, 0);
        const totalUnrealizedPnl = balances.reduce((sum, b)=>sum + b.unrealizedPnl, 0);
        // Count by status
        const connectedCount = balances.filter((b)=>b.apiStatus === "connected").length;
        const errorCount = balances.filter((b)=>b.apiStatus === "error").length;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            balances,
            summary: {
                totalBalanceUSDT,
                totalAvailableUSDT,
                totalInPosition,
                totalUnrealizedPnl,
                connectedExchanges: connectedCount,
                errorExchanges: errorCount,
                totalExchanges: balances.length
            },
            cached: !forceRefresh && balances.some((b)=>!b.error),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error("[Portfolio] Error in GET /api/portfolio/balances:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : "Failed to fetch balances",
            balances: []
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { exchanges } = body;
        const userId = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$default$2d$user$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDefaultUserId"])();
        // Invalidate cache for specified exchanges (or all)
        if (exchanges && exchanges.length > 0) {
            for (const exchangeId of exchanges){
                const cacheKey = getCacheKey(userId, exchangeId, "REAL");
                balanceCache.delete(cacheKey);
                const demoKey = getCacheKey(userId, exchangeId, "DEMO");
                balanceCache.delete(demoKey);
            }
        } else {
            invalidateCache(userId);
        }
        // Redirect to GET with force=true
        const url = new URL(request.url);
        url.searchParams.set("force", "true");
        if (exchanges) {
            url.searchParams.set("exchanges", exchanges.join(","));
        }
        // Create new request for GET
        const getRequest = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextRequest"](url, {
            method: "GET"
        });
        return GET(getRequest);
    } catch (error) {
        console.error("[Portfolio] Error in POST /api/portfolio/balances:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : "Failed to refresh balances"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a30d35c6._.js.map