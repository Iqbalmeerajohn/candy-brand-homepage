import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/data";

export function Products() {
  return (
    <section id="products" className="relative py-20 md:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The sweet stuff"
            title={
              <>
                Four favorites to <span className="text-brand-600">start</span> with.
              </>
            }
            subtitle="Every CHOMPY sweet is its own little character, with its own flavor and its own personality. These four are where most people begin."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.07} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
