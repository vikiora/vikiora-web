import { ButtonLink } from "@/components/ui/button";
import { HeroVisual } from "@/components/visuals/hero-visual";
import { heroFocusAreas } from "@/content/home";

/** Hero uses CSS-only entrance animations so text paints immediately (good LCP, no JS needed). */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-[76px]">
      {/* Layered background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <div className="absolute -top-40 -left-40 size-[42rem] animate-aurora rounded-full bg-indigo/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 size-[36rem] animate-aurora rounded-full bg-violet/15 blur-[140px] [animation-delay:-6s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-site relative grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:min-h-[calc(100svh-76px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-20">
        <div className="relative z-10">
          <p
            className="inline-flex animate-rise items-center gap-3 rounded-full border border-line-strong bg-white/[0.03] py-1.5 pr-4 pl-2 font-mono text-[0.7rem] tracking-[0.2em] text-fg-2 uppercase backdrop-blur-sm sm:text-xs"
          >
            <span className="flex size-5 items-center justify-center rounded-full bg-indigo/20">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-cyan" aria-hidden="true" />
            </span>
            AI <span className="text-indigo-soft">•</span> Technology <span className="text-indigo-soft">•</span> Innovation
          </p>

          <h1 id="hero-title" className="mt-8 text-display font-semibold text-fg">
            <span className="block animate-rise [animation-delay:80ms]">Building a Smarter</span>
            <span className="text-gradient block animate-rise pb-[0.06em] [animation-delay:160ms]">Digital Future.</span>
          </h1>

          <p className="mt-7 animate-rise text-h3 font-medium text-fg [animation-delay:260ms]">
            Where Intelligence Meets <span className="text-gradient-accent">Innovation.</span>
          </p>

          <p className="mt-5 max-w-xl animate-rise text-lead text-fg-2 [animation-delay:340ms]">
            Vikiora brings together artificial intelligence, software, and digital innovation to transform ideas into
            meaningful digital experiences.
          </p>

          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:420ms] sm:flex-row sm:items-center">
            <ButtonLink href="/solutions" size="lg" arrow>
              Explore Our Solutions
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Let&apos;s Talk
            </ButtonLink>
          </div>
        </div>

        <div className="relative animate-fade [animation-delay:150ms]">
          <HeroVisual />
        </div>
      </div>

      {/* Focus-area ticker */}
      <div className="relative border-y border-line bg-bg-2/40">
        <div className="mask-fade-x overflow-hidden py-5" aria-label="Areas of focus">
          <ul className="flex w-max animate-marquee gap-12 pr-12 motion-reduce:animate-none">
            {[...heroFocusAreas, ...heroFocusAreas].map((area, i) => (
              <li
                key={`${area}-${i}`}
                aria-hidden={i >= heroFocusAreas.length ? true : undefined}
                className="flex items-center gap-12 font-mono text-xs tracking-[0.22em] whitespace-nowrap text-muted uppercase"
              >
                {area}
                <span className="size-1 rotate-45 bg-indigo-soft/70" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
