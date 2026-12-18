import { useId, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COUNTRIES, REGIONS, getCountryBySlug } from '../../data/countries';
import { SOLUTIONS, getSolutionBySlug } from '../../data/solutions';
import { COMPANY_SECTORS, getCompanySectorBySlug } from '../../data/industries';
import { CERTIFICATIONS, CONTACT, POLICIES } from '../../data/content';
import { FlagIcon } from '../ui/FlagIcon';
import { WorldMapCanvas } from '../ui/WorldMapCanvas';

const FOOTER_FLAGS = ['ae', 'gb', 'us', 'sg', 'sa', 'eu', 'ke', 'ca'];

const SOCIALS = [
  {
    href: 'https://x.com/nixafinai/',
    label: 'NixaFin on X',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
        <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" />
      </svg>
    ),
  },
  {
    href: 'https://www.linkedin.com/company/nixafinai/',
    label: 'NixaFin on LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21h-4V9.75Z" />
      </svg>
    ),
  },
  {
    href: 'https://www.instagram.com/nixafin.ai/',
    label: 'NixaFin on Instagram',
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  const { pathname } = useLocation();
  const [, section, slug] = pathname.split('/');
  const [subscribed, setSubscribed] = useState(false);
  const emailId = useId();

  let banner = {
    title: 'Ready to send your first transfer?',
    text: 'Collect from abroad, pay out in local currency, and see your quote before you confirm. Our team is with you from onboarding to payout.',
    cta: 'Get a quote',
  };

  if (section === 'countries' && slug) {
    const country = getCountryBySlug(slug);
    if (country) {
      banner = {
        title: `Ready to send money to ${country.name}?`,
        text: `See the fee, the exchange rate and the amount received in ${country.currency} before you confirm. Our FX desk is on WhatsApp if you need help.`,
        cta: `Get a quote for ${country.name}`,
      };
    }
  } else if (section === 'solutions' && slug) {
    const sol = getSolutionBySlug(slug);
    if (sol) {
      banner = {
        title: `Get started with ${sol.name}`,
        text: 'Get a quote before every transfer. Sending regularly or in volume? Talk to us about your needs.',
        cta: 'Get a quote',
      };
    }
  } else if (section === 'company' && slug) {
    const sector = getCompanySectorBySlug(slug);
    if (sector) {
      banner = {
        title: `Built for ${sector.name} teams`,
        text: 'Talk to our GIFT City & cross-border desk about corridors, global accounts, and wholesale FX pricing.',
        cta: 'Get a quote',
      };
    }
  } else if (section === 'countries') {
    banner = {
      title: 'Don’t see your country?',
      text: 'We add corridors based on what our customers need. Tell us where you trade and we’ll tell you what’s possible.',
      cta: 'Ask about a corridor',
    };
  }

  const columns = [
    {
      title: 'Solutions',
      links: SOLUTIONS.map((s) => ({ to: `/solutions/${s.slug}`, label: s.name })),
    },
    {
      title: 'Coverage',
      links: [
        ...REGIONS.map((r) => ({ to: '/countries', label: r })),
        { to: '/countries', label: `All ${COUNTRIES.length} countries` },
      ],
    },
    {
      title: 'Company',
      links: [
        { to: '/about', label: 'About us' },
        { to: '/pricing', label: 'Pricing explained' },
        { to: '/onboarding', label: 'Onboarding documents' },
        { to: '/partners', label: 'Partner programme' },
        { to: '/case-studies', label: 'Case studies' },
        { to: '/contact', label: 'Contact' },
        ...COMPANY_SECTORS.map((s) => ({ to: `/company/${s.slug}`, label: s.name })),
      ],
    },
    {
      title: 'Legal',
      links: [
        { to: '/regulatory', label: 'Regulatory status' },
        { to: '/grievance', label: 'Grievance contact' },
        ...POLICIES.map((p) => ({ to: `/policies/${p.slug}`, label: p.title })),
      ],
    },
  ];

  const showBanner = pathname !== '/contact';

  return (
    <footer className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--color-lavender)_0%,#EEEDFF_100%)] text-ink">
      <WorldMapCanvas />

      {showBanner && (
        <div className="mx-auto max-w-[1280px] px-4 pt-14 pb-12 sm:px-6 sm:pt-18 sm:pb-14 lg:px-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <div aria-hidden="true" className="flex -space-x-2">
              {FOOTER_FLAGS.map((code) => (
                <FlagIcon
                  key={code}
                  code={code}
                  className="aspect-square w-9 rounded-full ring-3 ring-lavender"
                />
              ))}
            </div>
            <h2 className="font-heading text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-ink">
              {banner.title}
            </h2>
            <p className="max-w-[40rem] text-[17px] leading-relaxed text-balance text-ink-soft">
              {banner.text}
            </p>
            <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-indigo pr-2 pl-6 text-[16px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_14px_30px_-14px_rgba(88,80,250,0.8)] transition-colors hover:bg-indigo-dark active:scale-[0.98]"
              >
                <span>{banner.cta}</span>
                <span className="grid size-10 place-items-center rounded-lg bg-white/15 transition-colors group-hover:bg-white/25">
                  <ArrowRight aria-hidden="true" className="size-4.5" />
                </span>
              </Link>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-6 text-[16px] font-semibold text-ink transition-colors hover:border-indigo/40"
              >
                <MessageCircle aria-hidden="true" className="size-5 text-indigo" />
                <span>WhatsApp our FX desk</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <div
        className={`mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 ${showBanner ? '' : 'pt-16'}`}
      >
        <div className="rounded-[28px] border border-line bg-white p-7 shadow-[0_30px_70px_-50px_rgba(21,20,43,0.4)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <Link to="/" aria-label="NixaFin home" className="inline-block w-fit">
                  <img
                    src="/logo.svg"
                    alt="NixaFin. Send. Spend. Anywhere."
                    width={196}
                    height={56}
                    className="h-14 w-auto sm:h-16"
                  />
                </Link>
                <p className="max-w-sm text-[15px] leading-relaxed text-muted-ink">
                  Send, collect and pay out across borders with NixaFin. See your quote before you
                  confirm.
                </p>
              </div>

              {subscribed ? (
                <p
                  role="status"
                  className="flex items-center gap-2 text-[14.5px] font-semibold text-emerald-700"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-emerald-600 text-white">
                    <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                  </span>
                  You’re subscribed. Watch your inbox for updates.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="flex flex-col gap-2"
                >
                  <label htmlFor={emailId} className="font-heading text-[18px] font-semibold text-ink">
                    Stay up to date
                  </label>
                  <p className="text-[14px] text-muted-ink">
                    New corridors, rate updates and product news. No spam.
                  </p>
                  <div className="mt-1 flex h-12 max-w-[360px] items-center gap-2 rounded-xl border border-field bg-white pr-1.5 pl-3.5 focus-within:border-indigo focus-within:ring-3 focus-within:ring-indigo/20">
                    <Mail aria-hidden="true" className="size-4.5 shrink-0 text-muted-ink" />
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Your work email"
                      className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted-ink focus-visible:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo text-white transition-colors hover:bg-indigo-dark"
                    >
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                </form>
              )}

              <ul className="flex gap-2" aria-label="Social media">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="grid size-10 place-items-center rounded-xl border border-line text-ink-soft transition-colors hover:border-indigo/40 hover:bg-lavender hover:text-indigo"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
              {columns.map((col) => (
                <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
                  <span className="mb-1 text-[13px] font-semibold text-muted-ink">{col.title}</span>
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="self-start text-[14.5px] text-ink-soft transition-colors hover:text-indigo"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 md:grid-cols-[1fr_1fr_auto] md:gap-10">
            {CONTACT.offices.map((o) => (
              <div key={o.entity} className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                <p className="text-[13.5px] leading-relaxed text-muted-ink">
                  <strong className="block font-semibold text-ink">{o.city}</strong>
                  {o.entity}
                  <br />
                  {o.address}
                </p>
              </div>
            ))}

            <ul
              aria-label="Licences and certifications"
              className="flex flex-wrap content-start gap-1.5 md:max-w-[220px] md:justify-end"
            >
              {CERTIFICATIONS.map((c) => (
                <li
                  key={c}
                  className="rounded-lg bg-lavender px-2.5 py-1 text-[12px] font-semibold text-ink-soft"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-7 text-[13px] text-muted-ink md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {POLICIES.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/policies/${p.slug}`}
                  className="transition-colors hover:text-indigo"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="max-w-2xl leading-relaxed text-balance md:text-right">
            © {new Date().getFullYear()} NixaFin. Services are provided through licensed partners.
            Availability and features vary by country.
          </p>
        </div>
      </div>
    </footer>
  );
}
