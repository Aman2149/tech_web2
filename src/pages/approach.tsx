import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ConnectCta } from "@/components/connect-cta";
import { approach, home } from "@/lib/content/pages";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function ApproachPage() {
  usePageMeta("How we invest", approach.metaDescription);
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="How we invest"
        description={approach.intro}
      />

      <Container className="grid gap-4 py-8 md:grid-cols-3">
        {approach.pillars.map((p) => (
          <div key={p.name} className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent-strong">
              {p.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-body-text">{p.description}</p>
          </div>
        ))}
      </Container>

      <section className="border-t border-border py-8">
        <Container>
          <SectionHeading
            eyebrow="The rules"
            title="What we follow with every investment"
            description={approach.philosophy}
          />
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {home.values.map((v, i) => (
              <li key={v.name} className="flex gap-4">
                <span className="font-serif text-2xl text-accent-soft" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{v.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body-text">{v.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ConnectCta />
    </>
  );
}
