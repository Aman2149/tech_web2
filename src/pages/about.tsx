import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ConnectCta } from "@/components/connect-cta";
import { about } from "@/lib/content/pages";
import { usePageMeta } from "@/hooks/use-page-meta";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function AboutPage() {
  usePageMeta("Who builds the strategies", about.metaDescription);
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="Who builds the strategies"
        description={about.intro}
      />

      <Container className="grid gap-4 py-8 md:grid-cols-3">
        {about.pillars.map((p) => (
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
            eyebrow="Our leadership"
            title="The people who decide the rules"
            description="Research and economics, brought together by one belief: risk comes first."
          />
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {about.leadership.map((person) => (
              <article key={person.name} className="flex flex-col rounded-xl border border-border bg-surface p-6">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-background font-serif text-lg text-foreground"
                  aria-hidden="true"
                >
                  {initials(person.name)}
                </div>
                <h3 className="mt-5 font-serif text-xl text-foreground">{person.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-accent-strong">
                  {person.role}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{person.credentials}</p>
                <p className="mt-4 text-sm leading-relaxed text-body-text">{person.bio}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ConnectCta />
    </>
  );
}
