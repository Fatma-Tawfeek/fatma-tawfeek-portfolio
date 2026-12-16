// Arabic & RTL Shopify stores service page. Stays in English too (international brands entering the Gulf).
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'arabic & rtl shopify stores',
    title: { before: 'Arabic & RTL Shopify stores that feel native — ', em: 'and sell.' },
    intro:
      'I build custom Shopify themes for brands selling in Saudi Arabia, the UAE and the wider Gulf — designed right-to-left from day one, fast on mobile, and easy for your team to manage.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Liquid', 'Online Store 2.0', 'RTL layouts', 'Arabic typography', 'Core Web Vitals'],
    included: {
      title: 'Everything an Arabic store needs',
      items: [
        { title: 'Full RTL theme', text: 'Every page, menu, cart and checkout step built right-to-left — not a flipped English theme.' },
        { title: 'Arabic + English', text: 'A clean language switcher with proper Arabic typography and translated content structure.' },
        { title: 'Local payments', text: 'Checkout ready for the payment methods Gulf shoppers expect, through Shopify’s payment apps.' },
        { title: 'Fast on mobile', text: 'Optimized images, lean code and Core Web Vitals checked before launch.' },
        { title: 'Arabic SEO', text: 'Arabic titles, descriptions and structured data so customers can find you in Arabic searches.' },
        { title: 'Easy to edit', text: 'Custom sections you can rearrange and update from the Shopify editor without code.' },
      ],
    },
    process: {
      title: 'From first call to launch',
      steps: [
        { title: 'Call', text: 'A short call to understand your brand, products and goals.' },
        { title: 'Plan', text: 'A clear scope, timeline and price — before any work starts.' },
        { title: 'Build', text: 'Your store built in a private preview you can review as it grows.' },
        { title: 'Launch', text: 'Final checks, speed test, and launch — plus support after.' },
      ],
    },
    // Design shows Al-Habib Factory here (removed by owner); Qamra added by owner. Facts from content/case-studies/qamra.ts.
    related: {
      label: 'rtl experience',
      title: 'Qamra',
      text: 'A bilingual Arabic and English perfume concept store for Saudi Arabia. I built an Arabic-first, right-to-left theme on Shopify’s Horizon with a full English version: layouts use logical CSS properties so the direction flips between languages, about 250 theme strings and all store content are translated through Shopify’s Translations API, and the header language switch keeps visitors on the same page.',
      link: '/projects/qamra',
      placeholder: 'Qamra home page hero with perfume bottles under a full moon',
      image: '/images/projects/qamra',
    },
    cta: { before: 'Ready to launch your ', em: 'Arabic store?' },
    schema: {
      name: 'Arabic & RTL Shopify Store Development',
      serviceType: 'Shopify store development',
      areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'Worldwide'],
    },
  },
  // Arabic: marketing copy for Gulf/Egypt (keywords: متجر شوبيفاي عربي، مطور شوبيفاي السعودية). Owner: please review.
  // The English page stays at /services/arabic-rtl-shopify-stores for international brands entering the Gulf.
  ar: {
    breadcrumb: 'متاجر شوبيفاي عربية',
    title: { before: 'متجر شوبيفاي عربي بتجربة أصيلة لعميلك — ', em: 'ويبيع.' },
    intro:
      'كمطوّرة شوبيفاي، أبني متاجر شوبيفاي عربية للعلامات التي تبيع في السعودية والإمارات ودول الخليج — مصمّمة من اليمين لليسار من أول يوم، سريعة على الجوال، وسهلة الإدارة لفريقك.',
    primaryCta: 'اطلب عرض سعر عبر واتساب',
    tags: ['Liquid', 'Online Store 2.0', 'تصميم RTL', 'خطوط عربية', 'Core Web Vitals'],
    included: {
      title: 'كل ما يحتاجه متجرك العربي',
      items: [
        { title: 'ثيم عربي كامل (RTL)', text: 'كل الصفحات والقوائم والسلة وخطوات الدفع مبنية من اليمين لليسار — وليست قالبًا إنجليزيًا مقلوبًا.' },
        { title: 'عربي + إنجليزي', text: 'تبديل سلس بين اللغتين مع خطوط عربية احترافية وهيكلة محتوى جاهزة للترجمة.' },
        { title: 'طرق دفع محلية', text: 'صفحة دفع جاهزة لطرق الدفع التي يتوقعها المتسوّق في الخليج، عبر تطبيقات الدفع في شوبيفاي.' },
        { title: 'سريع على الجوال', text: 'صور محسّنة وكود خفيف، مع فحص Core Web Vitals قبل الإطلاق.' },
        { title: 'SEO عربي', text: 'عناوين وأوصاف وبيانات منظّمة بالعربية ليجدك عملاؤك في نتائج البحث العربية.' },
        { title: 'سهل التعديل', text: 'أقسام مخصّصة تعيد ترتيبها وتحدّثها من محرر شوبيفاي دون كود.' },
      ],
    },
    process: {
      title: 'من أول مكالمة حتى الإطلاق',
      steps: [
        { title: 'مكالمة', text: 'مكالمة قصيرة أفهم فيها علامتك ومنتجاتك وأهدافك.' },
        { title: 'خطة', text: 'نطاق عمل واضح وجدول زمني وسعر محدد — قبل أن نبدأ أي عمل.' },
        { title: 'تنفيذ', text: 'متجرك يُبنى على نسخة معاينة خاصة تتابعه منها أولًا بأول.' },
        { title: 'إطلاق', text: 'مراجعة نهائية واختبار للسرعة ثم الإطلاق — مع دعم بعد التسليم.' },
      ],
    },
    related: {
      label: 'خبرة في التصميم من اليمين لليسار',
      title: 'قمرا',
      text: 'متجر نموذجي ثنائي اللغة (عربي وإنجليزي) لعلامة عطور في السعودية. بنيت ثيمًا عربيًا أولًا من اليمين لليسار على Horizon من شوبيفاي مع نسخة إنجليزية كاملة: التصميم مبني بخصائص CSS المنطقية فيتبدّل الاتجاه تلقائيًا بين اللغتين، وترجمت نحو 250 نصًا من نصوص الثيم وكل محتوى المتجر عبر Translations API من شوبيفاي، وزر تبديل اللغة في رأس الصفحة يُبقي الزائر في الصفحة نفسها.',
      link: '/projects/qamra',
      placeholder: 'الواجهة الرئيسية لمتجر قمرا: عبوات عطر تحت قمر مكتمل',
      image: '/images/projects/qamra',
    },
    cta: { before: 'جاهز لإطلاق ', em: 'متجرك العربي؟' },
    schema: {
      name: 'تصميم متجر شوبيفاي عربي',
      serviceType: 'تطوير متاجر شوبيفاي',
      areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'Egypt'],
    },
  },
} satisfies ServiceEntry
