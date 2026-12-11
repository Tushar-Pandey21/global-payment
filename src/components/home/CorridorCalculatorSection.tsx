import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeftRight, Clock, Lock, Receipt } from 'lucide-react';
import {
  ALL_CORRIDOR_ENTITIES,
  POPULAR_FLAGS,
  getCorridorEntity,
} from '../../data/countries';
import {
  calculateQuote,
  formatCurrency,
  formatEditableAmount,
  formatRate,
  parseAmount,
} from '../../lib/fx';
import { FlagIcon } from '../ui/FlagIcon';

const QUICK_TARGETS = ['ae', 'gb', 'us', 'sg', 'sa', 'ke'] as const;

export function CorridorCalculatorSection({
  initialFrom = 'in',
  initialTo = 'ae',
}: {
  initialFrom?: string;
  initialTo?: string;
}) {
  const [fromCode, setFromCode] = useState(initialFrom);
  const [toCode, setToCode] = useState(initialTo);
  const [hoveredTo, setHoveredTo] = useState<string | null>(null);
  const [rawAmount, setRawAmount] = useState(() =>
    formatEditableAmount('100000', getCorridorEntity(initialFrom, 'in').currency)
  );

  const activeToCode = hoveredTo ?? toCode;
  const from = useMemo(() => getCorridorEntity(fromCode, 'in'), [fromCode]);
  const to = useMemo(() => getCorridorEntity(activeToCode, 'ae'), [activeToCode]);
  const amount = parseAmount(rawAmount);
  const quote = useMemo(() => calculateQuote(amount, from, to), [amount, from, to]);

  useEffect(() => {
    setRawAmount((prev) => (prev ? formatEditableAmount(prev, from.currency) : ''));
  }, [from.currency]);

  useEffect(() => {
    try {
      const savedTo = getCorridorEntity(toCode, 'ae');
      const url = new URL(window.location.href);
      url.searchParams.set('from', from.slug);
      url.searchParams.set('to', savedTo.slug);
      window.history.replaceState(window.history.state, '', url.toString());
    } catch {
      // ignore in non-browser contexts
    }
  }, [from.slug, toCode]);

  const swap = () => {
    setHoveredTo(null);
    setFromCode(toCode);
    setToCode(fromCode);
  };

  // Fin.com-inspired scroll-linked convergence & subtle zoom on the dual landmark medallions
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: convergeProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'center 58%'],
  });
  const { scrollYProgress: zoomProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const leftX = useTransform(convergeProgress, [0, 1], ['-28%', '0%']);
  const rightX = useTransform(convergeProgress, [0, 1], ['28%', '0%']);
  const imgScale = useTransform(zoomProgress, [0, 1], [1.14, 1]);

  return (
    <section id="corridors" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 sm:gap-12 sm:px-6 lg:px-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <h2 className="font-heading text-[clamp(30px,3.7vw,50px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ink">
            Choose two countries, see what it costs
          </h2>
          <p className="text-[17px] leading-relaxed text-muted-ink sm:text-[18px]">
            Pick where the money starts and where it lands. We show the route and the price for
            that pair before you ever get a quote.
          </p>
        </div>

        {/* Selector Controls */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-ink-soft">Send from</span>
              <select
                id="corridor-send-from"
                name="sendFrom"
                value={from.flag}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === toCode) setToCode(from.flag);
                  setFromCode(val);
                }}
                className="h-14 rounded-2xl border border-field bg-white px-4 font-heading text-[16px] font-semibold text-ink outline-none transition-colors focus:border-indigo"
              >
                {ALL_CORRIDOR_ENTITIES.map((entity) => (
                  <option key={entity.flag} value={entity.flag}>
                    {entity.name} ({entity.currency})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={swap}
              aria-label="Swap the two countries"
              className="grid size-14 place-items-center self-center rounded-full border border-field bg-white text-indigo transition-all hover:border-indigo hover:bg-indigo-tint/40 sm:self-end"
            >
              <ArrowLeftRight className="size-5" />
            </button>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-ink-soft">Send to</span>
              <select
                id="corridor-send-to"
                name="sendTo"
                value={toCode}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === from.flag) setFromCode(toCode);
                  setToCode(val);
                }}
                className="h-14 rounded-2xl border border-field bg-white px-4 font-heading text-[16px] font-semibold text-ink outline-none transition-colors focus:border-indigo"
              >
                {ALL_CORRIDOR_ENTITIES.map((entity) => (
                  <option key={entity.flag} value={entity.flag}>
                    {entity.name} ({entity.currency})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Popular Destination Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            onMouseLeave={() => setHoveredTo(null)}
          >
            <span className="mr-1 text-[13px] font-semibold text-muted-ink">Popular:</span>
            {POPULAR_FLAGS.filter((f) => f !== from.flag).map((code) => {
              const target = getCorridorEntity(code);
              const active = code === toCode;
              const previewing = code === hoveredTo && !active;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setToCode(code);
                    setHoveredTo(null);
                  }}
                  onMouseEnter={() => setHoveredTo(code)}
                  onFocus={() => setHoveredTo(code)}
                  onBlur={() => setHoveredTo(null)}
                  className={`inline-flex h-10 items-center gap-2 rounded-full border pr-3.5 pl-2 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? 'border-indigo bg-indigo-tint text-indigo-dark'
                      : previewing
                        ? 'border-indigo/60 bg-indigo-tint/40 text-indigo-dark shadow-xs'
                        : 'border-line bg-white text-ink-soft hover:border-ink/25'
                  }`}
                >
                  <FlagIcon code={target.flag} className="w-5 rounded-[3px]" />
                  <span>{target.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Full-Width Large Circles Stage (matches reference Image 3) */}
        <div ref={stageRef} className="relative overflow-clip pt-2 pb-0 sm:pt-4">
          <div className="flex items-center justify-center">
            {/* From Circle */}
            <motion.div style={{ x: leftX }} className="relative w-[min(44vw,540px)] shrink-0">
              <figure className="relative aspect-square w-full overflow-hidden rounded-full border-[6px] border-white bg-gradient-to-br from-indigo-tint via-white to-lavender shadow-[0_32px_70px_-34px_rgba(21,20,43,0.42)] sm:border-[10px]">
                {from.photo ? (
                  <motion.img
                    key={from.photo}
                    src={from.photo}
                    alt={from.caption}
                    style={{ scale: imgScale }}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-[15px] font-bold text-indigo">
                      {from.currency}
                    </span>
                    <span className="mt-1 font-heading text-[clamp(24px,3vw,38px)] font-semibold text-ink">
                      {from.name}
                    </span>
                    <span className="mt-1 text-[14px] text-muted-ink">{from.rail}</span>
                  </div>
                )}
              </figure>
              <img
                src={`/flags/${from.flag}.svg`}
                alt=""
                className="absolute bottom-[3%] left-[3%] z-10 aspect-square w-[23%] rounded-full border-[4px] border-white bg-white object-cover shadow-md sm:border-[8px]"
              />
            </motion.div>

            {/* To Circle */}
            <motion.div
              style={{ x: rightX }}
              className="relative -ml-[8%] w-[min(44vw,540px)] shrink-0"
            >
              <figure className="relative aspect-square w-full overflow-hidden rounded-full border-[6px] border-white bg-gradient-to-br from-purple-tint via-white to-indigo-tint shadow-[0_32px_70px_-34px_rgba(21,20,43,0.42)] sm:border-[10px]">
                {to.photo ? (
                  <motion.img
                    key={to.photo}
                    src={to.photo}
                    alt={to.caption}
                    style={{ scale: imgScale }}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-[15px] font-bold text-purple-deep">
                      {to.currency}
                    </span>
                    <span className="mt-1 font-heading text-[clamp(24px,3vw,38px)] font-semibold text-ink">
                      {to.name}
                    </span>
                    <span className="mt-1 text-[14px] text-muted-ink">{to.rail}</span>
                  </div>
                )}
              </figure>
              <img
                src={`/flags/${to.flag}.svg`}
                alt=""
                className="absolute right-[3%] bottom-[3%] z-10 aspect-square w-[23%] rounded-full border-[4px] border-white bg-white object-cover shadow-md sm:border-[8px]"
              />
            </motion.div>
          </div>

          {/* Left & Right Editorial Currency Labels underneath circles */}
          <div className="mt-8 grid grid-cols-2 gap-6 sm:mt-10">
            <div>
              <strong className="block font-heading text-[clamp(28px,3.8vw,56px)] leading-none font-extrabold tracking-[-0.03em] text-ink">
                {from.currency}
              </strong>
              <span className="mt-2 block max-w-[38ch] text-[15px] text-ink-soft">
                Leaves {from.the} in {from.currencyName} · {from.caption}
              </span>
            </div>
            <div className="text-right">
              <strong className="block font-heading text-[clamp(28px,3.8vw,56px)] leading-none font-extrabold tracking-[-0.03em] text-ink">
                {to.currency}
              </strong>
              <span className="mt-2 ml-auto block max-w-[38ch] text-[15px] text-ink-soft">
                Arrives in {to.the} in {to.currencyName} · {to.caption}
              </span>
            </div>
          </div>
        </div>

        {/* Live Quote Converter Card (directly below the circle corridor stage) */}
        <div className="w-full rounded-[24px] border border-line bg-white/95 text-left shadow-[0_36px_80px_-42px_rgba(21,20,43,0.34)] backdrop-blur-md">
          {/* Quick Target Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1.5 text-[12.5px] font-semibold text-muted-ink">Send to</span>
              {QUICK_TARGETS.filter((code) => code !== from.flag).map((code) => {
                const target = getCorridorEntity(code);
                const active = code === activeToCode;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setToCode(code);
                      setHoveredTo(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12.5px] font-semibold transition-all ${
                      active
                        ? 'border-indigo bg-indigo-tint text-indigo-dark shadow-xs'
                        : 'border-transparent bg-lavender/70 text-ink-soft hover:border-line hover:bg-white'
                    }`}
                  >
                    <FlagIcon code={target.flag} className="w-4 rounded-full" />
                    <span>{target.currency}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-[12px] text-muted-ink">
              Indicative rates. Your quote confirms the exact amount.
            </span>
          </div>

          {/* 3-Column Quote Strip */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_320px_1fr]">
            {/* Left: You Send */}
            <div className="flex flex-col justify-center gap-2 px-5 py-5 sm:px-7">
              <span className="text-[12.5px] font-semibold text-muted-ink">You send</span>
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-baseline gap-1.5">
                  <span className="font-heading text-[24px] font-semibold text-muted-ink">
                    {from.currency === 'INR'
                      ? '₹'
                      : from.currency === 'USD'
                        ? '$'
                        : from.currency === 'GBP'
                          ? '£'
                          : from.currency === 'EUR'
                            ? '€'
                            : ''}
                  </span>
                  <input
                    id="corridor-send-amount"
                    name="sendAmount"
                    size={1}
                    inputMode="decimal"
                    aria-label="Send amount"
                    value={rawAmount}
                    onChange={(e) =>
                      setRawAmount(formatEditableAmount(e.target.value, from.currency))
                    }
                    className="w-full min-w-0 flex-1 bg-transparent font-heading text-[32px] leading-none font-semibold tracking-[-0.03em] text-ink outline-none sm:text-[38px]"
                  />
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lavender px-3 py-1.5 text-[13px] font-bold text-ink">
                  <FlagIcon code={from.flag} className="w-5 rounded-[3px]" />
                  {from.currency}
                </span>
              </div>
              <span className="text-[12.5px] text-muted-ink">
                {from.name} · From your bank account
              </span>
            </div>

            {/* Center: Fee / Rate / Arrival */}
            <div className="flex flex-col justify-center gap-3 border-y border-line bg-lavender/75 px-5 py-5 md:border-x md:border-y-0">
              <div className="relative h-3">
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-indigo/30" />
                <span className="absolute top-1/2 left-0 size-2 -translate-y-1/2 rounded-full bg-indigo" />
                <span className="absolute top-1/2 right-0 size-2 -translate-y-1/2 rounded-full bg-purple" />
                <span className="animate-travel absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-indigo shadow-[0_0_0_5px_rgba(88,80,250,0.18)]" />
              </div>
              <dl className="flex flex-col gap-1.5 text-[12.5px]">
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5">
                  <dt className="inline-flex items-center gap-1.5 text-muted-ink">
                    <Receipt className="size-3.5 text-indigo" /> Our fee
                  </dt>
                  <dd className="font-mono font-semibold text-ink tabular-nums">
                    {formatCurrency(quote.fee, from.currency)}
                  </dd>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5">
                  <dt className="inline-flex items-center gap-1.5 text-muted-ink">
                    <Lock className="size-3.5 text-indigo" /> Rate, held 30 min
                  </dt>
                  <dd className="font-mono font-semibold text-ink tabular-nums">
                    {formatRate(quote.rate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5">
                  <dt className="inline-flex items-center gap-1.5 text-muted-ink">
                    <Clock className="size-3.5 text-indigo" /> Arrives
                  </dt>
                  <dd className="font-semibold text-emerald-700">{to.settlement}</dd>
                </div>
              </dl>
            </div>

            {/* Right: They Receive */}
            <div className="flex flex-col justify-center gap-2 px-5 py-5 sm:px-7 md:items-end md:text-right">
              <span className="text-[12.5px] font-semibold text-muted-ink">They receive</span>
              <div className="whitespace-nowrap font-heading text-[clamp(26px,2.6vw,38px)] leading-none font-semibold tracking-[-0.035em] text-indigo-dark tabular-nums">
                {formatCurrency(quote.receive, to.currency)}
              </div>
              <div className="flex items-center gap-2 text-[12.5px] text-muted-ink">
                <FlagIcon code={to.flag} className="w-5 shrink-0 rounded-[3px]" />
                <span>
                  <strong className="font-semibold text-ink">{to.name}</strong> · Paid via{' '}
                  {to.rail}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
