// English page titles and meta descriptions (global clients).
// Service-page entries are copied from the <head> of design/Service*.dc.html.
// Home, Projects and Arabic & RTL were written from each page's hero text (approved by owner).
import type { PageSeo } from './types'

export default {
  home: {
    title: 'Fatma Tawfeek — Frontend & Shopify Developer',
    description:
      'Freelance Shopify and Vue/Nuxt developer building fast web apps and Shopify stores that sell. Working remotely with clients worldwide.',
  },
  projects: {
    title: 'Projects — Fatma Tawfeek',
    description:
      'Shopify stores, web apps and websites built by Fatma Tawfeek, a freelance Shopify and Nuxt developer — with what was done on each project.',
  },
  'custom-shopify-themes': {
    title: 'Custom Shopify Theme Development — Fatma Tawfeek',
    description:
      'Custom Shopify theme development on Online Store 2.0: fast, mobile-first themes with editable sections, built from your design.',
  },
  'arabic-rtl-shopify-stores': {
    title: 'Arabic & RTL Shopify Store Development — Fatma Tawfeek',
    description:
      'Custom Arabic & RTL Shopify stores for brands selling in Saudi Arabia, the UAE and the Gulf — right-to-left from day one and fast on mobile.',
  },
  'shopify-speed-optimization': {
    title: 'Shopify Speed Optimization — Fatma Tawfeek',
    description:
      'Shopify speed optimization: a clear audit, image and app cleanup, theme code fixes and better Core Web Vitals on mobile.',
  },
  'conversion-focused-ux': {
    title: 'Conversion-focused UX for Shopify Stores — Fatma Tawfeek',
    description:
      'Conversion-focused UX for Shopify: clearer product pages, a simpler cart and checkout, and mobile-first fixes that make buying easier.',
  },
  'vue-nuxt-development': {
    title: 'Vue & Nuxt Development — Fatma Tawfeek',
    description:
      'Vue and Nuxt frontend development for web apps, dashboards and marketing sites: TypeScript, SEO-ready, Arabic and RTL support.',
  },
  privacy: {
    title: 'Privacy Policy — Fatma Tawfeek',
    description:
      'How Fatma Tawfeek handles the personal data you send through the contact form, email or WhatsApp.',
  },
} satisfies Record<string, PageSeo>
