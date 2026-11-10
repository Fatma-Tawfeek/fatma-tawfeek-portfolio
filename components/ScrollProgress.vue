<script setup lang="ts">
// 2px copper reading-progress bar from design/MinimalNavy.dc.html.
// Uses scaleX instead of width (no layout work); fills from the start edge (right in RTL).
const progress = ref(0)
let frame = 0

const update = () => {
  frame = 0
  const el = document.documentElement
  const max = Math.max(1, el.scrollHeight - window.innerHeight)
  progress.value = Math.min(1, Math.max(0, window.scrollY / max))
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
    <div
      class="h-full origin-left bg-gradient-progress transition-transform duration-[80ms] ease-linear rtl:origin-right"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>
