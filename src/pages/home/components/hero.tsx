import { useEffect, useRef, useState } from "react";
import { Clock, Lock, MessageCircle, Receipt } from "lucide-react";
import Container from "@/components/container";
import Flag from "@/components/flag";
import PillLink from "@/components/pill-link";
import { contact } from "@/data/contact";
import { getCountry } from "@/data/countries";
import { findCurrency, formatMoney, getQuote, INR, pricingFor } from "@/lib/fx";
import { useInView, useTicker } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const licenses = ["RBI", "FIU-IND", "PCI DSS", "IAMAI", "GIFT City IFSC"];

/** Corridors the hero quote cycles through. */
const corridors = [
  "united-arab-emirates",
  "united-kingdom",
  "united-states",
  "singapore",
  "saudi-arabia",
  "kenya",
]
  .map((slug) => getCountry(slug))
  .filter((c) => c !== undefined);

const SEND = 100000;

/** Counts from the previous value to the new one when it changes. */
function useCountTo(target: number, ms = 700) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / ms, 1);
      const eased = 1 - (1 - t) ** 3;
      setValue(a + (target - a) * eased);
      if (t < 1) raf = requestAnimationFrame(step);
      else from.current = target;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/** The quote is the hero: what you send, what lands, and everything in between. */
const QuoteStrip = () => {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, 0.4);
  const [picked, setPicked] = useState<number | null>(null);
  const tick = useTicker(live && picked === null, 3200);
  const index = picked ?? tick % corridors.length;
  const country = corridors[index];

  const to = findCurrency(country.currency);
  const quote = getQuote({
    amount: SEND,
    from: INR,
    to,
    ...pricingFor(INR, to),
  });
  const shown = useCountTo(quote.receive);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_40px_90px_-50px_rgba(59,53,145,0.55)]"
    >
      {/* Header: corridor picker */}
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] font-semibold text-muted-ink">
            Send to
          </span>
          {corridors.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={i === index}
              aria-label={c.name}
              onClick={() => setPicked(i)}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full border pr-3 pl-1.5 text-[13px] font-semibold transition-colors",
                i === index
                  ? "border-indigo bg-indigo-tint text-indigo-dark"
                  : "border-line bg-white text-ink-soft hover:border-ink/25",
              )}
            >
              <Flag code={c.flag} className="aspect-square w-5 rounded-full" />
              {c.currency}
            </button>
          ))}
        </div>
        <span className="text-[12.5px] text-muted-ink">
          Indicative rates. Your quote confirms the exact amount.
        </span>
      </div>

      {/* Body: send, route, receive */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_340px_1fr]">
        {/* You send */}
        <div className="flex flex-col justify-center gap-3 px-5 py-7 sm:px-8 sm:py-9">
          <span className="text-[13px] font-semibold text-muted-ink">
            You send
          </span>
          <span className="font-heading text-[clamp(32px,3.4vw,44px)] leading-none font-semibold tracking-[-0.035em] tabular-nums">
            ₹1,00,000
          </span>
          <span className="flex items-center gap-2.5">
            <Flag code="in" className="w-6 shrink-0 rounded-[4px]" />
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] font-semibold text-ink">India</span>
              <span className="text-[12.5px] text-muted-ink">
                From your bank account
              </span>
            </span>
          </span>
        </div>

        {/* The route */}
        <div className="flex flex-col justify-center gap-4 border-y border-line bg-lavender px-5 py-6 sm:px-6 md:border-x md:border-y-0">
          <div aria-hidden className="relative mx-1 h-3.5">
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-indigo/30" />
            <span className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full bg-indigo" />
            <span className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rounded-full bg-purple" />
            {live && (
              <span
                key={index}
                className="absolute top-1/2 left-0 size-3.5 -translate-y-1/2 rounded-full bg-indigo shadow-[0_0_0_6px_rgba(88,80,250,0.18)] animate-[travel_2.4s_cubic-bezier(.6,0,.3,1)_both]"
              />
            )}
          </div>
          <dl className="flex flex-col gap-1.5 text-[13.5px]">
            {[
              {
                Icon: Receipt,
                label: "Our fee",
                value: formatMoney(quote.fee, "INR"),
              },
              {
                Icon: Lock,
                label: "Rate, held 30 min",
                value: quote.rate.toFixed(quote.rate < 1 ? 5 : 3),
              },
              { Icon: Clock, label: "Arrives", value: country.settlement },
            ].map(({ Icon, label, value }) => (
              <div
                key={label}
                className="flex h-10 items-center justify-between gap-3 rounded-xl bg-white px-3"
              >
                <dt className="inline-flex items-center gap-2 text-muted-ink">
                  <Icon aria-hidden className="size-4 shrink-0 text-indigo" />
                  {label}
                </dt>
                <dd className="text-right font-semibold whitespace-nowrap tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* They receive */}
        <div className="flex flex-col justify-center gap-3 px-5 py-7 sm:px-8 sm:py-9 md:items-end md:text-right">
          <span className="text-[13px] font-semibold text-muted-ink">
            They receive
          </span>
          <span
            aria-live="polite"
            className="font-heading text-[clamp(32px,3.4vw,44px)] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-indigo-dark tabular-nums"
          >
            {formatMoney(shown, country.currency)}
          </span>
          <span
            key={country.slug}
            className="flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-1 duration-500 md:justify-end"
          >
            <Flag code={country.flag} className="w-6 shrink-0 rounded-[4px]" />
            <span className="flex flex-col leading-tight md:text-left">
              <span className="text-[14px] font-semibold whitespace-nowrap text-ink">
                {country.name}
              </span>
              <span className="text-[12.5px] text-muted-ink">
                Paid via {country.rail}
              </span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white text-ink">
      {/* Brand colour mesh with a white V behind the headline */}
      <div aria-hidden className="hero-mesh">
        <div className="hero-mesh__blob hero-mesh__blob--cyan" />
        <div className="hero-mesh__blob hero-mesh__blob--indigo" />
        <div className="hero-mesh__blob hero-mesh__blob--sky" />
        <div className="hero-mesh__blob hero-mesh__blob--magenta" />
        <div className="hero-mesh__v" />
        <div className="hero-mesh__floor" />
      </div>
      <Container className="relative flex flex-col items-center pt-12 pb-16 sm:pt-20 sm:pb-20">
        <Stagger
          onMount
          gap={0.1}
          className="flex max-w-[68rem] flex-col items-center text-center"
        >
          <StaggerItem as="div">
            <h1 className="font-heading text-[clamp(42px,6.2vw,84px)] leading-[0.98] font-semibold tracking-[-0.045em]">
              Cross-border payments, <br className="hidden md:block" />
              made clear.
            </h1>
          </StaggerItem>
          <StaggerItem as="div">
            <p className="mt-6 max-w-[38rem] text-[17px] leading-relaxed text-balance text-ink-soft sm:text-[19px]">
              Send, collect and pay out internationally with NixaFin. The fee,
              the rate and the amount that lands are on your quote before you
              confirm.
            </p>
          </StaggerItem>
          <StaggerItem as="div">
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <PillLink to="/contact" size="xl" className="sm:min-w-44">
                Get a quote
              </PillLink>
              <PillLink href={contact.whatsappHref} variant="outline" size="xl">
                <MessageCircle aria-hidden className="size-5" />
                Talk to our FX desk
              </PillLink>
            </div>
          </StaggerItem>
        </Stagger>

        <Reveal
          soft
          delay={0.25}
          className="mt-14 w-full max-w-[1080px] sm:mt-16"
        >
          <QuoteStrip />
        </Reveal>

        <Reveal
          soft
          delay={0.35}
          className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:gap-8"
        >
          <p className="text-[13.5px] text-muted-ink">
            Regulated and certified
          </p>
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {licenses.map((l) => (
              <li
                key={l}
                className="font-heading text-[16px] font-semibold text-[#77768C]"
              >
                {l}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
};

export default Hero;
