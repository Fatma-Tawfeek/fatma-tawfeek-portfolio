<script setup lang="ts">
// TODO(step 9): write the Privacy Policy (Web3Forms contact form, WhatsApp, Vercel hosting; no cookies yet).
// Stub exists so the footer link doesn't break prerendering.
usePageSeo('privacy')
const { t } = useI18n()
</script>

<template>
  <section class="wrap py-24">
    <h1 class="font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">{{ t('privacy.title') }}</h1>
  </section>
</template>
