export interface PhoneValidationResult {
  valid: boolean;
  error?: string;
  normalized?: string;
}

export function validateIndianPhone(phone: string): PhoneValidationResult {
  const cleaned = phone.replace(/[\s\-().]/g, "");

  let digits = cleaned;
  if (digits.startsWith("+91")) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      error: "Enter a valid 10-digit Indian mobile number",
    };
  }

  return { valid: true, normalized: digits };
}
