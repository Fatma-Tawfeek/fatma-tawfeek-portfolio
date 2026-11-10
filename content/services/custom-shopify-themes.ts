// design/ServiceThemes.dc.html
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'custom shopify themes',
    title: { before: 'Custom Shopify themes built around your brand — ', em: 'and your sales.' },
    intro:
      'I build custom Shopify themes on Online Store 2.0 — fast, mobile-first, and made of sections your team can edit without touching code.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Liquid', 'Online Store 2.0', 'Custom Sections & Blocks', 'Metafields', 'Core Web Vitals'],
    included: {
      title: 'What you get',
      items: [
        { title: 'Design to theme', text: 'Your Figma design turned into a clean, pixel-accurate Liquid theme.' },
        { title: 'Editable sections', text: 'Reusable sections and blocks you can rearrange from the theme editor.' },
        { title: 'Product pages that sell', text: 'Clear variants, galleries, delivery info and a sticky add-to-cart.' },
        { title: 'Fast by default', text: 'Lean code, optimized images and no unnecessary apps.' },
        { title: 'Metafields & custom data', text: 'Size charts, specs and ingredients shown cleanly on every product.' },
        { title: 'Clean handover', text: 'Documented code and a walkthrough of how to manage your store.' },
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
    cta: { before: 'Ready for a theme that’s ', em: 'truly yours?' },
    schema: {
      name: 'Custom Shopify Theme Development',
      serviceType: 'Shopify theme development',
      areaServed: ['Worldwide'],
    },
  },
  // TODO(ar): Arabic content for /ar/services/custom-shopify-themes
} satisfies ServiceEntry
