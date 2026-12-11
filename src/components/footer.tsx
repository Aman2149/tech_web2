import { Link } from "react-router";
import { Container } from "@/components/container";
import { company, navLinks, joinLink, legalLinks, socialLinks, contact } from "@/lib/content/company";

// Computed once at load, not per render (keeps the component pure).
const YEAR = new Date().getFullYear();

export function Footer() {
  const socials = socialLinks.filter((s) => s.href);

  return (
    <footer className="footer-plain border-t border-[#d0d0d0]">
      <Container className="grid gap-6 py-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-black" aria-hidden="true" />
            <span className="font-serif text-lg text-foreground">{company.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A steadier way to invest, in the market since {company.founded}.
          </p>
          {socials.length > 0 ? (
            <ul className="mt-4 flex gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Explore
          </h3>
          <ul className="mt-4 space-y-2">
            {[...navLinks, joinLink].map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm text-muted-foreground hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Legal
          </h3>
          <ul className="mt-4 space-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-sm text-muted-foreground hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${contact.email}`} className="hover:underline">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:underline">
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-[#d0d0d0] py-6">
        <Container className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {YEAR} {company.legalName}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">
            Investing can lose money. Past results do not promise future results.
          </p>
        </Container>
      </div>
    </footer>
  );
}
