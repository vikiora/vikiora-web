import type { CompanyValue } from "@/types/content";

/**
 * Single source of truth for verified company information.
 *
 * Only add facts that are true and publicly shareable. Do not add addresses,
 * phone numbers, founding dates, registration details or ratings unless they
 * are real and approved for publication.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vikiora.com").replace(/\/$/, "");

export const company = {
  name: "Vikiora",
  legalName: "Vikiora",
  wordmark: "VIKIORA",
  tagline: "AI Digital Growth",
  statement: "Building a Smarter Digital Future.",
  url: siteUrl,
  displayUrl: "vikiora.com",
  email: "vikiora.ai@gmail.com",
  description:
    "Vikiora explores artificial intelligence, software development, digital innovation, and intelligent solutions to help build a smarter digital future.",
  footerDescription:
    "We explore the possibilities of artificial intelligence and technology to create smarter digital experiences, useful products, and solutions for a changing world.",
  copyrightYear: 2026,
  locale: "en",
  /**
   * Social profiles. Leave a value as `null` until the real profile exists.
   * Links with a `null` URL are rendered as disabled "coming soon" items and
   * are excluded from structured data.
   */
  social: {
    linkedin: null as string | null,
    github: null as string | null,
    youtube: null as string | null,
  },
  /** Planned future platforms — documented only, not linked publicly. */
  futurePlatforms: {
    api: "https://api.vikiora.com",
    app: "https://app.vikiora.com",
    docs: "https://docs.vikiora.com",
  },
} as const;

export const mission =
  "To explore and build intelligent digital experiences that make technology more useful, accessible, and meaningful.";

export const vision =
  "To grow into an innovative technology company that creates useful digital products, explores emerging technologies, and contributes to a smarter digital future.";

export const values: CompanyValue[] = [
  { title: "Innovation", description: "Always explore better possibilities.", icon: "sparkles" },
  { title: "Simplicity", description: "Make complex technology easier to use.", icon: "minimize" },
  { title: "Curiosity", description: "Learn, experiment, and evolve.", icon: "compass" },
  { title: "Quality", description: "Build with care and attention.", icon: "gem" },
  { title: "Purpose", description: "Focus on meaningful outcomes.", icon: "target" },
];
