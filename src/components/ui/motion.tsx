"use client";

import type { PointerEvent, ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 220,
  damping: 28,
  mass: 1,
};

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {children}
    </MotionConfig>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function HeaderMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.header
      className={className}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: LUXURY_EASE }}
    >
      {children}
    </motion.header>
  );
}

export function HeroIntro({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.75, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MaskedLine({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <span className="masked-line">
      <motion.span
        className="masked-line-inner"
        initial={{ y: "106%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.82, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function updateSpotlight(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty("--mx", `${x}px`);
  event.currentTarget.style.setProperty("--my", `${y}px`);
}

export function SpotlightSurface({
  children,
  className,
  id,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
}) {
  const classes = className ? `spotlight ${className}` : "spotlight";

  if (as === "section") {
    return (
      <section id={id} className={classes} onPointerMove={updateSpotlight}>
        {children}
      </section>
    );
  }

  return (
    <div id={id} className={classes} onPointerMove={updateSpotlight}>
      {children}
    </div>
  );
}
