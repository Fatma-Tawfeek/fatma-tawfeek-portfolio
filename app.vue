<script setup lang="ts">
// lang/dir and hreflang alternates (en, ar, x-default) come from @nuxtjs/i18n (dir="rtl" under /ar).
const head = useLocaleHead()

// Canonical is set by @nuxtjs/seo already, so only take the alternates and og:locale tags from i18n.
useHead(() => ({
  link: (head.value.link ?? []).filter((l) => l.rel !== 'canonical'),
  meta: head.value.meta ?? [],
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
