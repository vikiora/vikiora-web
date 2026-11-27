import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/home/hero-section";
import { IntroSection } from "@/components/sections/home/intro-section";
import { SolutionsSection } from "@/components/sections/home/solutions-section";
import { ApproachSection } from "@/components/sections/home/approach-section";
import { TechnologySection } from "@/components/sections/home/technology-section";
import { ProductsSection } from "@/components/sections/home/products-section";
import { VisionSection } from "@/components/sections/home/vision-section";
import { InsightsSection } from "@/components/sections/home/insights-section";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import { buildMetadata } from "@/lib/seo";
import { company } from "@/content/company";

export const metadata: Metadata = buildMetadata({
  title: "Vikiora | AI Digital Growth",
  absoluteTitle: true,
  description: company.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <SolutionsSection />
      <ApproachSection />
      <TechnologySection />
      <ProductsSection />
      <VisionSection />
      <InsightsSection />
      <CtaPanel />
    </>
  );
}
