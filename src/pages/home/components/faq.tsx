import { MessageCircle } from "lucide-react";
import PillLink from "@/components/pill-link";
import Container from "@/components/container";
import FaqAccordion, { type FaqItem } from "@/components/faq-accordion";
import SectionHeading from "@/components/section-heading";
import { contact } from "@/data/contact";

const faqs: FaqItem[] = [
  {
    question: "Which countries can I send to?",
    answer:
      "The countries on our countries page: 30 across Asia, the Middle East, Africa, Europe and the Americas. Receive methods vary by country.",
  },
  {
    question: "How long does a transfer take?",
    answer:
      "It depends on the country, the receiving bank and our checks. Your quote shows an estimate.",
  },
  {
    question: "What does it cost?",
    answer:
      "Pricing depends on the country, the amount and your volume. Your quote shows the fee and the exchange rate before you confirm.",
  },
  {
    question: "What do I need to get started?",
    answer:
      "Identity or business documents. Individuals need a valid ID and proof of address. Businesses need company registration, director IDs and the reason for the payment. Requirements vary by country.",
  },
  {
    question: "How long is my rate locked?",
    answer:
      "Quotes hold for 30 minutes. If your funds arrive inside that window, you get exactly the rate you confirmed, whatever the market does.",
  },
  {
    question: "Who provides the service?",
    answer: "NixaFin services are delivered through licensed partners.",
  },
  {
    question: "What if something goes wrong or I need a refund?",
    answer:
      "If a transfer can’t be completed, the full amount is returned to your account. Our refund policy sets out timelines for each case.",
  },
];

const Faq = () => {
  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28">
          <SectionHeading
            title="Questions, answered"
            intro="Can’t find what you’re looking for? Message our team on WhatsApp."
          />
          <PillLink
            href={contact.whatsappHref}
            variant="outline"
            className="self-start"
          >
            <MessageCircle aria-hidden className="size-4.5" />
            Ask us on WhatsApp
          </PillLink>
        </div>
        <FaqAccordion items={faqs} />
      </Container>
    </section>
  );
};

export default Faq;
