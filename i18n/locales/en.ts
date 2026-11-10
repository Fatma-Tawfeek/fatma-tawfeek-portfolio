// UI strings (English). Locale files are .ts so untranslated Arabic strings can carry TODO(ar) comments.
export default {
  // Site name/description per language, read by @nuxtjs/seo (og:site_name, WebSite JSON-LD)
  nuxtSiteConfig: {
    name: 'Fatma Tawfeek',
    description: 'Frontend & Shopify developer — fast web apps and Shopify stores that sell.',
  },
  site: {
    name: 'Fatma Tawfeek',
    homeLabel: 'Fatma Tawfeek — home',
  },
  nav: {
    home: 'Home',
    label: 'Primary',
    services: 'Services',
    work: 'Work',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    letsTalk: 'Let’s talk',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  footer: {
    contactLinks: 'Contact links',
    email: 'Email',
    privacy: 'Privacy',
    backToTop: 'Back to top',
  },
  whatsapp: {
    label: 'Chat on WhatsApp',
  },
  projects: {
    breadcrumbLabel: 'Breadcrumb',
    breadcrumbHome: 'home',
    breadcrumbCurrent: 'projects',
    title: 'Projects',
    intro: 'Shopify stores, web apps and websites I’ve built — with what I did on each one.',
    filterLabel: 'Filter projects',
    filters: {
      all: 'All',
      shopify: 'Shopify',
      app: 'Web Apps',
      site: 'Websites',
    },
    count: '{n} project | {n} projects',
    comingSoon: 'coming soon',
    stackLabel: 'Technologies used',
    imageAlt: 'Homepage of the {title} website, shown in a browser window',
  },
  service: {
    breadcrumbLabel: 'Breadcrumb',
    breadcrumbHome: 'home',
    breadcrumbServices: 'services',
    seeWork: 'See my work',
    includedLabel: 'what’s included',
    processLabel: 'how it works',
    step: 'step {n}',
    visitLive: 'Visit live site',
    chatWhatsapp: 'Chat on WhatsApp',
    // Approved trust line for the navy CTA band
    trust: 'Working remotely with clients worldwide',
  },
  privacy: {
    title: 'Privacy Policy',
    breadcrumb: 'privacy',
  },
  home: {
    hero: {
      label: 'frontend & shopify developer',
      titleBefore: 'I build fast web apps and Shopify stores that ',
      titleEm: 'sell.',
      intro:
        'I’m Fatma — a frontend developer working with Vue & Nuxt, with a strong understanding of Shopify and e-commerce. Based in Cairo, working remotely.',
      viewWork: 'View my work',
      downloadCv: 'Download CV',
      stack: 'Vue · Nuxt · React · Next.js · Shopify · Liquid',
      status: 'Open to roles & freelance projects',
    },
    marquee: {
      label: 'Services',
      items: [
        'Custom Shopify Themes',
        'Vue & Nuxt Apps',
        'Speed Optimization',
        'Conversion-focused UX',
        'Arabic & RTL Stores',
        'Headless Commerce',
      ],
    },
    services: {
      label: 'services',
      title: 'What I can build for you',
      navLabel: 'Services',
      items: {
        'custom-shopify-themes': {
          title: 'Custom Shopify Themes',
          summary: 'Fast, flexible themes with custom sections your team can edit without code.',
        },
        'arabic-rtl-shopify-stores': {
          title: 'Arabic & RTL Shopify Stores',
          summary: 'Bilingual stores built right-to-left from day one — for brands selling in the Gulf.',
        },
        'shopify-speed-optimization': {
          title: 'Shopify Speed Optimization',
          summary: 'Faster pages and better Core Web Vitals for the store you already have.',
        },
        'conversion-focused-ux': {
          title: 'Conversion-focused UX',
          summary: 'UX improvements to your product, cart and checkout pages that make it easier for customers to buy.',
        },
        'vue-nuxt-development': {
          title: 'Vue & Nuxt Web Apps',
          summary: 'Fast, maintainable Vue and Nuxt frontends for products, dashboards and marketing sites.',
        },
      },
    },
    work: {
      label: 'selected work',
      title: 'Projects',
      viewAll: 'View all projects',
      liveSite: 'Live site',
      screenshot: '{title} screenshot',
    },
    skills: {
      label: 'skills',
      title: 'What I work with',
    },
    experience: {
      label: 'experience',
      title: 'Where I’ve worked',
    },
    contact: {
      label: 'let’s talk',
      titleBefore: 'Have a project ',
      titleEm: 'in mind?',
      intro: 'Open to frontend roles and Shopify projects. I usually reply within a day.',
      // Approved trust line (owner, step 4)
      trust: 'Working remotely with clients worldwide · Cairo (UTC+2), overlapping with Europe and US mornings',
      direct: 'You’ll work directly with me.',
      whatsapp: 'WhatsApp',
    },
    form: {
      label: 'Contact form',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: "you{'@'}company.com",
      need: 'What do you need?',
      needs: {
        shopify: 'Shopify Store',
        frontend: 'Frontend App',
        other: 'Other',
      },
      message: 'Message',
      messagePlaceholder: 'Tell me a bit about your project…',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Thanks — your message was sent. I usually reply within a day.',
      error: 'Something went wrong and your message wasn’t sent. Please try again, or email me at {email}.',
      subject: 'New message from your portfolio',
    },
  },
}
