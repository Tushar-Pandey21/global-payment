import {
  Building2,
  Globe,
  Landmark,
  Repeat,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Container from "@/components/container";
import { Stagger, StaggerItem } from "@/components/motion";

// Placeholder partner names until real partner logos are approved for use.
const partners = [
  { name: "Aster Bank", Icon: Landmark },
  { name: "Meridian FX", Icon: Globe },
  { name: "Harbor Trust", Icon: ShieldCheck },
  { name: "Savanna Pay", Icon: Wallet },
  { name: "Northgate EMI", Icon: Building2 },
  { name: "Orient Clearing", Icon: Repeat },
];

const Partners = () => {
  return (
    <section
      id="partners"
      aria-label="Licensed partners"
      className="border-y border-line"
    >
      <Container className="grid grid-cols-1 items-center gap-6 py-10 lg:grid-cols-[260px_1fr] lg:gap-12">
        <p className="text-[15px] leading-snug text-ink-soft">
          NixaFin services are delivered through licensed partners in each
          country.
        </p>
        <Stagger
          as="ul"
          gap={0.05}
          className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3"
        >
          {partners.map(({ name, Icon }) => (
            <StaggerItem
              as="li"
              key={name}
              className="flex items-center gap-2 font-heading text-[17px] font-semibold whitespace-nowrap text-[#6B6A80]"
            >
              <Icon aria-hidden className="size-5 shrink-0" />
              {name}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default Partners;
