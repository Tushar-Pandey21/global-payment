import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { Solution } from "@/data/solutions";
import { cn } from "@/lib/utils";

interface SolutionCardProps {
  solution: Solution;
  /** Compact row style for "works well with" lists. */
  compact?: boolean;
}

export default function SolutionCard({ solution, compact }: SolutionCardProps) {
  const { icon: Icon, tone } = solution;
  if (compact) {
    return (
      <Link
        to={`/solutions/${solution.slug}`}
        className="flex items-center gap-3.5 rounded-[22px] border border-line bg-white p-4 font-heading text-[16px] font-semibold text-ink transition-colors hover:border-ink/25"
      >
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-[14px]",
            tone.tile,
          )}
        >
          <Icon aria-hidden className={cn("size-[22px]", tone.icon)} />
        </span>
        {solution.name}
      </Link>
    );
  }
  return (
    <Link
      to={`/solutions/${solution.slug}`}
      className="group flex min-h-64 flex-col items-start gap-4 rounded-[28px] border border-line bg-white p-8 text-ink shadow-[0_24px_50px_-36px_rgba(21,20,43,0.35)] transition-[border-color,box-shadow] duration-200 hover:border-ink/25 hover:shadow-[0_30px_60px_-30px_rgba(21,20,43,0.45)]"
    >
      <span
        className={cn(
          "grid size-14 place-items-center rounded-[18px]",
          tone.tile,
        )}
      >
        <Icon
          aria-hidden
          className={cn("size-7", tone.icon)}
          strokeWidth={1.9}
        />
      </span>
      <h2 className="mt-2 font-heading text-[24px] leading-tight font-semibold tracking-[-0.025em]">
        {solution.name}
      </h2>
      <p className="text-[15.5px] leading-relaxed text-muted-ink">
        {solution.summary}
      </p>
      <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-semibold text-ink">
        Explore {solution.name}
        <ArrowRight
          aria-hidden
          className="size-[18px] text-indigo transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
