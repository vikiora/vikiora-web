"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article } from "@/types/content";
import { ArticleCard } from "@/components/cards/article-card";
import { cn } from "@/lib/utils";

/**
 * Client-side search and category filter over published articles.
 * Receives already-filtered (published only) data from the server.
 */
export function InsightsExplorer({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], [articles]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const inCategory = category === "All" || a.category === category;
      if (!inCategory) return false;
      if (!q) return true;
      return [a.title, a.excerpt, a.description, a.category, ...a.tags].join(" ").toLowerCase().includes(q);
    });
  }, [articles, query, category]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                  active
                    ? "border-indigo-soft/50 bg-indigo/15 text-fg"
                    : "border-line bg-white/[0.02] text-fg-2 hover:border-line-strong hover:text-fg",
                )}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="insights-search" className="sr-only">
            Search insights
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            autoComplete="off"
            className="h-11 w-full rounded-full border border-line-strong bg-white/[0.03] pr-10 pl-11 text-sm text-fg placeholder:text-muted focus:border-indigo-soft/60 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-fg"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} article{results.length === 1 ? "" : "s"} found.
      </p>

      {results.length === 0 ? (
        <div className="surface rounded-3xl p-10 text-center">
          <p className="text-lg font-medium text-fg">No articles match your search.</p>
          <p className="mt-2 text-fg-2">Try a different keyword or category.</p>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((article, i) => (
            <li key={article.slug}>
              <ArticleCard article={article} index={i} headingLevel="h2" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
