import CheckItem from "@/components/check-item";
import Container from "@/components/container";
import PillLink from "@/components/pill-link";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion";

const plans = [
  {
    name: "Starter",
    range: "Up to $50,000 a month",
    price: "0.50%",
    unit: "per transfer",
    features: [
      "FX margin from 0.35%",
      "Payouts to 30 countries",
      "Email and WhatsApp support",
    ],
  },
  {
    name: "Growth",
    range: "$50,000 to $1M a month",
    price: "0.35%",
    unit: "per transfer",
    features: [
      "FX margin from 0.20%",
      "Collection accounts in USD, EUR, GBP",
      "Dedicated relationship manager",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    range: "Above $1M a month",
    price: "Custom",
    unit: "",
    features: [
      "Negotiated FX and forward contracts",
      "API and bulk payouts",
      "Priority settlement windows",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="scroll-mt-24 bg-lavender py-16 sm:py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title="Your quote shows your price"
            intro="Pricing depends on the country, the amount and how often you send. Get a quote and you’ll see the fee, the exchange rate and the amount your recipient gets before you confirm."
          />
          <div className="flex flex-wrap gap-3">
            <PillLink to="/contact" variant="dark" size="md">
              Get a quote
            </PillLink>
            <PillLink to="/contact" variant="outline" size="md">
              Talk to our team
            </PillLink>
          </div>
        </div>
        <Stagger
          gap={0.1}
          className="grid grid-cols-1 items-center gap-5 lg:grid-cols-3"
        >
          {plans.map((p) => (
            <StaggerItem
              key={p.name}
              className={cn(
                "relative flex flex-col gap-5 overflow-hidden rounded-[30px] p-8 sm:p-9",
                p.featured
                  ? "bg-indigo text-white shadow-[0_40px_80px_-30px_rgba(88,80,250,0.6)] lg:-my-4 lg:py-12"
                  : "border border-line bg-white",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-xl font-semibold">{p.name}</h3>
                {p.featured && (
                  <span className="rounded-full bg-white px-3 py-1 text-[12.5px] font-semibold text-indigo-dark">
                    Most chosen
                  </span>
                )}
              </div>
              <p
                className={cn(
                  "text-[14.5px]",
                  p.featured ? "text-white/85" : "text-muted-ink",
                )}
              >
                {p.range}
              </p>
              <p className="flex items-baseline gap-2">
                <span className="font-heading text-[52px] leading-none font-semibold tracking-[-0.04em]">
                  {p.price}
                </span>
                {p.unit && (
                  <span
                    className={cn(
                      "text-[14.5px]",
                      p.featured ? "text-white/85" : "text-muted-ink",
                    )}
                  >
                    {p.unit}
                  </span>
                )}
              </p>
              <ul
                className={cn(
                  "flex flex-col gap-2.5 text-[15px]",
                  p.featured
                    ? "border-t border-white/20 pt-5 text-white/90"
                    : "border-t border-line pt-5 text-ink-soft",
                )}
              >
                {p.features.map((f) => (
                  <CheckItem
                    key={f}
                    iconClassName={p.featured ? "text-white" : undefined}
                  >
                    {f}
                  </CheckItem>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="text-[15px] text-ink-soft">
          Sending regularly or in volume? Talk to us about your needs.
        </p>
      </Container>
    </section>
  );
};

export default Pricing;
