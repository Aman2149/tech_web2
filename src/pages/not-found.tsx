import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { CtaLink } from "@/components/cta-link";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function NotFoundPage() {
  usePageMeta("Page not found", "That page is not on the Tachyon IFSC site.");
  return (
    <>
      <PageHero eyebrow="404" title="This page is not on the site" />
      <Container className="py-8">
        <CtaLink href="/">Back to home</CtaLink>
      </Container>
    </>
  );
}
