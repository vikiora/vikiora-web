import type { Service } from "@/types/content";

/**
 * Areas of focus. These are capabilities Vikiora is exploring and building
 * toward — copy intentionally avoids claims of past client work.
 */
export const services: Service[] = [
  {
    id: "ai",
    code: "SYS/01",
    title: "AI Solutions & Automation",
    shortTitle: "AI Solutions",
    summary:
      "Explore intelligent tools, AI-powered workflows, and automation concepts designed to simplify processes and unlock new possibilities.",
    detail:
      "Discover ways to integrate artificial intelligence into everyday workflows, applications, and business processes.",
    features: ["AI integration", "Intelligent workflows", "Business automation", "AI-powered applications"],
    capabilities: [
      {
        title: "AI integration",
        description: "Connecting language and vision models to existing tools, data, and interfaces in a considered way.",
      },
      {
        title: "Workflow automation",
        description: "Identifying repetitive steps and designing automations that keep people in control of the outcome.",
      },
      {
        title: "AI-powered assistants",
        description: "Exploring assistants that answer questions, draft content, and guide users through tasks.",
      },
      {
        title: "Intelligent applications",
        description: "Applications where AI is part of the core experience rather than an add-on feature.",
      },
    ],
    icon: "brain-circuit",
    href: "/solutions#ai",
    cta: { label: "Discuss an AI Project", href: "/contact?category=ai-solutions" },
  },
  {
    id: "software",
    code: "SYS/02",
    title: "Software Development",
    shortTitle: "Software",
    summary:
      "Build modern digital experiences through thoughtfully designed software, web applications, and scalable technology.",
    detail: "Modern software experiences built around usability, performance, and scalability.",
    features: ["Web applications", "Custom software", "SaaS platforms", "API development"],
    capabilities: [
      {
        title: "Website development",
        description: "Fast, accessible, search-friendly websites built on modern frameworks.",
      },
      {
        title: "Web application development",
        description: "Interactive applications with clear interfaces and maintainable architecture.",
      },
      {
        title: "SaaS product development",
        description: "Shaping software-as-a-service ideas from first prototype toward a scalable product.",
      },
      {
        title: "API integrations",
        description: "Connecting services, data sources, and third-party platforms through reliable APIs.",
      },
    ],
    icon: "code",
    href: "/solutions#software",
    cta: { label: "Discuss a Software Project", href: "/contact?category=software-development" },
  },
  {
    id: "growth",
    code: "SYS/03",
    title: "Digital Growth",
    shortTitle: "Digital Growth",
    summary:
      "Use technology, intelligent strategies, and digital experiences to help businesses strengthen their online presence and grow.",
    detail: "Technology-driven approaches to improving digital presence, content, and business experiences.",
    features: ["Digital strategy", "AI-assisted marketing", "Digital presence", "Content solutions"],
    capabilities: [
      {
        title: "Digital strategy",
        description: "Clarifying goals, audiences, and the digital channels that genuinely matter for them.",
      },
      {
        title: "AI-assisted content workflows",
        description: "Using AI to research, structure, and refine content while keeping a human editorial voice.",
      },
      {
        title: "Digital presence",
        description: "Building a coherent, credible presence across websites, search, and social platforms.",
      },
      {
        title: "Growth-focused experiences",
        description: "Designing journeys and interfaces that make it easier for people to take the next step.",
      },
    ],
    icon: "trending-up",
    href: "/solutions#growth",
    cta: { label: "Discuss Digital Growth", href: "/contact?category=digital-growth" },
  },
  {
    id: "products",
    code: "SYS/04",
    title: "Digital Products",
    shortTitle: "Digital Products",
    summary:
      "Discover useful digital resources, innovative tools, and products designed to make knowledge and technology more accessible.",
    detail: "Useful digital resources and products designed around knowledge, creativity, and technology.",
    features: ["Digital resources", "E-books", "Educational products", "Future AI products"],
    capabilities: [
      {
        title: "E-books",
        description: "Long-form guides that explain technology topics clearly and practically.",
      },
      {
        title: "Digital resources",
        description: "Templates, references, and toolkits designed to save time and share knowledge.",
      },
      {
        title: "Educational content",
        description: "Learning material that makes emerging technology approachable for curious people.",
      },
      {
        title: "Future digital products",
        description: "AI-powered tools and applications that are being explored for future release.",
      },
    ],
    icon: "package",
    href: "/solutions#products",
    cta: { label: "Explore Products", href: "/products" },
  },
];

export function getService(id: Service["id"]): Service {
  const service = services.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}
