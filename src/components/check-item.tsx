import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CheckItem(
  { children, className, iconClassName }: {
    children: ReactNode;
    className?: string;
    iconClassName?: string;
  },
) {
  return (
    <li className={cn("flex gap-2.5", className)}>
      <Check
        aria-hidden
        className={cn("mt-0.5 size-[18px] shrink-0 text-indigo", iconClassName)}
        strokeWidth={2.6}
      />
      <span>{children}</span>
    </li>
  );
}
