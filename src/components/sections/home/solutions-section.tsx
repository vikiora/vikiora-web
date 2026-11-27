import { Reveal } from "@/components/animations/reveal";
import { ServiceCard } from "@/components/cards/service-card";
import { Section, SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

/** Asymmetric bento: wide/narrow alternating rows on desktop. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function SolutionsSection() {
  return (
    <Section id="solutions" labelledBy="solutions-title" className="bg-bg-2/40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" aria-hidden="true" />
      <div className="container-site">
        <SectionHeader
          id="solutions-title"
          index="02"
          eyebrow="What We Do"
          title={
            <>
              Intelligence Meets <span className="text-gradient-accent">Possibility.</span>
            </>
          }
          aside={
            <>
              <p>
                From intelligent automation to modern software, we explore technologies that help people and businesses
                move forward.
              </p>
              <TextLink href="/solutions" className="mt-6">
                View all solutions
              </TextLink>
            </>
          }
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 0.08} className={cn(spans[i])}>
              <ServiceCard service={service} featured={i === 0 || i === 3} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
