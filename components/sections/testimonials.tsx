import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from "@/components/ui/section";
import { siteConfig } from "@/content/site.config";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <Section
      id="testimonials"
      spacing="lg"
      className="bg-[hsl(var(--muted)/0.4)]"
    >
      <Container size="xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading>{testimonials.heading}</SectionHeading>
          <SectionSubheading>{testimonials.subheading}</SectionSubheading>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.items.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-7"
            >
              <Quote
                className="h-7 w-7 text-[hsl(var(--primary)/0.7)]"
                aria-hidden
              />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-[hsl(var(--foreground))]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-[hsl(var(--border))] pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--primary)/0.1)] text-sm font-semibold text-[hsl(var(--primary))]">
                  {initials(t.name)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-[hsl(var(--muted-foreground))]">
                    {t.title}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
