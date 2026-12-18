import { EXAMPLE_RATES, LIVE_CURRENCY_SET } from './config';

export type Region = 'Asia' | 'Middle East' | 'Europe' | 'Americas' | 'Oceania';
export type CountryStatus = 'Live';

export const LIVE_CURRENCIES = LIVE_CURRENCY_SET;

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

export const REGIONS: Region[] = ['Asia', 'Middle East', 'Europe', 'Americas', 'Oceania'];

export const REGION_PRICING: Record<Region, RegionPricing> = {
  Asia: { sendFee: 0.45, receiveFee: 0.3, margin: 0.3, limit: 'Quote based' },
  'Middle East': { sendFee: 0.4, receiveFee: 0.25, margin: 0.25, limit: 'Quote based' },
  Europe: { sendFee: 0.4, receiveFee: 0.25, margin: 0.25, limit: 'Quote based' },
  Americas: { sendFee: 0.45, receiveFee: 0.3, margin: 0.35, limit: 'Quote based' },
  Oceania: { sendFee: 0.45, receiveFee: 0.3, margin: 0.3, limit: 'Quote based' },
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
  return {
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    the,
    flag,
    region,
    currency,
    currencyName,
    status: 'Live',
    rail,
    settlement,
    payoutMethod,
    perUsd,
    photo,
    caption,
  };
}

export const COUNTRIES: Country[] = [
  c('INR', 'in', 'India', 'Asia', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Bank account', EXAMPLE_RATES.USD_INR, 'Indian rupee', '/photos/india-2.jpg', 'Gateway of India, Mumbai'),
  c('SGD', 'sg', 'Singapore', 'Asia', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Bank account', 1.34, 'Singapore dollar', '/photos/singapore-1.jpg', 'Marina Bay, Singapore'),
  c('HKD', 'hk', 'Hong Kong', 'Asia', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Bank account', 7.8, 'Hong Kong dollar', '/photos/hong-kong-1.jpg', 'Victoria Harbour, Hong Kong'),
  c('JPY', 'jp', 'Japan', 'Asia', 'SWIFT or local bank transfer', 'Typical times vary by corridor', 'Bank account', 151.3, 'Japanese yen', '/photos/japan-1.jpg', 'Tokyo skyline'),
  c('BTN', 'bt', 'Bhutan', 'Asia', 'SWIFT or local bank transfer', 'Typical times vary by corridor', 'Bank account', EXAMPLE_RATES.USD_INR, 'Bhutanese ngultrum', '/photos/india-1.jpg', 'Thimphu / Regional trade corridor'),

  c('AED', 'ae', 'United Arab Emirates', 'Middle East', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Bank account (IBAN)', 3.6725, 'UAE dirham', '/photos/uae-1.jpg', 'Abras on Dubai Creek', 'the UAE'),

  c('AUD', 'au', 'Australia', 'Oceania', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Bank account', 1.53, 'Australian dollar', '/photos/singapore-1.jpg', 'Sydney harbour'),

  c('EUR', 'eu', 'Eurozone', 'Europe', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'IBAN', 0.92, 'Euro', '/photos/eurozone-1.jpg', 'Frankfurt financial district', 'the Eurozone'),
  c('GBP', 'gb', 'United Kingdom', 'Europe', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Sort code and account number', 0.79, 'Pound sterling', '/photos/uk-1.jpg', 'London', 'the UK'),
  c('CHF', 'ch', 'Switzerland', 'Europe', 'SWIFT or local bank transfer', 'Typical times vary by corridor', 'IBAN', 0.88, 'Swiss franc', '/photos/switzerland-1.jpg', 'Zurich'),

  c('USD', 'us', 'United States', 'Americas', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Routing and account number', 1, 'US dollar', '/photos/usa-1.jpg', 'New York', 'the US'),
  c('CAD', 'ca', 'Canada', 'Americas', 'SWIFT or local bank transfer', 'T+0* on cleared funds', 'Transit and account number', 1.37, 'Canadian dollar', '/photos/canada-1.jpg', 'Toronto'),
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
  perUsd: EXAMPLE_RATES.USD_INR,
  settlement: 'T+0* on cleared funds',
  rail: 'SWIFT or local bank transfer',
  photo: '/photos/india-2.jpg',
  caption: 'Gateway of India, Mumbai',
};

export const ALL_CORRIDOR_ENTITIES: CorridorEntity[] = COUNTRIES.map((country) => ({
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
}));

export const POPULAR_FLAGS = ['ae', 'us', 'gb', 'sg', 'au', 'ca', 'eu', 'jp'];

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
