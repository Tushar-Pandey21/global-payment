export type Region = 'Asia' | 'Middle East' | 'Africa' | 'Europe' | 'Americas';
export type CountryStatus = 'Live' | 'Coming soon';

export const LIVE_CURRENCIES = new Set([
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
]);

export interface Country {
  slug: string;
  name: string;
  the: string;
  flag: string;
  region: Region;
  currency: string;
  currencyName: string;
  status: CountryStatus;
  rail: string;
  settlement: string;
  payoutMethod: string;
  perUsd: number;
  photo: string;
  caption: string;
}

export interface RegionPricing {
  sendFee: number;
  receiveFee: number;
  margin: number;
  limit: string;
}

export const REGIONS: Region[] = ['Asia', 'Middle East', 'Africa', 'Europe', 'Americas'];

export const REGION_PRICING: Record<Region, RegionPricing> = {
  Asia: { sendFee: 0.45, receiveFee: 0.3, margin: 0.3, limit: '$250,000' },
  'Middle East': { sendFee: 0.4, receiveFee: 0.25, margin: 0.25, limit: '$500,000' },
  Africa: { sendFee: 0.75, receiveFee: 0.5, margin: 0.6, limit: '$100,000' },
  Europe: { sendFee: 0.4, receiveFee: 0.25, margin: 0.25, limit: '$500,000' },
  Americas: { sendFee: 0.45, receiveFee: 0.3, margin: 0.35, limit: '$500,000' },
};

function c(
  currency: string,
  flag: string,
  name: string,
  region: Region,
  rail: string,
  settlement: string,
  payoutMethod: string,
  perUsd: number,
  currencyName: string,
  photo: string,
  caption: string,
  the = name
): Country {
  const isLive = LIVE_CURRENCIES.has(currency);
  return {
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    the,
    flag,
    region,
    currency,
    currencyName,
    status: isLive ? 'Live' : 'Coming soon',
    rail,
    settlement: isLive ? settlement : 'Coming soon',
    payoutMethod,
    perUsd,
    photo,
    caption,
  };
}

export const COUNTRIES: Country[] = [
  c('SGD', 'sg', 'Singapore', 'Asia', 'FAST', 'T+0* on cleared funds', 'Bank account', 1.34, 'Singapore dollar', '/photos/singapore-1.jpg', 'Marina Bay, Singapore'),
  c('HKD', 'hk', 'Hong Kong', 'Asia', 'FPS', 'T+0* on cleared funds', 'Bank account or FPS ID', 7.8, 'Hong Kong dollar', '/photos/hong-kong-1.jpg', 'Victoria Harbour, Hong Kong'),
  c('JPY', 'jp', 'Japan', 'Asia', 'Zengin', 'Next business day', 'Bank account', 151.3, 'Japanese yen', '/photos/japan-1.jpg', 'Tokyo skyline'),
  c('PHP', 'ph', 'Philippines', 'Asia', 'InstaPay', 'Coming soon', 'Bank account', 57.2, 'Philippine peso', '/photos/philippines-1.jpg', 'Manila Bay', 'the Philippines'),
  c('VND', 'vn', 'Vietnam', 'Asia', 'Napas 247', 'Coming soon', 'Bank account', 25300, 'Vietnamese dong', '/photos/vietnam-1.jpg', 'Ho Chi Minh City'),
  c('IDR', 'id', 'Indonesia', 'Asia', 'BI-FAST', 'Coming soon', 'Bank account or e-wallet', 15700, 'Indonesian rupiah', '/photos/indonesia-1.jpg', 'Jakarta skyline'),

  c('AED', 'ae', 'United Arab Emirates', 'Middle East', 'UAEFTS', 'T+0* on cleared funds', 'Bank account (IBAN)', 3.6725, 'UAE dirham', '/photos/uae-1.jpg', 'Abras on Dubai Creek', 'the UAE'),
  c('SAR', 'sa', 'Saudi Arabia', 'Middle East', 'SARIE', 'Coming soon', 'Bank account (IBAN)', 3.75, 'Saudi riyal', '/photos/saudi-arabia-1.jpg', 'Riyadh at dusk'),
  c('QAR', 'qa', 'Qatar', 'Middle East', 'QPS', 'Coming soon', 'Bank account (IBAN)', 3.64, 'Qatari riyal', '/photos/qatar-1.jpg', 'Dhow harbour, Doha'),
  c('OMR', 'om', 'Oman', 'Middle East', 'ACH Oman', 'Coming soon', 'Bank account', 0.385, 'Omani rial', '/photos/oman-1.jpg', 'Muttrah Corniche, Muscat'),
  c('BHD', 'bh', 'Bahrain', 'Middle East', 'Fawri+', 'Coming soon', 'Bank account (IBAN)', 0.376, 'Bahraini dinar', '/photos/bahrain-1.jpg', 'Manama skyline'),
  c('KWD', 'kw', 'Kuwait', 'Middle East', 'KASSIP', 'Coming soon', 'Bank account (IBAN)', 0.307, 'Kuwaiti dinar', '/photos/kuwait-1.jpg', 'Kuwait Towers'),

  c('KES', 'ke', 'Kenya', 'Africa', 'M-Pesa and PesaLink', 'Coming soon', 'Bank account or M-Pesa', 129.4, 'Kenyan shilling', '/photos/kenya-1.jpg', 'Nairobi'),
  c('NGN', 'ng', 'Nigeria', 'Africa', 'NIP', 'Coming soon', 'Bank account', 1550, 'Nigerian naira', '/photos/nigeria-1.jpg', 'Lagos'),
  c('ZAR', 'za', 'South Africa', 'Africa', 'RTC', 'Coming soon', 'Bank account', 18.2, 'South African rand', '/photos/south-africa-1.jpg', 'Cape Town from above'),
  c('GHS', 'gh', 'Ghana', 'Africa', 'GhIPSS and mobile money', 'Coming soon', 'Bank account or mobile money', 15.4, 'Ghanaian cedi', '/photos/ghana-1.jpg', 'Accra, Ghana'),
  c('UGX', 'ug', 'Uganda', 'Africa', 'Mobile money', 'Coming soon', 'Mobile money or bank account', 3700, 'Ugandan shilling', '/photos/uganda-1.jpg', 'Kampala, Uganda'),
  c('TZS', 'tz', 'Tanzania', 'Africa', 'TIPS and mobile money', 'Coming soon', 'Mobile money or bank account', 2650, 'Tanzanian shilling', '/photos/tanzania-1.jpg', 'Dar es Salaam harbour'),

  c('EUR', 'eu', 'Eurozone', 'Europe', 'SEPA', 'T+0* on cleared funds', 'IBAN', 0.92, 'Euro', '/photos/eurozone-1.jpg', 'Frankfurt financial district', 'the Eurozone'),
  c('GBP', 'gb', 'United Kingdom', 'Europe', 'Faster Payments', 'T+0* on cleared funds', 'Sort code and account number', 0.79, 'Pound sterling', '/photos/uk-1.jpg', 'London', 'the UK'),
  c('CHF', 'ch', 'Switzerland', 'Europe', 'SIC', 'Next business day', 'IBAN', 0.88, 'Swiss franc', '/photos/switzerland-1.jpg', 'Zurich'),
  c('PLN', 'pl', 'Poland', 'Europe', 'Express Elixir', 'Coming soon', 'IBAN', 3.98, 'Polish zloty', '/photos/poland-1.jpg', 'Warsaw'),
  c('SEK', 'se', 'Sweden', 'Europe', 'Bankgirot', 'Coming soon', 'IBAN', 10.6, 'Swedish krona', '/photos/sweden-1.jpg', 'Stockholm'),
  c('NOK', 'no', 'Norway', 'Europe', 'NICS', 'Coming soon', 'IBAN', 10.9, 'Norwegian krone', '/photos/norway-1.jpg', 'Oslo'),

  c('USD', 'us', 'United States', 'Americas', 'ACH and Fedwire', 'T+0* on cleared funds', 'Routing and account number', 1, 'US dollar', '/photos/usa-1.jpg', 'New York', 'the US'),
  c('CAD', 'ca', 'Canada', 'Americas', 'Interac and EFT', 'T+0* on cleared funds', 'Transit and account number', 1.37, 'Canadian dollar', '/photos/canada-1.jpg', 'Toronto'),
  c('MXN', 'mx', 'Mexico', 'Americas', 'SPEI', 'Coming soon', 'CLABE', 19.9, 'Mexican peso', '/photos/mexico-1.jpg', 'Mexico City'),
  c('BRL', 'br', 'Brazil', 'Americas', 'PIX', 'Coming soon', 'PIX key or bank account', 5.6, 'Brazilian real', '/photos/brazil-1.jpg', 'São Paulo'),
  c('COP', 'co', 'Colombia', 'Americas', 'ACH Colombia', 'Coming soon', 'Bank account', 4050, 'Colombian peso', '/photos/colombia-1.jpg', 'Bogotá'),
  c('CLP', 'cl', 'Chile', 'Americas', 'TEF', 'Coming soon', 'Bank account', 940, 'Chilean peso', '/photos/chile-1.jpg', 'Santiago'),
];

export interface CorridorEntity {
  flag: string;
  slug: string;
  name: string;
  the: string;
  currency: string;
  currencyName: string;
  perUsd: number;
  settlement: string;
  rail: string;
  photo: string;
  caption: string;
  country?: Country;
}

export const INDIA_ENTITY: CorridorEntity = {
  flag: 'in',
  slug: 'india',
  name: 'India',
  the: 'India',
  currency: 'INR',
  currencyName: 'Indian rupee',
  perUsd: 84.2,
  settlement: 'Under 2 hours',
  rail: 'UPI & RTGS',
  photo: '/photos/india-2.jpg',
  caption: 'Gateway of India, Mumbai',
};

export const ALL_CORRIDOR_ENTITIES: CorridorEntity[] = [
  INDIA_ENTITY,
  ...COUNTRIES.map((country) => ({
    flag: country.flag,
    slug: country.slug,
    name: country.name,
    the: country.the,
    currency: country.currency,
    currencyName: country.currencyName,
    perUsd: country.perUsd,
    settlement: country.settlement,
    rail: country.rail,
    photo: country.photo,
    caption: country.caption,
    country,
  })),
];

export const POPULAR_FLAGS = ['ae', 'qa', 'us', 'gb', 'sg', 'sa', 'ca', 'eu'];

export function getCountryBySlug(slug?: string): Country | undefined {
  return COUNTRIES.find((country) => country.slug === slug);
}

export function getCorridorEntity(flagOrSlug?: string | null, fallback = 'in'): CorridorEntity {
  if (!flagOrSlug) {
    return ALL_CORRIDOR_ENTITIES.find((e) => e.flag === fallback) ?? INDIA_ENTITY;
  }
  const q = flagOrSlug.toLowerCase().trim();
  const aliases: Record<string, string> = {
    uae: 'ae',
    'united-arab-emirates': 'ae',
    uk: 'gb',
    'united-kingdom': 'gb',
    us: 'us',
    usa: 'us',
    'united-states': 'us',
    india: 'in',
  };
  const resolved = aliases[q] ?? q;
  return (
    ALL_CORRIDOR_ENTITIES.find(
      (e) => e.flag === resolved || e.slug === resolved || e.name.toLowerCase() === q
    ) ??
    ALL_CORRIDOR_ENTITIES.find((e) => e.flag === fallback) ??
    INDIA_ENTITY
  );
}
