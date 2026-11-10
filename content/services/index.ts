// Service slugs in display order (home services list, links to /services/<slug>).
// Titles and summaries for the home list live in i18n/locales (home.services.items.<slug>).
// Full page content per service is added in step 6.
export const serviceSlugs = [
  'custom-shopify-themes',
  'arabic-rtl-shopify-stores',
  'shopify-speed-optimization',
  'conversion-focused-ux',
  'vue-nuxt-development',
] as const

export type ServiceSlug = (typeof serviceSlugs)[number]
