"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Scroll reveal used across every section: fade up, once, triggered slightly
 * before the element reaches the fold.
 *
 * Reduced motion is handled globally by <MotionProvider reducedMotion="user">,
 * which strips the transform and leaves a plain fade — so this component does
 * not branch on a media query and cannot cause a hydration mismatch.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
