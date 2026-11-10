<script setup lang="ts">
// Round avatar with copper ring (hero: 60px on cream; contact: 44px on sand).
withDefaults(defineProps<{ size?: number; onSand?: boolean; eager?: boolean }>(), {
  size: 60,
  onSand: false,
  eager: false,
})
const { t } = useI18n()
</script>

<template>
  <span
    class="relative flex-none overflow-hidden rounded-full bg-avatar-bg"
    :class="onSand ? 'shadow-avatar-sand' : 'shadow-avatar'"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <picture>
      <source srcset="/images/fatma.webp" type="image/webp" />
      <img
        src="/images/fatma.jpg"
        :alt="t('site.name')"
        :width="size"
        :height="size"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
        class="block size-full object-cover"
      />
    </picture>
  </span>
</template>
