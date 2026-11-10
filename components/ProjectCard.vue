<script setup lang="ts">
// Project card shared by the home "Selected work" grid and /projects (design/Projects.dc.html).
import type { Project } from '~/content/projects'

withDefaults(defineProps<{ project: Project; headingTag?: 'h2' | 'h3' }>(), { headingTag: 'h3' })
const { t } = useI18n()
</script>

<template>
  <article>
    <!-- "Coming soon" tile -->
    <div
      v-if="project.soon"
      class="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-underline bg-cream px-6 text-center text-copper-text"
    >
      <span class="font-mono text-[12px]">{{ t('projects.comingSoon') }}</span>
      <span class="font-serif text-[22px] italic text-navy rtl:not-italic">{{ project.soonTitle }}</span>
    </div>

    <!-- Screenshot (placeholder until an image is set in content/projects.ts) -->
    <div
      v-else
      class="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[14px] border border-line bg-sand text-[13px] text-muted-2"
    >
      <img
        v-if="project.image"
        :src="project.image"
        :alt="t('home.work.screenshot', { title: project.title })"
        width="1600"
        height="1000"
        loading="lazy"
        decoding="async"
        class="absolute inset-0 size-full object-cover"
      />
      <span v-else aria-hidden="true">[ {{ t('home.work.screenshot', { title: project.title }) }} ]</span>
      <span
        dir="ltr"
        class="absolute start-3.5 top-3.5 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-navy"
      >{{ project.tag }}</span>
    </div>

    <div class="mt-5 flex items-baseline justify-between gap-3">
      <component :is="headingTag" class="font-serif text-[26px] font-medium leading-[1.3] text-navy">
        {{ project.title }}
      </component>
      <a
        v-if="project.live"
        :href="project.live"
        target="_blank"
        rel="noopener"
        class="tap-target flex-none text-[13px] font-semibold"
      >{{ t('home.work.liveSite') }} <span aria-hidden="true">↗</span></a>
      <span v-else-if="project.note" class="flex-none text-[13px] text-muted-2">{{ project.note }}</span>
    </div>
    <p class="mt-2 text-muted">{{ project.description }}</p>
    <p class="mt-3 font-mono text-[12px] text-muted" dir="ltr">{{ project.stack }}</p>
  </article>
</template>
