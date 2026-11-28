import { Link } from "react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Country } from "@/data/countries";
import Flag from "./flag";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      to={`/countries/${country.slug}`}
      className="group flex items-center gap-4 rounded-[22px] border border-line bg-white p-4 text-ink transition-[border-color,box-shadow] duration-200 hover:border-ink/25 hover:shadow-[0_18px_40px_-24px_rgba(21,20,43,0.45)] sm:p-5"
    >
      <Flag code={country.flag} className="w-12 rounded-[10px]" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <strong className="font-heading text-[17px] leading-tight font-semibold tracking-[-0.01em]">
            {country.name}
          </strong>
          <span className="rounded-full bg-indigo-tint px-2 py-0.5 text-[11.5px] font-bold text-indigo-dark">
            {country.currency}
          </span>
        </span>
        <span className="truncate text-[13.5px] text-muted-ink">
          {country.rail}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-soft">
          <Clock
            aria-hidden
            className="size-3.5 text-indigo"
            strokeWidth={2.4}
          />
          Typically {country.settlement.toLowerCase()}
        </span>
      </span>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full bg-lavender text-ink transition-colors group-hover:bg-indigo group-hover:text-white"
      >
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
