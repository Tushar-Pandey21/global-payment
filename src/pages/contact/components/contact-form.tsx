import { type FormEvent, useId, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import PillLink from "@/components/pill-link";
import SelectField from "@/components/select-field";
import { contact } from "@/data/contact";
import { type Region, regions } from "@/data/countries";
import { cn } from "@/lib/utils";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
  | string
  | undefined;

const needs = [
  "Receive payments from abroad",
  "Pay suppliers or contractors abroad",
  "Foreign currency collection accounts",
  "Bulk or API payouts",
  "Something else",
];
const volumes = [
  "Under $10,000",
  "$10,000 to $50,000",
  "$50,000 to $250,000",
  "$250,000 to $1M",
  "Above $1M",
];

type Status = "idle" | "sending" | "sent" | "error";

function TextField(
  { label, name, type = "text", autoComplete, placeholder }: {
    label: string;
    name: string;
    type?: string;
    autoComplete?: string;
    placeholder?: string;
  },
) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-ink-soft">
        {label} *
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="min-h-[50px] rounded-2xl border border-field px-3.5 text-base text-ink placeholder:text-[#9A99AE] focus:border-indigo focus:ring-3 focus:ring-indigo/20 focus:outline-none"
      />
    </div>
  );
}

const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [picked, setPicked] = useState<Region[]>(["Middle East", "Europe"]);
  const messageId = useId();

  const toggle = (r: Region) =>
    setPicked((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("regions", picked.join(", "));
    data.set("subject", "New quote request from nixafin.com");
    data.set("access_key", ACCESS_KEY ?? "");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-[18px] py-6" role="status">
        <span className="grid size-16 place-items-center rounded-[20px] bg-indigo-tint">
          <Check aria-hidden className="size-8 text-indigo" strokeWidth={2.4} />
        </span>
        <h2 className="font-heading text-[28px] font-semibold">
          Request sent
        </h2>
        <p className="max-w-lg leading-relaxed text-muted-ink">
          Thanks. Someone from our FX desk will reply by email or WhatsApp
          within one business day. Need it sooner? Message us on WhatsApp.
        </p>
        <div className="flex flex-wrap gap-3">
          <PillLink href={contact.whatsappHref}>Message on WhatsApp</PillLink>
          <button
            type="button"
            onClick={() =>
              setStatus("idle")}
            className="min-h-13 rounded-full border-[1.5px] border-field px-6 font-bold"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-[22px]">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading text-[26px] font-semibold tracking-tight">
          Request a quote
        </h2>
        <p className="text-[15px] text-muted-ink">
          Fields marked * are required.
        </p>
      </div>

      {/* Honeypot for Web3Forms spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Priya Shah"
        />
        <TextField
          label="Company"
          name="company"
          autoComplete="organization"
          placeholder="Acme Exports Pvt Ltd"
        />
        <TextField
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="priya@acme.com"
        />
        <TextField
          label="Phone or WhatsApp"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
        />
        <SelectField
          label="What do you need?"
          name="need"
          defaultValue={needs[0]}
          options={needs.map((n) => ({ value: n, label: n }))}
        />
        <SelectField
          label="Monthly volume"
          name="volume"
          defaultValue={volumes[0]}
          options={volumes.map((v) => ({ value: v, label: v }))}
        />
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-sm font-bold text-ink-soft">
          Countries you work with
        </legend>
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => {
            const on = picked.includes(r);
            return (
              <button
                key={r}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(r)}
                className={cn(
                  "min-h-11 rounded-full border-[1.5px] px-4 text-[14.5px] font-bold transition",
                  on
                    ? "border-indigo bg-indigo-tint text-indigo-dark"
                    : "border-field bg-white text-ink-soft hover:border-indigo",
                )}
              >
                {r}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={messageId} className="text-sm font-bold text-ink-soft">
          Anything else we should know?
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={4}
          placeholder="For example: we invoice 12 buyers in Germany and the UK every month."
          className="resize-y rounded-2xl border border-field px-3.5 py-3 text-base text-ink placeholder:text-[#9A99AE] focus:border-indigo focus:ring-3 focus:ring-indigo/20 focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-3 text-sm leading-normal text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-5 accent-indigo"
        />
        <span>
          I agree to NixaFin contacting me about this request, as described in
          the{" "}
          <Link
            to="/policies/privacy-policy"
            className="font-bold text-indigo-dark underline"
          >
            privacy policy
          </Link>.
        </span>
      </label>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800"
        >
          We couldn’t send your request. Check your connection and try again, or
          message us on WhatsApp at {contact.phoneDisplay}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-15 items-center gap-3.5 self-start rounded-full bg-indigo px-8 text-lg font-bold text-white transition hover:brightness-110 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send request"}
        <ArrowRight aria-hidden className="size-5" />
      </button>
    </form>
  );
};

export default ContactForm;
