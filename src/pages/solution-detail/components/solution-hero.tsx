import Container from "@/components/container";
import PillLink from "@/components/pill-link";
import type { Solution } from "@/data/solutions";
import { cn } from "@/lib/utils";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const SolutionHero = ({ solution }: { solution: Solution }) => {
  const { icon: Icon, tone, preview } = solution;
  return (
    <section className="relative z-10">
      <Container className="grid grid-cols-1 items-start gap-12 pt-6 lg:grid-cols-[1.15fr_1fr]">
        <Stagger onMount gap={0.08} className="flex flex-col gap-6 lg:pt-8">
          <StaggerItem
            as="span"
            className={cn(
              "grid size-16 place-items-center rounded-[20px]",
              tone.tile,
            )}
          >
            <Icon
              aria-hidden
              className={cn("size-8", tone.icon)}
              strokeWidth={1.9}
            />
          </StaggerItem>
          <StaggerItem>
            <h1 className="text-[clamp(42px,5.2vw,76px)] leading-[1.04] font-heading font-semibold tracking-[-0.04em] text-[#0E0E13]">
              {solution.headline}
            </h1>
          </StaggerItem>
          <StaggerItem className="flex flex-wrap items-center gap-x-9 gap-y-6">
            <PillLink to="/contact" size="lg">Get a quote</PillLink>
            <p className="order-first flex-[1_1_300px] text-[17px] leading-normal text-[#1C1B26] sm:order-none sm:text-lg">
              {solution.intro}
            </p>
          </StaggerItem>
        </Stagger>

        {/* Product preview card, overlapping the purple band below on large screens */}
        <Reveal
          soft
          aria-hidden
          delay={0.3}
          className="flex w-full max-w-[540px] flex-col gap-3.5 justify-self-end rounded-[32px] border border-line bg-white p-7 shadow-[0_40px_80px_-30px_rgba(21,20,43,0.45)] lg:translate-y-36"
        >
          <div className="flex items-center justify-between">
            <strong className="font-heading text-[19px]">
              {preview.title}
            </strong>
            <span className="rounded-full bg-indigo-tint px-3 py-1 text-[12.5px] font-bold text-indigo-dark">
              {preview.badge}
            </span>
          </div>
          <strong className="font-heading text-[34px] tracking-tight">
            {preview.total}
          </strong>
          {preview.rows.map((r) => (
            <div
              key={r.label}
              className="flex items-center gap-3 rounded-2xl bg-[#F7F6FB] px-3.5 py-3"
            >
              <span className="grid size-[38px] shrink-0 place-items-center rounded-xl bg-white text-xs font-bold text-indigo-dark">
                {r.tag}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <strong className="text-[14.5px]">{r.label}</strong>
                <span className="text-[12.5px] text-muted-ink">{r.sub}</span>
              </span>
              <strong className="text-[14.5px]">{r.value}</strong>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
};

export default SolutionHero;
