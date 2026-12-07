<script setup lang="ts">
// Project card shared by the home "Selected work" grid and /projects (design/Projects.dc.html).
import { NuxtLink } from '#components'
import { projectImage, type Project } from '~/content/projects'

// compact: for the 3-column /projects grid (smaller title and tag pill from 1280px up)
const props = withDefaults(defineProps<{ project: Project; headingTag?: 'h2' | 'h3'; compact?: boolean }>(), {
  headingTag: 'h3',
  compact: false,
})

const srcset = (base: string, ext: 'webp' | 'jpg') => `${base}-800.${ext} 800w, ${base}.${ext} 1600w`
// Card width: 1 column on phones, 2 from 768px, 3 on /projects from 1280px (content max 1072px)
const sizes = computed(() =>
  props.compact
    ? '(min-width: 1280px) 340px, (min-width: 768px) 50vw, 100vw'
    : '(min-width: 1280px) 520px, (min-width: 768px) 50vw, 100vw',
)
const { t } = useI18n()
const localePath = useLocalePath()
// Projects with a case study link to /projects/<slug>; the rest stay as they are
const caseStudyPath = computed(() => (props.project.caseStudy ? localePath(`/projects/${props.project.slug}`) : null))
</script>

<template>
  <article>
    <!-- "Coming soon" tile -->
    <div
      v-if="project.soon"
      class="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-underline bg-cream px-6 text-center text-copper-text"
    >
      <span class="font-mono text-[12px] rtl:font-ar-body rtl:text-[13px] rtl:font-medium">{{ t('projects.comingSoon') }}</span>
      <span class="font-serif text-[22px] italic text-navy rtl:font-ar-heading rtl:font-semibold rtl:not-italic">{{ project.soonTitle }}</span>
    </div>

    <!-- Screenshot (placeholder until an image is set in content/projects.ts).
         With a case study, the image is a second link to it, hidden from keyboard and screen readers (the title
         link is the one they use). -->
    <component
      :is="caseStudyPath ? NuxtLink : 'div'"
      v-else
      v-bind="caseStudyPath ? { to: caseStudyPath, tabindex: -1, 'aria-hidden': 'true' } : {}"
      class="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[14px] border border-line bg-sand text-[13px] text-muted-2"
    >
      <picture v-if="project.image">
        <!-- 800w for phones and grid cards, 1600w for wide screens (both made by `npm run screenshots`) -->
        <source :srcset="srcset(projectImage(project), 'webp')" :sizes="sizes" type="image/webp" />
        <img
          :src="`${projectImage(project)}.jpg`"
          :srcset="srcset(projectImage(project), 'jpg')"
          :sizes="sizes"
          :alt="project.alt ?? t('projects.imageAlt', { title: project.title })"
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          class="absolute inset-0 size-full object-cover"
        />
      </picture>
      <span v-else aria-hidden="true">[ {{ t('home.work.screenshot', { title: project.title }) }} ]</span>
      <span
        dir="ltr"
        class="absolute start-3.5 top-3.5 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-navy"
        :class="{ 'xl:start-2.5 xl:top-2.5 xl:px-2 xl:py-0.5 xl:text-[10px]': compact }"
      >{{ project.tag }}</span>
    </component>

    <div class="mt-5 flex items-baseline justify-between gap-3">
      <component
        :is="headingTag"
        class="font-serif text-[26px] font-medium leading-[1.3] text-navy"
        :class="{ 'xl:text-[22px]': compact }"
      >
        <NuxtLink
          v-if="caseStudyPath"
          :to="caseStudyPath"
          class="rounded-sm text-navy hover:text-copper-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
        >{{ project.title }}</NuxtLink>
        <template v-else>{{ project.title }}</template>
      </component>
      <NuxtLink
        v-if="caseStudyPath"
        :to="caseStudyPath"
        tabindex="-1"
        aria-hidden="true"
        class="tap-target flex-none text-[13px] font-semibold"
      >{{ t('caseStudy.cardLink') }} <span class="inline-block rtl:-scale-x-100">→</span></NuxtLink>
      <a
        v-else-if="project.live"
        :href="project.live"
        target="_blank"
        rel="noopener"
        class="tap-target flex-none text-[13px] font-semibold"
      >{{ t('home.work.liveSite') }} <span aria-hidden="true" class="inline-block rtl:-scale-x-100">↗</span></a>
      <span v-else-if="project.note" class="flex-none text-[13px] text-muted-2">{{ project.note }}</span>
    </div>
    <p class="mt-2 text-muted">{{ project.description }}</p>
    <!-- Tech stack as small tags so it stands apart from the description -->
    <ul class="mt-3.5 flex flex-wrap gap-1.5" :aria-label="t('projects.stackLabel')">
      <li
        v-for="tech in project.stack.split(' · ')"
        :key="tech"
        dir="ltr"
        class="rounded-full border border-line-strong bg-sand px-2.5 py-0.5 font-mono text-[11.5px] font-medium leading-[1.7] text-navy"
      >
        {{ tech }}
      </li>
    </ul>
  </article>
</template>
