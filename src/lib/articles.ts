import type { Article, ArticleBlock } from "@/types/content";
import { articles as allArticles } from "@/content/articles";

const WORDS_PER_MINUTE = 220;

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case "paragraph":
    case "heading":
    case "quote":
      return block.text;
    case "callout":
      return `${block.title} ${block.text}`;
    case "list":
      return block.items.join(" ");
  }
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Estimated reading time in whole minutes (minimum 1). */
export function readingTime(blocksOrText: ArticleBlock[] | string): number {
  const text = typeof blocksOrText === "string" ? blocksOrText : blocksOrText.map(blockText).join(" ");
  return Math.max(1, Math.round(countWords(text) / WORDS_PER_MINUTE));
}

/** Only published articles, newest first. Drafts never reach public pages. */
export function getPublishedArticles(source: Article[] = allArticles): Article[] {
  return source
    .filter((a) => a.status === "published")
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0));
}

export function getArticleBySlug(slug: string, source: Article[] = allArticles): Article | undefined {
  return getPublishedArticles(source).find((a) => a.slug === slug);
}

/** Related articles: same category or shared tags first, then most recent. */
export function getRelatedArticles(article: Article, limit = 2, source: Article[] = allArticles): Article[] {
  return getPublishedArticles(source)
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      article: a,
      score: (a.category === article.category ? 2 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.article);
}

export function getArticleHeadings(article: Article): { id: string; text: string }[] {
  return article.body.flatMap((b) => (b.type === "heading" ? [{ id: b.id, text: b.text }] : []));
}
