import { useState } from 'react';
import { Check, ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';
import { HashPatternCanvas } from '../components/ui/HashPatternCanvas';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative overflow-hidden bg-white">
      {/* NixaFin Ambient Mesh + Interactive Hash Pattern */}
      <div
        aria-hidden="true"
        className="hero-mesh opacity-95 [mask-image:linear-gradient(to_bottom,#000_58%,transparent_100%)]"
      >
        <div className="hero-mesh__blob hero-mesh__blob--cyan" />
        <div className="hero-mesh__blob hero-mesh__blob--indigo" />
        <div className="hero-mesh__blob hero-mesh__blob--magenta" />
      </div>
      <HashPatternCanvas
        baseAlpha={0.07}
        density={30}
        className="[mask-image:radial-gradient(ellipse_80%_60%_at_50%_22%,#000_0%,transparent_90%)]"
      />

      <section className="relative z-10 pt-12 pb-36 sm:pt-16 sm:pb-44">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-4 sm:px-6 lg:px-10">
          <h1 className="max-w-4xl font-heading text-[clamp(38px,5.6vw,74px)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink">
            Let’s talk about your payments
          </h1>
          <p className="max-w-2xl text-[18px] leading-relaxed text-muted-ink">
            Tell us where you send or receive money and roughly how much each month. Get a quote,
            or message our team on WhatsApp.
          </p>
        </div>
      </section>

      <section className="relative z-10 -mt-24 pb-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.9fr] lg:px-10">
          {/* Quote Form */}
          <div className="group relative rounded-[28px] bg-white p-7 shadow-[0_32px_70px_-38px_rgba(21,20,43,0.3)] sm:p-10">
            <div className="relative z-10">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <span className="grid size-12 place-items-center rounded-full bg-emerald-600 text-white">
                    <Check className="size-6" />
                  </span>
                  <h2 className="font-heading text-3xl font-semibold text-ink">
                    Quote request received
                  </h2>
                  <p className="max-w-md text-[16px] leading-relaxed text-muted-ink">
                    Our FX desk in GIFT City will reply shortly with your fee and locked rate, or
                    reach us immediately on WhatsApp.
                  </p>
                  <ActionButton href={CONTACT.whatsappHref} variant="primary">
                    <MessageCircle className="size-4" />
                    <span>Continue on WhatsApp</span>
                  </ActionButton>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="flex flex-col gap-5"
                >
                  <h2 className="font-heading text-[26px] font-semibold tracking-tight text-ink">
                    Request a corridor quote
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold text-ink-soft">Your name</span>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Aarav Shah"
                        className="h-12 rounded-xl border border-field px-4 text-[15px] outline-none focus:border-indigo"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold text-ink-soft">Business name</span>
                      <input
                        id="contact-business"
                        name="organization"
                        autoComplete="organization"
                        required
                        placeholder="Acme Exports Pvt Ltd"
                        className="h-12 rounded-xl border border-field px-4 text-[15px] outline-none focus:border-indigo"
                      />
                    </label>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold text-ink-soft">Work email</span>
                      <input
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        required
                        placeholder="finance@company.com"
                        className="h-12 rounded-xl border border-field px-4 text-[15px] outline-none focus:border-indigo"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-bold text-ink-soft">Phone / WhatsApp</span>
                      <input
                        id="contact-phone"
                        name="phone"
                        autoComplete="tel"
                        required
                        placeholder="+91 98..."
                        className="h-12 rounded-xl border border-field px-4 text-[15px] outline-none focus:border-indigo"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[13px] font-bold text-ink-soft">
                      Corridor &amp; monthly volume
                    </span>
                    <textarea
                      id="contact-corridor"
                      name="corridorDetails"
                      rows={4}
                      placeholder="e.g. Sending INR to UAE (AED) and receiving USD from US buyers, around $50,000/month."
                      className="rounded-xl border border-field p-4 text-[15px] outline-none focus:border-indigo"
                    />
                  </label>
                  <button
                    type="submit"
                    className="h-12 rounded-xl bg-indigo px-6 font-semibold text-white transition-colors hover:bg-indigo-dark"
                  >
                    Get a quote
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Channels + Offices */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[24px] border border-line bg-white p-6">
              <h3 className="font-heading text-[20px] font-semibold text-ink">
                Direct channels
              </h3>
              <p className="mt-1 text-[13.5px] text-muted-ink">{CONTACT.hours}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  {
                    label: 'WhatsApp',
                    value: CONTACT.phoneDisplay,
                    href: CONTACT.whatsappHref,
                    Icon: MessageCircle,
                  },
                  {
                    label: 'Call us',
                    value: CONTACT.phoneDisplay,
                    href: CONTACT.phoneHref,
                    Icon: Phone,
                  },
                  {
                    label: 'Email',
                    value: CONTACT.email,
                    href: CONTACT.emailHref,
                    Icon: Mail,
                  },
                  {
                    label: 'LinkedIn',
                    value: CONTACT.linkedinHandle,
                    href: CONTACT.linkedinHref,
                    Icon: ExternalLink,
                  },
                ].map(({ label, value, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="flex items-center gap-3.5 rounded-2xl border border-line bg-lavender/50 px-4 py-3.5 transition-colors hover:border-indigo/40 hover:bg-white"
                    >
                      <span className="grid size-10 place-items-center rounded-full bg-white text-indigo shadow-xs">
                        <Icon className="size-4.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-bold text-muted-ink">{label}</span>
                        <span className="block truncate font-semibold text-ink">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-line bg-white p-6">
              <h3 className="font-heading text-[20px] font-semibold text-ink">Offices</h3>
              <div className="mt-4 flex flex-col gap-4">
                {CONTACT.offices.map((o) => (
                  <div key={o.city} className="rounded-2xl bg-lavender/60 p-4">
                    <div className="text-[12px] font-bold text-indigo">{o.city}</div>
                    <div className="mt-0.5 font-heading text-[15px] font-semibold text-ink">
                      {o.entity}
                    </div>
                    <div className="mt-1 text-[13.5px] text-muted-ink">{o.address}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-line pt-4 text-[13px] text-muted-ink">
                Have a complaint or escalation?{' '}
                <Link to="/grievance" className="font-semibold text-indigo-dark hover:underline">
                  Contact our Grievance Officer →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
