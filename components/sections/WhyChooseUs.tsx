import type { CSSProperties } from "react";

import { JellyBean, WrappedCandy } from "@/components/art/candies";
import { Sparkle } from "@/components/art/decor";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURES, FLAVOURS } from "@/lib/data";

/**
 * The page's one visual pivot: an inset white panel against the tinted ground,
 * with flavour-tinted cards inside so the section reads differently from the
 * white product cards that precede it.
 */
export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="relative py-20 md:py-28 lg:py-32">
      <Container>
        <div className="relative">
          {/* scenery, sitting on the panel corners like stickers */}
          <WrappedCandy
            body="#38bdf8"
            wrapper="#e2f4fe"
            className="animate-float-mid absolute -top-9 -left-9 z-20 hidden h-28 w-28 -rotate-12 lg:block"
          />
          <JellyBean
            fill="#f59e0b"
            className="animate-float-slow absolute -right-8 -bottom-8 z-20 hidden h-24 w-24 rotate-12 lg:block"
            style={{ animationDelay: "0.9s" }}
          />

          <div className="relative z-10 overflow-hidden rounded-[36px] border border-brand-100 bg-white px-6 py-14 shadow-[var(--shadow-soft)] sm:rounded-[48px] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <Sparkle
              className="animate-twinkle absolute top-10 right-10 hidden h-8 w-8 text-brand-100 sm:block"
              aria-hidden="true"
            />

            <Reveal>
              <SectionHeading
                id="why-heading"
                eyebrow="Why CHOMPY"
                title={
                  <>
                    What makes a CHOMPY a <span className="text-brand-600">CHOMPY</span>.
                  </>
                }
                subtitle="We are a small team that cares a lot about a small thing. Here is what that actually means for what ends up in your hand."
              />
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {FEATURES.map((feature, index) => {
                const { tint, accent, ink } = FLAVOURS[feature.theme];
                const { Icon } = feature;

                return (
                  <Reveal key={feature.id} delay={index * 0.07} className="h-full">
                    <div
                      style={
                        { "--tint": tint, "--accent": accent, "--flavour-ink": ink } as CSSProperties
                      }
                      className="group flex h-full flex-col rounded-[26px] bg-[var(--tint)] p-6 transition-transform duration-300 ease-out hover:-translate-y-1.5"
                    >
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--accent)] shadow-[var(--shadow-soft)] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105">
                        <Icon className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
                      </span>

                      <h3 className="font-display mt-5 text-xl leading-tight font-semibold tracking-tight text-[var(--flavour-ink)]">
                        {feature.title}
                      </h3>

                      <p className="mt-2.5 text-[0.925rem] leading-relaxed text-ink-soft">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
