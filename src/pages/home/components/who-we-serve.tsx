import { type ReactNode, useRef } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  Heart,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import Container from "@/components/container";
import Flag from "@/components/flag";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { useInView, useTicker } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* 1. Fintech & Financial Institutions Illustration (Wide Card)       */
/* ------------------------------------------------------------------ */

const fintechRoutes = [
  {
    from: { flag: "us", bank: "JPMorgan Chase", cur: "USD" },
    to: { flag: "in", bank: "HDFC Bank", cur: "INR" },
    latency: "14ms",
    rail: "ISO 20022 · RTGS",
  },
  {
    from: { flag: "gb", bank: "Barclays Bank", cur: "GBP" },
    to: { flag: "ae", bank: "Emirates NBD", cur: "AED" },
    latency: "18ms",
    rail: "UAEFTS Direct Rail",
  },
  {
    from: { flag: "sg", bank: "DBS Bank", cur: "SGD" },
    to: { flag: "ph", bank: "BDO Unibank", cur: "PHP" },
    latency: "11ms",
    rail: "FAST & InstaPay Direct",
  },
];

function FintechVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 2400);
  const route = fintechRoutes[tick % fintechRoutes.length];

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-3 sm:p-5"
    >
      <div className="w-full max-w-[340px] sm:max-w-[370px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur transition-all duration-300">
        {/* Terminal Header */}
        <div className="mb-3.5 flex items-center justify-between border-b border-line/70 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] font-semibold text-indigo-dark bg-indigo-tint/80 px-2 py-0.5 rounded-md">
              POST /v1/rails/disburse
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
            200 OK
          </span>
        </div>

        {/* Live Corridor Connection */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-lavender/50 p-3">
          {/* Origin Bank */}
          <div className="flex items-center gap-2 min-w-0">
            <Flag code={route.from.flag} className="w-5 rounded-[3px] shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="truncate text-[12px] font-semibold text-ink">
                {route.from.bank}
              </span>
              <span className="text-[10.5px] font-medium text-muted-ink">
                Origin ({route.from.cur})
              </span>
            </div>
          </div>

          {/* Animated Mid Rail */}
          <div className="flex flex-col items-center shrink-0 px-1">
            <span className="font-mono text-[10px] font-bold text-indigo">
              {route.latency}
            </span>
            <div className="relative my-0.5 flex items-center">
              <span className="h-0.5 w-9 rounded-full bg-indigo/30" />
              <Zap className="absolute left-1/2 -translate-x-1/2 size-3 text-indigo animate-bounce" />
            </div>
            <span className="text-[9px] font-semibold text-emerald-600">Direct</span>
          </div>

          {/* Destination Bank */}
          <div className="flex items-center gap-2 min-w-0 text-right justify-end">
            <div className="flex flex-col min-w-0">
              <span className="truncate text-[12px] font-semibold text-ink">
                {route.to.bank}
              </span>
              <span className="text-[10.5px] font-medium text-muted-ink">
                Payout ({route.to.cur})
              </span>
            </div>
            <Flag code={route.to.flag} className="w-5 rounded-[3px] shrink-0" />
          </div>
        </div>

        {/* Compliance Footer */}
        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-ink">
          <span className="flex items-center gap-1 text-ink-soft">
            <ShieldCheck className="size-3.5 text-indigo" />
            {route.rail}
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

/* ------------------------------------------------------------------ */
/* 2. PSPs & Payment Companies Illustration (Wide Card)               */
/* ------------------------------------------------------------------ */

const pspCorridors = [
  { flag: "ae", name: "UAE Dirham", rail: "UAEFTS", status: "Instant · 0s", cur: "AED" },
  { flag: "gb", name: "British Pound", rail: "FPS Rails", status: "Instant · 2s", cur: "GBP" },
  { flag: "sg", name: "Singapore Dollar", rail: "FAST Rails", status: "Instant · 0s", cur: "SGD" },
];

function PspVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 1500);
  const activeIdx = tick % pspCorridors.length;

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-3 sm:p-5"
    >
      <div className="w-full max-w-[340px] sm:max-w-[370px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur transition-all duration-300">
        {/* Terminal Card Header */}
        <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-indigo text-white shadow-sm">
              <CreditCard className="size-3.5" />
            </span>
            <span className="text-[12.5px] font-semibold text-ink">
              Global Payment Gateway
            </span>
          </div>
          <span className="font-mono text-[11px] font-bold text-indigo-dark bg-indigo-tint px-2 py-0.5 rounded-full">
            Single Integration
          </span>
        </div>

        {/* 3 Corridor Branching Routes */}
        <div className="flex flex-col gap-2">
          {pspCorridors.map((c, i) => {
            const active = i === activeIdx;
            return (
              <div
                key={c.cur}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3 py-2 transition-all duration-300",
                  active
                    ? "border-indigo bg-indigo-tint/40 shadow-sm translate-x-1"
                    : "border-line/70 bg-white/80 opacity-75",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <Flag code={c.flag} className="w-5 rounded-[2px]" />
                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-ink leading-tight">
                      {c.name}
                    </span>
                    <span className="text-[10px] text-muted-ink">
                      {c.rail}
                    </span>
                  </div>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10.5px] font-semibold transition-colors",
                    active
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-field text-muted-ink",
                  )}
                >
                  {c.status}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-ink">
          <span>Auto-Routed via Best Rail</span>
          <span className="font-semibold text-indigo">30+ Local Corridors</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Remittance Operators Illustration (Tile Card)                   */
/* ------------------------------------------------------------------ */

const remittancePairs = [
  { fromFlag: "qa", fromCur: "QAR", toFlag: "ph", toCur: "PHP", rate: "1 QAR = 15.48 PHP" },
  { fromFlag: "sa", fromCur: "SAR", toFlag: "in", toCur: "INR", rate: "1 SAR = 22.42 INR" },
  { fromFlag: "ae", fromCur: "AED", toFlag: "pk", toCur: "PKR", rate: "1 AED = 75.80 PKR" },
];

function RemittanceVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 2000);
  const pair = remittancePairs[tick % remittancePairs.length];

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Route header */}
        <div className="mb-3 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 font-semibold text-[12.5px] text-ink">
            <Flag code={pair.fromFlag} className="w-5 rounded-[2px]" />
            <span>{pair.fromCur}</span>
            <ArrowRight className="size-3 text-indigo" />
            <Flag code={pair.toFlag} className="w-5 rounded-[2px]" />
            <span>{pair.toCur}</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            T+0 Rail
          </span>
        </div>

        {/* Overlapping 3D Shaded Currency Coins (Matching Coins in bento.tsx) */}
        <div className="my-2 flex items-center justify-center py-2">
          {["$", "€", "₹"].map((c, i) => (
            <span
              key={c}
              className={cn(
                "relative transition-transform duration-500",
                i > 0 && "-ml-4",
              )}
              style={{ zIndex: i + 1 }}
            >
              <span
                className={cn(
                  "relative grid aspect-square w-14 place-items-center rounded-full",
                  "bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#F1F0FF_38%,#CFCAFB_78%,#B3ACF5_100%)]",
                  "shadow-[0_12px_22px_-10px_rgba(59,53,145,0.5),inset_0_-4px_8px_rgba(88,80,250,0.18),inset_0_3px_6px_rgba(255,255,255,0.9)]",
                  live && "animate-float",
                )}
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                <span className="absolute inset-[10%] rounded-full border border-white/80 shadow-[inset_0_1px_4px_rgba(59,53,145,0.18)]" />
                <span className="relative font-heading text-[22px] font-bold text-indigo-dark [text-shadow:0_1px_0_#fff,0_-1px_0_rgba(59,53,145,0.35)]">
                  {c}
                </span>
              </span>
            </span>
          ))}
        </div>

        {/* Live quote ticker */}
        <div className="mt-2 rounded-xl border border-line/70 bg-lavender/60 px-3 py-2 text-center">
          <div className="text-[12px] font-bold text-indigo-dark">
            {pair.rate}
          </div>
          <div className="mt-0.5 text-[10.5px] text-muted-ink">
            Guaranteed FX Settlement
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Brokers & FX Businesses Illustration (Tile Card)                */
/* ------------------------------------------------------------------ */

const fxPairs = [
  { pair: "EUR/USD", rate: "1.0842", change: "+0.24%" },
  { pair: "USD/AED", rate: "3.6725", change: "Locked" },
  { pair: "GBP/USD", rate: "1.2915", change: "+0.18%" },
];

function BrokersVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 2000);
  const data = fxPairs[tick % fxPairs.length];

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Ticker Header */}
        <div className="mb-2 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="size-3.5 text-indigo" />
            <span className="font-heading text-[13px] font-bold text-ink">
              {data.pair}
            </span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {data.change}
          </span>
        </div>

        {/* Large Live Price */}
        <div className="flex items-baseline justify-between py-1">
          <span className="font-heading text-[24px] font-bold tracking-tight text-ink">
            {data.rate}
          </span>
          <span className="rounded bg-indigo-tint px-1.5 py-0.5 text-[10.5px] font-bold text-indigo-dark">
            Spread: 0.00%
          </span>
        </div>

        {/* Micro Sparkline Chart */}
        <div className="relative my-2 h-14 w-full overflow-hidden rounded-lg bg-indigo-tint/30 p-1">
          <svg className="size-full overflow-visible" viewBox="0 0 200 48" fill="none">
            <defs>
              <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5850FA" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#5850FA" stopOpacity="0.0" />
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

        {/* Execution Badge */}
        <div className="flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Execution: &lt;10ms</span>
          <span className="font-semibold text-emerald-600">Deep Liquidity Book</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. International Businesses Illustration (Tile Card)               */
/* ------------------------------------------------------------------ */

const payrollRows = [
  { flag: "vn", label: "Engineering Team", amount: "$8,450.00 USD" },
  { flag: "de", label: "Cloud Infra Supplier", amount: "€3,200.00 EUR" },
  { flag: "br", label: "São Paulo Contractors", amount: "R$ 14,200 BRL" },
];

function BusinessVisual({ live: _live }: { live: boolean }) {
  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Header */}
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5">
            <Building2 className="size-3.5 text-indigo" />
            <span className="text-[12.5px] font-semibold text-ink">
              Global Supplier Batch
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            3/3 Dispatched
          </span>
        </div>

        {/* 3 Payroll / Supplier Lines */}
        <div className="flex flex-col gap-1.5">
          {payrollRows.map((r) => (
            <div
              key={r.label}
              className="flex items-center justify-between rounded-lg border border-line/60 bg-lavender/40 px-2.5 py-1.5"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Flag code={r.flag} className="w-4 rounded-[2px] shrink-0" />
                <span className="truncate text-[11px] font-semibold text-ink">
                  {r.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[11px] font-bold text-ink-soft">
                  {r.amount}
                </span>
                <span className="grid size-3.5 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-2.5 flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Zero Correspondent Fees</span>
          <span className="font-semibold text-indigo">Same-Day Payout</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Migrant Workers & Diaspora Illustration (Tile Card)             */
/* ------------------------------------------------------------------ */

function DiasporaVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 2200);
  const done = tick % 2 === 1;

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Header */}
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
            <Heart className="size-3.5 text-rose-500 fill-rose-500/20" />
            <span>Family Support Transfer</span>
          </div>
          <span className="text-[10px] font-bold text-indigo-dark bg-indigo-tint px-2 py-0.5 rounded-full">
            0% Hidden Fees
          </span>
        </div>

        {/* Route Card */}
        <div className="my-2 rounded-xl border border-line/70 bg-gradient-to-r from-indigo-tint/50 via-white to-purple-tint/50 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Flag code="sa" className="w-5 rounded-[2px]" />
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
              <Flag code="in" className="w-5 rounded-[2px]" />
            </div>
          </div>
        </div>

        {/* Status Confirmation Modal */}
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-emerald-800">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
            <CheckCircle2 className="size-3.5" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[11.5px] font-bold">
              {done ? "Credited to Recipient's Bank" : "Transferring funds safely"}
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

/* ------------------------------------------------------------------ */
/* 7. Families & Recipients Abroad Illustration (Tile Card)           */
/* ------------------------------------------------------------------ */

function FamiliesVisual({ live }: { live: boolean }) {
  const tick = useTicker(live, 1800);
  const amount = (4820 + (tick % 3) * 1250).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Instant Push Notification Banner */}
        <div className="mb-2.5 flex items-center gap-2 rounded-xl border border-indigo/20 bg-indigo-tint/70 p-2 text-indigo-dark">
          <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-indigo text-white shadow-sm">
            <Wallet className="size-3.5" />
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="truncate text-[11px] font-bold">
              Incoming Deposit: +$1,250.00
            </span>
            <span className="text-[9.5px] text-muted-ink">
              Funds available immediately
            </span>
          </div>
        </div>

        {/* Live Balance Card */}
        <div className="my-2 rounded-xl border border-line/80 bg-white p-3 text-center shadow-sm">
          <span className="text-[11px] font-medium text-muted-ink">
            Account Balance (Available)
          </span>
          <div className="font-heading text-[22px] font-bold text-ink">
            ${amount}
          </div>
        </div>

        {/* Channel Tags */}
        <div className="flex items-center justify-center gap-1.5 pt-1">
          {["Direct IBAN", "GCash", "bKash", "UPI"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line/80 bg-lavender/50 px-2 py-0.5 text-[9.5px] font-semibold text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Students & Freelancers Abroad Illustration (Tile Card)          */
/* ------------------------------------------------------------------ */

function StudentsVisual({ live: _live }: { live: boolean }) {
  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center p-4"
    >
      <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl border border-line bg-white/95 p-4 shadow-[0_20px_40px_-20px_rgba(21,20,43,0.3)] backdrop-blur">
        {/* Header */}
        <div className="mb-2.5 flex items-center justify-between border-b border-line/70 pb-2">
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
            <GraduationCap className="size-4 text-indigo" />
            <span>Tuition & Invoicing</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700">
            Verified Student Rail
          </span>
        </div>

        {/* Invoice Voucher */}
        <div className="my-2 rounded-xl border border-line/80 bg-lavender/40 p-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-muted-ink">
                Invoice #NIXA-9410
              </span>
              <span className="text-[12px] font-bold text-ink">
                University Tuition Payout
              </span>
            </div>
            <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
              Paid in Full
            </span>
          </div>

          <div className="mt-2.5 flex items-baseline justify-between border-t border-line/60 pt-2">
            <span className="font-heading text-[18px] font-bold text-indigo-dark">
              £ 4,200.00 GBP
            </span>
            <span className="text-[10px] font-medium text-muted-ink">
              Mid-Market Locked
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-[10.5px] font-medium text-muted-ink">
          <span>Zero Wire Deductions</span>
          <span className="font-semibold text-emerald-600">Local Bank Credit</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bento Cards (Matching Bento / One Account Section)                 */
/* ------------------------------------------------------------------ */

interface CardText {
  eyebrow: string;
  title: string;
  text: string;
}

const Copy = ({ eyebrow, title, text }: CardText) => (
  <div className="flex flex-col gap-2">
    <p className="text-[13px] font-semibold text-indigo-dark">{eyebrow}</p>
    <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em] transition-colors duration-200 group-hover:text-indigo-dark">
      {title}
    </h3>
    <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted-ink">
      {text}
    </p>
  </div>
);

/** Large card: visual and text share one panel. */
const WideCard = (
  { visual, tone, ...text }: CardText & { visual: ReactNode; tone: string },
) => (
  <StaggerItem
    as="li"
    className={cn(
      "group flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgba(74,66,232,0.12)]",
      tone,
    )}
  >
    <div className="flex min-h-[220px] items-center justify-center sm:min-h-[280px]">
      {visual}
    </div>
    <Copy {...text} />
  </StaggerItem>
);

/** Small card: visual in its own tile, text underneath on the page. */
const TileCard = (
  {
    visual,
    tone = "bg-lavender",
    ...text
  }: CardText & { visual: ReactNode; tone?: string },
) => (
  <StaggerItem as="li" className="group flex flex-col gap-5">
    <div
      className={cn(
        "h-[260px] overflow-hidden rounded-[22px] transition-transform duration-300 group-hover:scale-[1.015]",
        tone,
      )}
    >
      {visual}
    </div>
    <Copy {...text} />
  </StaggerItem>
);

/* ------------------------------------------------------------------ */
/* Main Who We Serve Component                                        */
/* ------------------------------------------------------------------ */

export default function WhoWeServe() {
  const sectionRef = useRef<HTMLElement>(null);
  const live = useInView(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="who-we-serve"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container className="flex flex-col gap-12 sm:gap-14">
        {/* Editorial Heading - Matching One Account / Bento section */}
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(32px,3.8vw,52px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">
            Who We Serve
          </h2>
          <p className="max-w-[46ch] text-[16px] leading-relaxed text-muted-ink">
            Fast, secure cross-border payments for businesses and individuals,
            wherever money needs to move.
          </p>
        </Reveal>

        {/* Bento Grid */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Top Row: 2 Featured Wide Cards */}
          <Stagger
            as="ul"
            gap={0.1}
            className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            <WideCard
              tone="bg-lavender"
              visual={<FintechVisual live={live} />}
              eyebrow="Rails & Compliant Infrastructure"
              title="Fintech & Financial Institutions"
              text="Embed cross-border payment rails into your products with reliable, compliant infrastructure."
            />
            <WideCard
              tone="bg-indigo-tint"
              visual={<PspVisual live={live} />}
              eyebrow="Single-Integration Routing"
              title="PSPs & Payment Companies"
              text="Expand your payout and collection coverage across new corridors through a single integration."
            />
          </Stagger>

          {/* Bottom Rows: 6 Tile Cards across 3 columns */}
          <Stagger
            as="ul"
            gap={0.08}
            className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-3"
          >
            <TileCard
              tone="bg-lavender"
              visual={<RemittanceVisual live={live} />}
              eyebrow="Competitive FX & Settlement"
              title="Remittance Operators"
              text="Scale your money transfer business with competitive FX rates and fast settlement."
            />
            <TileCard
              tone="bg-indigo-tint"
              visual={<BrokersVisual live={live} />}
              eyebrow="Liquidity & Real-Time Rates"
              title="Brokers & FX Businesses"
              text="Move liquidity and fund client accounts quickly across borders at transparent rates."
            />
            <TileCard
              tone="bg-lavender"
              visual={<BusinessVisual live={live} />}
              eyebrow="Global Supplier & Team Payouts"
              title="International Businesses"
              text="Pay suppliers, contractors, and teams abroad without high fees or slow transfers."
            />
            <TileCard
              tone="bg-indigo-tint"
              visual={<DiasporaVisual live={live} />}
              eyebrow="Safe Family Remittance"
              title="Migrant Workers & Diaspora Communities"
              text="Send money home safely, quickly, and affordably to the people who depend on it."
            />
            <TileCard
              tone="bg-lavender"
              visual={<FamiliesVisual live={live} />}
              eyebrow="Direct Bank & Mobile Wallets"
              title="Families & Recipients Abroad"
              text="Receive funds directly to bank accounts or mobile wallets, with clear fees and fast delivery."
            />
            <TileCard
              tone="bg-indigo-tint"
              visual={<StudentsVisual live={live} />}
              eyebrow="Transparent Tuition & Freelance Pay"
              title="Students & Freelancers Abroad"
              text="Get tuition, living expenses, and client payments across borders without hidden charges."
            />
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
