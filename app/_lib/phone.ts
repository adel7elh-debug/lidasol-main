// Accept local and international formats, counting digits separately from separators.
export function validPhone(value: string) {
  const raw = value.trim();
  if (!/^\+?\d[\d\s().-]*\d$/.test(raw) || raw.length > 30) return false;
  const digits = raw.replace(/\D/g, "").replace(/^00/, "");
  return digits.length >= 8 && digits.length <= 15 && !/^0+$/.test(digits);
}
