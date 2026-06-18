// Strip HTML tags and dangerous characters to prevent XSS in stored text
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')          // remove HTML tags
    .replace(/javascript:/gi, '')     // strip JS protocol
    .replace(/on\w+\s*=/gi, '')       // strip event handlers
    .trim()
}

// Sanitize for safe SQL LIKE queries (escape %, _, \)
export function sanitizeLike(input: string): string {
  return input.replace(/[%_\\]/g, '\\$&').trim()
}

// Normalize Persian/Arabic digits to Latin digits
export function normalizePersianDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - '۰'.charCodeAt(0)))
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - '٠'.charCodeAt(0)))
}

// Normalize Iranian phone numbers to 09xxxxxxxxx format
export function normalizePhone(input: string): string {
  const digits = normalizePersianDigits(input).replace(/\D/g, '')
  if (digits.startsWith('98') && digits.length === 12) return '0' + digits.slice(2)
  if (digits.startsWith('9') && digits.length === 10) return '0' + digits
  return digits
}

// Slugify Persian + Latin text
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w؀-ۿ-]/g, '')
    .replace(/-+/g, '-')
}

// Truncate text safely
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  return text.slice(0, max).trimEnd() + '…'
}
