import { Link, useLocation } from "react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, joinLink, company } from "@/lib/content/company";
import { Container } from "@/components/container";

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="h-2.5 w-2.5 rounded-full bg-accent ring-1 ring-foreground" aria-hidden="true" />
          <span className="font-serif text-xl tracking-wide text-foreground">{company.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-4 md:flex lg:gap-6" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors duration-150",
                  active
                    ? "text-foreground underline decoration-accent decoration-2 underline-offset-4"
                    : "text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to={joinLink.href}
            aria-current={pathname === joinLink.href ? "page" : undefined}
            className="rounded-xl bg-accent px-3 py-2 text-sm font-medium text-white"
          >
            {joinLink.label}
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <nav
          aria-label="Primary mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <Container className="flex flex-col gap-1 py-3">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium",
                    active ? "bg-accent text-ivory" : "text-foreground hover:bg-accent hover:text-ivory",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to={joinLink.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === joinLink.href ? "page" : undefined}
              className="mt-1 rounded-xl bg-accent px-3 py-2.5 text-center text-sm font-medium text-white"
            >
              {joinLink.label}
            </Link>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
