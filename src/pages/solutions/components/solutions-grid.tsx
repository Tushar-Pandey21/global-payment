import Container from "@/components/container";
import PillLink from "@/components/pill-link";
import SolutionCard from "@/components/solution-card";
import { solutions } from "@/data/solutions";
import { Stagger, StaggerItem } from "@/components/motion";

const SolutionsGrid = () => {
  return (
    <section className="relative -mt-24 pb-16 sm:pb-24">
      <Container>
        <Stagger
          onMount
          gap={0.08}
          className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3"
        >
          {solutions.map((s) => (
            <StaggerItem key={s.slug} className="flex">
              <SolutionCard solution={s} />
            </StaggerItem>
          ))}
          <StaggerItem className="flex min-h-64 flex-col justify-between gap-5 rounded-[28px] border border-line bg-lavender p-8 text-ink">
            <h2 className="font-heading text-[28px] leading-tight font-semibold tracking-[-0.03em]">
              Not sure which one you need?
            </h2>
            <PillLink
              to="/contact"
              variant="primary"
              className="self-start"
            >
              Talk to our team
            </PillLink>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
};

export default SolutionsGrid;
