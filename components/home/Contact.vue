<script setup lang="ts">
// "// let's talk" band from design/MinimalNavy.dc.html. Text above, form below on mobile.
import { links } from '~/content/site'

const { t } = useI18n()
const social = computed(() => [
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: t('home.contact.whatsapp'), href: links.whatsapp },
  { label: 'Upwork', href: links.upwork },
])
</script>

<template>
  <section id="contact" class="border-t border-line bg-sand">
    <div class="wrap flex flex-col gap-12 py-20 sm:py-[104px] lg:flex-row lg:items-start lg:justify-between lg:gap-[72px]">
      <div class="min-w-0 lg:flex-[1_1_360px]">
        <SectionLabel>{{ t('home.contact.label') }}</SectionLabel>
        <h2 class="mt-2.5 font-serif text-[clamp(38px,4.4vw,60px)] font-normal leading-[1.05] tracking-[-0.02em]">
          {{ t('home.contact.titleBefore') }}<em class="italic text-copper rtl:whitespace-nowrap rtl:not-italic">{{ t('home.contact.titleEm') }}</em>
        </h2>
        <p class="mt-4 max-w-[380px] text-muted">{{ t('home.contact.intro') }}</p>
        <!-- Approved trust line: small muted text under "I usually reply within a day" -->
        <p class="mt-2 max-w-[380px] text-[13px] leading-[1.6] text-muted">{{ t('home.contact.trust') }}</p>

        <div class="mt-6 flex items-center gap-3">
          <AppAvatar :size="44" on-sand />
          <span class="text-[14px] font-medium text-navy">{{ t('home.contact.direct') }}</span>
        </div>

        <div class="mt-5 flex flex-col gap-2.5 text-[15px]">
          <a :href="links.email" class="tap-target self-start font-semibold text-navy hover:text-navy">{{ links.emailAddress }}</a>
          <ul class="flex flex-wrap gap-x-5 gap-y-3 text-[14px]">
            <li v-for="l in social" :key="l.href">
              <a :href="l.href" target="_blank" rel="noopener" class="tap-target">{{ l.label }} <span aria-hidden="true" class="inline-block rtl:-scale-x-100">↗</span></a>
            </li>
          </ul>
        </div>
      </div>

      <ContactForm class="lg:flex-[1_1_420px]" />
    </div>
  </section>
</template>
