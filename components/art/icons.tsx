import type { SVGProps } from "react";

/**
 * lucide-react 1.x dropped its brand glyphs, so the three social marks are
 * drawn here to lucide's own spec — 24x24 box, 2px round stroke, no fill — so
 * they sit beside the rest of the icon set without a style clash.
 */

const STROKE: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

export function Instagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...STROKE} {...props}>
      <rect x={2} y={2} width={20} height={20} rx={5.5} />
      <circle cx={12} cy={12} r={4.2} />
      <circle cx={17.6} cy={6.4} r={0.9} fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...STROKE} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
    </svg>
  );
}

export function TikTok(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...STROKE} {...props}>
      <path d="M15 3.5V15a4.5 4.5 0 1 1-4.5-4.5" />
      <path d="M15 3.5c.7 2.9 2.9 5 5.8 5.3" />
    </svg>
  );
}
