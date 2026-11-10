// Facts for the home page JSON-LD (Person + ProfessionalService), see CLAUDE.md "SEO → Technical".
// Only facts already on the site: name, title, Cairo/remote, contact links. No prices.
import { links } from './site'

export const sameAs = [links.linkedin, links.github, links.upwork]

export const knowsAbout = ['Shopify', 'Liquid', 'Vue', 'Nuxt', 'RTL']

export const areaServed = [
  'Worldwide',
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'Saudi Arabia',
  'United Arab Emirates',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Egypt',
]

export const schemaText = {
  en: {
    jobTitle: 'Frontend & Shopify Developer',
    serviceName: 'Fatma Tawfeek — Shopify & Vue/Nuxt Development',
    serviceDescription:
      'Freelance Shopify and Vue/Nuxt developer: custom Shopify themes, Arabic & RTL Shopify stores, Shopify speed optimization, conversion-focused UX and Vue & Nuxt web apps. Working remotely with clients worldwide.',
  },
  ar: {
    jobTitle: 'مطوّرة واجهات أمامية وشوبيفاي',
    serviceName: 'فاطمة توفيق — تصميم متاجر شوبيفاي وتطوير مواقع Vue وNuxt',
    serviceDescription:
      'مطوّرة شوبيفاي تعمل عن بُعد: تصميم متاجر شوبيفاي عربية من اليمين لليسار، ثيمات شوبيفاي مخصصة، تسريع متاجر شوبيفاي، تحسين تجربة الشراء، ومواقع وتطبيقات بـ Vue وNuxt.',
  },
}
