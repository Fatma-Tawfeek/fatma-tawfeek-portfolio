// "// skills" rows — copied from design/MinimalNavy.dc.html.
export interface SkillGroup {
  title: string
  items: string[]
}

const en: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['Vue.js', 'Nuxt.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'E-commerce & Shopify',
    items: [
      'Liquid',
      'Online Store 2.0',
      'Custom Sections & Blocks',
      'Metafields',
      'Storefront API',
      'Hydrogen',
      'Conversion-focused UX',
      'Speed Optimization',
      'Arabic & RTL Stores',
    ],
  },
  {
    title: 'Tools',
    items: ['Git & GitHub', 'Vite', 'Figma', 'Chrome DevTools', 'Claude Code', 'Cursor'],
  },
]

// Arabic: group titles and descriptive skills in Arabic; technology names stay in Latin script.
const ar: SkillGroup[] = [
  {
    title: 'الواجهات الأمامية',
    items: ['Vue.js', 'Nuxt.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'التجارة الإلكترونية وشوبيفاي',
    items: [
      'Liquid',
      'Online Store 2.0',
      'أقسام وبلوكات مخصّصة',
      'Metafields',
      'Storefront API',
      'Hydrogen',
      'تجربة مستخدم ترفع المبيعات',
      'تسريع المتاجر',
      'متاجر عربية (RTL)',
    ],
  },
  {
    title: 'الأدوات',
    items: ['Git & GitHub', 'Vite', 'Figma', 'Chrome DevTools', 'Claude Code', 'Cursor'],
  },
]

export default { en, ar }
