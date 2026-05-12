import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site.config";

export function CTA() {
  const { cta } = siteConfig;

  return (
    <Section spacing="lg">
      <Container size="lg">
        <div className="relative overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-gradient-to-br from-[hsl(var(--primary)/0.08)] via-[hsl(var(--background))] to-[hsl(var(--primary)/0.04)] p-10 sm:p-14 lg:p-20">
          <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {cta.heading}
            </h2>
            <p className="mt-4 text-pretty text-base text-[hsl(var(--muted-foreground))] sm:text-lg">
              {cta.subheading}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button href={cta.primaryCta.href} size="lg" variant="primary">
                {cta.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={cta.secondaryCta.href} size="lg" variant="outline">
                {cta.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
