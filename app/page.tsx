import { About } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/FinalCta";
import { FlavorTicker } from "@/components/sections/FlavorTicker";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Products } from "@/components/sections/Products";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-brand-600 px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <FlavorTicker />
        <Products />
        <WhyChooseUs />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
