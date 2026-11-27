import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/sections/shared/page-hero";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

/** Shared layout for legal templates with a table of contents and a review notice. */
export function LegalPage({
  title,
  path,
  name,
  intro,
  sections,
  lastUpdated,
}: {
  title: string;
  path: string;
  name: string;
  intro: string;
  sections: LegalSection[];
  lastUpdated: string;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} breadcrumbs={[{ name, path }]} description={<p>{intro}</p>} />
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[15rem_1fr] lg:py-20">
        <aside className="hidden lg:block">
          <nav aria-label="Sections" className="sticky top-28">
            <p className="label-mono text-muted">Contents</p>
            <ol className="mt-5 space-y-3 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l border-transparent pl-4 text-sm text-fg-2 transition-colors hover:border-indigo-soft hover:text-fg"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <div role="note" className="mb-12 flex gap-4 rounded-2xl border border-[#fbbf24]/30 bg-[#fbbf24]/[0.06] p-5 sm:p-6">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#fcd34d]" aria-hidden="true" />
            <div className="text-sm leading-relaxed text-fg-2">
              <p className="font-semibold text-fg">Template — legal review required</p>
              <p className="mt-1">
                This document is a general template provided for an informational website. It has not been reviewed by
                a lawyer and must be checked and adapted by the business and qualified legal counsel before being
                relied upon.
              </p>
            </div>
          </div>

          <p className="font-mono text-xs tracking-[0.14em] text-muted uppercase">Last updated: {lastUpdated}</p>

          <div className="prose-vk mt-8">
            {sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>
                  {i + 1}. {s.title}
                </h2>
                <div className="mt-4 space-y-4">{s.content}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
