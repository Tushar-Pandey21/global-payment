import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion";

interface CountryFlowProps {
  title: string;
  flow: { title: string; text: string; tone: string }[];
}

const tones: Record<string, string> = {
  plain: "bg-lavender text-ink",
  brand: "bg-indigo text-white",
  accent: "bg-purple-tint text-ink",
};

/** Four-stage diagram of how money moves on this corridor. */
const CountryFlow = ({ title, flow }: CountryFlowProps) => {
  return (
    <section className="pt-16 sm:pt-24 pb-10">
      <Container className="flex flex-col gap-11">
        <SectionHeading
          title={title}
          intro="Every transfer follows the same regulated path. Switch direction in the rate block to see the other flow."
        />
        <Stagger
          as="ol"
          gap={0.1}
          className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center"
        >
          {flow.map((node, i) => (
            <Fragment key={node.title}>
              <StaggerItem
                as="li"
                className={cn(
                  "flex flex-1 flex-col gap-1.5 rounded-[28px] p-[22px]",
                  tones[node.tone],
                )}
              >
                <span className="text-[13px] font-bold opacity-85">
                  Stage {i + 1}
                </span>
                <strong className="font-heading text-lg">{node.title}</strong>
                <span className="text-sm leading-normal opacity-90">
                  {node.text}
                </span>
              </StaggerItem>
              {i < flow.length - 1 && (
                <StaggerItem as="li" className="flex justify-center">
                  <ArrowRight
                    className="size-[22px] rotate-90 text-purple lg:rotate-0"
                    strokeWidth={2.4}
                  />
                </StaggerItem>
              )}
            </Fragment>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default CountryFlow;
