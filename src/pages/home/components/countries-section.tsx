import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/container";
import CountryCard from "@/components/country-card";
import PillLink from "@/components/pill-link";
import SectionHeading from "@/components/section-heading";
import { countries, type Region, regions } from "@/data/countries";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion";

const CountriesSection = () => {
  const [region, setRegion] = useState<Region>("Middle East");
  const list = countries.filter((c) => c.region === region);

  return (
    <section id="countries" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
        <div className="flex flex-col gap-8">
          <SectionHeading
            title={`Pay and get paid in ${countries.length} countries`}
            intro="Pick a region, then a country to see its currency, payout rail and typical timing."
          />

          {/* Region rail */}
          <div
            role="group"
            aria-label="Regions"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
          >
            {regions.map((r) => {
              const active = r === region;
              const count = countries.filter((c) => c.region === r).length;
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRegion(r)}
                  className={cn(
                    "group flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-full px-5 text-left transition-colors lg:rounded-2xl lg:py-3.5",
                    active
                      ? "bg-indigo text-white"
                      : "bg-lavender text-ink hover:bg-indigo-tint",
                  )}
                >
                  <span className="font-heading text-[16px] font-semibold whitespace-nowrap lg:text-[18px]">
                    {r}
                  </span>
                  <span
                    className={cn(
                      "flex items-center gap-2 text-[13px] font-semibold tabular-nums",
                      active ? "text-white/80" : "text-muted-ink",
                    )}
                  >
                    {count}
                    <ArrowRight
                      aria-hidden
                      className="hidden size-4 lg:block"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h3 className="font-heading text-[24px] font-semibold tracking-[-0.02em]">
              {region}
            </h3>
            <span className="text-[14px] text-muted-ink">
              {list.length} {list.length === 1 ? "country" : "countries"}
            </span>
          </div>
          <Stagger
            key={region}
            gap={0.05}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {list.map((c) => (
              <StaggerItem key={c.slug}>
                <CountryCard country={c} />
              </StaggerItem>
            ))}
          </Stagger>
          <PillLink to="/countries" variant="outline" className="self-start">
            See all {countries.length} countries
          </PillLink>
        </div>
      </Container>
    </section>
  );
};

export default CountriesSection;
