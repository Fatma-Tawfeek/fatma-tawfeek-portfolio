// Shopify speed optimization service page
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'shopify speed optimization',
    title: { before: 'A faster Shopify store — ', em: 'fewer lost customers.' },
    intro:
      'Slow pages cost sales, especially on mobile. I find what slows your store down, fix it, and improve your Core Web Vitals — without changing how it looks.',
    primaryCta: 'Ask for a speed audit',
    tags: ['Core Web Vitals', 'LCP · INP · CLS', 'Lighthouse', 'Image optimization', 'Liquid'],
    included: {
      title: 'What I fix',
      items: [
        { title: 'Speed audit', text: 'A clear report of what’s slowing your store down and why.' },
        { title: 'Images & media', text: 'Modern formats, correct sizes and lazy loading where it helps.' },
        { title: 'App cleanup', text: 'Leftover code and scripts from apps you no longer use, removed.' },
        { title: 'Theme code', text: 'Lighter Liquid, CSS and JavaScript that loads only where it’s needed.' },
        { title: 'Core Web Vitals', text: 'LCP, INP and CLS improved on your real mobile pages.' },
        { title: 'Before & after', text: 'Measured results, so you can see exactly what changed.' },
      ],
    },
    process: {
      title: 'How a speed project works',
      steps: [
        { title: 'Audit', text: 'I test your key pages and find the biggest problems.' },
        { title: 'Prioritize', text: 'You get a short list of fixes, ordered by impact.' },
        { title: 'Fix', text: 'Changes are made on a copy of your theme, never on the live store.' },
        { title: 'Measure', text: 'I re-test and share the before-and-after numbers.' },
      ],
    },
    cta: { before: 'Want to know what’s ', em: 'slowing you down?' },
    schema: {
      name: 'Shopify Speed Optimization',
      serviceType: 'Website performance optimization',
      areaServed: ['Worldwide'],
    },
  },
  // Arabic: marketing copy for Gulf/Egypt (keyword: تسريع متجر شوبيفاي). Owner: please review.
  ar: {
    breadcrumb: 'تسريع متجر شوبيفاي',
    title: { before: 'متجر شوبيفاي أسرع — ', em: 'وعملاء أقل يغادرون.' },
    intro:
      'بطء الصفحات يكلّفك مبيعات، خصوصًا على الجوال. أحدد ما يبطئ متجرك على شوبيفاي، وأعالجه، وأحسّن مؤشرات Core Web Vitals — دون أن يتغيّر شكل متجرك.',
    primaryCta: 'اطلب فحص سرعة لمتجرك',
    tags: ['Core Web Vitals', 'LCP · INP · CLS', 'Lighthouse', 'تحسين الصور', 'Liquid'],
    included: {
      title: 'ما الذي أعالجه',
      items: [
        { title: 'فحص السرعة', text: 'تقرير واضح بما يبطئ متجرك وسببه.' },
        { title: 'الصور والوسائط', text: 'صيغ حديثة، أحجام مناسبة، وتحميل مؤجّل حيث يفيد.' },
        { title: 'تنظيف التطبيقات', text: 'إزالة الأكواد والسكربتات المتبقية من تطبيقات لم تعد تستخدمها.' },
        { title: 'كود الثيم', text: 'Liquid وCSS وJavaScript أخف، تُحمَّل فقط في الصفحات التي تحتاجها.' },
        { title: 'Core Web Vitals', text: 'تحسين LCP وINP وCLS على صفحات متجرك الفعلية على الجوال.' },
        { title: 'قبل وبعد', text: 'نتائج مقاسة لترى بالضبط ما الذي تغيّر.' },
      ],
    },
    process: {
      title: 'كيف يسير مشروع التسريع',
      steps: [
        { title: 'فحص', text: 'أختبر أهم صفحات متجرك وأحدد أكبر المشكلات.' },
        { title: 'أولويات', text: 'تحصل على قائمة قصيرة بالإصلاحات مرتبة حسب تأثيرها.' },
        { title: 'إصلاح', text: 'التعديلات تتم على نسخة من الثيم، وليس على متجرك المباشر أبدًا.' },
        { title: 'قياس', text: 'أعيد الاختبار وأشاركك الأرقام قبل وبعد.' },
      ],
    },
    cta: { before: 'تريد أن تعرف ما الذي ', em: 'يبطئ متجرك؟' },
    schema: {
      name: 'تسريع متجر شوبيفاي',
      serviceType: 'تحسين أداء المتاجر الإلكترونية',
      areaServed: ['Worldwide'],
    },
  },
} satisfies ServiceEntry
