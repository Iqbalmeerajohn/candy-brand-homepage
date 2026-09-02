import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { Sparkle } from "@/components/art/decor";
import { FLAVOURS } from "@/lib/data";
import type { Product } from "@/lib/types";

/**
 * Each card is themed from its product's flavour rather than from a class
 * chosen at the call site, so the four cards read as one system. The colours
 * arrive as CSS custom properties because Tailwind cannot build class names
 * from runtime values.
 */
export function ProductCard({ product }: { product: Product }) {
  const { Art, name, flavour, description, price, theme } = product;
  const { tint, accent, ink } = FLAVOURS[theme];

  return (
    <article
      style={{ "--tint": tint, "--accent": accent, "--flavour-ink": ink } as CSSProperties}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-brand-100 bg-white shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
    >
      {/* media */}
      <div className="relative aspect-square overflow-hidden bg-[var(--tint)]">
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[var(--accent)] opacity-25 transition-transform duration-[900ms] ease-out group-hover:rotate-45"
        />

        <Art className="absolute inset-[13%] h-[74%] w-[74%] transition-transform duration-300 ease-out group-hover:scale-[1.07] group-hover:-rotate-3" />

        {/* shine sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/40 opacity-0 transition-all duration-500 ease-out group-hover:left-[110%] group-hover:opacity-100"
        />

        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[0.68rem] font-extrabold tracking-[0.1em] text-[var(--flavour-ink)] uppercase backdrop-blur-sm">
          <Sparkle className="h-3 w-3" aria-hidden="true" />
          {flavour}
        </span>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl leading-tight font-semibold tracking-tight text-ink">
          {name}
        </h3>

        <p className="mt-2.5 flex-1 text-[0.925rem] leading-relaxed text-ink-soft">{description}</p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-brand-100 pt-4">
          <span className="font-display text-lg font-semibold tracking-tight text-ink">{price}</span>

          <a
            href="#contact"
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--tint)] px-4 py-2.5 text-sm font-extrabold text-[var(--flavour-ink)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-white"
          >
            Where to buy
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">— {name}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
