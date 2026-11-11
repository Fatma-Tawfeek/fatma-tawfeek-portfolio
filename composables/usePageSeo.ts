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

  // Titles in content/seo already end with the name, so skip the "| Fatma Tawfeek" template.
  useHead({ titleTemplate: null })
  useSeoMeta({
    title: () => page.value.title,
    description: () => page.value.description,
    ogTitle: () => page.value.title,
    ogDescription: () => page.value.description,
    ogImage: () => ogImage.value,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: () => page.value.title,
    twitterCard: 'summary_large_image',
    twitterImage: () => ogImage.value,
  })
  return page
}
