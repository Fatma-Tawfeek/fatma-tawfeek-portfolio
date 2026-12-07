<script setup lang="ts">
// 1600×1000 image as <picture>: WebP first, JPG fallback, each in 800w + 1600w.
// Files: <src>.webp/.jpg and <src>-800.webp/.jpg (src has no extension).
const props = withDefaults(
  defineProps<{ src: string; alt: string; sizes: string; eager?: boolean; width?: number; height?: number }>(),
  { eager: false, width: 1600, height: 1000 },
)
const srcset = (ext: 'webp' | 'jpg') => `${props.src}-800.${ext} 800w, ${props.src}.${ext} 1600w`
</script>

<template>
  <picture>
    <source :srcset="srcset('webp')" :sizes="sizes" type="image/webp" />
    <img
      :src="`${src}.jpg`"
      :srcset="srcset('jpg')"
      :sizes="sizes"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      class="block h-auto w-full"
    />
  </picture>
</template>
