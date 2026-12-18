import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Landmark,
  Lock,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Terminal,
  UploadCloud,
} from 'lucide-react';
import type { SectorCapability } from '../../data/industries';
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
   REUSABLE WIDE TABLET LEDGER STRIP (LIGHT THEME)
   ========================================================= */

function WideLedgerVisual({
  header,
  badge,
  rows,
}: {
  header: string;
  badge: string;
  rows: { tag: string; label: string; value: string }[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const active = tick % rows.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_48px_-28px_rgba(21,20,43,0.38)] sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <span className="font-mono text-[10.5px] font-bold tracking-wider text-indigo-dark uppercase">
            {header}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {badge}
          </span>
        </div>
        <div className="space-y-2">
          {rows.map((row, idx) => {
            const on = idx === active;
            return (
              <div
                key={row.tag}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-[12px] transition-all duration-300 ${
                  on
                    ? 'border-indigo/35 bg-lavender/85 shadow-2xs'
                    : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      on ? 'bg-indigo text-white' : 'bg-indigo-tint text-indigo-dark'
                    }`}
                  >
                    {row.tag}
                  </span>
                  <span className="truncate font-medium text-ink">{row.label}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-bold text-indigo-dark">
                  {row.value}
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
   SECTOR 1: FINTECH (01 - 06)
   ========================================================= */

function FintechVirtualIbanDrawer() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1450);
  const items = [
    { flag: 'eu', ccy: 'EUR · Bank transfer', acct: 'DE89 3704 0044 ·· 8120', bal: '€64,200' },
    { flag: 'us', ccy: 'USD · ACH', acct: '0260 7315 0 ·· 4491', bal: '$118,500' },
    { flag: 'ae', ccy: 'AED · Bank transfer', acct: 'AE07 0331 2345 ·· 0019', bal: 'AED 92,000' },
    { flag: 'gb', ccy: 'GBP · FPS', acct: '04-00-75 ·· 391042', bal: '£41,800' },
  ];
  const active = tick % items.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>GET /V1/ACCOUNTS</span>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 text-[10px]">Per-user vIBAN</span>
        </div>
        <div className="space-y-1.5">
          {items.map((item, i) => {
            const on = i === active;
            return (
              <div
                key={item.ccy}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 transition-all duration-300 ${
                  on ? 'border-indigo/40 bg-lavender/85 shadow-2xs' : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FlagIcon code={item.flag} className="w-5 rounded-[3px]" />
                  <div>
                    <div className="text-[11.5px] font-bold text-ink">{item.ccy}</div>
                    <div className="font-mono text-[9.5px] text-muted-ink">{item.acct}</div>
                  </div>
                </div>
                <span className="font-mono text-[11.5px] font-bold text-indigo-dark">{item.bal}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FintechPayinPayoutBridge() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const phase = tick % 3;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between text-[11px]">
          <span className="font-mono font-bold text-indigo-dark">TWO-WAY LOCAL RAILS</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            10 live currencies + INR
          </span>
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div
            className={`rounded-xl border p-2.5 text-center transition-all duration-300 ${
              phase === 0 ? 'border-indigo/45 bg-lavender/90' : 'border-line bg-[#FAFAFD]'
            }`}
          >
            <div className="font-mono text-[10px] font-bold text-indigo">PAY-IN LEG</div>
            <div className="mt-1 flex items-center justify-center gap-1">
              <FlagIcon code="us" className="w-4 rounded-[2px]" />
              <FlagIcon code="eu" className="w-4 rounded-[2px]" />
            </div>
            <div className="mt-1 text-[10.5px] font-semibold text-ink">ACH / Bank transfer</div>
          </div>

          <div className="grid size-9 place-items-center rounded-full bg-indigo text-white shadow-sm">
            <ArrowLeftRight className="size-4" />
          </div>

          <div
            className={`rounded-xl border p-2.5 text-center transition-all duration-300 ${
              phase === 2 ? 'border-emerald-400/60 bg-emerald-50/70' : 'border-line bg-[#FAFAFD]'
            }`}
          >
            <div className="font-mono text-[10px] font-bold text-emerald-700">PAYOUT LEG</div>
            <div className="mt-1 flex items-center justify-center gap-1">
              <FlagIcon code="ae" className="w-4 rounded-[2px]" />
              <FlagIcon code="sg" className="w-4 rounded-[2px]" />
            </div>
            <div className="mt-1 text-[10.5px] font-semibold text-ink">Bank transfer / Bank transfer</div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-lavender/70 px-3 py-2 font-mono text-[10.5px]">
          <span className="text-muted-ink">Correspondent hops</span>
          <span className="font-bold text-indigo-dark">0 hops · Direct clearing</span>
        </div>
      </div>
    </div>
  );
}

function FintechFxLockTimer() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1100);
  const isForward = tick % 4 >= 2;
  const mins = 29 - (tick % 4);
  const secs = String(52 - ((tick * 11) % 45)).padStart(2, '0');

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-indigo-dark">
            <Lock className="size-3" /> RATE LOCKED
          </span>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-dark">
            {isForward ? '6M Forward' : `${mins}:${secs} left`}
          </span>
        </div>
        <div className="rounded-xl border border-indigo/25 bg-lavender/75 px-3 py-2.5 text-center">
          <div className="text-[10.5px] text-muted-ink">Guaranteed Wholesale Quote</div>
          <div className="mt-0.5 font-heading text-[20px] font-bold text-ink">
            1 USD = ₹85.42
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
          <div
            className={`rounded-lg px-2 py-1 text-center font-bold transition-colors ${
              !isForward ? 'bg-indigo text-white' : 'bg-[#FAFAFD] text-muted-ink'
            }`}
          >
            30m Spot Lock
          </div>
          <div
            className={`rounded-lg px-2 py-1 text-center font-bold transition-colors ${
              isForward ? 'bg-indigo text-white' : 'bg-[#FAFAFD] text-muted-ink'
            }`}
          >
            6m Forward
          </div>
        </div>
      </div>
    </div>
  );
}

function FintechComplianceChecklist() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1200);
  const active = tick % 4;
  const checks = [
    { label: 'KYB / Entity Verification', tag: 'Automated' },
    { label: 'OFAC & Sanctions Screen', tag: '0 hits' },
    { label: 'RBI Form A2 Purpose Code', tag: 'Attached' },
    { label: 'e-FIRA & e-VRC Support', tag: 'Issued' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="size-3.5 text-indigo" /> COMPLIANCE GUARD
          </span>
          <span className="text-emerald-700">PASS</span>
        </div>
        <div className="space-y-1.5">
          {checks.map((c, i) => {
            const on = i <= active;
            return (
              <div
                key={c.label}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                  i === active
                    ? 'border-indigo/40 bg-lavender/80 font-semibold text-ink'
                    : 'border-line/60 bg-[#FAFAFD] text-ink-soft'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Check
                    className={`size-3 shrink-0 ${on ? 'text-emerald-600' : 'text-line'}`}
                  />
                  <span className="truncate">{c.label}</span>
                </span>
                <span className="font-mono text-[9.5px] font-bold text-indigo-dark">{c.tag}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FintechNamedSwiftPlaque() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const mode = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-indigo/25 bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold text-indigo-dark">
            <Landmark className="size-3.5" /> NAMED USD SWIFT
          </span>
          <FlagIcon code="us" className="w-4.5 rounded-[3px]" />
        </div>
        <div className="rounded-xl border border-line bg-lavender/75 p-2.5">
          <div className="text-[10px] font-semibold text-muted-ink">BENEFICIARY LEGAL TITLE</div>
          <div className="mt-0.5 font-heading text-[13px] font-bold text-ink">
            {mode === 0 ? 'FINLOOP TECHNOLOGIES INC.' : 'FINLOOP TREASURY CLIENT'}
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-indigo-dark">
            <span>SWIFT · Partner Bank</span>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700">
              100% Match
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTOR 2: PAYMENTS & PSP (01 - 06)
   ========================================================= */

function PspDestinationsMatrix() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1250);
  const active = tick % 6;
  const markets = [
    { flag: 'ae', code: 'UAE', rail: 'Bank transfer' },
    { flag: 'sg', code: 'SGP', rail: 'Bank transfer' },
    { flag: 'gb', code: 'GBR', rail: 'FPS' },
    { flag: 'ke', code: 'KEN', rail: 'Bank transfer' },
    { flag: 'br', code: 'BRA', rail: 'PIX' },
    { flag: 'mx', code: 'MEX', rail: 'SPEI' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>CORRIDOR SWITCHBOARD</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">
            Same-day API
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {markets.map((m, i) => {
            const on = i <= active;
            return (
              <div
                key={m.code}
                className={`flex items-center justify-between rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                  i === active
                    ? 'border-indigo/45 bg-lavender/90 shadow-2xs'
                    : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <FlagIcon code={m.flag} className="w-4.5 rounded-[2px]" />
                  <div>
                    <div className="text-[11px] font-bold text-ink">{m.code}</div>
                    <div className="font-mono text-[9.5px] text-muted-ink">{m.rail}</div>
                  </div>
                </div>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold ${
                    on ? 'bg-indigo text-white' : 'bg-line/50 text-muted-ink'
                  }`}
                >
                  ON
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PspLocalRailSpeed() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const rails = [
    { name: 'Bank transfer', region: 'Europe', time: 'T+0*', pct: '96%' },
    { name: 'Bank transfer', region: 'UK', time: '12s', pct: '92%' },
    { name: 'Bank transfer / PIX', region: 'KE · BR', time: '8s', pct: '94%' },
    { name: 'Bank transfer', region: 'Dubai / UAE', time: '<45m', pct: '85%' },
  ];
  const active = tick % rails.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>DIRECT LOCAL CLEARING</span>
          <span className="text-emerald-700">Live telemetry</span>
        </div>
        <div className="space-y-2.5">
          {rails.map((r, i) => {
            const on = i === active;
            return (
              <div key={r.name} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={`font-semibold ${on ? 'text-indigo-dark' : 'text-ink'}`}>
                    {r.name} <span className="text-[10px] text-muted-ink">· {r.region}</span>
                  </span>
                  <span className="font-mono text-[10.5px] font-bold text-emerald-700">
                    {r.time}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-lavender">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      on ? 'bg-indigo' : 'bg-indigo/40'
                    }`}
                    style={{ width: r.pct }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PspWhiteLabelSkins() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const skin = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2.5 flex items-center justify-between text-[10.5px] font-bold">
          <span className="font-mono text-indigo-dark">WHITE-LABEL PORTAL</span>
          <span className="rounded-full bg-lavender px-2 py-0.5 text-muted-ink">Custom UI</span>
        </div>
        <div className="rounded-xl border border-line bg-[#FAFAFD] p-3 transition-all">
          <div className="flex items-center justify-between">
            <span className="font-heading text-[13px] font-bold text-ink">
              {skin === 0 ? 'PayStacker Checkout' : 'NovaPay Merchant Hub'}
            </span>
            <span
              className={`size-2.5 rounded-full ${skin === 0 ? 'bg-indigo' : 'bg-emerald-500'}`}
            />
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[11px] border border-line/60">
            <span className="text-muted-ink">Sub-merchant FX</span>
            <span className="font-mono font-bold text-ink">$42,800 · Ready</span>
          </div>
          <div className="mt-2 text-center font-mono text-[9.5px] text-muted-ink">
            Infrastructure powered silently by NixaFin API
          </div>
        </div>
      </div>
    </div>
  );
}

function PspSubMerchantLedger() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1350);
  const rows = [
    { id: 'SUB-0412', flag: 'us', amt: '$18,200' },
    { id: 'SUB-0418', flag: 'eu', amt: '€9,450' },
    { id: 'SUB-0425', flag: 'ae', amt: 'AED 31,000' },
  ];
  const active = tick % rows.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>SUB-MERCHANT vACCOUNTS</span>
          <span className="text-emerald-700">1:1 Match</span>
        </div>
        <div className="space-y-1.5">
          {rows.map((r, i) => (
            <div
              key={r.id}
              className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 shadow-2xs'
                  : 'border-line/60 bg-[#FAFAFD]'
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-[11px] font-bold text-ink">
                <FlagIcon code={r.flag} className="w-4 rounded-[2px]" />
                {r.id}
              </span>
              <span className="font-mono text-[11px] font-bold text-indigo-dark">{r.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PspPreValidationCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const active = tick % 3;
  const rules = [
    { name: 'IBAN Checksum Validation', status: 'OK' },
    { name: 'Sort Code / Routing Check', status: 'Synced' },
    { name: 'Beneficiary Name Match', status: '99.8%' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <Terminal className="size-3.5" /> PRE-VALIDATION
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9.5px] text-emerald-700">
            0 bounces
          </span>
        </div>
        <div className="space-y-1.5">
          {rules.map((rule, i) => (
            <div
              key={rule.name}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 font-semibold text-ink'
                  : 'border-line/60 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <span className="truncate">{rule.name}</span>
              <span className="font-mono text-[10px] font-bold text-emerald-700">{rule.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTOR 3: PAYROLL (01 - 06)
   ========================================================= */

function PayrollCsvBatchCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const sent = 136 + (tick % 7);

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-indigo-dark">
            <UploadCloud className="size-3.5" /> PAYROLL_MAY.CSV
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
            {sent}/142 Dispatched
          </span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-indigo/25 bg-lavender/75 p-3">
          <div>
            <div className="text-[11px] text-muted-ink">Single batch disbursement</div>
            <div className="font-heading text-[18px] font-bold text-ink">10 Live Currencies</div>
          </div>
          <div className="flex -space-x-1">
            {['ph', 'ae', 'de', 'ke'].map((c) => (
              <FlagIcon key={c} code={c} className="w-6 rounded-full ring-2 ring-white" />
            ))}
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold text-indigo-dark">
          <span>CSV Upload or POST /v1/batches</span>
          <ArrowRight className="size-3.5" />
        </div>
      </div>
    </div>
  );
}

function PayrollLocalWalletsCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const channels = [
    { flag: 'ke', rail: 'Bank transfer Wallet', target: '+254 ·· 8192', tag: 'Mobile Money' },
    { flag: 'de', rail: 'Local IBAN', target: 'DE89 ·· 4410', tag: 'Bank transfer' },
    { flag: 'mx', rail: 'CLABE Bank', target: '0121 ·· 9031', tag: 'SPEI' },
    { flag: 'gb', rail: 'Sort Code', target: '04-00-75 ·· 218', tag: 'FPS' },
  ];
  const active = tick % channels.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>BANK & MOBILE RAILS</span>
          <span className="text-emerald-700">100% net pay</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {channels.map((ch, i) => {
            const on = i === active;
            return (
              <div
                key={ch.rail}
                className={`rounded-xl border p-2.5 transition-all duration-300 ${
                  on ? 'border-indigo/45 bg-lavender/90 shadow-2xs' : 'border-line/70 bg-[#FAFAFD]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <FlagIcon code={ch.flag} className="w-4.5 rounded-[2px]" />
                  <span className="font-mono text-[9px] font-bold text-indigo">{ch.tag}</span>
                </div>
                <div className="mt-1.5 text-[11px] font-bold text-ink">{ch.rail}</div>
                <div className="font-mono text-[9.5px] text-muted-ink">{ch.target}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PayrollTransparentFxTicket() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const swap = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>PRE-CONFIRM FX BREAKDOWN</span>
          <span className="text-emerald-700">No hidden fee</span>
        </div>
        <div className="space-y-1.5 rounded-xl bg-lavender/75 p-2.5 text-[11.5px]">
          <div className="flex justify-between">
            <span className="text-muted-ink">Locked Rate</span>
            <span className="font-mono font-bold text-ink">
              {swap === 0 ? '1 USD = ₹85.42' : '1 EUR = ₹92.14'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-ink">Intermediary Deduction</span>
            <span className="font-mono font-bold text-emerald-700">₹0.00</span>
          </div>
          <div className="flex justify-between border-t border-line pt-1.5 font-semibold text-ink">
            <span>Employee Receives</span>
            <span className="font-mono text-indigo-dark">100.0% Full Salary</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PayrollCycleSelector() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const cycles = ['Weekly', 'Bi-weekly', 'Monthly'];
  const active = tick % cycles.length;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <CalendarClock className="size-3.5" /> PAY SCHEDULE
          </span>
          <span className="text-emerald-700">Auto-FX lock</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {cycles.map((c, i) => (
            <div
              key={c}
              className={`rounded-xl border py-2 text-center text-[11px] font-bold transition-all ${
                i === active
                  ? 'border-indigo bg-indigo text-white shadow-2xs'
                  : 'border-line bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              {c}
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-xl bg-lavender/75 px-3 py-2 text-center font-mono text-[10.5px] text-indigo-dark">
          Next Run: {cycles[active]} Cycle · Rate Locked
        </div>
      </div>
    </div>
  );
}

function PayrollAuditPackCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const active = tick % 3;
  const docs = [
    { file: 'Remittance_Advice_42.pdf', tag: 'UTR ✓' },
    { file: 'Form_A2_Payroll_Pack.pdf', tag: 'RBI ✓' },
    { file: 'CA_Audit_Summary.csv', tag: 'Exported' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <FileCheck2 className="size-3.5" /> AUDIT & FORM A2
          </span>
          <span className="text-emerald-700">1-click zip</span>
        </div>
        <div className="space-y-1.5">
          {docs.map((d, i) => (
            <div
              key={d.file}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 font-semibold text-ink'
                  : 'border-line/60 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <span className="truncate font-mono text-[10.5px]">{d.file}</span>
              <span className="shrink-0 font-mono text-[9.5px] font-bold text-emerald-700">
                {d.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTOR 4: IMPORT & EXPORT (01 - 06)
   ========================================================= */

function ImportTradeNoDoubleFx() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const step = tick % 3;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>DIRECT TRADE TREASURY</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">
            Zero double FX
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Buyer Collect', sub: 'USD / EUR', flag: 'us' },
            { label: 'Hold Currency', sub: 'Same Account', flag: 'eu' },
            { label: 'Pay Mill', sub: 'Direct AED', flag: 'ae' },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`rounded-xl border p-2 transition-all duration-300 ${
                i === step
                  ? 'border-indigo/45 bg-lavender/90 shadow-2xs'
                  : 'border-line/70 bg-[#FAFAFD]'
              }`}
            >
              <FlagIcon code={s.flag} className="mx-auto w-5 rounded-[2px]" />
              <div className="mt-1.5 text-[10.5px] font-bold text-ink">{s.label}</div>
              <div className="font-mono text-[9.5px] text-muted-ink">{s.sub}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-lavender/75 px-3 py-1.5 text-center font-mono text-[10.5px] font-semibold text-indigo-dark">
          Skip unnecessary INR → USD → EUR round-trip spreads
        </div>
      </div>
    </div>
  );
}

function ImportNamedUsdMatch() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const verified = tick % 2 === 0;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-indigo-dark">
            <Landmark className="size-3.5" /> EXPORTER LEGAL ENTITY
          </span>
          <FlagIcon code="us" className="w-5 rounded-[3px]" />
        </div>
        <div className="rounded-xl border border-indigo/25 bg-lavender/80 p-3">
          <div className="text-[10px] font-semibold text-muted-ink">BUYER AP VERIFICATION</div>
          <div className="mt-0.5 font-heading text-[15px] font-bold text-ink">
            APEX PRECISION EXPORTS PVT LTD
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-line/70 pt-2 font-mono text-[10px]">
            <span className="text-indigo-dark">SWIFT MT103 Live Tracked</span>
            <span className="font-bold text-emerald-700">
              {verified ? 'AP Approved ✓' : 'UETR Synced ✓'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportForwardMarginCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const mode = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>PO MARGIN PROTECTION</span>
          <Lock className="size-3.5" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div
            className={`rounded-xl border p-2 text-center transition-all ${
              mode === 0 ? 'border-indigo bg-lavender/90 font-bold text-ink' : 'border-line bg-[#FAFAFD] text-muted-ink'
            }`}
          >
            <div className="font-mono text-[10px] text-indigo">30m Spot</div>
            <div className="mt-0.5 text-[12px]">All-in Quote</div>
          </div>
          <div
            className={`rounded-xl border p-2 text-center transition-all ${
              mode === 1 ? 'border-indigo bg-lavender/90 font-bold text-ink' : 'border-line bg-[#FAFAFD] text-muted-ink'
            }`}
          >
            <div className="font-mono text-[10px] text-indigo">6M Forward</div>
            <div className="mt-0.5 text-[12px]">PO Rate Fixed</div>
          </div>
        </div>
        <div className="mt-2.5 rounded-lg bg-[#FAFAFD] px-2.5 py-1.5 text-center font-mono text-[10px] text-emerald-700 font-bold">
          Zero FX slippage from quote to shipment
        </div>
      </div>
    </div>
  );
}

function ImportEfiraClosureCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const active = tick % 3;
  const rows = [
    { code: 'P0102', name: 'e-FIRA Realization Advice', state: 'Issued' },
    { code: 'A2', name: 'RBI Purpose Code Match', state: 'Closed' },
    { code: 'AD', name: 'AD-Bank Audit Packet', state: 'Ready' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>CA & AD BANK CLOSURE</span>
          <span className="text-emerald-700">Auto-issued</span>
        </div>
        <div className="space-y-1.5">
          {rows.map((r, i) => (
            <div
              key={r.code}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 font-semibold text-ink'
                  : 'border-line/60 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <span className="rounded bg-indigo-tint px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-indigo-dark">
                  {r.code}
                </span>
                <span className="truncate">{r.name}</span>
              </span>
              <span className="font-mono text-[9.5px] font-bold text-emerald-700">{r.state}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ImportSupplierMilestonesCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const active = tick % 3;
  const stages = [
    { step: '30% PO Deposit', status: 'Settled' },
    { step: '40% Bill of Lading', status: 'In Flight' },
    { step: '30% Port Clearance', status: 'Scheduled' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> SUPPLIER SCHEDULE
          </span>
          <span className="text-indigo">Staged</span>
        </div>
        <div className="space-y-1.5">
          {stages.map((st, i) => (
            <div
              key={st.step}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 font-semibold text-ink'
                  : 'border-line/60 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <span>{st.step}</span>
              <span
                className={`font-mono text-[9.5px] font-bold ${
                  i === 0 ? 'text-emerald-700' : 'text-indigo-dark'
                }`}
              >
                {st.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SECTOR 5: LUXURY (01 - 06)
   ========================================================= */

function LuxuryHighValueLimitsCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const tier = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>HIGH-TICKET CLEARING</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">
            No retail card caps
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-line/70 bg-[#FAFAFD] px-3 py-2 opacity-65">
            <span className="text-[11.5px] text-muted-ink">Retail Card Gateway Cap</span>
            <span className="font-mono text-[11px] font-bold line-through text-rose-600">$5,000 limit</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-indigo/45 bg-lavender/90 px-3 py-2.5 shadow-2xs">
            <div>
              <div className="text-[11px] font-semibold text-indigo-dark">NixaFin Bespoke Wire</div>
              <div className="font-heading text-[18px] font-bold text-ink">
                {tier === 0 ? '$320,000 Settled' : 'AED 890,000 Settled'}
              </div>
            </div>
            <CheckCircle2 className="size-5 text-emerald-600" />
          </div>
        </div>
      </div>
    </div>
  );
}

function LuxuryClientCurrencyRibbon() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const clients = [
    { flag: 'ch', city: 'Geneva', ccy: 'USD SWIFT', val: '+$320K' },
    { flag: 'ae', city: 'Dubai', ccy: 'AED Bank transfer', val: '+AED 890K' },
    { flag: 'gb', city: 'Mayfair', ccy: 'GBP FPS', val: '+£185K' },
    { flag: 'sg', city: 'Singapore', ccy: 'SGD Bank transfer', val: '+S$240K' },
  ];
  const active = tick % clients.length;

  return (
    <div ref={ref} aria-hidden="true" className="w-full max-w-[360px]">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_50px_-28px_rgba(21,20,43,0.38)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>PRIVATE CLIENT ACCEPTANCE</span>
          <span className="text-emerald-700">Settle in INR / Hold</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {clients.map((cl, i) => (
            <div
              key={cl.city}
              className={`rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                i === active
                  ? 'border-indigo/45 bg-lavender/90 shadow-2xs'
                  : 'border-line/70 bg-[#FAFAFD]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
                  <FlagIcon code={cl.flag} className="w-4 rounded-[2px]" />
                  {cl.city}
                </span>
                <span className="font-mono text-[10px] font-bold text-indigo-dark">{cl.val}</span>
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-muted-ink">{cl.ccy}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LuxuryGalleryPlaqueCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1600);
  const house = tick % 2 === 0 ? 'MAISON AURUM HOUSE' : 'AURELIA FINE ART GALLERY';

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-indigo/25 bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>HOUSE NAMED ACCOUNT</span>
          <FlagIcon code="us" className="w-4.5 rounded-[2px]" />
        </div>
        <div className="rounded-xl border border-line bg-lavender/75 p-3">
          <div className="text-[9.5px] font-bold tracking-wider text-muted-ink uppercase">
            Exact Legal Beneficiary Title
          </div>
          <div className="mt-1 font-heading text-[13.5px] font-bold text-ink">{house}</div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-indigo-dark">
            <span>Direct Wire · SWIFT / Bank</span>
            <span className="text-emerald-700 font-bold">Verified ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LuxuryWholesaleDealerCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1400);
  const live = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span>DEALER FX DESK</span>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 text-[9.5px]">Locked upfront</span>
        </div>
        <div className="rounded-xl bg-lavender/75 p-2.5">
          <div className="flex items-center justify-between text-[11px] text-muted-ink">
            <span>Ticket Quote</span>
            <span className="font-mono font-bold text-ink">
              {live === 0 ? '$240,000 USD' : '€195,000 EUR'}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] text-muted-ink">
            <span>Dealer Pricing</span>
            <span className="font-mono font-bold text-emerald-700">Interbank Transparent</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-white py-1 text-[10.5px] font-bold text-indigo-dark">
            <Sparkles className="size-3" /> Dashboard or Treasury Desk
          </div>
        </div>
      </div>
    </div>
  );
}

function LuxuryProvenancePackCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1300);
  const active = tick % 3;
  const items = [
    { label: 'Structured KYB File', status: 'Cleared' },
    { label: 'MT103 UETR Trace Copy', status: 'Attached' },
    { label: 'Provenance & e-FIRA Pack', status: 'Issued' },
  ];

  return (
    <div ref={ref} aria-hidden="true" className="flex h-full items-center justify-center p-5">
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-3.5 shadow-[0_22px_40px_-26px_rgba(21,20,43,0.38)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] font-bold text-indigo-dark">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="size-3.5" /> PROVENANCE DOSSIER
          </span>
          <span className="text-emerald-700">Audit-ready</span>
        </div>
        <div className="space-y-1.5">
          {items.map((it, i) => (
            <div
              key={it.label}
              className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                i === active
                  ? 'border-indigo/40 bg-lavender/85 font-semibold text-ink'
                  : 'border-line/60 bg-[#FAFAFD] text-muted-ink'
              }`}
            >
              <span className="truncate">{it.label}</span>
              <span className="font-mono text-[9.5px] font-bold text-emerald-700">{it.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LuxuryConciergeSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useInViewport(ref);
  const tick = useTicker(visible, 1500);
  const channel = tick % 2;

  return (
    <div ref={ref} aria-hidden="true" className="w-full">
      <div className="rounded-[22px] border border-line bg-white p-4 shadow-[0_24px_48px_-28px_rgba(21,20,43,0.38)] sm:p-5">
        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
          <span className="font-mono text-[10.5px] font-bold text-indigo-dark">
            SENIOR FX CONCIERGE DESK
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Direct Specialist Online
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div
            className={`flex items-center gap-3 rounded-xl border p-3 transition-all ${
              channel === 0 ? 'border-indigo/45 bg-lavender/85 shadow-2xs' : 'border-line bg-[#FAFAFD]'
            }`}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo text-white">
              <MessageCircle className="size-4" />
            </span>
            <div>
              <div className="text-[12px] font-bold text-ink">Private WhatsApp Desk</div>
              <div className="font-mono text-[10px] text-muted-ink">Quote lock · Under 3 min</div>
            </div>
          </div>

          <div
            className={`flex items-center gap-3 rounded-xl border p-3 transition-all ${
              channel === 1 ? 'border-indigo/45 bg-lavender/85 shadow-2xs' : 'border-line bg-[#FAFAFD]'
            }`}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-tint text-indigo-dark">
              <PhoneCall className="size-4" />
            </span>
            <div>
              <div className="text-[12px] font-bold text-ink">Direct Treasury Line</div>
              <div className="font-mono text-[10px] text-muted-ink">Mumbai & Dubai specialists</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ROUTER BY SECTOR & SLOT (30 DISTINCT ANIMATED VISUALS)
   ========================================================= */

function renderVisualForIndustry(slug: string, slot: 1 | 2 | 3 | 4 | 5 | 6) {
  switch (slug) {
    case 'fintech':
      if (slot === 1) return <FintechVirtualIbanDrawer />;
      if (slot === 2) return <FintechPayinPayoutBridge />;
      if (slot === 3) return <FintechFxLockTimer />;
      if (slot === 4) return <FintechComplianceChecklist />;
      if (slot === 5) return <FintechNamedSwiftPlaque />;
      return (
        <WideLedgerVisual
          header="SINGLE REST API & SIGNED WEBHOOKS"
          badge="201 Accepted · HMAC-SHA256"
          rows={[
            { tag: 'QUOTE', label: 'POST /v1/quotes/lock · 30m rate lock', value: 'LOCKED' },
            { tag: 'VERIFY', label: 'Beneficiary IBAN / IFSC pre-check', value: 'PASS' },
            { tag: 'EVENT', label: 'webhook: payout.settled · UTR verified', value: '200 OK' },
          ]}
        />
      );

    case 'payments-psp':
      if (slot === 1) return <PspDestinationsMatrix />;
      if (slot === 2) return <PspLocalRailSpeed />;
      if (slot === 3) return <PspWhiteLabelSkins />;
      if (slot === 4) return <PspSubMerchantLedger />;
      if (slot === 5) return <PspPreValidationCard />;
      return (
        <WideLedgerVisual
          header="WHOLESALE BATCH FX RATE SHEET"
          badge="30-min Batch Lock Active"
          rows={[
            { tag: 'USD/INR', label: 'Wholesale Dealer Corridor Rate', value: '85.4200' },
            { tag: 'EUR/INR', label: 'Bank transfer Batch Clearing Rate', value: '92.1400' },
            { tag: 'AED/INR', label: 'Bank transfer Direct Treasury Rate', value: '23.2550' },
          ]}
        />
      );

    case 'payroll':
      if (slot === 1) return <PayrollCsvBatchCard />;
      if (slot === 2) return <PayrollLocalWalletsCard />;
      if (slot === 3) return <PayrollTransparentFxTicket />;
      if (slot === 4) return <PayrollCycleSelector />;
      if (slot === 5) return <PayrollAuditPackCard />;
      return (
        <WideLedgerVisual
          header="PRE-PAYDAY SMART ACCOUNT VALIDATION"
          badge="0 Failed Transfers"
          rows={[
            { tag: 'IBAN', label: '142/142 IBAN & BIC format checksums passed', value: '100% OK' },
            { tag: 'ROUTING', label: 'Local branch, sort code & CLABE verified', value: 'SYNCED' },
            { tag: 'TITLE', label: 'Beneficiary name match before debit', value: 'VERIFIED' },
          ]}
        />
      );

    case 'import-export':
      if (slot === 1) return <ImportTradeNoDoubleFx />;
      if (slot === 2) return <ImportNamedUsdMatch />;
      if (slot === 3) return <ImportForwardMarginCard />;
      if (slot === 4) return <ImportEfiraClosureCard />;
      if (slot === 5) return <ImportSupplierMilestonesCard />;
      return (
        <WideLedgerVisual
          header="MULTI-SUPPLIER & BUYER LEDGER"
          badge="All Invoices Synced"
          rows={[
            { tag: 'EUR', label: 'Hamburg Precision Mill · UTR #819201', value: '€48,200' },
            { tag: 'AED', label: 'Jebel Ali Freight Settlement · Bank transfer', value: 'AED 92,500' },
            { tag: 'USD', label: 'Singapore Machinery Invoice · FX 85.42', value: '$64,000' },
          ]}
        />
      );

    case 'luxury':
    default:
      if (slot === 1) return <LuxuryHighValueLimitsCard />;
      if (slot === 2) return <LuxuryClientCurrencyRibbon />;
      if (slot === 3) return <LuxuryGalleryPlaqueCard />;
      if (slot === 4) return <LuxuryWholesaleDealerCard />;
      if (slot === 5) return <LuxuryProvenancePackCard />;
      return <LuxuryConciergeSpotlight />;
  }
}

/* =========================================================
   MAIN EXPORTED BENTO SECTION
   ========================================================= */

export function IndustryCapabilitiesBento({
  slug,
  capabilities,
}: {
  slug: string;
  capabilities: SectorCapability[];
}) {
  const [c1, c2, c3, c4, c5, c6] = capabilities;

  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Top 2 Large Rounded Bento Cards */}
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {c1 && (
          <li className="flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-lavender p-6 sm:p-8">
            <div className="flex min-h-[210px] items-center justify-center sm:min-h-[245px]">
              {renderVisualForIndustry(slug, 1)}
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
              {renderVisualForIndustry(slug, 2)}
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
                  {renderVisualForIndustry(slug, slot)}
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
          {renderVisualForIndustry(slug, 6)}
        </div>
      )}
    </div>
  );
}
