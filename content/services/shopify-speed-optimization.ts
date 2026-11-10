// design/ServiceSpeed.dc.html
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'shopify speed optimization',
    title: { before: 'A faster Shopify store — ', em: 'fewer lost customers.' },
    intro:
      'Slow pages cost sales, especially on mobile. I find what slows your store down, fix it, and improve your Core Web Vitals — without changing how it looks.',
    primaryCta: 'Ask for a speed audit',
    tags: ['Core Web Vitals', 'LCP · INP · CLS', 'Lighthouse', 'Image optimization', 'Liquid'],
    included: {
      title: 'What I fix',
      items: [
        { title: 'Speed audit', text: 'A clear report of what’s slowing your store down and why.' },
        { title: 'Images & media', text: 'Modern formats, correct sizes and lazy loading where it helps.' },
        { title: 'App cleanup', text: 'Leftover code and scripts from apps you no longer use, removed.' },
        { title: 'Theme code', text: 'Lighter Liquid, CSS and JavaScript that loads only where it’s needed.' },
        { title: 'Core Web Vitals', text: 'LCP, INP and CLS improved on your real mobile pages.' },
        { title: 'Before & after', text: 'Measured results, so you can see exactly what changed.' },
      ],
    },
    process: {
      title: 'How a speed project works',
      steps: [
        { title: 'Audit', text: 'I test your key pages and find the biggest problems.' },
        { title: 'Prioritize', text: 'You get a short list of fixes, ordered by impact.' },
        { title: 'Fix', text: 'Changes are made on a copy of your theme, never on the live store.' },
        { title: 'Measure', text: 'I re-test and share the before-and-after numbers.' },
      ],
    },
    cta: { before: 'Want to know what’s ', em: 'slowing you down?' },
    schema: {
      name: 'Shopify Speed Optimization',
      serviceType: 'Website performance optimization',
      areaServed: ['Worldwide'],
    },
  },
  // TODO(ar): Arabic content for /ar/services/shopify-speed-optimization
} satisfies ServiceEntry
