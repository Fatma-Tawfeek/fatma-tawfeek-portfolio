<script setup lang="ts">
// /projects/<slug> — case study page, one template for every project with `caseStudy: true`.
// Content: content/case-studies/<slug>.ts. Same look as /projects and the service pages (no design file).
import { caseStudies, isCaseStudy } from '~/content/case-studies'
import type { CaseStudyEntry } from '~/content/case-studies/types'

const route = useRoute()
const slug = String(route.params.slug)
if (!isCaseStudy(slug)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const entry: CaseStudyEntry = caseStudies[slug]
const { t, locale } = useI18n()
const localePath = useLocalePath()
const site = useSiteConfig()
const absolute = (path: string) => new URL(path, site.url).href

const study = useLocalized(entry)
// Arabic page still showing the English text (TODO(ar)): mark it as English for screen readers and translators
// (and left-to-right, so punctuation lands at the end of English sentences inside the RTL page)
const isFallback = computed(() => locale.value === 'ar' && !entry.arReady)
const textLang = computed(() => (isFallback.value ? 'en' : undefined))
const textDir = computed(() => (isFallback.value ? 'ltr' : undefined))

useSeo({
  title: () => study.value.seoTitle,
  description: () => study.value.seoDescription,
  image: () => absolute(`${study.value.cover.src}.jpg`),
  imageWidth: 1600,
  imageHeight: 1000,
  imageAlt: () => study.value.cover.alt,
})
// noindex for the untranslated Arabic page: routeRules in nuxt.config.ts (from content/case-studies/index.ts),
// which also keeps it out of the sitemap. hreflang: app.vue.

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: t('projects.title'), item: localePath('/projects') },
      { name: () => study.value.title },
    ],
  }),
  {
    '@type': 'CreativeWork',
    '@id': () => `${absolute(route.path)}#project`,
    name: () => study.value.title,
    headline: () => study.value.tagline,
    description: () => study.value.summary,
    url: () => absolute(route.path),
    image: () => absolute(`${study.value.cover.src}.jpg`),
    dateCreated: () => study.value.year,
    keywords: () => study.value.tech.join(', '),
    author: { '@type': 'Person', name: 'Fatma Tawfeek', url: absolute(localePath('/')) },
  },
])

const pad = (n: number) => String(n).padStart(2, '0')
const sectionTitle = 'font-serif text-[clamp(34px,3.8vw,48px)] font-normal leading-[1.05] tracking-[-0.02em] rtl:leading-[1.3] rtl:tracking-normal'
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper'
const metaRows = computed(() => [
  { label: t('caseStudy.type'), value: study.value.type },
  { label: t('caseStudy.year'), value: study.value.year },
  { label: t('caseStudy.role'), value: study.value.role },
])
</script>

<template>
  <article>
    <!-- ============ HERO: back link, title, meta, live link, cover, summary ============ -->
    <section class="wrap pb-16 pt-12 sm:pb-24 sm:pt-[72px]" aria-labelledby="case-study-title">
      <NuxtLink
        :to="localePath('/projects')"
        :class="['tap-target inline-flex items-center gap-2 rounded-sm font-mono text-[13px] text-muted hover:text-navy rtl:font-ar-body rtl:text-[14px]', focusRing]"
      >
        <span aria-hidden="true" class="inline-block text-copper rtl:-scale-x-100">←</span>
        {{ t('caseStudy.back') }}
      </NuxtLink>

      <div :lang="textLang" :dir="textDir">
        <h1
          id="case-study-title"
          class="mt-5 font-serif text-[clamp(44px,5.6vw,76px)] font-normal leading-[1.05] tracking-[-0.025em] rtl:leading-[1.3] rtl:tracking-normal"
        >
          {{ study.title }}
        </h1>
        <p class="mt-[18px] max-w-[620px] text-[18px] text-muted">{{ study.tagline }}</p>

        <dl :aria-label="t('caseStudy.detailsLabel')" class="mt-9 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-line pt-6 sm:grid-cols-[auto_auto_1fr]">
          <div v-for="row in metaRows" :key="row.label" class="min-w-0">
            <dt class="font-mono text-[12px] text-copper-text rtl:font-ar-body rtl:text-[13px] rtl:font-medium">{{ row.label }}</dt>
            <dd class="mt-1 text-navy">{{ row.value }}</dd>
          </div>
          <div class="min-w-0 sm:col-span-3">
            <dt class="font-mono text-[12px] text-copper-text rtl:font-ar-body rtl:text-[13px] rtl:font-medium">{{ t('caseStudy.tech') }}</dt>
            <dd class="mt-2">
              <ul class="flex flex-wrap gap-1.5">
                <li
                  v-for="tech in study.tech"
                  :key="tech"
                  dir="ltr"
                  class="rounded-full border border-line-strong bg-sand px-2.5 py-0.5 font-mono text-[11.5px] font-medium leading-[1.7] text-navy"
                >
                  {{ tech }}
                </li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>

      <div class="mt-9 flex flex-col items-stretch gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          :href="entry.live"
          target="_blank"
          rel="noopener"
          :class="[
            'inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-copper bg-gradient-copper px-7 font-semibold text-white hover:text-white',
            focusRing,
          ]"
        >
          {{ t('caseStudy.visitLive') }}
          <span aria-hidden="true" class="inline-block rtl:-scale-x-100">↗</span>
          <span class="sr-only">{{ t('caseStudy.newTab') }}</span>
        </a>
        <!-- Second link (e.g. the English version of an Arabic-first store): same style as "See my work" on the service pages -->
        <a
          v-if="entry.englishUrl"
          :href="entry.englishUrl"
          target="_blank"
          rel="noopener"
          :class="[
            'inline-flex min-h-[52px] items-center gap-2 self-center border-b border-underline font-semibold text-navy hover:text-navy sm:self-auto',
            focusRing,
          ]"
        >
          {{ t('caseStudy.englishVersion') }}
          <span aria-hidden="true" class="inline-block text-copper rtl:-scale-x-100">↗</span>
          <span class="sr-only">{{ t('caseStudy.newTab') }}</span>
        </a>
        <p v-if="study.password" class="text-center text-[14px] text-muted sm:text-start">
          {{ t('caseStudy.password') }}:
          <code dir="ltr" class="rounded-md border border-line-strong bg-sand px-2 py-0.5 font-mono text-[13px] text-navy">{{ study.password }}</code>
        </p>
      </div>

      <div class="mt-12 overflow-hidden rounded-[14px] border border-line bg-sand sm:mt-14">
        <!-- Likely the largest element in the first screen: load it right away -->
        <ResponsivePicture
          :src="study.cover.src"
          :alt="study.cover.alt"
          :width="study.cover.width"
          :height="study.cover.height"
          :lang="textLang" :dir="textDir"
          sizes="(min-width: 1200px) 1072px, 100vw"
          eager
        />
      </div>

      <p :lang="textLang" :dir="textDir" class="mt-10 max-w-[720px] text-[18px] text-muted sm:mt-12">{{ study.summary }}</p>
    </section>

    <!-- ============ WHAT I BUILT ============ -->
    <section class="border-y border-line bg-sand" aria-labelledby="case-study-built">
      <div class="wrap py-20 sm:py-24">
        <SectionLabel v-reveal>{{ t('caseStudy.builtLabel') }}</SectionLabel>
        <h2 id="case-study-built" v-reveal="1" :class="['mt-2.5', sectionTitle]">{{ t('caseStudy.builtTitle') }}</h2>
        <ul :lang="textLang" :dir="textDir" class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(feature, i) in study.features" :key="i" v-reveal="i % 3" class="rounded-[14px] border border-line bg-white p-7">
            <p aria-hidden="true" class="font-mono text-[12px] text-copper-text">{{ pad(i + 1) }}</p>
            <p class="mt-2.5 text-muted">{{ feature }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ============ CHALLENGES (optional): same card style as "What I built" ============ -->
    <section v-if="study.challenges?.length" class="border-b border-line" aria-labelledby="case-study-challenges">
      <div class="wrap py-20 sm:py-[104px]">
        <SectionLabel v-reveal>{{ t('caseStudy.challengesLabel') }}</SectionLabel>
        <h2 id="case-study-challenges" v-reveal="1" :class="['mt-2.5', sectionTitle]">{{ t('caseStudy.challengesTitle') }}</h2>
        <ol :lang="textLang" :dir="textDir" class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <li v-for="(challenge, i) in study.challenges" :key="i" v-reveal="i % 2" class="rounded-[14px] border border-line bg-white p-7">
            <p aria-hidden="true" class="font-mono text-[12px] text-copper-text">{{ pad(i + 1) }}</p>
            <h3 class="mt-2.5 font-semibold text-navy">{{ challenge.title }}</h3>
            <p class="mt-2 text-muted">{{ challenge.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ============ GALLERY ============ -->
    <section class="wrap py-20 sm:py-[104px]" aria-labelledby="case-study-gallery">
      <h2 id="case-study-gallery" v-reveal :class="sectionTitle">{{ t('caseStudy.galleryTitle') }}</h2>
      <!-- Demo video (optional): first item of the screens -->
      <CaseStudyVideo v-if="study.video" v-reveal :video="study.video" :lang="textLang" class="mt-10" />
      <ul :class="['grid grid-cols-1 gap-6 lg:grid-cols-2', study.video ? 'mt-6' : 'mt-10']">
        <li
          v-for="(image, i) in study.gallery"
          :key="image.src"
          v-reveal="i % 2"
          class="overflow-hidden rounded-[14px] border border-line bg-sand"
          :class="{ 'lg:col-span-2': image.wide }"
        >
          <ResponsivePicture
            :src="image.src"
            :alt="image.alt"
            :width="image.width"
            :height="image.height"
            :lang="textLang" :dir="textDir"
            :sizes="image.wide ? '(min-width: 1200px) 1072px, 100vw' : '(min-width: 1200px) 524px, (min-width: 1024px) 50vw, 100vw'"
          />
        </li>
      </ul>
    </section>
  </article>
</template>
