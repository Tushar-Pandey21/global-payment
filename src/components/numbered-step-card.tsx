import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { fadeUp } from "./motion";

interface NumberedStepCardProps {
  number: number;
  title: string;
  text: string;
  icon?: ReactNode;
  /** Small pill at the bottom, e.g. a time estimate. */
  badge?: string;
  highlighted?: boolean;
  /** Card sits on a dark band. */
  dark?: boolean;
  className?: string;
}

export default function NumberedStepCard(
  { number, title, text, icon, badge, highlighted, dark, className }:
    NumberedStepCardProps,
) {
  return (
    <motion.li
      variants={fadeUp}
      className={cn(
        "relative flex flex-col gap-4 overflow-hidden rounded-[28px] p-7",
        highlighted
          ? "bg-indigo text-white"
          : dark
          ? "border border-white/10 bg-night-2 text-white"
          : "border border-line bg-white text-ink",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "font-heading text-[15px] font-semibold tabular-nums",
            highlighted ? "text-white/70" : dark ? "text-cyan" : "text-indigo",
          )}
        >
          Step {number}
        </span>
        {icon && (
          <span
            className={cn(
              "grid size-12 place-items-center rounded-2xl",
              highlighted || dark ? "bg-white/10" : "bg-indigo-tint",
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <h3 className="mt-6 font-heading text-[22px] leading-tight font-semibold tracking-[-0.02em]">
        {title}
      </h3>
      <p
        className={cn(
          "text-[15px] leading-relaxed",
          highlighted
            ? "text-white/80"
            : dark
            ? "text-white/60"
            : "text-muted-ink",
        )}
      >
        {text}
      </p>
      {badge && (
        <span
          className={cn(
            "mt-auto self-start rounded-full px-3 py-1.5 text-[12.5px] font-semibold",
            highlighted || dark
              ? "bg-white/10 text-white/85"
              : "bg-lavender text-ink-soft",
          )}
        >
          {badge}
        </span>
      )}
    </motion.li>
  );
}
