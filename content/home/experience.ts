// "// experience" rows — copied from design/MinimalNavy.dc.html. Do not edit dates/titles without the owner.
export interface ExperienceItem {
  dates: string
  role: string
  company: string
  description: string
}

const en: ExperienceItem[] = [
  {
    dates: 'Oct 2025 — Jun 2026',
    role: 'Frontend Developer (Vue.js)',
    company: 'Aumet Inc.',
    description: 'Shipped features and led UI/UX improvements on a B2B pharmaceutical ERP & POS platform.',
  },
  {
    dates: 'Oct 2022 — Sep 2025',
    role: 'Full-Stack Developer (Vue.js, Laravel & WordPress)',
    company: 'Freelance',
    description:
      'Built web applications and client websites for small businesses and startups across Egypt and Saudi Arabia.',
  },
  {
    dates: 'Apr 2022 — Sep 2022',
    role: 'PHP Developer (Laravel, WordPress)',
    company: 'Addicta',
    description:
      'Developed websites with WordPress, PHP, Laravel, MySQL and JavaScript, including custom themes and plugins.',
  },
]

// TODO(ar): Arabic experience text — English is used until provided.
export default { en }
