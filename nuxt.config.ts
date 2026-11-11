// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/fonts',
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      // lang/dir are set per locale by @nuxtjs/i18n (see app.vue)
      meta: [{ name: 'theme-color', content: '#FCFAF6' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  // Public runtime config. Set NUXT_PUBLIC_WEB3FORMS_KEY in .env (never hard-code it).
  runtimeConfig: {
    public: {
      web3formsKey: '',
    },
  },

  // Used by @nuxtjs/seo (sitemap, robots, canonical URLs, OG, schema.org)
  site: {
    // TODO: replace with the real *.vercel.app URL after the first deploy (or set NUXT_SITE_URL)
    url: 'https://fatma-tawfeek.vercel.app',
    name: 'Fatma Tawfeek',
    description: 'Frontend & Shopify developer — fast web apps and Shopify stores that sell.',
    defaultLocale: 'en',
  },

  i18n: {
    baseUrl: 'https://fatma-tawfeek.vercel.app',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', name: 'English', dir: 'ltr', file: 'en.ts' },
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.ts' },
    ],
  },

  // robots.txt: allow all crawlers, and name the search and AI crawlers explicitly (AEO / GEO, see CLAUDE.md)
  robots: {
    groups: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
        allow: ['/'],
      },
    ],
  },

  tailwindcss: {
    cssPath: false, // we import Tailwind ourselves in assets/css/main.css
    viewer: false,
  },

  // Self-hosts and preloads the Google fonts used by the design
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext', 'arabic'],
    },
    families: [
      { name: 'Playfair Display', provider: 'google', weights: [400, 500, 600], styles: ['normal', 'italic'] },
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal'] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500], styles: ['normal'] },
      { name: 'Kufam', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal'] },
      { name: 'IBM Plex Sans Arabic', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal'] },
    ],
  },

  // Cache images for 30 days (file names aren't hashed, so not "immutable"). /_nuxt/ assets are already cached for a year.
  routeRules: {
    '/images/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/og/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/favicon.*': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/llms.txt'],
    },
  },
})
