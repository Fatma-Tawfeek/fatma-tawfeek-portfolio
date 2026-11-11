<script setup lang="ts">
// 2px copper page-loading bar (same look as the design's scroll-progress bar in design/MinimalNavy.dc.html).
// Shows only when moving to another page takes longer than 200ms; fills from the start edge (right in RTL).
const { progress, isLoading } = useLoadingIndicator({ throttle: 200, duration: 2000 })
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 transition-opacity duration-300"
    :class="isLoading ? 'opacity-100' : 'opacity-0'"
  >
    <div
      class="h-full origin-left bg-gradient-progress transition-transform duration-100 ease-linear motion-reduce:transition-none rtl:origin-right"
      :style="{ transform: `scaleX(${progress / 100})` }"
    />
  </div>
</template>
