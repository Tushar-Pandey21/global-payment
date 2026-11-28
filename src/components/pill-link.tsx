import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-indigo text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_24px_-10px_rgba(88,80,250,0.8)] hover:bg-indigo-dark",
  outline: "border border-field bg-white text-ink hover:border-ink",
  white: "bg-white text-ink hover:bg-lavender",
  dark: "bg-indigo-dark text-white hover:bg-indigo",
  ghost: "border border-white/20 bg-white/5 text-white hover:bg-white/12",
} as const;

const sizes = {
  sm: "min-h-11 px-5 text-[14.5px] gap-2",
  md: "min-h-12 px-6 text-[15.5px] gap-2.5",
  lg: "min-h-14 px-7 text-base gap-3",
  xl: "min-h-15 px-8 text-[17px] gap-3",
} as const;

interface PillLinkProps {
  /** Internal route. */
  to?: string;
  /** External URL (WhatsApp, mailto, tel). */
  href?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

/** Rounded call-to-action link used for every button-looking link on the site. */
export default function PillLink({
  to,
  href,
  variant = "primary",
  size = "md",
  arrow,
  className,
  children,
}: PillLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-semibold text-center no-underline transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97]",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-[1.1em]" strokeWidth={2.2} />
      )}
    </>
  );
  if (to) return <Link to={to} className={classes}>{content}</Link>;
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
