import * as Icons from "lucide-react";
import { Container } from "@/components/ui/container";
import {
  Section,
  SectionHeading,
  SectionSubheading,
} from "@/components/ui/section";
import { siteConfig } from "@/content/site.config";

type IconName = keyof typeof Icons;

function FeatureIcon({ name }: { name: string }) {
  const Icon = (Icons[name as IconName] ?? Icons.Sparkles) as React.ComponentType<{
    className?: string;
  }>;
  return <Icon className="h-5 w-5" />;
}

export function Features() {
  const { features } = siteConfig;

  return (
    <Section id="features" spacing="lg" className="relative">
      <Container size="xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading>{features.heading}</SectionHeading>
          <SectionSubheading>{features.subheading}</SectionSubheading>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 transition-all hover:-translate-y-0.5 hover:border-[hsl(var(--primary)/0.4)] hover:shadow-lg"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                <FeatureIcon name={item.icon} />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
