# Base Website Boilerplate

A premium-looking, SEO-ready marketing site template built on Next.js 16, React 19, and Tailwind CSS v4. Designed to be cloned per client and customized in minutes.

## What's included

- **Next.js 16 App Router** with React 19 and TypeScript
- **Tailwind v4** with token-based theming via CSS variables
- **Config-driven content.** Almost everything lives in `content/site.config.ts`
- **Section library:** Header, Hero, Features, Testimonials, Pricing, FAQ, CTA, Contact, Footer
- **SEO baked in:** Metadata API, sitemap, robots, dynamic OG image, JSON-LD (Organization + Website + LocalBusiness + FAQPage)
- **Contact form:** server action wired to Resend with validation and honeypot
- **Vercel Analytics** ready (no key needed when deployed on Vercel)
- **Error, not-found, and loading** pages styled to match
- **Dark mode** via `prefers-color-scheme` (no toggle yet. Add `next-themes` if a client wants one.)

## Customizing for a new client (15-minute checklist)

1. **Clone the repo** and rename it.
2. **Edit `content/site.config.ts`.** This is 90% of the work:
   - Identity (name, tagline, description, url)
   - Business info (type, email, phone, address, hours)
   - Social links
   - Navigation (header + footer)
   - Section copy (hero, features, testimonials, pricing, FAQ, CTA)
3. **Recolor in `app/globals.css`.** Edit `--primary` and friends. They're HSL so you can tweak hue, saturation, and lightness independently.
4. **Replace `app/favicon.ico`** with the client's favicon.
5. **Set environment variables** in Vercel (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL`: production URL
   - `RESEND_API_KEY`: for contact form
   - `CONTACT_TO_EMAIL`: where leads go
   - `RESEND_FROM`: optional, "Name <email@verified-domain.com>"
6. **Optional:** swap the schema type in `content/site.config.ts` `business.type` for one that matches the client (Dentist, Restaurant, Attorney, etc. Full list at [schema.org/LocalBusiness](https://schema.org/LocalBusiness)).
7. **Deploy** to Vercel. Point the client's domain at the project.

## Recurring revenue setup

Two models:

- **Client-owned hosting.** They get the repo and the Vercel account. One-time fee, no recurring.
- **You-managed hosting** (the recurring play):
  - Keep all client sites under your Vercel Pro account ($20/mo flat, unlimited sites).
  - Charge each client $50 to $150/mo for "hosting + maintenance + small updates".
  - 10 clients = roughly $500 to $1,500/mo recurring on a $20 bill.

Bundle Resend (3k emails/mo free, $20/mo for 50k), domain renewals pass-through, and a small monthly content-tweak allowance.

## Local development

```bash
cp .env.example .env.local
# fill in values (RESEND_API_KEY can be blank in dev)
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  actions/contact.ts        Server action for contact form
  globals.css               Theme tokens + Tailwind import
  layout.tsx                Root layout, metadata, JSON-LD, fonts
  page.tsx                  Home (composes sections)
  sitemap.ts                File-based sitemap
  robots.ts                 File-based robots.txt
  manifest.ts               PWA manifest
  opengraph-image.tsx       Dynamic OG image (1200x630)
  not-found.tsx             404
  error.tsx                 Error boundary (client)
  loading.tsx               Loading skeleton

components/
  ui/                       Primitives (Button, Container, Section, headings)
  sections/                 One file per section
  seo/json-ld.tsx           Structured data renderer

lib/
  utils.ts                  cn(), absoluteUrl()
  structured-data.ts        schema.org JSON-LD builders

content/
  site.config.ts            SINGLE SOURCE OF TRUTH
```

## SEO checklist before launch

- [ ] `NEXT_PUBLIC_SITE_URL` is set to the production domain
- [ ] `siteConfig.business.type` matches the client (LocalBusiness or more specific)
- [ ] Business address, phone, hours, and geo coordinates filled in
- [ ] Real testimonials and customer names (with permission)
- [ ] Favicon replaced
- [ ] Submit `sitemap.xml` to Google Search Console
- [ ] Verify property in [Google Search Console](https://search.google.com/search-console)
- [ ] Verify Open Graph image at [opengraph.xyz](https://www.opengraph.xyz/)
- [ ] Validate structured data at [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/). Aim for 95+.

## Adding a new page

Create `app/services/page.tsx`:

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "What we do, in detail.",
};

export default function ServicesPage() {
  return <main className="flex-1">{/* ... */}</main>;
}
```

Then add it to `siteConfig.nav.main` and to `app/sitemap.ts`.

## Adding shadcn/ui components later

The boilerplate uses hand-rolled primitives so it stays self-contained. If a client needs more components (dialogs, dropdowns, etc.), drop in shadcn:

```bash
npx shadcn@latest init
npx shadcn@latest add dialog dropdown-menu
```

The theme tokens in `globals.css` already match the shadcn convention.

## License

Internal use. Each client deployment is your own work product.
