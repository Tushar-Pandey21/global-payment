import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { COUNTRIES, REGIONS, Region } from '../data/countries';
import { FlagIcon } from '../components/ui/FlagIcon';

export function CountriesPage() {
  const [regionFilter, setRegionFilter] = useState<Region | 'All'>('All');
  const [query, setQuery] = useState('');

  const filtered = COUNTRIES.filter((c) => {
    const matchesRegion = regionFilter === 'All' || c.region === regionFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.currency.toLowerCase().includes(q) ||
      c.rail.toLowerCase().includes(q);
    return matchesRegion && matchesQuery;
  });

  return (
    <div>
      <section className="border-b border-line bg-lavender/65 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 sm:px-6 lg:px-10">
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.6vw,74px)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink">
            Pay and get paid in {COUNTRIES.length} countries.
          </h1>
          <p className="max-w-2xl text-[18px] leading-relaxed text-muted-ink">
            Live settlement across USD, EUR, GBP, JPY, AUD, SGD, HKD, CAD, CHF, AED, BTN and INR
            via our banking partners. Additional corridors across Asia, the Middle East, Africa,
            Europe and the Americas are marked Coming soon or available on request.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(['All', ...REGIONS] as const).map((r) => {
                const active = regionFilter === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={`rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-all ${
                      active
                        ? 'border-indigo bg-indigo text-white'
                        : 'border-field bg-white text-ink-soft hover:border-indigo/40'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>

            <label className="flex h-11 w-full items-center gap-2.5 rounded-xl border border-field bg-white px-3.5 sm:w-72 focus-within:border-indigo">
              <Search className="size-4 text-muted-ink" />
              <input
                id="countries-search"
                name="countriesSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country, currency, rail..."
                className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-muted-ink"
              />
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/countries/${c.slug}`}
                className={`group flex h-full flex-col justify-between gap-4 rounded-[22px] border p-6 transition-all hover:border-indigo/50 hover:shadow-[0_20px_45px_-30px_rgba(88,80,250,0.4)] ${
                  c.status === 'Live'
                    ? 'border-indigo/35 bg-white shadow-[0_12px_30px_-24px_rgba(88,80,250,0.35)]'
                    : 'border-line bg-white/75 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <FlagIcon code={c.flag} label={c.name} className="w-10 rounded-[6px]" />
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        c.status === 'Live'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {c.status}
                    </span>
                    <span className="rounded-full bg-lavender px-3 py-1 font-mono text-[12px] font-bold text-indigo-dark">
                      {c.currency}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-muted-ink">{c.region}</span>
                  <h2 className="mt-0.5 font-heading text-[22px] font-semibold text-ink group-hover:text-indigo-dark">
                    {c.name}
                  </h2>
                  <p className="mt-1 text-[14px] text-muted-ink">
                    {c.rail} · {c.payoutMethod}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-3 text-[13px] font-semibold">
                  <span className={c.status === 'Live' ? 'text-emerald-700' : 'text-muted-ink'}>
                    {c.settlement}
                  </span>
                  <span className="inline-flex items-center gap-1 text-indigo-dark">
                    View corridor <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
