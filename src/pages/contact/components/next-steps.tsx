import Container from "@/components/container";
import NumberedStepCard from "@/components/numbered-step-card";
import SectionHeading from "@/components/section-heading";
import { Stagger } from "@/components/motion";

const steps = [
  {
    title: "We call you back",
    text:
      "A relationship manager confirms your corridors, volumes and timelines.",
  },
  {
    title: "You get a written quote",
    text:
      "Your quote shows the fee, the exchange rate and the amount your recipient gets.",
  },
  {
    title: "Quick KYC",
    text:
      "We check your identity or business documents once. Requirements vary by country.",
  },
  {
    title: "First transfer",
    text: "Review your quote, then pay. We stay on WhatsApp until it lands.",
  },
];

const NextSteps = () => {
  return (
    <section className="bg-lavender py-16 sm:py-24">
      <Container className="flex flex-col gap-8">
        <SectionHeading title="What happens after you write to us" />
        <Stagger
          as="ol"
          gap={0.1}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((s, i) => (
            <NumberedStepCard key={s.title} number={i + 1} {...s} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default NextSteps;
