import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Briefcase,
  Building2,
  Check,
  FileText,
  House,
  IdCard,
  type LucideIcon,
  ShieldCheck,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Container from "@/components/container";
import { ease, Reveal } from "@/components/motion";
import SectionHeading from "@/components/section-heading";
import { useInView } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";

interface Doc {
  label: string;
  hint: string;
  Icon: LucideIcon;
  /** Screen title in the phone. */
  action: string;
  /** For details that are typed in rather than scanned. */
  value?: string;
}

interface Group {
  key: string;
  title: string;
  Icon: LucideIcon;
  /** Who the illustration shows as being verified. */
  subject: string;
  subjectNote: string;
  docs: Doc[];
}

const groups: Group[] = [
  {
    key: "individuals",
    title: "Individuals",
    Icon: UserRound,
    subject: "Priya Shah",
    subjectNote: "Personal account",
    docs: [
      {
        label: "Valid ID",
        hint: "A government-issued photo ID",
        Icon: IdCard,
        action: "Scan your photo ID",
      },
      {
        label: "Proof of address",
        hint: "A recent document showing where you live",
        Icon: House,
        action: "Add proof of address",
      },
    ],
  },
  {
    key: "businesses",
    title: "Businesses",
    Icon: Building2,
    subject: "Acme Trading Ltd",
    subjectNote: "Business account",
    docs: [
      {
        label: "Company registration",
        hint: "Your incorporation or registration certificate",
        Icon: Briefcase,
        action: "Add your company registration",
      },
      {
        label: "Director IDs",
        hint: "Photo ID for each director",
        Icon: Users,
        action: "Scan director IDs",
      },
      {
        label: "The reason for the payment",
        hint: "An invoice, contract or purchase order",
        Icon: FileText,
        action: "Add an invoice or contract",
      },
    ],
  },
  {
    key: "recipient",
    title: "Recipient",
    Icon: Wallet,
    subject: "Müller GmbH",
    subjectNote: "Recipient in Germany",
    docs: [
      {
        label: "Full name",
        hint: "As it appears on their account",
        Icon: UserRound,
        action: "Who are you paying?",
        value: "Müller GmbH",
      },
      {
        label: "Payout details",
        hint: "Bank account or wallet for the country",
        Icon: Wallet,
        action: "Where should it land?",
        value: "DE89 3704 0044 0532 0130 00",
      },
    ],
  },
];

/** ms per step. Each document takes two steps: scanning, then done. */
const STEP = 950;
/** Steps to hold the "Verified" state before moving on. */
const HOLD = 3;

/* ------------------------------------------------------------------ */
/* Illustration: the onboarding app on a phone                         */
/* ------------------------------------------------------------------ */

/** Documents that look like a card (photo ID) rather than a page. */
const cardLike = new Set(["Valid ID", "Director IDs"]);

/** A stylised document inside the camera frame. */
function DocMock({ doc, captured }: { doc: Doc; captured: boolean }) {
  if (cardLike.has(doc.label)) {
    return (
      <div className="relative flex aspect-[1.58] w-full flex-col justify-between rounded-xl bg-gradient-to-br from-white to-[#F1F0FF] p-3 shadow-[0_10px_24px_-14px_rgba(59,53,145,0.6)] ring-1 ring-indigo/10">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-14 rounded-full bg-indigo/40" />
          <span className="h-3 w-4 rounded-[3px] bg-gradient-to-br from-amber-200 to-amber-400" />
        </div>
        <div className="flex items-end gap-2.5">
          <span className="grid size-11 place-items-center rounded-lg bg-indigo-tint text-indigo">
            <UserRound className="size-6" strokeWidth={1.6} />
          </span>
          <span className="flex flex-1 flex-col gap-1.5 pb-0.5">
            <span className="h-1.5 w-4/5 rounded-full bg-ink/25" />
            <span className="h-1.5 w-3/5 rounded-full bg-ink/15" />
            <span className="h-1.5 w-2/3 rounded-full bg-ink/15" />
          </span>
        </div>
        {captured && <CapturedBadge />}
      </div>
    );
  }
  return (
    <div className="relative flex aspect-[0.78] w-[74%] flex-col gap-2 rounded-lg bg-white p-3 shadow-[0_10px_24px_-14px_rgba(59,53,145,0.6)] ring-1 ring-indigo/10">
      <span className="flex items-center gap-1.5">
        <span className="grid size-5 place-items-center rounded bg-indigo-tint text-indigo">
          <doc.Icon className="size-3" />
        </span>
        <span className="h-1.5 w-12 rounded-full bg-indigo/40" />
      </span>
      {[90, 75, 85, 60, 80, 50].map((w, i) => (
        <span
          key={i}
          className="h-1 rounded-full bg-ink/12"
          style={{ width: `${w}%` }}
        />
      ))}
      <span className="mt-auto ml-auto size-7 rounded-full border-2 border-purple/40" />
      {captured && <CapturedBadge />}
    </div>
  );
}

function CapturedBadge() {
  return (
    <motion.span
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 480, damping: 20 }}
      className="absolute -top-2.5 -right-2.5 grid size-7 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_6px_14px_-6px_rgba(16,185,129,0.9)]"
    >
      <Check className="size-4" strokeWidth={3} />
    </motion.span>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-ink">
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span
              key={h}
              className="w-[3px] rounded-sm bg-ink"
              style={{ height: h }}
            />
          ))}
        </span>
        <span className="ml-1 h-2.5 w-5 rounded-[3px] border border-ink/70 p-[1.5px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
        </span>
      </span>
    </div>
  );
}

function PhoneKyc(
  { group, step, live }: { group: Group; step: number; live: boolean },
) {
  const n = group.docs.length;
  const s = live ? step : 2 * n; // without motion, show the finished state
  const verified = s >= 2 * n;
  const current = Math.min(Math.floor(s / 2), n - 1);
  const captured = !verified && s % 2 === 1;
  const doc = group.docs[current];

  return (
    <div className="relative">
      {/* Phone */}
      <div className="relative h-[540px] w-[268px] rounded-[46px] bg-gradient-to-b from-[#E7E5F6] to-[#D9D6F0] p-[7px] shadow-[0_50px_90px_-40px_rgba(59,53,145,0.55),inset_0_0_0_1px_rgba(255,255,255,0.7)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[39px] bg-white">
          {/* Dynamic island */}
          <span className="absolute top-2.5 left-1/2 z-10 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-ink" />
          <StatusBar />

          <AnimatePresence mode="wait" initial={false}>
            {verified
              ? (
                <motion.div
                  key={`${group.key}-done`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex flex-1 flex-col items-center px-5 pt-14 pb-5 text-center"
                >
                  <span className="relative grid size-20 place-items-center">
                    <motion.span
                      className="absolute inset-0 rounded-full bg-emerald-100"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, ease }}
                    />
                    <motion.span
                      initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 16,
                        delay: 0.1,
                      }}
                      className="relative text-emerald-600"
                    >
                      <BadgeCheck className="size-10" strokeWidth={1.8} />
                    </motion.span>
                  </span>
                  <strong className="mt-4 font-heading text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    You’re verified
                  </strong>
                  <span className="mt-1 text-[12.5px] text-muted-ink">
                    {group.subject}
                  </span>
                  <ul className="mt-5 flex w-full flex-col gap-1.5 text-left">
                    {group.docs.map((d, i) => (
                      <motion.li
                        key={d.label}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.08, duration: 0.3 }}
                        className="flex items-center gap-2.5 rounded-xl bg-lavender px-3 py-2.5"
                      >
                        <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-white">
                          <Check className="size-3" strokeWidth={3.2} />
                        </span>
                        <span className="truncate text-[12.5px] font-semibold text-ink">
                          {d.label}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                  <span className="mt-auto flex h-11 w-full items-center justify-center rounded-xl bg-indigo text-[13.5px] font-semibold text-white">
                    Start sending
                  </span>
                </motion.div>
              )
              : (
                <motion.div
                  key={`${group.key}-${current}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex flex-1 flex-col px-5 pt-9 pb-5"
                >
                  {/* Step header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-semibold text-muted-ink">
                      Step {current + 1} of {n}
                    </span>
                    <span className="flex gap-1">
                      {group.docs.map((d, i) => (
                        <span
                          key={d.label}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-300",
                            i < current || (i === current && captured)
                              ? "w-4 bg-indigo"
                              : i === current
                              ? "w-4 bg-indigo/40"
                              : "w-1.5 bg-line",
                          )}
                        />
                      ))}
                    </span>
                  </div>
                  <strong className="mt-3 font-heading text-[19px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                    {doc.action}
                  </strong>
                  <span className="mt-1 text-[12px] leading-snug text-muted-ink">
                    {doc.hint}
                  </span>

                  {doc.value
                    ? (
                      /* Typed details: a field that fills in */
                      <div className="mt-5 flex flex-col gap-2">
                        <span className="text-[11.5px] font-semibold text-muted-ink">
                          {doc.label}
                        </span>
                        <div
                          className={cn(
                            "relative flex h-12 items-center gap-2 overflow-hidden rounded-xl border-2 bg-white px-3 transition-colors duration-300",
                            captured ? "border-emerald-500" : "border-indigo",
                          )}
                        >
                          <doc.Icon className="size-4 shrink-0 text-indigo" />
                          <motion.span
                            className="overflow-hidden whitespace-nowrap text-[13px] font-semibold text-ink"
                            initial={{ maxWidth: live ? 0 : 400 }}
                            animate={{ maxWidth: 400 }}
                            transition={{
                              duration: (STEP / 1000) * 0.9,
                              ease: "linear",
                            }}
                          >
                            {doc.value}
                          </motion.span>
                          {!captured && (
                            <span className="h-4 w-[2px] shrink-0 animate-pulse bg-indigo motion-reduce:animate-none" />
                          )}
                          {captured && (
                            <motion.span
                              initial={{ scale: 0.3, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                type: "spring",
                                stiffness: 480,
                                damping: 20,
                              }}
                              className="ml-auto grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
                            >
                              <Check className="size-3.5" strokeWidth={3} />
                            </motion.span>
                          )}
                        </div>
                        <div className="mt-3 flex flex-col gap-2 rounded-2xl bg-lavender p-3">
                          {[70, 50].map((w) => (
                            <span
                              key={w}
                              className="h-2 rounded-full bg-ink/10"
                              style={{ width: `${w}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )
                    : (
                      <>
                        {/* Camera frame */}
                        <div className="relative mt-5 grid aspect-[0.92] place-items-center overflow-hidden rounded-[22px] bg-gradient-to-b from-[#F1F0FF] to-[#E6E3FF] p-5">
                          {/* corner brackets */}
                          {[
                            "top-3 left-3 border-t-[3px] border-l-[3px] rounded-tl-xl",
                            "top-3 right-3 border-t-[3px] border-r-[3px] rounded-tr-xl",
                            "bottom-3 left-3 border-b-[3px] border-l-[3px] rounded-bl-xl",
                            "bottom-3 right-3 border-b-[3px] border-r-[3px] rounded-br-xl",
                          ].map((c) => (
                            <span
                              key={c}
                              className={cn(
                                "absolute size-7 transition-colors duration-300",
                                captured
                                  ? "border-emerald-500"
                                  : "border-indigo",
                                c,
                              )}
                            />
                          ))}
                          <motion.div
                            initial={{ scale: 0.92, opacity: 0, rotate: -3 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ duration: 0.45, ease }}
                            className="relative flex w-full justify-center"
                          >
                            <DocMock doc={doc} captured={captured} />
                          </motion.div>
                          {/* scan line */}
                          {!captured && live && (
                            <motion.span
                              className="absolute inset-x-4 h-10 bg-gradient-to-b from-transparent via-indigo/20 to-transparent"
                              initial={{ top: "6%" }}
                              animate={{ top: "78%" }}
                              transition={{
                                duration: STEP / 1000,
                                ease: "easeInOut",
                              }}
                            >
                              <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-indigo shadow-[0_0_12px_rgba(88,80,250,0.8)]" />
                            </motion.span>
                          )}
                        </div>
                      </>
                    )}

                  <span
                    className={cn(
                      "mt-3 self-center rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors duration-300",
                      captured
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-indigo-tint text-indigo-dark",
                    )}
                  >
                    {doc.value
                      ? (captured ? "Saved" : "Typing…")
                      : (captured ? "Captured" : "Hold steady…")}
                  </span>

                  <span
                    className={cn(
                      "mt-auto flex h-11 w-full items-center justify-center rounded-xl text-[13.5px] font-semibold transition-colors duration-300",
                      captured
                        ? "bg-indigo text-white"
                        : "bg-lavender text-muted-ink",
                    )}
                  >
                    Continue
                  </span>
                </motion.div>
              )}
          </AnimatePresence>
        </div>
      </div>

      {/* Side chips */}
      <AnimatePresence>
        {verified && (
          <motion.div
            key={`${group.key}-chip`}
            initial={{ opacity: 0, x: 24, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.4, ease, delay: 0.25 }}
            className="absolute bottom-24 left-[calc(100%-110px)] hidden items-center gap-2.5 whitespace-nowrap rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_18px_36px_-18px_rgba(21,20,43,0.45)] xl:flex"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck className="size-4.5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[12px] text-muted-ink">Screening</span>
              <span className="text-[13px] font-semibold text-ink">
                Sanctions check passed
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        key={`${group.key}-sub`}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease }}
        className="absolute top-20 right-[calc(100%-56px)] hidden items-center gap-2.5 whitespace-nowrap rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_18px_36px_-18px_rgba(21,20,43,0.45)] xl:flex"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-indigo-tint text-indigo">
          <group.Icon className="size-4.5" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[12px] text-muted-ink">
            {group.subjectNote}
          </span>
          <span className="text-[13px] font-semibold text-ink">
            {group.subject}
          </span>
        </span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const Kyc = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const live = useInView(stageRef, 0.35);
  // Which group is shown, and how far its check has got.
  const [{ index, step }, setState] = useState({ index: 1, step: 0 }); // start on Businesses
  const [auto, setAuto] = useState(true);
  const group = groups[index];

  // Drive the sequence: scan, check, ... verified, hold, then the next group.
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      setState(({ index: i, step: s }) => {
        const total = 2 * groups[i].docs.length + HOLD;
        if (s + 1 < total) return { index: i, step: s + 1 };
        return { index: auto ? (i + 1) % groups.length : i, step: 0 };
      });
    }, STEP);
    return () => window.clearInterval(id);
  }, [live, auto]);

  const pick = (i: number) => {
    setAuto(false);
    setState({ index: i, step: 0 });
  };

  return (
    <section id="kyc" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            title="What you’ll need to get started"
            intro="Requirements vary by country. Money transfers are regulated, so we verify identity and screen against sanctions lists to keep every transfer safe."
          />

          <Reveal className="flex flex-col gap-5">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Who is getting verified"
              className="grid w-full grid-cols-3 rounded-2xl bg-lavender p-1 sm:inline-flex sm:w-auto sm:self-start"
            >
              {groups.map((g, i) => {
                const active = i === index;
                return (
                  <button
                    key={g.key}
                    id={`kyc-tab-${g.key}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`kyc-panel-${g.key}`}
                    onClick={() => pick(i)}
                    className={cn(
                      "relative flex h-11 items-center justify-center gap-2 rounded-xl px-2 text-[13.5px] font-semibold transition-colors sm:px-4 sm:text-[14.5px]",
                      active ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="kyc-tab-bg"
                        className="absolute inset-0 rounded-xl bg-white shadow-[0_6px_16px_-8px_rgba(21,20,43,0.35)]"
                        transition={{ duration: 0.35, ease }}
                      />
                    )}
                    <g.Icon className="relative hidden size-4.5 text-indigo min-[400px]:block" />
                    <span className="relative">{g.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Documents for the selected group */}
            <div
              id={`kyc-panel-${group.key}`}
              role="tabpanel"
              aria-labelledby={`kyc-tab-${group.key}`}
              className="lg:min-h-[248px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={group.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease }}
                  className="flex flex-col"
                >
                  {group.docs.map((d) => (
                    <li
                      key={d.label}
                      className="flex items-start gap-4 border-b border-line py-4 last:border-b-0"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-tint text-indigo">
                        <d.Icon className="size-5" strokeWidth={1.9} />
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <strong className="font-heading text-[17px] font-semibold tracking-[-0.01em] text-ink">
                          {d.label}
                        </strong>
                        <span className="text-[14.5px] text-muted-ink">
                          {d.hint}
                        </span>
                      </span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Live verification illustration */}
        <Reveal delay={0.1}>
          <div
            ref={stageRef}
            aria-hidden
            className="relative flex min-h-[640px] items-center justify-center overflow-hidden rounded-[32px] bg-lavender px-5 py-12 sm:px-12"
          >
            {/* Soft screening rings behind the card */}
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              {[1, 2, 3].map((k) => (
                <span
                  key={k}
                  className="absolute aspect-square rounded-full border border-indigo/10"
                  style={{ width: `${k * 34}%` }}
                />
              ))}
              {live && (
                <span className="absolute aspect-square w-[34%] animate-[kyc-ring_3.2s_ease-out_infinite] rounded-full border-2 border-indigo/25 motion-reduce:hidden" />
              )}
            </div>
            <PhoneKyc group={group} step={step} live={live} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

export default Kyc;
