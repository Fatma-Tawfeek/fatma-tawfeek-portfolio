// design/ServiceVueNuxt.dc.html
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'vue & nuxt web apps',
    title: { before: 'Vue & Nuxt frontends that are fast — ', em: 'and easy to grow.' },
    intro:
      'I build Vue and Nuxt frontends for products, dashboards and marketing sites — typed, SEO-ready, and structured so your team can keep building on them.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Tailwind CSS', 'i18n & RTL'],
    included: {
      title: 'What I build',
      items: [
        { title: 'Web apps & dashboards', text: 'Complex interfaces, forms and data tables that stay fast.' },
        { title: 'Marketing sites', text: 'Server-rendered Nuxt pages that load fast and rank well.' },
        { title: 'API integration', text: 'Clean connection to your backend with organized state management.' },
        { title: 'Arabic & RTL', text: 'Multilingual interfaces with proper right-to-left layouts.' },
        { title: 'Design to code', text: 'Figma designs turned into reusable, accessible components.' },
        { title: 'Maintainable code', text: 'TypeScript, clear structure and notes your team can follow.' },
      ],
    },
    process: {
      title: 'From first call to launch',
      steps: [
        { title: 'Call', text: 'A short call to understand your business, goals and timeline.' },
        { title: 'Plan', text: 'A clear scope, timeline and price — before any work starts.' },
        { title: 'Build', text: 'Work happens in a private preview you can review as it grows.' },
        { title: 'Launch', text: 'Final checks, speed test and launch — plus support after.' },
      ],
    },
    related: {
      label: 'recent work',
      title: 'Al-Habib Factory',
      text: 'A bilingual Arabic/English Nuxt site for a Saudi manufacturer, with online quote and booking flows.',
      link: 'https://www.alhabibfactory.com/',
      placeholder: 'Al-Habib Factory screenshot',
    },
    cta: { before: 'Need a Vue or Nuxt developer? ', em: 'Let’s talk.' },
    schema: {
      name: 'Vue & Nuxt Development',
      serviceType: 'Frontend web development',
      areaServed: ['Worldwide'],
    },
  },
  // TODO(ar): Arabic content for /ar/services/vue-nuxt-development
} satisfies ServiceEntry
