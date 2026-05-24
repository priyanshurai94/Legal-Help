export function normalizeIndianPhone(input: string): string {
  let digits = input.replace(/[\s\-().+]/g, "");

  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  return digits;
}

export function validateIndianPhone(input: string): {
  valid: boolean;
  error?: string;
  normalized?: string;
} {
  const trimmed = input.trim();

  if (!trimmed) {
    return { valid: false, error: "Phone number is required" };
  }

  const digits = normalizeIndianPhone(trimmed);

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      error: "Enter a valid 10-digit Indian mobile number (e.g. 9876543210)",
    };
  }

  return { valid: true, normalized: digits };
}

export function formatPhoneForDisplay(digits: string): string {
  if (digits.length === 10) {
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return digits;
}
