import { Reveal } from "@/components/animations/reveal";
import { ArticleCard } from "@/components/cards/article-card";
import { Section, SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { getPublishedArticles } from "@/lib/articles";

export function InsightsSection() {
  const latest = getPublishedArticles().slice(0, 3);
  return (
    <Section id="insights" labelledBy="insights-title" className="bg-bg-2/40">
      <div className="container-site">
        <SectionHeader
          id="insights-title"
          index="07"
          eyebrow="Thoughts & Explorations"
          title={
            <>
              Stay Curious. <span className="text-gradient-accent">Keep Exploring.</span>
            </>
          }
          aside={
            <>
              <p>Discover perspectives on artificial intelligence, software, emerging technology, and digital innovation.</p>
              <TextLink href="/insights" className="mt-6">
                Explore Insights
              </TextLink>
            </>
          }
        />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((article, i) => (
            <Reveal as="li" key={article.slug} delay={i * 0.08}>
              <ArticleCard article={article} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
