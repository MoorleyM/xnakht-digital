import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/content/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.3)]">
      <Container size="xl" className="py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-base font-semibold tracking-tight"
            >
              <span
                aria-hidden
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] text-sm font-bold"
              >
                {siteConfig.shortName.charAt(0)}
              </span>
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-[hsl(var(--muted-foreground))]">
              {siteConfig.tagline}
            </p>
            {siteConfig.business.address && (
              <address className="mt-4 not-italic text-xs text-[hsl(var(--muted-foreground))]">
                {siteConfig.business.address.street}
                <br />
                {siteConfig.business.address.city}, {siteConfig.business.address.region}{" "}
                {siteConfig.business.address.postalCode}
              </address>
            )}
          </div>

          {siteConfig.nav.footer.map((column) => (
            <div key={column.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--foreground))]">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[hsl(var(--border))] pt-6 text-xs text-[hsl(var(--muted-foreground))] sm:flex-row">
          <p>
            &copy; {year} {siteConfig.business.legalName || siteConfig.name}. All rights reserved.
          </p>
          <p>
            <a
              href={`mailto:${siteConfig.business.email}`}
              className="transition-colors hover:text-[hsl(var(--foreground))]"
            >
              {siteConfig.business.email}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
