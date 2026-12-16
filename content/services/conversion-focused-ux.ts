// Conversion-focused UX service page
import type { ServiceEntry } from './types'

export default {
  en: {
    breadcrumb: 'conversion-focused ux',
    title: { before: 'Store UX that makes buying ', em: 'feel easy.' },
    intro:
      'I review and improve your product, cart and checkout experience — clearer layouts, fewer distractions, and fewer steps between a visitor and a sale.',
    primaryCta: 'Get a quote on WhatsApp',
    tags: ['Product pages', 'Cart & checkout', 'Mobile UX', 'Navigation & search', 'Trust signals'],
    included: {
      title: 'Where I can help',
      items: [
        { title: 'UX review', text: 'A page-by-page review of where shoppers get stuck or leave.' },
        { title: 'Product pages', text: 'Clearer images, variants, pricing and delivery information.' },
        { title: 'Cart & checkout', text: 'A simpler cart, helpful upsells and fewer steps to pay.' },
        { title: 'Mobile-first fixes', text: 'Thumb-friendly buttons, readable text and sticky actions.' },
        { title: 'Navigation & search', text: 'Help customers find the right product faster.' },
        { title: 'Trust signals', text: 'Reviews, policies, shipping and returns where buyers look for them.' },
      ],
    },
    process: {
      title: 'How it works',
      steps: [
        { title: 'Review', text: 'I go through your store the way your customers do.' },
        { title: 'Prioritize', text: 'A short list of improvements, ordered by impact and effort.' },
        { title: 'Implement', text: 'Changes built into your theme and tested on mobile.' },
        { title: 'Measure', text: 'We compare results with your store’s analytics.' },
      ],
    },
    cta: { before: 'Let’s make your store ', em: 'easier to buy from.' },
    schema: {
      name: 'Conversion-focused UX for Shopify Stores',
      serviceType: 'E-commerce UX design',
      areaServed: ['Worldwide'],
    },
  },
  // Arabic: marketing copy for Gulf/Egypt (keyword: تحسين تجربة المستخدم لمتجر شوبيفاي). Owner: please review.
  ar: {
    breadcrumb: 'تجربة مستخدم ترفع المبيعات',
    title: { before: 'تجربة شراء تجعل الطلب من متجرك ', em: 'سهلًا وسريعًا.' },
    intro:
      'أراجع وأحسّن صفحات المنتج والسلة والدفع في متجرك على شوبيفاي — تصميم أوضح، تشتيت أقل، وخطوات أقل بين الزائر وإتمام الطلب.',
    primaryCta: 'اطلب عرض سعر عبر واتساب',
    tags: ['صفحات المنتج', 'السلة والدفع', 'تجربة الجوال', 'التنقل والبحث', 'عناصر الثقة'],
    included: {
      title: 'أين يمكنني مساعدتك',
      items: [
        { title: 'مراجعة تجربة المستخدم', text: 'مراجعة صفحة بصفحة لأماكن تعثّر العملاء أو مغادرتهم.' },
        { title: 'صفحات المنتج', text: 'صور وخيارات وأسعار ومعلومات توصيل أوضح.' },
        { title: 'السلة والدفع', text: 'سلة أبسط، اقتراحات إضافية مفيدة، وخطوات أقل حتى الدفع.' },
        { title: 'تحسينات للجوال أولًا', text: 'أزرار سهلة اللمس، نصوص مقروءة، وأزرار شراء ثابتة.' },
        { title: 'التنقل والبحث', text: 'يصل عملاؤك إلى المنتج المناسب بشكل أسرع.' },
        { title: 'عناصر الثقة', text: 'التقييمات والسياسات والشحن والاسترجاع في المكان الذي يبحث فيه المشتري عنها.' },
      ],
    },
    process: {
      title: 'كيف نعمل',
      steps: [
        { title: 'مراجعة', text: 'أتصفّح متجرك كما يتصفّحه عملاؤك.' },
        { title: 'أولويات', text: 'قائمة قصيرة بالتحسينات مرتبة حسب التأثير والجهد.' },
        { title: 'تنفيذ', text: 'التعديلات تُبنى داخل الثيم وتُختبر على الجوال.' },
        { title: 'قياس', text: 'نقارن النتائج مع تحليلات متجرك.' },
      ],
    },
    cta: { before: 'لنجعل الشراء من متجرك ', em: 'أسهل.' },
    schema: {
      name: 'تحسين تجربة المستخدم لمتاجر شوبيفاي',
      serviceType: 'تصميم تجربة المستخدم للتجارة الإلكترونية',
      areaServed: ['Worldwide'],
    },
  },
} satisfies ServiceEntry
