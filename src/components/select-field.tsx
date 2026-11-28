import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectFieldProps {
  label: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  options: { value: string; label: string }[];
  onChange?: (value: string) => void;
  className?: string;
}

export default function SelectField(
  { label, value, defaultValue, name, options, onChange, className }:
    SelectFieldProps,
) {
  const id = useId();
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[13px] font-bold text-ink-soft">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => onChange?.(e.target.value)}
          className="min-h-[50px] w-full appearance-none rounded-2xl border border-field bg-white pr-9 pl-3.5 font-bold text-ink focus:border-indigo focus:ring-3 focus:ring-indigo/20 focus:outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ink-soft"
        />
      </div>
    </div>
  );
}
