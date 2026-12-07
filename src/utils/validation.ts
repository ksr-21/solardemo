export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  state: string;
  city: string;
  customerType: string;
  monthlyBill: string;
  interestedService: string;
  additionalRequirements: string;
  formType?: 'consultation' | 'quotation' | 'residential' | 'commercial' | 'international';
  country?: string;
  /** Hidden honeypot field: must remain empty */
  website?: string;
  /** Timestamp when form loaded (ms) for basic automated bot speed check */
  formLoadedAt?: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryPayload | 'form', string>>;
  isSuspectedSpam: boolean;
  sanitized?: Omit<EnquiryPayload, 'website' | 'formLoadedAt'>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{7,19}$/;

export function sanitizeText(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

export function validateEnquiryPayload(
  payload: Partial<EnquiryPayload>,
  options: { checkTiming?: boolean; nowMs?: number } = {}
): ValidationResult {
  const errors: ValidationResult['errors'] = {};

  // Spam check 1: Honeypot field filled
  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot.length > 0) {
    return {
      valid: false,
      errors: { form: 'Submission could not be processed.' },
      isSuspectedSpam: true,
    };
  }

  // Spam check 2: Instant bot submission (< 1.2s after form mount when enabled)
  if (options.checkTiming && typeof payload.formLoadedAt === 'number') {
    const elapsed = (options.nowMs ?? Date.now()) - payload.formLoadedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return {
        valid: false,
        errors: { form: 'Please take a moment to review your details before submitting.' },
        isSuspectedSpam: true,
      };
    }
  }

  const fullName = sanitizeText(payload.fullName, 120);
  const phone = sanitizeText(payload.phone, 30);
  const email = sanitizeText(payload.email, 160).toLowerCase();
  const state = sanitizeText(payload.state, 80);
  const city = sanitizeText(payload.city, 80);
  const customerType = sanitizeText(payload.customerType, 60);
  const monthlyBill = sanitizeText(payload.monthlyBill, 40);
  const interestedService = sanitizeText(payload.interestedService, 100);
  const additionalRequirements = sanitizeText(payload.additionalRequirements, 1200);
  const country = sanitizeText(payload.country || 'India', 80);
  const formType = payload.formType || 'consultation';

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!PHONE_REGEX.test(phone) || digitsOnly.length < 8 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number with country or area code.';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!state) {
    errors.state = 'Please select your state or region.';
  }

  if (city.length < 2) {
    errors.city = 'Please enter your city or town.';
  }

  if (!customerType) {
    errors.customerType = 'Please select a customer type.';
  }

  if (!monthlyBill) {
    errors.monthlyBill = 'Please provide your approximate monthly electricity bill.';
  }

  if (!interestedService) {
    errors.interestedService = 'Please select the solar service you are interested in.';
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    errors,
    isSuspectedSpam: false,
    sanitized: valid
      ? {
          fullName,
          phone,
          email,
          state,
          city,
          customerType,
          monthlyBill,
          interestedService,
          additionalRequirements,
          country,
          formType,
        }
      : undefined,
  };
}

/**
 * Validates that an outbound webhook URL is safe (HTTPS only, non-loopback, non-private IP)
 * to prevent SSRF when operators configure ENQUIRY_WEBHOOK_URL.
 */
export function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
