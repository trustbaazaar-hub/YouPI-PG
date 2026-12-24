/**
 * Centralized White-Label Branding Configuration — Trust Baazaar Pay
 *
 * Every value can be overridden with an environment variable so the
 * brand can be changed per deployment (staging / production) without
 * touching code. Defaults below are the Trust Baazaar brand.
 *
 * IMPORTANT: Set the TB_* support/logo variables before going live.
 * The defaults are placeholders until the owner confirms them.
 */
const env = (key, fallback) => {
  const v = typeof process !== 'undefined' && process.env ? process.env[key] : undefined;
  return v && String(v).trim() !== '' ? String(v).trim() : fallback;
};

const supportEmail = env('TB_SUPPORT_EMAIL', 'support@trustbaazaar.in');
const supportPhone = env('TB_SUPPORT_PHONE', '+91 00000 00000');

export const BRANDING_CONFIG = Object.freeze({
  businessName: env('TB_BUSINESS_NAME', 'Trust Baazaar'),
  poweredBy: env('TB_POWERED_BY', 'Trust Baazaar Pay'),
  appName: env('TB_APP_NAME', 'Trust Baazaar Pay'),
  supportEmail,
  supportEmails: Object.freeze([supportEmail]),
  supportPhone,
  supportMobiles: Object.freeze([supportPhone]),
  logoUrl: env('TB_LOGO_URL', ''),
  primaryColor: env('TB_PRIMARY_COLOR', '#2563eb'),
  sidebarNotice: 'Fast & Secure 256-Bit Bank Encryption',
  trustBadgeText: 'Verified Business · Powered by Trust Baazaar Pay',
  counterInstructions: 'Please visit the billing counter and present this screen to the cashier.',
  cardCounterInstructions: 'Please swipe, insert, or tap your credit or debit card on the store POS terminal at the billing desk.',
});
