import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site.config";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[hsl(var(--border)/0.6)] bg-[hsl(var(--background)/0.7)] backdrop-blur-xl supports-[backdrop-filter]:bg-[hsl(var(--background)/0.5)]">
      <Container size="xl">
        <div className="flex h-16 items-center justify-between">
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

          <nav className="hidden md:block" aria-label="Primary">
            <ul className="flex items-center gap-8 text-sm">
              {siteConfig.nav.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href="#contact" size="sm" variant="primary">
              Get started
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
