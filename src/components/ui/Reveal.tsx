"use client";

import { MotionConfig, motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/*
  Small, client-only animation wrappers so the sections themselves stay
  server components. MotionConfig (reducedMotion="user") in the layout turns
  movement off for people who prefer reduced motion; only a short fade remains.
  A <noscript> rule in the layout keeps everything visible without JavaScript.
*/

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Plays once on page load (used in the hero, which is already in view). */
export function Enter({ children, className, delay = 0, y = 22 }: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Uncovers its content upwards, like a print being drawn from a sleeve. */
export function ImageReveal({ children, className, delay = 0 }: Omit<RevealProps, "y">) {
  // clip-path is not covered by MotionConfig's reduced-motion handling, so skip it explicitly.
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.3, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  /** Slower stagger for sequences such as the timeline. */
  step?: number;
}

export function Stagger({ children, className, as = "div", step }: StaggerProps) {
  const Component = motion[as];
  const variants: Variants = step ? { hidden: {}, visible: { transition: { staggerChildren: step } } } : groupVariants;
  return (
    <Component
      data-reveal=""
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={variants}
    >
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Component = motion[as];
  return (
    <Component data-reveal="" className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}

/** A thin line that draws itself across (or down, on mobile) when it enters view. */
export function DrawLine({ className, vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      data-reveal=""
      className={className}
      style={{ transformOrigin: vertical ? "top" : "left" }}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
    />
  );
}

/** Applies the visitor's reduced-motion preference to every animation below it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
