// https://nuxt.com/docs/api/configuration/nuxt-config

// The site's public URL, in ONE place. Canonical URLs, hreflang, sitemap, robots.txt, OG images, JSON-LD and
// /llms.txt all read it (through site config). Set NUXT_PUBLIC_SITE_URL in .env and in Cloudflare Pages
// (e.g. https://yourdomain.com, no trailing slash). The site is static, so it's read at build time.
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://example.com').replace(/\/+$/, '')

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
    url: siteUrl,
    name: 'Fatma Tawfeek',
    description: 'Frontend & Shopify developer — fast web apps and Shopify stores that sell.',
    defaultLocale: 'en',
  },

  i18n: {
    baseUrl: siteUrl,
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

  // One /sitemap.xml (with en/ar alternates) instead of a sitemap index with one file per language
  sitemap: {
    sitemaps: false,
  },

  // Link preview images are pre-made files (public/og/, `npm run og`), so the OG image generator isn't used
  ogImage: {
    enabled: false,
  },

  seo: {
    // Needs Unhead v3 (Nuxt 4); on Nuxt 3 it only logs a warning
    treeShakeUseSeoMeta: false,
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

  // Cache and security headers live in public/_headers (Cloudflare Pages).

  hooks: {
    // @nuxt/fonts emits each self-hosted font file once per CSS chunk that uses it (same name, same file),
    // which makes Vite print "overwrites a previously emitted file" warnings. Hide only those.
    'vite:extendConfig'(config) {
      const rollupOptions = ((config.build ??= {}).rollupOptions ??= {})
      const previous = rollupOptions.onwarn
      rollupOptions.onwarn = (warning, warn) => {
        if (warning.code === 'FILE_NAME_CONFLICT' && warning.message.includes('/fonts/')) return
        previous ? previous(warning, warn) : warn(warning)
      }
    },
  },

  nitro: {
    // Plain static site for Cloudflare Pages, written to dist/. (Not the 'cloudflare-pages-static' preset: it adds a
    // `/* /404.html 404` rule to _redirects, which Cloudflare doesn't support; Pages serves 404.html by itself.)
    // Headers: public/_headers.
    preset: 'static',
    output: {
      dir: '{{ rootDir }}/.output',
      publicDir: '{{ rootDir }}/dist',
    },
    prerender: {
      // Write /projects as projects.html (not projects/index.html): Cloudflare Pages then serves /projects
      // directly instead of redirecting to /projects/, so URLs match the canonical tags (no trailing slash).
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: ['/', '/llms.txt'],
    },
  },
})
