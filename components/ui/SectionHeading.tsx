import type { ReactNode } from "react";

import { Sparkle } from "@/components/art/decor";

/**
 * Used by all four content sections. Its existence is why every section
 * heading shares the same eyebrow treatment, size, colour and rhythm.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  /** Set when a section uses `aria-labelledby` to point at this heading. */
  id?: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}>
      <p className="text-eyebrow inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-brand-600 shadow-[var(--shadow-soft)]">
        <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
        {eyebrow}
      </p>

      <h2 id={id} className="text-section mt-5 text-ink">
        {title}
      </h2>

      {subtitle ? (
        <p className={`mt-4 text-base text-ink-soft sm:text-lg ${centered ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
