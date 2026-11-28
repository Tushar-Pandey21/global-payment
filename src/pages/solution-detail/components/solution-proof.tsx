import { Link } from "react-router";
import Container from "@/components/container";
import type { Solution } from "@/data/solutions";
import { Stagger, StaggerItem } from "@/components/motion";

/** Customer quote and pricing summary. */
const SolutionProof = ({ solution }: { solution: Solution }) => {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <Stagger className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
          <StaggerItem
            as="figure"
            className="flex flex-col gap-6 rounded-[30px] bg-indigo p-[clamp(28px,4vw,44px)] text-white"
          >
            <blockquote className="text-[clamp(20px,2vw,26px)] leading-snug font-bold">
              “{solution.quote.text}”
            </blockquote>
            <figcaption className="text-[15px] text-white/90">
              <strong>{solution.quote.name}</strong>, {solution.quote.role}
            </figcaption>
          </StaggerItem>
          <StaggerItem className="flex flex-col gap-3 rounded-[30px] bg-lavender p-8">
            <h2 className="text-[14.5px] font-bold text-muted-ink">Pricing</h2>
            <strong className="text-[34px] font-bold tracking-tight">
              {solution.price}
            </strong>
            <p className="text-[15px] leading-relaxed text-muted-ink">
              {solution.priceNote}
            </p>
            <Link
              to="/contact"
              className="mt-auto font-bold text-indigo-dark hover:underline"
            >
              Request custom pricing
            </Link>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
};

export default SolutionProof;
