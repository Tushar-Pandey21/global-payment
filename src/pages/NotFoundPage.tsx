import { ArrowRight } from 'lucide-react';
import { ActionButton } from '../components/ui/ChamferFrame';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-28 text-center">
      <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-indigo-dark">
        404 · Page not found
      </span>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-ink">
        This page doesn’t exist.
      </h1>
      <p className="mt-3 text-[16px] text-muted-ink">
        Explore our live currencies, B2B settlement solutions, or contact our team.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ActionButton to="/" variant="primary">
          <span>Go to homepage</span>
          <ArrowRight className="size-4" />
        </ActionButton>
        <ActionButton to="/countries" variant="secondary">
          <span>Currencies and corridors</span>
        </ActionButton>
      </div>
    </div>
  );
}
