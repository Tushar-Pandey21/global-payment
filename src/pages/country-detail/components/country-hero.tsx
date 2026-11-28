import { MessageCircle } from "lucide-react";
import Container from "@/components/container";
import { Reveal } from "@/components/motion";
import Flag from "@/components/flag";
import PillLink from "@/components/pill-link";
import { contact } from "@/data/contact";
import { type Country, regionPricing } from "@/data/countries";
import type { Direction } from "../content";
import CountryRateCard from "./country-rate-card";

interface CountryHeroProps {
  country: Country;
  direction: Direction;
  onDirectionChange: (d: Direction) => void;
}

const CountryHero = (
  { country, direction, onDirectionChange }: CountryHeroProps,
) => {
  const send = direction === "send";
  const facts = [
    {
      label: "Currency",
      value: `${country.currencyName} (${country.currency})`,
    },
    { label: "Payout rail", value: country.rail },
    { label: "Typical time", value: country.settlement },
    {
      label: "Per transfer",
      value: `Up to ${regionPricing[country.region].limit}`,
    },
    { label: "Receive into", value: country.payoutMethod },
  ];

  return (
    <section>
      <Container className="grid grid-cols-1 items-start gap-12 pt-6 pb-12 sm:pb-18 lg:grid-cols-[1.05fr_1fr]">
        <Reveal soft className="flex flex-col gap-6 lg:pt-6">
          <Flag
            code={country.flag}
            label={country.name}
            className="w-[104px] rounded-[14px] shadow-[0_14px_30px_rgba(21,20,43,0.12)]"
          />
          <h1 className="text-[clamp(40px,5vw,70px)] leading-[1.04] font-heading font-semibold tracking-[-0.04em] text-[#0E0E13]">
            {send
              ? `Send money to ${country.name}`
              : `Receive payments from ${country.name}`}
          </h1>
          <p className="max-w-xl text-[19px] leading-normal text-ink-soft">
            {send
              ? `Pay people and businesses in ${country.name} in ${country.currencyName}, over ${country.rail}. See your quote before you confirm.`
              : `Collect from customers in ${country.name} with local ${country.currency} account details, then convert to INR at a locked rate with an e-FIRA for every receipt.`}
          </p>
          <dl className="grid grid-cols-2 gap-3">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`rounded-[20px] bg-lavender px-[18px] py-4 ${
                  facts.length % 2 === 1 && i === facts.length - 1
                    ? "col-span-2"
                    : ""
                }`}
              >
                <dt className="text-[13px] font-bold text-muted-ink">
                  {f.label}
                </dt>
                <dd className="mt-1 font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <PillLink to="/contact" size="lg">Get a quote</PillLink>
            <PillLink href={contact.whatsappHref} variant="outline" size="lg">
              <MessageCircle aria-hidden className="size-5" />
              WhatsApp our FX desk
            </PillLink>
          </div>
        </Reveal>
        <Reveal soft delay={0.15} className="flex justify-end">
          <CountryRateCard
            country={country}
            direction={direction}
            onDirectionChange={onDirectionChange}
          />
        </Reveal>
      </Container>
    </section>
  );
};

export default CountryHero;
