import { type ReactNode, useRef } from "react";
import { Check, Loader2, ShieldCheck } from "lucide-react";
import Container from "@/components/container";
import Flag from "@/components/flag";
import PillLink from "@/components/pill-link";
import { contact } from "@/data/contact";
import { useInView, useTicker } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";
import DottedGlobe from "./dotted-globe";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

/* ------------------------------------------------------------------ */
/* Visuals                                                             */
/* ------------------------------------------------------------------ */

const coins = ["₹", "$", "€", "£"];

/** Overlapping currency coins that bob gently, one after another. */
const Coins = () => {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  return (
    <div
      ref={ref}
      aria-hidden
      className="group flex items-center justify-center py-6"
    >
      {coins.map((c, i) => (
        <span
          key={c}
          className={cn(
            "relative transition-[margin] duration-500 ease-out",
            i > 0 &&
              "-ml-[clamp(22px,3vw,36px)] group-hover:-ml-[clamp(8px,1vw,12px)]",
          )}
          style={{ zIndex: i + 1 }}
        >
          <span
            className={cn(
              "relative grid aspect-square w-[clamp(84px,11vw,132px)] place-items-center rounded-full",
              "bg-[radial-gradient(circle_at_32%_28%,#FFFFFF_0%,#F1F0FF_38%,#CFCAFB_78%,#B3ACF5_100%)]",
              "shadow-[0_18px_30px_-14px_rgba(59,53,145,0.55),inset_0_-6px_12px_rgba(88,80,250,0.18),inset_0_4px_8px_rgba(255,255,255,0.9)]",
              live && "animate-float",
            )}
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            <span className="absolute inset-[9%] rounded-full border border-white/80 shadow-[inset_0_2px_6px_rgba(59,53,145,0.18)]" />
            <span className="relative font-heading text-[clamp(34px,4.6vw,56px)] font-bold text-indigo-dark [text-shadow:0_1px_0_#fff,0_-1px_0_rgba(59,53,145,0.35)]">
              {c}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
};

const steps = [
  { label: "Quote locked", detail: "1 INR = 0.04351 AED" },
  { label: "Funds received", detail: "INR 1,00,000" },
  { label: "Converted", detail: "AED 4,332.42" },
  { label: "Paid out via UAEFTS", detail: "Recipient credited" },
];

/** Transfer status that ticks through each step, then starts over. */
const Tracker = () => {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  const tick = useTicker(live, 1100);
  // 0..4 steps done, hold the finished state for two ticks, then restart.
  const done = live ? Math.min(tick % (steps.length + 3), steps.length) : 3;
  return (
    <div
      ref={ref}
      aria-hidden
      className="flex h-full items-center justify-center p-5"
    >
      <div className="w-full max-w-[300px] rounded-[20px] border border-line bg-white p-4 shadow-[0_24px_44px_-28px_rgba(21,20,43,0.45)]">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-[13px] font-semibold">
            <Flag code="in" className="w-5 rounded-[3px]" />
            <span className="text-muted-ink">to</span>
            <Flag code="ae" className="w-5 rounded-[3px]" />
            Transfer #4821
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
              done === steps.length
                ? "bg-emerald-50 text-emerald-700"
                : "bg-indigo-tint text-indigo-dark",
            )}
          >
            {done === steps.length ? "Delivered" : "In progress"}
          </span>
        </div>
        <ol className="relative flex flex-col gap-3">
          {/* progress rail */}
          <span className="absolute top-2 bottom-2 left-[9px] w-px bg-line" />
          <span
            className="absolute top-2 left-[9px] w-px bg-indigo transition-[height] duration-700 ease-out"
            style={{
              height: `calc((100% - 16px) * ${
                Math.max(done - 1, 0) / (steps.length - 1)
              })`,
            }}
          />
          {steps.map((s, i) => {
            const state = i < done ? "done" : i === done ? "now" : "todo";
            return (
              <li key={s.label} className="relative flex items-start gap-3">
                <span
                  className={cn(
                    "relative z-10 grid size-5 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    state === "done" && "bg-indigo text-white",
                    state === "now" &&
                      "border-2 border-indigo bg-white text-indigo",
                    state === "todo" && "border-2 border-line bg-white",
                  )}
                >
                  {state === "done" && (
                    <Check className="size-3 animate-pop" strokeWidth={3} />
                  )}
                  {state === "now" && (
                    <Loader2 className="size-3 animate-spin motion-reduce:animate-none" />
                  )}
                </span>
                <span
                  className={cn(
                    "flex flex-col leading-tight transition-opacity duration-300",
                    state === "todo" && "opacity-45",
                  )}
                >
                  <span className="text-[13px] font-semibold">{s.label}</span>
                  <span className="text-[11.5px] text-muted-ink">
                    {s.detail}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

const rails = [
  { flag: "ae", name: "United Arab Emirates", short: "AED", cur: "د.إ / AED" },
  { flag: "gb", name: "United Kingdom", short: "GBP", cur: "£ / GBP" },
  { flag: "us", name: "United States", short: "USD", cur: "$ / USD" },
  { flag: "sg", name: "Singapore", short: "SGD", cur: "S$ / SGD" },
  { flag: "ke", name: "Kenya", short: "KES", cur: "KSh / KES" },
  { flag: "sa", name: "Saudi Arabia", short: "SAR", cur: "﷼ / SAR" },
];

/** A stack of corridors; each one in turn lifts to the front. */
const Corridors = () => {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  const tick = useTicker(live, 2000);
  const n = rails.length;
  const active = tick % n;
  // The four corridors queued behind the front card, nearest last.
  const queue = [4, 3, 2, 1].map((k) => rails[(active + k) % n]);
  const front = rails[active];
  return (
    <div
      ref={ref}
      aria-hidden
      className="relative flex h-full flex-col items-center justify-end px-6 pb-6"
    >
      <ul className="flex w-full max-w-[260px] flex-col gap-1 [mask-image:linear-gradient(to_bottom,transparent,black_45%)]">
        {queue.map((r) => (
          <li
            key={`${r.flag}-${tick}`}
            className="flex items-center gap-3 rounded-xl bg-white/70 px-3 py-2.5 text-[13px] animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            <Flag code={r.flag} className="aspect-square w-6 rounded-full" />
            <span className="flex-1 text-ink-soft">{r.name}</span>
            <span className="text-muted-ink">{r.cur}</span>
          </li>
        ))}
      </ul>
      <div
        key={front.flag}
        className="relative -mt-3 flex w-full max-w-[300px] items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_24px_44px_-24px_rgba(21,20,43,0.5)] animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-500"
      >
        <Flag code={front.flag} className="aspect-square w-8 rounded-full" />
        <span className="flex-1 truncate font-heading text-[16px] font-semibold">
          {front.name}
        </span>
        <span className="text-[14px] font-semibold text-indigo-dark">
          {front.short}
        </span>
      </div>
    </div>
  );
};

const businesses = [
  { flag: "in", name: "Acme Exports Pvt Ltd" },
  { flag: "in", name: "Surat Textiles LLP" },
  { flag: "in", name: "Pune Design Studio" },
];

/** A document folder: a business rises out, gets checked, then verified. */
const Compliance = () => {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  const tick = useTicker(live, 1300);
  const phase = live ? tick % 3 : 2; // 0 rising, 1 checking, 2 verified
  const biz = businesses[live ? Math.floor(tick / 3) % businesses.length : 0];
  return (
    <div
      ref={ref}
      aria-hidden
      className="flex h-full items-end justify-center px-6 pt-6"
    >
      <div className="relative w-full max-w-[280px]">
        {/* tab card */}
        <div
          className={cn(
            "relative z-10 mx-3 -mb-6 rounded-t-2xl border border-line bg-white px-4 pt-3 pb-8 shadow-[0_-8px_24px_-16px_rgba(21,20,43,0.3)] transition-transform duration-700 ease-out",
            phase === 0 ? "translate-y-10" : "translate-y-0",
          )}
        >
          <span className="flex items-center gap-2 font-heading text-[16px] font-semibold">
            <Flag code={biz.flag} className="aspect-square w-5 rounded-full" />
            {biz.name}
          </span>
          {phase === 2
            ? (
              <span className="mt-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700">
                <span className="grid size-3.5 animate-pop place-items-center rounded-full bg-emerald-600 text-white">
                  <Check className="size-2.5" strokeWidth={3.5} />
                </span>
                KYC verified
              </span>
            )
            : (
              <span className="mt-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-indigo-dark">
                <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" />
                Checking documents
              </span>
            )}
        </div>
        {/* folder front */}
        <div className="relative z-20 grid h-36 place-items-center rounded-t-[22px] border border-b-0 border-line bg-gradient-to-b from-white to-[#F7F6FF] shadow-[0_-14px_30px_-20px_rgba(21,20,43,0.35)]">
          <span
            className={cn(
              "relative grid size-16 place-items-center rounded-2xl transition-colors duration-500",
              phase === 2
                ? "bg-emerald-50 text-emerald-600"
                : "bg-indigo-tint text-indigo",
            )}
          >
            {phase === 1 && (
              <span className="absolute inset-0 animate-ping rounded-2xl bg-indigo/20 motion-reduce:animate-none" />
            )}
            <ShieldCheck className="relative size-8" strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

interface CardText {
  eyebrow: string;
  title: string;
  text: string;
}

const Copy = ({ eyebrow, title, text }: CardText) => (
  <div className="flex flex-col gap-2">
    <p className="text-[13px] font-semibold text-indigo-dark">{eyebrow}</p>
    <h3 className="font-heading text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em]">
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
      "flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] p-6 sm:p-8",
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
const TileCard = ({ visual, ...text }: CardText & { visual: ReactNode }) => (
  <StaggerItem as="li" className="flex flex-col gap-5">
    <div className="h-[260px] overflow-hidden rounded-[22px] bg-lavender">
      {visual}
    </div>
    <Copy {...text} />
  </StaggerItem>
);

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const Bento = () => {
  return (
    <section id="why" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="flex flex-col gap-12 sm:gap-14">
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(32px,3.8vw,52px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">
            One account. One quote.
            <br className="hidden sm:block" /> Every corridor you trade in.
          </h2>
          <div className="flex flex-col items-start gap-5">
            <p className="max-w-[46ch] text-[16px] leading-relaxed text-muted-ink">
              Collect from customers abroad, pay suppliers and staff in their
              own currency, and see the fee and rate before every transfer,
              through licensed partners in each country.
            </p>
            <PillLink href={contact.whatsappHref} variant="dark">
              Find the right solution
            </PillLink>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          <Stagger
            as="ul"
            gap={0.1}
            className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            <WideCard
              tone="bg-lavender"
              visual={<Coins />}
              eyebrow="More choice. Less complexity."
              title="One account, many currencies."
              text="Hold and convert USD, EUR, GBP, AED and more. See the rate and the fee before every conversion, without opening a bank account in each country."
            />
            <WideCard
              tone="bg-indigo-tint"
              visual={
                <DottedGlobe className="aspect-square w-full max-w-[300px]" />
              }
              eyebrow="Collect locally. Pay out locally."
              title="Cross-border payments."
              text="Payouts through local rails in 30 countries across Asia, the Middle East, Africa, Europe and the Americas, on one route with a locked rate."
            />
          </Stagger>

          <Stagger
            as="ul"
            gap={0.1}
            className="grid grid-cols-1 gap-x-4 gap-y-10 md:grid-cols-3"
          >
            <TileCard
              visual={<Tracker />}
              eyebrow="Know where your money is."
              title="Track every transfer."
              text="See each step from quote to payout, and ask our team on WhatsApp at any point."
            />
            <TileCard
              visual={<Corridors />}
              eyebrow="Local rails. Local currencies."
              title="30 countries, one route."
              text="Pay into bank accounts and wallets in your recipient’s own currency, over the rail they already use."
            />
            <TileCard
              visual={<Compliance />}
              eyebrow="Careful by default."
              title="Built-in compliance."
              text="Identity and sanctions checks on every transfer, through licensed partners in each country."
            />
          </Stagger>
        </div>
      </Container>
    </section>
  );
};

export default Bento;
