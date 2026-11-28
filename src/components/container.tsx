import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Centers content at the site width with the global horizontal padding. */
export default function Container(
  { className, ...props }: ComponentPropsWithoutRef<"div">,
) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] global-padding-x",
        className,
      )}
      {...props}
    />
  );
}
