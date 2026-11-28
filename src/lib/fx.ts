import { countries, type Country, regionPricing } from "@/data/countries";

/** Demo INR rate: rupees per 1 USD. */
export const INR_PER_USD = 84.2;

export interface CurrencyOption {
  code: string;
  label: string;
  flag: string;
  perUsd: number;
  settlement: string;
  country?: Country;
}

export const INR: CurrencyOption = {
  code: "INR",
  label: "India (INR)",
  flag: "in",
  perUsd: INR_PER_USD,
  settlement: "Under 2 hours",
};

/** Every currency the calculator offers: INR plus each supported corridor. */
export const currencyOptions: CurrencyOption[] = [
  INR,
  ...countries.map((c) => ({
    code: c.currency,
    label: `${c.name} (${c.currency})`,
    flag: c.flag,
    perUsd: c.perUsd,
    settlement: c.settlement,
    country: c,
  })),
];

export const findCurrency = (code: string) =>
  currencyOptions.find((c) => c.code === code) ?? INR;

const ZERO_DECIMALS = new Set([
  "JPY",
  "VND",
  "IDR",
  "UGX",
  "TZS",
  "COP",
  "CLP",
]);

export function formatMoney(value: number, code: string) {
  const digits = ZERO_DECIMALS.has(code) ? 0 : 2;
  const locale = code === "INR" ? "en-IN" : "en-US";
  return `${code} ${
    value.toLocaleString(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })
  }`;
}

export function formatRate(rate: number) {
  return rate < 1 ? rate.toFixed(5) : rate.toFixed(4);
}

/** Parse what someone typed in an amount field ("5,00,000" → 500000). */
export function parseAmount(raw: string) {
  return Number.parseFloat(raw.replace(/,/g, "")) || 0;
}

export interface Quote {
  /** Rate after our FX margin. */
  rate: number;
  fee: number;
  feePct: number;
  receive: number;
  /** What a typical fintech would deliver. */
  fintech: number;
  /** What a traditional bank wire would deliver. */
  bank: number;
}

interface QuoteInput {
  amount: number;
  from: CurrencyOption;
  to: CurrencyOption;
  feePct: number;
  marginPct: number;
}

/** Demo pricing model. Swap for the live pricing API when it is ready. */
export function getQuote(
  { amount, from, to, feePct, marginPct }: QuoteInput,
): Quote {
  const mid = to.perUsd / from.perUsd;
  const rate = mid * (1 - marginPct / 100);
  const fee = amount > 0
    ? Math.max((amount * feePct) / 100, 5 * from.perUsd)
    : 0;
  const receive = Math.max(amount - fee, 0) * rate;
  const fintech = Math.max(amount * 0.989 * mid * 0.986, 0);
  const bank = Math.max(
    (amount - 25 * from.perUsd) * mid * 0.965 - 20 * to.perUsd,
    0,
  );
  return { rate, fee, feePct, receive, fintech, bank };
}

/** Fee and margin for a pair, based on the non-INR side's region. */
export function pricingFor(from: CurrencyOption, to: CurrencyOption) {
  const sending = from.code === "INR";
  const foreign = sending ? to.country : from.country;
  if (!foreign) return { feePct: 0.45, marginPct: 0.3 };
  const p = regionPricing[foreign.region];
  return { feePct: sending ? p.sendFee : p.receiveFee, marginPct: p.margin };
}
