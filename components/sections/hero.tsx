import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { siteConfig } from "@/content/site.config";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-[hsl(var(--primary)/0.08)] via-[hsl(var(--primary)/0.02)] to-transparent"
        aria-hidden
      />

      <Container size="xl" className="relative">
        <div className="mx-auto max-w-4xl text-center fade-up">
          {hero.eyebrow && (
            <Eyebrow className="mb-6">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />
              {hero.eyebrow}
            </Eyebrow>
          )}

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {hero.heading}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-xl">
            {hero.subheading}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Button href={hero.primaryCta.href} size="lg" variant="primary">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {hero.stats && hero.stats.length > 0 && (
          <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card)/0.5)] px-6 py-5 text-center backdrop-blur-sm"
              >
                <dt className="text-sm text-[hsl(var(--muted-foreground))]">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
