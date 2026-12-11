import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  COUNTRIES,
  INDIA_ENTITY,
  REGION_PRICING,
  getCorridorEntity,
  getCountryBySlug,
} from '../data/countries';
import { CONTACT } from '../data/content';
import { calculateQuote, formatCurrency, formatRate, parseAmount } from '../lib/fx';
import { ActionButton, CornerFrame } from '../components/ui/ChamferFrame';
import { FlagIcon } from '../components/ui/FlagIcon';

export function CountryDetailPage() {
  const { slug } = useParams();
  const country = getCountryBySlug(slug);
  const [direction, setDirection] = useState<'send' | 'receive'>('send');
  const [amountRaw, setAmountRaw] = useState('500000');

  const isSend = direction === 'send';
  const targetEntity = useMemo(
    () => (country ? getCorridorEntity(country.flag, 'ae') : INDIA_ENTITY),
    [country]
  );

  if (!country) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-heading text-4xl font-semibold text-ink">Country not found</h1>
        <p className="mt-3 text-muted-ink">
          Browse our 30 supported countries or ask our team about a custom corridor.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <ActionButton to="/countries" variant="primary">
            All countries
          </ActionButton>
          <ActionButton to="/contact" variant="secondary">
            Contact us
          </ActionButton>
        </div>
      </div>
    );
  }

  const from = isSend ? INDIA_ENTITY : targetEntity;
  const to = isSend ? targetEntity : INDIA_ENTITY;
  const quote = calculateQuote(parseAmount(amountRaw), from, to);
  const pricing = REGION_PRICING[country.region];

  const switchDirection = (next: 'send' | 'receive') => {
    if (next === direction) return;
    setDirection(next);
    setAmountRaw(next === 'send' ? '500000' : String(Math.round(5000 * country.perUsd)));
  };

  const fees = [
    {
      label: 'Transfer fee',
      send: `${pricing.sendFee.toFixed(2)}% of amount`,
      receive: `${pricing.receiveFee.toFixed(2)}% of amount`,
    },
    {
      label: 'FX margin over mid-market',
      send: `${pricing.margin.toFixed(2)}%`,
      receive: `${pricing.margin.toFixed(2)}%`,
    },
    {
      label: 'Minimum fee',
      send: 'INR 421 (about $5)',
      receive: `${country.currency} equivalent of $5`,
    },
    { label: 'Intermediary charges', send: 'None', receive: 'None' },
    {
      label: 'Settlement time',
      send: `${country.settlement} via ${country.rail}`,
      receive: 'Same day to your INR account',
    },
    {
      label: 'Limit per transfer',
      send: `Up to ${pricing.limit}`,
      receive: 'No upper limit for export receipts',
    },
  ];

  const siblingCountries = COUNTRIES.filter(
    (c) => c.region === country.region && c.slug !== country.slug
  );

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13.5px] font-semibold">
          <Link to="/countries" className="text-indigo-dark hover:underline">
            Countries
          </Link>
          <span className="text-muted-ink">/</span>
          <span className="text-muted-ink">{country.region}</span>
          <span className="text-muted-ink">/</span>
          <span className="text-ink">{country.name}</span>
        </nav>
      </div>

      {/* Hero + Calculator */}
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        <div className="flex flex-col gap-6 lg:pt-4">
          <FlagIcon
            code={country.flag}
            label={country.name}
            className="w-24 rounded-[14px] shadow-md"
          />
          <h1 className="font-heading text-[clamp(38px,5vw,66px)] leading-[1.03] font-semibold tracking-[-0.04em] text-ink">
            {isSend ? `Send money to ${country.name}` : `Receive payments from ${country.name}`}
          </h1>
          <p className="max-w-xl text-[18px] leading-relaxed text-ink-soft">
            {isSend
              ? `Pay people and businesses in ${country.name} in ${country.currencyName}, over ${country.rail}. See your quote before you confirm.`
              : `Collect from customers in ${country.name} with local ${country.currency} account details, then convert to INR at a locked rate with an e-FIRA for every receipt.`}
          </p>

          <dl className="grid grid-cols-2 gap-3">
            {[
              { label: 'Currency', value: `${country.currencyName} (${country.currency})` },
              { label: 'Payout rail', value: country.rail },
              { label: 'Typical time', value: country.settlement },
              { label: 'Receive into', value: country.payoutMethod },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-lavender/70 px-4 py-3.5">
                <dt className="text-[12px] font-bold text-muted-ink">{item.label}</dt>
                <dd className="mt-1 font-semibold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            <ActionButton to="/contact" size="lg">
              <span>Get a quote</span>
              <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="lg">
              <MessageCircle className="size-4.5 text-indigo" />
              <span>WhatsApp our FX desk</span>
            </ActionButton>
          </div>
        </div>

        {/* Corridor Card */}
        <div className="group relative rounded-[28px] bg-white p-6 shadow-[0_32px_70px_-38px_rgba(21,20,43,0.3)] sm:p-8">
          <CornerFrame />
          <div className="relative z-10 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-[22px] font-semibold text-ink">
                Live rate for {country.name}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-emerald-700">
                <span className="size-2 rounded-full bg-emerald-500" /> Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-lavender p-1.5">
              <button
                type="button"
                onClick={() => switchDirection('send')}
                className={`h-11 rounded-xl text-[14px] font-bold transition-all ${
                  isSend ? 'bg-white text-ink shadow-xs' : 'text-muted-ink hover:text-ink'
                }`}
              >
                Send to {country.name}
              </button>
              <button
                type="button"
                onClick={() => switchDirection('receive')}
                className={`h-11 rounded-xl text-[14px] font-bold transition-all ${
                  !isSend ? 'bg-white text-ink shadow-xs' : 'text-muted-ink hover:text-ink'
                }`}
              >
                Receive from {country.name}
              </button>
            </div>

            <div className="flex flex-col gap-1.5 rounded-2xl border border-field bg-white px-4 py-3 focus-within:border-indigo">
              <span className="text-[12px] font-bold text-muted-ink">
                {isSend ? 'You send (INR)' : `Your customer sends (${country.currency})`}
              </span>
              <div className="flex items-center justify-between gap-2">
                <input
                  id="country-quote-amount"
                  name="quoteAmount"
                  aria-label="Transfer amount"
                  inputMode="decimal"
                  value={amountRaw}
                  onChange={(e) => setAmountRaw(e.target.value.replace(/[^0-9.,]/g, ''))}
                  className="min-w-0 flex-1 bg-transparent font-heading text-[28px] font-semibold text-ink outline-none"
                />
                <span className="inline-flex items-center gap-2 text-[14px] font-bold text-indigo-dark">
                  <FlagIcon code={from.flag} className="w-5 rounded-[3px]" />
                  {from.currency}
                </span>
              </div>
            </div>

            <dl className="divide-y divide-line border-t border-line text-[14.5px]">
              <div className="flex justify-between py-3">
                <dt className="text-ink-soft">Exchange rate</dt>
                <dd className="font-mono font-bold text-ink">
                  1 {from.currency} = {formatRate(quote.rate)} {to.currency}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-ink-soft">Our fee ({quote.feePct.toFixed(2)}%)</dt>
                <dd className="font-mono font-bold text-ink">
                  {formatCurrency(quote.fee, from.currency)}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-ink-soft">Typical time</dt>
                <dd className="font-bold text-emerald-700">
                  {isSend ? country.settlement : 'Same day'}
                </dd>
              </div>
              <div className="flex items-baseline justify-between pt-4">
                <dt className="font-bold text-ink">
                  {isSend ? 'Recipient gets' : 'You receive'}
                </dt>
                <dd className="font-heading text-[28px] font-semibold tracking-tight text-indigo-dark">
                  {formatCurrency(quote.receive, to.currency)}
                </dd>
              </div>
            </dl>

            <ActionButton to="/contact" size="lg" className="w-full">
              {isSend
                ? `Send money to ${country.name}`
                : `Open a ${country.currency} collection account`}
            </ActionButton>
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="bg-lavender/65 py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:px-10">
          <div>
            <h2 className="font-heading text-[34px] font-semibold tracking-tight text-ink">
              Your cost
            </h2>
            <p className="mt-2 text-[16px] text-muted-ink">
              Get a quote for {country.name} to see the fee, the exchange rate and the amount
              received.
            </p>
          </div>
          <div className="overflow-x-auto rounded-[24px] border border-line bg-white">
            <table className="w-full min-w-[500px] border-collapse text-[15px]">
              <thead>
                <tr className="text-left text-[13px] text-muted-ink">
                  <th className="px-6 py-4 font-bold">Fee</th>
                  <th className="px-6 py-4 font-bold">Sending to {country.name}</th>
                  <th className="px-6 py-4 font-bold">Receiving from {country.name}</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f) => (
                  <tr key={f.label} className="border-t border-line">
                    <th className="px-6 py-4 text-left font-bold text-ink">{f.label}</th>
                    <td className="px-6 py-4 text-ink-soft">{f.send}</td>
                    <td className="px-6 py-4 text-ink-soft">{f.receive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Documents + More in Region */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="rounded-[24px] border border-line bg-white p-7 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold text-ink">
            Documents for this corridor
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-[15px] text-ink-soft sm:grid-cols-2">
            {(isSend
              ? [
                  'Invoice, contract or proforma for the payment',
                  `Recipient’s ${country.payoutMethod.toLowerCase()} and full name`,
                  'Purpose of payment code (for example S0802 for software services)',
                  'Form A2 declaration, generated for you in the dashboard',
                ]
              : [
                  `Export invoice or service agreement with the ${country.name} customer`,
                  'Shipping bill for goods exports',
                  'Your Indian bank account for INR settlement',
                  'Business KYC completed once on NixaFin',
                ]
            ).map((doc) => (
              <li key={doc} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        {siblingCountries.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-2xl font-semibold text-ink">
              More countries in {country.region}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {siblingCountries.map((s) => (
                <Link
                  key={s.slug}
                  to={`/countries/${s.slug}`}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line bg-white pr-4 pl-3 font-semibold text-ink transition-colors hover:border-indigo"
                >
                  <FlagIcon code={s.flag} className="w-7 rounded-[4px]" />
                  <span>{s.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
