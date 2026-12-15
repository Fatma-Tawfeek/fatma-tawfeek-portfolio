<script setup lang="ts">
// Hero from design/MinimalNavy.dc.html (EN) and design/HeroMinimalAR.dc.html (AR).
import { links } from '~/content/site'

const { t } = useI18n()
</script>

<template>
  <!-- No id="top" here: the header carries it (target of "Back to top"). -->
  <section class="wrap pb-[72px] pt-14 sm:pb-[104px] sm:pt-24">
    <!-- Label + title, framed by thin grid lines in the background -->
    <div class="relative isolate">
      <div aria-hidden="true" class="pointer-events-none absolute -inset-x-3 -inset-y-6 -z-10 sm:-inset-x-8 sm:-inset-y-9">
        <!-- horizontal lines: full screen width (clipped by the layout) -->
        <span class="absolute -inset-x-[100vw] top-0 h-px bg-line" />
        <span class="absolute -inset-x-[100vw] bottom-0 h-px bg-line" />
        <!-- vertical lines: from the top of the hero, fading out below the title -->
        <span
          class="absolute -bottom-16 -top-8 start-0 w-px bg-gradient-to-b from-line via-line to-transparent sm:-top-[60px]"
        />
        <span
          class="absolute -bottom-16 -top-8 end-0 w-px bg-gradient-to-b from-line via-line to-transparent sm:-top-[60px]"
        />
      </div>

      <SectionLabel>{{ t('home.hero.label') }}</SectionLabel>

      <h1
        class="mt-[22px] max-w-[980px] font-serif text-[clamp(44px,6.4vw,92px)] font-normal leading-[1.04] tracking-[-0.025em] rtl:text-[clamp(36px,5vw,70px)] rtl:font-semibold rtl:leading-[1.35] rtl:tracking-normal"
      >
        {{ t('home.hero.titleBefore')
        }}<em class="text-gradient-copper pe-[0.06em] italic rtl:pe-0 rtl:font-bold rtl:not-italic">{{ t('home.hero.titleEm') }}</em
        ><span
          aria-hidden="true"
          class="ms-1 inline-block h-[0.8em] w-[3px] animate-blink bg-copper align-[-0.04em] rtl:ms-2"
        />
      </h1>
    </div>

    <!-- From 1024px up: photo + text and buttons always share one row (text shrinks instead of wrapping). -->
    <div class="mt-12 flex flex-col gap-8 sm:mt-[76px] lg:flex-row lg:items-center lg:justify-between">
      <div class="flex min-w-0 max-w-[700px] items-center gap-4 lg:flex-1 rtl:max-w-[540px]">
        <AppAvatar :size="60" eager />
        <p class="max-w-[610px] text-[16px] text-muted rtl:max-w-[440px] rtl:text-[17px]">{{ t('home.hero.intro') }}</p>
      </div>

      <!-- Buttons stack full-width on mobile -->
      <div class="flex w-full flex-none flex-col items-stretch gap-x-6 gap-y-3 sm:w-auto sm:flex-row sm:items-center">
        <a
          href="#work"
          class="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-navy bg-gradient-navy px-7 font-semibold text-cream hover:text-cream"
        >
          {{ t('home.hero.viewWork') }}
          <span aria-hidden="true" class="inline-block text-copper-light rtl:-scale-x-100">→</span>
        </a>
        <!-- CV: the design has `download`; the owner chose to open the PDF in a new tab instead. Same English PDF on /ar. -->
        <a
          :href="links.cv"
          target="_blank"
          rel="noopener"
          :aria-label="t('home.hero.downloadCvLabel')"
          class="inline-flex min-h-[52px] items-center justify-center gap-2 self-center border-b border-underline font-semibold text-navy outline-none hover:text-navy focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper sm:self-auto"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B0622C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </svg>
          {{ t('home.hero.downloadCv') }}
        </a>
      </div>
    </div>

    <div
      class="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-[22px] font-mono text-[13px] text-muted rtl:font-ar-body rtl:text-[14px]"
    >
      <span dir="ltr" class="font-mono text-[13px]">{{ t('home.hero.stack') }}</span>
      <span class="inline-flex items-center gap-2">
        <span aria-hidden="true" class="size-[7px] rounded-full bg-success" />
        {{ t('home.hero.status') }}
      </span>
    </div>
  </section>
</template>
