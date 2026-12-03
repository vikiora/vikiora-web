import {
  AppWindow,
  BookOpen,
  BrainCircuit,
  Cloud,
  Code,
  Compass,
  Cpu,
  Gem,
  Globe,
  GraduationCap,
  Hammer,
  Layers,
  Lightbulb,
  MailOpen,
  Minimize2,
  Package,
  RefreshCw,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/content";

const icons: Record<IconName, LucideIcon> = {
  "brain-circuit": BrainCircuit,
  code: Code,
  "trending-up": TrendingUp,
  package: Package,
  sparkles: Sparkles,
  cpu: Cpu,
  globe: Globe,
  cloud: Cloud,
  workflow: Workflow,
  layers: Layers,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  "app-window": AppWindow,
  search: Search,
  lightbulb: Lightbulb,
  hammer: Hammer,
  "refresh-cw": RefreshCw,
  compass: Compass,
  minimize: Minimize2,
  gem: Gem,
  target: Target,
  "mail-open": MailOpen,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" strokeWidth={1.6} {...props} />;
}
