import { siteConfig } from "@/content/site.config";

/**
 * Builders for schema.org JSON-LD documents.
 * Pair each with the <JsonLd> component to render.
 *
 * For local businesses, LocalBusiness (or a more specific subtype like
 * Restaurant / Dentist / Attorney) is the single biggest SEO lever. Fill
 * in geo + hours + priceRange in site.config.ts for full benefit.
 */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.business.legalName || siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: socialUrls(),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

export function localBusinessSchema() {
  const { business } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": business.type,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    ...(business.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: business.geo.latitude,
            longitude: business.geo.longitude,
          },
        }
      : {}),
    ...(business.hours.length > 0
      ? {
          openingHoursSpecification: business.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    sameAs: socialUrls(),
  };
}

export function faqSchema(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function socialUrls(): string[] {
  const s = siteConfig.social;
  const urls: string[] = [];
  if (s.twitter) urls.push(`https://twitter.com/${s.twitter.replace(/^@/, "")}`);
  if (s.instagram) urls.push(`https://instagram.com/${s.instagram}`);
  if (s.facebook) urls.push(`https://facebook.com/${s.facebook}`);
  if (s.linkedin) urls.push(`https://linkedin.com/${s.linkedin}`);
  if (s.github) urls.push(`https://github.com/${s.github}`);
  return urls;
}
