import Container from "@/components/container";
import NumberedStepCard from "@/components/numbered-step-card";
import SectionHeading from "@/components/section-heading";
import type { Solution } from "@/data/solutions";
import { Stagger } from "@/components/motion";

const SolutionSteps = ({ solution }: { solution: Solution }) => {
  return (
    <section className="pt-16 sm:pt-24 pb-12">
      <Container className="flex flex-col gap-10">
        <SectionHeading title={`How ${solution.name} works`} />
        <Stagger
          as="ol"
          gap={0.1}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
        >
          {solution.steps.map((s, i) => (
            <NumberedStepCard
              key={s.title}
              number={i + 1}
              title={s.title}
              text={s.text}
              className="bg-lavender"
            />
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default SolutionSteps;
