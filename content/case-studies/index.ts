// Case study pages, keyed by project slug → /projects/<slug> (and /ar/projects/<slug>).
//
// To add one: create content/case-studies/<slug>.ts (copy amberleaf.ts), register it below and set
// `caseStudy: true` on the project in content/projects.ts so its card links to the page.
import type { CaseStudyEntry } from './types'
import amberleaf from './amberleaf'
import qamra from './qamra'

export const caseStudies = {
  qamra,
  amberleaf,
} satisfies Record<string, CaseStudyEntry>

export type CaseStudySlug = keyof typeof caseStudies

export const isCaseStudy = (slug: string): slug is CaseStudySlug => slug in caseStudies

/** Arabic paths of case studies not translated yet: noindex + out of the sitemap (used in nuxt.config.ts). */
export const untranslatedArPaths = Object.entries(caseStudies as Record<string, CaseStudyEntry>)
  .filter(([, c]) => !c.arReady)
  .map(([slug]) => `/ar/projects/${slug}`)
