// All projects — used by /projects (every project) and the home page "Selected work" (featured: true).
// Sources: design/Projects.dc.html, design/MinimalNavy.dc.html and the old portfolio repo
// (github.com/Fatma-Tawfeek/my-portfolio: i18n/locales/en.json + ar.json, components/ProjectSection.vue).
//
// To add a project: copy one of the objects below, fill it in, and save.
//   - slug: unique, lowercase-with-dashes. Also the screenshot file name.
//   - type decides which filter chip shows it: 'shopify' | 'app' (Web Apps) | 'site' (Websites)
//   - live: public URL → shows "Live site ↗"; or note: short text instead (e.g. 'Internal product')
//   - image: true once public/images/projects/<slug>.webp + .jpg exist. To make them: put a screenshot of the
//     top of the page in scripts/screenshot-sources/<slug>.png (or let the script capture `live`), then run
//     `npm run screenshots -- <slug>`. Until then a "[ Title screenshot ]" placeholder is shown.
//   - soon: true → dashed "coming soon" tile instead of a screenshot
//   - featured: true → also shown on the home page (2-column grid: keep the number even)
//   - caseStudy: true → the card links to its own page, /projects/<slug> (see content/case-studies/)
//   - ar: Arabic text for /ar; any field left out falls back to English
// The order here is the order on the page.

export type ProjectType = "shopify" | "app" | "site";

interface ProjectText {
  title: string;
  /** What was built and what you did: 1–2 short, factual sentences. */
  description: string;
  note?: string;
  /** Alt text for the screenshot: what it shows */
  alt?: string;
  /** Italic line inside the "coming soon" tile */
  soonTitle?: string;
}

export interface Project extends ProjectText {
  slug: string;
  type: ProjectType;
  /** Small pill on the screenshot, e.g. 'Nuxt · Live' */
  tag: string;
  stack: string;
  live?: string;
  image?: boolean;
  soon?: boolean;
  featured?: boolean;
  /** true → the card links to /projects/<slug> (content in content/case-studies/<slug>.ts) */
  caseStudy?: boolean;
  ar?: Partial<ProjectText>;
}

export const projects: Project[] = [
  {
    slug: "qamra",
    title: "Qamra",
    type: "shopify",
    tag: "Shopify · Horizon",
    live: "https://qamra-tcx2oadb.myshopify.com",
    image: true,
    alt: "Qamra home page hero with perfume bottles under a full moon",
    description:
      "A bilingual Arabic and English perfume store for Saudi Arabia, designed and built on Shopify’s Horizon theme.",
    stack: "Shopify · Liquid · Horizon · RTL",
    featured: true,
    caseStudy: true,
    ar: {
      title: "قمرا",
      alt: "الواجهة الرئيسية لمتجر قمرا: عبوات عطر تحت قمر مكتمل",
      description:
        "متجر عطور ثنائي اللغة (عربي وإنجليزي) للسوق السعودي، صمّمته وبنيته على ثيم Horizon من شوبيفاي.",
    },
  },
  {
    slug: "amberleaf",
    title: "Amberleaf",
    type: "shopify",
    tag: "Shopify · Horizon",
    live: "https://amberleaf-nru8lwwd.myshopify.com",
    image: true,
    alt: "Amberleaf home page hero with an amber Vitamin C serum bottle on a terracotta arch",
    description:
      "A botanical skincare store, designed and built on Shopify’s Horizon theme.",
    stack: "Shopify · Liquid · Horizon",
    featured: true,
    caseStudy: true,
    ar: {
      alt: "الواجهة الرئيسية لمتجر Amberleaf: عبوة سيروم فيتامين C بلون العنبر أمام قوس بلون التيراكوتا",
      description:
        "متجر لمستحضرات العناية بالبشرة من مكونات نباتية، صمّمته وبنيته على ثيم Horizon من شوبيفاي.",
    },
  },
  {
    slug: "aumet-pulse",
    title: "Aumet Pulse",
    type: "app",
    tag: "Vue · RTL",
    live: "https://pulse.aumet.com/",
    image: true,
    alt: "Aumet Pulse dashboard in Arabic (right-to-left): navigation, subscription status and sales overview cards",
    description:
      "B2B pharmacy platform — marketplace, ERP and POS, fully RTL. As part of the frontend team, I shipped features and led UI/UX improvements.",
    stack: "Vue.js · TypeScript · Pinia",
    featured: true,
    ar: {
      alt: "لوحة تحكم Aumet Pulse بالعربية: القائمة الرئيسية وحالة الاشتراك وبطاقات ملخص المبيعات",
      description:
        "منصة B2B للصيدليات تضم سوقًا إلكترونيًا ونظام ERP ونقاط بيع، بالكامل من اليمين لليسار. ضمن فريق الواجهات الأمامية، طوّرت ميزات جديدة وقُدت تحسينات الواجهة وتجربة المستخدم.",
    },
  },
  {
    slug: "al-habib-factory",
    // Title, description and stack from the approved design (the old repo describes it more generally)
    title: "Al-Habib Factory",
    type: "site",
    tag: "Nuxt · Live",
    live: "https://alhabib-factory.vercel.app/",
    image: true,
    alt: "Al-Habib Factory homepage in Arabic: hero photo of a modern building with aluminium windows and glass facades",
    description:
      "Bilingual site for a Saudi glass & aluminium manufacturer, with online quotes and bookings.",
    stack: "Nuxt.js · Tailwind CSS · PrimeVue",
    featured: true,
    ar: {
      alt: "الصفحة الرئيسية لموقع مصنع الحبيب: صورة لمبنى حديث بنوافذ ألمنيوم وواجهات زجاجية",
      title: "مصنع الحبيب للزجاج والألمنيوم",
      description:
        "موقع تعريفي لمصنع سعودي متخصص في أعمال الزجاج والألمنيوم، يعرض خدماته ومنتجاته ووسائل التواصل.",
    },
  },
  {
    slug: "envi-comm",
    // Description from the approved design. Stack confirmed by owner: Nuxt + Tailwind (no PrimeVue).
    title: "Envi Comm",
    type: "site",
    tag: "Nuxt · Live",
    live: "https://envicomm-revamp.vercel.app/",
    image: true,
    alt: "Envi Comm homepage: “EIS Tailored for Your Industry” banner with photos of the team at project sites",
    description:
      "Multi-page site for an environmental consultancy in the Philippines, covering 12+ services.",
    stack: "Nuxt.js · Tailwind CSS",
    ar: {
      alt: "الصفحة الرئيسية لموقع إنفي كوم: بانر دراسات الأثر البيئي مع صور الفريق في مواقع المشاريع",
      title: "إنفي كوم",
      description:
        "موقع استشاري لخدمات التصاريح البيئية وإدارة الموارد الطبيعية، مع دعم فني وقانوني لتخطيط المشاريع.",
    },
  },
  {
    slug: "start-mediation",
    title: "Start Mediation",
    type: "site",
    tag: "WordPress · Live",
    live: "https://startmediation.co.uk/",
    image: true,
    alt: "Start Mediation homepage: “Solving your Problems & Resolving your Disputes” headline with an illustration",
    description:
      "Website for a UK organization that helps families and communities settle disputes before court — with application and contact forms.",
    stack: "WordPress · Divi",
    ar: {
      alt: "الصفحة الرئيسية لموقع Start Mediation: عنوان حل المشكلات والنزاعات مع رسم توضيحي",
      title: "Start Mediation",
      description:
        "موقع تعريفي لمنظمة بريطانية تقدّم حلولًا ودية للنزاعات الأسرية والمجتمعية قبل اللجوء إلى المحكمة، مع نماذج للتقديم والتواصل.",
    },
  },
  {
    slug: "millennium-star-schools",
    title: "Millennium Star International Schools",
    type: "site",
    tag: "WordPress · Live",
    live: "https://msic.sa/",
    image: true,
    alt: "School homepage: “Perfect Education For Your Child” banner with photos of pupils in class",
    description:
      "Website for international schools in Riyadh, presenting the school stages, activities and photos from the campus.",
    stack: "WordPress",
    ar: {
      alt: "الصفحة الرئيسية لموقع المدرسة: بانر «تعليم مثالي لطفلك» مع صور للطلاب في الفصل",
      title: "مدارس نجمة الألفية العالمية",
      description:
        "موقع تعريفي لمدارس دولية بالرياض، يعرض المراحل التعليمية والأنشطة المختلفة وصورًا من داخل المدرسة.",
    },
  },
  {
    slug: "perfect-solution",
    title: "Perfect Solution Marketing Agency",
    type: "site",
    tag: "WordPress · Live",
    live: "https://psmarketing.com.sa/",
    image: true,
    alt: "Perfect Solution homepage in Arabic: hero banner inviting businesses to try the agency’s services",
    description:
      "Website for a Saudi digital marketing agency, showing its creative services, past work and ways to get in touch.",
    stack: "WordPress · Elementor",
    ar: {
      alt: "الصفحة الرئيسية لموقع الحل الأمثل: بانر يدعو الشركات لتجربة خدمات الوكالة",
      title: "وكالة الحل الأمثل للتسويق",
      description:
        "موقع تعريفي لوكالة تسويق إلكتروني سعودية، يعرض خدماتها الإبداعية وأعمالها السابقة ووسائل التواصل معها.",
    },
  },
  {
    slug: "mosques-app-landing",
    title: "Masajid App Landing Page",
    type: "site",
    tag: "Tailwind · Live",
    live: "https://masajjed.com/",
    image: true,
    alt: "Masajid app landing page in Arabic: three phone screens showing prayer times and nearby mosques",
    description:
      "Landing page for Masajid, an app that connects Muslims with mosques in Saudi Arabia — mosque info, services and directions.",
    stack: "Tailwind CSS",
    ar: {
      alt: "صفحة هبوط تطبيق مساجد: ثلاث شاشات جوال تعرض مواقيت الصلاة وأقرب المساجد",
      title: "صفحة هبوط تطبيق مساجد",
      description:
        "صفحة هبوط لتطبيق يربط المسلمين بالمساجد في السعودية، ويعرض معلوماتها وخدماتها ويسهّل الوصول إليها.",
    },
  },
  {
    slug: "energy-ventures",
    // From the live site (WordPress + Elementor). Owner built the whole site.
    title: "Energy Ventures",
    type: "site",
    tag: "WordPress · Live",
    live: "https://energyventuresegypt.com/",
    image: true,
    alt: "Energy Ventures homepage: Petronas Mach5 banner with a mechanic in a workshop and engine-oil bottles on display",
    description:
      "Website for Energy Ventures in Egypt, presenting Petronas lubricants for passenger cars and heavy-duty vehicles — with an oil finder and a workshop locator.",
    stack: "WordPress · Elementor",
    ar: {
      title: "إنرجي فنتشرز",
      description:
        "موقع لشركة إنرجي فنتشرز في مصر، يعرض زيوت بتروناس لسيارات الركوب والمركبات الثقيلة، مع أداة لاختيار الزيت المناسب ودليل لمراكز الصيانة.",
      alt: "الصفحة الرئيسية لموقع إنرجي فنتشرز: بانر زيوت بتروناس Mach5 مع فني في ورشة وعبوات زيت المحرك",
    },
  },
  {
    slug: "benefits-hero",
    // From the live site (WordPress + Elementor). Owner built the whole site.
    title: "Benefits Hero",
    type: "site",
    tag: "WordPress · Live",
    live: "https://benefits-hero.com/",
    image: true,
    alt: "Benefits Hero homepage: “Giving HR & Employees Superpowers” hero with three people wearing superhero masks",
    description:
      "Marketing website for Benefits Hero, a cloud-based employee benefits and HR system — covering its HR features, exclusive benefits and legal services.",
    stack: "WordPress · Elementor",
    ar: {
      title: "Benefits Hero",
      description:
        "موقع تسويقي لمنصة Benefits Hero السحابية لمزايا الموظفين والموارد البشرية، يعرض خصائص النظام والمزايا الحصرية والخدمات القانونية.",
      alt: "الصفحة الرئيسية لموقع Benefits Hero: عنوان «قوى خارقة للموارد البشرية والموظفين» مع ثلاثة أشخاص بأقنعة أبطال خارقين",
    },
  },
];

/** Image path without extension: /images/projects/<slug> (.webp + .jpg) */
export const projectImage = (p: Pick<Project, "slug">) =>
  `/images/projects/${p.slug}`;
