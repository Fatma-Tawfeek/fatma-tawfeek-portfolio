// UI strings (Arabic). Header, hero, marquee and WhatsApp copy come from design/HeroMinimalAR.dc.html.
export default {
  site: {
    name: 'فاطمة توفيق',
    homeLabel: 'فاطمة توفيق — الرئيسية',
  },
  nav: {
    home: 'الرئيسية',
    label: 'القائمة الرئيسية',
    services: 'الخدمات',
    work: 'الأعمال',
    skills: 'المهارات',
    experience: 'الخبرات',
    contact: 'تواصل',
    letsTalk: 'لنتحدث',
    openMenu: 'Open menu', // TODO(ar)
    closeMenu: 'Close menu', // TODO(ar)
  },
  footer: {
    contactLinks: 'Contact links', // TODO(ar)
    email: 'Email', // TODO(ar)
    privacy: 'Privacy', // TODO(ar)
    backToTop: 'Back to top', // TODO(ar)
  },
  whatsapp: {
    label: 'تواصل عبر واتساب',
  },
  // TODO(ar): projects page strings — English placeholders until the Arabic copy is provided.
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
    stackLabel: 'التقنيات المستخدمة',
    imageAlt: 'الصفحة الرئيسية لموقع {title} داخل نافذة متصفح',
  },
  // TODO(ar): service page labels — English placeholders until the Arabic copy is provided.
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
  home: {
    hero: {
      label: 'مطوّرة واجهات أمامية وشوبيفاي',
      titleBefore: 'أبني مواقع وتطبيقات سريعة، ومتاجر شوبيفاي ',
      titleEm: 'تبيع.',
      intro:
        'أنا فاطمة، مطوّرة واجهات أمامية أعمل بـ Vue وNuxt، ولديّ فهم قوي لشوبيفاي والتجارة الإلكترونية. من القاهرة، وأعمل عن بُعد.',
      viewWork: 'شاهد أعمالي',
      downloadCv: 'تحميل السيرة الذاتية',
      stack: 'Vue · Nuxt · React · Next.js · Shopify · Liquid',
      status: 'متاحة لوظائف ومشاريع فريلانس',
    },
    marquee: {
      label: 'الخدمات',
      items: [
        'ثيمات شوبيفاي مخصّصة',
        'متاجر عربية وثنائية اللغة',
        'تحسين سرعة المتجر',
        'تجربة مستخدم ترفع المبيعات',
        'تطبيقات Vue وNuxt',
      ],
    },
    services: {
      label: 'services', // TODO(ar)
      title: 'What I can build for you', // TODO(ar)
      navLabel: 'الخدمات',
      // TODO(ar): service titles and summaries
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
    // TODO(ar): everything below is the English text as a placeholder until the Arabic copy is provided.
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
