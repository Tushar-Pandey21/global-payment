import { MapPin } from "lucide-react";
import ContactMethods from "@/components/contact-methods";
import { contact } from "@/data/contact";

const ContactAside = () => {
  return (
    <aside className="flex flex-col gap-4">
      <div className="flex flex-col gap-3.5 rounded-[32px] bg-indigo p-6 sm:p-7 text-white">
        <h2 className="font-heading text-[22px] font-semibold">
          Talk to us directly
        </h2>
        <ContactMethods onColor />
        <p className="text-sm text-white/90">FX desk hours: {contact.hours}</p>
      </div>
      <div className="flex flex-col gap-[18px] rounded-[28px] border border-line bg-white p-6 sm:p-7">
        <h2 className="font-heading text-xl font-semibold">Our offices</h2>
        {contact.offices.map((o) => (
          <div key={o.city} className="flex gap-3">
            <MapPin
              aria-hidden
              className="mt-0.5 size-[22px] shrink-0 text-indigo"
            />
            <span className="flex flex-col gap-0.5">
              <strong className="text-[15px]">{o.city}</strong>
              <span className="text-sm leading-normal text-muted-ink">
                {o.entity}, {o.address}
              </span>
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default ContactAside;
