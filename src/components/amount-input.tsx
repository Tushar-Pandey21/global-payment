import { useId } from "react";
import Flag from "./flag";

interface AmountInputProps {
  label: string;
  value: string;
  currency: string;
  flag?: string;
  onChange: (value: string) => void;
}

/** Large amount field with the currency on the right. */
export default function AmountInput(
  { label, value, currency, flag, onChange }: AmountInputProps,
) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-bold text-ink-soft">
        {label}
      </label>
      <div className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-field bg-white px-[18px] focus-within:border-indigo focus-within:ring-3 focus-within:ring-indigo/20">
        <input
          id={id}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.,]/g, ""))}
          className="min-w-0 flex-1 bg-transparent font-heading text-[28px] font-semibold tracking-[-0.02em] text-ink outline-none focus-visible:outline-none"
        />
        <span className="inline-flex items-center gap-2 text-[15px] font-bold text-indigo-dark">
          {flag && <Flag code={flag} className="w-6 rounded-[4px]" />}
          {currency}
        </span>
      </div>
    </div>
  );
}
