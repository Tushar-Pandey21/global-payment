import { ArrowRight, FileText, Lock, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function CaseStudiesPage() {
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
            Case Studies
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Verified client deployments, shared with permission.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            We only publish case studies with explicit client sign-off. Reach out to our team to
            request corridor references relevant to your industry.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="rounded-[28px] border border-line bg-lavender/55 p-8 sm:p-12">
          <div className="flex max-w-2xl flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-indigo-dark">
              <Lock className="size-3.5" />
              Signed-off clients only
            </span>
            <h2 className="font-heading text-[28px] font-semibold tracking-tight text-ink">
              Request corridor references for your sector
            </h2>
            <p className="text-[15.5px] leading-relaxed text-muted-ink">
              Our GIFT City desk can share anonymised flow walkthroughs or signed-off client
              references for exporters, SaaS companies, trading houses, and regulated financial
              institutions during onboarding.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <ActionButton to="/contact">
                <FileText className="size-4" />
                <span>Request references</span>
                <ArrowRight className="size-4" />
              </ActionButton>
              <ActionButton href={CONTACT.whatsappHref} variant="secondary">
                <MessageCircle className="size-4 text-indigo" />
                <span>Ask on WhatsApp</span>
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
