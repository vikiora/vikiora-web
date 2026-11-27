import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Article } from "@/types/content";
import { formatDate } from "@/lib/utils";
import { readingTime } from "@/lib/articles";
import { cn } from "@/lib/utils";

export function ArticleCard({
  article,
  index,
  headingLevel = "h3",
}: {
  article: Article;
  index?: number;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const minutes = readingTime(article.body);
  return (
    <article className="group surface relative flex h-full flex-col rounded-3xl p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-indigo-soft/30 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-indigo/30 bg-indigo/10 px-3 py-1 font-mono text-[0.68rem] tracking-[0.14em] text-indigo-soft uppercase">
          {article.category}
        </span>
        {typeof index === "number" && (
          <span className="font-mono text-xs text-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <Heading className={cn("mt-8 text-h3 font-semibold text-fg transition-colors group-hover:text-white")}>
        <Link
          href={`/insights/${article.slug}`}
          className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-fg-2">{article.excerpt}</p>

      <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-xs text-fg-2">
        <span className="flex items-center gap-3">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span className="size-1 rounded-full bg-muted" aria-hidden="true" />
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden="true" />
            {minutes} min read
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-muted transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
        />
      </div>
    </article>
  );
}
