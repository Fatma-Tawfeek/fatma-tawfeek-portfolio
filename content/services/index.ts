// Service pages, keyed by slug → /services/<slug> (and /ar/services/<slug>).
//
// To add a page later (e.g. a niche page like 'shopify-developer-for-fashion-brands'):
//   1. create content/services/<slug>.ts (copy an existing file; genuinely different content, no thin pages)
//   2. register it in `servicePages` below
//   3. add its title + description to content/seo/en.ts (and ar.ts)
// Only slugs in `serviceSlugs` appear in the home "// services" list.
import type { ServiceEntry } from './types'
import customShopifyThemes from './custom-shopify-themes'
import arabicRtlShopifyStores from './arabic-rtl-shopify-stores'
import shopifySpeedOptimization from './shopify-speed-optimization'
import conversionFocusedUx from './conversion-focused-ux'
import vueNuxtDevelopment from './vue-nuxt-development'

export const servicePages = {
  'custom-shopify-themes': customShopifyThemes,
  'arabic-rtl-shopify-stores': arabicRtlShopifyStores,
  'shopify-speed-optimization': shopifySpeedOptimization,
  'conversion-focused-ux': conversionFocusedUx,
  'vue-nuxt-development': vueNuxtDevelopment,
} satisfies Record<string, ServiceEntry>

export type ServicePageSlug = keyof typeof servicePages

/** Home page services list, in display order. */
export const serviceSlugs = [
  'custom-shopify-themes',
  'arabic-rtl-shopify-stores',
  'shopify-speed-optimization',
  'conversion-focused-ux',
  'vue-nuxt-development',
] as const satisfies readonly ServicePageSlug[]

export type ServiceSlug = (typeof serviceSlugs)[number]

export const isServicePage = (slug: string): slug is ServicePageSlug => slug in servicePages
