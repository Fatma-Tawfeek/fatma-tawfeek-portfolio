// Case study: /projects/qamra (and /ar/projects/qamra). Text from the owner.
// Images: public/images/projects/qamra-<name>.webp/.jpg (1600 wide; cover and english are 1600×860, the rest 1600×1000)
// + -800 copies. Originals: scripts/case-study-sources/qamra/ (not in git).
// Video: public/videos/qamra-demo.webm + .mp4, poster public/videos/qamra-demo-poster.jpg.
import type { CaseStudyContent, CaseStudyEntry } from './types'

const img = (name: string) => `/images/projects/qamra-${name}`

const tech = ['Shopify', 'Liquid', 'Horizon', 'JavaScript (Web Components)', 'CSS', 'Translations API', 'Shopify CLI', 'GitHub']

const en: CaseStudyContent = {
  seoTitle: 'Qamra: Arabic & English Shopify Store Case Study — Fatma Tawfeek',
  seoDescription:
    'Qamra, a bilingual Arabic/English perfume store for Saudi Arabia: brand, design and an RTL Shopify theme on Horizon, with a gift box builder and cart drawer.',
  title: 'Qamra',
  tagline: 'A bilingual Arabic and English perfume store for Saudi Arabia, designed and built on Shopify’s Horizon theme.',
  type: 'Shopify theme development (concept store)',
  year: '2026',
  role: 'Brand, design and Shopify development',
  tech,
  password: 'qamra',
  summary:
    'Qamra is a concept store for an Arabic perfume brand inspired by moonlit nights. I created the brand and logo, designed every page, set up the catalog and built an Arabic-first, right-to-left theme on Horizon with a full English version. Every section stays editable for the store owner in the theme editor.',
  features: [
    'An Arabic-first RTL theme with a complete English version. Layouts use logical CSS properties, so the direction flips automatically between languages.',
    'A gift box builder: customers pick three 50 ml perfumes, write a card and see it update live. The box goes to the cart as one product, with the chosen perfumes and the message saved on the order as line item properties.',
    'A cart drawer that updates without a page reload using the Section Rendering API. Free shipping progress is shown as a moon that fills up as the cart grows, with perfume suggestions and an order-level gift wrap option.',
    'Scent family collections (oud, rose, musk, amber) that fill themselves from a product metafield, plus top, heart and base notes shown as moon phases on the product page.',
    'A samples box with its own product template, a story page, and styled shipping, returns and contact pages.',
    'A language switch in the header that keeps the visitor on the same page.',
    'Accessible markup: semantic landmarks, aria-pressed selections, labelled controls, visible focus states and reduced-motion support.',
    'GitHub-connected theme workflow with Shopify CLI.',
  ],
  challenges: [
    {
      title: 'The new Saudi Riyal symbol',
      text: 'It is so new that common fonts don’t include it, so prices showed an empty box. I added a tiny web font that contains only the symbol and loaded it with unicode-range, so the browser downloads it only when a price needs it.',
    },
    {
      title: 'A right-to-left store that also works left-to-right',
      text: 'I wrote layouts with logical properties (inline-start/end) and added a few direction-specific rules, such as flipping arrows and the quantity buttons.',
    },
    {
      title: 'Translating the theme, not only the products',
      text: 'Shopify only exposes theme text for translation when it is saved in the templates, and many sections were still on their default text. I copied the defaults into the templates, then translated about 250 theme strings and all store content through Shopify’s Translations API.',
    },
    {
      title: 'A hero image that didn’t fit English',
      text: 'In Arabic the text sits on the right and the bottles on the left. Mirroring the photo for English moved the bottles to the right, but it also mirrored the brand name on the labels. I mirrored the photo, then flipped each label back so its text reads correctly, and added an English-only image setting to the hero.',
    },
    {
      title: 'Keeping logic safe across languages',
      text: 'Product types drive which items appear in perfume lists, so I kept them untranslated and made the remaining checks (like the sample size) configurable per language.',
    },
  ],
  cover: {
    src: img('cover'),
    width: 1600,
    height: 860,
    alt: 'Qamra home page hero with perfume bottles under a full moon',
  },
  gallery: [
    { src: img('collection'), wide: true, alt: 'Qamra collection page with scent family filters and perfume cards' },
    { src: img('product'), alt: 'Qamra product page for Badr, with sizes, gift wrap and notes as moon phases' },
    { src: img('gift'), alt: 'Qamra gift box builder with three chosen perfumes and a live card preview' },
    { src: img('cart'), wide: true, alt: 'Qamra cart drawer with the moon free shipping progress and suggestions' },
    { src: img('english'), wide: true, width: 1600, height: 860, alt: 'Qamra home page in English, left-to-right' },
    { src: img('mobile'), wide: true, alt: 'Qamra home, product and cart screens on mobile' },
  ],
  video: {
    src: '/videos/qamra-demo',
    poster: '/videos/qamra-demo-poster.jpg',
    width: 1280,
    height: 636,
    label: 'Demo: building a gift box in Qamra',
  },
}

// Arabic: written for Gulf & Arab clients (keywords "متجر شوبيفاي عربي", "مطور شوبيفاي السعودية"), same facts as the
// English. Owner: please review.
const ar: CaseStudyContent = {
  seoTitle: 'قمرا: متجر شوبيفاي عربي للعطور في السعودية — فاطمة توفيق',
  seoDescription:
    'قمرا، متجر شوبيفاي عربي وإنجليزي للعطور في السعودية: الهوية والتصميم وثيم من اليمين لليسار على Horizon، مع منشئ صندوق الهدايا وسلة جانبية.',
  title: 'قمرا',
  tagline: 'متجر عطور ثنائي اللغة (عربي وإنجليزي) للسوق السعودي، صمّمته وبنيته على ثيم Horizon من شوبيفاي.',
  type: 'تطوير ثيم شوبيفاي (متجر نموذجي)',
  year: '2026',
  role: 'هوية العلامة والتصميم وتطوير شوبيفاي',
  tech,
  password: 'qamra',
  summary:
    'متجر قمرا نموذج لعلامة عطور عربية مستوحاة من الليالي المقمرة. صمّمت هوية العلامة والشعار وكل صفحات المتجر، وجهّزت المنتجات، وبنيت ثيمًا عربيًا أولًا من اليمين لليسار على Horizon مع نسخة إنجليزية كاملة. كل قسم يبقى قابلًا للتعديل من محرر الثيم ليديره صاحب المتجر بنفسه.',
  features: [
    'ثيم عربي أولًا من اليمين لليسار مع نسخة إنجليزية كاملة. التصميم مبني بخصائص CSS المنطقية، فيتبدّل الاتجاه تلقائيًا بين اللغتين.',
    'منشئ صندوق الهدايا: يختار العميل ثلاثة عطور بحجم 50 مل ويكتب بطاقة ويرى معاينتها تتحدّث مباشرة. يُضاف الصندوق إلى السلة كمنتج واحد، وتُحفظ العطور المختارة والرسالة على الطلب كخصائص للمنتج (line item properties).',
    'سلة جانبية تتحدّث دون إعادة تحميل الصفحة باستخدام Section Rendering API. يظهر التقدّم نحو الشحن المجاني كقمر يكتمل كلما زادت قيمة السلة، مع اقتراحات للعطور وخيار تغليف هدية للطلب كله.',
    'مجموعات حسب عائلة العطر (عود، ورد، مسك، عنبر) تمتلئ تلقائيًا من حقل Metafield في المنتج، مع عرض النفحات العليا والوسطى والأساسية كأطوار للقمر في صفحة المنتج.',
    'صندوق عيّنات بقالب منتج خاص، وصفحة لقصة العلامة، وصفحات منسّقة للشحن والاسترجاع والتواصل.',
    'زر لتبديل اللغة في رأس الصفحة يُبقي الزائر في الصفحة نفسها.',
    'كود يراعي إمكانية الوصول: معالم واضحة للصفحة (landmarks)، وaria-pressed للاختيارات، وعناصر تحكم بأسماء واضحة، وحالات تركيز ظاهرة، ودعم تقليل الحركة.',
    'سير عمل للثيم مربوط بـ GitHub باستخدام Shopify CLI.',
  ],
  challenges: [
    {
      title: 'رمز الريال السعودي الجديد',
      text: 'الرمز جديد لدرجة أن الخطوط الشائعة لا تتضمّنه، فكانت الأسعار تظهر بمربع فارغ. أضفت خط ويب صغيرًا جدًا يحتوي على الرمز وحده، وحمّلته باستخدام unicode-range، فلا يُنزّله المتصفح إلا عندما يحتاجه سعر.',
    },
    {
      title: 'متجر من اليمين لليسار يعمل أيضًا من اليسار لليمين',
      text: 'كتبت التصميم بالخصائص المنطقية (inline-start/end)، وأضفت قواعد قليلة خاصة بالاتجاه، مثل قلب الأسهم وأزرار الكمية.',
    },
    {
      title: 'ترجمة الثيم نفسه، لا المنتجات فقط',
      text: 'لا يتيح شوبيفاي ترجمة نصوص الثيم إلا إذا كانت محفوظة في القوالب، وكثير من الأقسام كانت ما تزال على نصوصها الافتراضية. نسخت النصوص الافتراضية إلى القوالب، ثم ترجمت نحو 250 نصًا من نصوص الثيم وكل محتوى المتجر عبر Translations API من شوبيفاي.',
    },
    {
      title: 'صورة الواجهة لم تناسب النسخة الإنجليزية',
      text: 'في العربية يكون النص على اليمين والعبوات على اليسار. عكس الصورة للنسخة الإنجليزية نقل العبوات إلى اليمين، لكنه عكس أيضًا اسم العلامة على الملصقات. عكست الصورة، ثم أعدت كل ملصق إلى وضعه الصحيح ليُقرأ نصه بشكل سليم، وأضفت إلى الواجهة إعدادًا لصورة خاصة بالنسخة الإنجليزية.',
    },
    {
      title: 'الحفاظ على منطق المتجر في اللغتين',
      text: 'أنواع المنتجات هي التي تحدّد ما يظهر في قوائم العطور، لذلك أبقيتها دون ترجمة، وجعلت بقية الشروط (مثل حجم العيّنة) قابلة للضبط لكل لغة.',
    },
  ],
  cover: {
    src: img('cover'),
    width: 1600,
    height: 860,
    alt: 'الواجهة الرئيسية لمتجر قمرا: عبوات عطر تحت قمر مكتمل',
  },
  gallery: [
    { src: img('collection'), wide: true, alt: 'صفحة مجموعة في متجر قمرا مع فلاتر عائلات العطور وبطاقات العطور' },
    { src: img('product'), alt: 'صفحة منتج عطر بدر في متجر قمرا مع الأحجام وتغليف الهدية والنفحات كأطوار للقمر' },
    { src: img('gift'), alt: 'منشئ صندوق الهدايا في متجر قمرا مع ثلاثة عطور مختارة ومعاينة مباشرة للبطاقة' },
    { src: img('cart'), wide: true, alt: 'السلة الجانبية في متجر قمرا مع القمر الذي يوضّح التقدّم نحو الشحن المجاني واقتراحات العطور' },
    { src: img('english'), wide: true, width: 1600, height: 860, alt: 'الصفحة الرئيسية لمتجر قمرا بالإنجليزية، من اليسار لليمين' },
    { src: img('mobile'), wide: true, alt: 'شاشات الصفحة الرئيسية والمنتج والسلة في متجر قمرا على الجوال' },
  ],
  video: {
    src: '/videos/qamra-demo',
    poster: '/videos/qamra-demo-poster.jpg',
    width: 1280,
    height: 636,
    label: 'عرض توضيحي: تجهيز صندوق هدايا في متجر قمرا',
  },
}

export default {
  live: 'https://qamra-tcx2oadb.myshopify.com',
  englishUrl: 'https://qamra-tcx2oadb.myshopify.com/en',
  arReady: true,
  en,
  ar,
} satisfies CaseStudyEntry
