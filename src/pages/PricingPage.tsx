import { ArrowRight, Calculator, Clock, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function PricingPage() {
  return (
    <div className="bg-white text-ink">
      <section className="relative overflow-hidden border-b border-line bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div aria-hidden="true" className="hero-mesh opacity-75">
          <div className="hero-mesh__blob hero-mesh__blob--cyan" />
          <div className="hero-mesh__blob hero-mesh__blob--indigo" />
        </div>
        <HashPatternCanvas
          baseAlpha={0.055}
          density={30}
          className="[mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_0%,transparent_88%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-5 px-4 sm:px-6 lg:px-10">
          <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-indigo-dark">
            Pricing Explained
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Pricing depends on corridor and volume.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            Every quote shows your transfer fee, the all-in exchange rate, and the exact amount that
            lands before you confirm. No hidden markups.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ActionButton to="/contact" size="lg">
              <span>Request a custom quote</span>
              <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="lg">
              <MessageCircle className="size-4 text-indigo" />
              <span>Ask FX desk on WhatsApp</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[24px] border border-line bg-lavender/50 p-7">
            <Calculator className="size-6 text-indigo" />
            <h2 className="mt-4 font-heading text-[21px] font-semibold text-ink">
              How quotes work
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">
              Each quote breaks down three numbers upfront: the corridor fee, the all-in quoted FX
              rate, and the final amount that lands in the recipient currency.
            </p>
          </div>

          <div className="rounded-[24px] border border-line bg-lavender/50 p-7">
            <Clock className="size-6 text-indigo" />
            <h2 className="mt-4 font-heading text-[21px] font-semibold text-ink">
              Indicative minimums &amp; cut-offs
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">
              For the Multi-Currency Settlement Account, the indicative minimum per conversion is{' '}
              <strong>USD 100,000</strong>. Daily conversion cut-off is <strong>1:30 PM IST</strong>{' '}
              with indicative INR credit at <strong>3:30 PM IST</strong> (T+0* on cleared funds with
              complete documents).
            </p>
          </div>

          <div className="rounded-[24px] border border-line bg-lavender/50 p-7">
            <ArrowRight className="size-6 text-indigo" />
            <h2 className="mt-4 font-heading text-[21px] font-semibold text-ink">
              Corridor &amp; volume tiers
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">
              Final pricing depends on your currency pair, settlement direction, and monthly
              volume. High-volume exporters and institutions receive tailored wholesale quotes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
