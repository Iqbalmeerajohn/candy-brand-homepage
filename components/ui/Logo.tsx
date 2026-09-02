import { BRAND } from "@/lib/data";

/**
 * Wordmark used in the navbar and the footer. The mark is a swirl lolly drawn
 * at icon scale so it stays legible at 28px and doubles as the favicon.
 */
export function Logo({
  className = "",
  tone = "ink",
}: {
  className?: string;
  /** `ink` on light grounds, `light` on the brand-coloured footer. */
  tone?: "ink" | "light";
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true" focusable="false">
        <circle cx={12} cy={12} r={11} fill="#e11d48" />
        <path
          d="M12 12a2.5 2.5 0 0 1 5 0 5 5 0 0 1-10 0 7.5 7.5 0 0 1 15 0"
          fill="none"
          stroke="#fff1f2"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[1.4rem] leading-none font-semibold tracking-[-0.03em] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
