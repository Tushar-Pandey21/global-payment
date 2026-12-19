import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://nixafin.com';

// Read live slugs directly from data files to keep sitemap & prerender in sync
const countriesSrc = fs.readFileSync(path.resolve('src/data/countries.ts'), 'utf8');
const solutionsSrc = fs.readFileSync(path.resolve('src/data/solutions.ts'), 'utf8');
const industriesSrc = fs.readFileSync(path.resolve('src/data/industries.ts'), 'utf8');
const contentSrc = fs.readFileSync(path.resolve('src/data/content.ts'), 'utf8');

function extractMatches(src, regex) {
  const out = [];
  let m;
  while ((m = regex.exec(src)) !== null) out.push(m[1]);
  return out;
}

const countryRows = [];
{
  const rx = /c\(\s*'([A-Z]{3})'\s*,\s*'[^']+'\s*,\s*'([^']+)'/g;
  let m;
  while ((m = rx.exec(countriesSrc)) !== null) {
    const currency = m[1];
    const name = m[2];
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    countryRows.push({ currency, name, slug });
  }
}

const solutionSlugs = extractMatches(solutionsSrc, /slug:\s*'([^']+)'/g);
const companySlugs = extractMatches(industriesSrc, /slug:\s*'([^']+)'/g);
const policySlugs = extractMatches(contentSrc, /slug:\s*'([^']+)'/g);

const staticRoutes = [
  {
    path: '/',
    title: 'NixaFin | Cross-Border B2B Payments & Multi-Currency Settlement',
    description:
      'Collect, convert and pay out across borders for your business — 10 live currencies plus INR and BTN through our banking partners.',
    h1: 'Seamless finance, across every border.',
  },
  {
    path: '/countries',
    title: 'Currencies & Corridors | NixaFin',
    description:
      '10 live currencies (USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED) plus INR and BTN collection and payout through our banking partners.',
    h1: '10 live currencies plus INR collection and payout.',
  },
  {
    path: '/solutions',
    title: 'Solutions | NixaFin',
    description:
      'Multi-Currency Account, Payin, Payout, and Named USD SWIFT solutions for B2B cross-border settlement.',
    h1: 'Cross-border payment solutions for your business.',
  },
  {
    path: '/about',
    title: 'About Us | NixaFin',
    description:
      'B2B cross-border settlement built out of GIFT City and Vadodara through our banking partners.',
    h1: 'B2B cross-border settlement built out of GIFT City.',
  },
  {
    path: '/pricing',
    title: 'Pricing Explained | NixaFin',
    description:
      'Pricing depends on corridor and volume. Indicative minimum USD 100,000 equivalent per conversion with all-in quotes shown upfront.',
    h1: 'Pricing depends on corridor and volume.',
  },
  {
    path: '/onboarding',
    title: 'Onboarding Documents | NixaFin',
    description:
      'KYB document checklists for businesses and regulated financial institutions opening a NixaFin settlement account.',
    h1: 'Document checklists for KYB & account opening.',
  },
  {
    path: '/partners',
    title: 'Partner Programme | NixaFin',
    description:
      'Partner with NixaFin across India and global corridors — built for exchange houses, PSPs, and banks.',
    h1: 'Partner with NixaFin across India & global corridors.',
  },
  {
    path: '/case-studies',
    title: 'Case Studies | NixaFin',
    description:
      'Verified client deployments shared with permission. Request corridor references for your industry.',
    h1: 'Verified client deployments, shared with permission.',
  },
  {
    path: '/grievance',
    title: 'Complaints & Grievance Contact | NixaFin',
    description:
      'Grievance Redressal Officer contact, email (grievance@nixafin.ai), and response timelines.',
    h1: 'Grievance contact & escalation timelines.',
  },
  {
    path: '/contact',
    title: 'Contact NixaFin | Request a Corridor Quote',
    description:
      'Request a B2B corridor quote or speak with our FX desk via WhatsApp, phone, or sales@nixafin.ai.',
    h1: 'Let’s talk about your payments',
  },
];

const routes = [
  ...staticRoutes,
  ...countryRows.map((c) => ({
    path: `/countries/${c.slug}`,
    title: `${c.name} (${c.currency}) B2B Payments | NixaFin`,
    description: `Pay businesses in ${c.name} in ${c.currency} via SWIFT or local bank transfer. T+0* on cleared funds with complete documents.`,
    h1: `Send money to ${c.name}`,
  })),
  ...solutionSlugs.map((slug) => ({
    path: `/solutions/${slug}`,
    title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())} | NixaFin`,
    description: 'B2B cross-border payment and settlement solution by NixaFin.',
    h1: slug === 'virtual-account' ? 'One multi-currency settlement account in your company name.' : slug,
  })),
  ...companySlugs.map((slug) => ({
    path: `/company/${slug}`,
    title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())} | NixaFin`,
    description: 'Cross-border settlement infrastructure for B2B industries.',
    h1: slug,
  })),
  ...policySlugs.map((slug) => ({
    path: `/policies/${slug}`,
    title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase())} | NixaFin`,
    description: 'NixaFin policy and compliance documentation.',
    h1: slug.replace(/-/g, ' '),
  })),
];

const distDir = path.resolve('dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderHtml(route, is404 = false) {
  const canonical = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const ogImage = `${SITE_URL}/media/nixafin-film-poster-sm.jpg`;
  const headTags = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="keywords" content="swift payment, inr currency exchange, international wire transfer, cross-border payments, multi-currency account, multi-currency settlement accounts, international payouts, fx conversion, forex services for business" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    is404 ? `<meta name="robots" content="noindex, nofollow" />` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      `<div id="root"><main class="mx-auto max-w-4xl px-6 py-16"><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.description)}</p></main></div>`
    );
  return out;
}

for (const route of routes) {
  const html = renderHtml(route, false);
  if (route.path === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
  } else {
    const targetDir = path.join(distDir, route.path.slice(1));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html);
  }
}

// 404.html for unknown routes
fs.writeFileSync(
  path.join(distDir, '404.html'),
  renderHtml(
    {
      path: '/',
      title: 'Page Not Found | NixaFin',
      description: 'The requested page could not be found.',
      h1: 'This page doesn’t exist.',
    },
    true
  )
);

// sitemap.xml with only live routes
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
console.log(`Prerendered ${routes.length} routes + 404.html + sitemap.xml`);
