<script setup lang="ts">
// Navy services band from design/MinimalNavy.dc.html.
// As in the design, the row moves with page scroll: translateX(-120px - scrollY * 0.45).
// In RTL it moves the other way. Static when the user prefers reduced motion.
const { t, tm, rt, locale } = useI18n()

const items = computed(() => (tm('home.marquee.items') as unknown[]).map((m) => rt(m as never)))
const isAr = computed(() => locale.value === 'ar')

const offset = ref(-120)
let frame = 0
const update = () => {
  frame = 0
  offset.value = -120 - window.scrollY * 0.45
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <section
    :aria-label="t('home.marquee.label')"
    class="overflow-hidden border-y border-copper-gold/45 bg-navy bg-gradient-navy rtl:bg-[linear-gradient(225deg,#2A4290_0%,#1B2B5E_52%,#121D45_100%)]"
  >
    <div
      class="flex w-max items-center gap-8 py-5 font-serif text-[18px] italic text-cream will-change-transform sm:text-[clamp(22px,2.2vw,30px)] rtl:font-ar-heading rtl:font-medium rtl:not-italic rtl:sm:text-[clamp(20px,2vw,28px)]"
      :style="{ transform: `translateX(${isAr ? -offset : offset}px)` }"
    >
      <!-- 4 copies so the band never runs out while scrolling; only the first is read by screen readers -->
      <template v-for="copy in 4" :key="copy">
        <template v-for="item in items" :key="`${copy}-${item}`">
          <span :aria-hidden="copy > 1 ? 'true' : undefined">{{ item }}</span>
          <span aria-hidden="true" class="text-copper-gold">✦</span>
        </template>
      </template>
    </div>
  </section>
</template>
