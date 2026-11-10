<script setup lang="ts">
// Floating WhatsApp button from design/MinimalNavy.dc.html.
// Bottom-right in LTR, bottom-left in RTL (logical `end-6`).
import { links } from '~/content/site'

const { t } = useI18n()
</script>

<template>
  <a
    :href="links.whatsapp"
    :aria-label="t('whatsapp.label')"
    class="fixed bottom-6 end-6 z-[70] flex items-center gap-2.5 rounded-full border border-line bg-white p-1.5 text-[14px] font-semibold text-navy shadow-float hover:text-navy sm:pe-[18px]"
  >
    <span class="flex size-12 items-center justify-center rounded-full bg-copper bg-gradient-copper">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
        <path d="M9 9.5c.3 2 1.7 3.6 3.6 4.4l1.2-1.1 1.7.8-.3 1.4c-3.3 0-6.5-3-6.7-6.3l1.4-.4.8 1.7Z" />
      </svg>
    </span>
    <!-- Label hidden on mobile so the button doesn't cover content; aria-label keeps it accessible. -->
    <span class="hidden sm:inline">{{ t('whatsapp.label') }}</span>
  </a>
</template>
