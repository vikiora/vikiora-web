"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ProductCard } from "@/components/cards/product-card";
import { productCategories, products } from "@/content/products";
import type { ProductCategory } from "@/types/content";
import { cn } from "@/lib/utils";

type Filter = "All" | ProductCategory;

/** Filterable product grid. Scales automatically as products are added to content/products.ts. */
export function ProductExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...productCategories.map((c) => c.name)];
  const visible = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter products by category" className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                active
                  ? "border-indigo-soft/50 bg-indigo/15 text-fg"
                  : "border-line bg-white/[0.02] text-fg-2 hover:border-line-strong hover:text-fg",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length === 0 ? "No products in this category yet." : `Showing ${visible.length} product concepts.`}
      </p>

      {visible.length === 0 ? (
        <div className="surface rounded-3xl p-10 text-center">
          <p className="text-lg font-medium text-fg">Nothing here yet.</p>
          <p className="mt-2 text-fg-2">Products in this category are planned for the future.</p>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((product) => (
              <m.li
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <ProductCard product={product} detailed />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
