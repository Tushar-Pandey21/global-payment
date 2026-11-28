import Container from "@/components/container";
import { Stagger, StaggerItem } from "@/components/motion";

const SolutionAudience = ({ audience }: { audience: string[] }) => {
  return (
    <section className="relative isolate mt-14 overflow-hidden bg-lavender">
      <Container className="grid grid-cols-1 gap-10 pt-12 sm:pt-18 pb-14 sm:pb-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[clamp(30px,3.4vw,44px)] leading-[1.1] font-heading font-semibold tracking-[-0.04em] text-ink">
            Built for
          </h2>
          <Stagger as="ul" gap={0.05} className="flex flex-wrap gap-2.5">
            {audience.map((a) => (
              <StaggerItem
                as="li"
                key={a}
                className="rounded-full border border-line bg-white px-[18px] py-3 text-[15px] font-semibold text-ink"
              >
                {a}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
};

export default SolutionAudience;
