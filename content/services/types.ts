// Shape of one service page (rendered by components/ServicePage.vue).
// Text must come from the approved designs — don't invent results, clients or numbers.

export interface TitledText {
  title: string
  text: string
}

export interface ServiceContent {
  /** Last breadcrumb segment, lowercase like the design: 'custom shopify themes' */
  breadcrumb: string
  /** h1: plain text + copper italic ending */
  title: { before: string; em: string }
  /** First paragraph under the h1: answers "who does what, for whom, where" (AEO) */
  intro: string
  /** Hero button label (links to WhatsApp) */
  primaryCta: string
  tags: string[]
  /** "// what's included" — exactly 6 cards */
  included: { title: string; items: TitledText[] }
  /** "// how it works" — exactly 4 steps */
  process: { title: string; steps: TitledText[] }
  /** Optional "related work" band: one project, or several shown one under the other */
  related?: RelatedWork | RelatedWork[]
  /** Navy CTA band heading: plain text + light-copper italic ending */
  cta: { before: string; em: string }
  /** schema.org Service data (the description comes from content/seo) */
  schema: { name: string; serviceType: string; areaServed: string[] }
  // TODO(price): add e.g. `price?: string` ("Starting from $X", USD) when the owner provides prices.
  // Nothing price-related is shown on the site until then.
}

export interface RelatedWork {
  /** "// label" above the band's first project (ignored on the others) */
  label?: string
  title: string
    text: string
    /** External URL (opens the live site in a new tab), or a site path like '/projects/amberleaf' (case study, same tab) */
    link: string
    /** Image alt text, or placeholder text until a screenshot is set */
    placeholder: string
    /** Screenshot base path without extension, e.g. '/images/projects/aumet-pulse' (.webp/.jpg + -800 made by `npm run screenshots`) */
  image?: string
}

/** One content file per page: English required, Arabic optional (falls back to English, TODO(ar)). */
export interface ServiceEntry {
  en: ServiceContent
  ar?: ServiceContent
}
