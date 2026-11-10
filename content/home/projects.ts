// "// selected work" cards on the home page — text copied from design/MinimalNavy.dc.html.
// Screenshots are placeholders until real images are added to public/images/projects/.
export interface FeaturedProject {
  title: string
  tag: string
  description: string
  stack: string
  /** Shown top-end next to the title: either a live link or a plain note. */
  live?: string
  note?: string
  /** Placeholder text until a screenshot exists, e.g. '/images/projects/aumet-pulse.webp' */
  image?: string
}

const en: FeaturedProject[] = [
  {
    title: 'Aumet Pulse',
    tag: 'Vue · RTL',
    description:
      'B2B pharmacy platform — marketplace, ERP and POS, fully RTL. I shipped features and led UI/UX improvements.',
    stack: 'Vue.js · TypeScript · Pinia',
    note: 'Internal product',
  },
  {
    title: 'Al-Habib Factory',
    tag: 'Nuxt · Live',
    description: 'Bilingual site for a Saudi glass & aluminium manufacturer, with online quotes and bookings.',
    stack: 'Nuxt.js · Tailwind CSS · PrimeVue',
    live: 'https://www.alhabibfactory.com/',
  },
]

// TODO(ar): Arabic project text — English is used until provided.
export default { en }
