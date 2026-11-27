import type { ApproachStep, Technology } from "@/types/content";

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the challenge, explore possibilities, and identify meaningful opportunities.",
    icon: "search",
  },
  {
    number: "02",
    title: "Imagine",
    description: "Transform ideas into thoughtful concepts and practical digital experiences.",
    icon: "lightbulb",
  },
  {
    number: "03",
    title: "Build",
    description: "Combine technology, creativity, and intelligent systems to bring solutions to life.",
    icon: "hammer",
  },
  {
    number: "04",
    title: "Evolve",
    description: "Continuously explore, refine, and improve as technology and needs change.",
    icon: "refresh-cw",
  },
];

export const technologies: Technology[] = [
  {
    id: "ai",
    code: "AI",
    title: "Artificial Intelligence",
    description: "Systems that understand language, recognise patterns, and assist with decisions.",
    icon: "brain-circuit",
  },
  {
    id: "ml",
    code: "ML",
    title: "Machine Learning",
    description: "Models that learn from data to make predictions and improve over time.",
    icon: "cpu",
  },
  {
    id: "web",
    code: "WEB",
    title: "Web Technologies",
    description: "Modern frameworks for fast, accessible, and resilient digital experiences.",
    icon: "globe",
  },
  {
    id: "cloud",
    code: "CLD",
    title: "Cloud Computing",
    description: "Scalable infrastructure that lets ideas grow without heavy upfront investment.",
    icon: "cloud",
  },
  {
    id: "automation",
    code: "AUT",
    title: "Intelligent Automation",
    description: "Workflows that combine rules, AI, and people to remove repetitive work.",
    icon: "workflow",
  },
  {
    id: "dx",
    code: "DX",
    title: "Digital Experiences",
    description: "Interfaces and journeys designed around clarity, usability, and delight.",
    icon: "layers",
  },
];

export const heroFocusAreas = [
  "Artificial Intelligence",
  "Intelligent Automation",
  "Software Development",
  "Digital Growth",
  "Digital Products",
  "Knowledge Resources",
];
