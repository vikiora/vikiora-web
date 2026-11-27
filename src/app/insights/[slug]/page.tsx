import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { TextLink } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleCard } from "@/components/cards/article-card";
import { ArticleBody } from "@/components/sections/insights/article-body";
import { ShareLinks } from "@/components/sections/insights/share-links";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import {
  getArticleBySlug,
  getArticleHeadings,
  getPublishedArticles,
  getRelatedArticles,
  readingTime,
} from "@/lib/articles";
import { articleJsonLd, buildMetadata } from "@/lib/seo";
import { absoluteUrl, formatDate } from "@/lib/utils";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPublishedArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const meta = buildMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      section: article.category,
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const minutes = readingTime(article.body);
  const headings = getArticleHeadings(article);
  const related = getRelatedArticles(article, 2);
  const url = absoluteUrl(`/insights/${article.slug}`);

  return (
    <>
      <article aria-labelledby="page-title">
        <header className="relative overflow-hidden pt-[76px]">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,#000_30%,transparent_80%)]" />
            <div className="absolute -top-48 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-indigo/20 blur-[130px]" />
          </div>
          <div className="container-site relative max-w-4xl pt-12 pb-14 sm:pt-16">
            <div className="animate-rise">
              <Breadcrumbs
                items={[
                  { name: "Insights", path: "/insights" },
                  { name: article.title, path: `/insights/${article.slug}` },
                ]}
              />
            </div>
            <p className="animate-rise [animation-delay:60ms]">
              <span className="rounded-full border border-indigo/30 bg-indigo/10 px-3 py-1 font-mono text-[0.7rem] tracking-[0.14em] text-indigo-soft uppercase">
                {article.category}
              </span>
            </p>
            <h1 id="page-title" className="mt-6 animate-rise text-h1 font-semibold text-fg [animation-delay:120ms]">
              {article.title}
            </h1>
            <p className="mt-6 animate-rise text-lead text-fg-2 [animation-delay:180ms]">{article.description}</p>
            <div className="mt-8 flex animate-rise flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-2 [animation-delay:240ms]">
              <span>{article.author}</span>
              <span className="size-1 rounded-full bg-muted" aria-hidden="true" />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span className="size-1 rounded-full bg-muted" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {minutes} min read
              </span>
            </div>
          </div>
        </header>

        <div className="container-site grid max-w-6xl gap-12 border-t border-line pt-12 pb-20 lg:grid-cols-[1fr_15rem]">
          <div className="min-w-0 max-w-3xl">
            <ArticleBody blocks={article.body} />
            <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <ul className="flex flex-wrap gap-2" aria-label="Tags">
                {article.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-fg-2">
                    #{t}
                  </li>
                ))}
              </ul>
              <ShareLinks url={url} title={article.title} />
            </div>
          </div>

          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="label-mono text-muted">On this page</p>
              <ul className="mt-5 space-y-3 border-l border-line">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-sm text-fg-2 transition-colors hover:border-indigo-soft hover:text-fg"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-bg-2/40 py-20">
          <div className="container-site">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="text-h2 font-semibold text-fg">
                Related articles
              </h2>
              <TextLink href="/insights">All insights</TextLink>
            </div>
            <ul className="grid gap-5 md:grid-cols-2">
              {related.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaPanel />
      <JsonLd data={articleJsonLd(article)} />
    </>
  );
}
