<script setup lang="ts">
// TODO(step 5): build from design/Projects.dc.html (filter chips: All / Shopify / Web Apps / Websites).
// Stub so "View all projects" resolves and prerendering doesn't 404.
usePageSeo('projects')
const { t } = useI18n()
</script>

<template>
  <section class="wrap py-24">
    <h1 class="font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
      {{ t('home.work.title') }}
    </h1>
  </section>
</template>
