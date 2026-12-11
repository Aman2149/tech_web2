import { Container } from "@/components/container";
import { home } from "@/lib/content/pages";

export function StatsStrip() {
  return (
    <section className="border-b border-border bg-surface py-8" aria-label="Tachyon IFSC at a glance">
      <Container>
        <dl className="grid gap-6 sm:grid-cols-3">
          {home.stats.map((s) => (
            <div key={s.label} className="border-l-2 border-accent-soft pl-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {s.label}
              </dt>
              <dd className="mt-2 font-serif text-4xl text-foreground">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
