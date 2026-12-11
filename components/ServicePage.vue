<script setup lang="ts">
// Shared layout for every service page (design/Service*.dc.html):
// breadcrumb → hero + tags → "what's included" (6 cards) → process (4 steps) → optional related work → navy CTA band.
// Content comes from content/services/<slug>.ts.
import type { ServiceContent } from '~/content/services/types'
import { links } from '~/content/site'

const props = defineProps<{ service: ServiceContent }>()
// One project or several: always a list here
const related = computed(() => {
  const r = props.service.related
  return r ? (Array.isArray(r) ? r : [r]) : []
})
const { t } = useI18n()
const localePath = useLocalePath()

const pad = (n: number) => String(n).padStart(2, '0')
const sectionTitle = 'font-serif text-[clamp(34px,3.8vw,48px)] font-normal leading-[1.05] tracking-[-0.02em] rtl:leading-[1.3] rtl:tracking-normal'
const copperButton =
  'inline-flex items-center justify-center gap-2.5 rounded-full bg-copper bg-gradient-copper font-semibold text-white hover:text-white'
</script>

<template>
  <div>
    <!-- ============ HERO ============ -->
    <section class="wrap pb-16 pt-12 sm:pb-24 sm:pt-20">
      <nav :aria-label="t('service.breadcrumbLabel')" class="font-mono text-[13px] text-muted rtl:font-ar-body rtl:text-[14px]">
        <NuxtLink :to="localePath('/')" class="tap-target text-muted after:-inset-x-2 hover:text-navy">{{ t('service.breadcrumbHome') }}</NuxtLink>
        <span aria-hidden="true" class="mx-1.5 text-[#C9BB9A]">/</span>
        <!-- No /services index page yet: plain text as in the design -->
        <span>{{ t('service.breadcrumbServices') }}</span>
        <span aria-hidden="true" class="mx-1.5 text-[#C9BB9A]">/</span>
        <span aria-current="page" class="text-copper-text">{{ service.breadcrumb }}</span>
      </nav>

      <h1
        class="mt-[22px] max-w-[960px] font-serif text-[clamp(42px,5.6vw,80px)] font-normal leading-[1.05] tracking-[-0.025em] rtl:leading-[1.3] rtl:tracking-normal"
      >
        {{ service.title.before
        }}<em class="text-gradient-copper pe-[0.06em] italic rtl:pe-0 rtl:not-italic">{{ service.title.em }}</em>
      </h1>
      <!-- First paragraph answers "who does what, for whom, where" — keep it as real text (AEO) -->
      <p class="mt-7 max-w-[620px] text-[18px] text-muted">{{ service.intro }}</p>

      <!-- TODO(price): when the owner adds prices, show "Starting from $X" (USD) near these buttons. -->
      <div class="mt-9 flex flex-col items-stretch gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a :href="links.whatsapp" target="_blank" rel="noopener" :class="[copperButton, 'min-h-[52px] px-7']">
          {{ service.primaryCta }}
          <span aria-hidden="true" class="inline-block rtl:-scale-x-100">→</span>
        </a>
        <NuxtLink
          :to="localePath('/projects')"
          class="inline-flex min-h-[52px] items-center self-center border-b border-underline font-semibold text-navy hover:text-navy sm:self-auto"
        >
          {{ t('service.seeWork') }}
        </NuxtLink>
      </div>

      <ul class="mt-10 flex flex-wrap gap-2">
        <li
          v-for="tag in service.tags"
          :key="tag"
          class="rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] leading-[1.65]"
        >
          {{ tag }}
        </li>
      </ul>
    </section>

    <!-- ============ WHAT'S INCLUDED ============ -->
    <section class="border-y border-line bg-sand">
      <div class="wrap py-20 sm:py-24">
        <SectionLabel v-reveal>{{ t('service.includedLabel') }}</SectionLabel>
        <h2 v-reveal="1" :class="['mt-2.5', sectionTitle]">{{ service.included.title }}</h2>
        <ul class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(item, i) in service.included.items" :key="item.title" v-reveal="i % 3" class="rounded-[14px] border border-line bg-white p-7">
            <p class="font-mono text-[12px] text-copper-text">{{ pad(i + 1) }}</p>
            <h3 class="mt-2.5 font-serif text-[22px] font-medium leading-[1.3]">{{ item.title }}</h3>
            <p class="mt-2 text-muted">{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ PROCESS ============ -->
    <section class="wrap py-20 sm:py-[104px]">
      <SectionLabel v-reveal>{{ t('service.processLabel') }}</SectionLabel>
      <h2 v-reveal="1" :class="['mt-2.5', sectionTitle]">{{ service.process.title }}</h2>
      <ol class="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(step, i) in service.process.steps"
          v-reveal="i"
          :key="step.title"
          class="min-w-0 border-t-2 pt-5"
          :class="i === 0 ? 'border-copper' : 'border-line'"
        >
          <p class="font-mono text-[12px] text-copper-text rtl:font-ar-body rtl:text-[13px] rtl:font-medium">{{ t('service.step', { n: i + 1 }) }}</p>
          <h3 class="mt-2 font-serif text-[24px] font-medium leading-[1.3]">{{ step.title }}</h3>
          <p class="mt-2 text-muted">{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <!-- ============ RELATED WORK (optional): one row per project, image side alternating on wide screens ============ -->
    <section v-if="related.length" class="border-y border-line bg-sand">
      <div class="wrap py-20 sm:py-24">
        <div
          v-for="(item, i) in related"
          :key="item.link"
          v-reveal
          class="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14"
          :class="{ 'mt-16 border-t border-line pt-16 sm:mt-20 sm:pt-20': i > 0, 'lg:flex-row-reverse': i % 2 === 1 }"
        >
          <div
            class="relative flex aspect-[16/10] min-w-0 items-center justify-center overflow-hidden rounded-[14px] border border-line bg-white text-[13px] text-muted-2 lg:flex-[1_1_460px]"
          >
            <picture v-if="item.image">
              <source
                :srcset="`${item.image}-800.webp 800w, ${item.image}.webp 1600w`"
                sizes="(min-width: 1024px) 560px, 100vw"
                type="image/webp"
              />
              <img
                :src="`${item.image}.jpg`"
                :srcset="`${item.image}-800.jpg 800w, ${item.image}.jpg 1600w`"
                sizes="(min-width: 1024px) 560px, 100vw"
                :alt="item.placeholder"
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
                class="absolute inset-0 size-full object-cover"
              />
            </picture>
            <span v-else aria-hidden="true">[ {{ item.placeholder }} ]</span>
          </div>
          <div class="min-w-0 lg:flex-[1_1_360px]">
            <SectionLabel v-if="i === 0 && item.label">{{ item.label }}</SectionLabel>
            <h2 :class="{ 'mt-2.5': i === 0 && item.label }" class="font-serif text-[clamp(30px,3.2vw,42px)] font-normal leading-[1.1] rtl:leading-[1.35]">
              {{ item.title }}
            </h2>
            <p class="mt-3.5 text-muted">{{ item.text }}</p>
            <!-- Site path → case study page (same tab); full URL → live site (new tab).
                 Hidden project name: each link has its own name for screen readers when several projects are listed. -->
            <NuxtLink
              v-if="item.link.startsWith('/')"
              :to="localePath(item.link)"
              class="tap-target mt-[18px] inline-block font-semibold"
            >
              {{ t('service.viewCaseStudy') }}<span class="sr-only">: {{ item.title }}</span> <span aria-hidden="true" class="inline-block rtl:-scale-x-100">→</span>
            </NuxtLink>
            <a v-else :href="item.link" target="_blank" rel="noopener" class="tap-target mt-[18px] inline-block font-semibold">
              {{ t('service.visitLive') }}<span class="sr-only">: {{ item.title }}</span> <span aria-hidden="true" class="inline-block rtl:-scale-x-100">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ NAVY CTA BAND ============ -->
    <section class="bg-navy bg-gradient-navy text-cream">
      <div class="wrap flex flex-col items-start gap-7 py-16 sm:py-[88px] lg:flex-row lg:items-center lg:justify-between">
        <div v-reveal class="max-w-[640px]">
          <h2 class="font-serif text-[clamp(32px,3.6vw,48px)] font-normal leading-[1.1] rtl:leading-[1.4]">
            {{ service.cta.before }}<em class="italic text-copper-light rtl:not-italic">{{ service.cta.em }}</em>
          </h2>
          <!-- Approved trust line -->
          <p class="mt-3 text-[14px] text-cream/75">{{ t('service.trust') }}</p>
        </div>
        <!-- TODO(price): optional "Starting from $X" (USD) next to this button once prices are set. -->
        <a
          :href="links.whatsapp"
          target="_blank"
          rel="noopener"
          :class="[copperButton, 'min-h-[54px] w-full flex-none px-[30px] sm:w-auto']"
        >
          {{ t('service.chatWhatsapp') }}
          <span aria-hidden="true" class="inline-block rtl:-scale-x-100">→</span>
        </a>
      </div>
    </section>
  </div>
</template>
