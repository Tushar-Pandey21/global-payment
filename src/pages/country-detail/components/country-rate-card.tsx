import { useState } from "react";
import AmountInput from "@/components/amount-input";
import ComparisonBars from "@/components/comparison-bars";
import PillLink from "@/components/pill-link";
import QuoteSummary from "@/components/quote-summary";
import type { Country } from "@/data/countries";
import {
  findCurrency,
  formatMoney,
  formatRate,
  getQuote,
  INR,
  parseAmount,
  pricingFor,
} from "@/lib/fx";
import { cn } from "@/lib/utils";
import type { Direction } from "../content";

interface CountryRateCardProps {
  country: Country;
  direction: Direction;
  onDirectionChange: (d: Direction) => void;
}

const defaultAmount = (
  c: Country,
  d: Direction,
) => (d === "send" ? "500000" : String(Math.round(5000 * c.perUsd)));

/** Live rate block for one corridor, in either direction. */
const CountryRateCard = (
  { country, direction, onDirectionChange }: CountryRateCardProps,
) => {
  const [amount, setAmount] = useState(() => defaultAmount(country, direction));
  const send = direction === "send";
  const local = findCurrency(country.currency);
  const from = send ? INR : local;
  const to = send ? local : INR;
  const quote = getQuote({
    amount: parseAmount(amount),
    from,
    to,
    ...pricingFor(from, to),
  });

  const switchTo = (d: Direction) => {
    if (d === direction) return;
    onDirectionChange(d);
    setAmount(defaultAmount(country, d));
  };

  const tab = (d: Direction, label: string) => (
    <button
      type="button"
      aria-pressed={direction === d}
      onClick={() => switchTo(d)}
      className={cn(
        "min-h-[46px] rounded-xl px-2 text-[14.5px] font-bold transition",
        direction === d
          ? "bg-white text-ink shadow-[0_4px_12px_rgba(21,20,43,0.10)]"
          : "text-muted-ink hover:text-ink",
      )}
    >
      {label}
    </button>
  );

  return (
    <div
      id="rate"
      className="flex w-full max-w-[600px] flex-col gap-[18px] justify-self-end rounded-[28px] border border-line bg-white p-5 shadow-[0_40px_80px_-40px_rgba(21,20,43,0.4)] sm:rounded-[32px] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-[22px] font-semibold tracking-tight sm:text-2xl">
          Live rate for {country.name}
        </h2>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-700">
          <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
          Live
        </span>
      </div>
      <div
        role="group"
        aria-label="Transfer direction"
        className="grid grid-cols-2 gap-1.5 rounded-2xl bg-lavender p-1.5"
      >
        {tab("send", `Send to ${country.name}`)}
        {tab("receive", `Receive from ${country.name}`)}
      </div>
      <AmountInput
        label={send
          ? "You send (INR)"
          : `Your customer sends (${country.currency})`}
        value={amount}
        onChange={setAmount}
        currency={from.code}
        flag={from.flag}
      />
      <QuoteSummary
        rows={[
          {
            label: "Exchange rate",
            value: `1 ${from.code} = ${formatRate(quote.rate)} ${to.code}`,
          },
          {
            label: `Our fee (${quote.feePct.toFixed(2)}%)`,
            value: formatMoney(quote.fee, from.code),
          },
          {
            label: "Typical time (estimate)",
            value: send ? country.settlement : "Same day",
          },
        ]}
        totalLabel={send ? "Recipient gets" : "You receive"}
        total={formatMoney(quote.receive, to.code)}
      />
      <div className="flex flex-col gap-3 rounded-[22px] bg-lavender p-[18px]">
        <span className="text-sm font-bold">
          Compared with others on this transfer
        </span>
        <ComparisonBars quote={quote} currency={to.code} />
      </div>
      <PillLink to="/contact" size="lg">
        {send
          ? `Send money to ${country.name}`
          : `Open a ${country.currency} collection account`}
      </PillLink>
      <p className="text-center text-[12.5px] text-muted-ink">
        Indicative rates. Live rates appear here once connected. Get a quote for
        {" "}
        {country.name}{" "}
        to see the fee, the exchange rate and the amount received.
      </p>
    </div>
  );
};

export default CountryRateCard;
