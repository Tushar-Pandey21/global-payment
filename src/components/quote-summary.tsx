interface QuoteSummaryProps {
  rows: { label: string; value: string }[];
  totalLabel: string;
  total: string;
}

/** The rate / fee / settlement list and the highlighted amount received. */
export default function QuoteSummary(
  { rows, totalLabel, total }: QuoteSummaryProps,
) {
  return (
    <dl className="flex flex-col border-t border-line">
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex justify-between gap-3 border-b border-line py-3 text-[15px]"
        >
          <dt className="text-ink-soft">{r.label}</dt>
          <dd className="text-right font-bold">{r.value}</dd>
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-3 pt-4">
        <dt className="font-bold">{totalLabel}</dt>
        <dd className="text-right font-heading text-[clamp(22px,6vw,30px)] whitespace-nowrap font-semibold tracking-[-0.03em] text-indigo-dark">
          {total}
        </dd>
      </div>
    </dl>
  );
}
