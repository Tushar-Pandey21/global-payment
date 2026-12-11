import { Link } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe2,
  Landmark,
  Wallet,
} from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';
import { ActionButton } from '../components/ui/ChamferFrame';

const ICONS = [Wallet, ArrowDownLeft, ArrowUpRight, Building2, Landmark];

export function SolutionsPage() {
  return (
    <div>
      <section className="bg-lavender/70 pt-12 pb-36 sm:pt-16 sm:pb-44">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 sm:px-6 lg:px-10">
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.6vw,74px)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink">
            One way to pay and get paid across borders.
          </h1>
          <p className="max-w-2xl text-[18px] leading-relaxed text-muted-ink">
            Pay suppliers, contractors and staff abroad. Collect from customers overseas. Get help
            with onboarding documents and a quote before every transfer.
          </p>
        </div>
      </section>

      <section className="relative -mt-24 pb-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {SOLUTIONS.map((sol, idx) => {
            const Icon = ICONS[idx] ?? Globe2;
            return (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                className="group relative flex min-h-64 flex-col items-start gap-4 rounded-[26px] border border-line bg-white p-8 shadow-[0_24px_50px_-36px_rgba(21,20,43,0.35)] transition-all hover:border-indigo/30 hover:shadow-[0_30px_60px_-30px_rgba(21,20,43,0.45)]"
              >
                <span
                  className={`relative z-10 grid size-14 place-items-center rounded-[18px] ${sol.tone.tile} ${sol.tone.icon}`}
                >
                  <Icon className="size-7" />
                </span>
                <h2 className="relative z-10 mt-1 font-heading text-[24px] font-semibold tracking-tight text-ink">
                  {sol.name}
                </h2>
                <p className="relative z-10 text-[15.5px] leading-relaxed text-muted-ink">
                  {sol.summary}
                </p>
                <span className="relative z-10 mt-auto inline-flex items-center gap-2 pt-2 text-[14.5px] font-semibold text-indigo-dark">
                  Explore {sol.name}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}

          <div className="flex min-h-64 flex-col justify-between gap-5 rounded-[26px] border border-line bg-lavender p-8 text-ink">
            <h2 className="font-heading text-[28px] leading-tight font-semibold tracking-[-0.03em]">
              Not sure which one you need?
            </h2>
            <ActionButton to="/contact" variant="primary" className="self-start">
              Talk to our team
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
