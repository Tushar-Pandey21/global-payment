import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import type { Policy } from "@/data/policies";
import PolicyContent from "./policy-content";
import PolicyNav from "./policy-nav";

const PolicyBody = ({ policy }: { policy: Policy }) => {
  return (
    <section>
      <Container className="grid grid-cols-1 items-start gap-10 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-[300px_1fr]">
        <Reveal soft className="self-start lg:sticky lg:top-28">
          <PolicyNav />
        </Reveal>
        <Reveal soft key={policy.slug} delay={0.08}>
          <PolicyContent policy={policy} />
        </Reveal>
      </Container>
    </section>
  );
};

export default PolicyBody;
