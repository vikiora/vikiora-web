import type { ProductStatus } from "@/types/content";
import { productStatusLabel } from "@/content/products";
import { cn } from "@/lib/utils";

const styles: Record<ProductStatus, string> = {
  live: "text-emerald-300 border-emerald-400/35 bg-emerald-400/[0.1]",
  "in-development": "text-cyan border-cyan/30 bg-cyan/[0.07]",
  "coming-soon": "text-indigo-soft border-indigo/35 bg-indigo/[0.09]",
  exploring: "text-[#c4b5fd] border-violet/35 bg-violet/[0.09]",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.14em]",
        styles[status],
        className,
      )}
    >
      <span className="size-1.5 animate-pulse-soft rounded-full bg-current" aria-hidden="true" />
      {productStatusLabel[status]}
    </span>
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-fg-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
