import { Check, FileText, Lock, ShieldCheck } from "lucide-react";
import Container from "@/components/container";
import PillLink from "@/components/pill-link";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion";

const steps = [
  {
    title: "Get a quote",
    text: "Choose where you’re sending and how much.",
    badge: "Fee and rate shown upfront",
    Icon: FileText,
  },
  {
    title: "Verify once",
    text: "We check your identity or business documents.",
    badge: "Requirements vary by country",
    Icon: ShieldCheck,
  },
  {
    title: "Confirm and pay",
    text: "Review your quote, then pay.",
    badge: "Review before you pay",
    Icon: Lock,
  },
  {
    title: "They get paid",
    text: "The money goes to the recipient’s account.",
    badge: "Typical times vary by country",
    Icon: Check,
  },
];

const Process = () => {
  return (
    <section id="process" className="scroll-mt-24 bg-lavender py-16 sm:py-24">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title="From quote to payout in four steps"
            intro="Get a quote, verify once, confirm and pay. Your recipient is paid into their account."
          />
          <PillLink to="/contact">Start with a quote</PillLink>
        </div>

        <Stagger
          as="ol"
          gap={0.12}
          className="relative grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-6"
        >
          {/* Connecting line */}
          <span
            aria-hidden
            className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-0.5 bg-[linear-gradient(90deg,var(--color-indigo),var(--color-purple))] opacity-30 lg:block"
          />
          <span
            aria-hidden
            className="absolute top-7 bottom-7 left-7 w-0.5 bg-[linear-gradient(180deg,var(--color-indigo),var(--color-purple))] opacity-30 lg:hidden"
          />
          {steps.map(({ title, text, badge, Icon }, i) => {
            const last = i === steps.length - 1;
            return (
              <StaggerItem
                as="li"
                key={title}
                className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:pb-0 lg:text-center"
              >
                <span
                  className={cn(
                    "relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-lavender",
                    last
                      ? "bg-indigo text-white"
                      : "bg-white text-indigo shadow-[0_8px_20px_-10px_rgba(88,80,250,0.6)]",
                  )}
                >
                  <Icon aria-hidden className="size-6" strokeWidth={2} />
                </span>
                <div className="flex flex-col gap-2 pt-1 lg:items-center lg:pt-0">
                  <span className="text-[13px] font-semibold text-indigo tabular-nums">
                    Step {i + 1}
                  </span>
                  <h3 className="font-heading text-[22px] leading-tight font-semibold tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="max-w-[28ch] text-[15px] leading-relaxed text-muted-ink">
                    {text}
                  </p>
                  <span className="mt-1 self-start rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-soft lg:self-center">
                    {badge}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
};

export default Process;
