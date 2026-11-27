import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Service } from "@/types/content";
import { Icon } from "@/components/ui/icon";
import { Spotlight } from "@/components/animations/spotlight";
import { ServiceArt } from "@/components/visuals/service-art";
import { cn } from "@/lib/utils";

const accents: Record<Service["id"], string> = {
  ai: "from-indigo/25 via-violet/10",
  software: "from-cyan/15 via-indigo/10",
  growth: "from-violet/20 via-indigo/5",
  products: "from-indigo/15 via-cyan/10",
};

/** Bento-style service card. `featured` cards get a larger illustration area. */
export function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  return (
    <Spotlight className="group h-full rounded-3xl">
      <article
        className={cn(
          "surface relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-500 ease-out-expo",
          "hover:-translate-y-1 hover:border-indigo-soft/30",
        )}
      >
        <div
          className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent opacity-70", accents[service.id])}
          aria-hidden="true"
        />

        <div
          className={cn(
            "relative border-b border-line bg-bg-2/50",
            featured ? "aspect-[16/9] lg:aspect-[16/8]" : "aspect-[16/8]",
          )}
        >
          <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="absolute inset-0 p-6 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
            <ServiceArt id={service.id} />
          </div>
          <span className="absolute top-4 left-4 font-mono text-[0.68rem] tracking-[0.18em] text-fg-2">{service.code}</span>
        </div>

        <div className="relative flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-elevated text-indigo-soft">
              <Icon name={service.icon} className="size-5" />
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 text-muted transition-all duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
            />
          </div>
          <h3 className="mt-6 text-h3 font-semibold text-fg">
            <Link href={service.href} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
              {service.title}
            </Link>
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-2">{service.summary}</p>
          <ul className="mt-6 grid gap-2.5 pt-1 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-fg-2">
                <Check className="size-3.5 shrink-0 text-cyan" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Spotlight>
  );
}
