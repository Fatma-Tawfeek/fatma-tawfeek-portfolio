import en from '~/content/seo/en'
import ar from '~/content/seo/ar'

const seo = { en, ar }
export type SeoPageKey = keyof typeof en

/**
 * Sets the localized <title>, meta description and link preview image for a page from content/seo/<locale>.ts.
 * Preview images: public/og/<locale>/<key>.jpg, made by `npm run og` (re-run it after changing a page title).
 */
export function usePageSeo(key: SeoPageKey) {
  const { locale } = useI18n()
  const page = computed(() => seo[locale.value as 'en' | 'ar']?.[key] ?? en[key])
  const site = useSiteConfig()
  const ogImage = computed(() => `${site.url.replace(/\/$/, '')}/og/${locale.value === 'ar' ? 'ar' : 'en'}/${key}.jpg`)

  useSeo({
    title: () => page.value.title,
    description: () => page.value.description,
    image: () => ogImage.value,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: () => page.value.title,
  })
  return page
}

interface SeoOptions {
  title: () => string
  description: () => string
  /** Absolute URL of the link preview image (JPEG) */
  image: () => string
  imageWidth: number
  imageHeight: number
  imageAlt: () => string
}

/**
 * Title, meta description and link preview tags. Used by usePageSeo, and directly by pages whose text lives in
 * their own content file (case studies: content/case-studies/).
 */
export function useSeo(o: SeoOptions) {
  // Titles already end with the name, so skip the "| Fatma Tawfeek" template.
  useHead({ titleTemplate: null })
  useSeoMeta({
    title: o.title,
    description: o.description,
    ogTitle: o.title,
    ogDescription: o.description,
    ogImage: o.image,
    ogImageWidth: o.imageWidth,
    ogImageHeight: o.imageHeight,
    ogImageType: 'image/jpeg',
    ogImageAlt: o.imageAlt,
    twitterCard: 'summary_large_image',
    twitterImage: o.image,
  })
}
