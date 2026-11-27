import { Reveal, WordReveal } from "@/components/animations/reveal";

export function VisionSection() {
  return (
    <section aria-labelledby="vision-title" className="relative isolate overflow-hidden py-28 sm:py-36 lg:py-48">
      {/* Perspective horizon grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(99,102,241,0.28),transparent_70%)]" />
        <div className="absolute inset-x-[-50%] bottom-0 h-[55%] [perspective:600px]">
          <div className="bg-grid absolute inset-0 origin-bottom [transform:rotateX(62deg)] [mask-image:linear-gradient(to_top,#000_10%,transparent_85%)]" />
        </div>
        <div className="absolute inset-x-0 top-[45%] h-px bg-gradient-to-r from-transparent via-indigo-soft/50 to-transparent" />
        <div className="absolute top-[45%] left-1/2 h-40 w-[40rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[100px]" />
      </div>

      <div className="container-site text-center">
        <Reveal>
          <p className="label-mono text-indigo-soft">
            <span className="text-muted">[06]</span> &nbsp;Our Vision
          </p>
        </Reveal>
        <h2 id="vision-title" className="mx-auto mt-8 max-w-5xl text-h1 font-semibold text-fg">
          <WordReveal text="The Future Is Not Just Something We Watch." />{" "}
          <WordReveal text="It's Something We Build." className="text-gradient" delay={0.35} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-2xl text-lead text-fg-2">
            Vikiora represents a continuous journey of exploration, creativity, and technology. Our vision is to build
            meaningful digital experiences and discover new ways intelligent technology can improve how we work,
            create, and grow.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
