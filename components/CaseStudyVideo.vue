<script setup lang="ts">
// Case study demo video, shown like a GIF: muted, looping, no native controls, same frame as the cover image.
// - Plays only while it is on screen (IntersectionObserver), pauses when it scrolls out (saves battery).
// - No `autoplay` attribute in the static HTML: the browser would start it before we can check
//   prefers-reduced-motion. Script starts it instead; with reduced motion it stays on the poster until the play
//   button is pressed.
// - A small play/pause button for everyone (WCAG 2.2.2: moving content longer than 5 s must be pausable).
// Files: <src>.webm (first) and <src>.mp4, plus a poster image of the same size.
import type { CaseStudyVideo } from '~/content/case-studies/types'

const props = defineProps<{ video: CaseStudyVideo }>()
const { t } = useI18n()

const el = ref<HTMLVideoElement | null>(null)
const mounted = ref(false)
const playing = ref(false)
// false when the visitor paused it, or prefers reduced motion and hasn't pressed play
let wantsPlay = false
let inView = false
let observer: IntersectionObserver | undefined

function sync() {
  const v = el.value
  if (!v) return
  if (wantsPlay && inView) v.play().catch(() => {})
  else v.pause()
}

function toggle() {
  wantsPlay = !playing.value
  // Pressing play means "play now", even if only part of the video is on screen
  if (wantsPlay) inView = true
  sync()
}

onMounted(() => {
  const v = el.value
  if (!v) return
  v.muted = true // property as well as attribute: some browsers only allow muted playback by script this way
  mounted.value = true
  wantsPlay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(
    ([entry]) => {
      inView = !!entry?.isIntersecting
      sync()
    },
    { threshold: 0.25 },
  )
  observer.observe(v)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="relative overflow-hidden rounded-[14px] border border-line bg-sand">
    <video
      ref="el"
      muted
      loop
      playsinline
      preload="metadata"
      :poster="props.video.poster"
      :aria-label="props.video.label"
      :width="props.video.width"
      :height="props.video.height"
      class="block h-auto w-full"
      @play="playing = true"
      @pause="playing = false"
    >
      <source :src="`${props.video.src}.webm`" type="video/webm" />
      <source :src="`${props.video.src}.mp4`" type="video/mp4" />
    </video>

    <!-- Shown once the script runs (without it the button couldn't do anything) -->
    <button
      v-if="mounted"
      type="button"
      :aria-label="playing ? t('caseStudy.pauseVideo') : t('caseStudy.playVideo')"
      class="absolute bottom-4 end-4 flex size-11 items-center justify-center rounded-full border border-line bg-white/90 text-navy shadow-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
      @click="toggle"
    >
      <svg v-if="playing" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        <rect x="2.5" y="1.5" width="3" height="11" rx="1" />
        <rect x="8.5" y="1.5" width="3" height="11" rx="1" />
      </svg>
      <!-- Play triangle points right in both languages (media convention) -->
      <svg v-else aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
        <path d="M3.5 1.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L4.7 1.1a.8.8 0 0 0-1.2.7Z" />
      </svg>
    </button>
  </div>
</template>
