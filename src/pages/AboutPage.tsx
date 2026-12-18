import { ArrowRight, Building2, ExternalLink, MapPin, ShieldCheck, Users } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function AboutPage() {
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
            About NixaFin
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            B2B cross-border settlement built out of GIFT City.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            NixaFin connects Indian exporters, importers, SaaS businesses, and regulated financial
            institutions to global settlement rails through licensed banking and IFSCA-authorised
            partners.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ActionButton to="/contact" size="lg">
              <span>Talk to our team</span>
              <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton href={CONTACT.linkedinHref} variant="secondary" size="lg">
              <ExternalLink className="size-4 text-indigo" />
              <span>Follow on LinkedIn</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CONTACT.offices.map((office) => (
            <div
              key={office.entity}
              className="flex flex-col justify-between gap-4 rounded-[26px] border border-line bg-lavender/55 p-7 sm:p-9"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-indigo shadow-2xs">
                  <Building2 className="size-5" />
                </span>
                <div>
                  <span className="text-[12px] font-bold uppercase tracking-wider text-indigo-dark">
                    {office.city}
                  </span>
                  <h2 className="font-heading text-[21px] font-semibold text-ink">
                    {office.entity}
                  </h2>
                </div>
              </div>
              <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-muted-ink">
                <MapPin className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                <span>{office.address}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-lavender/45 py-14 sm:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-[24px] border border-line bg-white p-7">
              <Users className="size-6 text-indigo" />
              <h3 className="mt-4 font-heading text-[20px] font-semibold text-ink">
                Leadership &amp; Operations
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">
                Led by cross-border payments, treasury, and compliance operators across GIFT City
                (Gandhinagar) and Vadodara, working directly with finance teams and partner banks.
              </p>
            </div>
            <div className="rounded-[24px] border border-line bg-white p-7">
              <ShieldCheck className="size-6 text-indigo" />
              <h3 className="mt-4 font-heading text-[20px] font-semibold text-ink">
                Partner-Led Settlement
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">
                Services are provided through licensed partners, including an IFSCA-authorised
                provider and its banking partners, with full KYB and document verification.
              </p>
            </div>
            <div className="rounded-[24px] border border-line bg-white p-7">
              <MapPin className="size-6 text-indigo" />
              <h3 className="mt-4 font-heading text-[20px] font-semibold text-ink">
                GIFT City Presence
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">
                Nixafin Global Payments IFSC Private Limited operates from GIFT SEZ, Gandhinagar,
                supporting international trade corridors and institutional partners.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
