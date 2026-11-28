import { formatMoney, type Quote } from "@/lib/fx";
import { cn } from "@/lib/utils";

interface ComparisonBarsProps {
  quote: Quote;
  currency: string;
  /** Show the explanation line under each bar. */
  detailed?: boolean;
  className?: string;
}

/** Nixafin vs a typical fintech vs a bank wire, for the same transfer. */
export default function ComparisonBars(
  { quote, currency, detailed, className }: ComparisonBarsProps,
) {
  const rows = [
    {
      name: "NixaFin",
      value: quote.receive,
      bar: "bg-indigo",
      note: `${quote.feePct.toFixed(2)}% fee, locked rate, no deductions`,
    },
    {
      name: "Typical fintech",
      value: quote.fintech,
      bar: "bg-purple",
      note: "About 1.1% fee plus 1.4% FX markup",
    },
    {
      name: "Bank wire",
      value: quote.bank,
      bar: "bg-[#9A99AE]",
      note: "Wire fee, 3.5% FX markup and correspondent charges",
    },
  ];
  const top = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul
      className={cn("flex flex-col", detailed ? "gap-5" : "gap-3", className)}
    >
      {rows.map((r) => (
        <li key={r.name} className="flex flex-col gap-2">
          <div className="flex justify-between gap-3 text-[15px]">
            <span className="font-bold">{r.name}</span>
            <span className="font-bold">
              {formatMoney(r.value, currency)}
            </span>
          </div>
          <div
            className={cn(
              "overflow-hidden rounded-full bg-[#E2E0EE]",
              detailed ? "h-3" : "h-2",
            )}
          >
            <div
              className={cn("h-full rounded-full transition-[width]", r.bar)}
              style={{
                width: `${Math.max(4, Math.round((r.value / top) * 100))}%`,
              }}
            />
          </div>
          {detailed && (
            <span className="text-[13px] text-muted-ink">{r.note}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
