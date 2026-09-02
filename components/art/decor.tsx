import type { SVGProps } from "react";

/**
 * Purely decorative scenery — sparkles, stars, bubbles and the organic blob
 * that sits behind the hero art. All are `aria-hidden`: they carry no meaning
 * and would only add noise to a screen reader.
 */

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M12 0c1.1 7 4 9.9 11 11-7 1.1-9.9 4-11 11-1.1-7-4-9.9-11-11C8 9.9 10.9 7 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M12 1.6 15 8.6l7.6.7-5.7 5 1.7 7.4L12 17.8 5.4 21.7l1.7-7.4-5.7-5 7.6-.7L12 1.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Bubble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <circle cx={12} cy={12} r={11} fill="currentColor" opacity={0.28} />
      <circle cx={12} cy={12} r={11} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.5} />
      <ellipse cx={8} cy={8} rx={3.4} ry={2.2} fill="#ffffff" opacity={0.75} transform="rotate(-30 8 8)" />
    </svg>
  );
}

/** Soft organic backdrop for the hero illustration. */
export function Blob(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M45 22q42-24 88-6t44 68q-2 50-42 74t-88 2Q10 136 10 92T45 22Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SCALLOP_VIEW_W = 1440;
const SCALLOP_W = 120;
const SCALLOP_BASE = 26;
const SCALLOP_COUNT = SCALLOP_VIEW_W / SCALLOP_W;

/**
 * Section divider: a scalloped edge, like the rim of a candy wrapper.
 *
 * The path is generated rather than hand-written so it provably spans the full
 * viewBox. A literal that comes up one scallop short leaves an unfilled strip
 * at the right edge, which `preserveAspectRatio="none"` then stretches into a
 * visible straight-edged gap. Every bump uses the same `q` so the scallops all
 * rise; alternating `q`/`t` dips half of them below the baseline and reads as
 * a wobble rather than a wrapper edge.
 */
const SCALLOP_PATH =
  `M0 48V${SCALLOP_BASE}` +
  `q${SCALLOP_W / 2} -${SCALLOP_BASE} ${SCALLOP_W} 0`.repeat(SCALLOP_COUNT) +
  "V48Z";

export function ScallopDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${SCALLOP_VIEW_W} 48`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={SCALLOP_PATH} fill="currentColor" />
    </svg>
  );
}
