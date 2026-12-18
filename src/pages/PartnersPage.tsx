import { ArrowRight, Building2, Globe2, Handshake, Mail } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function PartnersPage() {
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
            Partner Programme
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Partner with NixaFin across India &amp; global corridors.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            Built for exchange houses, payment companies (PSPs), and banks looking to refer B2B
            clients or access compliant cross-border settlement rails.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ActionButton to="/contact" size="lg">
              <span>Apply to partner</span>
              <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton href={CONTACT.emailHref} variant="secondary" size="lg">
              <Mail className="size-4 text-indigo" />
              <span>{CONTACT.email}</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              Icon: Handshake,
              title: 'Client Referral Partners',
              body: 'Introduce Indian exporters, importers, or global B2B firms needing multi-currency settlement accounts and transparent all-in FX quotes.',
            },
            {
              Icon: Globe2,
              title: 'Exchange Houses & PSPs',
              body: 'Expand INR collection and payout reach as well as 10+ live settlement currencies through our licensed partner network.',
            },
            {
              Icon: Building2,
              title: 'Banks & Regulated Institutions',
              body: 'Institutional onboarding on a case-by-case basis with full KYB, AML, and supporting trade documentation workflows (API access on request).',
            },
          ].map(({ Icon, title, body }) => (
            <div key={title} className="rounded-[24px] border border-line bg-lavender/50 p-7">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-indigo shadow-2xs">
                <Icon className="size-5" />
              </span>
              <h2 className="mt-5 font-heading text-[21px] font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
