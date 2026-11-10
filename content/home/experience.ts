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

// Arabic: same facts as the English (titles, dates, companies), written for Arabic readers. Owner: please review.
const ar: ExperienceItem[] = [
  {
    dates: 'أكتوبر 2025 — يونيو 2026',
    role: 'مطوّرة واجهات أمامية (Vue.js)',
    company: 'Aumet Inc.',
    description: 'طوّرت ميزات جديدة وقُدت تحسينات الواجهة وتجربة المستخدم في منصة ERP ونقاط بيع (POS) لقطاع الأدوية.',
  },
  {
    dates: 'أكتوبر 2022 — سبتمبر 2025',
    role: 'مطوّرة Full-Stack (Vue.js وLaravel وWordPress)',
    company: 'عمل حر',
    description: 'بنيت تطبيقات ويب ومواقع لعملاء من الشركات الصغيرة والناشئة في مصر والسعودية.',
  },
  {
    dates: 'أبريل 2022 — سبتمبر 2022',
    role: 'مطوّرة PHP (Laravel وWordPress)',
    company: 'Addicta',
    description: 'طوّرت مواقع باستخدام WordPress وPHP وLaravel وMySQL وJavaScript، بما فيها ثيمات وإضافات مخصّصة.',
  },
]

export default { en, ar }
