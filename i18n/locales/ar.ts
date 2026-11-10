// UI strings (Arabic). Header, hero, marquee and WhatsApp copy come from design/HeroMinimalAR.dc.html.
export default {
  site: {
    name: 'فاطمة توفيق',
    homeLabel: 'فاطمة توفيق — الرئيسية',
  },
  nav: {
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
  },
}
