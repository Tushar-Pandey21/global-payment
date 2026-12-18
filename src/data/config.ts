export const SITE_DOMAIN = 'nixafin.com';
export const SITE_URL = `https://${SITE_DOMAIN}`;

export const LIVE_CURRENCIES = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'AUD',
  'SGD',
  'HKD',
  'CAD',
  'CHF',
  'AED',
  'BTN',
  'INR',
] as const;

export const LIVE_CURRENCY_SET = new Set<string>(LIVE_CURRENCIES);

export const INDICATIVE_TERMS = {
  minConversionUsd: 100_000,
  minConversionLabel: 'USD 100,000',
  defaultInrAmount: 10_000_000, // ₹1,00,00,000 (>= USD 100,000 equivalent)
  conversionCutoffIst: '1:30 PM IST',
  inrCreditIst: '3:30 PM IST',
  settlementLabel: 'T+0* on cleared funds',
  settlementFootnote:
    '* Terms and conditions apply. T+0 applies to cleared funds with complete documents and confirmation. Indicative information only, not an offer.',
} as const;

// Shared illustrative example rates (not live quotes)
export const EXAMPLE_RATES = {
  USD_INR: 83.5,
  AED_INR: 22.74,
  INR_AED: 0.04398,
  EUR_INR: 90.76,
  GBP_INR: 105.7,
} as const;
