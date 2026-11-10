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
      <!-- 120px file: sharp up to 2× screens at the 60px size -->
      <source srcset="/images/fatma-120.webp" type="image/webp" />
      <img
        src="/images/fatma-120.jpg"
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
