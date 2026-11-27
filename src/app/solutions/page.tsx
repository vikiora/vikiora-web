import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ServiceArt } from "@/components/visuals/service-art";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Solutions",
  description:
    "Explore Vikiora's areas of focus: AI solutions and automation, software development, digital growth, and digital products.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={
          <>
            Technology Solutions for a <span className="text-gradient">Changing World.</span>
          </>
        }
        breadcrumbs={[{ name: "Solutions", path: "/solutions" }]}
        description={
          <p>
            Explore how intelligent technology, modern software, and digital innovation can create new opportunities.
          </p>
        }
        aside={
          <nav aria-label="Solutions on this page" className="surface rounded-3xl p-3">
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`#${s.id}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="flex items-center gap-3 text-sm text-fg-2 group-hover:text-fg">
                      <Icon name={s.icon} className="size-4 text-indigo-soft" />
                      {s.title}
                    </span>
                    <span className="font-mono text-[0.68rem] text-muted">{s.code}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="relative py-12 sm:py-20">
        <div className="container-site space-y-6 lg:space-y-8">
          {services.map((service, i) => {
            const reversed = i % 2 === 1;
            return (
              <section
                key={service.id}
                id={service.id}
                aria-labelledby={`${service.id}-title`}
                className="scroll-mt-28"
              >
                <Reveal>
                  <div className="surface relative grid overflow-hidden rounded-[2rem] lg:grid-cols-2">
                    <div
                      className={cn(
                        "relative flex min-h-[260px] items-center justify-center border-b border-line bg-bg-2/60 p-8 lg:min-h-full lg:border-b-0",
                        reversed ? "lg:order-2 lg:border-l" : "lg:border-r",
                      )}
                    >
                      <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.18),transparent_65%)]" aria-hidden="true" />
                      <div className="relative w-full max-w-md">
                        <ServiceArt id={service.id} />
                      </div>
                      <span className="absolute top-6 left-6 font-mono text-xs tracking-[0.2em] text-fg-2">
                        {service.code}
                      </span>
                    </div>

                    <div className="p-8 sm:p-10 lg:p-14">
                      <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                        <Icon name={service.icon} className="size-5" />
                      </span>
                      <h2 id={`${service.id}-title`} className="mt-8 text-h2 font-semibold text-fg">
                        {service.title}
                      </h2>
                      <p className="mt-5 text-lead text-fg-2">{service.detail}</p>

                      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                        {service.capabilities.map((c) => (
                          <li key={c.title}>
                            <p className="flex items-center gap-2.5 font-medium text-fg">
                              <Check className="size-4 shrink-0 text-cyan" aria-hidden="true" />
                              {c.title}
                            </p>
                            <p className="mt-2 pl-6.5 text-sm leading-relaxed text-fg-2">{c.description}</p>
                          </li>
                        ))}
                      </ul>

                      <ButtonLink href={service.cta.href} arrow className="mt-10">
                        {service.cta.label}
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>
              </section>
            );
          })}

          <Reveal>
            <p className="mx-auto max-w-2xl pt-6 text-center text-sm text-muted">
              These are areas of capability and focus that Vikiora is actively developing. Availability and scope for
              specific projects are discussed individually.
            </p>
          </Reveal>
        </div>
      </div>

      <CtaPanel
        title={
          <>
            Exploring an idea? <span className="text-gradient">Let&apos;s talk it through.</span>
          </>
        }
        description="Share what you have in mind — an early concept, a process you want to simplify, or software you'd like to build. We'll reply personally."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Explore Products", href: "/products" }}
      />
    </>
  );
}
