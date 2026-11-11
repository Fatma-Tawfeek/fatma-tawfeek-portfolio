<script setup lang="ts">
// 404 / error page in the site's style (same layout, header and footer). Text: i18n `error.*`.
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t, localeProperties } = useI18n()
const localePath = useLocalePath()

const notFound = computed(() => props.error.statusCode === 404)

useHead({
  // app.vue isn't rendered on error pages, so set lang/dir here (dir="rtl" under /ar)
  htmlAttrs: { lang: () => localeProperties.value.language, dir: () => localeProperties.value.dir ?? 'ltr' },
  title: () => (notFound.value ? t('error.pageTitle') : t('error.errorPageTitle')),
  titleTemplate: null,
  meta: [{ name: 'robots', content: 'noindex' }],
})

// When a static 404 loads straight into this page, Nuxt never runs its "page finished" step, so the <head>
// (title, lang, dir="rtl") isn't written to the page. Mark the head as changed and signal it once after mounting.
const nuxtApp = useNuxtApp()
const unhead = injectHead()
onMounted(() => {
  unhead.dirty = true
  nuxtApp.callHook('page:finish')
})

// Leave the error state when following a link
const go = (path: string) => clearError({ redirect: localePath(path) })
</script>

<template>
  <NuxtLayout>
    <section class="wrap pb-24 pt-16 sm:pb-32 sm:pt-28">
      <SectionLabel>{{ t('error.label', { code: error.statusCode }) }}</SectionLabel>
      <h1
        class="mt-[22px] max-w-[820px] font-serif text-[clamp(40px,5.6vw,76px)] font-normal leading-[1.05] tracking-[-0.025em] rtl:leading-[1.35] rtl:tracking-normal"
      >
        {{ notFound ? t('error.notFoundTitle') : t('error.title')
        }}<em class="text-gradient-copper pe-[0.06em] italic rtl:pe-0 rtl:not-italic">{{
          notFound ? t('error.notFoundEm') : t('error.titleEm')
        }}</em>
      </h1>
      <p class="mt-6 max-w-[560px] text-[17px] text-muted">{{ notFound ? t('error.notFoundText') : t('error.text') }}</p>

      <div class="mt-10 flex flex-col items-stretch gap-x-6 gap-y-3 sm:flex-row sm:items-center">
        <a
          :href="localePath('/')"
          class="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-navy bg-gradient-navy px-7 font-semibold text-cream hover:text-cream"
          @click.prevent="go('/')"
        >
          {{ t('error.home') }}
          <span aria-hidden="true" class="inline-block text-copper-light rtl:-scale-x-100">→</span>
        </a>
        <a
          :href="localePath('/projects')"
          class="inline-flex min-h-[52px] items-center justify-center self-center border-b border-underline font-semibold text-navy hover:text-navy sm:self-auto"
          @click.prevent="go('/projects')"
        >
          {{ t('error.projects') }}
        </a>
      </div>
    </section>
  </NuxtLayout>
</template>
