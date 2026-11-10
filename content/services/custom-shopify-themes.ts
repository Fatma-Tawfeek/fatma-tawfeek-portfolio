// design/ServiceThemes.dc.html
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'custom shopify themes',
    title: { before: 'Custom Shopify themes built around your brand — ', em: 'and your sales.' },
    intro:
      'I build custom Shopify themes on Online Store 2.0 — fast, mobile-first, and made of sections your team can edit without touching code.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Liquid', 'Online Store 2.0', 'Custom Sections & Blocks', 'Metafields', 'Core Web Vitals'],
    included: {
      title: 'What you get',
      items: [
        { title: 'Design to theme', text: 'Your Figma design turned into a clean, pixel-accurate Liquid theme.' },
        { title: 'Editable sections', text: 'Reusable sections and blocks you can rearrange from the theme editor.' },
        { title: 'Product pages that sell', text: 'Clear variants, galleries, delivery info and a sticky add-to-cart.' },
        { title: 'Fast by default', text: 'Lean code, optimized images and no unnecessary apps.' },
        { title: 'Metafields & custom data', text: 'Size charts, specs and ingredients shown cleanly on every product.' },
        { title: 'Clean handover', text: 'Documented code and a walkthrough of how to manage your store.' },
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
    cta: { before: 'Ready for a theme that’s ', em: 'truly yours?' },
    schema: {
      name: 'Custom Shopify Theme Development',
      serviceType: 'Shopify theme development',
      areaServed: ['Worldwide'],
    },
  },
  // Arabic: marketing copy for Gulf/Egypt (keyword: تصميم ثيم شوبيفاي مخصّص). Owner: please review.
  ar: {
    breadcrumb: 'ثيمات شوبيفاي مخصّصة',
    title: { before: 'ثيم شوبيفاي مصمّم على مقاس علامتك — ', em: 'ومبيعاتك.' },
    intro:
      'أصمّم وأبرمج ثيمات شوبيفاي مخصّصة على Online Store 2.0 لعلامات تجارية في السعودية والخليج ومصر — سريعة على الجوال، ومبنية من أقسام يعدّلها فريقك بسهولة دون كتابة أي كود.',
    primaryCta: 'اطلب عرض سعر عبر واتساب',
    tags: ['Liquid', 'Online Store 2.0', 'أقسام وبلوكات مخصّصة', 'Metafields', 'Core Web Vitals'],
    included: {
      title: 'ماذا ستحصل عليه',
      items: [
        { title: 'من التصميم إلى ثيم جاهز', text: 'أحوّل تصميمك على Figma إلى ثيم Liquid نظيف ومطابق للتصميم بدقة.' },
        { title: 'أقسام قابلة للتعديل', text: 'أقسام وبلوكات تعيد ترتيبها وتعدّلها من محرر الثيم بنفسك.' },
        { title: 'صفحات منتج تبيع', text: 'خيارات واضحة للمقاسات والألوان، معرض صور، معلومات التوصيل، وزر «أضف للسلة» ثابت أثناء التصفح.' },
        { title: 'سريع من البداية', text: 'كود خفيف، صور محسّنة، ودون تطبيقات لا حاجة لها.' },
        { title: 'Metafields وبيانات مخصّصة', text: 'جداول المقاسات والمواصفات والمكوّنات تظهر بشكل مرتب في كل منتج.' },
        { title: 'تسليم واضح', text: 'كود موثّق وشرح عملي لطريقة إدارة متجرك.' },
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
    cta: { before: 'جاهز لثيم يشبه علامتك ', em: 'فعلًا؟' },
    schema: {
      name: 'تصميم ثيم شوبيفاي مخصّص',
      serviceType: 'تطوير ثيمات شوبيفاي',
      areaServed: ['Worldwide'],
    },
  },
} satisfies ServiceEntry
