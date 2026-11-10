// All projects — used by /projects (every project) and the home page "Selected work" (featured: true).
// Text copied from design/Projects.dc.html and design/MinimalNavy.dc.html.
//
// To add a project: copy one of the objects below, fill it in, and save.
//   - type decides which filter chip shows it: 'shopify' | 'app' (Web Apps) | 'site' (Websites)
//   - image: put a 16:10 screenshot in public/images/projects/ and set e.g. '/images/projects/envi-comm.webp'
//     (until then a "[ Title screenshot ]" placeholder is shown)
//   - live: public URL → shows "Live site ↗"; or note: short text instead (e.g. 'Internal product')
//   - soon: true → dashed "coming soon" tile instead of a screenshot
//   - featured: true → also shown on the home page
// The order here is the order on the page.

export type ProjectType = 'shopify' | 'app' | 'site'

export interface Project {
  slug: string
  title: string
  type: ProjectType
  /** Small pill on the screenshot, e.g. 'Nuxt · Live' */
  tag: string
  /** What was built and what you did — keep it factual. */
  description: string
  stack: string
  live?: string
  note?: string
  image?: string
  soon?: boolean
  /** Italic line inside the "coming soon" tile */
  soonTitle?: string
  featured?: boolean
}

const en: Project[] = [
  {
    slug: 'arabic-shopify-store',
    title: 'Arabic Shopify Store',
    type: 'shopify',
    tag: 'Shopify',
    soon: true,
    soonTitle: 'Shopify store in progress',
    note: 'Coming soon',
    description: 'A bilingual Arabic/English Shopify theme with custom sections — currently in progress.',
    stack: 'Liquid · Online Store 2.0 · RTL',
  },
  {
    slug: 'aumet-pulse',
    title: 'Aumet Pulse',
    type: 'app',
    tag: 'Vue · RTL',
    note: 'Internal product',
    description:
      'B2B pharmacy platform — marketplace, ERP and POS, fully RTL. I shipped features and led UI/UX improvements.',
    stack: 'Vue.js · TypeScript · Pinia',
    featured: true,
  },
  {
    slug: 'al-habib-factory',
    title: 'Al-Habib Factory',
    type: 'site',
    tag: 'Nuxt · Live',
    live: 'https://www.alhabibfactory.com/',
    description: 'Bilingual site for a Saudi glass & aluminium manufacturer, with online quotes and bookings.',
    stack: 'Nuxt.js · Tailwind CSS · PrimeVue',
    featured: true,
  },
  {
    slug: 'envi-comm',
    title: 'Envi Comm',
    type: 'site',
    tag: 'Nuxt · Live',
    live: 'https://www.envicomm.org/',
    description: 'Multi-page site for an environmental consultancy in the Philippines, covering 12+ services.',
    stack: 'Nuxt.js · Tailwind CSS · PrimeVue',
  },
]

// TODO(ar): Arabic project text — add `ar: [...]` with the same slugs/order. English is used until then.
export default { en } as { en: Project[]; ar?: Project[] }
