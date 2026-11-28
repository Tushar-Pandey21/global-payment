import { useId, useState } from "react";
import { Link } from "react-router";
import { Search } from "lucide-react";
import Container from "@/components/container";
import CountryCard from "@/components/country-card";
import PillGroup from "@/components/pill-group";
import { countries, regions } from "@/data/countries";
import { Stagger, StaggerItem } from "@/components/motion";

const filters = ["All", ...regions] as const;
type Filter = (typeof filters)[number];

const CountryDirectory = () => {
  const [region, setRegion] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const searchId = useId();

  const q = query.trim().toLowerCase();
  const list = countries.filter(
    (c) =>
      (region === "All" || c.region === region) &&
      (!q || c.name.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q)),
  );

  return (
    <section className="pt-10 pb-16 sm:pt-14 sm:pb-24">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-3.5">
          <div className="flex min-h-[54px] max-w-[420px] flex-[1_1_280px] items-center gap-2.5 rounded-full border border-field bg-white px-[18px] focus-within:border-indigo focus-within:ring-3 focus-within:ring-indigo/20">
            <Search aria-hidden className="size-[18px] text-muted-ink" />
            <label htmlFor={searchId} className="sr-only">
              Search countries
            </label>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a country or currency"
              className="min-w-0 flex-1 bg-transparent text-base outline-none focus-visible:outline-none"
            />
          </div>
          <PillGroup
            label="Filter by region"
            options={filters}
            value={region}
            onChange={setRegion}
          />
        </div>

        <p
          className="text-[14.5px] font-bold text-muted-ink"
          aria-live="polite"
        >
          {list.length} {list.length === 1 ? "country" : "countries"}
        </p>

        {list.length > 0
          ? (
            <Stagger
              key={region}
              gap={0.03}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {list.map((c) => (
                <StaggerItem key={c.slug}>
                  <CountryCard country={c} />
                </StaggerItem>
              ))}
            </Stagger>
          )
          : (
            <p className="rounded-3xl bg-lavender p-8 text-ink-soft">
              No country matches that search. Try a currency code like AED, or
              {" "}
              <Link
                to="/contact"
                className="font-bold text-indigo-dark underline"
              >
                tell us where you trade
              </Link>.
            </p>
          )}

        <p className="text-[15px] text-ink-soft">
          Don’t see your country?{" "}
          <Link to="/contact" className="font-bold text-indigo-dark underline">
            Tell us where you trade
          </Link>
          . Typical times are estimates only.
        </p>
      </Container>
    </section>
  );
};

export default CountryDirectory;
