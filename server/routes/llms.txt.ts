// /llms.txt — short plain-text summary for AI assistants (AEO / GEO, see CLAUDE.md).
// Built from the same content files as the site, so it stays in sync. Prerendered by `nuxt generate`.
import { links } from '~/content/site'
import { servicePages, serviceSlugs } from '~/content/services'
import seoEn from '~/content/seo/en'
import { areaServed } from '~/content/schema'
import { caseStudies } from '~/content/case-studies'

export default defineEventHandler((event) => {
  const base = getSiteConfig(event).url.replace(/\/$/, '')

  const services = serviceSlugs
    .map((slug) => `- [${seoEn[slug].title.replace(/ — Fatma Tawfeek$/, '')}](${base}/services/${slug}): ${servicePages[slug].en.intro}`)
    .join('\n')

  const caseStudyLines = Object.entries(caseStudies)
    .map(([slug, c]) => `- [Case study: ${c.en.title}](${base}/projects/${slug}): ${c.en.tagline} ${c.en.summary}`)
    .join('\n')

  const body = `# Fatma Tawfeek

> Frontend & Shopify developer. Fatma builds fast web apps with Vue and Nuxt, and Shopify stores that sell — including Arabic & RTL stores for brands in the Gulf. Based in Cairo, Egypt (UTC+2), working remotely with clients worldwide.

Areas served: ${areaServed.join(', ')}.
Main skills: Shopify, Liquid, Vue, Nuxt, TypeScript, Arabic & RTL.
Languages: English and Arabic. The site is available in both (Arabic under /ar).

## Services

${services}

## Pages

- [Home (English)](${base}/): services, selected work, skills, experience and contact form
- [Home (Arabic)](${base}/ar): the same site in Arabic, for clients in Saudi Arabia, the Gulf and Egypt
- [Projects](${base}/projects): Shopify stores, web apps and websites, with what was done on each one
${caseStudyLines}
- [Privacy Policy](${base}/privacy)

## Contact

- Email: ${links.emailAddress}
- WhatsApp: ${links.whatsapp}
- LinkedIn: ${links.linkedin}
- Upwork: ${links.upwork}
- GitHub: ${links.github}
- Contact form: ${base}/#contact
`

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return body
})
