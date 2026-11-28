import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";

interface SectionHeadingProps {
  title: ReactNode;
  intro?: ReactNode;
  /** Small pill above the title naming the section. */
  kicker?: ReactNode;
  /** Use on dark (night / indigo / purple) backgrounds. */
  inverted?: boolean;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading(
  {
    title,
    intro,
    kicker,
    inverted,
    align = "left",
    className,
    as: Tag = "h2",
  }: SectionHeadingProps,
) {
  const center = align === "center";
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        center && "mx-auto items-center text-center",
        className,
      )}
    >
      {kicker && (
        <span
          className={cn(
            inverted ? "kicker-dark" : "kicker",
            center && "self-center",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full",
              inverted ? "bg-cyan" : "bg-indigo",
            )}
          />
          {kicker}
        </span>
      )}
      <Tag
        className={cn(
          "font-heading text-[clamp(30px,3.7vw,50px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance",
          inverted ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            "max-w-[60ch] text-[17px] leading-relaxed text-pretty",
            inverted ? "text-white/70" : "text-muted-ink",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
