import { Mail, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/data/contact";
import { cn } from "@/lib/utils";

/** WhatsApp, phone and email links. `onColor` styles them for an indigo panel. */
export default function ContactMethods(
  { className, onColor }: { className?: string; onColor?: boolean },
) {
  const items = [
    {
      label: "WhatsApp",
      value: contact.phoneDisplay,
      href: contact.whatsappHref,
      Icon: MessageCircle,
      tone: "text-indigo",
    },
    {
      label: "Call us",
      value: contact.phoneDisplay,
      href: contact.phoneHref,
      Icon: Phone,
      tone: "text-purple-deep",
    },
    {
      label: "Email",
      value: contact.email,
      href: contact.emailHref,
      Icon: Mail,
      tone: "text-sky-700",
    },
  ];
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map(({ label, value, href, Icon, tone }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
            className={cn(
              "flex items-center gap-3 rounded-[20px] border px-4 py-3.5 transition-colors sm:gap-4 sm:px-5 sm:py-4",
              onColor
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-line bg-white text-ink hover:border-indigo/40",
            )}
          >
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full",
                onColor ? "bg-white" : "bg-lavender",
              )}
            >
              <Icon aria-hidden className={cn("size-5", tone)} />
            </span>
            <span className="flex min-w-0 flex-col">
              <strong>{label}</strong>
              <span
                className={cn(
                  "text-[13.5px] [overflow-wrap:anywhere] sm:text-[14.5px]",
                  onColor ? "text-white/80" : "text-muted-ink",
                )}
              >
                {value}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
