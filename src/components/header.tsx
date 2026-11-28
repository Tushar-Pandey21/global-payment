import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/data/contact";
import { countries, regions } from "@/data/countries";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";
import Container from "./container";
import Logo from "./logo";
import { ease } from "./motion";
import {
  companyLinks,
  CompanyMenu,
  CountriesMenu,
  PlusMinus,
  resourceLinks,
  ResourcesMenu,
  SolutionsMenu,
} from "./nav-menus";

type MenuKey = "countries" | "solutions" | "company" | "resources";

const menus: {
  key: MenuKey;
  label: string;
  width: string;
  panel: () => ReactNode;
}[] = [
  {
    key: "countries",
    label: "Countries",
    width: "max-w-[1040px]",
    panel: () => <CountriesMenu />,
  },
  {
    key: "solutions",
    label: "Solutions",
    width: "max-w-[1040px]",
    panel: () => <SolutionsMenu />,
  },
  {
    key: "company",
    label: "Company",
    width: "max-w-[860px]",
    panel: () => <CompanyMenu />,
  },
  {
    key: "resources",
    label: "Resources",
    width: "max-w-[760px]",
    panel: () => <ResourcesMenu />,
  },
];

/** Ignore tiny scroll jitters (trackpads, iOS bounce). */
const SCROLL_TOLERANCE = 6;

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<MenuKey | null>(null);
  const { pathname, hash } = useLocation();

  const headerRef = useRef<HTMLElement>(null);
  const [height, setHeight] = useState(0);
  const [pinned, setPinned] = useState(false);

  // Keep the latest open state in a ref so the scroll listener doesn't re-bind.
  const anyOpen = mobileOpen || active !== null;
  const openRef = useRef(anyOpen);
  openRef.current = anyOpen;

  // Close everything after navigating.
  useEffect(() => {
    setMobileOpen(false);
    setActive(null);
  }, [pathname, hash]);

  // Esc closes the open menu and returns focus to its trigger.
  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = active
        ? document.getElementById(`nav-trigger-${active}`)
        : null;
      setActive(null);
      setMobileOpen(false);
      trigger?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [anyOpen, active]);

  // Track the header's height for the slide-away offset.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Hide on scroll down, show on scroll up (after the first screen).
  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0);
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(window.scrollY, 0);
      if (y <= 0) {
        setPinned(false);
        lastY = 0;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < SCROLL_TOLERANCE) return;
      lastY = y;
      if (openRef.current) return;
      if (delta > 0) setPinned(false);
      else if (y > window.innerHeight) setPinned(true);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hover intent: small delays so menus don't flicker when the pointer
  // crosses the bar on its way somewhere else.
  const timer = useRef<number>(0);
  const openSoon = (key: MenuKey) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(key), active ? 0 : 90);
  };
  const closeSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(null), 160);
  };
  const keepOpen = () => window.clearTimeout(timer.current);

  const current = menus.find((m) => m.key === active);

  return (
    <>
      {/* Soft backdrop behind an open menu */}
      <AnimatePresence>
        {anyOpen && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setActive(null);
              setMobileOpen(false);
            }}
            className="fixed inset-0 z-30 bg-ink/10 backdrop-blur-[6px]"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerRef}
        style={{ top: pinned || anyOpen ? 0 : -(height || 9999) }}
        onFocusCapture={() => setPinned(true)}
        className={cn(
          "sticky z-40 transition-[top] duration-300 ease-out motion-reduce:transition-none",
          !pinned && !anyOpen && "bg-white",
        )}
      >
        <Container className="relative py-3 sm:py-4" onMouseLeave={closeSoon}>
          {/* Bar */}
          <div
            className={cn(
              "flex h-16 items-center gap-6 rounded-2xl border border-line bg-white/95 pr-2 pl-4 backdrop-blur-md transition-shadow duration-300 sm:pl-5",
              (pinned || anyOpen) &&
                "shadow-[0_14px_36px_-18px_rgba(21,20,43,0.35)]",
            )}
          >
            <Logo className="h-10 sm:h-11" />

            <nav
              aria-label="Main"
              className="hidden h-full items-stretch lg:flex"
            >
              {menus.map((m) => {
                const isOpen = active === m.key;
                return (
                  <button
                    key={m.key}
                    id={`nav-trigger-${m.key}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`nav-panel-${m.key}`}
                    onMouseEnter={() => openSoon(m.key)}
                    onClick={() => setActive(isOpen ? null : m.key)}
                    className={cn(
                      "relative flex items-center gap-2 px-3.5 text-[14.5px] font-semibold transition-colors xl:px-4",
                      isOpen ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {m.label}
                    <PlusMinus
                      open={isOpen}
                      className={isOpen ? "text-indigo" : "text-muted-ink"}
                    />
                    {isOpen && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-indigo xl:inset-x-4"
                        transition={{ duration: 0.3, ease }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-lavender px-4 text-[14.5px] font-semibold text-ink transition-colors hover:bg-indigo-tint"
              >
                <MessageCircle aria-hidden className="size-4.5 text-indigo" />
                <span className="hidden xl:inline">WhatsApp us</span>
                <span className="sr-only xl:hidden">WhatsApp us</span>
              </a>
              <Link
                to="/contact"
                className="group inline-flex h-11 items-center gap-3 rounded-xl bg-indigo pr-1.5 pl-4 text-[14.5px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors hover:bg-indigo-dark active:scale-[0.98]"
              >
                Get a quote
                <span className="grid size-8 place-items-center rounded-lg bg-white/15 transition-colors group-hover:bg-white/25">
                  <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            </div>

            <button
              type="button"
              className="ml-auto grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-ink lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen
                ? <X aria-hidden className="size-5" />
                : <Menu aria-hidden className="size-5" />}
            </button>
          </div>

          {/* Desktop mega menu */}
          <AnimatePresence>
            {current && (
              <motion.div
                key="panel"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease }}
                onMouseEnter={keepOpen}
                className="absolute inset-x-0 top-full z-10 hidden px-5 sm:px-8 lg:block lg:px-10 xl:px-12"
              >
                <div
                  id={`nav-panel-${current.key}`}
                  className={cn(
                    "mx-auto -mt-1 overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_80px_-30px_rgba(21,20,43,0.35)] transition-[max-width] duration-300",
                    current.width,
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.key}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {current.panel()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease }}
                className="absolute inset-x-5 top-full z-10 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[22px] border border-line bg-white p-2 shadow-[0_30px_60px_-24px_rgba(21,20,43,0.4)] sm:inset-x-8 lg:hidden"
              >
                <MobileNav />
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </header>
    </>
  );
};

/** Mobile: each menu as a collapsible section. */
function MobileNav() {
  const [open, setOpen] = useState<string | null>(null);
  const sections = [
    {
      key: "countries",
      label: "Countries",
      links: [
        ...regions.map((r) => ({
          to: "/countries",
          label: `${r} [${countries.filter((c) => c.region === r).length}]`,
        })),
        { to: "/countries", label: "All countries" },
      ],
    },
    {
      key: "solutions",
      label: "Solutions",
      links: [
        ...solutions.map((s) => ({
          to: `/solutions/${s.slug}`,
          label: s.name,
        })),
        { to: "/solutions", label: "Compare all solutions" },
      ],
    },
    { key: "company", label: "Company", links: companyLinks },
    { key: "resources", label: "Resources", links: resourceLinks },
  ];
  return (
    <div className="flex flex-col">
      {sections.map((s) => {
        const isOpen = open === s.key;
        return (
          <div key={s.key} className="border-b border-line last:border-b-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpen(isOpen ? null : s.key)}
              className="flex min-h-13 w-full items-center justify-between px-4 font-heading text-[18px] font-semibold text-ink"
            >
              {s.label}
              <PlusMinus open={isOpen} className="text-muted-ink" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease }}
                  className="overflow-hidden px-2 pb-2"
                >
                  {s.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="flex min-h-11 items-center rounded-xl px-3 text-[15px] text-ink-soft hover:bg-lavender hover:text-ink"
                      >
                        {l.label}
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
          href={contact.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-lavender text-[15px] font-semibold text-ink"
        >
          <MessageCircle aria-hidden className="size-4.5 text-indigo" />
          WhatsApp us
        </a>
        <Link
          to="/contact"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo text-[15px] font-semibold text-white"
        >
          Get a quote
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export default Header;
