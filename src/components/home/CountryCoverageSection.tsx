import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COUNTRIES, REGIONS, Region } from '../../data/countries';
import { FlagIcon } from '../ui/FlagIcon';

export function CountryCoverageSection() {
  const [activeRegion, setActiveRegion] = useState<Region>('Middle East');
  const regionCountries = COUNTRIES.filter((c) => c.region === activeRegion);

  return (
    <div className="border-t border-line bg-lavender/65">
      {/* Fin.com Coverage 1 + 3 Grid + Region Explorer */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[1fr_2.4fr] lg:px-10">
        <div className="flex flex-col gap-5 lg:pr-6">
          <div>
            <h2 className="font-heading text-[clamp(26px,3vw,38px)] leading-[1.08] font-semibold tracking-[-0.03em] text-ink">
              10 live currencies.
              <br />
              One settlement account.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted-ink">
              Pick a region to see live currencies, settlement timing, and bank transfer support.
              Other corridors on request. Ask our team.
            </p>
          </div>

          <div role="group" aria-label="Regions" className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const active = region === activeRegion;
              const count = COUNTRIES.filter((c) => c.region === region).length;
              return (
                <button
                  key={region}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveRegion(region)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13.5px] font-semibold transition-all ${
                    active
                      ? 'border-indigo bg-indigo text-white shadow-xs'
                      : 'border-field bg-white text-ink-soft hover:border-indigo/40 hover:text-ink'
                  }`}
                >
                  <span>{region}</span>
                  <span
                    className={`font-mono text-[11.5px] ${
                      active ? 'text-white/80' : 'text-muted-ink'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <Link
            to="/countries"
            className="inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-indigo-dark hover:underline"
          >
            <span>See all currencies and corridors</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {regionCountries.map((country) => (
            <li key={country.slug}>
              <Link
                to={`/countries/${country.slug}`}
                className={`group flex h-full flex-col justify-between gap-4 rounded-[20px] border p-5 transition-all hover:border-indigo/50 hover:shadow-[0_18px_40px_-28px_rgba(88,80,250,0.4)] ${
                  country.status === 'Live'
                    ? 'border-indigo/35 bg-white shadow-[0_10px_26px_-22px_rgba(88,80,250,0.35)]'
                    : 'border-line bg-white/80 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <FlagIcon code={country.flag} className="w-8 rounded-[5px]" />
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                        country.status === 'Live'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {country.status}
                    </span>
                    <span className="rounded-full bg-lavender px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-indigo-dark">
                      {country.currency}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-[18px] font-semibold text-ink group-hover:text-indigo-dark">
                    {country.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-muted-ink">{country.rail}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-3 text-[12px] font-medium">
                  <span className={country.status === 'Live' ? 'text-emerald-700' : 'text-muted-ink'}>
                    {country.settlement}
                  </span>
                  <ArrowRight className="size-3.5 text-muted-ink transition-transform group-hover:translate-x-0.5 group-hover:text-indigo" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
