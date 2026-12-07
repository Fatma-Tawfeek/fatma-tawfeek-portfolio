<script setup lang="ts">
import { untranslatedArPaths } from '~/content/case-studies'

// lang/dir and hreflang alternates (en, ar, x-default) come from @nuxtjs/i18n (dir="rtl" under /ar).
const head = useLocaleHead()

// i18n writes the English home page as the bare domain ("https://site.com"), while the canonical tag and the
// sitemap use "https://site.com/". Add the slash so every tag names the home page the same way.
const site = useSiteConfig()
const withHomeSlash = (url?: string) => (url && url === site.url.replace(/\/+$/, '') ? `${url}/` : url)

// Pages whose Arabic version isn't translated yet (noindex, see content/case-studies/index.ts): both the English and
// the Arabic page list only en + x-default, so no hreflang points to a noindex page.
const route = useRoute()
const hideArabic = computed(() => {
  const path = route.path.replace(/^\/ar(?=\/|$)/, '').replace(/\/+$/, '')
  return untranslatedArPaths.includes(`/ar${path}`)
})
const isArabic = (code: unknown) => typeof code === 'string' && /^ar\b/i.test(code)

// Canonical is set by @nuxtjs/seo already, so only take the alternates and og:url/og:locale tags from i18n.
useHead(() => ({
  link: (head.value.link ?? [])
    .filter((l) => l.rel !== 'canonical')
    .filter((l) => !(hideArabic.value && isArabic(l.hreflang)))
    .map((l) => ({ ...l, href: withHomeSlash(l.href) })),
  meta: (head.value.meta ?? [])
    .filter((m) => !(hideArabic.value && m.property === 'og:locale:alternate' && isArabic(m.content)))
    .map((m) => ({ ...m, content: withHomeSlash(m.content) })),
}))
</script>

<template>
  <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
    <Body>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </Body>
  </Html>
</template>
