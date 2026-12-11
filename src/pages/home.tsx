import { Hero } from "@/components/hero";
import { StatsStrip } from "@/components/stats-strip";
import { ValueCircle } from "@/components/value-circle";
import { WhyUs } from "@/components/why-us";
import { ConnectCta } from "@/components/connect-cta";
import { OrganizationJsonLd } from "@/components/organization-jsonld";
import { home } from "@/lib/content/pages";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function HomePage() {
  usePageMeta(undefined, home.metaDescription);
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <StatsStrip />
      <ValueCircle values={home.values} />
      <WhyUs />
      <ConnectCta />
    </>
  );
}
