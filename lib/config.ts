/**
 * Shared public & edge-safe application configuration.
 * Never place secret keys here — this module is imported by client components.
 */

/**
 * Toggle to enable/disable the login gate on package detail pages and interactive actions.
 * Set to `false` (or NEXT_PUBLIC_REQUIRE_LOGIN_FOR_PACKAGES=false) to disable gating globally.
 */
export const REQUIRE_LOGIN_FOR_PACKAGES =
  process.env.NEXT_PUBLIC_REQUIRE_LOGIN_FOR_PACKAGES !== "false";

function resolveWhatsAppDigits(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();

  if (!raw) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing required environment variable: NEXT_PUBLIC_WHATSAPP_NUMBER. Configure it in .env.local or deployment settings."
      );
    }
    throw new Error(
      "Missing NEXT_PUBLIC_WHATSAPP_NUMBER in environment. Please add it to .env.local."
    );
  }

  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length >= 11 && digits.length <= 15) {
    return digits;
  }

  throw new Error(
    `Invalid NEXT_PUBLIC_WHATSAPP_NUMBER format: "${raw}". Expected Indian number with country code (e.g. 918870382989).`
  );
}

function formatDisplayPhone(digits: string): string {
  if (digits.startsWith("91") && digits.length === 12) {
    const local = digits.slice(2);
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return `+${digits}`;
}

export const WHATSAPP_NUMBER = resolveWhatsAppDigits();
export const TEL_NUMBER = `+${WHATSAPP_NUMBER}`;
export const TEL_HREF = `tel:${TEL_NUMBER}`;
export const DISPLAY_PHONE = formatDisplayPhone(WHATSAPP_NUMBER);

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
