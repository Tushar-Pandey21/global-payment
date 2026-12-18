import { ArrowRight, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function RegulatoryPage() {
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
            Regulatory Status
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Provided through licensed partners, with compliance first.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            NixaFin services are provided through licensed partners, including an IFSCA-authorised
            provider and its banking partners. We are not a bank and do not accept retail deposits.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              Icon: Landmark,
              title: 'IFSCA-Authorised Partner Rails',
              body: 'Multi-currency settlement accounts and cross-border conversions are facilitated through an IFSCA-authorised provider and its banking partners.',
            },
            {
              Icon: ShieldCheck,
              title: 'FIU-IND & AML Controls',
              body: 'Every business undergoes KYB verification, beneficial ownership checks, and ongoing sanctions and transaction monitoring aligned with Indian AML requirements.',
            },
            {
              Icon: FileCheck2,
              title: 'Document-Backed Transactions',
              body: 'Every payment requires supporting trade, invoice, or service documentation. Records are maintained for statutory retention periods.',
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-white p-7">
          <div>
            <h3 className="font-heading text-[20px] font-semibold text-ink">
              Need compliance or onboarding details?
            </h3>
            <p className="mt-1 text-[14.5px] text-muted-ink">
              Review our KYB checklists or reach our compliance &amp; grievance desk directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton to="/onboarding" variant="primary">
              <span>Onboarding documents</span>
              <ArrowRight className="size-4" />
            </ActionButton>
            <ActionButton to="/grievance" variant="secondary">
              <span>Grievance contact</span>
            </ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}
