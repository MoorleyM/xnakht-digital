/**
 * SINGLE SOURCE OF TRUTH for client-specific content.
 *
 * For each new client site, this is the primary file you edit.
 * Almost every section reads from here. Theme tokens live in `app/globals.css`.
 *
 * Required environment variables (set in `.env.local` or Vercel):
 *   NEXT_PUBLIC_SITE_URL   production URL, e.g. https://clientdomain.com
 *   RESEND_API_KEY         for contact form
 *   CONTACT_TO_EMAIL       where contact form submissions are delivered
 */

export const siteConfig = {
  // -- Identity ----------------------------------------------------------
  name: "Acme Studio",
  shortName: "Acme",
  tagline: "Premium websites that win customers.",
  description:
    "Acme Studio builds modern, fast websites for ambitious local businesses. Get a site that ranks, converts, and looks unmistakably premium.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  locale: "en_US",

  // -- Business / Local SEO ---------------------------------------------
  // `type` should match a schema.org type. Common picks:
  //   "LocalBusiness", "ProfessionalService", "Restaurant", "Dentist",
  //   "Attorney", "HomeAndConstructionBusiness", "Store"
  business: {
    type: "LocalBusiness" as const,
    legalName: "Acme Studio LLC",
    email: "hello@acmestudio.com",
    phone: "+1-555-123-4567",
    address: {
      street: "123 Main Street",
      city: "Springfield",
      region: "IL",
      postalCode: "62701",
      country: "US",
    },
    // Optional. Fill in for full LocalBusiness schema benefit.
    geo: { latitude: 39.7817, longitude: -89.6501 },
    priceRange: "$$",
    // Opening hours: schema.org format. Use 24h times, leave empty if not a physical location.
    hours: [
      { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
    ],
  },

  // -- Social -----------------------------------------------------------
  social: {
    twitter: "@acmestudio",
    instagram: "acmestudio",
    facebook: "acmestudio",
    linkedin: "company/acmestudio",
    github: "",
  },

  // -- Navigation -------------------------------------------------------
  nav: {
    main: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    footer: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Contact", href: "#contact" },
        ],
      },
    ],
  },

  // -- Hero -------------------------------------------------------------
  hero: {
    eyebrow: "Built on Next.js 16",
    heading: "Premium websites that win customers, without the premium timeline.",
    subheading:
      "We design, build, and launch lightning-fast sites that rank on Google and convert visitors into customers. Live in days, not months.",
    primaryCta: { label: "Get a free quote", href: "#contact" },
    secondaryCta: { label: "See features", href: "#features" },
    // Optional trust strip under hero
    stats: [
      { value: "100+", label: "Sites launched" },
      { value: "99/100", label: "Lighthouse score" },
      { value: "3 days", label: "Average launch" },
    ],
  },

  // -- Features ---------------------------------------------------------
  features: {
    heading: "Everything you need. Nothing you don't.",
    subheading:
      "Each site ships with the foundation a modern business needs to compete online.",
    items: [
      {
        icon: "Zap",
        title: "Built for speed",
        body: "Statically rendered with Next.js. Pages load in under a second, and Google rewards fast sites with higher rankings.",
      },
      {
        icon: "Search",
        title: "SEO baked in",
        body: "Structured data, sitemaps, OG images, semantic markup. The technical SEO foundation is done before your first edit.",
      },
      {
        icon: "Smartphone",
        title: "Mobile-first design",
        body: "Looks beautiful on every device. Over 60% of your customers will arrive on a phone, so we design for them first.",
      },
      {
        icon: "Shield",
        title: "Secure & reliable",
        body: "HTTPS by default, 99.99% uptime on Vercel's global edge network. Your site is always online and always safe.",
      },
      {
        icon: "Mail",
        title: "Contact forms that work",
        body: "Real-time email delivery via Resend. No spam, no missed leads, no broken Wordpress plugins.",
      },
      {
        icon: "TrendingUp",
        title: "Analytics included",
        body: "Privacy-friendly analytics from day one. See exactly what's working and what isn't. No cookie banners required.",
      },
    ],
  },

  // -- Testimonials -----------------------------------------------------
  testimonials: {
    heading: "Clients who trusted us.",
    subheading: "Real businesses, real results.",
    items: [
      {
        quote:
          "Our old site was costing us leads. The new one paid for itself in the first month. We're booked out three weeks ahead.",
        name: "Sarah Chen",
        title: "Owner, Bright Smiles Dental",
        avatar: "",
      },
      {
        quote:
          "Fast, clean, and ranks above competitors who spent ten times what I did. I should have done this years ago.",
        name: "Marcus Reyes",
        title: "Principal, Reyes Law",
        avatar: "",
      },
      {
        quote:
          "Looks like a $20,000 site. Feels like a $20,000 site. Was not a $20,000 site.",
        name: "Jamie Park",
        title: "Owner, Park & Co. Roasters",
        avatar: "",
      },
    ],
  },

  // -- Pricing ----------------------------------------------------------
  pricing: {
    heading: "Simple, honest pricing.",
    subheading: "One-time build fee plus a flat monthly for hosting and care.",
    tiers: [
      {
        name: "Starter",
        priceOneTime: "$899",
        priceMonthly: "$49/mo",
        description: "A clean, fast site for businesses that need to be online.",
        features: [
          "Up to 5 pages",
          "Mobile-first design",
          "Contact form + email delivery",
          "Basic SEO setup",
          "Hosting included",
          "Free SSL & domain setup",
        ],
        cta: { label: "Get started", href: "#contact" },
        featured: false,
      },
      {
        name: "Growth",
        priceOneTime: "$1,899",
        priceMonthly: "$99/mo",
        description: "Everything in Starter, plus the features that drive growth.",
        features: [
          "Up to 12 pages",
          "Premium custom design",
          "Advanced SEO + structured data",
          "Blog or news section",
          "Google Business Profile setup",
          "Monthly content updates (2 hours)",
          "Priority support",
        ],
        cta: { label: "Get started", href: "#contact" },
        featured: true,
      },
      {
        name: "Scale",
        priceOneTime: "Custom",
        priceMonthly: "From $199/mo",
        description: "For businesses with bigger needs: bookings, e-commerce, integrations.",
        features: [
          "Unlimited pages",
          "Booking or e-commerce",
          "CMS for self-editing",
          "Custom integrations",
          "Advanced analytics",
          "Dedicated support",
        ],
        cta: { label: "Talk to us", href: "#contact" },
        featured: false,
      },
    ],
  },

  // -- FAQ --------------------------------------------------------------
  faq: {
    heading: "Frequently asked questions.",
    items: [
      {
        question: "How long does it take to launch?",
        answer:
          "Most sites go live in 3–7 days from the time we have your content and brand assets. Larger projects (Scale tier) typically take 2–4 weeks.",
      },
      {
        question: "Do I own the site?",
        answer:
          "Yes. You own the domain, the content, and the brand. If you ever decide to leave, we'll hand over a static export so you can host it anywhere.",
      },
      {
        question: "What's included in the monthly fee?",
        answer:
          "Hosting, SSL, security updates, uptime monitoring, and small content tweaks (image swaps, copy edits, new staff bios). Larger feature work is quoted separately.",
      },
      {
        question: "Can I update the site myself?",
        answer:
          "On Growth and Scale plans we can wire up a content management system so you can edit pages yourself. On Starter, you send us the change and we handle it.",
      },
      {
        question: "What if I already have a domain?",
        answer:
          "Perfect. We'll point it at your new site with zero downtime, and handle all the DNS work as part of launch.",
      },
      {
        question: "Will it work on phones?",
        answer:
          "Every site is built mobile-first. More than half your customers will visit from a phone, and the site is designed to look and load great on a 5-inch screen before anything else.",
      },
    ],
  },

  // -- Final CTA --------------------------------------------------------
  cta: {
    heading: "Ready to get a site you're proud of?",
    subheading: "Free 15-minute call. No pitch, no pressure. Just answers.",
    primaryCta: { label: "Book a call", href: "#contact" },
    secondaryCta: { label: "Email us", href: "mailto:hello@acmestudio.com" },
  },

  // -- SEO --------------------------------------------------------------
  seo: {
    keywords: [
      "small business website",
      "local business website",
      "fast website",
      "SEO website design",
      "premium website design",
    ],
    // Override the default OG image URL. Leave empty to use the dynamic
    // /opengraph-image route.
    ogImage: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
