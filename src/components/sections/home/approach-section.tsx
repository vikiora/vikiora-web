import { Section, SectionHeader } from "@/components/ui/section";
import { ApproachTimeline } from "@/components/sections/home/approach-timeline";

export function ApproachSection() {
  return (
    <Section id="approach" labelledBy="approach-title">
      <div className="container-site">
        <SectionHeader
          id="approach-title"
          index="03"
          eyebrow="How We Think"
          align="center"
          title={
            <>
              From Ideas to <span className="text-gradient-accent">Intelligent Experiences.</span>
            </>
          }
        />
        <ApproachTimeline />
      </div>
    </Section>
  );
}
