import { Link } from "react-router";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="NixaFin home"
      className="inline-flex shrink-0 items-center"
    >
      <img
        src="/logo.svg"
        alt="NixaFin. Send. Spend. Anywhere."
        width={196}
        height={56}
        className={cn("h-11 w-auto sm:h-12", className)}
      />
    </Link>
  );
}
