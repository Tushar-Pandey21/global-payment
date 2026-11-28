import CheckItem from "@/components/check-item";
import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import FaqAccordion, { type FaqItem } from "@/components/faq-accordion";

interface CountryDocsFaqProps {
  documents: string[];
  faqs: FaqItem[];
}

const CountryDocsFaq = ({ documents, faqs }: CountryDocsFaqProps) => {
  return (
    <section className="relative isolate overflow-hidden bg-lavender py-14 sm:py-20">
      <Container className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_2fr]">
        <Reveal className="flex flex-col gap-4 rounded-[28px] border border-line bg-white p-8">
          <h2 className="font-heading text-2xl font-semibold">
            Documents for this corridor
          </h2>
          <ul className="flex flex-col gap-3 text-[15.5px] leading-normal text-ink-soft">
            {documents.map((d) => <CheckItem key={d}>{d}</CheckItem>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-4">
          <h2 className="sr-only">Frequently asked questions</h2>
          {/* key resets the open item when the corridor changes */}
          <FaqAccordion key={faqs[0]?.question} items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
};

export default CountryDocsFaq;
