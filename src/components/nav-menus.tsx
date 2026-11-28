import { useId, useMemo, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/data/contact";
import { countries, regions } from "@/data/countries";
import { policies } from "@/data/policies";
import { solutions } from "@/data/solutions";
import DottedGlobe from "@/pages/home/components/dotted-globe";
import { cn } from "@/lib/utils";
import Flag from "./flag";
import { ease } from "./motion";

/** Small plus that becomes a minus when its menu is open. */
export function PlusMinus(
  { open, className }: { open: boolean; className?: string },
) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-block size-2.5", className)}
    >
      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
      <span
        className={cn(
          "absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300",
          open ? "scale-y-0" : "scale-y-100",
        )}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Countries                                                           */
/* ------------------------------------------------------------------ */

export function CountriesMenu() {
  const [query, setQuery] = useState("");
  const [openRegion, setOpenRegion] = useState<string | null>(null);
  const searchId = useId();
  const q = query.trim().toLowerCase();

  const matches = useMemo(
    () =>
      q
        ? countries.filter((c) =>
          c.name.toLowerCase().includes(q) ||
          c.currency.toLowerCase().includes(q)
        )
        : [],
    [q],
  );

  return (
    <div className="grid grid-cols-[minmax(0,380px)_1fr]">
      {/* Coverage card */}
      <Link
        to="/countries"
        className="group relative flex flex-col justify-end gap-3 overflow-hidden rounded-l-[22px] bg-lavender p-7"
      >
        <DottedGlobe className="pointer-events-none absolute -top-6 left-1/2 aspect-square w-[260px] -translate-x-1/2" />
        <span className="relative mt-[210px] grid size-9 place-items-center rounded-full border border-indigo/20 bg-white text-indigo transition-colors group-hover:bg-indigo group-hover:text-white">
          <ArrowRight aria-hidden className="size-4" />
        </span>
        <span className="relative font-heading text-[24px] leading-tight font-semibold tracking-[-0.02em] text-ink">
          Explore our coverage
        </span>
        <span className="relative text-[14.5px] leading-relaxed text-muted-ink">
          Collect and pay out in {countries.length} countries across{" "}
          {regions.length} regions, over local payment rails.
        </span>
      </Link>

      {/* Search + regions */}
      <div className="flex min-h-[420px] flex-col">
        <div className="flex items-center gap-3 border-b border-line bg-[#FAFAFD] px-6 py-4">
          <Search aria-hidden className="size-4.5 text-muted-ink" />
          <label htmlFor={searchId} className="sr-only">
            Search for a country or currency
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a country or currency"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted-ink focus-visible:outline-none"
          />
        </div>

        <div className="max-h-[360px] flex-1 overflow-y-auto px-6 py-3">
          {q
            ? (
              matches.length
                ? (
                  <ul className="grid grid-cols-2 gap-1 py-2">
                    {matches.map((c) => <CountryLink key={c.slug} c={c} />)}
                  </ul>
                )
                : (
                  <p className="py-6 text-[14.5px] text-muted-ink">
                    No country matches “{query}”.{" "}
                    <Link
                      to="/contact"
                      className="font-semibold text-indigo-dark underline"
                    >
                      Ask about a corridor
                    </Link>
                  </p>
                )
            )
            : (
              <ul className="flex flex-col">
                {regions.map((r) => {
                  const list = countries.filter((c) => c.region === r);
                  const isOpen = openRegion === r;
                  return (
                    <li
                      key={r}
                      className="border-b border-line last:border-b-0"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenRegion(isOpen ? null : r)}
                        className="flex w-full items-center gap-3 py-3.5 text-left font-heading text-[17px] font-semibold text-ink transition-colors hover:text-indigo-dark"
                      >
                        <PlusMinus open={isOpen} className="text-muted-ink" />
                        {r}
                        <span className="text-[14px] font-medium text-muted-ink">
                          [{list.length}]
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease }}
                            className="grid grid-cols-2 gap-1 overflow-hidden pb-3 pl-5"
                          >
                            {list.map((c) => (
                              <CountryLink key={c.slug} c={c} />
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

function CountryLink({ c }: { c: (typeof countries)[number] }) {
  return (
    <li>
      <Link
        to={`/countries/${c.slug}`}
        className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[14.5px] text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
      >
        <Flag code={c.flag} className="aspect-square w-6 rounded-full" />
        <span className="flex-1 truncate font-medium">{c.name}</span>
        <span className="text-[12.5px] font-semibold text-muted-ink">
          {c.currency}
        </span>
      </Link>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Solutions                                                           */
/* ------------------------------------------------------------------ */

export function SolutionsMenu() {
  return (
    <ul className="grid grid-cols-3">
      {solutions.map((s, i) => {
        const Icon = s.icon;
        return (
          <li
            key={s.slug}
            className={cn(
              "border-line",
              i % 3 !== 2 && "border-r",
              i < 3 && "border-b",
            )}
          >
            <Link
              to={`/solutions/${s.slug}`}
              className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-[#FAFAFD]"
            >
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-xl",
                  s.tone.tile,
                )}
              >
                <Icon
                  aria-hidden
                  className={cn("size-5", s.tone.icon)}
                  strokeWidth={1.9}
                />
              </span>
              <span className="mt-3 flex items-center gap-1.5 font-heading text-[19px] font-semibold tracking-[-0.015em] text-ink">
                {s.name}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 -translate-x-1 text-indigo opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
              <span className="text-[14px] leading-relaxed text-muted-ink">
                {s.summary}
              </span>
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
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </li>
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const companyLinks = [
  {
    to: "/#process",
    label: "How it works",
    text: "From quote to payout in four steps.",
  },
  {
    to: "/#pricing",
    label: "Pricing",
    text: "What you pay, and how quotes work.",
  },
  {
    to: "/contact",
    label: "Contact",
    text: "Talk to our FX desk about your needs.",
  },
];

export const resourceLinks = [
  { to: "/#faq", label: "FAQ", text: "Answers to the questions we hear most." },
  ...policies.map((p) => ({
    to: `/policies/${p.slug}`,
    label: p.title,
    text: "",
  })),
];

export function CompanyMenu() {
  const methods = [
    {
      href: contact.whatsappHref,
      label: "WhatsApp",
      value: contact.phoneDisplay,
      Icon: MessageCircle,
    },
    {
      href: contact.phoneHref,
      label: "Call us",
      value: contact.phoneDisplay,
      Icon: Phone,
    },
    {
      href: contact.emailHref,
      label: "Email",
      value: contact.email,
      Icon: Mail,
    },
  ];
  return (
    <div className="grid grid-cols-[1.4fr_1fr]">
      <ul className="grid grid-cols-2 gap-2 p-5">
        {companyLinks.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="flex h-full flex-col gap-1 rounded-2xl p-4 transition-colors hover:bg-lavender"
            >
              <span className="font-heading text-[17px] font-semibold text-ink">
                {l.label}
              </span>
              <span className="text-[14px] leading-relaxed text-muted-ink">
                {l.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 rounded-r-[22px] bg-lavender p-6">
        <span className="font-heading text-[17px] font-semibold text-ink">
          Talk to us directly
        </span>
        {methods.map(({ href, label, value, Icon }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 transition-colors hover:bg-indigo-tint"
          >
            <Icon aria-hidden className="size-4.5 shrink-0 text-indigo" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="text-[14px] font-semibold text-ink">
                {label}
              </span>
              <span className="truncate text-[13px] text-muted-ink">
                {value}
              </span>
            </span>
          </a>
        ))}
        <span className="mt-auto text-[12.5px] text-muted-ink">
          {contact.hours}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export function ResourcesMenu() {
  const [faq, ...legal] = resourceLinks;
  return (
    <div className="grid grid-cols-[1fr_1.3fr]">
      <Link
        to={faq.to}
        className="group flex flex-col justify-between gap-8 rounded-l-[22px] bg-lavender p-7"
      >
        <span className="flex flex-col gap-2">
          <span className="font-heading text-[22px] font-semibold tracking-[-0.02em] text-ink">
            Questions, answered
          </span>
          <span className="text-[14.5px] leading-relaxed text-muted-ink">
            {faq.text}
          </span>
        </span>
        <span className="flex items-center gap-2 text-[14.5px] font-semibold text-indigo-dark">
          Read the FAQ
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </Link>
      <div className="flex flex-col gap-1 p-5">
        <span className="px-3 pb-2 text-[13px] font-semibold text-muted-ink">
          Legal
        </span>
        {legal.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink-soft transition-colors hover:bg-lavender hover:text-ink"
          >
            {l.label}
            <ArrowRight
              aria-hidden
              className="size-4 text-muted-ink opacity-0 transition-opacity group-hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
