import en from '~/content/seo/en'
import ar from '~/content/seo/ar'

const seo = { en, ar }
export type SeoPageKey = keyof typeof en

/** Sets the localized <title> and meta description for a page from content/seo/<locale>.ts. */
export function usePageSeo(key: SeoPageKey) {
  const { locale } = useI18n()
  const page = computed(() => seo[locale.value as 'en' | 'ar']?.[key] ?? en[key])

  // Titles in content/seo already end with the name, so skip the "| Fatma Tawfeek" template.
  useHead({ titleTemplate: null })
  useSeoMeta({
    title: () => page.value.title,
    description: () => page.value.description,
    ogTitle: () => page.value.title,
    ogDescription: () => page.value.description,
  })
  return page
}
