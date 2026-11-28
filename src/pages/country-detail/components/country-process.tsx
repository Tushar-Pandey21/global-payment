import Container from "@/components/container";
import { Stagger, StaggerItem } from "@/components/motion";

interface CountryProcessProps {
  steps: { title: string; text: string; time: string }[];
}

const CountryProcess = ({ steps }: CountryProcessProps) => {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <h2 className="sr-only">Step-by-step process</h2>
        <Stagger
          as="ol"
          gap={0.07}
          className="flex flex-col border-t border-line"
        >
          {steps.map((s, i) => (
            <StaggerItem
              as="li"
              key={s.title}
              className="flex flex-wrap items-baseline gap-x-7 gap-y-3 border-b border-line py-6"
            >
              <span className="w-11 shrink-0 font-heading text-3xl font-semibold text-indigo">
                {i + 1}
              </span>
              <span className="flex flex-[1_1_360px] flex-col gap-1">
                <strong className="font-heading text-[19px]">{s.title}</strong>
                <span className="text-[15.5px] leading-relaxed text-muted-ink">
                  {s.text}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-indigo-tint px-3 py-1.5 text-[13px] font-bold text-indigo-dark">
                {s.time}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default CountryProcess;
