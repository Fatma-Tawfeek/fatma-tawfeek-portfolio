<script setup lang="ts">
// "// selected work" from design/MinimalNavy.dc.html.
import type { Project } from '~/content/projects'

const { t } = useI18n()
const localePath = useLocalePath()
const all = useProjects()
const items = computed(() => all.value.filter((p: Project) => p.featured))
</script>

<template>
  <section id="work" class="wrap pb-20 pt-20 sm:pb-24 sm:pt-28">
    <div v-reveal class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <SectionLabel>{{ t('home.work.label') }}</SectionLabel>
        <h2 class="mt-2.5 font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
          {{ t('home.work.title') }}
        </h2>
      </div>
      <NuxtLink
        :to="localePath('/projects')"
        class="tap-target border-b border-underline pb-0.5 text-[14px] font-semibold text-navy hover:text-navy"
      >
        {{ t('home.work.viewAll') }}
        <span aria-hidden="true" class="inline-block text-copper rtl:-scale-x-100">→</span>
      </NuxtLink>
    </div>

    <div class="mt-11 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
      <ProjectCard v-for="(p, i) in items" :key="p.slug" v-reveal="i % 2" :project="p" />
    </div>
  </section>
</template>
