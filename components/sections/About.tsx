import { Heart } from "lucide-react";

import { ChocoCloud, JellyBean, WrappedCandy } from "@/components/art/candies";
import { Blob, Sparkle, Star } from "@/components/art/decor";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STATS } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 md:py-28 lg:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ---------------------------------------------------------- */}
          {/* Candy scene — second on mobile so the heading leads         */}
          {/* ---------------------------------------------------------- */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[440px]">
              <div className="relative aspect-square rounded-[44px] border border-brand-100 bg-white shadow-[var(--shadow-soft)]">
                <Blob className="animate-spin-slow absolute inset-[8%] h-[84%] w-[84%] text-mint-tint" />

                <ChocoCloud className="animate-float-slow absolute inset-[18%] h-[64%] w-[64%] drop-shadow-[0_16px_24px_rgba(124,69,38,0.22)]" />

                <JellyBean
                  fill="#10b981"
                  className="animate-float-mid absolute top-[12%] left-[9%] h-[20%] w-[20%]"
                />
                <JellyBean
                  fill="#f59e0b"
                  className="animate-float-fast absolute right-[10%] bottom-[16%] h-[18%] w-[18%]"
                  style={{ animationDelay: "0.8s" }}
                />
                <WrappedCandy
                  body="#a855f7"
                  wrapper="#f6eaff"
                  className="animate-drift absolute top-[16%] right-[6%] h-[22%] w-[22%]"
                  style={{ animationDelay: "0.4s" }}
                />

                <Sparkle
                  className="animate-twinkle absolute bottom-[14%] left-[14%] h-6 w-6 text-brand-300"
                  style={{ animationDelay: "1s" }}
                />
                <Star
                  className="animate-twinkle absolute top-[44%] left-[4%] h-5 w-5 text-lemon"
                  style={{ animationDelay: "1.8s" }}
                />
              </div>

              {/* overlapping badge */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:-right-4 sm:bottom-6 sm:left-auto sm:translate-x-0">
                <div className="animate-float-xs flex items-center gap-2.5 rounded-full border border-brand-100 bg-white px-5 py-3 shadow-[var(--shadow-lift)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Heart className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-tight font-extrabold text-ink">
                    Sweetly crafted
                    <span className="block text-xs font-bold text-ink-faint">for happy moments</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---------------------------------------------------------- */}
          {/* Copy                                                        */}
          {/* ---------------------------------------------------------- */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title={
                  <>
                    Made for little moments of{" "}
                    <span className="text-brand-600">happiness</span>.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-base text-ink-soft sm:text-lg">
                CHOMPY started with one stubborn idea: candy should have a personality. So every
                sweet we make gets its own flavor, its own color, and a face worth smiling back
                at.
              </p>
              <p className="mt-4 max-w-xl text-base text-ink-soft sm:text-lg">
                Twenty-five flavors later, that has not changed. We are still a small team making
                small things, for the small moments that deserve something sweet.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-brand-100 bg-white px-3 py-5 text-center shadow-[var(--shadow-soft)] sm:px-4"
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="font-display block text-3xl leading-none font-semibold tracking-tight text-brand-600 sm:text-4xl">
                        {stat.value}
                      </span>
                      <span className="mt-2 block text-xs leading-tight font-bold text-ink-faint sm:text-sm">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
