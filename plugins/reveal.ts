// `v-reveal`: gentle fade-up when an element scrolls into view (once). `v-reveal="i"` staggers items in a list.
//
// - The content is always in the HTML: elements are only hidden after a tiny inline script (see `reveal-js` below)
//   marks the page, so without JavaScript (and for crawlers) everything stays visible.
// - Only opacity/transform change, so nothing else on the page moves (no layout shift).
// - prefers-reduced-motion: no animation at all (CSS in assets/css/main.css).
// - Not used on the hero: it's the first thing on screen and the largest element Google measures (LCP).
import type { Directive } from 'vue'

const STAGGER_MS = 80
const MAX_STAGGER = 5

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  if (import.meta.client) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-revealed')
          observer!.unobserve(entry.target)
        }
      },
      // Start a little before the element reaches the bottom of the screen
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    // Tell the inline fallback timer the observer is running
    ;(window as Window & { __revealReady?: boolean }).__revealReady = true
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: () => ({ 'data-reveal': '' }),
    mounted(el, { value }) {
      el.setAttribute('data-reveal', '')
      if (typeof value === 'number' && value > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(value, MAX_STAGGER) * STAGGER_MS}ms`)
      }
      observer?.observe(el)
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
