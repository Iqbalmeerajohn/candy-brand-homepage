import { Sparkle, Star } from "@/components/art/decor";
import { FLAVOR_TICKER } from "@/lib/data";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {FLAVOR_TICKER.map((flavor, index) => {
        // Alternating separators give the strip a rhythm, so it reads as brand
        // decoration rather than the same bullet repeated eight times.
        const Mark = index % 2 === 0 ? Sparkle : Star;
        return (
          <li key={flavor} className="flex shrink-0 items-center gap-10 sm:gap-14">
            <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap text-white sm:text-2xl">
              {flavor}
            </span>
            <Mark
              className={`shrink-0 ${index % 2 === 0 ? "h-4 w-4 text-brand-200" : "h-3.5 w-3.5 text-lemon-light"}`}
              aria-hidden="true"
            />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Flavour marquee between the story and the shelf. The strip is duplicated so
 * the loop is seamless; the copy is hidden from assistive tech so the flavour
 * list is announced once rather than twice.
 */
export function FlavorTicker() {
  return (
    <div className="relative overflow-hidden py-2" aria-label="Our flavors">
      <div className="-mx-4 w-[calc(100%+2rem)] -rotate-[1.4deg] bg-brand-600 py-4 shadow-[var(--shadow-soft)]">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex min-w-max">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
