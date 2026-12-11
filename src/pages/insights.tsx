import { PageHero } from "@/components/page-hero";
import { InsightsList } from "@/components/insights-list";
import { insightsIntro } from "@/lib/content/pages";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function InsightsPage() {
  usePageMeta(insightsIntro.title, insightsIntro.metaDescription);
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={insightsIntro.title}
        description={insightsIntro.description}
      />
      <InsightsList />
    </>
  );
}
