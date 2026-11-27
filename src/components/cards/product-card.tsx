import type { Product } from "@/types/content";
import { Icon } from "@/components/ui/icon";
import { StatusBadge } from "@/components/ui/badge";
import { Spotlight } from "@/components/animations/spotlight";
import { cn } from "@/lib/utils";

/**
 * Concept card for a product that is not yet launched. Uses a blueprint-style
 * wireframe (clearly a concept, never a fake screenshot).
 */
export function ProductCard({ product, detailed = false }: { product: Product; detailed?: boolean }) {
  return (
    <Spotlight className="group h-full rounded-3xl">
      <article
        id={product.id}
        className="surface relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-indigo-soft/30"
      >
        {/* Blueprint concept frame */}
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-2/60">
          <div className="bg-grid absolute inset-0 opacity-60 [background-size:24px_24px]" aria-hidden="true" />
          <div className="absolute inset-6 rounded-xl border border-dashed border-indigo-soft/25" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="relative flex size-20 items-center justify-center rounded-2xl border border-line-strong bg-elevated/80 text-indigo-soft shadow-[0_0_60px_-10px_rgba(99,102,241,0.6)] transition-transform duration-700 ease-out-expo group-hover:scale-105">
              <Icon name={product.icon} className="size-8" strokeWidth={1.3} />
              <span className="absolute -inset-3 rounded-[1.4rem] border border-indigo-soft/15" />
              <span className="absolute -inset-7 rounded-[1.8rem] border border-indigo-soft/[0.07]" />
            </div>
          </div>
          <span className="absolute bottom-4 left-4 font-mono text-[0.65rem] tracking-[0.18em] text-fg-2 uppercase">
            Concept · Not yet available
          </span>
          <StatusBadge status={product.status} className="absolute top-4 right-4 bg-bg/70 backdrop-blur" />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="label-mono text-fg-2">{product.category}</p>
          <h3 className="mt-3 text-h3 font-semibold text-fg">{product.title}</h3>
          <p className={cn("mt-3 text-[0.95rem] leading-relaxed text-fg-2", detailed && "flex-1")}>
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
        </div>
      </article>
    </Spotlight>
  );
}
