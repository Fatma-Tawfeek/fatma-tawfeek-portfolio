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

// TODO(ar): Arabic group titles — English is used until provided.
export default { en }
