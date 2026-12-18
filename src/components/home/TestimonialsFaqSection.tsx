import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Lock, MessageCircle, Receipt, ShieldCheck } from 'lucide-react';
import { CONTACT, HOME_FAQS, PROCESS_STEPS, TESTIMONIALS } from '../../data/content';
import { ActionButton } from '../ui/ChamferFrame';

const STEP_ICONS = [Receipt, ShieldCheck, Lock, Check];

export function TestimonialsFaqSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [dir, setDir] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const current = TESTIMONIALS[activeTestimonial];

  const selectTestimonial = (idx: number) => {
    setDir(idx >= activeTestimonial ? 1 : -1);
    setActiveTestimonial(idx);
  };

  return (
    <>
      {/* Exact NixaFin 4-Step Process Section */}
      <section id="process" className="scroll-mt-24 border-t border-line bg-lavender py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-14 px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-heading text-[clamp(30px,3.7vw,50px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ink">
              From quote to payout in four steps
            </h2>
            <p className="max-w-[60ch] text-[17px] leading-relaxed text-muted-ink">
              Get a quote, verify once, confirm and pay. Your recipient is paid into their account.
            </p>
            <Link
              to="/contact"
              className="mt-1 inline-flex min-h-12 items-center justify-center rounded-full bg-indigo px-6 text-[15.5px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_24px_-10px_rgba(88,80,250,0.8)] transition-colors hover:bg-indigo-dark active:scale-[0.97]"
            >
              Start with a quote
            </Link>
          </div>

          <ol className="relative grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-0.5 bg-[linear-gradient(90deg,var(--color-indigo),var(--color-purple))] opacity-30 lg:block"
            />
            <span
              aria-hidden="true"
              className="absolute top-7 bottom-7 left-7 w-0.5 bg-[linear-gradient(180deg,var(--color-indigo),var(--color-purple))] opacity-30 lg:hidden"
            />
            {PROCESS_STEPS.map((item, idx) => {
              const isFinal = idx === PROCESS_STEPS.length - 1;
              const Icon = STEP_ICONS[idx] ?? Check;
              return (
                <li
                  key={item.step}
                  className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:pb-0 lg:text-center"
                >
                  <span
                    className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-lavender ${
                      isFinal
                        ? 'bg-indigo text-white'
                        : 'bg-white text-indigo shadow-[0_8px_20px_-10px_rgba(88,80,250,0.6)]'
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-6" strokeWidth={2} />
                  </span>
                  <div className="flex flex-col gap-2 pt-1 lg:items-center lg:pt-0">
                    <span className="text-[13px] font-semibold text-indigo tabular-nums">
                      Step {item.step}
                    </span>
                    <h3 className="font-heading text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="max-w-[28ch] text-[15px] leading-relaxed text-muted-ink">
                      {item.text}
                    </p>
                    <span className="mt-1 self-start rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink-soft lg:self-center">
                      {item.badge}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Tabbed Customer Testimonials (only rendered when signed-off client testimonials exist) */}
      {TESTIMONIALS.length > 0 && current && (
      <section className="border-t border-line bg-lavender/55 py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:px-10">
          <div className="min-h-[210px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={current.name}
                initial={{ opacity: 0, x: dir * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -dir * 32 }}
                transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.5fr_0.8fr]"
              >
                <blockquote className="font-heading text-[clamp(24px,3vw,40px)] leading-[1.18] font-medium tracking-[-0.03em] text-ink">
                  “{current.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-4 rounded-[22px] border border-line bg-white p-5 shadow-xs">
                  <span className="grid size-13 shrink-0 place-items-center rounded-full bg-indigo font-heading text-[18px] font-semibold text-white">
                    {current.initials}
                  </span>
                  <div>
                    <div className="font-heading text-[17px] font-semibold text-ink">
                      {current.name}
                    </div>
                    <div className="text-[13.5px] text-muted-ink">{current.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Fin.com bottom tab strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {TESTIMONIALS.map((t, idx) => {
              const active = idx === activeTestimonial;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => selectTestimonial(idx)}
                  className={`border-t pt-4 text-left transition-all ${
                    active
                      ? 'border-ink text-ink'
                      : 'border-field text-muted-ink opacity-65 hover:opacity-100'
                  }`}
                >
                  <div className="font-heading text-[15px] font-semibold">{t.company}</div>
                  <div className="text-[12px] text-muted-ink">{t.name}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* Fin.com-style Dotted-Hairline FAQ Accordion */}
      <section id="faq" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28">
            <h2 className="font-heading text-[clamp(34px,4.2vw,56px)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
              Frequently asked questions
            </h2>
            <p className="max-w-md text-[16px] leading-relaxed text-muted-ink">
              Can’t find what you’re looking for? Message our FX desk directly on WhatsApp.
            </p>
            <ActionButton href={CONTACT.whatsappHref} variant="secondary" size="lg" className="w-fit">
              <MessageCircle className="size-4 text-indigo" />
              <span>Ask us on WhatsApp</span>
            </ActionButton>
          </div>

          <div>
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const isLast = idx === HOME_FAQS.length - 1;
              return (
                <div
                  key={item.question}
                  className={`faq-item ${isLast ? 'faq-item--last' : ''}`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-heading text-[18px] font-semibold text-ink transition-colors hover:text-indigo-dark sm:text-[20px]"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`relative size-3.5 shrink-0 text-ink ${
                          isOpen ? 'faq-toggle--open text-indigo' : ''
                        }`}
                      >
                        <span className="faq-toggle-line" />
                        <span className="faq-toggle-line" />
                      </span>
                    </button>
                  </h3>
                  <div className={`faq-answer ${isOpen ? 'faq-answer--open' : ''}`}>
                    <div className="faq-answer-body">
                      <p className="pb-5 text-[15.5px] leading-relaxed text-muted-ink">
                        {item.answer.includes('refund policy') ? (
                          <>
                            If a transfer can’t be completed, we return the funds as set out in our{' '}
                            <Link
                              to="/policies/refund-policy"
                              className="font-semibold text-indigo-dark underline hover:text-indigo"
                            >
                              refund policy
                            </Link>
                            .
                          </>
                        ) : (
                          item.answer
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
