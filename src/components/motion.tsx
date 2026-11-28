import { createContext, type ReactNode, useContext } from "react";
import { motion, type Variants } from "motion/react";

/**
 * Shared motion presets. Kept small on purpose: short distances, quick
 * durations, one easing curve. MotionConfig in RootLayout turns all of this
 * off for visitors who prefer reduced motion.
 */
export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/**
 * For content that is visible on first paint (heroes): move only, never fade
 * from 0, so the text is painted straight away and LCP isn't held back.
 */
export const rise: Variants = {
  hidden: { y: 14 },
  show: { y: 0, transition: { duration: 0.7, ease } },
};

const viewport = { once: true, amount: 0.2 } as const;

/** Tells <StaggerItem> children which preset their parent uses. */
const PresetContext = createContext<Variants>(fadeUp);

type Tag =
  | "div"
  | "section"
  | "ul"
  | "ol"
  | "li"
  | "header"
  | "figure"
  | "span"
  | "p";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating. */
  delay?: number;
  as?: Tag;
  id?: string;
  "aria-hidden"?: boolean;
  /** Above-the-fold content: move only, stay visible. */
  soft?: boolean;
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal(
  { children, className, delay = 0, as = "div", id, soft, ...rest }:
    RevealProps,
) {
  const M = motion[as];
  return (
    <M
      {...rest}
      id={id}
      className={className}
      initial="hidden"
      {...(soft ? { animate: "show" } : { whileInView: "show", viewport })}
      variants={soft
        ? {
          hidden: rise.hidden,
          show: { y: 0, transition: { duration: 0.7, ease, delay } },
        }
        : {
          hidden: fadeUp.hidden,
          show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease, delay },
          },
        }}
    >
      {children}
    </M>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** Seconds between children. */
  gap?: number;
  /** Animate on mount instead of on scroll (for content at the top of a page). */
  onMount?: boolean;
}

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger(
  { children, className, as = "div", gap = 0.07, onMount }: StaggerProps,
) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial="hidden"
      {...(onMount ? { animate: "show" } : { whileInView: "show", viewport })}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap } },
      }}
    >
      <PresetContext.Provider value={onMount ? rise : fadeUp}>
        {children}
      </PresetContext.Provider>
    </M>
  );
}

/** A child of <Stagger>. */
export function StaggerItem(
  { children, className, as = "div" }: {
    children: ReactNode;
    className?: string;
    as?: Tag;
  },
) {
  const M = motion[as];
  const preset = useContext(PresetContext);
  return (
    <M className={className} variants={preset}>
      {children}
    </M>
  );
}
