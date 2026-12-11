import { useEffect, useState } from "react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { approach } from "@/lib/content/pages";
import constantRulesPhoto from "@/assets/constant-rules.jpg";
import riskManagementPhoto from "@/assets/risk-management.jpg";

type Value = { name: string; description: string };

const rulePhotos: Record<string, { src: string; alt: string; position: string }> = {
  "Capital protection": {
    src: "/capital-protection.jpg",
    alt: "A gold piggy bank with coins spilled beside it",
    position: "object-[72%_center]",
  },
  "Constant rules": {
    src: constantRulesPhoto,
    alt: "A wooden gavel resting on its block",
    position: "object-center",
  },
  "Risk Management": {
    src: riskManagementPhoto,
    alt: "A hand stopping a line of falling dominoes",
    position: "object-center",
  },
  Transparency: {
    src: "/transparency.jpg",
    alt: "Two people shaking hands",
    position: "object-center",
  },
};

const AUTOPLAY_MS = 4500;

export function ValueCircle({ values }: { values: Value[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % values.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, values.length]);

  return (
    <section className="border-b border-border py-8">
      <Container>
        <SectionHeading
          eyebrow="How we think"
          title="Four rules we follow"
          description={approach.philosophy}
        />

        <div
          className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            role="tablist"
            aria-label="Investment approach"
            className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:gap-1"
          >
            {values.map((v, i) => (
              <button
                key={v.name}
                role="tab"
                id={`value-tab-${i}`}
                aria-selected={active === i}
                aria-controls={`value-panel-${i}`}
                onClick={() => setActive(i)}
                className="rule-tab shrink-0 rounded-xl px-4 py-3 text-left text-sm font-medium text-foreground"
              >
                <span className="mr-2">{String(i + 1).padStart(2, "0")}</span>
                {v.name}
              </button>
            ))}
          </div>

          <div
            className={cn(
              "relative min-h-[120px] overflow-hidden rounded-2xl border border-border bg-surface p-5",
              rulePhotos[values[active]?.name ?? ""] && "sm:min-h-52",
            )}
          >
            {values.map((v, i) => {
              const photo = rulePhotos[v.name];
              return (
                <div
                  key={v.name}
                  role="tabpanel"
                  id={`value-panel-${i}`}
                  aria-labelledby={`value-tab-${i}`}
                  hidden={active !== i}
                  aria-live={active === i ? "polite" : undefined}
                  className={cn(photo && "sm:pr-[46%]")}
                >
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    {v.name}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                    {v.description}
                  </p>
                  {photo ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={cn(
                        "pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[44%] object-cover sm:block",
                        photo.position,
                      )}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
