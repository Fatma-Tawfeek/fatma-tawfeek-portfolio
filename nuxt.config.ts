import type { UserConfig } from "vite";
import { untranslatedArPaths } from "./content/case-studies";

// https://nuxt.com/docs/api/configuration/nuxt-config

// The site's public URL, in ONE place. Canonical URLs, hreflang, sitemap, robots.txt, OG images, JSON-LD and
// /llms.txt all read it (through site config). Set NUXT_PUBLIC_SITE_URL in .env and in Cloudflare Pages
// (e.g. https://yourdomain.com, no trailing slash). The site is static, so it's read at build time.
// No fallback domain: `build`/`generate` fail if it's missing, so a placeholder URL can never ship.
// `nuxi dev` (and `prepare` on npm install) use localhost when it isn't set.
const isProductionBuild = process.argv.some(
  (arg) => arg === "build" || arg === "generate",
);
const envSiteUrl = process.env.NUXT_PUBLIC_SITE_URL?.trim();
if (isProductionBuild && !envSiteUrl) {
  throw new Error(
    "NUXT_PUBLIC_SITE_URL is not set. Set it (e.g. https://yourdomain.com) in .env or in Cloudflare Pages → Settings → Variables and Secrets, for the Production environment.",
  );
}
const siteUrl = (envSiteUrl || "http://localhost:3000").replace(/\/+$/, "");

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/i18n",
    "@nuxtjs/seo",
    "@nuxt/fonts",
  ],

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      // lang/dir are set per locale by @nuxtjs/i18n (see app.vue)
      meta: [{ name: "theme-color", content: "#FCFAF6" }],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      ],
      script: [
        {
          // Scroll reveal (plugins/reveal.ts): mark the page before the first paint so v-reveal elements start
          // hidden instead of flashing. If the app's JavaScript fails to start, show everything after 4s.
          key: "reveal-js",
          tagPosition: "head",
          innerHTML:
            "document.documentElement.classList.add('reveal-js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('reveal-js')},4000)",
        },
      ],
    },
  },

  // Public runtime config. Set NUXT_PUBLIC_WEB3FORMS_KEY in .env (never hard-code it).
  runtimeConfig: {
    public: {
      web3formsKey: "",
    },
  },

  // Used by @nuxtjs/seo (sitemap, robots, canonical URLs, OG, schema.org)
  site: {
    url: siteUrl,
    name: "Fatma Tawfeek",
    description:
      "Frontend & Shopify developer — fast web apps and Shopify stores that sell.",
    defaultLocale: "en",
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
    locales: [
      {
        code: "en",
        language: "en",
        name: "English",
        dir: "ltr",
        file: "en.ts",
      },
      {
        code: "ar",
        language: "ar",
        name: "العربية",
        dir: "rtl",
        file: "ar.ts",
      },
    ],
  },

  // robots.txt: allow all crawlers, and name the search and AI crawlers explicitly (AEO / GEO, see CLAUDE.md)
  robots: {
    groups: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
        ],
        allow: ["/"],
      },
    ],
  },

  // One /sitemap.xml (with en/ar alternates) instead of a sitemap index with one file per language
  sitemap: {
    sitemaps: false,
  },

  // The CV keeps its exact file name (underscores, capitals), which the link checker flags on every page
  linkChecker: {
    excludeLinks: ["/cv/**"],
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
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext", "arabic"],
    },
    families: [
      {
        name: "Playfair Display",
        provider: "google",
        weights: [400, 500, 600],
        styles: ["normal", "italic"],
      },
      {
        name: "Plus Jakarta Sans",
        provider: "google",
        weights: [400, 500, 600, 700],
        styles: ["normal"],
      },
      {
        name: "JetBrains Mono",
        provider: "google",
        weights: [400, 500],
        styles: ["normal"],
      },
      // Arabic titles. Kufam is wider than the fallback font, so swapping it in late adds a line to the hero title
      // and pushes the page down (CLS). 'optional' + preload (routeRules) = Kufam if it's ready at first paint,
      // otherwise the fallback for that one page view, never a late swap. It's cached for later pages.
      {
        name: "Kufam",
        provider: "google",
        weights: [400, 500, 600, 700],
        styles: ["normal"],
        display: "optional",
      },
      {
        name: "IBM Plex Sans Arabic",
        provider: "google",
        weights: [400, 500, 600, 700],
        styles: ["normal"],
      },
    ],
  },

  // Cache and security headers live in public/_headers (Cloudflare Pages).
  // Analytics: Cloudflare Web Analytics, turned on in the Cloudflare dashboard (automatic setup). Cloudflare injects
  // its own beacon script into the pages, so there is no analytics code or module here.

  // Preload the big-title fonts so they're ready before the first paint. Otherwise the h1 first draws in a
  // fallback font, then grows when the real font arrives and pushes the page down (layout shift / CLS).
  routeRules: {
    // (`fonts` option typed in types/nitro-fonts.d.ts)
    "/ar": { fonts: { preload: { Kufam: { subsets: ["arabic"] } } } },
    "/ar/**": { fonts: { preload: { Kufam: { subsets: ["arabic"] } } } },
    // Case studies whose Arabic page still shows the English text (TODO(ar)): noindex, which also keeps them out
    // of the sitemap. Goes away when `arReady: true` is set in content/case-studies/<slug>.ts.
    ...Object.fromEntries(
      untranslatedArPaths.map((path) => [path, { robots: "noindex, follow" }]),
    ),
  },

  hooks: {
    // @nuxt/fonts emits each self-hosted font file once per CSS chunk that uses it (same name, same file),
    // which makes Vite print "overwrites a previously emitted file" warnings. Hide only those.
    "vite:extendConfig"(viteConfig) {
      const config = viteConfig as UserConfig; // typed read-only, but this hook is where Nuxt lets modules edit it
      const rollupOptions = ((config.build ??= {}).rollupOptions ??= {});
      const previous = rollupOptions.onwarn;
      rollupOptions.onwarn = (warning, warn) => {
        if (
          warning.code === "FILE_NAME_CONFLICT" &&
          warning.message.includes("/fonts/")
        )
          return;
        previous ? previous(warning, warn) : warn(warning);
      };
    },
  },

  nitro: {
    // Plain static site for Cloudflare Pages, written to dist/. (Not the 'cloudflare-pages-static' preset: it adds a
    // `/* /404.html 404` rule to _redirects, which Cloudflare doesn't support; Pages serves 404.html by itself.)
    // Headers: public/_headers.
    preset: "static",
    output: {
      dir: "{{ rootDir }}/.output",
      publicDir: "{{ rootDir }}/dist",
    },
    prerender: {
      // Write /projects as projects.html (not projects/index.html): Cloudflare Pages then serves /projects
      // directly instead of redirecting to /projects/, so URLs match the canonical tags (no trailing slash).
      autoSubfolderIndex: false,
      crawlLinks: true,
      routes: ["/", "/llms.txt"],
    },
  },
});
