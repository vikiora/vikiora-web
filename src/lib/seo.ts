import type { Metadata } from "next";
import type { Article } from "@/types/content";
import { company } from "@/content/company";
import { absoluteUrl } from "@/lib/utils";

const OG_IMAGE = {
  url: "/brand/og-image.png",
  width: 1200,
  height: 630,
  alt: "VIKIORA — AI Digital Growth",
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** When true the title is used verbatim instead of the "%s | Vikiora" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noIndex?: boolean;
}

/** Build consistent per-page metadata with canonical, Open Graph and Twitter tags. */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noIndex = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${company.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: company.name,
      title: fullTitle,
      description,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders — only verified business information is included.  */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  const sameAs = Object.values(company.social).filter((v): v is string => Boolean(v));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${company.url}/#organization`,
    name: company.name,
    url: company.url,
    logo: absoluteUrl("/brand/vikiora-symbol-512.png"),
    slogan: company.tagline,
    description: company.description,
    email: company.email,
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: company.email }],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${company.url}/#website`,
    name: company.name,
    url: company.url,
    description: company.description,
    inLanguage: "en",
    publisher: { "@id": `${company.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(article: Article): JsonLd {
  const url = absoluteUrl(`/insights/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [absoluteUrl(OG_IMAGE.url)],
    articleSection: article.category,
    keywords: article.tags.join(", "),
    author: { "@type": "Organization", name: article.author, url: company.url },
    publisher: { "@id": `${company.url}/#organization` },
    inLanguage: "en",
  };
}
