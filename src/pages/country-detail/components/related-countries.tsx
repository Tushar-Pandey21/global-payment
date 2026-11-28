import { Link } from "react-router";
import Container from "@/components/container";
import Flag from "@/components/flag";
import { countries, type Country } from "@/data/countries";
import { Stagger, StaggerItem } from "@/components/motion";

const RelatedCountries = ({ country }: { country: Country }) => {
  const related = countries.filter((c) =>
    c.region === country.region && c.slug !== country.slug
  );
  return (
    <section className="pt-12 sm:pt-18">
      <Container className="flex flex-col gap-5">
        <h2 className="text-[clamp(26px,2.6vw,34px)] font-heading font-semibold tracking-tight">
          More countries in {country.region}
        </h2>
        <Stagger as="ul" gap={0.05} className="flex flex-wrap gap-2.5">
          {related.map((c) => (
            <StaggerItem as="li" key={c.slug}>
              <Link
                to={`/countries/${c.slug}`}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-line bg-white pr-[18px] pl-3 font-bold text-ink transition hover:border-indigo"
              >
                <Flag code={c.flag} className="w-8 rounded-[5px]" />
                {c.name}
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
};

export default RelatedCountries;
