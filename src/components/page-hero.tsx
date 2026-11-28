import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./container";
import { Stagger, StaggerItem } from "./motion";

interface PageHeroProps {
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Use the h1 tag (default) or a plain paragraph when the page has its own h1. */
  as?: "h1" | "p";
  /** Extra bottom space so the next block can overlap the band. */
  overlap?: boolean;
}

/** Light opening band shared by the inner pages. */
export default function PageHero(
  { kicker, title, intro, children, as: Tag = "h1", overlap }: PageHeroProps,
) {
  return (
    <section className="relative isolate overflow-hidden bg-lavender text-ink">
      <Container
        className={cn(
          "pt-10 sm:pt-14",
          overlap ? "pb-36 sm:pb-40" : "pb-16 sm:pb-20",
        )}
      >
        <Stagger onMount gap={0.08} className="flex flex-col gap-6">
          {kicker && (
            <StaggerItem>
              <span className="kicker">
                <span aria-hidden className="size-1.5 rounded-full bg-indigo" />
                {kicker}
              </span>
            </StaggerItem>
          )}
          <StaggerItem>
            <Tag className="max-w-4xl font-heading text-[clamp(40px,6vw,80px)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-ink">
              {title}
            </Tag>
          </StaggerItem>
          {intro && (
            <StaggerItem>
              <p className="max-w-2xl text-[18px] leading-relaxed text-muted-ink sm:text-[19px]">
                {intro}
              </p>
            </StaggerItem>
          )}
          {children && <StaggerItem>{children}</StaggerItem>}
        </Stagger>
      </Container>
    </section>
  );
}
