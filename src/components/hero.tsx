import { useState } from "react";
import { Container } from "@/components/container";
import { CtaLink } from "@/components/cta-link";
import { company } from "@/lib/content/company";
import { home } from "@/lib/content/pages";

export function Hero() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section className="border-b border-border">
      <Container className="py-10 sm:py-12">
        <div className="grid grid-cols-1 items-stretch gap-y-6 [grid-template-areas:'copy'_'cards'_'cta'] lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-x-10 lg:[grid-template-areas:'copy_photo'_'cards_photo'_'cta_photo']">
          <div className="min-w-0 [grid-area:copy]">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-soft">
              {company.name}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-normal leading-tight text-foreground sm:text-5xl">
              {company.tagline}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-body-text">
              {home.heroSubhead}
            </p>
          </div>

          <div className="relative hidden min-h-32 overflow-hidden rounded-xl [grid-area:photo] lg:block">
            <img
              src="/hero-jar.jpg"
              alt="A glass jar of coins with a small plant growing from it"
              className="absolute inset-0 h-full w-full object-cover object-[72%_40%]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 [grid-area:cards]">
            {home.pillars.map((p) => {
              const isOpen = open === p.name;
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-expanded={isOpen}
                  data-open={isOpen}
                  onClick={() => setOpen(isOpen ? null : p.name)}
                  className="pillar-card w-full rounded-xl p-4 text-left"
                >
                  <h2 className="text-xs font-semibold uppercase tracking-wide">{p.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed sm:hidden">
                    {isOpen ? p.description : p.summary}
                  </p>
                  <p className="mt-2 hidden text-sm leading-relaxed sm:block">{p.description}</p>
                </button>
              );
            })}
          </div>

          <div className="[grid-area:cta]">
            <CtaLink href="/approach">See how we invest</CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
