import PageHero from "@/components/page-hero";
import { countries, regions } from "@/data/countries";

const CountriesHero = () => {
  return (
    <PageHero
      title={`Pay and get paid in ${countries.length} countries`}
      intro="Pick a country to see its currency, payout rail, typical timing and what your recipient needs."
    >
      <dl className="mt-4 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
        {[
          { label: "Countries", value: countries.length },
          { label: "Regions", value: regions.length },
          { label: "Quote before you pay", value: "Always" },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`bg-white px-5 py-4 ${
              i === 2 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <dt className="text-[13px] text-muted-ink">{s.label}</dt>
            <dd className="mt-1 font-heading text-[26px] font-semibold tracking-tight">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
};

export default CountriesHero;
