import { cn } from "@/lib/utils";

interface FlagProps {
  /** ISO code matching a file in /public/flags. */
  code: string;
  /** Country name for the alt text. Omit when the flag sits next to the name. */
  label?: string;
  className?: string;
}

export default function Flag({ code, label, className }: FlagProps) {
  return (
    <img
      src={`/flags/${code}.svg`}
      alt={label ? `Flag of ${label}` : ""}
      width={56}
      height={42}
      loading="lazy"
      className={cn(
        "aspect-[4/3] w-14 shrink-0 rounded-lg object-cover ring-1 ring-ink/10",
        className,
      )}
    />
  );
}
