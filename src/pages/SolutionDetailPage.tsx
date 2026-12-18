import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Copy,
  Download,
  Globe2,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SOLUTIONS, getSolutionBySlug } from '../data/solutions';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';
import { EWalletPocket3D } from '../components/solutions/EWalletPocket3D';
import { PayinMachine3D } from '../components/solutions/PayinMachine3D';
import { PayoutEnvelope3D } from '../components/solutions/PayoutEnvelope3D';
import { VirtualAccount3D } from '../components/solutions/VirtualAccount3D';
import { NamedSwiftCard3D } from '../components/solutions/NamedSwiftCard3D';
import { SolutionCapabilitiesBento } from '../components/solutions/SolutionCapabilitiesBento';
import { SolutionHeroThumb } from '../components/solutions/SolutionHeroThumb';

const EASE = [0.16, 1, 0.3, 1] as const;
const USE_CASE_ICONS = [Building2, Globe2, Briefcase, Layers] as const;

export function SolutionDetailPage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-heading text-4xl font-semibold text-ink">Solution not found</h1>
        <div className="mt-6 flex justify-center gap-3">
          <ActionButton to="/solutions">All solutions</ActionButton>
        </div>
      </div>
    );
  }

  const worksWith = SOLUTIONS.filter((s) => s.slug !== solution.slug);

  const copyApi = () => {
    navigator.clipboard?.writeText(solution.apiSnippet.code).catch(() => { });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="bg-white text-ink">
      {/* S1: Product Hero */}
      <section className="relative overflow-hidden border-b border-line bg-white pt-4 pb-16 sm:pt-6 sm:pb-20">
        <div aria-hidden="true" className="hero-mesh opacity-75">
          <div className="hero-mesh__blob hero-mesh__blob--cyan" />
          <div className="hero-mesh__blob hero-mesh__blob--indigo" />
        </div>
        <HashPatternCanvas
          baseAlpha={0.055}
          density={30}
          className="[mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_0%,transparent_88%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-[13.5px] font-semibold sm:mb-6"
          >
            <Link to="/solutions" className="text-indigo-dark hover:underline">
              Solutions
            </Link>
            <span className="text-muted-ink">/</span>
            <span className="text-ink">{solution.name}</span>
          </nav>

          <div className="flex flex-col items-center gap-4 text-center sm:gap-5">
            {/* Top Centered Interactive 3D Showcase */}
            {solution.slug === 'e-wallets' ? (
              <motion.div
                key="e-wallets-3d-showcase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto w-full min-w-0 max-w-[440px] sm:max-w-[470px]"
              >
                <EWalletPocket3D />
              </motion.div>
            ) : solution.slug === 'payin' ? (
              <motion.div
                key="payin-3d-showcase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto w-full min-w-0 max-w-[460px] sm:max-w-[500px]"
              >
                <PayinMachine3D />
              </motion.div>
            ) : solution.slug === 'payout' ? (
              <motion.div
                key="payout-3d-showcase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto w-full min-w-0 max-w-[440px] sm:max-w-[470px]"
              >
                <PayoutEnvelope3D />
              </motion.div>
            ) : solution.slug === 'virtual-account' ? (
              <motion.div
                key="virtual-account-3d-showcase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto w-full min-w-0 max-w-[460px] sm:max-w-[500px]"
              >
                <VirtualAccount3D />
              </motion.div>
            ) : solution.slug === 'named-usd-swift' ? (
              <motion.div
                key="named-usd-swift-3d-showcase"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto w-full min-w-0 max-w-[460px] sm:max-w-[500px]"
              >
                <NamedSwiftCard3D />
              </motion.div>
            ) : (
              <motion.div
                key={`${solution.slug}-preview`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mx-auto flex w-full max-w-[480px] flex-col gap-3.5 rounded-[28px] border border-line bg-white/95 p-7 text-left shadow-[0_32px_70px_-38px_rgba(21,20,43,0.34)] backdrop-blur-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-heading text-[19px] text-ink">
                    {solution.preview.title}
                  </strong>
                  <span className="rounded-full bg-indigo-tint px-3 py-1 text-[12.5px] font-bold text-indigo-dark">
                    {solution.preview.badge}
                  </span>
                </div>
                <strong className="font-heading text-[32px] tracking-tight text-ink">
                  {solution.preview.total}
                </strong>
                {solution.preview.rows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center gap-3 rounded-2xl bg-lavender/70 px-3.5 py-3"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white font-mono text-[11px] font-bold text-indigo-dark shadow-2xs">
                      {r.tag}
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block truncate text-[14.5px] text-ink">{r.label}</strong>
                      <span className="block truncate text-[12.5px] text-muted-ink">{r.sub}</span>
                    </span>
                    <strong className="shrink-0 font-mono text-[13.5px] text-ink">{r.value}</strong>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Centered Headline, Intro & CTAs below Animation */}
            <motion.div
              key={`${solution.slug}-hero`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="mx-auto mt-2 flex max-w-5xl flex-col items-center"
            >
              <h1 className="max-w-[54rem] font-heading text-[clamp(42px,5.6vw,74px)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-ink">
                {solution.headline}
              </h1>
              <p className="mt-5 max-w-[38rem] text-[15.5px] leading-[1.62] font-normal text-balance text-muted-ink sm:text-[17px]">
                {solution.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <ActionButton to="/contact" size="lg">
                  <span>Get a quote</span>
                  <ArrowRight className="size-4" />
                </ActionButton>
                <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="lg">
                  <MessageCircle className="size-4.5 text-indigo" />
                  <span>WhatsApp our FX desk</span>
                </ActionButton>
                {solution.slug === 'virtual-account' && (
                  <a
                    href="/docs/nixafin-multi-currency-account-overview.pdf"
                    download="nixafin-multi-currency-account-overview.pdf"
                    className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl border border-line bg-white px-6 text-[16px] font-semibold text-ink transition-colors hover:border-indigo/40 hover:bg-lavender/50"
                  >
                    <Download className="size-4.5 text-indigo" />
                    <span>Overview PDF</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* S2: Architecture & Pillars Narrative */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(28px,3.4vw,44px)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink lg:sticky lg:top-28">
            {solution.story.title}
          </h2>
          <div className="flex flex-col gap-8">
            <p className="text-[17.5px] leading-[1.7] text-ink-soft sm:text-[18.5px]">
              {solution.story.lead}
            </p>
            {solution.story.pillars && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {solution.story.pillars.map((p) => (
                  <div
                    key={p.num}
                    className="flex flex-col gap-2 rounded-[22px] border border-line bg-lavender/60 p-5"
                  >
                    <span className="font-mono text-[12px] font-bold text-indigo">{p.num}</span>
                    <h3 className="font-heading text-[18px] font-semibold text-ink">{p.title}</h3>
                    <p className="text-[14px] leading-relaxed text-muted-ink">{p.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* S2.5: Indicative Key Terms & Currencies for Multi-Currency Account */}
      {solution.slug === 'virtual-account' && (
        <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-6 lg:px-10">
          <div className="rounded-[28px] border border-line bg-lavender/65 p-6 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <span className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-indigo-dark">
                  Indicative terms &amp; cut-offs
                </span>
                <h2 className="mt-2 font-heading text-[24px] font-semibold tracking-tight text-ink sm:text-[28px]">
                  Clear rules before every conversion
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted-ink">
                  Open to businesses, and regulated institutions on a case-by-case basis. Every
                  payment requires supporting trade or service documents.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: 'Min. conversion', v: 'USD 100,000*' },
                    { k: 'Conversion cut-off', v: '1:30 PM IST' },
                    { k: 'INR credit', v: '3:30 PM IST' },
                    { k: 'Settlement', v: 'T+0* cleared' },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-2xl border border-line bg-white px-4 py-3"
                    >
                      <span className="block text-[11.5px] font-semibold text-muted-ink">
                        {item.k}
                      </span>
                      <strong className="mt-1 block font-heading text-[16px] font-semibold text-ink">
                        {item.v}
                      </strong>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[12px] text-muted-ink">
                  *Indicative terms. T+0 applies on cleared funds with complete supporting
                  documents received before the daily cut-off.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 sm:p-6">
                <div>
                  <span className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-indigo-dark">
                    Supported currencies
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'SGD', 'HKD', 'CAD', 'CHF', 'AED', 'BTN', 'INR'].map(
                      (cur) => (
                        <span
                          key={cur}
                          className="rounded-lg bg-lavender px-3 py-1 font-mono text-[12.5px] font-bold text-ink"
                        >
                          {cur}
                        </span>
                      )
                    )}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-ink">
                    Two-way flows: <strong>Collect abroad, pay out in INR</strong> and{' '}
                    <strong>Collect INR, pay out abroad</strong> at one all-in quoted rate.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-line pt-4 text-[13.5px] font-semibold">
                  <Link to="/onboarding" className="text-indigo-dark hover:underline">
                    View onboarding checklist →
                  </Link>
                  <a
                    href="/docs/nixafin-multi-currency-account-overview.pdf"
                    download
                    className="inline-flex items-center gap-1.5 text-ink hover:text-indigo-dark"
                  >
                    <Download className="size-3.5" />
                    Download overview PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* S3: Capabilities (Bento Visual Showcase) */}
      <section className="border-t border-line bg-white pt-12 pb-6 sm:pt-16 sm:pb-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h2 className="mb-8 font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink sm:mb-10">
            Capabilities
          </h2>
          <SolutionCapabilitiesBento slug={solution.slug} capabilities={solution.capabilities} />
        </div>
      </section>

      {/* S4: How It Works + Developer API Card */}
      <section className="mx-auto max-w-[1280px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-10">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10">
          <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
            How {solution.name} works
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.15fr_0.95fr]">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {solution.steps.map((s, i) => (
              <li
                key={s.title}
                className="flex flex-col gap-2.5 rounded-[24px] border border-line bg-lavender/60 p-6"
              >
                <span className="font-mono text-[13px] font-bold text-indigo">0{i + 1}</span>
                <h3 className="font-heading text-[19px] font-semibold text-ink">{s.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted-ink">{s.text}</p>
              </li>
            ))}
          </ol>

          {/* Clean Developer Endpoint Preview */}
          <div className="flex flex-col justify-between rounded-[24px] border border-field bg-white p-6 shadow-[0_24px_60px_-36px_rgba(21,20,43,0.16)] sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-indigo-tint px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-indigo-dark">
                  {solution.apiSnippet.method}
                </span>
                <span className="font-mono text-[13px] font-medium text-ink-soft">
                  {solution.apiSnippet.endpoint}
                </span>
              </div>
              <button
                type="button"
                onClick={copyApi}
                className="inline-flex items-center gap-1.5 rounded-lg border border-field bg-lavender/60 px-3 py-1 text-[12px] font-semibold text-ink-soft transition-colors hover:border-indigo/40 hover:text-indigo-dark"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" /> Copy snippet
                  </>
                )}
              </button>
            </div>
            <pre className="my-auto overflow-x-auto whitespace-pre-wrap break-words [overflow-wrap:anywhere] font-mono text-[12.5px] leading-[1.7] text-ink-soft">
              <code>{solution.apiSnippet.code}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* S5: Use Cases Sticky List */}
      <section className="border-t border-line bg-lavender/55 py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.42fr] lg:gap-16 lg:px-10">
          <div className="flex flex-col gap-3 lg:sticky lg:top-28">
            <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              Use cases
            </h2>
            <p className="max-w-md text-[16px] leading-relaxed text-muted-ink">
              How finance, product, and treasury teams deploy {solution.name} across global
              corridors.
            </p>
          </div>

          <ul className="flex flex-col gap-3">
            {solution.useCases.map((u, idx) => {
              const Icon = USE_CASE_ICONS[idx % USE_CASE_ICONS.length];
              return (
                <li
                  key={u.title}
                  className="group relative flex flex-col gap-4 rounded-[22px] border border-line/90 bg-white px-5 py-5 shadow-[0_12px_32px_-26px_rgba(21,20,43,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo/40 hover:shadow-[0_22px_46px_-28px_rgba(88,80,250,0.34)] sm:grid sm:grid-cols-[260px_1fr] sm:items-center sm:gap-7 sm:px-7 sm:py-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-lavender text-indigo-dark transition-colors duration-200 group-hover:bg-indigo group-hover:text-white group-hover:shadow-[0_10px_22px_-10px_rgba(88,80,250,0.7)]">
                      <Icon className="size-[18px]" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] font-bold text-indigo">0{idx + 1}</span>
                      <h3 className="font-heading text-[18px] leading-snug font-semibold tracking-[-0.01em] text-ink">
                        {u.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted-ink">{u.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* S6: Compliance & Pricing */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
          {solution.quote ? (
            <figure className="flex flex-col justify-between gap-6 rounded-[28px] bg-indigo p-8 text-white sm:p-10">
              <blockquote className="font-heading text-[clamp(22px,2.4vw,28px)] leading-snug font-medium">
                “{solution.quote.text}”
              </blockquote>
              <figcaption className="text-[15px] text-white/90">
                <strong>{solution.quote.name}</strong>, {solution.quote.role}
              </figcaption>
            </figure>
          ) : (
            <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-indigo p-8 text-white sm:p-10">
              <div>
                <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-white/80">
                  Built for B2B compliance
                </span>
                <h3 className="mt-2 font-heading text-[clamp(24px,2.6vw,32px)] leading-snug font-semibold">
                  Provided through licensed partners, with document-backed settlement.
                </h3>
                <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-white/85">
                  Every business completes KYB verification before transacting. Quotes show the
                  fee, exchange rate, and landing amount upfront.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/onboarding"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-[14.5px] font-semibold text-indigo-dark transition-colors hover:bg-lavender"
                >
                  Onboarding documents
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  to="/regulatory"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Regulatory status
                </Link>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-between gap-5 rounded-[28px] border border-line bg-lavender p-8">
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-bold text-muted-ink">Pricing & Compliance</span>
              <strong className="font-heading text-[34px] leading-none font-semibold text-ink">
                {solution.price}
              </strong>
              <p className="text-[14.5px] leading-relaxed text-muted-ink">{solution.priceNote}</p>
            </div>

            <ul className="flex flex-col gap-2 border-t border-line pt-4">
              {solution.compliancePoints.map((pt) => (
                <li key={pt} className="flex items-center gap-2 text-[14px] font-medium text-ink">
                  <ShieldCheck className="size-4 shrink-0 text-indigo" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className="mt-1 inline-flex items-center gap-2 font-bold text-indigo-dark hover:underline"
            >
              Get a custom quote
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* S7: Works With (4 Sibling Active Solutions) */}
      <section className="border-t border-line bg-lavender/45 py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              Works with
            </h2>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-indigo-dark hover:underline"
            >
              <span>Compare all solutions</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {worksWith.map((sibling) => (
              <li key={sibling.slug}>
                <Link
                  to={`/solutions/${sibling.slug}`}
                  className="group flex h-full flex-col justify-between gap-5 rounded-[24px] border border-line bg-white p-5 transition-all hover:border-indigo/40 hover:shadow-[0_24px_50px_-34px_rgba(88,80,250,0.35)]"
                >
                  <SolutionHeroThumb slug={sibling.slug} surface="lavender" />
                  <div className="flex flex-col gap-2 px-1 pb-1">
                    <h3 className="font-heading text-[21px] font-semibold tracking-tight text-ink">
                      {sibling.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-indigo-dark">
                      Explore
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
