import { Building2, CheckCircle2, Landmark, Mail, MessageCircle, Upload } from 'lucide-react';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

const BUSINESS_DOCS = [
  'Certificate of Incorporation / Partnership Deed / Registration proof',
  'Company PAN card and GST registration certificate',
  'Memorandum & Articles of Association (MoA / AoA) or LLP Agreement',
  'Recent corporate bank statement (last 3–6 months)',
  'Beneficial Ownership (UBO) declaration (25%+ or controlling shareholders)',
  'PAN, Aadhaar / Passport, and address proof of Directors / Authorised Signatories',
  'Board resolution / Letter of Authority for account operation',
  'Sample commercial invoices, contracts, or export/import IEC (where applicable)',
];

const FI_DOCS = [
  'Certificate of Incorporation and constitutional documents',
  'Valid regulatory licence / authorisation from home-country regulator',
  'AML / CFT & Sanctions compliance policy and Wolfsberg questionnaire (if applicable)',
  'Board resolution and list of authorised signatories with specimen signatures',
  'Director & Ultimate Beneficial Owner (UBO) KYC and shareholding structure',
  'Latest audited financial statements (last 2 financial years)',
  'Details of target corridors, expected monthly volume, and settlement currencies',
];

export function OnboardingPage() {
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
            Onboarding Documents
          </span>
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.4vw,68px)] leading-[1.0] font-semibold tracking-[-0.04em] text-ink">
            Document checklists for KYB &amp; account opening.
          </h1>
          <p className="max-w-2xl text-[17.5px] leading-relaxed text-muted-ink">
            Submit your checklist documents for KYB review. Once approved, your settlement account
            opens in your own company name. Every payment requires supporting documents.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ActionButton href={CONTACT.emailHref} size="lg">
              <Upload className="size-4" />
              <span>Send documents to {CONTACT.email}</span>
            </ActionButton>
            <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="lg">
              <MessageCircle className="size-4 text-indigo" />
              <span>Ask on WhatsApp</span>
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[26px] border border-line bg-lavender/50 p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-indigo shadow-2xs">
                <Building2 className="size-5" />
              </span>
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wider text-indigo-dark">
                  Checklist 01
                </span>
                <h2 className="font-heading text-[22px] font-semibold text-ink">
                  For Businesses &amp; Exporters
                </h2>
              </div>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
              {BUSINESS_DOCS.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-[14.5px] text-ink-soft">
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[26px] border border-line bg-white p-7 shadow-[0_20px_50px_-35px_rgba(21,20,43,0.2)] sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-lavender text-indigo">
                <Landmark className="size-5" />
              </span>
              <div>
                <span className="text-[12px] font-bold uppercase tracking-wider text-indigo-dark">
                  Checklist 02
                </span>
                <h2 className="font-heading text-[22px] font-semibold text-ink">
                  For Regulated Financial Institutions
                </h2>
              </div>
            </div>
            <p className="mt-3 text-[13.5px] text-muted-ink">
              Onboarded on a case-by-case basis subject to partner bank and compliance approval.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {FI_DOCS.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 text-[14.5px] text-ink-soft">
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-indigo" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-lavender/65 p-7">
          <div>
            <h3 className="font-heading text-[20px] font-semibold text-ink">
              Secure document submission
            </h3>
            <p className="mt-1 text-[14.5px] text-muted-ink">
              Email your KYB pack to <strong>{CONTACT.email}</strong> or request a secure upload
              link from our onboarding desk on WhatsApp.
            </p>
          </div>
          <a
            href={CONTACT.emailHref}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-indigo-dark"
          >
            <Mail className="size-4" />
            <span>Request secure upload link</span>
          </a>
        </div>
      </section>
    </div>
  );
}
