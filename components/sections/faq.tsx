import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/structured-data";
import { siteConfig } from "@/content/site.config";

export function FAQ() {
  const { faq } = siteConfig;

  return (
    <Section id="faq" spacing="lg" className="bg-[hsl(var(--muted)/0.4)]">
      <JsonLd data={faqSchema(faq.items)} />
      <Container size="md">
        <div className="text-center">
          <SectionHeading>{faq.heading}</SectionHeading>
        </div>

        <div className="mt-14 divide-y divide-[hsl(var(--border))] overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="group [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-base font-medium transition-colors hover:bg-[hsl(var(--muted)/0.5)]">
                <span>{item.question}</span>
                <Plus
                  className="h-5 w-5 flex-shrink-0 text-[hsl(var(--muted-foreground))] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <div className="px-6 pb-5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
