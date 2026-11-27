import { describe, expect, it } from "vitest";
import { contactSchema, escapeHtml, isProjectCategory, spamGuardSchema } from "@/lib/validation";
import { countWords, getArticleBySlug, getPublishedArticles, getRelatedArticles, readingTime } from "@/lib/articles";
import { createRateLimiter } from "@/lib/rate-limit";
import { articles } from "@/content/articles";
import type { Article } from "@/types/content";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "",
  subject: "Hello",
  category: "ai-solutions",
  message: "I would like to discuss an idea.",
};

describe("contactSchema", () => {
  it("accepts valid input", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("requires name, subject and message", () => {
    const r = contactSchema.safeParse({ ...valid, name: "  ", subject: "", message: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const paths = r.error.issues.map((i) => i.path[0]);
      expect(paths).toEqual(expect.arrayContaining(["name", "subject", "message"]));
    }
  });
  it("rejects invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects unknown category and over-long message", () => {
    expect(contactSchema.safeParse({ ...valid, category: "hacking" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(5001) }).success).toBe(false);
  });
  it("strips newlines from single-line fields", () => {
    const r = contactSchema.parse({ ...valid, subject: "Hi\r\nBcc: x@y.z" });
    expect(r.subject).not.toMatch(/[\r\n]/);
  });
});

describe("spam guard", () => {
  it("rejects a filled honeypot", () => {
    expect(spamGuardSchema.safeParse({ website: "spam", startedAt: 1 }).success).toBe(false);
    expect(spamGuardSchema.safeParse({ website: "", startedAt: 1 }).success).toBe(true);
  });
});

describe("helpers", () => {
  it("escapes HTML", () => {
    expect(escapeHtml(`<script>"&'`)).toBe("&lt;script&gt;&quot;&amp;&#39;");
  });
  it("validates categories", () => {
    expect(isProjectCategory("digital-growth")).toBe(true);
    expect(isProjectCategory("nope")).toBe(false);
  });
});

describe("articles", () => {
  it("counts words and computes reading time", () => {
    expect(countWords("one two  three")).toBe(3);
    expect(readingTime("word ".repeat(440))).toBe(2);
    expect(readingTime("")).toBe(1);
  });
  it("only exposes published articles", () => {
    const draft: Article = { ...articles[0], slug: "draft-post", status: "draft" };
    const source = [...articles, draft];
    expect(getPublishedArticles(source).some((a) => a.slug === "draft-post")).toBe(false);
    expect(getArticleBySlug("draft-post", source)).toBeUndefined();
  });
  it("has three complete published articles with unique slugs", () => {
    const published = getPublishedArticles();
    expect(published).toHaveLength(3);
    expect(new Set(published.map((a) => a.slug)).size).toBe(3);
    for (const a of published) expect(readingTime(a.body)).toBeGreaterThanOrEqual(3);
  });
  it("returns related articles excluding the current one", () => {
    const related = getRelatedArticles(articles[0], 2);
    expect(related.find((a) => a.slug === articles[0].slug)).toBeUndefined();
    expect(related.length).toBe(2);
  });
});

describe("rate limiter", () => {
  it("blocks after the limit and resets after the window", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(check("ip", 0).allowed).toBe(true);
    expect(check("ip", 1).allowed).toBe(true);
    expect(check("ip", 2).allowed).toBe(false);
    expect(check("ip", 1001).allowed).toBe(true);
  });
});
