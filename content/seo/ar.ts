// DRAFT — Arabic page titles and meta descriptions (Gulf & Arab clients). Owner review needed before step 8.
// Written for Arabic search, not translated from English. Target keywords (CLAUDE.md):
//   "مطور شوبيفاي", "تصميم متجر شوبيفاي", "متجر شوبيفاي عربي", "مطور شوبيفاي السعودية"
// Note: people search the masculine "مطور شوبيفاي"; Fatma is "مطوّرة". Titles use "مطوّرة",
// and the exact search phrase appears naturally in the home description ("تبحث عن مطور شوبيفاي…").
import type { PageSeo } from './types'

export default {
  home: {
    title: 'فاطمة توفيق — مطوّرة شوبيفاي وتصميم متاجر شوبيفاي عربية',
    description:
      'تبحث عن مطور شوبيفاي في السعودية والخليج؟ أصمم متاجر شوبيفاي عربية سريعة من اليمين لليسار، وأبني مواقع وتطبيقات بـ Vue وNuxt. أعمل عن بُعد.',
  },
  projects: {
    title: 'أعمالي — متاجر شوبيفاي ومواقع وتطبيقات | فاطمة توفيق',
    description:
      'متاجر شوبيفاي ومواقع وتطبيقات ويب نفّذتها، مع شرح ما قمت به في كل مشروع: تصميم متجر شوبيفاي، ودعم العربية، وسرعة الأداء.',
  },
  'custom-shopify-themes': {
    title: 'تصميم متجر شوبيفاي بثيم مخصص — فاطمة توفيق',
    description:
      'تصميم متجر شوبيفاي بثيم مخصص على Online Store 2.0: سريع على الجوال، بأقسام تعدّلها من لوحة التحكم بدون كود، ومبني من تصميمك.',
  },
  'arabic-rtl-shopify-stores': {
    title: 'متجر شوبيفاي عربي من اليمين لليسار — فاطمة توفيق',
    description:
      'متجر شوبيفاي عربي مبني من اليمين لليسار من البداية، لعلامات تبيع في السعودية والإمارات والخليج: خطوط عربية واضحة، وسرعة على الجوال، وإدارة سهلة.',
  },
  'shopify-speed-optimization': {
    title: 'تسريع متجر شوبيفاي وتحسين الأداء — فاطمة توفيق',
    description:
      'تسريع متجر شوبيفاي: فحص واضح، وتنظيف الصور والتطبيقات، وإصلاح كود الثيم، وتحسين مؤشرات Core Web Vitals على الجوال.',
  },
  'conversion-focused-ux': {
    title: 'تحسين تجربة الشراء في متجر شوبيفاي — فاطمة توفيق',
    description:
      'تحسين تجربة المستخدم في متجر شوبيفاي: صفحات منتج أوضح، وسلة ودفع أبسط، وتحسينات للجوال تجعل الشراء أسهل لعملائك.',
  },
  'vue-nuxt-development': {
    title: 'تطوير مواقع وتطبيقات Vue وNuxt — فاطمة توفيق',
    description:
      'تطوير واجهات Vue وNuxt لتطبيقات الويب ولوحات التحكم والمواقع التعريفية: TypeScript، وجاهزة لمحركات البحث، ودعم كامل للعربية واتجاه RTL.',
  },
  privacy: {
    title: 'سياسة الخصوصية — فاطمة توفيق',
    description: 'كيف أتعامل مع بياناتك عند التواصل معي عبر نموذج الموقع أو البريد أو واتساب.',
  },
} satisfies Record<string, PageSeo>
