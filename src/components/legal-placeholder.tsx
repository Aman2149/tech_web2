import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

export function LegalPagePlaceholder({ title, summary }: { title: string; summary: string }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={summary} />
      <Container className="max-w-3xl py-8">
        <div className="rounded-xl border border-dashed border-ivory/40 bg-surface p-6">
          <p className="text-sm font-semibold text-foreground">Awaiting legal review</p>
          <p className="mt-2 text-sm leading-relaxed text-body-text">
            The full text of this page has not been written yet. It should be drafted or
            reviewed by counsel familiar with SEBI rules for investment before
            publication — do not publish placeholder legal wording.
          </p>
        </div>
      </Container>
    </>
  );
}
