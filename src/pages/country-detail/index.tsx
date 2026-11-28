import { useState } from "react";
import { useParams } from "react-router";
import Breadcrumb from "@/components/breadcrumb";
import { type Country, getCountry } from "@/data/countries";
import NotFound from "@/pages/not-found";
import { corridorContent, type Direction } from "./content";
import CountryDocsFaq from "./components/country-docs-faq";
import CountryFees from "./components/country-fees";
import CountryFlow from "./components/country-flow";
import CountryHero from "./components/country-hero";
import CountryProcess from "./components/country-process";
import RelatedCountries from "./components/related-countries";

const CountryPage = ({ country }: { country: Country }) => {
  const [direction, setDirection] = useState<Direction>("send");
  const content = corridorContent(country, direction);

  return (
    <div>
      <Breadcrumb
        items={[{ label: "Countries", to: "/countries" }, {
          label: country.region,
        }, { label: country.name }]}
      />
      <CountryHero
        country={country}
        direction={direction}
        onDirectionChange={setDirection}
      />
      <CountryFees country={country} fees={content.fees} />
      <CountryFlow
        title={direction === "send"
          ? `How money moves to ${country.name}`
          : `How money moves from ${country.name}`}
        flow={content.flow}
      />
      <CountryProcess steps={content.steps} />
      <CountryDocsFaq documents={content.documents} faqs={content.faqs} />
      <RelatedCountries country={country} />
    </div>
  );
};

/** /countries/:slug */
const CountryDetail = () => {
  const { slug } = useParams();
  const country = getCountry(slug);
  if (!country) return <NotFound />;
  // key resets direction and amounts when moving between countries
  return <CountryPage key={country.slug} country={country} />;
};

export default CountryDetail;
