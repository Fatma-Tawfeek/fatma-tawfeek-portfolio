export interface CaseStudyImage {
  /** Path without extension: <src>.webp/.jpg (1600×1000) and <src>-800.webp/.jpg */
  src: string
  alt: string
  /** Gallery only: take the full row on wide screens (otherwise two images share a row) */
  wide?: boolean
}

export interface CaseStudyContent {
  /** <title> and og:title */
  seoTitle: string
  /** Meta description, ~155 characters max */
  seoDescription: string
  title: string
  tagline: string
  type: string
  year: string
  role: string
  tech: string[]
  /** Text after "Password:" next to the live button (storefront password of a demo store) */
  password?: string
  summary: string
  features: string[]
  cover: CaseStudyImage
  gallery: CaseStudyImage[]
}

export interface CaseStudyEntry {
  live: string
  /**
   * false → /ar/<page> shows the English text, is noindex, left out of the sitemap, and neither page links to it
   * in hreflang. Set to true once `ar` is translated.
   */
  arReady: boolean
  en: CaseStudyContent
  ar?: CaseStudyContent
}
