import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT } from '../../data/content';
import { ActionButton } from '../ui/ChamferFrame';
import { HashPatternCanvas } from '../ui/HashPatternCanvas';

const HERO_PILLARS = [
  {
    eyebrow: 'SEND',
    title: 'Pay suppliers abroad',
    text: 'See the fee and rate first, then confirm your transfer.',
  },
  {
    eyebrow: 'COLLECT',
    title: 'Get paid from overseas',
    text: 'Receive money from international customers and partners.',
  },
  {
    eyebrow: 'PAY OUT',
    title: 'Pay many recipients',
    text: 'Send payouts to vendors, partners and teams across borders.',
  },
] as const;

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100svh-6rem)] flex-col justify-center overflow-hidden bg-white pt-12 pb-12 sm:pt-16 sm:pb-16">
      {/* NixaFin Ambient Mesh + Fin.com Interactive Hash Pattern */}
      <div aria-hidden="true" className="hero-mesh">
        <div className="hero-mesh__blob hero-mesh__blob--cyan" />
        <div className="hero-mesh__blob hero-mesh__blob--indigo" />
        <div className="hero-mesh__blob hero-mesh__blob--magenta" />
      </div>
      <HashPatternCanvas
        baseAlpha={0.075}
        density={30}
        className="[mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,#000_0%,transparent_88%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex w-full flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.1, 0.9, 0.2, 1] }}
            className="max-w-5xl font-heading text-[clamp(28px,5.2vw,74px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink"
          >
            Seamless finance, across every border.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.1, 0.9, 0.2, 1] }}
            className="mt-5 max-w-[32rem] text-[15.5px] leading-relaxed text-ink-soft sm:text-[17px]"
          >
            Collect, convert and pay out across borders for your business — fee, rate and landing amount shown upfront.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: [0.1, 0.9, 0.2, 1] }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <ActionButton to="/contact" variant="primary" size="xl" className="min-w-44">
              <span>Get a quote</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ActionButton>
            <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="xl">
              <MessageCircle className="size-4.5 text-indigo" />
              <span>Talk to our FX desk</span>
            </ActionButton>
          </motion.div>

          <p className="mt-4 text-[13px] font-medium text-muted-ink">
            For businesses only. Every payment is tied to an invoice or contract.
          </p>

          {/* 3-Column Action Summary Cards */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: [0.1, 0.9, 0.2, 1] }}
            className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:mt-12 md:grid-cols-3"
          >
            {HERO_PILLARS.map((item) => (
              <li
                key={item.eyebrow}
                className="flex flex-col gap-2 rounded-[20px] border border-line bg-white/95 p-6 shadow-[0_24px_54px_-38px_rgba(21,20,43,0.28)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-indigo/35 hover:shadow-[0_28px_60px_-34px_rgba(88,80,250,0.28)]"
              >
                <span className="font-mono text-[12px] font-bold tracking-[0.06em] text-indigo uppercase">
                  {item.eyebrow}
                </span>
                <h2 className="font-heading text-[21px] leading-snug font-semibold tracking-tight text-ink">
                  {item.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-muted-ink">{item.text}</p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
