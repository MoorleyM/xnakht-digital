import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site.config";
import { cn } from "@/lib/utils";

export function Pricing() {
  const { pricing } = siteConfig;

  return (
    <Section id="pricing" spacing="lg">
      <Container size="xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading>{pricing.heading}</SectionHeading>
          <SectionSubheading>{pricing.subheading}</SectionSubheading>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-7",
                tier.featured
                  ? "border-[hsl(var(--primary))] bg-[hsl(var(--card))] shadow-lg shadow-[hsl(var(--primary)/0.1)] lg:scale-[1.02]"
                  : "border-[hsl(var(--border))] bg-[hsl(var(--card))]",
              )}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-[hsl(var(--primary))] px-3 py-1 text-xs font-semibold text-[hsl(var(--primary-foreground))]">
                    Most popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold tracking-tight">{tier.name}</h3>
                <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                  {tier.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight">
                    {tier.priceOneTime}
                  </span>
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    one-time
                  </span>
                </div>
                <div className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                  + <span className="font-medium text-[hsl(var(--foreground))]">{tier.priceMonthly}</span>{" "}
                  hosting &amp; care
                </div>
              </div>

              <ul className="mt-7 flex-1 space-y-3 text-sm">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-[hsl(var(--primary))]"
                      aria-hidden
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  href={tier.cta.href}
                  variant={tier.featured ? "primary" : "outline"}
                  className="w-full"
                >
                  {tier.cta.label}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
