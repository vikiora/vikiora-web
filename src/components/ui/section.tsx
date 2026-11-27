import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

/** Mono eyebrow label with an index marker, e.g. "[03] WHAT WE DO". */
export function Eyebrow({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("label-mono flex items-center gap-3 text-indigo-soft", className)}>
      {index && <span className="text-muted">[{index}]</span>}
      <span className="h-px w-8 bg-gradient-to-r from-indigo to-transparent" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-24 sm:py-28 lg:py-36", className)}>
      {children}
    </section>
  );
}

export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  aside,
}: {
  id: string;
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  aside?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-14 grid gap-8 lg:mb-20",
        aside ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end" : "",
        centered && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div>
        <Reveal>
          <Eyebrow index={index} className={cn(centered && "justify-center")}>
            {eyebrow}
          </Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 id={id} className="mt-6 text-h2 font-semibold text-fg">
            {title}
          </h2>
        </Reveal>
        {description && !aside && (
          <Reveal delay={0.12}>
            <p className={cn("mt-6 max-w-2xl text-lead text-fg-2", centered && "mx-auto")}>{description}</p>
          </Reveal>
        )}
      </div>
      {aside && (
        <Reveal delay={0.12}>
          <div className="text-lead text-fg-2">{aside}</div>
        </Reveal>
      )}
    </div>
  );
}
