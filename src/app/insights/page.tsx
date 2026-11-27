import type { Metadata } from "next";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaPanel } from "@/components/sections/shared/cta-panel";
import { InsightsExplorer } from "@/components/sections/insights/insights-explorer";
import { getPublishedArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Insights",
  description:
    "Articles and perspectives from Vikiora on artificial intelligence, automation, software, and digital innovation.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getPublishedArticles();
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Ideas, Insights &amp; <span className="text-gradient">Digital Perspectives.</span>
          </>
        }
        breadcrumbs={[{ name: "Insights", path: "/insights" }]}
        description={
          <p>
            Explore articles and perspectives covering artificial intelligence, technology, software, and digital
            innovation.
          </p>
        }
      />
      <section aria-label="Articles" className="py-16 sm:py-20">
        <div className="container-site">
          <InsightsExplorer articles={articles} />
        </div>
      </section>
      <CtaPanel
        title={
          <>
            Have a topic you&apos;d like us to <span className="text-gradient">explore?</span>
          </>
        }
        description="We're always looking for interesting questions about AI, software, and digital innovation. Send us your ideas."
        primary={{ label: "Suggest a Topic", href: "/contact?category=general-enquiry" }}
        secondary={{ label: "Explore Our Solutions", href: "/solutions" }}
      />
    </>
  );
}
