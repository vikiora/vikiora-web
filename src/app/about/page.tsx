import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Eye } from "lucide-react";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal, WordReveal } from "@/components/animations/reveal";
import { Icon } from "@/components/ui/icon";
import { mission, values, vision } from "@/content/company";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Vikiora | AI Digital Growth",
  absoluteTitle: true,
  description:
    "Vikiora is a digital technology brand exploring artificial intelligence, software, and digital innovation. Learn about our mission, vision, and values.",
  path: "/about",
});

const story = [
  {
    label: "Curiosity",
    title: "It starts with a question.",
    text: "Every meaningful solution begins with curiosity — asking how something could work better, faster, or more simply.",
  },
  {
    label: "Exploration",
    title: "Then we explore.",
    text: "We study emerging technologies, experiment with new tools, and test which ideas hold real, practical value.",
  },
  {
    label: "Creation",
    title: "Ideas become experiences.",
    text: "Promising concepts are shaped into digital experiences, resources, and products designed to be genuinely useful.",
  },
  {
    label: "Evolution",
    title: "And the journey continues.",
    text: "Technology never stands still, and neither do we. Learning and refinement are part of everything we build.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vikiora"
        title={
          <>
            Curiosity Drives Innovation. <span className="text-gradient">Technology Makes It Possible.</span>
          </>
        }
        breadcrumbs={[{ name: "About", path: "/about" }]}
        description={
          <>
            <p>
              Vikiora is a digital technology brand focused on exploring the possibilities of artificial intelligence,
              software, and digital innovation.
            </p>
            <p>
              Our journey is driven by curiosity, a passion for technology, and the belief that meaningful digital
              solutions begin with thoughtful ideas.
            </p>
          </>
        }
        aside={
          <div className="relative mx-auto max-w-[22rem]">
            <div className="absolute inset-[15%] rounded-full bg-indigo/30 blur-[80px]" aria-hidden="true" />
            <Image
              src="/brand/vikiora-logo-stacked.png"
              alt="VIKIORA logo"
              width={1024}
              height={1024}
              preload
              sizes="(min-width: 1024px) 352px, 80vw"
              className="logo-feather-square relative w-full"
            />
          </div>
        }
      />

      {/* Mission & Vision */}
      <Section labelledBy="mission-title">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <div className="container-site grid gap-5 lg:grid-cols-2">
          {[
            { label: "Our Mission", text: mission, Icon: Compass },
            { label: "Our Vision", text: vision, Icon: Eye },
          ].map(({ label, text, Icon: I }, i) => (
            <Reveal key={label} delay={i * 0.1}>
              <article className="surface relative h-full overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12">
                <div
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-indigo/15 blur-[80px]"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
                    <I className="size-5" aria-hidden="true" strokeWidth={1.6} />
                  </span>
                  <h3 className="label-mono text-indigo-soft">{label}</h3>
                </div>
                <p className="mt-8 text-[clamp(1.35rem,1.1rem+1vw,2rem)] leading-snug font-medium tracking-tight text-fg">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Storytelling */}
      <Section labelledBy="story-title" className="bg-bg-2/40">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="label-mono text-indigo-soft">
                  <span className="text-muted">[01]</span> &nbsp;Our Story
                </p>
              </Reveal>
              <h2 id="story-title" className="mt-6 text-h2 font-semibold text-fg">
                <WordReveal text="A journey of exploration, creativity, and technology." />
              </h2>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-md text-lead text-fg-2">
                  Vikiora is at the beginning of its journey. Rather than a long history, we have a clear direction:
                  explore what intelligent technology makes possible and build things that matter.
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="relative space-y-6 lg:col-span-7">
            <span
              className="absolute top-4 bottom-4 left-[1.6rem] w-px bg-gradient-to-b from-indigo via-violet to-cyan opacity-40"
              aria-hidden="true"
            />
            {story.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.06} className="relative pl-16">
                <span className="absolute top-6 left-0 flex size-[3.25rem] items-center justify-center rounded-full border border-line-strong bg-bg font-mono text-xs text-indigo-soft">
                  0{i + 1}
                </span>
                <div className="surface rounded-2xl p-6 sm:p-8">
                  <p className="label-mono text-fg-2">{s.label}</p>
                  <h3 className="mt-3 text-h3 font-semibold text-fg">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-fg-2">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Values */}
      <Section labelledBy="values-title">
        <div className="container-site">
          <SectionHeader
            id="values-title"
            index="02"
            eyebrow="Our Values"
            title={
              <>
                The principles that <span className="text-gradient-accent">guide our work.</span>
              </>
            }
          />
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="group relative bg-bg p-7">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-soft to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft transition-colors group-hover:text-cyan">
                  <Icon name={v.icon} className="size-5" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-fg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{v.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <CtaPanel
        title={
          <>
            Curious about what we&apos;re <span className="text-gradient">exploring next?</span>
          </>
        }
        description="Follow our insights, explore our areas of focus, or start a conversation about an idea of your own."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Read Our Insights", href: "/insights" }}
      />
    </>
  );
}
