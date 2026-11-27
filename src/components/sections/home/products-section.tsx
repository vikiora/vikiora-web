import { Reveal } from "@/components/animations/reveal";
import { ProductCard } from "@/components/cards/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { products } from "@/content/products";

export function ProductsSection() {
  return (
    <Section id="products" labelledBy="products-title">
      <div className="container-site">
        <SectionHeader
          id="products-title"
          index="05"
          eyebrow="Our Digital Universe"
          title={
            <>
              Ideas That Can <span className="text-gradient-accent">Become Products.</span>
            </>
          }
          aside={
            <p>
              We are exploring digital products and resources that bring useful ideas, technology, and knowledge closer
              to everyday life.
            </p>
          }
        />

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal as="li" key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-muted">
              These are concepts and directions in development. Nothing shown here is available for purchase or
              download yet.
            </p>
            <ButtonLink href="/products" variant="secondary" arrow>
              Explore Our Products
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
