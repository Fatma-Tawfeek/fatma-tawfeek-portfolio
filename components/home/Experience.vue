<script setup lang="ts">
// "// experience" from design/MinimalNavy.dc.html. Rows stack on mobile.
import experience from '~/content/home/experience'

const { t } = useI18n()
const items = useLocalized(experience)
</script>

<template>
  <section id="journey" class="wrap py-20 sm:py-28">
    <SectionLabel v-reveal>{{ t('home.experience.label') }}</SectionLabel>
    <h2 v-reveal="1" class="mt-2.5 font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
      {{ t('home.experience.title') }}
    </h2>

    <ol class="mt-10 border-t border-line">
      <li
        v-for="(job, ji) in items"
        v-reveal="ji"
        :key="job.dates"
        class="flex flex-col gap-2 border-b border-line py-7 sm:flex-row sm:flex-wrap sm:gap-x-10"
      >
        <!-- English dates in mono (LTR); Arabic month names in IBM Plex, right-to-left -->
        <p class="font-mono text-[13px] text-muted sm:flex-[0_0_200px] sm:pt-1 rtl:font-ar-body rtl:text-[14px]">{{ job.dates }}</p>
        <div class="min-w-0 sm:flex-[1_1_420px]">
          <h3 class="font-serif text-[22px] font-medium leading-[1.35]">
            {{ job.role }}
            <!-- Company on its own line on mobile, inline after the role from 640px -->
            <span class="mt-1 block font-sans text-[15px] font-semibold text-copper-text sm:mt-0 sm:inline rtl:font-ar-body"><span class="hidden sm:inline">· </span><bdi>{{ job.company }}</bdi></span>
          </h3>
          <p class="mt-2 text-muted">{{ job.description }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>
