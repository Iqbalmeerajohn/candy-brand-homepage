import { ArrowRight } from "lucide-react";

import { ChocoCloud, FizzyRing, JellyBean, RainbowPop, WrappedCandy } from "@/components/art/candies";
import { Sparkle, Star } from "@/components/art/decor";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section className="pb-20 md:pb-28 lg:pb-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-brand-700 px-6 py-16 text-center sm:rounded-[48px] sm:px-10 sm:py-20 lg:py-24">
            {/* depth */}
            <span
              aria-hidden="true"
              className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-brand-500/60 blur-3xl"
            />
            <span
              aria-hidden="true"
              className="absolute -right-16 -bottom-28 h-80 w-80 rounded-full bg-grape/30 blur-3xl"
            />

            {/* candy scenery */}
            {/* On a 280px-wide card the full-size decorations cross the content
                column, so they shrink to corner accents below sm. */}
            <RainbowPop className="animate-float-mid absolute -top-2 -left-2 h-16 w-16 opacity-90 sm:-top-6 sm:-left-8 sm:h-40 sm:w-40 lg:-top-4 lg:left-6" />
            {/* hidden below sm: the CTA buttons go full-width there, so any
                bottom-right decoration lands on top of "Find a store" */}
            <ChocoCloud className="animate-float-slow absolute hidden sm:-right-6 sm:-bottom-10 sm:block sm:h-32 sm:w-32 lg:-right-4 lg:-bottom-10 lg:h-44 lg:w-44" />
            <FizzyRing
              className="animate-float-fast absolute top-[58%] left-[4%] hidden h-24 w-24 xl:block"
              style={{ animationDelay: "0.7s" }}
            />
            <WrappedCandy
              body="#fbbf24"
              wrapper="#fff4dd"
              className="animate-drift absolute top-[14%] right-[6%] hidden h-24 w-24 xl:block"
            />
            <JellyBean
              fill="#10b981"
              className="animate-float-mid absolute top-[8%] right-[26%] hidden h-16 w-16 lg:block"
              style={{ animationDelay: "1.1s" }}
            />

            <Star
              className="animate-twinkle absolute top-[22%] left-[22%] hidden h-6 w-6 text-brand-200 sm:block"
              style={{ animationDelay: "0.5s" }}
            />
            <Sparkle
              className="animate-twinkle absolute right-[20%] bottom-[18%] hidden h-7 w-7 text-brand-100 sm:block"
              style={{ animationDelay: "1.4s" }}
            />

            {/* copy */}
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-eyebrow inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-brand-100 backdrop-blur-sm">
                <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
                One last thing
              </p>

              <h2 className="text-section mt-6 text-white">
                Ready for something <span className="text-lemon-light">sweet</span>?
              </h2>

              <p className="mx-auto mt-5 max-w-md text-base text-brand-100 sm:text-lg">
                Your next favorite candy is already on the shelf. Go find out which one it is.
              </p>

              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Button href="#products" size="lg" variant="invert">
                  Explore the Sweet World
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
                <Button href="#contact" size="lg" variant="outline">
                  Find a store
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
