import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { insights, insightsIntro } from "@/lib/content/pages";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function InsightsList({
  limit,
  withHeading = false,
}: {
  limit?: number;
  withHeading?: boolean;
}) {
  const items = typeof limit === "number" ? insights.slice(0, limit) : insights;

  return (
    <section className="border-b border-border py-8">
      <Container>
        {withHeading ? (
          <SectionHeading
            eyebrow="Insights"
            title={insightsIntro.title}
            description={insightsIntro.description}
          />
        ) : null}
        <ul className={withHeading ? "mt-5 grid gap-4 md:grid-cols-3" : "grid gap-4 md:grid-cols-3"}>
          {items.map((post) => (
            <li key={post.href}>
              <a
                href={post.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-soft">
                    {post.readTime}
                  </p>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-foreground">
                    {post.title}
                  </h3>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
