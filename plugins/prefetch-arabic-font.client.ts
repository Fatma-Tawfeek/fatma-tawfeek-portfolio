// Warm the cache with Kufam (Arabic headings) on English pages, so switching to Arabic shows it right away.
//
// Kufam uses font-display: optional (nuxt.config.ts): the browser uses it only if it's ready ~100 ms after the first
// paint, otherwise the fallback for that page view (no late swap, no layout shift). The language switch loads the
// Arabic page fresh, and its preload alone rarely beats that deadline on a first visit, so the first Arabic page
// showed the fallback font. Loading the file here, once the English page is idle, puts it in the HTTP cache first.
//
// - Only the Arabic-subset file (~44 KB, one variable font for every weight): the 'ع' sample picks it by unicode-range.
// - After the page is ready and idle (onNuxtReady), so it never competes with the English page's own loading.
// - Skipped when the visitor asked to save data.
export default defineNuxtPlugin(() => {
  // English pages only: Arabic pages preload Kufam themselves (routeRules in nuxt.config.ts)
  if (useRoute().path === '/ar' || useRoute().path.startsWith('/ar/')) return

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return

  onNuxtReady(() => {
    document.fonts?.load('600 1em Kufam', 'ع').catch(() => {})
  })
})
