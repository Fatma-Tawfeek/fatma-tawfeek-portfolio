// UI strings (Arabic). Header, hero, marquee and WhatsApp copy come from design/HeroMinimalAR.dc.html.
// The rest is Arabic marketing copy written for Gulf and Egyptian clients (not literal translations), based only on
// the facts in the English text. Owner: please review.
export default {
  // Site name/description per language, read by @nuxtjs/seo (og:site_name, WebSite JSON-LD)
  nuxtSiteConfig: {
    name: 'فاطمة توفيق',
    description: 'مطوّرة واجهات أمامية وشوبيفاي — مواقع وتطبيقات سريعة، ومتاجر شوبيفاي تبيع.',
  },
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
    letsTalk: 'ابدأ مشروعك', // was 'لنتحدث' (design) — changed by owner for a clearer call to action
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
  },
  footer: {
    contactLinks: 'روابط التواصل',
    email: 'البريد',
    cv: 'السيرة الذاتية',
    cvLabel: 'السيرة الذاتية (بالإنجليزية، PDF، تفتح في نافذة جديدة)',
    privacy: 'الخصوصية',
    backToTop: 'العودة للأعلى',
  },
  whatsapp: {
    label: 'تواصل عبر واتساب',
  },
  projects: {
    breadcrumbLabel: 'مسار التنقل',
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'أعمالي',
    title: 'أعمالي',
    intro: 'متاجر شوبيفاي ومواقع وتطبيقات ويب نفّذتها لعملاء في السعودية ومصر وخارجها — مع ما قمت به في كل مشروع.',
    filterLabel: 'تصفية المشاريع',
    filters: {
      all: 'الكل',
      shopify: 'شوبيفاي',
      app: 'تطبيقات ويب',
      site: 'مواقع',
    },
    count: 'عدد المشاريع: {n}',
    comingSoon: 'قريبًا',
    stackLabel: 'التقنيات المستخدمة',
    imageAlt: 'الصفحة الرئيسية لموقع {title} داخل نافذة متصفح',
  },
  caseStudy: {
    cardLink: 'تفاصيل المشروع',
    back: 'كل المشاريع',
    breadcrumbLabel: 'مسار التنقل',
    detailsLabel: 'معلومات المشروع',
    type: 'نوع المشروع',
    year: 'السنة',
    role: 'دوري',
    tech: 'التقنيات المستخدمة',
    visitLive: 'زيارة المتجر',
    newTab: '(يفتح في نافذة جديدة)',
    password: 'كلمة المرور',
    builtLabel: 'المميزات',
    builtTitle: 'ما الذي نفّذته',
    galleryTitle: 'لقطات من المتجر',
    englishVersion: 'عرض النسخة الإنجليزية',
    challengesLabel: 'التحديات',
    challengesTitle: 'التحديات وكيف تعاملت معها',
    playVideo: 'تشغيل العرض',
    pauseVideo: 'إيقاف العرض مؤقتًا',
  },
  service: {
    breadcrumbLabel: 'مسار التنقل',
    breadcrumbHome: 'الرئيسية',
    breadcrumbServices: 'الخدمات',
    seeWork: 'شاهد أعمالي',
    includedLabel: 'ماذا تشمل الخدمة',
    processLabel: 'خطوات العمل',
    step: 'الخطوة {n}',
    visitLive: 'زيارة الموقع',
    viewCaseStudy: 'تفاصيل المشروع',
    chatWhatsapp: 'تواصل عبر واتساب',
    // Trust line for the navy CTA band (Arabic audience: Saudi/Gulf/Egypt)
    trust: 'أعمل عن بُعد مع عملاء من السعودية ومصر وحول العالم',
  },
  error: {
    label: 'خطأ {code}',
    notFoundTitle: 'هذه الصفحة ',
    notFoundEm: 'غير موجودة.',
    notFoundText: 'ربما الرابط قديم أو به خطأ. يمكنك البدء من هنا بدلًا من ذلك.',
    title: 'حدث ',
    titleEm: 'خطأ ما.',
    text: 'عذرًا، تعذّر تحميل الصفحة. حاول مرة أخرى، أو تواصل معي مباشرة.',
    home: 'العودة للرئيسية',
    projects: 'شاهد أعمالي',
    pageTitle: 'الصفحة غير موجودة — فاطمة توفيق',
    errorPageTitle: 'خطأ — فاطمة توفيق',
  },
  privacy: {
    title: 'سياسة الخصوصية',
    breadcrumb: 'الخصوصية',
  },
  home: {
    hero: {
      label: 'مطوّرة واجهات أمامية وشوبيفاي',
      titleBefore: 'أبني مواقع وتطبيقات سريعة، ومتاجر شوبيفاي ',
      titleEm: 'تبيع.',
      intro:
        'أنا فاطمة، مطوّرة واجهات أمامية أعمل بـ Vue وNuxt، ولديّ فهم قوي لشوبيفاي والتجارة الإلكترونية. من القاهرة، وأعمل عن بُعد.',
      viewWork: 'شاهد أعمالي',
      downloadCv: 'تحميل السيرة الذاتية (بالإنجليزية)', // design: 'تحميل السيرة الذاتية'; owner added (بالإنجليزية) because the CV is in English
      downloadCvLabel: 'تحميل السيرة الذاتية (بالإنجليزية، PDF، تفتح في نافذة جديدة)',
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
      label: 'خدماتي',
      title: 'ماذا يمكنني أن أبني لك؟',
      navLabel: 'الخدمات',
      items: {
        'custom-shopify-themes': {
          title: 'تصميم ثيمات شوبيفاي مخصّصة',
          summary: 'ثيمات سريعة ومرنة بأقسام مخصّصة يعدّلها فريقك بنفسه دون كود.',
        },
        'arabic-rtl-shopify-stores': {
          title: 'متاجر شوبيفاي عربية (RTL)',
          summary: 'متاجر ثنائية اللغة مبنية من اليمين لليسار من أول يوم — للعلامات التي تبيع في السعودية والخليج.',
        },
        'shopify-speed-optimization': {
          title: 'تسريع متجر شوبيفاي',
          summary: 'صفحات أسرع ونتائج أفضل في Core Web Vitals لمتجرك الحالي.',
        },
        'conversion-focused-ux': {
          title: 'تجربة مستخدم ترفع المبيعات',
          summary: 'تحسينات على صفحات المنتج والسلة والدفع تجعل الشراء أسهل لعملائك.',
        },
        'vue-nuxt-development': {
          title: 'تطوير تطبيقات Vue وNuxt',
          summary: 'واجهات Vue وNuxt سريعة وسهلة الصيانة للمنتجات الرقمية ولوحات التحكم والمواقع التسويقية.',
        },
      },
    },
    work: {
      label: 'أعمال مختارة',
      title: 'أعمالي',
      viewAll: 'كل الأعمال',
      liveSite: 'زيارة الموقع',
      screenshot: 'صورة {title}',
    },
    skills: {
      label: 'المهارات',
      title: 'التقنيات التي أعمل بها',
    },
    experience: {
      label: 'الخبرات',
      title: 'أين عملت',
    },
    contact: {
      label: 'تواصل معي',
      titleBefore: 'لديك مشروع ',
      titleEm: 'في بالك؟',
      intro: 'متاحة لوظائف الواجهات الأمامية ومشاريع شوبيفاي. عادةً أرد خلال يوم واحد.',
      // Trust line (Arabic audience): Cairo time is close to Riyadh and Dubai
      trust: 'أعمل عن بُعد مع عملاء من السعودية ومصر وحول العالم · من القاهرة، وبتوقيت قريب من الخليج',
      whatsapp: 'واتساب',
    },
    form: {
      label: 'نموذج التواصل',
      name: 'الاسم',
      namePlaceholder: 'اسمك',
      email: 'البريد الإلكتروني',
      emailPlaceholder: "you{'@'}company.com",
      need: 'ماذا تحتاج؟',
      needs: {
        shopify: 'متجر شوبيفاي',
        frontend: 'تطبيق ويب',
        other: 'أخرى',
      },
      message: 'رسالتك',
      messagePlaceholder: 'أخبرني باختصار عن مشروعك…',
      send: 'أرسل رسالتك',
      sending: 'جارٍ الإرسال…',
      success: 'شكرًا لك — وصلت رسالتك، وعادةً أرد خلال يوم واحد.',
      error: 'حدث خطأ ولم تُرسل رسالتك. حاول مرة أخرى، أو راسلني على {email}.',
      // Email subject the owner receives (kept in English)
      subject: 'New message from your portfolio (Arabic site)',
    },
  },
}
