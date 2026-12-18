import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2, ShieldCheck } from 'lucide-react';
import { CONTACT } from '../../data/content';
import { FlagIcon } from '../ui/FlagIcon';
import { NetworkGlobe } from '../ui/NetworkGlobe';

function useInViewport(ref: React.RefObject<HTMLElement | null>, threshold = 0.25) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);

  return visible;
}

function useTicker(active: boolean, ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
  return tick;
}

const COINS = ['₹', '$', '€', '£'];

function CurrencyCoinsVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);

  return (
    <div ref={ref} aria-hidden="true" className="group flex items-center justify-center py-6">
      {COINS.map((sym, idx) => (
        <span
          key={sym}
          style={{ zIndex: idx + 1 }}
          className={`relative transition-[margin] duration-500 ease-out ${
            idx > 0
              ? '-ml-[clamp(22px,3vw,36px)] group-hover:-ml-[clamp(8px,1vw,12px)]'
              : ''
          }`}
        >
          <span
            style={{ animationDelay: `${idx * 0.35}s` }}
            className={`relative grid aspect-square w-[clamp(84px,11vw,132px)] place-items-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#F1F0FF_38%,#CFCAFB_78%,#B3ACF5_100%)] shadow-[0_18px_30px_-14px_rgba(59,53,145,0.55),inset_0_-6px_12px_rgba(88,80,250,0.18),inset_0_4px_8px_rgba(255,255,255,0.9)] ${
              visible ? 'animate-float' : ''
            }`}
          >
            <span className="absolute inset-[9%] rounded-full border border-white/80 shadow-[inset_0_2px_6px_rgba(59,53,145,0.18)]" />
            <span className="relative font-heading text-[clamp(34px,4.6vw,56px)] font-bold text-indigo-dark [text-shadow:0_1px_0_#fff,0_-1px_0_rgba(59,53,145,0.35)]">
              {sym}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}

const TRANSFER_STEPS = [
  { label: 'Quote locked', detail: '1 INR = 0.04351 AED' },
  { label: 'Funds received', detail: 'INR 1,00,000' },
  { label: 'Converted', detail: 'AED 4,332.42' },
  { label: 'Paid out via UAEFTS', detail: 'Recipient credited' },
];

function TransferTrackerVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1100);
  const step = visible ? Math.min(tick % (TRANSFER_STEPS.length + 3), TRANSFER_STEPS.length) : 3;
  const delivered = step === TRANSFER_STEPS.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-4 shadow-[0_24px_44px_-28px_rgba(21,20,43,0.45)]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-ink">
            <FlagIcon code="in" className="w-5 rounded-[3px]" />
            <span className="text-muted-ink">to</span>
            <FlagIcon code="ae" className="w-5 rounded-[3px]" />
            <span>Transfer #4821</span>
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
              delivered ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-tint text-indigo-dark'
            }`}
          >
            {delivered ? 'Delivered' : 'In progress'}
          </span>
        </div>

        <ol className="relative flex flex-col gap-3">
          <span className="absolute top-2 bottom-2 left-[9px] w-px bg-line" />
          <span
            className="absolute top-2 left-[9px] w-px bg-indigo transition-[height] duration-700 ease-out"
            style={{
              height: `calc((100% - 16px) * ${Math.max(step - 1, 0) / (TRANSFER_STEPS.length - 1)})`,
            }}
          />
          {TRANSFER_STEPS.map((item, idx) => {
            const state = idx < step ? 'done' : idx === step ? 'now' : 'todo';
            return (
              <li key={item.label} className="relative flex items-start gap-3">
                <span
                  className={`relative z-10 grid size-5 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                    state === 'done'
                      ? 'bg-indigo text-white'
                      : state === 'now'
                        ? 'border-2 border-indigo bg-white text-indigo'
                        : 'border-2 border-line bg-white'
                  }`}
                >
                  {state === 'done' && <Check className="size-3" strokeWidth={3} />}
                  {state === 'now' && <Loader2 className="size-3 animate-spin" />}
                </span>
                <span
                  className={`flex flex-col leading-tight transition-opacity duration-300 ${
                    state === 'todo' ? 'opacity-45' : ''
                  }`}
                >
                  <span className="text-[13px] font-semibold text-ink">{item.label}</span>
                  <span className="text-[11.5px] text-muted-ink">{item.detail}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const RAILS_LIST = [
  { flag: 'ae', name: 'United Arab Emirates', short: 'AED', cur: 'د.إ / AED' },
  { flag: 'gb', name: 'United Kingdom', short: 'GBP', cur: '£ / GBP' },
  { flag: 'us', name: 'United States', short: 'USD', cur: '$ / USD' },
  { flag: 'sg', name: 'Singapore', short: 'SGD', cur: 'S$ / SGD' },
  { flag: 'ke', name: 'Kenya', short: 'KES', cur: 'KSh / KES' },
  { flag: 'sa', name: 'Saudi Arabia', short: 'SAR', cur: '﷼ / SAR' },
];

function LocalRailsVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 2000);
  const len = RAILS_LIST.length;
  const idx = tick % len;
  const rows = [4, 3, 2, 1].map((offset) => RAILS_LIST[(idx + offset) % len]);
  const active = RAILS_LIST[idx];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative flex h-full flex-col items-center justify-end px-6 pb-6"
    >
      <ul className="flex w-full max-w-[260px] flex-col gap-1 [mask-image:linear-gradient(to_bottom,transparent,black_45%)]">
        {rows.map((row) => (
          <li
            key={`${row.flag}-${tick}`}
            className="flex items-center gap-3 rounded-xl bg-white/75 px-3 py-2.5 text-[13px] transition-all duration-500"
          >
            <FlagIcon code={row.flag} className="aspect-square w-6 rounded-full" />
            <span className="flex-1 truncate text-ink-soft">{row.name}</span>
            <span className="text-muted-ink">{row.cur}</span>
          </li>
        ))}
      </ul>

      <div className="relative -mt-3 flex w-full max-w-[300px] items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_24px_44px_-24px_rgba(21,20,43,0.5)] transition-all duration-500">
        <FlagIcon code={active.flag} className="aspect-square w-8 rounded-full" />
        <span className="flex-1 truncate font-heading text-[16px] font-semibold text-ink">
          {active.name}
        </span>
        <span className="text-[14px] font-semibold text-indigo-dark">{active.short}</span>
      </div>
    </div>
  );
}

const KYC_ENTITIES = [
  { flag: 'in', name: 'Acme Exports Pvt Ltd' },
  { flag: 'in', name: 'Meridian Exports LLP' },
  { flag: 'in', name: 'Pune Design Studio' },
];

function KycComplianceVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const stage = visible ? tick % 3 : 2;
  const entity = KYC_ENTITIES[visible ? Math.floor(tick / 3) % KYC_ENTITIES.length : 0];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-end justify-center px-6 pt-6">
      <div className="relative w-full max-w-[280px]">
        <div
          className={`relative z-10 mx-3 -mb-6 rounded-t-2xl border border-line bg-white px-4 pt-3 pb-8 shadow-[0_-8px_24px_-16px_rgba(21,20,43,0.3)] transition-transform duration-700 ease-out ${
            stage === 0 ? 'translate-y-10' : 'translate-y-0'
          }`}
        >
          <span className="flex items-center gap-2 font-heading text-[16px] font-semibold text-ink">
            <FlagIcon code={entity.flag} className="aspect-square w-5 rounded-full" />
            <span className="truncate">{entity.name}</span>
          </span>
          {stage === 2 ? (
            <span className="mt-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700">
              <span className="grid size-3.5 place-items-center rounded-full bg-emerald-600 text-white">
                <Check className="size-2.5" strokeWidth={3.5} />
              </span>
              KYC verified
            </span>
          ) : (
            <span className="mt-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-indigo-dark">
              <Loader2 className="size-3.5 animate-spin" />
              Checking documents
            </span>
          )}
        </div>

        <div className="relative z-20 grid h-36 place-items-center rounded-t-[22px] border border-b-0 border-line bg-gradient-to-b from-white to-[#F7F6FF] shadow-[0_-14px_30px_-20px_rgba(21,20,43,0.35)]">
          <span
            className={`relative grid size-16 place-items-center rounded-2xl transition-colors duration-500 ${
              stage === 2 ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-tint text-indigo'
            }`}
          >
            {stage === 1 && (
              <span className="absolute inset-0 animate-ping rounded-2xl bg-indigo/20" />
            )}
            <ShieldCheck className="relative size-8" strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function SolutionsBentoSection() {
  return (
    <section className="border-t border-line bg-white py-12 sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 sm:px-6 lg:px-10">
        {/* Header + Fixed "Find the right solution" button */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(32px,3.8vw,52px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-ink">
            One account. One quote.
            <br className="hidden sm:block" /> Every corridor you trade in.
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-[46ch] text-[16px] leading-relaxed text-muted-ink">
              Collect from customers abroad, pay suppliers and staff in their own currency, and see
              the fee and rate before every transfer, through licensed partners in each country.
            </p>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-indigo-dark px-6 text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-indigo active:scale-[0.97]"
            >
              Find the right solution
            </a>
          </div>
        </div>

        {/* Top 2 Large Rounded Cards (matches Screenshot 3) */}
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <li className="flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-lavender p-6 sm:p-8">
            <div className="flex min-h-[220px] items-center justify-center sm:min-h-[280px]">
              <CurrencyCoinsVisual />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-indigo-dark">
                More choice. Less complexity.
              </p>
              <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                One account, many currencies.
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                Hold and convert USD, EUR, GBP, AED and more. See the rate and the fee before every
                conversion, without opening a bank account in each country.
              </p>
            </div>
          </li>

          <li className="flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-indigo-tint p-6 sm:p-8">
            <div className="flex min-h-[220px] items-center justify-center sm:min-h-[280px]">
              <NetworkGlobe className="aspect-square w-full max-w-[290px]" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-indigo-dark">
                Collect locally. Pay out locally.
              </p>
              <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                Cross-border payments.
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                Payouts through local rails in 30 countries across Asia, the Middle East, Africa,
                Europe and the Americas, on one route with a locked rate.
              </p>
            </div>
          </li>
        </ul>

        {/* Bottom 3 Clean Cards (matches Screenshot 3 bottom row) */}
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <li className="flex flex-col gap-5">
            <div className="h-[260px] overflow-hidden rounded-[22px] bg-lavender">
              <TransferTrackerVisual />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-indigo-dark">
                Know where your money is.
              </p>
              <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                Track every transfer.
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                See each step from quote to payout, and ask our team on WhatsApp at any point.
              </p>
            </div>
          </li>

          <li className="flex flex-col gap-5">
            <div className="h-[260px] overflow-hidden rounded-[22px] bg-lavender">
              <LocalRailsVisual />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-indigo-dark">
                Local rails. Local currencies.
              </p>
              <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                30 countries, one route.
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                Pay into bank accounts and wallets in your recipient’s own currency, over the rail
                they already use.
              </p>
            </div>
          </li>

          <li className="flex flex-col gap-5">
            <div className="h-[260px] overflow-hidden rounded-[22px] bg-lavender">
              <KycComplianceVisual />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-indigo-dark">Careful by default.</p>
              <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                Built-in compliance.
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                Identity and sanctions checks on every transfer, through licensed partners in each
                country.
              </p>
            </div>
          </li>
        </ul>

        {/* Subtle link row to full Solutions pages */}
        <div className="flex justify-start pt-1">
          <Link
            to="/solutions"
            className="text-[14.5px] font-bold text-indigo-dark hover:underline"
          >
            Compare all 5 NixaFin solutions →
          </Link>
        </div>
      </div>
    </section>
  );
}
