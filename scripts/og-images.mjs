#!/usr/bin/env node
// Link preview images (Open Graph, 1200×630) for every page in English and Arabic.
//
//   npm run og            → public/og/<en|ar>/<page>.jpg
//
// Text comes from the site's own content files (hero, service titles, i18n), so re-run this after changing
// a page title. Rendered with Playwright (real browser) so Arabic shaping and RTL are correct.
// Pages use them through composables/usePageSeo.ts.
import { mkdirSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

// Node 22.18+ strips TypeScript types, so the content files can be imported as they are.
import en from '../i18n/locales/en.ts'
import ar from '../i18n/locales/ar.ts'
import customShopifyThemes from '../content/services/custom-shopify-themes.ts'
import arabicRtlShopifyStores from '../content/services/arabic-rtl-shopify-stores.ts'
import shopifySpeedOptimization from '../content/services/shopify-speed-optimization.ts'
import conversionFocusedUx from '../content/services/conversion-focused-ux.ts'
import vueNuxtDevelopment from '../content/services/vue-nuxt-development.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(root, 'public/og')
const W = 1200
const H = 630

const services = {
  'custom-shopify-themes': customShopifyThemes,
  'arabic-rtl-shopify-stores': arabicRtlShopifyStores,
  'shopify-speed-optimization': shopifySpeedOptimization,
  'conversion-focused-ux': conversionFocusedUx,
  'vue-nuxt-development': vueNuxtDevelopment,
}

/** One card per page key (same keys as content/seo/*.ts). */
function cards(lang) {
  const t = lang === 'ar' ? ar : en
  const list = {
    home: { label: t.home.hero.label, before: t.home.hero.titleBefore, em: t.home.hero.titleEm },
    projects: { label: t.projects.breadcrumbCurrent, before: t.projects.title, em: '', sub: t.projects.intro },
    privacy: { label: t.privacy.breadcrumb, before: t.privacy.title, em: '' },
  }
  for (const [slug, entry] of Object.entries(services)) {
    const s = entry[lang] ?? entry.en
    list[slug] = { label: s.breadcrumb, before: s.title.before, em: s.title.em }
  }
  return list
}

const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function html(card, lang) {
  const rtl = lang === 'ar'
  const name = rtl ? ar.site.name : en.site.name
  const footer = rtl ? 'مطوّرة شوبيفاي وVue/Nuxt · أعمل عن بُعد مع عملاء حول العالم' : 'Shopify & Vue/Nuxt developer · Working remotely with clients worldwide'
  const long = (card.before + card.em).length
  // Headline size: long titles get smaller so they always fit in 3 lines
  const size = rtl ? (long > 60 ? 62 : 72) : long > 70 ? 64 : long > 45 ? 72 : 84
  return `<!DOCTYPE html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Plus+Jakarta+Sans:wght@500;600&family=JetBrains+Mono:wght@400&family=Kufam:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@500&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0 }
  body { width: ${W}px; height: ${H}px; overflow: hidden; background: #FCFAF6; color: #1B2B5E;
         font-family: ${rtl ? "'IBM Plex Sans Arabic'" : "'Plus Jakarta Sans'"}, sans-serif; position: relative }
  /* grid lines, like the hero */
  .h, .v { position: absolute; background: #EEE6DA }
  .h { left: 0; right: 0; height: 1px } .v { top: 0; bottom: 0; width: 1px }
  .page { position: absolute; inset: 0; padding: 56px 80px 0; display: flex; flex-direction: column }
  .brand { display: flex; align-items: center; gap: 16px; font-family: ${rtl ? 'Kufam' : "'Playfair Display'"}; font-weight: ${rtl ? 600 : 500}; font-size: 28px }
  .logo { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg,#2A4290 0%,#1B2B5E 55%,#121D45 100%);
          box-shadow: 0 0 0 3px #FCFAF6, 0 0 0 5px #B0622C, 0 10px 22px -10px rgba(27,43,94,.55) }
  .logo span { font-family: 'Playfair Display'; font-style: italic; font-weight: 500; font-size: 23px; letter-spacing: -.02em; padding-inline-end: 1px;
               background: linear-gradient(120deg,#E8AA7A 0%,#F4C9A4 45%,#D98C57 100%); -webkit-background-clip: text; color: transparent }
  .dot { color: #B0622C }
  .label { margin-top: 74px; display: flex; gap: .6em; color: #A85A26;
           font: ${rtl ? "500 22px 'IBM Plex Sans Arabic'" : "400 20px 'JetBrains Mono'"} }
  .label b { font: 400 20px 'JetBrains Mono' }
  h1 { margin-top: 18px; max-width: 1040px; font-size: ${size}px;
       font-family: ${rtl ? 'Kufam' : "'Playfair Display'"}; font-weight: ${rtl ? 600 : 400};
       line-height: ${rtl ? 1.35 : 1.08}; letter-spacing: ${rtl ? 0 : '-0.02em'} }
  em { font-style: ${rtl ? 'normal' : 'italic'}; font-weight: ${rtl ? 700 : 400}; padding-inline-end: ${rtl ? 0 : '.06em'};
       background: linear-gradient(100deg,#8E4A1E 0%,#B0622C 38%,#D98C57 60%,#B0622C 80%,#A85A26 100%); -webkit-background-clip: text; color: transparent }
  .sub { margin-top: 18px; max-width: 900px; font-size: 26px; color: #4A5272; line-height: 1.5 }
  .foot { position: absolute; left: 0; right: 0; bottom: 0; height: 84px; padding: 0 80px; display: flex; align-items: center;
          justify-content: space-between; color: #fff; font-size: ${rtl ? 21 : 20}px; font-weight: 500;
          background: linear-gradient(135deg,#2A4290 0%,#1B2B5E 52%,#121D45 100%) }
  .foot .wa { color: #F4B48A; font: 400 18px 'JetBrains Mono'; direction: ltr }
</style></head><body>
  <div class="h" style="top:148px"></div>
  <div class="v" style="inset-inline-start:56px"></div>
  <div class="v" style="inset-inline-end:56px"></div>
  <div class="page">
    <div class="brand"><div class="logo" dir="ltr"><span>FT</span></div><span>${esc(name)}<span class="dot">.</span></span></div>
    <p class="label"><b dir="ltr">//</b><span>${esc(card.label)}</span></p>
    <h1>${esc(card.before)}${card.em ? `<em>${esc(card.em)}</em>` : ''}</h1>
    ${card.sub ? `<p class="sub">${esc(card.sub)}</p>` : ''}
  </div>
  <div class="foot"><span>${esc(footer)}</span><span class="wa">wa.me/201017387318</span></div>
</body></html>`
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
const report = []
for (const lang of ['en', 'ar']) {
  mkdirSync(join(OUT, lang), { recursive: true })
  for (const [key, card] of Object.entries(cards(lang))) {
    await page.setContent(html(card, lang), { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    // Check the headline fits above the footer band
    const bottom = await page.evaluate(() => (document.querySelector('.sub') ?? document.querySelector('h1')).getBoundingClientRect().bottom)
    const png = await page.screenshot({ type: 'png' })
    const jpg = await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer()
    const file = join(OUT, lang, `${key}.jpg`)
    await writeFile(file, jpg)
    report.push({ lang, key, kb: Math.round(jpg.length / 1000), fits: bottom < H - 84 - 20 ? 'yes' : `NO (${Math.round(bottom)}px)` })
  }
}
await browser.close()
console.table(report)
