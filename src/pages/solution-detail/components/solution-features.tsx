import { Check } from "lucide-react";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { Stagger, StaggerItem } from "@/components/motion";

const SolutionFeatures = (
  { features }: { features: { title: string; text: string }[] },
) => {
  return (
    <section className="pt-12 pb-16 sm:pb-24">
      <Container className="flex flex-col gap-8">
        <SectionHeading title="What you get" />
        <Stagger
          as="ul"
          gap={0.08}
          className="grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((f) => (
            <StaggerItem
              as="li"
              key={f.title}
              className="flex flex-col gap-2.5 border-b border-line py-7 pr-7"
            >
              <Check
                aria-hidden
                className="size-[26px] text-indigo"
                strokeWidth={2.2}
              />
              <h3 className="font-heading text-[19px] font-semibold">
                {f.title}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-muted-ink">
                {f.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default SolutionFeatures;
