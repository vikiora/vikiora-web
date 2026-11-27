import { Reveal, WordReveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";

const principles = [
  { k: "Simpler", v: "Reduce complexity so technology feels natural to use." },
  { k: "Smarter", v: "Apply intelligence where it genuinely adds value." },
  { k: "More useful", v: "Focus on practical outcomes over novelty." },
];

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="relative py-24 sm:py-28 lg:py-36">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <Eyebrow index="01">Introducing Vikiora</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 hidden max-w-[16rem] font-mono text-xs leading-relaxed text-muted lg:block">
              A technology brand exploring artificial intelligence, software, and digital innovation.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <h2 id="intro-title" className="text-h2 font-semibold text-fg">
            <WordReveal text="Technology Should Move Ideas Forward." />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-lead text-fg-2">
              Technology is constantly evolving. At Vikiora, we believe its greatest value comes from making things
              simpler, smarter, and more useful. We explore emerging technologies and turn promising ideas into
              practical digital experiences.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.k} delay={0.1 + i * 0.08} className="bg-bg p-6">
                <p className="font-mono text-xs text-muted">0{i + 1}</p>
                <p className="mt-3 text-lg font-semibold text-fg">{p.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{p.v}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <ButtonLink href="/about" variant="secondary" arrow className="mt-10">
              Discover Vikiora
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
