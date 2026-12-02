/**
 * Normalizes an Indian 10-digit mobile number from inputs like:
 * "+91 88703 82989", "918870382989", "08870382989", "8870382989".
 * Returns null if not a valid 10-digit Indian mobile starting with 6-9.
 */
export function normalizeIndianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let normalized = digits;

  if (digits.length === 12 && digits.startsWith("91")) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    normalized = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return null;
  }
  return normalized;
}

export function formatIndianPhoneDisplay(phone10: string): string {
  const norm = normalizeIndianPhone(phone10);
  if (!norm) return phone10;
  return `+91 ${norm.slice(0, 5)} ${norm.slice(5)}`;
}
