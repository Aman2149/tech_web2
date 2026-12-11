import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { contact } from "@/lib/content/company";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function ContactPage() {
  usePageMeta(
    "Tell us what you need",
    "Contact Tachyon IFSC. Tell us the goal for the capital and the loss you will not accept. We reply within one working day.",
  );
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need"
        description={`Share the goal for the capital and the loss you will not accept. ${contact.responseTime}`}
      />

      <Container className="grid gap-6 py-8 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />

        <div className="space-y-4">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground"
          >
            <Mail className="h-4 w-4 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Email</p>
              <p className="mt-1 text-sm text-foreground">{contact.email}</p>
            </div>
          </a>
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground"
          >
            <Phone className="h-4 w-4 text-foreground" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Phone</p>
              <p className="mt-1 text-sm text-foreground">{contact.phone}</p>
            </div>
          </a>
        </div>
      </Container>
    </>
  );
}
