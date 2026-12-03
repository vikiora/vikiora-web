import type { Metadata } from "next";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import { ProductExplorer } from "@/components/sections/products/product-explorer";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Icon } from "@/components/ui/icon";
import { productCategories, products } from "@/content/products";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Discover Vikiora's digital products — including Vikiora Invites, plus AI-powered tools, digital knowledge resources, and intelligent applications in development.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Discover <span className="text-gradient">What&apos;s Possible.</span>
          </>
        }
        breadcrumbs={[{ name: "Products", path: "/products" }]}
        description={
          <p>Vikiora is exploring digital products that combine technology, creativity, and practical value.</p>
        }
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-4 py-2 text-sm text-fg-2">
          <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-300" aria-hidden="true" />
          Vikiora Invites is live — more products are in development and exploration.
        </p>
      </PageHero>

      <Section labelledBy="categories-title" className="pb-0 sm:pb-0 lg:pb-0">
        <div className="container-site">
          <SectionHeader
            id="categories-title"
            index="01"
            eyebrow="Product Categories"
            title={
              <>
                Four directions, <span className="text-gradient-accent">one purpose.</span>
              </>
            }
            description="Our product thinking is organised around four categories. Each will grow as concepts mature into real releases."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map((c, i) => {
              const count = products.filter((p) => p.category === c.name).length;
              return (
                <Reveal as="li" key={c.name} delay={i * 0.06}>
                  <div className="surface h-full rounded-2xl p-6">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <h3 className="mt-6 text-lg font-semibold text-fg">{c.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-2">{c.description}</p>
                    <p className="mt-5 font-mono text-[0.7rem] tracking-[0.14em] text-fg-2 uppercase">
                      {count > 0 ? `${count} product${count > 1 ? "s" : ""}` : "Planned"}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section labelledBy="showcase-title">
        <div className="container-site">
          <SectionHeader
            id="showcase-title"
            index="02"
            eyebrow="Showcase"
            title={
              <>
                Products <span className="text-gradient-accent">&amp; concepts.</span>
              </>
            }
          />
          <ProductExplorer />
        </div>
      </Section>

      <CtaPanel
        title={
          <>
            Interested in what we&apos;re <span className="text-gradient">building?</span>
          </>
        }
        description="If one of these directions resonates with you — as a future user, collaborator, or partner — we'd be glad to hear from you."
        primary={{ label: "Get in Touch", href: "/contact?category=digital-products" }}
        secondary={{ label: "Read Our Insights", href: "/insights" }}
      />
    </>
  );
}
