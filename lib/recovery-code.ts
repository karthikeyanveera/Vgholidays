import crypto from "crypto";

const RECOVERY_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function getRecoveryHmacSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing or weak AUTH_SECRET environment variable (minimum 16 characters)."
      );
    }
    return "vg-holidays-local-dev-fallback-secret-2026";
  }
  return secret;
}

/**
 * Generates an unambiguous human-readable recovery code like "VG-7K9M-2P4X".
 */
export function generateRecoveryCode(): string {
  const bytes = crypto.randomBytes(8);
  let chars = "";
  for (let i = 0; i < 8; i++) {
    chars += RECOVERY_ALPHABET[bytes[i] % RECOVERY_ALPHABET.length];
  }
  return `VG-${chars.slice(0, 4)}-${chars.slice(4, 8)}`;
}

/**
 * Strips dashes/whitespace and uppercases user-entered recovery codes.
 */
export function normalizeRecoveryCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Computes a keyed HMAC-SHA256 hash bound to the user's canonical 10-digit phone.
 */
export function hashRecoveryCode(phone10: string, code: string): string {
  const normalized = normalizeRecoveryCode(code);
  return crypto
    .createHmac("sha256", getRecoveryHmacSecret())
    .update(`recovery:${phone10}:${normalized}`)
    .digest("hex");
}

/**
 * Timing-safe verification of a one-time recovery code against the stored hash.
 */
export function verifyRecoveryCode(
  phone10: string,
  code: string,
  expectedHash: string | null | undefined
): boolean {
  if (!expectedHash) return false;
  const candidate = normalizeRecoveryCode(code);
  if (candidate.length < 8) return false;
  const computed = hashRecoveryCode(phone10, candidate);
  const a = Buffer.from(computed, "hex");
  const b = Buffer.from(expectedHash, "hex");
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}
