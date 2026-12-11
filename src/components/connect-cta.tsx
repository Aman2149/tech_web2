import { Container } from "@/components/container";
import { CtaLink } from "@/components/cta-link";
import { contact } from "@/lib/content/company";

export function ConnectCta() {
  return (
    <section className="border-b border-border bg-surface py-8">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            Next step
          </p>
          <h2 className="mt-2 font-serif text-2xl text-foreground">
            Want to know if this fits you?
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-body-text">
            Tell us the goal for the money and the loss you will not accept. {contact.responseTime}
          </p>
        </div>
        <CtaLink href="/contact">Contact us</CtaLink>
      </Container>
    </section>
  );
}
