import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/content";
import { Icon } from "@/components/ui/icon";
import { StatusBadge } from "@/components/ui/badge";
import { Spotlight } from "@/components/animations/spotlight";
import { cn } from "@/lib/utils";

/**
 * Product card supporting both live products (with external launch link) and
 * concept-stage products.
 */
export function ProductCard({ product, detailed = false }: { product: Product; detailed?: boolean }) {
  const isLive = product.status === "live";
  const hostLabel = product.href ? product.href.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : null;

  return (
    <Spotlight className="group h-full rounded-3xl">
      <article
        id={product.id}
        className={cn(
          "surface relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1",
          isLive ? "border-emerald-400/25 hover:border-emerald-400/50" : "hover:border-indigo-soft/30",
        )}
      >
        {/* Visual header frame */}
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-2/60">
          <div className="bg-grid absolute inset-0 opacity-60 [background-size:24px_24px]" aria-hidden="true" />
          <div
            className={cn(
              "absolute inset-6 rounded-xl border",
              isLive ? "border-emerald-400/30 bg-emerald-400/[0.03]" : "border-dashed border-indigo-soft/25",
            )}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div
              className={cn(
                "relative flex size-20 items-center justify-center rounded-2xl border border-line-strong bg-elevated/80 transition-transform duration-700 ease-out-expo group-hover:scale-105",
                isLive
                  ? "text-emerald-300 shadow-[0_0_60px_-10px_rgba(52,211,153,0.55)]"
                  : "text-indigo-soft shadow-[0_0_60px_-10px_rgba(99,102,241,0.6)]",
              )}
            >
              <Icon name={product.icon} className="size-8" strokeWidth={1.3} />
              <span
                className={cn(
                  "absolute -inset-3 rounded-[1.4rem] border",
                  isLive ? "border-emerald-400/20" : "border-indigo-soft/15",
                )}
              />
              <span
                className={cn(
                  "absolute -inset-7 rounded-[1.8rem] border",
                  isLive ? "border-emerald-400/[0.09]" : "border-indigo-soft/[0.07]",
                )}
              />
            </div>
          </div>
          <span className="absolute bottom-4 left-4 font-mono text-[0.65rem] tracking-[0.18em] text-fg-2 uppercase">
            {isLive ? (hostLabel ? `Live Product · ${hostLabel}` : "Live Product") : "Concept · Not yet available"}
          </span>
          <StatusBadge status={product.status} className="absolute top-4 right-4 bg-bg/70 backdrop-blur" />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="label-mono text-fg-2">{product.category}</p>
          <h3 className="mt-3 text-h3 font-semibold text-fg">{product.title}</h3>
          <p className={cn("mt-3 text-[0.95rem] leading-relaxed text-fg-2", (detailed || product.href) && "flex-1")}>
            {detailed ? product.description : product.summary}
          </p>
          {detailed && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
              {product.focus.map((f) => (
                <li key={f} className="rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-fg-2">
                  {f}
                </li>
              ))}
            </ul>
          )}
          {product.href && (
            <div className="mt-6 pt-4 border-t border-line/70">
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
              >
                <span>{product.ctaLabel ?? `Visit ${product.title}`}</span>
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </article>
    </Spotlight>
  );
}
