import { Container } from "@/components/container";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-border bg-surface py-8 sm:py-10">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-soft">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-2xl font-serif text-3xl font-normal leading-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
