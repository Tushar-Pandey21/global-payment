import { memo, useEffect, useId, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import {
  ArrowLeftRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  MessageCircle,
  Percent,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Container from "@/components/container";
import Flag from "@/components/flag";
import PillLink from "@/components/pill-link";
import SectionHeading from "@/components/section-heading";
import { contact } from "@/data/contact";
import { corridorMeta, getCorridorMeta } from "@/data/corridor-meta";
import { countries, type Country } from "@/data/countries";
import { getLandmark } from "@/data/landmarks";
import {
  findCurrency,
  formatMoney,
  formatRate,
  getQuote,
  parseAmount,
  pricingFor,
} from "@/lib/fx";
import { cn } from "@/lib/utils";

/** India plus every corridor, as one list of places. */
interface Place {
  flag: string;
  name: string;
  currency: string;
  country?: Country;
}

const india: Place = { flag: "in", name: "India", currency: "INR" };
const places: Place[] = [
  india,
  ...countries.map((c) => ({
    flag: c.flag,
    name: c.name,
    currency: c.currency,
    country: c,
  })),
];
const byFlag = (flag: string) => places.find((p) => p.flag === flag) ?? india;

const popular = ["ae", "qa", "us", "gb", "sg", "sa", "ca", "eu", "au"].filter((f) =>
  places.some((p) => p.flag === f)
);

function resolveFlag(param: string | null, fallback: string): string {
  if (!param) return fallback;
  const lower = param.toLowerCase().trim();
  const byCode = places.find((p) => p.flag === lower);
  if (byCode) return byCode.flag;
  const bySlug = places.find(
    (p) => p.country?.slug === lower || p.name.toLowerCase() === lower,
  );
  if (bySlug) return bySlug.flag;
  for (const [code, m] of Object.entries(corridorMeta)) {
    if (m.slug === lower || m.name.toLowerCase() === lower || code === lower) {
      if (places.some((p) => p.flag === code)) return code;
    }
  }
  return fallback;
}

function getFromPhoto(flag: string): { src: string; caption: string; key: string } {
  const meta = getCorridorMeta(flag);
  if (meta.photo1) {
    const isIndia = flag === "in";
    const photoKey = isIndia ? (meta.photo2 || meta.photo1) : meta.photo1;
    const cap = isIndia ? (meta.cap2 || meta.cap1 || "") : (meta.cap1 || "");
    return {
      src: `/photos/${photoKey}.jpg`,
      caption: cap,
      key: `from-${photoKey || flag}`,
    };
  }
  const lm = getLandmark(flag);
  return {
    src: lm.photo || "",
    caption: `${lm.name}, ${lm.city}`,
    key: `from-${flag}`,
  };
}

function getToPhoto(flag: string): { src: string; caption: string; key: string } {
  const meta = getCorridorMeta(flag);
  if (meta.photo1) {
    const photoKey = meta.photo1;
    const cap = meta.cap1 || "";
    return {
      src: `/photos/${photoKey}.jpg`,
      caption: cap,
      key: `to-${photoKey || flag}`,
    };
  }
  const lm = getLandmark(flag);
  return {
    src: lm.photo || "",
    caption: `${lm.name}, ${lm.city}`,
    key: `to-${flag}`,
  };
}

interface CircleDiscProps {
  side: "from" | "to";
  flag: string;
  photo: { src: string; caption: string; key: string };
  x?: MotionValue<string>;
  imgScale?: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}

const CircleDisc = memo(function CircleDisc({
  side,
  flag,
  photo,
  x,
  imgScale,
  shouldReduceMotion,
}: CircleDiscProps) {
  return (
    <motion.div
      style={shouldReduceMotion ? undefined : { x }}
      className={cn(
        "relative w-[min(40vw,540px)] shrink-0",
        side === "to" && "-ml-[8%]",
      )}
    >
      <figure className="relative aspect-square w-full overflow-hidden rounded-full border-[6px] border-white shadow-[0_25px_50px_-20px_rgba(16,22,54,0.25)] sm:border-[10px]">
        <motion.div
          style={shouldReduceMotion ? undefined : { scale: imgScale }}
          className="size-full"
        >
          <motion.img
            key={photo.key}
            src={photo.src}
            alt={photo.caption}
            initial={shouldReduceMotion ? false : { opacity: 0.35, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="size-full object-cover"
          />
        </motion.div>
      </figure>
      <motion.img
        key={`flag-${side}-${flag}`}
        src={`/flags/${flag}.svg`}
        alt=""
        initial={shouldReduceMotion ? false : { scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className={cn(
          "absolute bottom-[3%] z-10 aspect-square w-[23%] rounded-full border-[4px] border-white bg-white object-cover shadow-md sm:border-[8px]",
          side === "from" ? "left-[3%]" : "right-[3%]",
        )}
      />
    </motion.div>
  );
});

function PlacePicker(
  { label, value, onChange, exclude }: {
    label: string;
    value: string;
    onChange: (flag: string) => void;
    exclude: string;
  },
) {
  const id = useId();
  const place = byFlag(value);
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold text-ink-soft">
        {label}
      </label>
      <div className="relative">
        <Flag
          code={place.flag}
          className="pointer-events-none absolute top-1/2 left-4 w-7 -translate-y-1/2 rounded-[5px]"
        />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-14 w-full appearance-none rounded-2xl border border-field bg-white pr-10 pl-14 font-heading text-[17px] font-semibold text-ink focus:border-indigo focus:ring-3 focus:ring-indigo/20 focus:outline-none"
        >
          {places.map((p) => (
            <option key={p.flag} value={p.flag} disabled={p.flag === exclude}>
              {p.name} ({p.currency})
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-soft"
        />
      </div>
    </div>
  );
}

const CorridorSection = () => {
  const [searchParams] = useSearchParams();
  const initialFrom = resolveFlag(searchParams.get("from"), "in");
  const initialTo = resolveFlag(searchParams.get("to"), "ae");
  const [fromFlag, setFrom] = useState(initialFrom);
  const [toFlag, setTo] = useState(initialTo);
  const [hoveredToFlag, setHoveredToFlag] = useState<string | null>(null);

  const effectiveToFlag = hoveredToFlag ?? toFlag;
  const from = byFlag(fromFlag);
  const to = byFlag(effectiveToFlag);

  // Transfer amount state for "See what it costs" calculation
  const [amount, setAmount] = useState(() => (initialFrom === "in" ? "500000" : "10000"));

  // Adapt default amount if switching between INR and foreign currencies
  useEffect(() => {
    const num = parseAmount(amount);
    if (from.currency === "INR" && (num < 50000 || Number.isNaN(num))) {
      setAmount("500000");
    } else if (from.currency !== "INR" && (num > 100000 || Number.isNaN(num))) {
      setAmount("10000");
    }
  }, [from.currency]);

  // Preload popular destination country photos so hovering displays them instantly without network delay
  useEffect(() => {
    popular.forEach((f) => {
      const p = getToPhoto(f);
      if (p.src && typeof window !== "undefined") {
        const img = new Image();
        img.src = p.src;
      }
    });
  }, []);

  // Sync corridor selection to URL query string (?from=...&to=...) without full reload
  useEffect(() => {
    const fromMeta = getCorridorMeta(fromFlag);
    const toMeta = getCorridorMeta(toFlag);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("from", fromMeta.slug || fromFlag);
      url.searchParams.set("to", toMeta.slug || toFlag);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch {
      // ignore
    }
  }, [fromFlag, toFlag]);

  const pickFrom = (f: string) => {
    setFrom(f);
  };
  const swap = () => {
    setHoveredToFlag(null);
    setFrom(toFlag);
    setTo(fromFlag);
  };

  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll scrub: as you scroll into the section, the two circles drift towards each other
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center 58%"],
  });

  const { scrollYProgress: scrollYProgressFull } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], ["-38%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["38%", "0%"]);
  const imgScale = useTransform(scrollYProgressFull, [0, 1], [1.18, 1]);

  const fromPhoto = useMemo(() => getFromPhoto(fromFlag), [fromFlag]);
  const toPhoto = useMemo(() => getToPhoto(effectiveToFlag), [effectiveToFlag]);
  const fromMeta = getCorridorMeta(fromFlag, from.name);
  const toMeta = getCorridorMeta(effectiveToFlag, to.name);

  // FX Pricing calculation for this corridor
  const fromCurrency = findCurrency(from.currency);
  const toCurrency = findCurrency(to.currency);
  const pricing = pricingFor(fromCurrency, toCurrency);
  const numericAmount = parseAmount(amount);
  const quote = getQuote({
    amount: numericAmount,
    from: fromCurrency,
    to: toCurrency,
    ...pricing,
  });

  const isFromInr = from.currency === "INR";
  const presets = isFromInr
    ? [
        { label: "₹1 Lakh", value: 100000 },
        { label: "₹5 Lakh", value: 500000 },
        { label: "₹10 Lakh", value: 1000000 },
        { label: "₹25 Lakh", value: 2500000 },
      ]
    : [
        { label: "5,000", value: 5000 },
        { label: "10,000", value: 10000 },
        { label: "25,000", value: 25000 },
        { label: "50,000", value: 50000 },
      ];

  const bankSavings = Math.max(0, quote.receive - quote.bank);

  // Formatter for send amount input with commas
  const formatInputDisplay = (val: string, currency: string) => {
    const clean = val.replace(/[^0-9]/g, "");
    if (!clean) return "";
    const n = Number(clean);
    if (Number.isNaN(n)) return val;
    const locale = currency === "INR" ? "en-IN" : "en-US";
    return n.toLocaleString(locale);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawDigits = e.target.value.replace(/[^0-9]/g, "");
    setAmount(rawDigits);
  };

  return (
    <section id="corridors" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          title="Choose two countries, see what it costs"
          intro="Pick where the money starts and where it lands. We show the route and the price for that pair before you ever get a quote."
        />

        {/* Pickers */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end">
            <PlacePicker
              label="Send from"
              value={fromFlag}
              onChange={pickFrom}
              exclude={toFlag}
            />
            <button
              type="button"
              onClick={swap}
              aria-label="Swap the two countries"
              className="grid size-14 shrink-0 place-items-center self-center rounded-full border border-field bg-white text-indigo transition-colors hover:border-indigo sm:self-end"
            >
              <ArrowLeftRight
                aria-hidden
                className="size-5 rotate-90 sm:rotate-0"
              />
            </button>
            <PlacePicker
              label="Send to"
              value={toFlag}
              onChange={setTo}
              exclude={fromFlag}
            />
          </div>
          <div
            className="flex flex-wrap items-center gap-2"
            onMouseLeave={() => setHoveredToFlag(null)}
          >
            <span className="mr-1 text-[13.5px] text-muted-ink">Popular:</span>
            {popular.filter((f) => f !== fromFlag).map((f) => {
              const p = byFlag(f);
              const active = f === toFlag;
              const isHovered = f === hoveredToFlag;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTo(f);
                    setHoveredToFlag(null);
                  }}
                  onMouseEnter={() => setHoveredToFlag(f)}
                  onFocus={() => setHoveredToFlag(f)}
                  onBlur={() => setHoveredToFlag(null)}
                  className={cn(
                    "inline-flex min-h-10 items-center gap-2 rounded-full border pr-3.5 pl-2 text-[14px] font-semibold transition-colors",
                    active
                      ? "border-indigo bg-indigo-tint text-indigo-dark"
                      : isHovered
                        ? "border-indigo/60 bg-indigo-tint/40 text-indigo-dark shadow-xs"
                        : "border-line bg-white text-ink-soft hover:border-ink/25",
                  )}
                >
                  <Flag code={p.flag} className="w-5 rounded-[3px]" />
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage: two overlapping photo discs with scroll scrub and change animations */}
        <div ref={stageRef} className="relative overflow-clip py-6 sm:py-10">
          <div className="flex items-center justify-center">
            {/* Left Circle */}
            <CircleDisc
              side="from"
              flag={from.flag}
              photo={fromPhoto}
              x={leftX}
              imgScale={imgScale}
              shouldReduceMotion={shouldReduceMotion}
            />

            {/* Right Circle (overlapping by -8%) */}
            <CircleDisc
              side="to"
              flag={to.flag}
              photo={toPhoto}
              x={rightX}
              imgScale={imgScale}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>

          {/* Ends labels */}
          <div className="mt-8 grid grid-cols-2 gap-6 sm:mt-10">
            <div>
              <strong className="block font-heading text-[clamp(28px,3.8vw,56px)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                {from.currency}
              </strong>
              <span className="mt-2 block max-w-[34ch] text-[15px] text-ink-soft">
                Leaves {fromMeta.the} in {fromMeta.currencyName || from.currency} · {fromPhoto.caption}
              </span>
            </div>
            <div className="text-right">
              <strong className="block font-heading text-[clamp(28px,3.8vw,56px)] font-extrabold leading-none tracking-[-0.03em] text-ink">
                {to.currency}
              </strong>
              <span className="mt-2 ml-auto block max-w-[34ch] text-[15px] text-ink-soft">
                Arrives in {toMeta.the} in {toMeta.currencyName || to.currency} · {toPhoto.caption}
              </span>
            </div>
          </div>
        </div>

        {/* See what it costs — Live Corridor Pricing Card */}
        <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_30px_70px_-35px_rgba(59,53,145,0.20)] sm:rounded-[32px]">
          {/* Header Strip */}
          <div className="flex flex-col gap-3 border-b border-line bg-lavender/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[13px] font-bold text-emerald-700 ring-1 ring-emerald-600/20">
                <span aria-hidden className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Corridor Pricing
              </span>
              <span className="text-[14px] font-semibold text-ink">
                {from.name} ({from.currency}) to {to.name} ({to.currency})
              </span>
            </div>

            {/* Quick Amount Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12.5px] font-semibold text-muted-ink">Preset:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                {presets.map((p) => {
                  const active = numericAmount === p.value;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setAmount(String(p.value))}
                      className={cn(
                        "h-8 rounded-full px-3.5 text-[12.5px] font-bold transition-all",
                        active
                          ? "bg-indigo text-white shadow-xs"
                          : "border border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink"
                      )}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2-Column Responsive Body: Left (Inputs & Calculation) + Right (Route, Savings & Action) */}
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
            {/* Left Column: Interactive Calculator Flow */}
            <div className="flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                {/* You Send Field */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="corridor-send-amount"
                      className="text-[13px] font-bold tracking-wider uppercase text-muted-ink"
                    >
                      You Send
                    </label>
                    <span className="text-[12.5px] font-semibold text-ink-soft">
                      Domestic bank transfer
                    </span>
                  </div>

                  <div className="flex min-h-[66px] items-center gap-3 rounded-2xl border border-field bg-white px-4 py-2 transition-all focus-within:border-indigo focus-within:ring-3 focus-within:ring-indigo/20">
                    <input
                      id="corridor-send-amount"
                      type="text"
                      inputMode="decimal"
                      aria-label={`Send amount in ${from.currency}`}
                      value={formatInputDisplay(amount, from.currency)}
                      onChange={handleAmountChange}
                      className="min-w-0 flex-1 font-heading text-[clamp(26px,3vw,38px)] font-bold tracking-tight text-ink outline-none"
                      placeholder="0"
                    />
                    <div className="flex shrink-0 items-center gap-2 rounded-xl bg-lavender px-3 py-2">
                      <Flag code={from.flag} className="w-6 rounded-[3px] shadow-xs" />
                      <span className="font-heading text-[16px] font-bold text-ink">
                        {from.currency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Calculation Connector */}
                <div className="relative ml-6 flex flex-col gap-3 border-l-2 border-dashed border-indigo/30 py-2 pl-6">
                  {/* Fee item */}
                  <div className="flex items-center justify-between gap-3 text-[13.5px]">
                    <span className="inline-flex items-center gap-2 font-medium text-ink-soft">
                      <Percent className="size-4 shrink-0 text-indigo" />
                      Transfer fee ({quote.feePct.toFixed(2)}%)
                    </span>
                    <span className="font-heading font-bold text-ink tabular-nums">
                      {formatMoney(quote.fee, from.currency)}
                    </span>
                  </div>

                  {/* Guaranteed rate item */}
                  <div className="flex items-center justify-between gap-3 text-[13.5px]">
                    <span className="inline-flex items-center gap-2 font-medium text-ink-soft">
                      <Lock className="size-4 shrink-0 text-indigo" />
                      Guaranteed FX rate (30m)
                    </span>
                    <span className="font-heading font-bold text-ink tabular-nums">
                      1 {from.currency} = {formatRate(quote.rate)} {to.currency}
                    </span>
                  </div>
                </div>

                {/* Recipient Receives Box */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold tracking-wider uppercase text-muted-ink">
                      Recipient Receives
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11.5px] font-bold text-emerald-700">
                      Guaranteed net landing
                    </span>
                  </div>

                  <div className="flex min-h-[76px] flex-col justify-center rounded-2xl border border-indigo/25 bg-indigo-tint/35 px-5 py-4">
                    <span className="font-heading text-[clamp(28px,3.4vw,42px)] font-extrabold leading-none tracking-tight text-indigo-dark tabular-nums">
                      {formatMoney(quote.receive, to.currency)}
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-[13.5px] font-bold text-indigo">
                      <Flag code={to.flag} className="w-5 rounded-[2px]" />
                      Direct payout to {to.name} ({toMeta.currencyName || to.currency})
                    </span>
                  </div>
                </div>
              </div>

              {/* Zero correspondent note */}
              <div className="flex items-start gap-3 rounded-2xl bg-lavender/60 p-4 text-[13px] text-ink-soft">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-emerald-600" />
                <div>
                  <span className="font-bold text-ink">Zero correspondent bank deductions: </span>
                  Recipient gets the exact quoted sum without hidden intermediary bank deductions.
                </div>
              </div>
            </div>

            {/* Right Column: Route Details, Bank Comparison & Actions */}
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-lavender/35 p-6 sm:p-7">
              <div className="flex flex-col gap-5">
                {/* Route Header */}
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="text-[14px] font-bold text-ink">
                    Corridor Settlement Details
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-emerald-700">
                    <Zap className="size-3.5 text-emerald-600" />
                    Direct Clearing Rail
                  </span>
                </div>

                {/* 3 Detail Rows */}
                <dl className="flex flex-col gap-3 text-[14px]">
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3.5 shadow-2xs">
                    <dt className="inline-flex items-center gap-2 text-ink-soft">
                      <Clock className="size-4 shrink-0 text-indigo" />
                      <span>Delivery Speed</span>
                    </dt>
                    <dd className="font-bold text-emerald-700">
                      {to.country?.settlement || "Under 2 hours"}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3.5 shadow-2xs">
                    <dt className="inline-flex items-center gap-2 text-ink-soft">
                      <Zap className="size-4 shrink-0 text-indigo" />
                      <span>Local Payout Rail</span>
                    </dt>
                    <dd className="font-bold text-ink">
                      {to.country?.rail || "Direct clearing network"}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3.5 shadow-2xs">
                    <dt className="inline-flex items-center gap-2 text-ink-soft">
                      <ShieldCheck className="size-4 shrink-0 text-indigo" />
                      <span>Compliance & Documents</span>
                    </dt>
                    <dd className="font-bold text-ink">
                      RBI compliant · e-FIRA issued
                    </dd>
                  </div>
                </dl>

                {/* Bank Wire Comparison Box */}
                {bankSavings > 0 && (
                  <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-emerald-900">
                        Estimated Savings vs Bank Wire
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                        Lower Cost
                      </span>
                    </div>
                    <div className="mt-1 font-heading text-[24px] font-extrabold text-emerald-700 tabular-nums">
                      + {formatMoney(bankSavings, to.currency)}
                    </div>
                    <p className="mt-1 text-[12px] text-muted-ink">
                      Bank wires often apply 2.5%–4% FX spreads plus SWIFT intermediary charges.
                    </p>
                  </div>
                )}
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3 pt-2">
                <PillLink
                  to={`/contact?from=${from.flag}&to=${to.flag}`}
                  size="lg"
                  arrow
                  className="w-full text-center"
                >
                  Get exact quote for {from.currency} → {to.currency}
                </PillLink>

                <PillLink
                  href={contact.whatsappHref}
                  variant="outline"
                  size="md"
                  className="w-full justify-center"
                >
                  <MessageCircle aria-hidden className="size-4.5 text-emerald-600" />
                  Talk to our FX desk on WhatsApp
                </PillLink>
              </div>
            </div>
          </div>

          {/* Bottom Trust Strip */}
          <div className="grid grid-cols-2 gap-4 border-t border-line bg-lavender/20 px-6 py-4.5 sm:grid-cols-4 sm:px-8 text-[13px]">
            <div className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-indigo" />
              <span className="font-semibold text-ink">
                {to.country?.settlement || "Under 2 hrs"} settlement
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="size-4 shrink-0 text-indigo" />
              <span className="font-semibold text-ink">
                30-min rate guarantee
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-indigo" />
              <span className="font-semibold text-ink">
                Zero hidden deductions
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 shrink-0 text-indigo" />
              <span className="font-semibold text-ink">
                Automated e-FIRA
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CorridorSection;
