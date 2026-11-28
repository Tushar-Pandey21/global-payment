import { NavLink } from "react-router";
import { ChevronRight } from "lucide-react";
import { policies } from "@/data/policies";
import { cn } from "@/lib/utils";

const PolicyNav = () => {
  return (
    <nav
      aria-label="Policies"
      className="flex flex-col gap-1.5 self-start rounded-[28px] bg-lavender p-2.5 "
    >
      {policies.map((p) => (
        <NavLink
          key={p.slug}
          to={`/policies/${p.slug}`}
          className={({ isActive }) =>
            cn(
              "flex min-h-[52px] items-center justify-between gap-2.5 rounded-[20px] px-[18px] text-[15.5px] font-bold transition",
              isActive
                ? "bg-white text-indigo-dark shadow-[0_6px_16px_rgba(21,20,43,0.08)]"
                : "text-ink-soft hover:text-indigo",
            )}
        >
          {p.title}
          <ChevronRight aria-hidden className="size-4" />
        </NavLink>
      ))}
    </nav>
  );
};

export default PolicyNav;
