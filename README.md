# Fatma Tawfeek — Portfolio

Personal portfolio of a Frontend & Shopify developer, with English and Arabic (RTL) pages.

**Live site:** [fatmatawfeek.com](https://fatmatawfeek.com)

## Tech stack

- [Nuxt 3](https://nuxt.com) + TypeScript, statically generated (`nuxt generate`)
- [Tailwind CSS 3](https://tailwindcss.com) (`@nuxtjs/tailwindcss`)
- [`@nuxtjs/i18n`](https://i18n.nuxtjs.org): English (default) and Arabic under `/ar`
- [`@nuxtjs/seo`](https://nuxtseo.com): sitemap, robots.txt, meta tags, schema.org, link checker
- [`@nuxt/fonts`](https://fonts.nuxt.com): self-hosted Google Fonts (Playfair Display, Plus Jakarta Sans, JetBrains Mono, Kufam, IBM Plex Sans Arabic)
- [Playwright](https://playwright.dev) + [sharp](https://sharp.pixelplumbing.com) for the project screenshot and Open Graph image scripts
- [Web3Forms](https://web3forms.com) for the contact form
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com)

## Features

- **Home page** with services, selected work, skills, experience and a contact section
- **Projects page** with filter chips (All / Shopify / Web Apps / Websites)
- **Case study pages** (`/projects/<slug>`) with a demo video and a write-up of the work
- **Five service pages** (`/services/<slug>`) built from one template and content files in `content/services/`
- **Arabic version** under `/ar` with `dir="rtl"`, logical CSS and Arabic fonts
- **Contact form** (Web3Forms) with a honeypot field and inline success / error states
- **Privacy policy page**, custom 404 page, CV download and a WhatsApp button
- **SEO**: unique titles and descriptions per page and language, canonical URLs, `hreflang`, sitemap,
  robots.txt, JSON-LD (Person, ProfessionalService, Service, BreadcrumbList) and pre-made Open Graph images
- **`/llms.txt`**: a plain-text summary of the site for AI assistants, built from the same content files
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Security and cache headers for Cloudflare Pages in `public/_headers`

## Local development

Requires the Node version in `.node-version`.

```bash
cp .env.example .env    # set NUXT_PUBLIC_SITE_URL and NUXT_PUBLIC_WEB3FORMS_KEY
npm install
npm run dev             # http://localhost:3000
npm run generate        # static build to dist/
npm run preview         # preview the build
```

Other scripts:

```bash
npm run typecheck       # type-check the project
npm run screenshots     # make project screenshots in public/images/projects/
npm run og              # make Open Graph images in public/og/
```

`NUXT_PUBLIC_SITE_URL` is required for `build` and `generate`: canonical URLs, the sitemap and JSON-LD use it.

## Author

**Fatma Tawfeek**: [fatmatawfeek.com](https://fatmatawfeek.com) · [LinkedIn](https://www.linkedin.com/in/fatmatawfeek)
