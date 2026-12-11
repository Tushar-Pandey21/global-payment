import { Link, NavLink, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CONTACT, POLICIES, getPolicyBySlug } from '../data/content';
import { ActionButton } from '../components/ui/ChamferFrame';

export function PolicyPage() {
  const { slug } = useParams();
  const policy = getPolicyBySlug(slug);

  if (!policy) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <h1 className="font-heading text-4xl font-semibold text-ink">Policy not found</h1>
        <div className="mt-6 flex justify-center">
          <ActionButton to="/policies/privacy-policy">View Privacy Policy</ActionButton>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-lavender/70 pt-12 pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <h1 className="font-heading text-[clamp(36px,5vw,64px)] font-semibold tracking-[-0.04em] text-ink">
            Policies
          </h1>
          <p className="mt-3 max-w-2xl text-[18px] text-muted-ink">
            How we handle your data, your money and your account, written as plainly as we can.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[290px_1fr] lg:px-10">
        <nav
          aria-label="Policies"
          className="flex flex-col gap-1.5 rounded-[24px] bg-lavender p-2.5 lg:sticky lg:top-28"
        >
          {POLICIES.map((p) => (
            <NavLink
              key={p.slug}
              to={`/policies/${p.slug}`}
              className={({ isActive }) =>
                `flex h-12 items-center justify-between rounded-2xl px-4 text-[14.5px] font-bold transition-all ${
                  isActive
                    ? 'bg-white text-indigo-dark shadow-xs'
                    : 'text-ink-soft hover:text-indigo'
                }`
              }
            >
              <span>{p.title}</span>
              <ArrowRight className="size-4" />
            </NavLink>
          ))}
        </nav>

        <article className="flex max-w-[780px] flex-col gap-6">
          <header>
            <h2 className="font-heading text-[34px] font-semibold tracking-tight text-ink">
              {policy.title}
            </h2>
            <p className="mt-1 text-[14px] text-muted-ink">
              Last updated {policy.updated}. Applies to Nixasoft Fintech Pvt Ltd and Nixafin Global
              Payments IFSC Pvt Ltd.
            </p>
          </header>

          <p className="text-[18px] leading-relaxed text-ink-soft">{policy.summary}</p>

          {policy.sections.map((s) => (
            <section key={s.heading} className="border-t border-line pt-6">
              <h3 className="font-heading text-[20px] font-semibold text-ink">{s.heading}</h3>
              <p className="mt-2 leading-[1.7] text-ink-soft">{s.body}</p>
            </section>
          ))}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-lavender p-6">
            <div>
              <strong className="block font-heading text-[18px] text-ink">
                Questions about this policy?
              </strong>
              <span className="text-[14.5px] text-muted-ink">
                Write to {CONTACT.email} and our compliance team will reply.
              </span>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center rounded-xl bg-indigo px-5 text-[14px] font-semibold text-white hover:bg-indigo-dark"
            >
              Contact us
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
