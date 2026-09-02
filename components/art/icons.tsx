import type { SVGProps } from "react";

/**
 * lucide-react has no TikTok glyph, so it is drawn here to the same spec as
 * the rest of the icon set — 24x24 box, 2px round stroke, no fill — rather
 * than dropping a solid brand mark next to outline icons.
 */
export function TikTok(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15 3.5V15a4.5 4.5 0 1 1-4.5-4.5" />
      <path d="M15 3.5c.7 2.9 2.9 5 5.8 5.3" />
    </svg>
  );
}
