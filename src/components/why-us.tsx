import { useState } from "react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { whyUs } from "@/lib/content/pages";

export function WhyUs() {
  const [active, setActive] = useState(0);

  return (
    <section className="border-b border-border py-8" aria-labelledby="why-us-heading">
      <Container>
        <SectionHeading
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          description={whyUs.description}
          titleId="why-us-heading"
        />
        <p className="mt-5 text-xs font-medium tracking-wide text-accent-soft">Choose a point.</p>
        <div className="mt-2.5 grid gap-3 lg:grid-cols-[minmax(14rem,22rem)_minmax(0,1fr)] lg:items-start lg:gap-5">
          <div role="tablist" aria-label="Why us" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {whyUs.reasons.map((reason, i) => (
              <button
                key={reason.name}
                type="button"
                role="tab"
                id={`why-tab-${i}`}
                aria-selected={active === i}
                aria-controls="why-panel"
                onClick={() => setActive(i)}
                className="why-card h-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold leading-snug"
              >
                {reason.name}
              </button>
            ))}
          </div>
          <div id="why-panel" role="tabpanel" aria-labelledby={`why-tab-${active}`} className="why-panel rounded-xl p-4 lg:p-6">
            <div className="grid">
              {whyUs.reasons.map((reason, i) => (
                <div
                  key={reason.name}
                  className={active === i ? "col-start-1 row-start-1" : "invisible col-start-1 row-start-1"}
                  aria-hidden={active !== i}
                >
                  <h3 className="text-base font-semibold leading-snug">{reason.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
