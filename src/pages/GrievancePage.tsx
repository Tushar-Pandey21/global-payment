import { Clock, Mail, MapPin, ShieldAlert } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function GrievancePage() {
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
            Complaints &amp; Grievance Redressal
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Grievance contact &amp; escalation timelines.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            If you have a concern regarding a payment, quote, onboarding review, or service
            experience, please reach our designated Grievance Officer directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[26px] border border-line bg-lavender/55 p-7 sm:p-9">
            <ShieldAlert className="size-6 text-indigo" />
            <h2 className="mt-4 font-heading text-[22px] font-semibold text-ink">
              {CONTACT.grievance.officer}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-ink">
              Dedicated point of contact for transaction escalations, settlement queries, and
              regulatory complaints.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-[15px]">
              <a
                href={CONTACT.grievance.emailHref}
                className="inline-flex items-center gap-2.5 font-semibold text-indigo-dark hover:underline"
              >
                <Mail className="size-4.5" />
                <span>{CONTACT.grievance.email}</span>
              </a>
              <p className="flex items-start gap-2.5 text-[14px] text-muted-ink">
                <MapPin className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                <span>
                  {CONTACT.offices[0].entity}, {CONTACT.offices[0].address}
                </span>
              </p>
            </div>
            <div className="mt-6">
              <ActionButton href={CONTACT.grievance.emailHref}>
                <Mail className="size-4" />
                <span>Email Grievance Officer</span>
              </ActionButton>
            </div>
          </div>

          <div className="rounded-[26px] border border-line bg-white p-7 sm:p-9">
            <Clock className="size-6 text-indigo" />
            <h2 className="mt-4 font-heading text-[22px] font-semibold text-ink">
              Response &amp; resolution timelines
            </h2>
            <dl className="mt-5 flex flex-col gap-4 border-t border-line pt-5">
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-wider text-muted-ink">
                  Acknowledgement
                </dt>
                <dd className="mt-1 font-heading text-[18px] font-semibold text-ink">
                  {CONTACT.grievance.acknowledgement}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-wider text-muted-ink">
                  Final resolution
                </dt>
                <dd className="mt-1 font-heading text-[18px] font-semibold text-ink">
                  {CONTACT.grievance.resolution}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold uppercase tracking-wider text-muted-ink">
                  What to include
                </dt>
                <dd className="mt-1 text-[14.5px] leading-relaxed text-muted-ink">
                  Include your registered company name, transaction or quote reference, date, and a
                  brief summary so our compliance desk can investigate immediately.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
