<script setup lang="ts">
// TODO(step 6): replace with the ServicePage layout + content/services/<slug>.ts.
// Stub so home links resolve (incl. /ar/services/...) and prerendering doesn't 404.
import { serviceSlugs, type ServiceSlug } from '~/content/services'

const route = useRoute()
const slug = route.params.slug as ServiceSlug
if (!serviceSlugs.includes(slug)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
usePageSeo(slug)
const { t } = useI18n()
</script>

<template>
  <section class="wrap py-24">
    <h1 class="font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
      {{ t(`home.services.items.${slug}.title`) }}
    </h1>
  </section>
</template>
