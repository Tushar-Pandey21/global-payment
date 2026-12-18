import { SITE_URL } from './config';
import { COUNTRIES, getCountryBySlug } from './countries';
import { POLICIES, getPolicyBySlug } from './content';
import { SOLUTIONS, getSolutionBySlug } from './solutions';
import { COMPANY_SECTORS, getCompanySectorBySlug } from './industries';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  h1: string;
  canonical: string;
  noindex?: boolean;
}

const DEFAULT_SEO: RouteSeo = {
  path: '/',
  title: 'NixaFin | Cross-Border B2B Payments & Multi-Currency Settlement',
  description:
    'Collect, convert and pay out across borders for your business — 10 live currencies plus INR and BTN through our banking partners.',
  h1: 'Seamless finance, across every border.',
  canonical: `${SITE_URL}/`,
};

const STATIC_SEO: Record<string, Omit<RouteSeo, 'path' | 'canonical'>> = {
  '/': {
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
    h1: 'Seamless finance, across every border.',
  },
  '/countries': {
    title: 'Currencies & Corridors | NixaFin',
    description:
      '10 live currencies (USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED) plus INR and BTN collection and payout through our banking partners.',
    h1: '10 live currencies plus INR collection and payout.',
  },
  '/solutions': {
    title: 'Solutions | NixaFin',
    description:
      'Multi-Currency Account, Payin, Payout, and Named USD SWIFT solutions for B2B cross-border settlement.',
    h1: 'Cross-border payment solutions for your business.',
  },
  '/about': {
    title: 'About Us | NixaFin',
    description:
      'B2B cross-border settlement built out of GIFT City and Vadodara through our banking partners.',
    h1: 'B2B cross-border settlement built out of GIFT City.',
  },
  '/pricing': {
    title: 'Pricing Explained | NixaFin',
    description:
      'Pricing depends on corridor and volume. Indicative minimum USD 100,000 equivalent per conversion with all-in quotes shown upfront.',
    h1: 'Pricing depends on corridor and volume.',
  },
  '/onboarding': {
    title: 'Onboarding Documents | NixaFin',
    description:
      'KYB document checklists for businesses and regulated financial institutions opening a NixaFin settlement account.',
    h1: 'Document checklists for KYB & account opening.',
  },
  '/partners': {
    title: 'Partner Programme | NixaFin',
    description:
      'Partner with NixaFin across India and global corridors — built for exchange houses, PSPs, and banks.',
    h1: 'Partner with NixaFin across India & global corridors.',
  },
  '/case-studies': {
    title: 'Case Studies | NixaFin',
    description:
      'Verified client deployments shared with permission. Request corridor references for your industry.',
    h1: 'Verified client deployments, shared with permission.',
  },
  '/grievance': {
    title: 'Complaints & Grievance Contact | NixaFin',
    description:
      'Grievance Redressal Officer contact, email (grievance@nixafin.ai), and response timelines.',
    h1: 'Grievance contact & escalation timelines.',
  },
  '/contact': {
    title: 'Contact NixaFin | Request a Corridor Quote',
    description:
      'Request a B2B corridor quote or speak with our FX desk via WhatsApp, phone, or sales@nixafin.ai.',
    h1: 'Let’s talk about your payments',
  },
};

export function getSeoForPath(pathname: string): RouteSeo {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (STATIC_SEO[clean]) {
    return {
      path: clean,
      ...STATIC_SEO[clean],
      canonical: `${SITE_URL}${clean === '/' ? '/' : clean}`,
    };
  }

  if (clean.startsWith('/countries/')) {
    const slug = clean.split('/')[2];
    const c = getCountryBySlug(slug);
    if (c) {
      return {
        path: clean,
        title: `${c.name} (${c.currency}) B2B Payments | NixaFin`,
        description: `Pay businesses in ${c.name} in ${c.currencyName} via ${c.rail}. T+0* on cleared funds with complete documents.`,
        h1: `Send money to ${c.name}`,
        canonical: `${SITE_URL}${clean}`,
      };
    }
  }

  if (clean.startsWith('/solutions/')) {
    const slug = clean.split('/')[2];
    const s = getSolutionBySlug(slug);
    if (s) {
      return {
        path: clean,
        title: `${s.name} | NixaFin`,
        description: s.summary,
        h1: s.headline,
        canonical: `${SITE_URL}${clean}`,
      };
    }
  }

  if (clean.startsWith('/company/')) {
    const slug = clean.split('/')[2];
    const sec = getCompanySectorBySlug(slug);
    if (sec) {
      return {
        path: clean,
        title: `${sec.name} | NixaFin`,
        description: sec.summary,
        h1: sec.name,
        canonical: `${SITE_URL}${clean}`,
      };
    }
  }

  if (clean.startsWith('/policies/')) {
    const slug = clean.split('/')[2];
    const p = getPolicyBySlug(slug);
    if (p) {
      return {
        path: clean,
        title: `${p.title} | NixaFin`,
        description: p.summary,
        h1: p.title,
        canonical: `${SITE_URL}${clean}`,
      };
    }
  }

  return {
    path: clean,
    title: 'Page Not Found | NixaFin',
    description: 'The requested page could not be found.',
    h1: 'Page not found',
    canonical: `${SITE_URL}/`,
    noindex: true,
  };
}

export function getAllLiveRoutes(): string[] {
  return [
    ...Object.keys(STATIC_SEO),
    ...COUNTRIES.map((c) => `/countries/${c.slug}`),
    ...SOLUTIONS.map((s) => `/solutions/${s.slug}`),
    ...COMPANY_SECTORS.map((sec) => `/company/${sec.slug}`),
    ...POLICIES.map((p) => `/policies/${p.slug}`),
  ];
}
