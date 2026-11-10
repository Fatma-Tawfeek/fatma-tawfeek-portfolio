<script setup lang="ts">
// "// selected work" from design/MinimalNavy.dc.html.
import projects from '~/content/home/projects'

const { t } = useI18n()
const localePath = useLocalePath()
const items = useLocalized(projects)
</script>

<template>
  <section id="work" class="wrap pb-20 pt-20 sm:pb-24 sm:pt-28">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="label-code">// {{ t('home.work.label') }}</p>
        <h2 class="mt-2.5 font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
          {{ t('home.work.title') }}
        </h2>
      </div>
      <NuxtLink
        :to="localePath('/projects')"
        class="border-b border-underline pb-0.5 text-[14px] font-semibold text-navy hover:text-navy"
      >
        {{ t('home.work.viewAll') }}
        <span aria-hidden="true" class="inline-block text-copper rtl:-scale-x-100">→</span>
      </NuxtLink>
    </div>

    <div class="mt-11 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
      <article v-for="p in items" :key="p.title">
        <div
          class="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[14px] border border-line bg-sand text-[13px] text-muted-2"
        >
          <img
            v-if="p.image"
            :src="p.image"
            :alt="t('home.work.screenshot', { title: p.title })"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover"
          />
          <!-- Placeholder until a real screenshot is added to public/images/projects/ -->
          <span v-else aria-hidden="true">[ {{ t('home.work.screenshot', { title: p.title }) }} ]</span>
          <span
            class="absolute start-3.5 top-3.5 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-navy"
            dir="ltr"
          >{{ p.tag }}</span>
        </div>

        <div class="mt-5 flex items-baseline justify-between gap-3">
          <h3 class="font-serif text-[26px] font-medium leading-[1.3]">{{ p.title }}</h3>
          <a
            v-if="p.live"
            :href="p.live"
            target="_blank"
            rel="noopener"
            class="flex-none text-[13px] font-semibold"
          >{{ t('home.work.liveSite') }} <span aria-hidden="true">↗</span></a>
          <span v-else-if="p.note" class="flex-none text-[13px] text-muted-2">{{ p.note }}</span>
        </div>
        <p class="mt-2 text-muted">{{ p.description }}</p>
        <p class="mt-3 font-mono text-[12px] text-muted" dir="ltr">{{ p.stack }}</p>
      </article>
    </div>
  </section>
</template>
