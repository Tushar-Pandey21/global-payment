import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion";

// Placeholder testimonials for the concept.
const testimonials = [
  {
    quote:
      "Our buyers in Germany used to short-pay every invoice by €30 or more. Since moving to Nixafin, what they send is what we receive.",
    name: "Riya Patel",
    role: "Finance lead, textile exporter, Surat",
    initials: "RP",
    tone: "bg-indigo text-white",
  },
  {
    quote:
      "We pay contractors in Kenya and Nigeria every Friday. Payouts land the same day, and I can track each one from WhatsApp.",
    name: "Arjun Kulkarni",
    role: "Co-founder, design agency, Pune",
    initials: "AK",
    tone: "bg-purple text-white",
  },
  {
    quote:
      "The locked rate alone saves us real money on large USD invoices. Onboarding was done in a day.",
    name: "Sameer Mehta",
    role: "CFO, SaaS company, Bengaluru",
    initials: "SM",
    tone: "bg-indigo-tint text-indigo-dark",
  },
];

const Person = ({ t }: { t: (typeof testimonials)[number] }) => (
  <figcaption className="flex items-center gap-3">
    <span
      aria-hidden
      className={cn(
        "grid size-11 place-items-center rounded-full font-bold",
        t.tone,
      )}
    >
      {t.initials}
    </span>
    <span className="flex flex-col">
      <strong className="text-[15px]">{t.name}</strong>
      <span className="text-[13.5px] text-muted-ink">{t.role}</span>
    </span>
  </figcaption>
);

const Testimonials = () => {
  const [featured, ...rest] = testimonials;
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading title="What our customers say" />
        <Stagger
          gap={0.12}
          className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_1fr]"
        >
          <StaggerItem
            as="figure"
            className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-lavender p-8 sm:p-12"
          >
            <blockquote className="font-heading text-[clamp(24px,2.6vw,34px)] leading-[1.2] font-medium tracking-[-0.025em] text-ink">
              “{featured.quote}”
            </blockquote>
            <Person t={featured} />
          </StaggerItem>
          <div className="grid grid-cols-1 gap-4">
            {rest.map((t) => (
              <StaggerItem
                as="figure"
                key={t.name}
                className="flex flex-col justify-between gap-6 rounded-[28px] border border-line bg-white p-7 sm:p-8"
              >
                <blockquote className="text-[17px] leading-relaxed font-medium text-ink">
                  “{t.quote}”
                </blockquote>
                <Person t={t} />
              </StaggerItem>
            ))}
          </div>
        </Stagger>
      </Container>
    </section>
  );
};

export default Testimonials;
