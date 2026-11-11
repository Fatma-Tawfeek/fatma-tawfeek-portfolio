<script setup lang="ts">
// "// skills" band from design/MinimalNavy.dc.html. Rows stack on mobile.
import skills from '~/content/home/skills'

const { t } = useI18n()
const groups = useLocalized(skills)
</script>

<template>
  <section id="skills" class="border-y border-line bg-sand">
    <div class="wrap py-20 sm:py-24">
      <SectionLabel v-reveal>{{ t('home.skills.label') }}</SectionLabel>
      <h2 v-reveal="1" class="mt-2.5 font-serif text-[clamp(36px,4vw,52px)] font-normal leading-[1.05] tracking-[-0.02em]">
        {{ t('home.skills.title') }}
      </h2>

      <div class="mt-10 border-t border-line-skills">
        <div
          v-for="(g, gi) in groups"
          v-reveal="gi"
          :key="g.title"
          class="flex flex-col gap-3 border-b border-line-skills py-6 sm:flex-row sm:flex-wrap sm:gap-x-10"
        >
          <h3 class="font-serif text-[20px] font-normal leading-[1.4] sm:flex-[0_0_200px]">{{ g.title }}</h3>
          <ul class="flex flex-wrap gap-2 sm:flex-[1_1_400px]">
            <li
              v-for="s in g.items"
              :key="s"
              class="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] leading-[1.65]"
            >
              {{ s }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
