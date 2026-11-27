import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

/**
 * Inner-page hero. Uses CSS entrance animations (no JS) so the heading is
 * the fast, stable LCP element.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pt-[76px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_30%_0%,#000_30%,transparent_80%)]" />
        <div className="absolute -top-48 left-[-10%] size-[40rem] animate-aurora rounded-full bg-indigo/20 blur-[130px]" />
        <div className="absolute top-0 right-[-10%] size-[30rem] animate-aurora rounded-full bg-violet/10 blur-[120px] [animation-delay:-8s]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>

      <div
        className={`container-site relative grid gap-12 pt-12 pb-20 sm:pt-16 lg:pb-28 ${aside ? "lg:grid-cols-[1.25fr_0.75fr] lg:items-end" : ""}`}
      >
        <div>
          <div className="animate-rise">
            <Breadcrumbs items={breadcrumbs} />
          </div>
          <p className="label-mono flex animate-rise items-center gap-3 text-indigo-soft [animation-delay:60ms]">
            <span className="h-px w-8 bg-gradient-to-r from-indigo to-transparent" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 id="page-title" className="mt-6 max-w-4xl animate-rise text-h1 font-semibold text-fg [animation-delay:120ms]">
            {title}
          </h1>
          {description && (
            <div className="mt-7 max-w-2xl animate-rise space-y-4 text-lead text-fg-2 [animation-delay:200ms]">
              {description}
            </div>
          )}
          {children && <div className="mt-10 animate-rise [animation-delay:280ms]">{children}</div>}
        </div>
        {aside && <div className="animate-rise [animation-delay:240ms]">{aside}</div>}
      </div>
    </section>
  );
}
