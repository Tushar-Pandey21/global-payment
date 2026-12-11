import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Heart,
  Layers,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react';
import { FlagIcon } from '../ui/FlagIcon';

function useInViewport(ref: React.RefObject<HTMLElement | null>, threshold = 0.2) {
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

function useLiveMs(active: boolean) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setMs((v) => v + 400), 400);
    return () => window.clearInterval(id);
  }, [active]);
  return ms;
}

const DISBURSE_ROUTES = [
  {
    from: { flag: 'us', bank: 'JPMorgan Chase', cur: 'USD' },
    to: { flag: 'in', bank: 'HDFC Bank', cur: 'INR' },
    latency: '14ms',
    rail: 'ISO 20022 · RTGS',
  },
  {
    from: { flag: 'gb', bank: 'Barclays Bank', cur: 'GBP' },
    to: { flag: 'ae', bank: 'Emirates NBD', cur: 'AED' },
    latency: '18ms',
    rail: 'UAEFTS Direct Rail',
  },
  {
    from: { flag: 'sg', bank: 'DBS Bank', cur: 'SGD' },
    to: { flag: 'ph', bank: 'BDO Unibank', cur: 'PHP' },
    latency: '11ms',
    rail: 'FAST & InstaPay Direct',
  },
];

function FintechVisual({ ms }: { ms: number }) {
  const r = DISBURSE_ROUTES[Math.floor(ms / 2400) % DISBURSE_ROUTES.length];
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-[370px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur transition-all duration-300">
        <div className="mb-3.5 flex items-center justify-between border-b border-line/70 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="rounded-md bg-indigo-tint/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-dark">
              POST /v1/rails/disburse
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
            200 OK
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-lavender/50 p-3">
          <div className="flex min-w-0 items-center gap-2">
            <FlagIcon code={r.from.flag} className="w-5 shrink-0 rounded-[3px]" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[12px] font-semibold text-ink">{r.from.bank}</span>
              <span className="text-[10.5px] font-medium text-muted-ink">
                Origin ({r.from.cur})
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center px-1">
            <span className="font-mono text-[10px] font-bold text-indigo">{r.latency}</span>
            <div className="relative my-0.5 flex items-center">
              <span className="h-0.5 w-9 rounded-full bg-indigo/30" />
              <Zap className="absolute left-1/2 size-3 -translate-x-1/2 animate-bounce text-indigo" />
            </div>
            <span className="text-[9px] font-semibold text-emerald-600">Direct</span>
          </div>

          <div className="flex min-w-0 items-center justify-end gap-2 text-right">
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[12px] font-semibold text-ink">{r.to.bank}</span>
              <span className="text-[10.5px] font-medium text-muted-ink">
                Payout ({r.to.cur})
              </span>
            </div>
            <FlagIcon code={r.to.flag} className="w-5 shrink-0 rounded-[3px]" />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-ink">
          <span className="flex items-center gap-1 text-ink-soft">
            <ShieldCheck className="size-3.5 text-indigo" />
            {r.rail}
          </span>
          <span className="flex items-center gap-1 font-semibold text-emerald-600">
            <Check className="size-3" strokeWidth={3} />
            Instant API Payout
          </span>
        </div>
      </div>
    </div>
  );
}

const PSP_RAILS = [
  { flag: 'ae', name: 'UAE Dirham', rail: 'UAEFTS', status: 'Instant · 0s', cur: 'AED' },
  { flag: 'gb', name: 'British Pound', rail: 'FPS Rails', status: 'Instant · 2s', cur: 'GBP' },
  { flag: 'sg', name: 'Singapore Dollar', rail: 'FAST Rails', status: 'Instant · 0s', cur: 'SGD' },
];

function PspVisual({ ms }: { ms: number }) {
  const active = Math.floor(ms / 1600) % PSP_RAILS.length;
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-[370px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-indigo text-white shadow-sm">
              <Globe2 className="size-3.5" />
            </span>
            <span className="text-[12.5px] font-semibold text-ink">Global Payment Gateway</span>
          </div>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-dark">
            Single Integration
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {PSP_RAILS.map((item, i) => {
            const on = i === active;
            return (
              <div
                key={item.cur}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 transition-all duration-300 ${
                  on
                    ? 'translate-x-1 border-indigo bg-indigo-tint/40 shadow-sm'
                    : 'border-line/70 bg-white/80 opacity-75'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FlagIcon code={item.flag} className="w-5 rounded-[2px]" />
                  <div className="flex flex-col">
                    <span className="text-[12px] leading-tight font-semibold text-ink">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-muted-ink">{item.rail}</span>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold transition-colors ${
                    on ? 'bg-emerald-50 text-emerald-700' : 'bg-field text-muted-ink'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-ink">
          <span>Auto-Routed via Best Rail</span>
          <span className="font-semibold text-indigo">30+ Local Corridors</span>
        </div>
      </div>
    </div>
  );
}

const REMIT_PAIRS = [
  { fromFlag: 'qa', fromCur: 'QAR', toFlag: 'ph', toCur: 'PHP', rate: '1 QAR = 15.48 PHP' },
  { fromFlag: 'sa', fromCur: 'SAR', toFlag: 'in', toCur: 'INR', rate: '1 SAR = 22.42 INR' },
  { fromFlag: 'ae', fromCur: 'AED', toFlag: 'pk', toCur: 'PKR', rate: '1 AED = 75.80 PKR' },
];

function RemittanceVisual({ ms }: { ms: number }) {
  const r = REMIT_PAIRS[Math.floor(ms / 2000) % REMIT_PAIRS.length];
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
            <FlagIcon code={r.fromFlag} className="w-5 rounded-[2px]" />
            <span>{r.fromCur}</span>
            <ArrowRight className="size-3 text-indigo" />
            <FlagIcon code={r.toFlag} className="w-5 rounded-[2px]" />
            <span>{r.toCur}</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            T+0 Rail
          </span>
        </div>

        <div className="my-2 flex items-center justify-center py-2">
          {['$', '€', '₹'].map((sym, i) => (
            <span key={sym} style={{ zIndex: i + 1 }} className={`relative ${i > 0 ? '-ml-4' : ''}`}>
              <span
                style={{ animationDelay: `${i * 0.3}s` }}
                className="animate-float relative grid aspect-square w-14 place-items-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#F1F0FF_38%,#CFCAFB_78%,#B3ACF5_100%)] shadow-[0_12px_22px_-10px_rgba(59,53,145,0.5),inset_0_-4px_8px_rgba(88,80,250,0.18),inset_0_3px_6px_rgba(255,255,255,0.9)]"
              >
                <span className="absolute inset-[10%] rounded-full border border-white/80 shadow-[inset_0_1px_4px_rgba(59,53,145,0.18)]" />
                <span className="relative font-heading text-[22px] font-bold text-indigo-dark">
                  {sym}
                </span>
              </span>
            </span>
          ))}
        </div>

        <div className="mt-2 rounded-xl border border-line/70 bg-lavender/60 px-3 py-2 text-center">
          <div className="text-[12px] font-bold text-indigo-dark">{r.rate}</div>
          <div className="mt-0.5 text-[10.5px] text-muted-ink">Guaranteed FX Settlement</div>
        </div>
      </div>
    </div>
  );
}

const FX_TICKERS = [
  { pair: 'EUR/USD', rate: '1.0842', change: '+0.24%' },
  { pair: 'USD/AED', rate: '3.6725', change: 'Locked' },
  { pair: 'GBP/USD', rate: '1.2915', change: '+0.18%' },
];

function BrokersVisual({ ms }: { ms: number }) {
  const t = FX_TICKERS[Math.floor(ms / 2000) % FX_TICKERS.length];
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-2 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="size-3.5 text-indigo" />
            <span className="font-heading text-[13px] font-bold text-ink">{t.pair}</span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            {t.change}
          </span>
        </div>

        <div className="flex items-baseline justify-between py-1">
          <span className="font-heading text-[24px] font-bold tracking-tight text-ink">
            {t.rate}
          </span>
          <span className="rounded bg-indigo-tint px-1.5 py-0.5 text-[10.5px] font-bold text-indigo-dark">
            Spread: 0.00%
          </span>
        </div>

        <div className="relative my-2 h-14 w-full overflow-hidden rounded-lg bg-indigo-tint/30 p-1">
          <svg className="size-full overflow-visible" viewBox="0 0 200 48" fill="none">
            <defs>
              <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5850FA" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#5850FA" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 38 Q 30 20 60 26 T 120 18 T 170 10 L 200 6 L 200 48 L 0 48 Z"
              fill="url(#chart-glow)"
            />
            <path
              d="M 0 38 Q 30 20 60 26 T 120 18 T 170 10 L 200 6"
              stroke="#5850FA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="200" cy="6" r="3.5" fill="#5850FA" />
          </svg>
        </div>

        <div className="flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Execution: &lt;10ms</span>
          <span className="font-semibold text-emerald-600">Deep Liquidity Book</span>
        </div>
      </div>
    </div>
  );
}

const SUPPLIER_BATCH = [
  { flag: 'vn', label: 'Engineering Team', amount: '$8,450.00 USD' },
  { flag: 'de', label: 'Cloud Infra Supplier', amount: '€3,200.00 EUR' },
  { flag: 'br', label: 'São Paulo Contractors', amount: 'R$ 14,200 BRL' },
];

function BusinessesVisual() {
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5">
            <Layers className="size-3.5 text-indigo" />
            <span className="text-[12.5px] font-semibold text-ink">Global Supplier Batch</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            3/3 Dispatched
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          {SUPPLIER_BATCH.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-line/60 bg-lavender/40 px-2.5 py-1.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FlagIcon code={row.flag} className="w-4 shrink-0 rounded-[2px]" />
                <span className="truncate text-[11px] font-semibold text-ink">{row.label}</span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-[11px] font-bold text-ink-soft">{row.amount}</span>
                <span className="grid size-3.5 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Zero Correspondent Fees</span>
          <span className="font-semibold text-indigo">Same-Day Payout</span>
        </div>
      </div>
    </div>
  );
}

function DiasporaVisual({ ms }: { ms: number }) {
  const credited = Math.floor(ms / 2200) % 2 === 1;
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
            <Heart className="size-3.5 fill-rose-500/20 text-rose-500" />
            <span>Family Support Transfer</span>
          </div>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 text-[10px] font-bold text-indigo-dark">
            0% Hidden Fees
          </span>
        </div>

        <div className="my-2 rounded-xl border border-line/70 bg-gradient-to-r from-indigo-tint/50 via-white to-purple-tint/50 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <FlagIcon code="sa" className="w-5 rounded-[2px]" />
              <div className="flex flex-col">
                <span className="text-[11px] text-muted-ink">You send</span>
                <span className="text-[13px] font-bold text-ink">SAR 2,500</span>
              </div>
            </div>
            <ArrowRight className="size-4 text-indigo" />
            <div className="flex items-center gap-1.5 text-right">
              <div className="flex flex-col">
                <span className="text-[11px] text-muted-ink">Family gets</span>
                <span className="text-[13px] font-bold text-indigo-dark">₹ 56,120</span>
              </div>
              <FlagIcon code="in" className="w-5 rounded-[2px]" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-emerald-800">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
            <CheckCircle2 className="size-3.5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[11.5px] font-bold">
              {credited ? "Credited to Recipient's Bank" : 'Transferring funds safely'}
            </span>
            <span className="text-[10px] text-emerald-700/90">
              Direct to Account · 45 seconds
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FamiliesVisual({ ms }: { ms: number }) {
  const balance = (4820 + (Math.floor(ms / 1800) % 3) * 1250).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-indigo/20 bg-indigo-tint/70 p-2 text-indigo-dark">
          <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-indigo text-white shadow-sm">
            <Wallet className="size-3.5" />
          </span>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[11px] font-bold">Incoming Deposit: +$1,250.00</span>
            <span className="text-[9.5px] text-muted-ink">Funds available immediately</span>
          </div>
        </div>

        <div className="my-2 rounded-xl border border-line/80 bg-white p-3 text-center shadow-sm">
          <span className="text-[11px] font-medium text-muted-ink">
            Account Balance (Available)
          </span>
          <div className="font-heading text-[22px] font-bold text-ink">${balance}</div>
        </div>

        <div className="flex items-center justify-center gap-1.5 pt-1">
          {['Direct IBAN', 'GCash', 'bKash', 'UPI'].map((rail) => (
            <span
              key={rail}
              className="rounded-full border border-line/80 bg-lavender/50 px-2 py-0.5 text-[9.5px] font-semibold text-ink-soft"
            >
              {rail}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentsVisual() {
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
            <GraduationCap className="size-4 text-indigo" />
            <span>Tuition &amp; Invoicing</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            Verified Student Rail
          </span>
        </div>

        <div className="my-2 rounded-xl border border-line/80 bg-lavender/40 p-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-ink">Invoice #NIXA-9410</span>
              <span className="text-[12px] font-bold text-ink">University Tuition Payout</span>
            </div>
            <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
              Paid in Full
            </span>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between border-t border-line/60 pt-2">
            <span className="font-heading text-[18px] font-bold text-indigo-dark">
              £ 4,200.00 GBP
            </span>
            <span className="text-[10px] font-medium text-muted-ink">Mid-Market Locked</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Zero Wire Deductions</span>
          <span className="font-semibold text-emerald-600">Local Bank Credit</span>
        </div>
      </div>
    </div>
  );
}

export function WhoWeServeSection() {
  const ref = useRef<HTMLElement | null>(null);
  const visible = useInViewport(ref);
  const ms = useLiveMs(visible);

  const topCards = [
    {
      tone: 'bg-lavender',
      visual: <FintechVisual ms={ms} />,
      eyebrow: 'Rails & Compliant Infrastructure',
      title: 'Fintech & Financial Institutions',
      text: 'Embed cross-border payment rails into your products with reliable, compliant infrastructure.',
    },
    {
      tone: 'bg-indigo-tint',
      visual: <PspVisual ms={ms} />,
      eyebrow: 'Single-Integration Routing',
      title: 'PSPs & Payment Companies',
      text: 'Expand your payout and collection coverage across new corridors through a single integration.',
    },
  ];

  const bottomCards = [
    {
      tone: 'bg-lavender',
      visual: <RemittanceVisual ms={ms} />,
      eyebrow: 'Competitive FX & Settlement',
      title: 'Remittance Operators',
      text: 'Scale your money transfer business with competitive FX rates and fast settlement.',
    },
    {
      tone: 'bg-indigo-tint',
      visual: <BrokersVisual ms={ms} />,
      eyebrow: 'Liquidity & Real-Time Rates',
      title: 'Brokers & FX Businesses',
      text: 'Move liquidity and fund client accounts quickly across borders at transparent rates.',
    },
    {
      tone: 'bg-lavender',
      visual: <BusinessesVisual />,
      eyebrow: 'Global Supplier & Team Payouts',
      title: 'International Businesses',
      text: 'Pay suppliers, contractors, and teams abroad without high fees or slow transfers.',
    },
    {
      tone: 'bg-indigo-tint',
      visual: <DiasporaVisual ms={ms} />,
      eyebrow: 'Safe Family Remittance',
      title: 'Migrant Workers & Diaspora Communities',
      text: 'Send money home safely, quickly, and affordably to the people who depend on it.',
    },
    {
      tone: 'bg-lavender',
      visual: <FamiliesVisual ms={ms} />,
      eyebrow: 'Direct Bank & Mobile Wallets',
      title: 'Families & Recipients Abroad',
      text: 'Receive funds directly to bank accounts or mobile wallets, with clear fees and fast delivery.',
    },
    {
      tone: 'bg-indigo-tint',
      visual: <StudentsVisual />,
      eyebrow: 'Transparent Tuition & Freelance Pay',
      title: 'Students & Freelancers Abroad',
      text: 'Get tuition, living expenses, and client payments across borders without hidden charges.',
    },
  ];

  return (
    <section ref={ref} id="who-we-serve" className="scroll-mt-24 border-t border-line bg-white py-12 sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:gap-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(32px,3.8vw,52px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-ink">
            Who We Serve
          </h2>
          <p className="max-w-[46ch] text-[16px] leading-relaxed text-muted-ink">
            Fast, secure cross-border payments for businesses and individuals, wherever money
            needs to move.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Top 2 Large Cards */}
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {topCards.map((c) => (
              <li
                key={c.title}
                className={`group flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgba(74,66,232,0.12)] sm:p-8 ${c.tone}`}
              >
                <div className="flex min-h-[220px] items-center justify-center sm:min-h-[280px]">
                  {c.visual}
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[13px] font-semibold text-indigo-dark">{c.eyebrow}</p>
                  <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-indigo-dark">
                    {c.title}
                  </h3>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                    {c.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Bottom 6 Cards (2 rows of 3) */}
          <ul className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-3">
            {bottomCards.map((c) => (
              <li key={c.title} className="group flex flex-col gap-5">
                <div
                  className={`h-[260px] overflow-hidden rounded-[22px] transition-transform duration-300 group-hover:scale-[1.015] ${c.tone}`}
                >
                  {c.visual}
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[13px] font-semibold text-indigo-dark">{c.eyebrow}</p>
                  <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-indigo-dark">
                    {c.title}
                  </h3>
                  <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
                    {c.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
