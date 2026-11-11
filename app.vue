<script setup lang="ts">
// lang/dir and hreflang alternates (en, ar, x-default) come from @nuxtjs/i18n (dir="rtl" under /ar).
const head = useLocaleHead()

// i18n writes the English home page as the bare domain ("https://site.com"), while the canonical tag and the
// sitemap use "https://site.com/". Add the slash so every tag names the home page the same way.
const site = useSiteConfig()
const withHomeSlash = (url?: string) => (url && url === site.url.replace(/\/+$/, '') ? `${url}/` : url)

// Canonical is set by @nuxtjs/seo already, so only take the alternates and og:url/og:locale tags from i18n.
useHead(() => ({
  link: (head.value.link ?? [])
    .filter((l) => l.rel !== 'canonical')
    .map((l) => ({ ...l, href: withHomeSlash(l.href) })),
  meta: (head.value.meta ?? []).map((m) => ({ ...m, content: withHomeSlash(m.content) })),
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
