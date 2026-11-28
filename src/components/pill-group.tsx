import { cn } from "@/lib/utils";

interface PillGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Segmented toggle where one option is selected (region filters etc.). */
export default function PillGroup<T extends string>(
  { label, options, value, onChange, className }: PillGroupProps<T>,
) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex flex-wrap gap-1 rounded-[26px] bg-lavender p-1",
        className,
      )}
    >
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              "min-h-11 rounded-full px-4 text-[14px] font-semibold transition-colors",
              active
                ? "bg-ink text-white"
                : "text-ink-soft hover:bg-white hover:text-ink",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
