import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import ContactAside from "./contact-aside";
import ContactForm from "./contact-form";

const ContactSection = () => {
  return (
    <section className="relative -mt-28">
      <Container className="grid grid-cols-1 items-start gap-6 pb-16 sm:pb-24 lg:grid-cols-[2fr_1fr]">
        <Reveal
          soft
          className="rounded-[32px] border border-line bg-white p-[clamp(22px,4vw,44px)] shadow-[0_40px_80px_-40px_rgba(21,20,43,0.45)]"
        >
          <ContactForm />
        </Reveal>
        <Reveal soft delay={0.12}>
          <ContactAside />
        </Reveal>
      </Container>
    </section>
  );
};

export default ContactSection;
