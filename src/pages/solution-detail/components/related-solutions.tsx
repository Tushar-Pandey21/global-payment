import Container from "@/components/container";
import SolutionCard from "@/components/solution-card";
import { solutions } from "@/data/solutions";

const RelatedSolutions = ({ current }: { current: string }) => {
  return (
    <section className="bg-lavender">
      <Container className="flex flex-col gap-6 pt-12 sm:pt-18 pb-14 sm:pb-22">
        <h2 className="text-[clamp(26px,2.6vw,34px)] font-heading font-semibold tracking-tight">
          Works well with
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.filter((s) => s.slug !== current).map((s) => (
            <SolutionCard key={s.slug} solution={s} compact />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RelatedSolutions;
