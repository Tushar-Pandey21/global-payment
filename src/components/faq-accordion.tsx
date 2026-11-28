import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ease } from "./motion";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion(
  { items, className }: { items: FaqItem[]; className?: string },
) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div
      className={cn(
        "flex flex-col rounded-[28px] border border-line bg-white p-2",
        className,
      )}
    >
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-${i}`;
        return (
          <div
            key={item.question}
            className={cn(
              "rounded-[20px] transition-colors",
              isOpen ? "bg-lavender" : "",
              i > 0 && !isOpen && open !== i - 1 &&
                "border-t border-line rounded-t-none",
            )}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[17px] font-semibold tracking-[-0.01em] text-ink sm:px-6"
              >
                {item.question}
                <span
                  aria-hidden
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                    isOpen ? "bg-indigo text-white" : "bg-lavender text-ink",
                  )}
                >
                  <Plus
                    className={cn(
                      "size-4 transition-transform duration-200",
                      isOpen && "rotate-45",
                    )}
                    strokeWidth={2.4}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[62ch] px-5 pb-6 text-[15.5px] leading-relaxed text-muted-ink sm:px-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
