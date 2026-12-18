import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe2,
  Landmark,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Wallet,
  X,
} from 'lucide-react';
import { COUNTRIES, REGIONS, Region } from '../../data/countries';
import { SOLUTIONS } from '../../data/solutions';
import { COMPANY_SECTORS } from '../../data/industries';
import { CONTACT, POLICIES } from '../../data/content';
import { FlagIcon } from '../ui/FlagIcon';
import { NetworkGlobe } from '../ui/NetworkGlobe';

type MenuKey = 'countries' | 'solutions' | 'company' | 'resources' | null;

const EASE = [0.16, 1, 0.3, 1] as const;
const SOLUTION_ICONS = [Wallet, ArrowDownLeft, ArrowUpRight, Building2, Landmark];

function PlusMinus({ open, className = '' }: { open: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-block size-2.5 ${className}`}>
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
      <span
        className={`absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ${
          open ? 'scale-y-0' : 'scale-y-100'
        }`}
      />
    </span>
  );
}

function CountriesPanel() {
  const [query, setQuery] = useState('');
  const [openRegion, setOpenRegion] = useState<Region | null>(null);
  const searchId = useId();
  const q = query.trim().toLowerCase();
  const matches = q
    ? COUNTRIES.filter(
        (c) => c.name.toLowerCase().includes(q) || c.currency.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="grid grid-cols-[minmax(0,380px)_1fr]">
      <Link
        to="/countries"
        className="group relative flex flex-col justify-between overflow-hidden rounded-l-[22px] bg-lavender px-7 pt-2 pb-7"
      >
        <NetworkGlobe className="pointer-events-none mx-auto aspect-square w-[264px]" />
        <div className="relative -mt-2 flex flex-col gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-indigo/20 bg-white text-indigo transition-colors group-hover:bg-indigo group-hover:text-white">
            <ArrowRight aria-hidden="true" className="size-4" />
          </span>
          <span className="font-heading text-[24px] leading-tight font-semibold tracking-[-0.02em] text-ink">
            Explore our coverage
          </span>
          <span className="text-[14.5px] leading-relaxed text-muted-ink">
            Collect and pay out in {COUNTRIES.length} countries across {REGIONS.length} regions, over
            local payment rails.
          </span>
        </div>
      </Link>

      <div className="flex min-h-[420px] flex-col">
        <div className="flex items-center gap-3 border-b border-line bg-[#FAFAFD] px-6 py-4">
          <Search aria-hidden="true" className="size-4.5 text-muted-ink" />
          <label htmlFor={searchId} className="sr-only">
            Search for a country or currency
          </label>
          <input
            id={searchId}
            name="countrySearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a country or currency"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted-ink focus-visible:outline-none"
          />
        </div>

        <div className="max-h-[360px] flex-1 overflow-y-auto px-6 py-3">
          {q ? (
            matches.length ? (
              <ul className="grid grid-cols-2 gap-1 py-2">
                {matches.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/countries/${c.slug}`}
                      className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[14.5px] text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
                    >
                      <FlagIcon code={c.flag} className="aspect-square w-6 rounded-full" />
                      <span className="flex-1 truncate font-medium">{c.name}</span>
                      <span className="text-[12.5px] font-semibold text-muted-ink">
                        {c.currency}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-6 text-[14.5px] text-muted-ink">
                No country matches “{query}”.{' '}
                <Link to="/contact" className="font-semibold text-indigo-dark underline">
                  Ask about a corridor
                </Link>
              </p>
            )
          ) : (
            <ul className="flex flex-col">
              {REGIONS.map((region) => {
                const list = COUNTRIES.filter((c) => c.region === region);
                const isOpen = openRegion === region;
                return (
                  <li key={region} className="border-b border-line last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenRegion(isOpen ? null : region)}
                      className="flex w-full items-center gap-3 py-3.5 text-left font-heading text-[17px] font-semibold text-ink transition-colors hover:text-indigo-dark"
                    >
                      <PlusMinus open={isOpen} className="text-muted-ink" />
                      <span>{region}</span>
                      <span className="text-[14px] font-medium text-muted-ink">
                        [{list.length}]
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="grid grid-cols-2 gap-1 overflow-hidden pb-3 pl-5"
                        >
                          {list.map((c) => (
                            <li key={c.slug}>
                              <Link
                                to={`/countries/${c.slug}`}
                                className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[14.5px] text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
                              >
                                <FlagIcon code={c.flag} className="aspect-square w-6 rounded-full" />
                                <span className="flex-1 truncate font-medium">{c.name}</span>
                                <span className="text-[12.5px] font-semibold text-muted-ink">
                                  {c.currency}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function SolutionsPanel() {
  return (
    <ul className="grid grid-cols-3">
      {SOLUTIONS.map((sol, idx) => {
        const Icon = SOLUTION_ICONS[idx] ?? Globe2;
        return (
          <li
            key={sol.slug}
            className="border-r border-b border-line md:[&:nth-child(3n)]:border-r-0 [&:nth-last-child(-n+3)]:border-b-0"
          >
            <Link
              to={`/solutions/${sol.slug}`}
              className="group flex h-full flex-col gap-2.5 p-6 transition-colors hover:bg-lavender/50"
            >
              <span
                className={`grid size-10 place-items-center rounded-xl ${sol.tone.tile} ${sol.tone.icon}`}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="mt-1 flex items-center gap-1.5 font-heading text-[19px] font-semibold tracking-[-0.015em] text-ink">
                {sol.name}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 -translate-x-1 text-indigo opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
              <span className="text-[14px] leading-relaxed text-muted-ink">{sol.summary}</span>
            </Link>
          </li>
        );
      })}
      <li>
        <Link
          to="/solutions"
          className="group flex h-full flex-col justify-between gap-6 rounded-br-[22px] bg-lavender p-7"
        >
          <span className="font-heading text-[19px] font-semibold tracking-[-0.015em] text-ink">
            Not sure which one you need?
          </span>
          <span className="flex items-center gap-2 text-[14.5px] font-semibold text-indigo-dark">
            Compare all solutions
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </li>
    </ul>
  );
}

const COMPANY_LINKS = [
  { to: '/about', label: 'About us', text: 'Our two entities, leadership & GIFT City desk.' },
  { to: '/pricing', label: 'Pricing', text: 'How quotes, minimums & corridor pricing work.' },
  { to: '/partners', label: 'Partners', text: 'Programme for exchange houses, PSPs & banks.' },
  { to: '/case-studies', label: 'Case studies', text: 'Signed-off client engagements.' },
  { to: '/#process', label: 'How it works', text: 'From quote to payout in four steps.' },
  { to: '/contact', label: 'Contact', text: 'Talk to our FX desk about your needs.' },
];

function CompanyPanel() {
  const channels = [
    { href: CONTACT.whatsappHref, label: 'WhatsApp', value: CONTACT.phoneDisplay, Icon: MessageCircle },
    { href: CONTACT.phoneHref, label: 'Call us', value: CONTACT.phoneDisplay, Icon: Phone },
    { href: CONTACT.emailHref, label: 'Email', value: CONTACT.email, Icon: Mail },
  ];

  return (
    <div className="grid grid-cols-[1.55fr_1fr]">
      <div className="flex flex-col justify-between gap-6 p-6">
        <div>
          <span className="mb-2 block px-2 text-[12px] font-semibold text-muted-ink">
            Company
          </span>
          <ul className="grid grid-cols-3 gap-1.5">
            {COMPANY_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="flex h-full flex-col gap-1 rounded-2xl p-3 transition-colors hover:bg-lavender"
                >
                  <span className="font-heading text-[16px] font-semibold text-ink">
                    {item.label}
                  </span>
                  <span className="text-[13px] leading-snug text-muted-ink">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line pt-4">
          <span className="mb-2 block px-2 text-[12px] font-semibold text-muted-ink">
            Industries
          </span>
          <ul className="grid grid-cols-3 gap-1.5">
            {COMPANY_SECTORS.map((sector) => (
              <li key={sector.slug}>
                <Link
                  to={`/company/${sector.slug}`}
                  className="group flex items-center justify-between rounded-xl px-3 py-2 text-[14.5px] font-semibold text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
                >
                  <span>{sector.name}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 text-indigo opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-3 rounded-r-[22px] bg-lavender p-6">
        <span className="font-heading text-[17px] font-semibold text-ink">
          Talk to us directly
        </span>
        {channels.map(({ href, label, value, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noreferrer' : undefined}
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 transition-colors hover:bg-indigo-tint"
          >
            <Icon aria-hidden="true" className="size-4.5 shrink-0 text-indigo" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="text-[14px] font-semibold text-ink">{label}</span>
              <span className="truncate text-[13px] text-muted-ink">{value}</span>
            </span>
          </a>
        ))}
        <span className="mt-auto text-[12.5px] text-muted-ink">{CONTACT.hours}</span>
      </div>
    </div>
  );
}

function ResourcesPanel() {
  return (
    <div className="grid grid-cols-[1fr_1.3fr]">
      <Link
        to="/#faq"
        className="group flex flex-col justify-between gap-8 rounded-l-[22px] bg-lavender p-7"
      >
        <span className="flex flex-col gap-2">
          <span className="font-heading text-[22px] font-semibold tracking-[-0.02em] text-ink">
            Questions, answered
          </span>
          <span className="text-[14.5px] leading-relaxed text-muted-ink">
            Answers to the questions we hear most.
          </span>
        </span>
        <span className="flex items-center gap-2 text-[14.5px] font-semibold text-indigo-dark">
          Read the FAQ
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </Link>
      <div className="flex flex-col gap-1 p-5">
        <span className="px-3 pb-1 text-[13px] font-semibold text-muted-ink">
          Compliance &amp; Guides
        </span>
        {[
          { to: '/onboarding', title: 'Onboarding documents' },
          { to: '/regulatory', title: 'Regulatory status' },
          { to: '/pricing', title: 'Pricing explained' },
          { to: '/grievance', title: 'Complaints & grievance' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex items-center justify-between rounded-xl px-3 py-2 text-[14.5px] font-medium text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
          >
            <span>{item.title}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 text-muted-ink opacity-0 transition-opacity group-hover:opacity-100"
            />
          </Link>
        ))}
        <span className="mt-2 border-t border-line px-3 pt-2.5 pb-1 text-[13px] font-semibold text-muted-ink">
          Legal
        </span>
        {POLICIES.map((p) => (
          <Link
            key={p.slug}
            to={`/policies/${p.slug}`}
            className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
          >
            <span>{p.title}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 text-muted-ink opacity-0 transition-opacity group-hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

const NAV_ITEMS: { key: Exclude<MenuKey, null>; label: string; width: string }[] = [
  { key: 'countries', label: 'Countries', width: 'max-w-[1040px]' },
  { key: 'solutions', label: 'Solutions', width: 'max-w-[1040px]' },
  { key: 'company', label: 'Company', width: 'max-w-[960px]' },
  { key: 'resources', label: 'Resources', width: 'max-w-[760px]' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileSub, setMobileSub] = useState<MenuKey>(null);
  const { pathname, hash } = useLocation();
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [floating, setFloating] = useState(false);

  const anyOpen = mobileOpen || openMenu !== null;
  const anyOpenRef = useRef(anyOpen);
  anyOpenRef.current = anyOpen;

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setMobileSub(null);
  }, [pathname, hash]);

  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const trigger = openMenu ? document.getElementById(`nav-trigger-${openMenu}`) : null;
      setOpenMenu(null);
      setMobileOpen(false);
      trigger?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anyOpen, openMenu]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeaderHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0);
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(window.scrollY, 0);
      if (y <= 0) {
        setFloating(false);
        lastY = 0;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;
      lastY = y;
      if (!anyOpenRef.current) {
        if (delta > 0) setFloating(false);
        else if (y > window.innerHeight * 0.5) setFloating(true);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hoverTimer = useRef<number>(0);
  const enterMenu = (key: Exclude<MenuKey, null>) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(key), openMenu ? 0 : 90);
  };
  const leaveMenu = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };
  const keepMenu = () => window.clearTimeout(hoverTimer.current);

  const activeItem = NAV_ITEMS.find((i) => i.key === openMenu);

  return (
    <>
      <AnimatePresence>
        {anyOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
            }}
            className="fixed inset-0 z-30 bg-ink/10 backdrop-blur-[6px]"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        style={{ top: floating || anyOpen ? 0 : -(headerHeight || 9999) }}
        onFocusCapture={() => setFloating(true)}
        className={`sticky z-40 transition-[top] duration-300 ease-out motion-reduce:transition-none ${
          !floating && !anyOpen ? 'bg-white' : ''
        }`}
      >
        <div
          className="relative mx-auto max-w-[1280px] px-4 py-3 sm:px-6 sm:py-4 lg:px-10"
          onMouseLeave={leaveMenu}
        >
          <div
            className={`flex h-16 items-center gap-6 rounded-2xl border border-line bg-white/95 pr-2 pl-4 backdrop-blur-md transition-shadow duration-300 sm:pl-5 ${
              floating || anyOpen ? 'shadow-[0_14px_36px_-18px_rgba(21,20,43,0.35)]' : ''
            }`}
          >
            {/* Left Logo */}
            <Link
              to="/"
              onClick={() => {
                setOpenMenu(null);
                setMobileOpen(false);
                window.dispatchEvent(new CustomEvent('nixafin:scroll-top'));
              }}
              className="flex shrink-0 items-center"
              aria-label="NixaFin. Send. Spend. Anywhere."
            >
              <img
                src="/logo.svg"
                alt="NixaFin. Send. Spend. Anywhere."
                width={196}
                height={56}
                className="h-10 w-auto sm:h-11"
              />
            </Link>

            {/* Left-aligned Nav Items right next to Logo */}
            <nav aria-label="Main" className="hidden h-full items-stretch lg:flex">
              {NAV_ITEMS.map((item) => {
                const isOpen = openMenu === item.key;
                return (
                  <button
                    key={item.key}
                    id={`nav-trigger-${item.key}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`nav-panel-${item.key}`}
                    onMouseEnter={() => enterMenu(item.key)}
                    onClick={() => setOpenMenu(isOpen ? null : item.key)}
                    className={`relative flex items-center gap-2 px-3.5 text-[14.5px] font-semibold transition-colors xl:px-4 ${
                      isOpen ? 'text-ink' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <PlusMinus open={isOpen} className={isOpen ? 'text-indigo' : 'text-muted-ink'} />
                    {isOpen && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-indigo xl:inset-x-4"
                        transition={{ duration: 0.3, ease: EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-lavender px-4 text-[14.5px] font-semibold text-ink transition-colors hover:bg-indigo-tint"
              >
                <MessageCircle aria-hidden="true" className="size-4.5 text-indigo" />
                <span className="hidden xl:inline">WhatsApp us</span>
                <span className="sr-only xl:hidden">WhatsApp us</span>
              </a>

              <Link
                to="/contact"
                className="group inline-flex h-11 items-center gap-3 rounded-xl bg-indigo pr-1.5 pl-4 text-[14.5px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors hover:bg-indigo-dark active:scale-[0.98]"
              >
                <span>Get a quote</span>
                <span className="grid size-8 place-items-center rounded-lg bg-white/15 transition-colors group-hover:bg-white/25">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              className="ml-auto grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-ink lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>

          {/* Desktop Dropdown Panel */}
          <AnimatePresence>
            {activeItem && (
              <motion.div
                key="panel"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                onMouseEnter={keepMenu}
                className="absolute inset-x-0 top-full z-10 hidden px-4 sm:px-6 lg:block lg:px-10"
              >
                <div
                  id={`nav-panel-${activeItem.key}`}
                  className={`mx-auto -mt-1 overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-30px_rgba(21,20,43,0.35)] transition-[max-width] duration-300 ${activeItem.width}`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeItem.key}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {activeItem.key === 'countries' && <CountriesPanel />}
                      {activeItem.key === 'solutions' && <SolutionsPanel />}
                      {activeItem.key === 'company' && <CompanyPanel />}
                      {activeItem.key === 'resources' && <ResourcesPanel />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="absolute inset-x-4 top-full z-10 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[22px] border border-line bg-white p-2 shadow-[0_30px_60px_-24px_rgba(21,20,43,0.4)] sm:inset-x-6 lg:hidden"
              >
                <div className="flex flex-col">
                  {[
                    {
                      key: 'countries' as const,
                      label: 'Countries',
                      links: [
                        ...REGIONS.map((r) => ({
                          to: '/countries',
                          label: `${r} [${COUNTRIES.filter((c) => c.region === r).length}]`,
                        })),
                        { to: '/countries', label: 'All countries' },
                      ],
                    },
                    {
                      key: 'solutions' as const,
                      label: 'Solutions',
                      links: [
                        ...SOLUTIONS.map((s) => ({ to: `/solutions/${s.slug}`, label: s.name })),
                        { to: '/solutions', label: 'Compare all solutions' },
                      ],
                    },
                    {
                      key: 'company' as const,
                      label: 'Company',
                      links: [
                        ...COMPANY_LINKS.map((l) => ({ to: l.to, label: l.label })),
                        ...COMPANY_SECTORS.map((s) => ({ to: `/company/${s.slug}`, label: s.name })),
                      ],
                    },
                    {
                      key: 'resources' as const,
                      label: 'Resources',
                      links: [
                        { to: '/#faq', label: 'FAQ' },
                        ...POLICIES.map((p) => ({ to: `/policies/${p.slug}`, label: p.title })),
                      ],
                    },
                  ].map((group) => {
                    const isOpen = mobileSub === group.key;
                    return (
                      <div key={group.key} className="border-b border-line last:border-b-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setMobileSub(isOpen ? null : group.key)}
                          className="flex min-h-13 w-full items-center justify-between px-4 font-heading text-[18px] font-semibold text-ink"
                        >
                          <span>{group.label}</span>
                          <PlusMinus open={isOpen} className="text-muted-ink" />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: EASE }}
                              className="overflow-hidden px-2 pb-2"
                            >
                              {group.links.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    to={link.to}
                                    className="flex min-h-11 items-center rounded-xl px-3 text-[15px] text-ink-soft hover:bg-lavender hover:text-ink"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  <div className="grid grid-cols-1 gap-2 p-2 pt-3 min-[400px]:grid-cols-2">
                    <a
                      href={CONTACT.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-lavender text-[15px] font-semibold text-ink"
                    >
                      <MessageCircle aria-hidden="true" className="size-4.5 text-indigo" />
                      WhatsApp us
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo text-[15px] font-semibold text-white"
                    >
                      Get a quote
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
