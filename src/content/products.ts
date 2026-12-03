import type { Product, ProductCategory, ProductStatus } from "@/types/content";

/**
 * Product showcase.
 *
 * Every entry carries an honest status. Live products link directly to their
 * public URL; upcoming directions remain clearly marked as in development or
 * exploration.
 */
export const products: Product[] = [
  {
    id: "vikiora-invites",
    title: "Vikiora Invites",
    category: "Software Applications",
    status: "live",
    summary:
      "Create and personalize stunning digital invitations in any language for weddings, birthdays, and milestones — and share them instantly via WhatsApp.",
    description:
      "Our digital invitation platform built for weddings, birthdays, anniversaries, and milestones. Choose from thoughtfully crafted templates, personalize guest names and details in multiple languages, share via WhatsApp, and track opens and RSVPs in one place.",
    focus: ["Multilingual templates", "WhatsApp sharing", "Guest RSVP tracking", "Personalized links"],
    icon: "mail-open",
    href: "https://invites.vikiora.com",
    ctaLabel: "Visit Vikiora Invites",
  },
  {
    id: "ai-powered-tools",
    title: "AI-Powered Tools",
    category: "AI Tools",
    status: "in-development",
    summary: "Future exploration of focused tools that use AI to simplify everyday digital tasks.",
    description:
      "We are exploring small, focused utilities where artificial intelligence removes friction — summarising, structuring, drafting, and organising information. These tools are in development and not yet available.",
    focus: ["Task-focused utilities", "Human-in-the-loop design", "Privacy-conscious defaults"],
    icon: "sparkles",
  },
  {
    id: "digital-knowledge-resources",
    title: "Digital Knowledge Resources",
    category: "Digital Resources",
    status: "coming-soon",
    summary: "Digital knowledge and downloadable resources — the direction of our digital publishing.",
    description:
      "Our digital publishing direction focuses on e-books, guides, and learning resources that explain technology in clear, practical language. The first resources are being prepared.",
    focus: ["E-books and guides", "Practical references", "Educational material"],
    icon: "book-open",
  },
  {
    id: "intelligent-applications",
    title: "Intelligent Applications",
    category: "Software Applications",
    status: "exploring",
    summary: "Future product development of applications with intelligence built into their core.",
    description:
      "Longer-term, we want to build applications where AI is part of the foundation — software that adapts, assists, and learns from how it is used. This is an area of future exploration.",
    focus: ["AI-native interfaces", "Scalable architecture", "Future SaaS platform"],
    icon: "app-window",
  },
];

export const productCategories: { name: ProductCategory; description: string; icon: Product["icon"] }[] = [
  { name: "AI Tools", description: "Focused utilities powered by artificial intelligence.", icon: "sparkles" },
  { name: "Software Applications", description: "Web and SaaS applications built for real use.", icon: "app-window" },
  { name: "Digital Resources", description: "E-books, guides, and downloadable references.", icon: "book-open" },
  { name: "Educational Products", description: "Learning material about emerging technology.", icon: "graduation-cap" },
];

export const productStatusLabel: Record<ProductStatus, string> = {
  live: "Live",
  "in-development": "In Development",
  "coming-soon": "Coming Soon",
  exploring: "Future Exploration",
};
