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
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.ts' },
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.ts' },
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

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },
})
