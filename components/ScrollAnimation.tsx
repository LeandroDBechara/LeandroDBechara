"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type ScrollAnimationProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "article" | "li";
};

/** Reveal on scroll: fades and lifts 24px once the element enters the viewport. */
export function ScrollAnimation({ children, delay = 0, className, as = "div" }: ScrollAnimationProps) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -64px 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </Component>
  );
}
