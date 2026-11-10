<script setup lang="ts">
// /privacy and /ar/privacy — text in content/privacy.ts (no design file: same style as /projects).
import { privacyContent, privacyEmail, updated } from '~/content/privacy'

usePageSeo('privacy')
const { t, locale } = useI18n()
const localePath = useLocalePath()
const content = useLocalized(privacyContent)

const updatedText = computed(() =>
  new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updated)),
)

// Splits a paragraph around the '{email}' placeholder so the address can be a link
const parts = (text: string) => text.split('{email}')

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [{ name: t('nav.home'), item: localePath('/') }, { name: t('privacy.title') }],
  }),
])
</script>

<template>
  <section class="wrap pb-20 pt-12 sm:pb-28 sm:pt-[72px]">
    <nav :aria-label="t('projects.breadcrumbLabel')" class="font-mono text-[13px] text-muted rtl:font-ar-body rtl:text-[14px]">
      <NuxtLink :to="localePath('/')" class="tap-target text-muted after:-inset-x-2 hover:text-navy">{{ t('projects.breadcrumbHome') }}</NuxtLink>
      <span aria-hidden="true" class="mx-1.5 text-[#C9BB9A]">/</span>
      <span aria-current="page" class="text-copper-text">{{ t('privacy.breadcrumb') }}</span>
    </nav>

    <h1
      class="mt-5 font-serif text-[clamp(40px,5vw,64px)] font-normal leading-[1.05] tracking-[-0.025em] rtl:leading-[1.3] rtl:tracking-normal"
    >
      {{ t('privacy.title') }}
    </h1>
    <p class="mt-4 font-mono text-[13px] text-muted-2 rtl:font-ar-body rtl:text-[14px]">
      {{ content.updatedLabel }}: <time :datetime="updated">{{ updatedText }}</time>
    </p>

    <div class="mt-10 max-w-[720px] border-t border-line pt-10">
      <p class="text-[17px] text-muted">{{ content.intro }}</p>

      <section v-for="s in content.sections" :key="s.title" class="mt-11">
        <h2 class="font-serif text-[clamp(24px,2.4vw,30px)] font-normal leading-[1.2] tracking-[-0.01em]">{{ s.title }}</h2>
        <p v-for="(p, i) in s.body" :key="i" class="mt-3 text-muted">
          <template v-for="(part, j) in parts(p)" :key="j">
            <a v-if="j > 0" dir="ltr" :href="`mailto:${privacyEmail}`" class="border-b border-underline font-semibold">{{ privacyEmail }}</a>{{ part }}
          </template>
        </p>
        <ul v-if="s.list" class="mt-3 list-disc space-y-1 ps-5 text-muted marker:text-copper">
          <li v-for="item in s.list" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>
  </section>
</template>
