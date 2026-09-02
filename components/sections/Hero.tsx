import { ArrowRight } from "lucide-react";

import { FizzyRing, GummyBear, JellyBean, RainbowPop, WrappedCandy } from "@/components/art/candies";
import { Blob, Sparkle, Star } from "@/components/art/decor";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const TRUST = ["25+ flavors", "A face in every wrapper", "Made for happy moments"];

/**
 * Server component on purpose: the first screen ships no JavaScript. The
 * entrance is a CSS `rise` animation with staggered delays, and the ambient
 * float loops are CSS keyframes — both collapse under prefers-reduced-motion.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="candy-glow relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:flex lg:min-h-[94svh] lg:items-center lg:pt-32 lg:pb-20"
    >
      {/* ambient scenery */}
      <Star
        className="animate-twinkle absolute top-[22%] left-[6%] hidden h-5 w-5 text-brand-300 lg:block"
        style={{ animationDelay: "0.4s" }}
      />
      <Sparkle
        className="animate-twinkle absolute top-[62%] left-[3%] hidden h-7 w-7 text-grape lg:block"
        style={{ animationDelay: "1.2s" }}
      />
      <Sparkle
        className="animate-twinkle absolute top-[14%] right-[44%] hidden h-4 w-4 text-lemon lg:block"
        style={{ animationDelay: "2s" }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* ---------------------------------------------------------- */}
          {/* Copy                                                        */}
          {/* ---------------------------------------------------------- */}
          <div className="text-center lg:text-left">
            <p className="rise text-eyebrow inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-brand-600 shadow-[var(--shadow-soft)]">
              <Sparkle className="h-3.5 w-3.5" aria-hidden="true" />
              Big flavors, bigger smiles
            </p>

            <h1 className="rise text-hero mt-6 text-ink" style={{ animationDelay: "0.09s" }}>
              Big joy, in{" "}
              <span className="relative whitespace-nowrap text-brand-600">
                little bites
                <svg
                  viewBox="0 0 260 18"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-brand-300 sm:-bottom-2 sm:h-4"
                >
                  <path
                    d="M4 12c48-8 96-10 148-6 30 2 62 6 104 2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </h1>

            <p
              className="rise mx-auto mt-7 max-w-xl text-base text-ink-soft sm:text-lg lg:mx-0"
              style={{ animationDelay: "0.18s" }}
            >
              Colorful little treats made to turn an ordinary afternoon into something worth
              smiling about. Every sweet gets its own flavor, its own color and its own face.
            </p>

            <div
              className="rise mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
              style={{ animationDelay: "0.27s" }}
            >
              <Button href="#products" size="lg">
                Explore Our Candy
                <ArrowRight
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button href="#about" size="lg" variant="secondary">
                Meet CHOMPY
              </Button>
            </div>

            <ul
              className="rise mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-ink-faint lg:justify-start"
              style={{ animationDelay: "0.36s" }}
            >
              {TRUST.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Candy scene                                                 */}
          {/* ---------------------------------------------------------- */}
          <div className="rise relative mx-auto w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[520px]" style={{ animationDelay: "0.2s" }}>
            <div className="group relative aspect-square">
              <Blob className="animate-spin-slow absolute inset-0 h-full w-full text-brand-100" />
              <Blob className="absolute inset-[9%] h-[82%] w-[82%] text-brand-200/70" />

              {/* The one interactive delight: hovering anywhere on the scene makes
                  the bear tip. Float lives on the wrapper and the wiggle on the
                  child, so the two transforms never fight over the same element. */}
              <div className="animate-float-slow absolute inset-[15%] z-10">
                <GummyBear className="candy-idle-wiggle h-full w-full origin-[50%_72%] drop-shadow-[0_18px_28px_rgba(225,29,72,0.24)] group-hover:animate-wiggle" />
              </div>

              <RainbowPop
                className="animate-float-mid absolute -top-[3%] right-[0%] z-20 h-[36%] w-[36%] sm:right-[-3%] drop-shadow-[0_14px_22px_rgba(168,85,247,0.28)]"
                style={{ animationDelay: "0.5s" }}
              />
              <FizzyRing
                className="animate-float-fast absolute bottom-[1%] left-[1%] z-20 h-[31%] w-[31%] sm:left-[-6%] drop-shadow-[0_14px_22px_rgba(56,189,248,0.3)]"
                style={{ animationDelay: "1s" }}
              />
              <WrappedCandy
                className="animate-drift absolute top-[6%] left-[-9%] z-20 hidden h-[26%] w-[26%] sm:block"
                style={{ animationDelay: "0.3s" }}
              />
              <JellyBean
                fill="#10b981"
                className="animate-float-mid absolute right-[-2%] bottom-[12%] z-20 hidden h-[19%] w-[19%] sm:block"
                style={{ animationDelay: "1.4s" }}
              />

              <Sparkle
                className="animate-twinkle absolute top-[8%] left-[28%] h-6 w-6 text-lemon"
                style={{ animationDelay: "0.6s" }}
              />
              <Sparkle
                className="animate-twinkle absolute right-[16%] bottom-[6%] h-5 w-5 text-brand-400"
                style={{ animationDelay: "1.6s" }}
              />
              <Star
                className="animate-twinkle absolute top-[46%] right-[-4%] h-5 w-5 text-grape"
                style={{ animationDelay: "2.2s" }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
