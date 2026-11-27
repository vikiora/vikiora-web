import type { NavItem } from "@/types/content";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavItem = { label: "Let's Talk", href: "/contact" };

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Solutions", href: "/solutions" },
      { label: "Products", href: "/products" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "AI Solutions", href: "/solutions#ai" },
      { label: "Software Development", href: "/solutions#software" },
      { label: "Digital Growth", href: "/solutions#growth" },
      { label: "Digital Products", href: "/solutions#products" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];
