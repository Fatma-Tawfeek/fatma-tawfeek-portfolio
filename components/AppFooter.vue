<script setup lang="ts">
// Footer from design/MinimalNavy.dc.html (identical on every page).
import { links } from '~/content/site'

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

const footerLinks = computed(() => [
  { href: links.email, label: t('footer.email') },
  { href: links.linkedin, label: 'LinkedIn' },
  { href: links.github, label: 'GitHub' },
  { href: links.upwork, label: 'Upwork' },
  // CV: not in the design footer (owner addition). Opens the PDF in a new tab.
  { href: links.cv, label: t('footer.cv'), ariaLabel: t('footer.cvLabel'), newTab: true },
])
</script>

<template>
  <footer class="wrap flex flex-wrap items-center justify-between gap-3 border-t border-line pb-[104px] pt-5 text-[13px] text-muted-2">
    <span class="flex flex-wrap items-center gap-x-3">
      <span>© {{ year }} {{ t('site.name') }}</span>
      <!-- Privacy link: added for the GDPR privacy page (not in the design). -->
      <NuxtLink :to="localePath('/privacy')" class="inline-flex min-h-[44px] items-center text-muted-2 hover:text-navy">
        {{ t('footer.privacy') }}
      </NuxtLink>
    </span>

    <nav :aria-label="t('footer.contactLinks')" class="flex flex-wrap items-center gap-x-5 gap-y-1.5 sm:gap-x-3.5">
      <template v-for="(link, i) in footerLinks" :key="link.href">
        <span v-if="i > 0" aria-hidden="true" class="hidden text-[20px] leading-none text-dot sm:inline">·</span>
        <a
          :href="link.href"
          :target="link.newTab ? '_blank' : undefined"
          :rel="link.newTab ? 'noopener' : undefined"
          :aria-label="link.ariaLabel"
          class="inline-flex min-h-[44px] items-center gap-1 font-semibold text-navy outline-none hover:text-navy focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
        >
          <span class="border-b border-underline pb-px">{{ link.label }}</span>
          <span aria-hidden="true" class="inline-block text-[12px] text-copper rtl:-scale-x-100">↗</span>
        </a>
      </template>
    </nav>

    <a href="#top" class="inline-flex min-h-[44px] items-center text-muted hover:text-muted">{{ t('footer.backToTop') }} ↑</a>
  </footer>
</template>
