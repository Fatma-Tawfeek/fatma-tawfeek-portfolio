// Case study: /projects/amberleaf (and /ar/projects/amberleaf). Text from the owner.
// Images: public/images/projects/amberleaf-<name>.webp/.jpg (1600×1000) + -800 copies.
import type { CaseStudyContent, CaseStudyEntry } from './types'

const img = (name: string) => `/images/projects/amberleaf-${name}`

const en: CaseStudyContent = {
  seoTitle: 'Amberleaf: Shopify Theme Case Study — Fatma Tawfeek',
  seoDescription:
    'Amberleaf, a botanical skincare concept store: brand, design and Shopify theme development on Horizon, with custom blocks, a cart drawer and metafields.',
  title: 'Amberleaf',
  tagline: 'A botanical skincare store, designed and built on Shopify’s Horizon theme.',
  type: 'Shopify theme development (concept store)',
  year: '2026',
  role: 'Brand, design and Shopify development',
  tech: ['Shopify', 'Liquid', 'Horizon', 'JavaScript (Web Components)', 'CSS', 'Shopify CLI', 'GitHub'],
  password: 'amberleaf',
  summary:
    'Amberleaf is a concept store for a botanical skincare brand. I created the brand, designed every page, set up the products and built the theme on Horizon, keeping everything editable for the store owner in the theme editor.',
  features: [
    'Custom theme blocks reused across the site: a unified product card, breadcrumbs, collection tabs driven by a menu, and text chips.',
    'Custom sections for the home hero and the “shop by step” tiles.',
    'A cart drawer that updates without a page reload using the Section Rendering API and Shopify’s standard cart events, with a free shipping progress bar and a “Complete your routine” upsell from complementary products.',
    'Product metafields (tagline, skin type, key ingredients, size) with Search & Discovery for a skin type filter and complementary products.',
    'Responsive layouts and accessible markup: landmarks, aria-current, labelled controls and focus states.',
    'GitHub-connected theme workflow with Shopify CLI.',
  ],
  cover: {
    src: img('cover'),
    alt: 'Amberleaf home page hero with an amber Vitamin C serum bottle on a terracotta arch',
  },
  gallery: [
    { src: img('collection'), wide: true, alt: 'Amberleaf collection page with collection tabs, skin type filter and product grid' },
    { src: img('product'), alt: 'Amberleaf product page for Amber Vitamin C Serum' },
    { src: img('cart'), alt: 'Amberleaf cart drawer with free shipping bar and Complete your routine suggestions' },
    { src: img('mobile'), wide: true, alt: 'Amberleaf home, product and cart screens on mobile' },
  ],
}

// Arabic: written for Gulf & Arab clients (keyword "تصميم متجر شوبيفاي"), same facts as the English. Owner: please review.
const ar: CaseStudyContent = {
  seoTitle: 'Amberleaf: تصميم متجر شوبيفاي وتطوير ثيم مخصّص — فاطمة توفيق',
  seoDescription:
    'تصميم متجر شوبيفاي لعلامة عناية بالبشرة من مكونات نباتية: الهوية والتصميم وتطوير الثيم على Horizon، مع بلوكات مخصّصة وسلة جانبية وMetafields.',
  title: 'Amberleaf',
  tagline: 'متجر لمستحضرات العناية بالبشرة من مكونات نباتية، صمّمته وبنيته على ثيم Horizon من شوبيفاي.',
  type: 'تطوير ثيم شوبيفاي (متجر نموذجي)',
  year: '2026',
  role: 'هوية العلامة والتصميم وتطوير شوبيفاي',
  tech: en.tech,
  password: 'amberleaf',
  summary:
    'متجر Amberleaf نموذج لعلامة عناية بالبشرة تعتمد على المكونات النباتية. صمّمت هوية العلامة وكل صفحات المتجر، وجهّزت المنتجات، وبنيت الثيم على Horizon، مع إبقاء كل شيء قابلًا للتعديل من محرر الثيم ليديره صاحب المتجر بنفسه.',
  features: [
    'بلوكات ثيم مخصّصة يُعاد استخدامها في كل المتجر: بطاقة منتج موحّدة، ومسار تنقّل (Breadcrumbs)، وتبويبات للمجموعات تُدار من قائمة التنقل، ووسوم نصية.',
    'أقسام مخصّصة لواجهة الصفحة الرئيسية ولبطاقات «تسوّق حسب الخطوة».',
    'سلة جانبية تتحدّث دون إعادة تحميل الصفحة باستخدام Section Rendering API وأحداث السلة القياسية في شوبيفاي، مع شريط يوضّح المتبقي للشحن المجاني، واقتراحات «أكمل روتينك» من المنتجات المكمّلة.',
    'حقول Metafields للمنتج (السطر التعريفي، ونوع البشرة، والمكونات الأساسية، والحجم)، مع تطبيق Search & Discovery لفلتر نوع البشرة والمنتجات المكمّلة.',
    'تصميم متجاوب على كل الشاشات وكود يراعي إمكانية الوصول: معالم واضحة للصفحة (landmarks)، وaria-current، وعناصر تحكم بأسماء واضحة، وحالات تركيز ظاهرة.',
    'سير عمل للثيم مربوط بـ GitHub باستخدام Shopify CLI.',
  ],
  cover: {
    src: img('cover'),
    alt: 'الواجهة الرئيسية لمتجر Amberleaf: عبوة سيروم فيتامين C بلون العنبر أمام قوس بلون التيراكوتا',
  },
  gallery: [
    { src: img('collection'), wide: true, alt: 'صفحة مجموعة المنتجات في متجر Amberleaf مع تبويبات المجموعات وفلتر نوع البشرة وشبكة المنتجات' },
    { src: img('product'), alt: 'صفحة منتج كريم Oat & Honey Barrier Cream في متجر Amberleaf' },
    { src: img('cart'), alt: 'السلة الجانبية في متجر Amberleaf مع شريط الشحن المجاني واقتراحات «أكمل روتينك»' },
    { src: img('mobile'), wide: true, alt: 'شاشات الصفحة الرئيسية والمنتج والسلة في متجر Amberleaf على الجوال' },
  ],
}

export default {
  live: 'https://amberleaf-nru8lwwd.myshopify.com',
  arReady: true,
  en,
  ar,
} satisfies CaseStudyEntry
