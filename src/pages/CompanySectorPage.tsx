import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { getCompanySectorBySlug } from '../data/industries';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';
import { FintechApi3D } from '../components/industries/FintechApi3D';
import { PspBatchScanner3D } from '../components/industries/PspBatchScanner3D';
import { PayrollRun3D } from '../components/industries/PayrollRun3D';
import { ImportExportLedger3D } from '../components/industries/ImportExportLedger3D';
import { LuxurySettlements3D } from '../components/industries/LuxurySettlements3D';
import { IndustryCapabilitiesBento } from '../components/industries/IndustryCapabilitiesBento';
import { SolutionHeroThumb } from '../components/solutions/SolutionHeroThumb';

const EASE = [0.16, 1, 0.3, 1] as const;

export function CompanySectorPage() {
  const { slug } = useParams();
  const sector = getCompanySectorBySlug(slug);

  if (!sector) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-heading text-4xl font-semibold text-ink">Page not found</h1>
        <div className="mt-6 flex justify-center gap-3">
          <ActionButton to="/">Back to home</ActionButton>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-ink">
      {/* S1: Industry Hero */}
      <section className="relative overflow-hidden border-b border-line bg-white pt-6 pb-16 sm:pt-8 sm:pb-24">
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
            className="mb-8 flex items-center gap-2 text-[13.5px] font-semibold"
          >
            <Link to="/" className="text-indigo-dark hover:underline">
              Company
            </Link>
            <span className="text-muted-ink">/</span>
            <span className="text-ink">{sector.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <motion.div
              key={`${sector.slug}-hero`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="flex flex-col gap-6"
            >
              <h1 className="font-heading text-[clamp(36px,4.8vw,64px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-ink">
                {sector.hero.headline}
              </h1>
              <p className="max-w-xl text-[17.5px] leading-relaxed text-ink-soft sm:text-[18.5px]">
                {sector.hero.intro}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <ActionButton to="/contact" size="lg">
                  <span>Get in touch</span>
                  <ArrowRight className="size-4" />
                </ActionButton>
                <ActionButton to="/countries" variant="secondary" size="lg">
                  <span>Explore coverage</span>
                </ActionButton>
              </div>
            </motion.div>

            {/* Right Interactive Preview Card (3D showcases across all Company sectors) */}
            {sector.slug === 'fintech' ? (
              <motion.div
                key="fintech-3d-showcase"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="w-full"
              >
                <FintechApi3D />
              </motion.div>
            ) : sector.slug === 'payments-psp' ? (
              <motion.div
                key="payments-psp-3d-showcase"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="w-full"
              >
                <PspBatchScanner3D />
              </motion.div>
            ) : sector.slug === 'payroll' ? (
              <motion.div
                key="payroll-3d-showcase"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="w-full"
              >
                <PayrollRun3D />
              </motion.div>
            ) : sector.slug === 'import-export' ? (
              <motion.div
                key="import-export-3d-showcase"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="w-full min-w-0"
              >
                <ImportExportLedger3D />
              </motion.div>
            ) : sector.slug === 'luxury' ? (
              <motion.div
                key="luxury-3d-showcase"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="w-full min-w-0"
              >
                <LuxurySettlements3D />
              </motion.div>
            ) : (
              <motion.div
                key={`${sector.slug}-preview`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="rounded-[28px] border border-line bg-white/95 p-6 shadow-[0_32px_70px_-38px_rgba(21,20,43,0.34)] backdrop-blur-md sm:p-7"
              >
                <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <span className="block font-mono text-[11.5px] font-semibold text-indigo">
                      {sector.hero.previewTag}
                    </span>
                    <strong className="font-heading text-[19px] text-ink">
                      {sector.hero.previewTitle}
                    </strong>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11.5px] font-bold text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    {sector.hero.previewBadge}
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  {sector.hero.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center gap-3.5 rounded-2xl border border-line/70 bg-lavender/65 px-4 py-3"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white font-mono text-[11px] font-bold text-indigo-dark shadow-2xs">
                        {row.tag}
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block truncate text-[14px] text-ink">{row.label}</strong>
                        <span className="block truncate text-[12.5px] text-muted-ink">
                          {row.sub}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[12.5px] font-bold text-indigo-dark">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* S2: Problem / Narrative Story */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
          <h2 className="font-heading text-[clamp(28px,3.4vw,44px)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink lg:sticky lg:top-28">
            {sector.story.title}
          </h2>
          <div className="flex flex-col gap-5 text-[17px] leading-[1.7] text-ink-soft sm:text-[18px]">
            {sector.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-heading text-[20px] leading-snug font-semibold text-ink sm:text-[22px]">
              {sector.story.highlight}
            </p>
          </div>
        </div>
      </section>

      {/* S3: Stat Callout Banner */}
      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 sm:pb-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-line bg-lavender p-8 sm:p-12 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 font-mono text-[12.5px] font-semibold text-indigo-dark">
              <Clock className="size-3.5" />
              {sector.stat.label}
            </span>
            <strong className="font-heading text-[clamp(44px,6vw,76px)] leading-none font-bold tracking-[-0.04em] text-ink">
              {sector.stat.value}
            </strong>
            <span className="text-[16px] font-medium text-muted-ink">{sector.stat.sub}</span>
          </div>
          <p className="text-[17px] leading-relaxed text-ink-soft sm:text-[18px]">
            {sector.stat.body}
          </p>
        </div>
      </section>

      {/* S4: Capabilities Bento Visual Showcase */}
      <section className="border-t border-line bg-white pt-12 pb-6 sm:pt-16 sm:pb-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              {sector.capabilitiesHeading}
            </h2>
          </div>

          <IndustryCapabilitiesBento slug={sector.slug} capabilities={sector.capabilities} />
        </div>
      </section>

      {/* S5: Use Cases Sticky List */}
      <section className="mx-auto max-w-[1280px] px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.35fr] lg:gap-16">
          <div className="flex flex-col gap-3 lg:sticky lg:top-28">
            <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              {sector.useCasesHeading}
            </h2>
            <p className="max-w-md text-[16.5px] leading-relaxed text-muted-ink">
              {sector.useCasesIntro}
            </p>
          </div>

          <ul className="flex flex-col border-t border-line">
            {sector.useCases.map((u) => (
              <li
                key={u.title}
                className="flex flex-col gap-1.5 border-b border-line py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <h3 className="shrink-0 font-heading text-[20px] font-semibold text-ink sm:w-[240px]">
                  {u.title}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-muted-ink">{u.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* S6a: Optional Technical Integration Steps (e.g. Payments & PSP) */}
      {sector.integrationSteps && sector.integrationHeading && (
        <section className="border-t border-line bg-lavender/55 py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <h2 className="mb-10 font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
              {sector.integrationHeading}
            </h2>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {sector.integrationSteps.map((step) => (
                <li
                  key={step.num}
                  className="flex flex-col gap-2.5 rounded-[24px] border border-line bg-white p-7 shadow-2xs"
                >
                  <span className="font-mono text-[13px] font-bold text-indigo">{step.num}</span>
                  <h3 className="font-heading text-[20px] font-semibold text-ink">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-ink">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* S6b: Optional Comparison Table (e.g. Fintech, Import/Export) */}
      {sector.comparisonRows && sector.comparisonHeading && sector.comparisonColumns && (
        <section className="border-t border-line bg-lavender/55 py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
                {sector.comparisonHeading}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-[24px] border border-line bg-white shadow-[0_24px_60px_-38px_rgba(21,20,43,0.22)]">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line text-[13px] font-bold tracking-wide text-muted-ink">
                    <th className="px-6 py-4">Feature</th>
                    <th className="px-6 py-4">{sector.comparisonColumns.legacy}</th>
                    <th className="bg-indigo-tint/45 px-6 py-4 text-indigo-dark">
                      {sector.comparisonColumns.nixafin}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sector.comparisonRows.map((row) => (
                    <tr key={row.feature} className="border-b border-line last:border-b-0">
                      <td className="px-6 py-4.5 font-heading text-[16px] font-semibold text-ink">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4.5 text-[15px] text-muted-ink">{row.legacy}</td>
                      <td className="bg-indigo-tint/35 px-6 py-4.5 text-[15px] font-semibold text-ink">
                        <span className="inline-flex items-center gap-2">
                          <CheckCircle2 className="size-4 shrink-0 text-indigo" />
                          {row.nixafin}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* S7: Works With */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
            Works with
          </h2>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-indigo-dark hover:underline"
          >
            <span>Explore all solutions</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sector.worksWith.map((prod) => (
            <li key={prod.title}>
              <Link
                to={prod.to}
                className="group flex h-full flex-col justify-between gap-5 rounded-[24px] border border-line bg-lavender/55 p-5 transition-all hover:border-indigo/40 hover:bg-white hover:shadow-[0_24px_50px_-34px_rgba(88,80,250,0.35)]"
              >
                <SolutionHeroThumb slug={prod.to.replace('/solutions/', '')} surface="white" />
                <div className="flex flex-col gap-2 px-1 pb-1">
                  <h3 className="font-heading text-[21px] font-semibold tracking-tight text-ink">
                    {prod.title}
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
      </section>

      {/* S8: Customer Stories */}
      <section className="border-t border-line bg-lavender/45 py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h2 className="mb-10 font-heading text-[clamp(30px,3.7vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
            Customer stories
          </h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {sector.stories.map((story) => (
              <article
                key={story.title}
                className="flex flex-col justify-between gap-6 rounded-[26px] border border-line bg-white p-7 shadow-[0_24px_60px_-40px_rgba(21,20,43,0.2)] sm:p-9"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                    <span className="font-mono font-bold text-indigo-dark">{story.tag}</span>
                    <span className="text-muted-ink">{story.date}</span>
                  </div>
                  <h3 className="font-heading text-[22px] leading-snug font-semibold tracking-tight text-ink sm:text-[24px]">
                    {story.title}
                  </h3>
                  <p className="text-[15.5px] leading-relaxed text-muted-ink">{story.summary}</p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex w-fit items-center gap-1.5 text-[14.5px] font-bold text-indigo-dark hover:underline"
                >
                  <span>Talk to our FX desk</span>
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
