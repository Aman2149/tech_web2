import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ConnectCta } from "@/components/connect-cta";
import { join } from "@/lib/content/pages";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function JoinPage() {
  usePageMeta("How you become a partner", join.metaDescription);
  return (
    <>
      <PageHero eyebrow="Join us" title="How you become a partner" description={join.intro} />

      <Container className="py-8">
        <ol className="grid gap-4 md:grid-cols-2">
          {join.steps.map((step, i) => (
            <li key={step.name} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-serif text-2xl text-ivory">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-sm font-semibold uppercase tracking-wide text-ivory">{step.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ivory">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>

      <ConnectCta />
    </>
  );
}
