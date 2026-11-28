import { Info } from "lucide-react";
import PillLink from "@/components/pill-link";
import { contact } from "@/data/contact";
import type { Policy } from "@/data/policies";

const PolicyContent = ({ policy }: { policy: Policy }) => {
  return (
    <article className="flex max-w-[780px] min-w-0 flex-col gap-7">
      <header className="flex flex-col gap-2.5">
        <h1 className="text-[clamp(30px,3.2vw,42px)] leading-[1.1] font-heading font-semibold tracking-[-0.02em]">
          {policy.title}
        </h1>
        <p className="text-[14.5px] text-muted-ink">
          Last updated{" "}
          {policy.updated}. Applies to Nixasoft Fintech Pvt Ltd and Nixafin
          Global Payments IFSC Pvt Ltd.
        </p>
      </header>
      <p className="flex gap-3 rounded-[20px] bg-amber-50 px-[18px] py-4 text-[14.5px] leading-normal text-amber-900">
        <Info aria-hidden className="mt-0.5 size-5 shrink-0" />
        Placeholder text. Replace with your legally reviewed policy before
        launch.
      </p>
      <p className="text-lg leading-relaxed text-[#2A2940]">{policy.summary}</p>
      {policy.sections.map((s) => (
        <section
          key={s.heading}
          className="flex flex-col gap-2.5 border-t border-line pt-6"
        >
          <h2 className="font-heading text-[21px] font-semibold">
            {s.heading}
          </h2>
          <p className="leading-[1.7] text-ink-soft">{s.body}</p>
        </section>
      ))}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-[18px] rounded-[28px] border border-line bg-lavender p-7 text-ink">
        <span className="flex flex-col gap-1">
          <strong className="text-[19px]">Questions about this policy?</strong>
          <span className="text-[15px] text-muted-ink">
            Write to {contact.email} and our compliance team will reply.
          </span>
        </span>
        <PillLink to="/contact" variant="primary">Contact us</PillLink>
      </div>
    </article>
  );
};

export default PolicyContent;
