<script setup lang="ts">
// "// services" list from design/MinimalNavy.dc.html. Each row links to its service page.
import { serviceSlugs } from '~/content/services'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="services" class="wrap scroll-mt-6 pb-6 pt-20 sm:pt-28">
    <p class="label-code">// {{ t('home.services.label') }}</p>
    <h2 class="mt-2.5 font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
      {{ t('home.services.title') }}
    </h2>

    <nav :aria-label="t('home.services.navLabel')" class="mt-9 border-t border-line">
      <NuxtLink
        v-for="(slug, i) in serviceSlugs"
        :key="slug"
        :to="localePath(`/services/${slug}`)"
        class="group relative flex flex-col gap-2 border-b border-line py-7 text-navy hover:text-navy sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3"
      >
        <span class="font-mono text-[13px] text-copper-text sm:flex-[0_0_48px]">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="min-w-0 pe-14 font-serif text-[clamp(24px,2.4vw,32px)] leading-[1.15] sm:flex-[1_1_320px] sm:pe-0">
          {{ t(`home.services.items.${slug}.title`) }}
        </span>
        <span class="min-w-0 text-muted sm:flex-[1_1_320px]">{{ t(`home.services.items.${slug}.summary`) }}</span>
        <!-- Arrow: top-end corner on mobile, end of the row on desktop -->
        <span
          aria-hidden="true"
          class="absolute end-0 top-7 flex size-11 flex-none items-center justify-center rounded-full border border-line-strong text-[18px] text-copper sm:static"
        >
          <span class="inline-block rtl:-scale-x-100">→</span>
        </span>
      </NuxtLink>
    </nav>
  </section>
</template>
