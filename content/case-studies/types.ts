export interface CaseStudyImage {
  /** Path without extension: <src>.webp/.jpg (1600×1000) and <src>-800.webp/.jpg */
  src: string
  alt: string
  /** Gallery only: take the full row on wide screens (otherwise two images share a row) */
  wide?: boolean
  /** Size of the 1600w file when it isn't 1600×1000 (sets width/height on <img> so nothing shifts while it loads) */
  width?: number
  height?: number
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
  /** Optional "Challenges and how I solved them" section, shown after "What I built" */
  challenges?: CaseStudyChallenge[]
  cover: CaseStudyImage
  gallery: CaseStudyImage[]
  /** Optional demo video, shown after the gallery like a GIF (see components/CaseStudyVideo.vue) */
  video?: CaseStudyVideo
}

export interface CaseStudyChallenge {
  title: string
  text: string
}

export interface CaseStudyVideo {
  /** Path without extension: <src>.webm and <src>.mp4 */
  src: string
  /** Poster image path (with extension) */
  poster: string
  /** aria-label, e.g. 'Demo: building a gift box in Qamra' */
  label: string
  /** Video size in pixels (reserves its space before it loads) */
  width: number
  height: number
}

export interface CaseStudyEntry {
  live: string
  /** Optional second button, "View English version" (e.g. the /en version of an Arabic-first store) */
  englishUrl?: string
  /**
   * false → /ar/<page> shows the English text, is noindex, left out of the sitemap, and neither page links to it
   * in hreflang. Set to true once `ar` is translated.
   */
  arReady: boolean
  en: CaseStudyContent
  ar?: CaseStudyContent
}
