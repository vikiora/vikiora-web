import { Reveal } from "@/components/animations/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { Icon } from "@/components/ui/icon";
import { technologies } from "@/content/home";

/** Deterministic signal-trace pattern, different for each tile. */
function SignalTrace({ seed }: { seed: number }) {
  const points: string[] = [];
  let y = 40;
  for (let x = 0; x <= 300; x += 20) {
    const v = Math.sin((x + seed * 37) / (18 + seed * 3)) * 14 + Math.cos((x * (seed + 1)) / 41) * 8;
    y = 40 + v;
    points.push(`${x},${y.toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="h-16 w-full" aria-hidden="true">
      <polyline points={points.join(" ")} fill="none" stroke="url(#sig-g)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="1.6"
        strokeDasharray="14 186"
        vectorEffect="non-scaling-stroke"
        className="animate-dash"
        style={{ animationDelay: `${seed * -1.1}s` }}
      />
    </svg>
  );
}

export function TechnologySection() {
  return (
    <Section id="technology" labelledBy="technology-title" className="overflow-hidden bg-bg-2/40">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="sig-g" x1="0" x2="1">
            <stop offset="0" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.8" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container-site relative">
        <SectionHeader
          id="technology-title"
          index="04"
          eyebrow="Powered by Possibility"
          title={
            <>
              Exploring the Technologies <span className="text-gradient-accent">Shaping Tomorrow.</span>
            </>
          }
          description="We believe the future belongs to those who explore, experiment, and build with purpose."
        />

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, i) => (
            <Reveal as="li" key={tech.id} delay={(i % 3) * 0.07} className="group relative bg-bg p-7 sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_circle_at_0%_0%,rgba(99,102,241,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft transition-colors group-hover:text-cyan">
                  <Icon name={tech.icon} className="size-5" />
                </span>
                <span className="font-mono text-xs tracking-[0.2em] text-muted">
                  {tech.code}/{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="relative mt-6 opacity-70 transition-opacity group-hover:opacity-100">
                <SignalTrace seed={i + 1} />
              </div>
              <h3 className="relative mt-4 text-xl font-semibold tracking-tight text-fg">{tech.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-fg-2">{tech.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
