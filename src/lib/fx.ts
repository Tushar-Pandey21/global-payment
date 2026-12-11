import { CorridorEntity, REGION_PRICING } from '../data/countries';

const ZERO_DECIMAL = new Set(['JPY', 'VND', 'IDR', 'UGX', 'TZS', 'COP', 'CLP']);

export function formatCurrency(amount: number, currency: string): string {
  const digits = ZERO_DECIMAL.has(currency) ? 0 : 2;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  return `${currency} ${amount.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function formatRate(rate: number): string {
  return rate < 1 ? rate.toFixed(5) : rate.toFixed(4);
}

export function parseAmount(raw: string): number {
  const num = Number.parseFloat(raw.replace(/,/g, ''));
  return Number.isFinite(num) ? num : 0;
}

export function formatEditableAmount(raw: string, currency: string): string {
  const stripped = raw.replace(/[^0-9.]/g, '');
  if (!stripped) return '';
  const dotIdx = stripped.indexOf('.');
  const intRaw = dotIdx === -1 ? stripped : stripped.slice(0, dotIdx);
  const decRaw =
    dotIdx === -1 ? null : stripped.slice(dotIdx + 1).replace(/\./g, '').slice(0, 2);

  const intNum = intRaw ? Number(intRaw) : 0;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const formattedInt = intRaw ? intNum.toLocaleString(locale) : '0';

  return decRaw !== null ? `${formattedInt}.${decRaw}` : formattedInt;
}

export function getCorridorPricing(from: CorridorEntity, to: CorridorEntity) {
  const fromIsInr = from.currency === 'INR';
  const target = fromIsInr ? to.country : from.country;
  if (!target) {
    return { feePct: 0.45, marginPct: 0.3 };
  }
  const p = REGION_PRICING[target.region];
  return {
    feePct: fromIsInr ? p.sendFee : p.receiveFee,
    marginPct: p.margin,
  };
}

export interface QuoteBreakdown {
  rate: number;
  midRate: number;
  fee: number;
  feePct: number;
  marginPct: number;
  receive: number;
  fintech: number;
  bank: number;
  savingsVsBank: number;
}

export function calculateQuote(
  amount: number,
  from: CorridorEntity,
  to: CorridorEntity
): QuoteBreakdown {
  const { feePct, marginPct } = getCorridorPricing(from, to);
  const midRate = to.perUsd / from.perUsd;
  const rate = midRate * (1 - marginPct / 100);
  const fee = amount > 0 ? Math.max((amount * feePct) / 100, 5 * from.perUsd) : 0;
  const receive = Math.max(amount - fee, 0) * rate;
  const fintech = Math.max(amount * 0.989 * midRate * 0.986, 0);
  const bank = Math.max((amount - 25 * from.perUsd) * midRate * 0.965 - 20 * to.perUsd, 0);
  const savingsVsBank = Math.max(0, receive - bank);

  return {
    rate,
    midRate,
    fee,
    feePct,
    marginPct,
    receive,
    fintech,
    bank,
    savingsVsBank,
  };
}
