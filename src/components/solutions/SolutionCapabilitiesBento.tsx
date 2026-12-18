import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileText,
  Landmark,
  Link2,
  Lock,
  ShieldCheck,
  Smartphone,
  Terminal,
  Users,
} from 'lucide-react';
import { FlagIcon } from '../ui/FlagIcon';

export interface CapabilityItem {
  num: string;
  title: string;
  text: string;
}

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

function useTicker(active: boolean, ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
  return tick;
}

/* =========================================================
   REUSABLE COMPACT VISUAL PRIMITIVES (TAILORED PER DATA)
   ========================================================= */

/* Rail Chip Matrix (used cleanly for E-Wallet 04 or Payin 02 with distinct rails) */
function RailMatrixVisual({
  title,
  rails,
}: {
  title: string;
  rails: { name: string; region: string; speed: string }[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const active = tick % rails.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[320px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark uppercase">
          <span>{title}</span>
          <span className="text-emerald-700">● Live</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {rails.map((r, i) => {
            const on = i === active;
            return (
              <div
                key={r.name}
                className={`rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                  on
                    ? 'border-indigo/40 bg-lavender/85 shadow-2xs'
                    : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-ink">{r.name}</span>
                  <span
                    className={`size-1.5 rounded-full ${
                      on ? 'bg-emerald-500' : 'bg-line'
                    }`}
                  />
                </div>
                <div className="mt-0.5 text-[10.5px] text-muted-ink">
                  {r.region} · {r.speed}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* Rule / Quorum / Governance Visual */
function GovernanceVisual({
  header,
  ruleTitle,
  badgeText,
  signers,
}: {
  header: string;
  ruleTitle: string;
  badgeText: string;
  signers: { role: string; meta: string }[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const step = visible ? tick % (signers.length + 2) : signers.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[290px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-indigo-dark uppercase">
            <Users className="size-3.5 text-indigo" />
            {header}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-bold transition-colors ${
              step >= signers.length
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-lavender text-indigo-dark'
            }`}
          >
            {step >= signers.length ? badgeText : 'Pending'}
          </span>
        </div>
        <div className="mb-2.5 text-[12.5px] font-semibold text-ink">{ruleTitle}</div>
        <div className="flex flex-col gap-1.5">
          {signers.map((s, idx) => {
            const approved = step > idx;
            return (
              <div
                key={s.role}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[12px] transition-all duration-300 ${
                  approved
                    ? 'border-emerald-200 bg-[#f0fbf6]/80'
                    : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div>
                  <div className="font-semibold text-ink">{s.role}</div>
                  <div className="text-[10.5px] text-muted-ink">{s.meta}</div>
                </div>
                <span
                  className={`grid size-5 place-items-center rounded-full text-white transition-colors ${
                    approved ? 'bg-emerald-600' : 'bg-line text-muted-ink'
                  }`}
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   1. E-WALLETS CUSTOM VISUALS
   ========================================================= */

const EWALLET_BALANCES = [
  { flag: 'us', code: 'USD', name: 'US Dollar Wallet', bal: '$48,250.00', rail: 'SWIFT & Bank transfer' },
  { flag: 'eu', code: 'EUR', name: 'Euro Trade Wallet', bal: '€12,840.00', rail: 'Bank transfer' },
  { flag: 'gb', code: 'GBP', name: 'British Pound Wallet', bal: '£6,120.00', rail: 'Bank transfer' },
  { flag: 'ae', code: 'AED', name: 'UAE Dirham Wallet', bal: 'AED 34,900', rail: 'Bank transfer' },
];

function EWalletSubLedgersVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1700);
  const active = tick % EWALLET_BALANCES.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex w-full max-w-[420px] flex-col gap-2">
      {EWALLET_BALANCES.map((w, idx) => {
        const on = idx === active;
        return (
          <div
            key={w.code}
            className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-400 ${
              on
                ? 'scale-[1.02] border-indigo/40 bg-white shadow-[0_16px_32px_-20px_rgba(88,80,250,0.45)]'
                : 'border-line/70 bg-white/75 opacity-80'
            }`}
          >
            <div className="flex items-center gap-3">
              <FlagIcon code={w.flag} className="aspect-square w-7 rounded-full" />
              <div>
                <div className="text-[13px] font-bold text-ink">{w.name}</div>
                <div className="font-mono text-[10.5px] text-muted-ink">{w.rail}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[13.5px] font-bold text-indigo-dark">{w.bal}</div>
              <div className="text-[10px] font-semibold text-emerald-700">Segregated</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function EWalletInternalSwapVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const phase = tick % 3;

  return (
    <div ref={ref} aria-hidden="true" className="flex w-full max-w-[420px] flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 rounded-2xl border border-line bg-white p-3.5 shadow-xs">
          <div className="font-mono text-[10.5px] font-bold text-muted-ink">FROM WALLET</div>
          <div className="mt-1 font-heading text-[16px] font-bold text-ink">USD Treasury</div>
          <div className="font-mono text-[13px] font-semibold text-indigo-dark">-$5,000.00</div>
        </div>
        <div className="flex flex-col items-center gap-1 px-1">
          <span
            className={`grid size-8 place-items-center rounded-full transition-colors duration-300 ${
              phase === 2 ? 'bg-emerald-600 text-white' : 'bg-indigo text-white'
            }`}
          >
            {phase === 2 ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
          </span>
          <span className="font-mono text-[10px] font-bold text-indigo-dark">T+0*</span>
        </div>
        <div className="flex-1 rounded-2xl border border-line bg-white p-3.5 shadow-xs">
          <div className="font-mono text-[10.5px] font-bold text-muted-ink">TO WALLET</div>
          <div className="mt-1 font-heading text-[16px] font-bold text-ink">EUR Ops</div>
          <div className="font-mono text-[13px] font-semibold text-emerald-700">+€4,605.00</div>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-line bg-white/85 px-4 py-2 font-mono text-[11.5px]">
        <span className="text-muted-ink">Internal FX · Quoted fee upfront</span>
        <span className="font-bold text-emerald-700">
          {phase === 0 ? 'Checking…' : phase === 1 ? 'Converting…' : 'Settled ✓'}
        </span>
      </div>
    </div>
  );
}

function EWalletAutoSweepVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const sources = [
    { from: 'Payin · Bank #8841', amt: '+₹2,40,000' },
    { from: 'VA · DE89 Bank transfer', amt: '+€9,500' },
    { from: 'USD Settlement', amt: '+$14,200' },
  ];
  const idx = tick % sources.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="flex w-full max-w-[290px] flex-col gap-2.5">
        {sources.map((s, i) => (
          <div
            key={s.from}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[12px] transition-all duration-400 ${
              i === idx
                ? 'border-indigo/40 bg-white shadow-sm'
                : 'border-line/70 bg-white/65 opacity-70'
            }`}
          >
            <span className="font-medium text-ink">{s.from}</span>
            <span className="font-mono font-bold text-indigo-dark">{s.amt}</span>
          </div>
        ))}
        <div className="mt-0.5 flex items-center justify-between rounded-xl bg-indigo px-3.5 py-2.5 text-[12px] text-white shadow-xs">
          <span className="font-semibold">Auto-swept to E-Wallet</span>
          <span className="font-mono text-[11px] font-bold text-[#a9f5d5]">T+0* cleared</span>
        </div>
      </div>
    </div>
  );
}

function WideJournalVisual({
  title,
  status,
  entries,
}: {
  title: string;
  status: string;
  entries: { tag: string; label: string; value: string }[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1800);
  const active = tick % entries.length;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="w-full rounded-[22px] border border-line bg-white p-4 shadow-[0_22px_44px_-28px_rgba(21,20,43,0.35)] sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
        <span className="flex items-center gap-2 font-mono text-[11.5px] font-bold text-indigo-dark">
          <FileCheck2 className="size-4 text-indigo" />
          {title}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {status}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {entries.map((row, idx) => (
          <div
            key={row.tag + row.label}
            className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-[12.5px] transition-all duration-300 ${
              idx === active ? 'border-indigo/35 bg-lavender/75' : 'border-line/70 bg-[#FAFAFD]'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="rounded-md border border-line bg-white px-2 py-0.5 font-mono text-[10.5px] font-bold text-indigo-dark">
                {row.tag}
              </span>
              <span className="truncate font-medium text-ink">{row.label}</span>
            </div>
            <span className="shrink-0 font-mono text-[11.5px] font-bold text-indigo-dark">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   2. PAYIN CUSTOM VISUALS
   ========================================================= */

function PayinCheckoutVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1700);
  const buyers = [
    { flag: 'us', country: 'US Buyer', rail: 'SWIFT / Bank', paid: '$18,400.00' },
    { flag: 'eu', country: 'EU Buyer', rail: 'Bank transfer', paid: '€9,250.00' },
    { flag: 'gb', country: 'UK Buyer', rail: 'Bank transfer', paid: '£6,400.00' },
    { flag: 'ae', country: 'UAE Buyer', rail: 'Bank transfer', paid: 'AED 38,500' },
  ];
  const active = tick % buyers.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[400px] rounded-[22px] border border-line bg-white p-4 shadow-[0_22px_44px_-28px_rgba(21,20,43,0.38)]">
      <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] font-bold text-indigo-dark">
        <span>BUYER PAYIN CURRENCIES</span>
        <span className="text-emerald-700">Local credit</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {buyers.map((b, i) => (
          <div
            key={b.country}
            className={`rounded-xl border p-3 transition-all duration-300 ${
              i === active
                ? 'border-indigo/40 bg-lavender/75 shadow-xs'
                : 'border-line/70 bg-[#FAFAFD]'
            }`}
          >
            <div className="flex items-center gap-2">
              <FlagIcon code={b.flag} className="aspect-square w-5 rounded-full" />
              <span className="text-[12px] font-bold text-ink">{b.country}</span>
            </div>
            <div className="mt-1.5 font-mono text-[13.5px] font-bold text-indigo-dark">{b.paid}</div>
            <div className="text-[10.5px] text-muted-ink">{b.rail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PayinWebhookTerminalVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const events = [
    { ev: 'payin.initiated', detail: 'INV-2026-41 · $18,400', code: '200 OK' },
    { ev: 'payin.matched', detail: 'UTR #9928410 verified', code: 'HMAC v1' },
    { ev: 'payin.credited', detail: 'e-FIRA #EF-9042 ready', code: 'Settled' },
  ];
  const idx = tick % events.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-4">
      <div className="w-full max-w-[300px] overflow-hidden rounded-[20px] border border-line bg-white p-3.5 text-ink shadow-[0_20px_38px_-24px_rgba(21,20,43,0.35)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="flex items-center gap-1.5">
            <Terminal className="size-3.5 text-indigo" />
            WEBHOOK STREAM
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            HTTPS
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {events.map((e, i) => (
            <div
              key={e.ev}
              className={`rounded-xl border px-3 py-1.5 font-mono text-[10.5px] transition-all duration-300 ${
                i === idx
                  ? 'border-indigo/40 bg-lavender/80 text-ink shadow-2xs'
                  : 'border-line/70 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-indigo-dark">{e.ev}</span>
                <span className="text-[10px] font-semibold text-emerald-700">{e.code}</span>
              </div>
              <div className="mt-0.5 text-[10px] text-muted-ink">{e.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PayinInvoiceMatchVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1600);
  const matched = tick % 2 === 1 || !visible;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[280px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="rounded-xl border border-line bg-[#FAFAFD] px-3 py-2.5">
          <div className="font-mono text-[10px] font-bold text-muted-ink">INVOICE</div>
          <div className="flex items-center justify-between text-[13px] font-bold text-ink">
            <span>INV-2026-41</span>
            <span className="font-mono text-indigo-dark">$18,400</span>
          </div>
        </div>
        <div className="my-2 flex items-center justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[10.5px] font-bold transition-colors ${
              matched ? 'bg-emerald-50 text-emerald-700' : 'bg-lavender text-indigo-dark'
            }`}
          >
            <Link2 className="size-3" />
            {matched ? 'Auto-matched 100%' : 'Linking UTR…'}
          </span>
        </div>
        <div className="rounded-xl border border-line bg-[#FAFAFD] px-3 py-2.5">
          <div className="font-mono text-[10px] font-bold text-muted-ink">BANK REFERENCE</div>
          <div className="flex items-center justify-between text-[13px] font-bold text-ink">
            <span>UTR #9928410</span>
            <span className="font-mono text-emerald-700">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PayinEfiraCardVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1800);
  const issued = tick % 3 !== 0 || !visible;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[270px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.42)]">
        <div className="flex items-center justify-between border-b border-line pb-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-indigo-dark">
            <FileText className="size-3.5 text-indigo" />
            e-FIRA CERTIFICATE
          </span>
          <span className="font-mono text-[10.5px] text-muted-ink">#EF-9042</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono text-[11px]">
          <div className="flex justify-between">
            <span className="text-muted-ink">Purpose</span>
            <span className="font-semibold text-ink">P0102 · Export</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-ink">Amount</span>
            <span className="font-semibold text-ink">USD 18,400.00</span>
          </div>
        </div>
        <div
          className={`mt-3 flex items-center justify-center gap-1.5 rounded-xl py-2 text-[12px] font-bold transition-colors ${
            issued ? 'bg-emerald-50 text-emerald-700' : 'bg-lavender text-indigo-dark'
          }`}
        >
          <ShieldCheck className="size-4" />
          {issued ? 'Issued automatically' : 'Generating PDF…'}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. PAYOUT CUSTOM VISUALS
   ========================================================= */

function PayoutRouteBypassVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const routes = [
    { corridor: 'INR → AED', rail: 'Bank transfer', eta: 'T+0*' },
    { corridor: 'INR → GBP', rail: 'Bank transfer', eta: 'T+0*' },
    { corridor: 'INR → SGD', rail: 'Bank transfer', eta: 'T+0*' },
  ];
  const idx = tick % routes.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[400px] rounded-[22px] border border-line bg-white p-4 shadow-[0_22px_44px_-28px_rgba(21,20,43,0.4)]">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold text-indigo-dark">
        <span>DIRECT LOCAL CLEARING</span>
        <span className="text-emerald-700">Direct partner route</span>
      </div>
      <div className="flex flex-col gap-2">
        {routes.map((r, i) => (
          <div
            key={r.corridor}
            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
              i === idx ? 'border-emerald-200 bg-[#f0fbf6]/80' : 'border-line/70 bg-[#FAFAFD]'
            }`}
          >
            <div>
              <div className="font-heading text-[13.5px] font-bold text-ink">{r.corridor}</div>
              <div className="font-mono text-[10.5px] text-muted-ink">{r.rail}</div>
            </div>
            <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700 border border-emerald-200">
              {r.eta} ✓
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PayoutMobileWalletsVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1600);
  const wallets = [
    { flag: 'au', label: 'Australia Bank', amt: 'AUD 1,55,000' },
    { flag: 'sg', label: 'Singapore Bank', amt: 'SGD 1,35,000' },
    { flag: 'sg', label: 'Bank transfer', amt: 'SGD 14,500' },
  ];
  const active = tick % wallets.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[22px] border border-line bg-white p-4 shadow-[0_22px_44px_-28px_rgba(21,20,43,0.4)]">
        <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold text-indigo-dark">
          <Smartphone className="size-4 text-indigo" />
          <span>BANK TRANSFER PAYOUTS</span>
        </div>
        <div className="flex flex-col gap-2">
          {wallets.map((w, i) => (
            <div
              key={w.label}
              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-all duration-300 ${
                i === active ? 'border-indigo/40 bg-lavender/80' : 'border-line/70 bg-[#FAFAFD]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FlagIcon code={w.flag} className="aspect-square w-6 rounded-full" />
                <span className="text-[12.5px] font-semibold text-ink">{w.label}</span>
              </div>
              <span className="font-mono text-[12px] font-bold text-emerald-700">{w.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PayoutBatchCsvVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1200);
  const pct = visible ? [38, 72, 100][tick % 3] : 100;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[285px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold">
          <span className="text-ink">payout_batch.csv</span>
          <span className="text-indigo-dark">POST /batches</span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-lavender">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo to-emerald-500 transition-[width] duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[11.5px]">
          <span className="text-muted-ink">Validated rows</span>
          <span className="font-bold text-emerald-700">{pct * 10} / 1,000 ✓</span>
        </div>
      </div>
    </div>
  );
}

function PayoutFxLockVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1000);
  const sec = 59 - (tick % 45);

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[270px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>GUARANTEED QUOTE</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">
            29:{sec < 10 ? `0${sec}` : sec} left
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 font-mono text-[26px] font-bold tracking-tight text-ink">
          <Lock className="size-5 text-emerald-600" />
          <span>84.4200</span>
        </div>
        <div className="mt-1 text-[11.5px] text-muted-ink">
          1 USD = 84.4200 INR · Locked upfront
        </div>
      </div>
    </div>
  );
}

function PayoutTrackingLinkVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const stage = visible ? tick % 3 : 2;
  const steps = ['Quote locked', 'Rail dispatched', 'Credited locally'];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[280px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>track.nixafin.com/po-91</span>
          <span className="text-emerald-700">Live link</span>
        </div>
        <div className="flex flex-col gap-2">
          {steps.map((s, i) => {
            const ok = i <= stage;
            return (
              <div key={s} className="flex items-center gap-2.5 text-[12px]">
                <span
                  className={`grid size-4.5 place-items-center rounded-full text-white transition-colors ${
                    ok ? 'bg-emerald-600' : 'bg-line'
                  }`}
                >
                  {ok && <Check className="size-2.5" strokeWidth={3.5} />}
                </span>
                <span className={ok ? 'font-semibold text-ink' : 'text-muted-ink'}>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   4. VIRTUAL ACCOUNT CUSTOM VISUALS
   ========================================================= */

function VirtualIdentifiersVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1600);
  const accounts = [
    { flag: 'us', cur: 'USD', detail: 'Partner Bank · #8821' },
    { flag: 'eu', cur: 'EUR', detail: 'EUR Settlement · Bank transfer IBAN' },
    { flag: 'gb', cur: 'GBP', detail: 'GBP Settlement · #4401' },
    { flag: 'ae', cur: 'AED', detail: 'AE07 0331 2345 · Bank transfer' },
  ];
  const active = tick % accounts.length;

  return (
    <div ref={ref} aria-hidden="true" className="grid w-full max-w-[420px] grid-cols-1 gap-2 sm:grid-cols-2">
      {accounts.map((a, i) => (
        <div
          key={a.cur}
          className={`rounded-2xl border p-3.5 transition-all duration-300 ${
            i === active
              ? 'border-indigo/40 bg-white shadow-[0_14px_28px_-18px_rgba(88,80,250,0.42)]'
              : 'border-line/70 bg-white/80'
          }`}
        >
          <div className="flex items-center gap-2">
            <FlagIcon code={a.flag} className="aspect-square w-5 rounded-full" />
            <span className="font-heading text-[14px] font-bold text-ink">{a.cur} Account</span>
          </div>
          <div className="mt-1.5 truncate font-mono text-[11px] text-indigo-dark">{a.detail}</div>
        </div>
      ))}
    </div>
  );
}

function VirtualHierarchyVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const childIdx = tick % 3;
  const subs = ['VA-Buyer #01', 'VA-Buyer #02', 'VA-Unit #03'];

  return (
    <div ref={ref} aria-hidden="true" className="flex w-full max-w-[380px] flex-col items-center gap-3">
      <div className="rounded-2xl border border-indigo/30 bg-white px-5 py-3 text-center shadow-sm">
        <div className="font-mono text-[10px] font-bold text-indigo-dark uppercase">Master Treasury</div>
        <div className="font-heading text-[15px] font-bold text-ink">Parent Virtual Ledger</div>
      </div>
      <div className="h-4 w-px bg-indigo/35" />
      <div className="grid w-full grid-cols-3 gap-2">
        {subs.map((s, i) => (
          <div
            key={s}
            className={`rounded-xl border px-2 py-2.5 text-center font-mono text-[11px] font-bold transition-all ${
              i === childIdx
                ? 'border-indigo bg-white text-indigo-dark shadow-xs'
                : 'border-line bg-white/75 text-muted-ink'
            }`}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

function VirtualLiquidityBarVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const bars = [
    { cur: 'USD', pct: 48, amt: '$1,24,000' },
    { cur: 'EUR', pct: 28, amt: '€64,500' },
    { cur: 'GBP', pct: 24, amt: '£41,200' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[285px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="mb-3 font-mono text-[10.5px] font-bold text-indigo-dark">
          REAL-TIME BALANCES
        </div>
        <div className="flex flex-col gap-2.5">
          {bars.map((b) => (
            <div key={b.cur}>
              <div className="flex justify-between font-mono text-[11.5px] font-bold text-ink">
                <span>{b.cur}</span>
                <span className="text-indigo-dark">{b.amt}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-lavender">
                <div
                  className="h-full rounded-full bg-indigo transition-[width] duration-700"
                  style={{ width: visible ? `${b.pct}%` : '20%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VirtualFxConvertSwitchVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const step = tick % 3;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="flex w-full max-w-[280px] flex-col gap-2 rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        {['VA Deposit Settled', 'Auto-Lock FX Rate', 'Disburse via Payout API'].map((label, i) => (
          <div
            key={label}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[12px] font-semibold transition-all ${
              i === step ? 'border-indigo/40 bg-lavender text-indigo-dark' : 'border-line/70 text-ink-soft'
            }`}
          >
            <span>{label}</span>
            <ArrowRight className="size-3.5" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   5. NAMED USD SWIFT CUSTOM VISUALS
   ========================================================= */

function NamedSwiftArrivalVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1600);
  const active = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[400px] rounded-[22px] border border-line bg-white p-4 shadow-[0_22px_44px_-28px_rgba(21,20,43,0.42)]">
      <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
        <span>GLOBAL USD RAIL ROUTING</span>
        <span className="text-emerald-700">MT103 · T+0* cleared</span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {[
          { rail: 'SWIFT BIC', id: 'XXXXUS33XXX', desc: 'International wires' },
          { rail: 'SWIFT / Bank', id: 'Partner Bank', desc: 'Domestic US clearing' },
        ].map((item, i) => (
          <div
            key={item.rail}
            className={`rounded-xl border p-3 transition-all duration-300 ${
              i === active ? 'border-indigo/40 bg-lavender/80' : 'border-line/70 bg-[#FAFAFD]'
            }`}
          >
            <div className="font-heading text-[13.5px] font-bold text-ink">{item.rail}</div>
            <div className="mt-1 font-mono text-[11.5px] font-bold text-indigo-dark">{item.id}</div>
            <div className="mt-0.5 text-[10.5px] text-muted-ink">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NamedUsdVaultVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1800);
  const bal = tick % 2 === 0 ? '$1,45,000.00' : '$2,10,500.00';

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[390px] rounded-[22px] bg-gradient-to-br from-[#5850fa] to-[#3f37d6] p-5 text-white shadow-[0_24px_48px_-24px_rgba(88,80,250,0.65)]">
      <div className="flex items-center justify-between text-[11px] font-mono opacity-85">
        <span className="flex items-center gap-1.5">
          <Landmark className="size-3.5" />
          NAMED USD ACCOUNT
        </span>
        <span>USD</span>
      </div>
      <div className="mt-4 font-heading text-[26px] font-bold tracking-tight tabular-nums">{bal}</div>
      <div className="mt-1 text-[12.5px] text-white/85">Registered in your exact legal entity name</div>
      <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10.5px] opacity-85">
        <span>•••• 4821</span>
        <span>Entity-Named Account</span>
      </div>
    </div>
  );
}

function BankLetterVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1800);
  const confirmed = tick % 3 !== 0 || !visible;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[275px] rounded-[20px] border border-line bg-white p-4 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.4)]">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <span className="font-mono text-[10.5px] font-bold text-indigo-dark">BANK LETTER</span>
          <span className="font-mono text-[10px] text-muted-ink">PDF</span>
        </div>
        <div className="mt-2.5 text-[12.5px] font-bold text-ink">Account Confirmation</div>
        <div className="mt-0.5 text-[11px] text-muted-ink">Holder: Exact Legal Entity Ltd</div>
        <div
          className={`mt-3 flex items-center justify-center gap-1.5 rounded-xl py-2 text-[11.5px] font-bold transition-colors ${
            confirmed ? 'bg-emerald-50 text-emerald-700' : 'bg-lavender text-indigo-dark'
          }`}
        >
          <Check className="size-3.5" />
          {confirmed ? 'Signed & stamped ✓' : 'Preparing PDF…'}
        </div>
      </div>
    </div>
  );
}

function NamedUsdDisburseFanVisual() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const targets = [
    { flag: 'in', label: 'INR · IMPS', amt: '₹40,00,000' },
    { flag: 'ae', label: 'AED · Bank transfer', amt: 'AED 1,20,000' },
    { flag: 'sg', label: 'SGD · Bank transfer', amt: 'SGD 42,000' },
  ];
  const active = tick % targets.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="flex w-full max-w-[280px] flex-col gap-2">
        {targets.map((t, i) => (
          <div
            key={t.label}
            className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-all duration-300 ${
              i === active ? 'border-indigo/40 bg-white shadow-sm' : 'border-line/70 bg-white/75'
            }`}
          >
            <div className="flex items-center gap-2">
              <FlagIcon code={t.flag} className="aspect-square w-5 rounded-full" />
              <span className="font-mono text-[11.5px] font-bold text-ink">{t.label}</span>
            </div>
            <span className="font-mono text-[11.5px] font-bold text-indigo-dark">{t.amt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SOLUTION-SPECIFIC VISUAL SLOT RESOLVER (ALL 5 SOLUTIONS)
   ========================================================= */

function renderVisualForSolution(slug: string, slot: 1 | 2 | 3 | 4 | 5 | 6) {
  switch (slug) {
    case 'e-wallets':
      if (slot === 1) return <EWalletSubLedgersVisual />;
      if (slot === 2) return <EWalletInternalSwapVisual />;
      if (slot === 3) return <EWalletAutoSweepVisual />;
      if (slot === 4) {
        return (
          <RailMatrixVisual
            title="10+ Live Currencies"
            rails={[
              { name: 'Bank transfer', region: 'UAE', speed: '< 30m' },
              { name: 'Bank transfer', region: 'UK', speed: 'T+0*' },
              { name: 'Bank transfer', region: 'SG', speed: '< 2m' },
              { name: 'Bank transfer', region: 'EU', speed: 'Same-day' },
            ]}
          />
        );
      }
      if (slot === 5) {
        return (
          <GovernanceVisual
            header="Spend Rules"
            ruleTitle="Daily Cap $50,000 · Multi-Signatory"
            badgeText="Enforced"
            signers={[
              { role: 'Treasury Manager', meta: 'Initiated batch' },
              { role: 'Finance Approver', meta: 'Signed policy ✓' },
            ]}
          />
        );
      }
      return (
        <WideJournalVisual
          title="DOUBLE-ENTRY WALLET LEDGER"
          status="CA & API ready"
          entries={[
            { tag: 'DR', label: 'USD Operating Wallet · Spot FX', value: '-$5,000.00' },
            { tag: 'CR', label: 'EUR Trade Wallet · Locked 0.921', value: '+€4,605.00' },
            { tag: 'PDF', label: 'Monthly reconciled statement', value: 'Ready' },
          ]}
        />
      );

    case 'payin':
      if (slot === 1) return <PayinCheckoutVisual />;
      if (slot === 2) {
        return (
          <RailMatrixVisual
            title="Local Collection Rails"
            rails={[
              { name: 'Bank Transfer', region: 'India', speed: 'T+0*' },
              { name: 'Bank transfer', region: 'EU', speed: 'T+0*' },
              { name: 'Bank transfer', region: 'UK', speed: 'T+0*' },
              { name: 'Bank transfer', region: 'USA', speed: 'T+0*' },
            ]}
          />
        );
      }
      if (slot === 3) return <PayinWebhookTerminalVisual />;
      if (slot === 4) return <PayinInvoiceMatchVisual />;
      if (slot === 5) return <PayinEfiraCardVisual />;
      return (
        <WideJournalVisual
          title="PUBLISHED PAYIN PRICING"
          status="Zero hidden cuts"
          entries={[
            { tag: 'FX', label: 'Published live benchmark rate', value: 'Locked 15m' },
            { tag: 'FEE', label: 'Flat local clearing rail fee', value: 'Shown upfront' },
            { tag: 'NET', label: 'Exact settlement credited', value: '100% matched' },
          ]}
        />
      );

    case 'payout':
      if (slot === 1) return <PayoutRouteBypassVisual />;
      if (slot === 2) return <PayoutMobileWalletsVisual />;
      if (slot === 3) return <PayoutBatchCsvVisual />;
      if (slot === 4) return <PayoutFxLockVisual />;
      if (slot === 5) return <PayoutTrackingLinkVisual />;
      return (
        <WideJournalVisual
          title="SCHEDULED PAYOUT & APPROVAL QUEUE"
          status="2/2 Signed"
          entries={[
            { tag: 'AUTO', label: 'Monday vendor batch · Scheduled 09:00', value: 'Queued' },
            { tag: 'SIGN', label: 'Treasury Maker + Finance Controller', value: 'Approved ✓' },
            { tag: 'CAP', label: 'Daily corridor velocity guardrail', value: 'Enforced' },
          ]}
        />
      );

    case 'virtual-account':
      if (slot === 1) return <VirtualIdentifiersVisual />;
      if (slot === 2) return <VirtualHierarchyVisual />;
      if (slot === 3) return <PayinInvoiceMatchVisual />;
      if (slot === 4) return <VirtualLiquidityBarVisual />;
      if (slot === 5) return <VirtualFxConvertSwitchVisual />;
      return (
        <WideJournalVisual
          title="POST /V1/VIRTUAL-ACCOUNTS"
          status="201 Active in 1.2s"
          entries={[
            { tag: 'IBAN', label: 'EUR Settlement · Bank transfer', value: 'ACTIVE' },
            { tag: 'USD', label: 'US Dollar · Partner Settlement', value: 'ACTIVE' },
            { tag: 'GBP', label: 'British Pound · Partner Settlement', value: 'ACTIVE' },
          ]}
        />
      );

    case 'named-usd-swift':
    default:
      if (slot === 1) return <NamedSwiftArrivalVisual />;
      if (slot === 2) return <NamedUsdVaultVisual />;
      if (slot === 3) return <BankLetterVisual />;
      if (slot === 4) return <NamedUsdDisburseFanVisual />;
      if (slot === 5) {
        return (
          <GovernanceVisual
            header="Treasury Quorum"
            ruleTitle="High-Value Wire Release Controls"
            badgeText="Quorum Met"
            signers={[
              { role: 'Treasury Maker', meta: 'Drafted wire' },
              { role: 'Authorized Director', meta: 'Signed release ✓' },
            ]}
          />
        );
      }
      return (
        <WideJournalVisual
          title="SWIFT MT103 & E-FIRA EXPORT PACK"
          status="CA audit ready"
          entries={[
            { tag: 'UETR', label: 'f4c9a120-8b2d-4c11 · SWIFT Copy', value: 'Attached' },
            { tag: 'eFIRA', label: 'Automated export realization advice', value: 'Issued' },
            { tag: 'FED', label: 'SWIFT / Bank verification log', value: 'Synced' },
          ]}
        />
      );
  }
}

/* =========================================================
   MAIN EXPORTED BENTO SECTION
   ========================================================= */

export function SolutionCapabilitiesBento({
  slug,
  capabilities,
}: {
  slug: string;
  capabilities: CapabilityItem[];
}) {
  const [c1, c2, c3, c4, c5, c6] = capabilities;

  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Top 2 Large Rounded Bento Cards */}
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {c1 && (
          <li className="flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-lavender p-6 sm:p-8">
            <div className="flex min-h-[210px] items-center justify-center sm:min-h-[245px]">
              {renderVisualForSolution(slug, 1)}
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[12.5px] font-semibold text-indigo-dark">{c1.num}</p>
              <h3 className="font-heading text-[clamp(21px,2.1vw,26px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                {c1.title}
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">{c1.text}</p>
            </div>
          </li>
        )}

        {c2 && (
          <li className="flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-indigo-tint p-6 sm:p-8">
            <div className="flex min-h-[210px] items-center justify-center sm:min-h-[245px]">
              {renderVisualForSolution(slug, 2)}
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[12.5px] font-semibold text-indigo-dark">{c2.num}</p>
              <h3 className="font-heading text-[clamp(21px,2.1vw,26px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                {c2.title}
              </h3>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">{c2.text}</p>
            </div>
          </li>
        )}
      </ul>

      {/* Row 2: 3 Visual Bento Cards */}
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {[
          { item: c3, slot: 3 as const },
          { item: c4, slot: 4 as const },
          { item: c5, slot: 5 as const },
        ].map(
          ({ item, slot }) =>
            item && (
              <li key={item.num} className="flex flex-col gap-5">
                <div className="h-[235px] overflow-hidden rounded-[22px] bg-lavender">
                  {renderVisualForSolution(slug, slot)}
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-[12.5px] font-semibold text-indigo-dark">
                    {item.num}
                  </p>
                  <h3 className="font-heading text-[clamp(20px,2vw,24px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
                    {item.title}
                  </h3>
                  <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted-ink">
                    {item.text}
                  </p>
                </div>
              </li>
            )
        )}
      </ul>

      {/* Row 3: Full-Width Horizontal Spotlight Bento Card (06) */}
      {c6 && (
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[26px] bg-lavender p-6 sm:p-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[12.5px] font-semibold text-indigo-dark">{c6.num}</p>
            <h3 className="font-heading text-[clamp(21px,2.1vw,26px)] leading-tight font-semibold tracking-[-0.025em] text-ink">
              {c6.title}
            </h3>
            <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">{c6.text}</p>
          </div>
          {renderVisualForSolution(slug, 6)}
        </div>
      )}
    </div>
  );
}
