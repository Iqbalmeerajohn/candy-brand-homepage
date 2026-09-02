"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * `reducedMotion="user"` makes Framer Motion drop transform and layout
 * animations for visitors who ask for reduced motion, keeping only opacity.
 * Paired with the CSS media query in globals.css, that covers both the JS and
 * CSS halves of the page's motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
