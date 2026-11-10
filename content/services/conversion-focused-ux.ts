// design/ServiceUX.dc.html
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'conversion-focused ux',
    title: { before: 'Store UX that makes buying ', em: 'feel easy.' },
    intro:
      'I review and improve your product, cart and checkout experience — clearer layouts, fewer distractions, and fewer steps between a visitor and a sale.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Product pages', 'Cart & checkout', 'Mobile UX', 'Navigation & search', 'Trust signals'],
    included: {
      title: 'Where I can help',
      items: [
        { title: 'UX review', text: 'A page-by-page review of where shoppers get stuck or leave.' },
        { title: 'Product pages', text: 'Clearer images, variants, pricing and delivery information.' },
        { title: 'Cart & checkout', text: 'A simpler cart, helpful upsells and fewer steps to pay.' },
        { title: 'Mobile-first fixes', text: 'Thumb-friendly buttons, readable text and sticky actions.' },
        { title: 'Navigation & search', text: 'Help customers find the right product faster.' },
        { title: 'Trust signals', text: 'Reviews, policies, shipping and returns where buyers look for them.' },
      ],
    },
    process: {
      title: 'How it works',
      steps: [
        { title: 'Review', text: 'I go through your store the way your customers do.' },
        { title: 'Prioritize', text: 'A short list of improvements, ordered by impact and effort.' },
        { title: 'Implement', text: 'Changes built into your theme and tested on mobile.' },
        { title: 'Measure', text: 'We compare results with your store’s analytics.' },
      ],
    },
    cta: { before: 'Let’s make your store ', em: 'easier to buy from.' },
    schema: {
      name: 'Conversion-focused UX for Shopify Stores',
      serviceType: 'E-commerce UX design',
      areaServed: ['Worldwide'],
    },
  },
  // TODO(ar): Arabic content for /ar/services/conversion-focused-ux
} satisfies ServiceEntry
