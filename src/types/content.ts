/**
 * Shared content types.
 *
 * Content lives in `src/content/*` and is rendered by presentation
 * components. Keeping the shape typed means content can later be moved to a
 * CMS, Markdown files, or a FastAPI/PostgreSQL backend without touching the UI.
 */

export type IconName =
  | "brain-circuit"
  | "code"
  | "trending-up"
  | "package"
  | "sparkles"
  | "cpu"
  | "globe"
  | "cloud"
  | "workflow"
  | "layers"
  | "book-open"
  | "graduation-cap"
  | "app-window"
  | "search"
  | "lightbulb"
  | "hammer"
  | "refresh-cw"
  | "compass"
  | "minimize"
  | "gem"
  | "target"
  | "mail-open";

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: "ai" | "software" | "growth" | "products";
  /** Short code shown as a technical label, e.g. "SYS/01". */
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  /** Longer description used on the Solutions page. */
  detail: string;
  features: string[];
  /** Detailed capability list for the Solutions page. */
  capabilities: { title: string; description: string }[];
  icon: IconName;
  href: string;
  cta: { label: string; href: string };
}

export type ProductStatus = "live" | "in-development" | "coming-soon" | "exploring";

export type ProductCategory =
  | "AI Tools"
  | "Software Applications"
  | "Digital Resources"
  | "Educational Products";

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  status: ProductStatus;
  summary: string;
  description: string;
  focus: string[];
  icon: IconName;
  href?: string;
  ctaLabel?: string;
}

export interface Technology {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface CompanyValue {
  title: string;
  description: string;
  icon: IconName;
}

export type ArticleStatus = "published" | "draft";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; id: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export interface Article {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: "Artificial Intelligence" | "Automation" | "Digital Experience";
  tags: string[];
  status: ArticleStatus;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  author: string;
  body: ArticleBlock[];
}
