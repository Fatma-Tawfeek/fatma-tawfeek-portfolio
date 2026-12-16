// Vue & Nuxt development service page
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'vue & nuxt web apps',
    title: { before: 'Vue & Nuxt frontends that are fast — ', em: 'and easy to grow.' },
    intro:
      'I build Vue and Nuxt frontends for products, dashboards and marketing sites — typed, SEO-ready, and structured so your team can keep building on them.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Tailwind CSS', 'i18n & RTL'],
    included: {
      title: 'What I build',
      items: [
        { title: 'Web apps & dashboards', text: 'Complex interfaces, forms and data tables that stay fast.' },
        { title: 'Marketing sites', text: 'Server-rendered Nuxt pages that load fast and rank well.' },
        { title: 'API integration', text: 'Clean connection to your backend with organized state management.' },
        { title: 'Arabic & RTL', text: 'Multilingual interfaces with proper right-to-left layouts.' },
        { title: 'Design to code', text: 'Figma designs turned into reusable, accessible components.' },
        { title: 'Maintainable code', text: 'TypeScript, clear structure and notes your team can follow.' },
      ],
    },
    process: {
      title: 'From first call to launch',
      steps: [
        { title: 'Call', text: 'A short call to understand your business, goals and timeline.' },
        { title: 'Plan', text: 'A clear scope, timeline and price — before any work starts.' },
        { title: 'Build', text: 'Work happens in a private preview you can review as it grows.' },
        { title: 'Launch', text: 'Final checks, speed test and launch — plus support after.' },
      ],
    },
    // Text from content/projects.ts (aumet-pulse)
    related: {
      label: 'selected work',
      title: 'Aumet Pulse',
      text: 'B2B pharmacy platform — marketplace, ERP and POS, fully RTL. As part of the frontend team, I shipped features and led UI/UX improvements with Vue.js, TypeScript and Pinia.',
      link: 'https://pulse.aumet.com/',
      placeholder: 'Aumet Pulse dashboard in Arabic (right-to-left): navigation, subscription status and sales overview cards',
      image: '/images/projects/aumet-pulse',
    },
    cta: { before: 'Need a Vue or Nuxt developer? ', em: 'Let’s talk.' },
    schema: {
      name: 'Vue & Nuxt Development',
      serviceType: 'Frontend web development',
      areaServed: ['Worldwide'],
    },
  },
  // Arabic: marketing copy for Gulf/Egypt (keywords: مطوّرة Vue و Nuxt). Owner: please review.
  ar: {
    breadcrumb: 'تطبيقات Vue وNuxt',
    title: { before: 'واجهات Vue وNuxt سريعة — ', em: 'وسهلة التطوير.' },
    intro:
      'أبني واجهات Vue وNuxt للمنتجات الرقمية ولوحات التحكم والمواقع التسويقية — بكود TypeScript منظّم، جاهزة لمحركات البحث، ومبنية بطريقة تتيح لفريقك البناء عليها بسهولة.',
    primaryCta: 'اطلب عرض سعر عبر واتساب',
    tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Tailwind CSS', 'تعدد اللغات وRTL'],
    included: {
      title: 'ماذا أبني',
      items: [
        { title: 'تطبيقات ولوحات تحكم', text: 'واجهات معقّدة ونماذج وجداول بيانات تبقى سريعة.' },
        { title: 'مواقع تسويقية', text: 'صفحات Nuxt تُعرض من الخادم، تُحمَّل بسرعة وتظهر جيدًا في نتائج البحث.' },
        { title: 'الربط مع الـ API', text: 'ربط نظيف مع الخادم وإدارة حالة منظّمة.' },
        { title: 'العربية وRTL', text: 'واجهات متعددة اللغات بتصميم صحيح من اليمين لليسار.' },
        { title: 'من التصميم إلى الكود', text: 'تحويل تصميمات Figma إلى مكوّنات قابلة لإعادة الاستخدام وسهلة الاستخدام للجميع.' },
        { title: 'كود سهل الصيانة', text: 'TypeScript وهيكلة واضحة وملاحظات يفهمها فريقك.' },
      ],
    },
    process: {
      title: 'من أول مكالمة حتى الإطلاق',
      steps: [
        { title: 'مكالمة', text: 'مكالمة قصيرة أفهم فيها نشاطك وأهدافك والجدول الزمني المناسب لك.' },
        { title: 'خطة', text: 'نطاق عمل واضح وجدول زمني وسعر محدد — قبل أن نبدأ أي عمل.' },
        { title: 'تنفيذ', text: 'تتابع العمل أولًا بأول على نسخة معاينة خاصة.' },
        { title: 'إطلاق', text: 'مراجعة نهائية واختبار للسرعة ثم الإطلاق — مع دعم بعد التسليم.' },
      ],
    },
    related: {
      label: 'من أعمالي',
      title: 'Aumet Pulse',
      text: 'منصة B2B للصيدليات تضم سوقًا إلكترونيًا ونظام ERP ونقاط بيع، بالكامل من اليمين لليسار. ضمن فريق الواجهات الأمامية، طوّرت ميزات جديدة وقُدت تحسينات الواجهة وتجربة المستخدم باستخدام Vue.js وTypeScript وPinia.',
      link: 'https://pulse.aumet.com/',
      placeholder: 'لوحة تحكم Aumet Pulse بالعربية: القائمة الرئيسية وحالة الاشتراك وبطاقات ملخص المبيعات',
      image: '/images/projects/aumet-pulse',
    },
    cta: { before: 'تبحث عن مطوّرة Vue أو Nuxt؟ ', em: 'لنتحدث.' },
    schema: {
      name: 'تطوير تطبيقات Vue وNuxt',
      serviceType: 'تطوير الواجهات الأمامية',
      areaServed: ['Worldwide'],
    },
  },
} satisfies ServiceEntry
