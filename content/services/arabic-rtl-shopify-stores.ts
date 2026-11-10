// design/ServiceRTL.dc.html — stays in English too (international brands entering the Gulf).
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'arabic & rtl shopify stores',
    title: { before: 'Arabic & RTL Shopify stores that feel native — ', em: 'and sell.' },
    intro:
      'I build custom Shopify themes for brands selling in Saudi Arabia, the UAE and the wider Gulf — designed right-to-left from day one, fast on mobile, and easy for your team to manage.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Liquid', 'Online Store 2.0', 'RTL layouts', 'Arabic typography', 'Core Web Vitals'],
    included: {
      title: 'Everything an Arabic store needs',
      items: [
        { title: 'Full RTL theme', text: 'Every page, menu, cart and checkout step built right-to-left — not a flipped English theme.' },
        { title: 'Arabic + English', text: 'A clean language switcher with proper Arabic typography and translated content structure.' },
        { title: 'Local payments', text: 'Checkout ready for the payment methods Gulf shoppers expect, through Shopify’s payment apps.' },
        { title: 'Fast on mobile', text: 'Optimized images, lean code and Core Web Vitals checked before launch.' },
        { title: 'Arabic SEO', text: 'Arabic titles, descriptions and structured data so customers can find you in Arabic searches.' },
        { title: 'Easy to edit', text: 'Custom sections you can rearrange and update from the Shopify editor without code.' },
      ],
    },
    process: {
      title: 'From first call to launch',
      steps: [
        { title: 'Call', text: 'A short call to understand your brand, products and goals.' },
        { title: 'Plan', text: 'A clear scope, timeline and price — before any work starts.' },
        { title: 'Build', text: 'Your store built in a private preview you can review as it grows.' },
        { title: 'Launch', text: 'Final checks, speed test, and launch — plus support after.' },
      ],
    },
    related: {
      label: 'rtl experience',
      title: 'Al-Habib Factory',
      text: 'A bilingual Arabic/English site for a Saudi manufacturer, built right-to-left with online quote and booking flows.',
      link: 'https://www.alhabibfactory.com/',
      placeholder: 'Arabic store screenshot',
    },
    cta: { before: 'Ready to launch your ', em: 'Arabic store?' },
    schema: {
      name: 'Arabic & RTL Shopify Store Development',
      serviceType: 'Shopify store development',
      areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'Worldwide'],
    },
  },
  // TODO(ar): Arabic content for /ar/services/arabic-rtl-shopify-stores (the English page stays too).
} satisfies ServiceEntry
