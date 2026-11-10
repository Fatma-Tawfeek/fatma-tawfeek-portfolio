#!/usr/bin/env node
// Project screenshots → public/images/projects/<slug>.webp + .jpg (1600×1000, framed like the design).
//
//   npm run screenshots                  # every project with a source image or a `live` URL
//   npm run screenshots -- envi-comm     # only these slugs
//   npm run screenshots -- --live        # ignore source images, capture the live sites
//
// Steps per project:
//   1. Source image: scripts/screenshot-sources/<slug>.png|jpg (your own screenshot, top of the page) is used
//      if it exists. Otherwise Playwright (Chromium) opens the live URL at 1440×900, deviceScaleFactor 2, waits
//      for fonts and images, hides cookie banners / chat widgets / popups (declines, never accepts), and
//      captures the top of the page.
//   2. sharp puts it in a simple browser frame (light #FCFAF6 bar, 3 dots #E2D6C6, 14px corners, 1px #EEE6DA
//      border) on #F8F4EE with a soft navy shadow, and exports WebP + JPG, each under 150 KB.
//      The window is always full width; wide screenshots are shown whole, taller ones are cropped from the
//      bottom to the same maximum height (2:1), so every card looks consistent.
// Then set `image: true` on the project in content/projects.ts.
//
// Requires: npm i -D playwright sharp && npx playwright install chromium (Node 22.18+ for the .ts import).

import { existsSync, mkdirSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { projects } from '../content/projects.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = join(root, 'public/images/projects')
const SOURCE_DIR = join(root, 'scripts/screenshot-sources')
const MAX_BYTES = 150_000 // "under 150 KB"
const SMALL_W = 800 // second, smaller size for srcset
// Background style: --bg=grid (default) | cream | royal | lattice | sunset | damask | damaskLight (see BACKGROUNDS below)
const BG = process.argv.find((a) => a.startsWith('--bg='))?.split('=')[1] ?? 'grid'

// ---- Frame geometry (final image 1600×1000, 16:10) ----
const W = 1600
const H = 1000
const C = { bg: '#F8F4EE', bar: '#FCFAF6', dot: '#E2D6C6', border: '#EEE6DA', navy: '#1B2B5E' }
const FRAME_W = 1320 // leaves room around the window for the grid lines
const FX = (W - FRAME_W) / 2
const BAR_H = 40
const MAX_SHOT_H = FRAME_W / 2 // 720: taller screenshots are cropped from the bottom
const R = 14

// ---------------------------------------------------------------- capture
async function capture(browser, url) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce', // fewer half-finished entrance animations
    locale: 'en-US',
  })
  const page = await context.newPage()
  try {
    const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45_000 })
    if (!res || res.status() >= 400) throw new Error(`HTTP ${res?.status() ?? 'no response'}`)
    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {})

    // Trigger lazy images near the top, then come back up
    await page.mouse.wheel(0, 600)
    await page.waitForTimeout(400)
    await page.evaluate(() => window.scrollTo(0, 0))

    await dismissPopups(page)

    // Fonts + images in the first screen
    await page.evaluate(async () => {
      await document.fonts.ready
      const imgs = [...document.images].filter((i) => i.getBoundingClientRect().top < window.innerHeight)
      await Promise.all(
        imgs.map((i) => (i.complete ? i.decode().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r }))),
      )
    })
    await page.waitForTimeout(1500)
    await dismissPopups(page) // late popups
    return await page.screenshot({ type: 'png', fullPage: false, animations: 'disabled' })
  } finally {
    await context.close()
  }
}

async function dismissPopups(page) {
  // Prefer the privacy-preserving choice; never click "accept".
  for (const name of [/reject all/i, /decline/i, /only necessary|necessary only|essential only/i, /no,? thanks/i, /^close$/i, /dismiss/i, /رفض/, /إغلاق/]) {
    const btn = page.getByRole('button', { name }).first()
    if (await btn.isVisible({ timeout: 200 }).catch(() => false)) await btn.click({ timeout: 1000 }).catch(() => {})
  }
  await page.keyboard.press('Escape').catch(() => {})
  await page
    .addStyleTag({
      content: `
        [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [id*="gdpr" i], [class*="gdpr" i],
        [id*="tawk" i], [class*="tawk" i], [id*="crisp" i], [class*="intercom" i], [id*="hubspot-messages" i],
        [class*="whatsapp" i][class*="float" i], [class*="wa-float" i], [class*="joinchat" i], [id*="joinchat" i],
        [class*="back-to-top" i], [id*="back-to-top" i], [class*="scroll-top" i], [id*="scroll-top" i],
        [class*="preloader" i], [id*="preloader" i], [class*="loader-wrap" i],
        iframe[src*="chat" i], iframe[title*="chat" i] { display: none !important; }
        [data-aos] { opacity: 1 !important; transform: none !important; }
        html, body { overflow: auto !important; }`,
    })
    .catch(() => {})
  // Remove big fixed overlays (modals, newsletter popups) — but keep headers/navs.
  await page
    .evaluate(() => {
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el)
        if (cs.position !== 'fixed') continue
        if (el.closest('header, nav')) continue
        const r = el.getBoundingClientRect()
        if (r.width * r.height > window.innerWidth * window.innerHeight * 0.25) el.style.setProperty('display', 'none', 'important')
      }
    })
    .catch(() => {})
}

// ---------------------------------------------------------------- frame + export
/** Small number from the slug, so each project gets its own (stable) variation of the background. */
function seed(slug) {
  let h = 0
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h
}

/** ✦ sparkle (same motif as the home marquee) */
const sparkle = (x, y, r, fill, opacity) =>
  `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${fill}" opacity="${opacity}"/>`

// ---------------------------------------------------------------- backgrounds
// Pick one with --bg=<name>. Each returns the SVG for the area around the browser window,
// plus the shadow under the window. Mirrored/shifted per project (from the slug) so cards differ a little.
const variation = (slug) => {
  const n = seed(slug)
  const flip = n % 2 === 1
  const dx = (n % 7) * 18 - 54
  return { flip, dx, X: (x) => (flip ? W - x : x) }
}
const navyDefs = `
  <linearGradient id="navy" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2A4290"/><stop offset="0.52" stop-color="#1B2B5E"/><stop offset="1" stop-color="#121D45"/>
  </linearGradient>`
const glow = (id, x, y, r, color, opacity) => `
  <radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient>`

// Damask ornament (original drawing): left half, mirrored for symmetry. Centred on (0,0), ~170×210.
const DAMASK_HALF = `
  <path d="M0 95 C-30 80 -52 55 -48 25 C-44 -3 -18 -17 0 -45" fill="none" stroke-width="3.2"/>
  <path d="M0 80 C-24 67 -38 47 -35 25 C-32 3 -14 -7 0 -25" fill="none" stroke-width="2"/>
  <path d="M0 88 C-27 73 -45 51 -42 25 C-39 0 -16 -12 0 -35" fill="none" stroke-width="3.6" stroke-dasharray="0 7.5" stroke-linecap="round"/>
  <path d="M0 64 C-16 56 -26 40 -20 18 C-14 30 -6 46 0 64Z"/>
  <path d="M0 64 C-6 46 -8 28 0 6 C2 30 2 46 0 64Z"/>
  <path d="M-3 66 C-22 64 -30 52 -28 40 C-20 50 -12 58 -3 66Z"/>
  <path d="M-46 52 C-74 54 -88 32 -76 14 C-66 0 -48 6 -52 20 C-55 30 -66 28 -65 21" fill="none" stroke-width="4" stroke-linecap="round"/>
  <circle cx="-65" cy="21" r="3.4"/>
  <path d="M-50 60 C-70 74 -78 92 -70 104 C-64 92 -56 80 -40 72Z"/>
  <path d="M-24 -26 C-46 -36 -58 -56 -48 -70 C-38 -82 -24 -72 -30 -62 C-34 -56 -42 -60 -40 -64" fill="none" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="-40" cy="-64" r="3"/>
  <path d="M-8 -50 C-20 -58 -22 -72 -12 -82 C-10 -70 -6 -62 -1 -52Z"/>
  <path d="M0 -48 C-4 -60 -4 -72 0 -86 C1 -72 1 -60 0 -48Z"/>
  <path d="M-4 96 C-18 108 -36 112 -50 104 C-36 102 -22 98 -10 90Z"/>`
const damaskMotif = (fill, sw = 1) => `
  <g fill="${fill}" stroke="${fill}" stroke-width="${sw}">
    ${DAMASK_HALF}<g transform="scale(-1 1)">${DAMASK_HALF}</g>
    <circle cx="0" cy="-92" r="4.5"/><path d="M0 96 L0 112" fill="none" stroke-width="2.4"/>
    <path d="M0 112 L6 120 L0 128 L-6 120Z"/>
  </g>`

const BACKGROUNDS = {
  /**
   * Grid (default): plain cream with thin lines framing the browser window — the same motif as the
   * lines behind the home hero title. Lines are 3px here because the image is shown at ~1/3 size on cards.
   */
  grid(slug, box) {
    const gap = 50 // distance between the window edge and its frame lines
    const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#E6DCCD" stroke-width="3"/>`
    const top = box.y - gap
    const bottom = box.y + box.h + gap
    const left = box.x - gap
    const right = box.x + box.w + gap
    return {
      shadow: { color: '#1B2B5E', opacity: 0.18 },
      svg: `
      <rect width="${W}" height="${H}" fill="#FAF7F2"/>
      ${line(0, top, W, top)}${line(0, bottom, W, bottom)}
      ${line(left, 0, left, H)}${line(right, 0, right, H)}`,
    }
  },

  /** Damask royal: gold ornaments on deep navy, half-drop repeat, darker behind the window. */
  damask(slug) {
    const { dx, X } = variation(slug)
    const TW = 200, TH = 236
    const m = damaskMotif('#D4A574')
    return {
      shadow: { color: '#050A1C', opacity: 0.6 },
      svg: `
      <defs>${navyDefs}
        <pattern id="dmk" width="${TW}" height="${TH}" patternUnits="userSpaceOnUse" patternTransform="translate(${dx} 0) scale(0.9)">
          <g transform="translate(${TW / 2} ${TH / 2})">${m}</g>
          ${[[0, 0], [TW, 0], [0, TH], [TW, TH]].map(([x, y]) => `<g transform="translate(${x} ${y})">${m}</g>`).join('')}
        </pattern>
        <radialGradient id="vig" cx="0.5" cy="0.56" r="0.62"><stop offset="0.45" stop-color="#0B1433" stop-opacity="0.55"/><stop offset="1" stop-color="#0B1433" stop-opacity="0"/></radialGradient>
        ${glow('gCu', X(1500), 40, 560, '#E29A62', 0.35)}
      </defs>
      <rect width="${W}" height="${H}" fill="url(#navy)"/>
      <rect width="${W}" height="${H}" fill="url(#dmk)" opacity="0.62"/>
      <rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" fill="url(#gCu)"/>`,
    }
  },

  /** Damask light: polished copper ornaments (high-contrast metallic gradient + emboss) on cream, softened by a light cream veil. */
  damaskLight(slug) {
    const { dx, flip } = variation(slug)
    const TW = 200, TH = 236
    const m = damaskMotif('#FFFFFF') // drawn white, used as a mask for the metallic copper fill
    const lattice = `<path d="M${TW / 2} 0 L${TW} ${TH / 2} L${TW / 2} ${TH} L0 ${TH / 2}Z" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2.2" stroke-dasharray="0 9" stroke-linecap="round"/>`
    return {
      shadow: { color: '#1B2B5E', opacity: 0.26 },
      svg: `
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAF5ED"/><stop offset="1" stop-color="#F1E7D9"/></linearGradient>
        <linearGradient id="metal" x1="${flip ? 1 : 0}" y1="0" x2="${flip ? 0 : 1}" y2="1">
          <stop offset="0" stop-color="#8E4A1E"/><stop offset="0.1" stop-color="#C47A45"/>
          <stop offset="0.18" stop-color="#FFF1DE"/><stop offset="0.24" stop-color="#E29A62"/>
          <stop offset="0.36" stop-color="#9A5224"/><stop offset="0.48" stop-color="#D98C57"/>
          <stop offset="0.56" stop-color="#FFF4E6"/><stop offset="0.63" stop-color="#E8A672"/>
          <stop offset="0.76" stop-color="#A85A26"/><stop offset="0.88" stop-color="#E9B07F"/>
          <stop offset="0.94" stop-color="#FFEBD3"/><stop offset="1" stop-color="#B0622C"/>
        </linearGradient>
        <pattern id="dmk" width="${TW}" height="${TH}" patternUnits="userSpaceOnUse" patternTransform="translate(${dx} 0) scale(0.9)">
          ${lattice}
          <g transform="translate(${TW / 2} ${TH / 2}) scale(0.78)">${m}</g>
          ${[[0, 0], [TW, 0], [0, TH], [TW, TH]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(0.78)">${m}</g>`).join('')}
        </pattern>
        <mask id="pm"><rect width="${W}" height="${H}" fill="url(#dmk)"/></mask>
        <filter id="emboss" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="0.9" flood-color="#6E3612" flood-opacity="0.55"/>
        </filter>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/>
      <g filter="url(#emboss)"><rect width="${W}" height="${H}" fill="url(#metal)" mask="url(#pm)"/></g>
      <!-- light cream veil: the whole background a little transparent -->
      <rect width="${W}" height="${H}" fill="#FCFAF6" opacity="0.26"/>`,
    }
  },
  /** Light: cream → sand, soft copper + royal glows, navy dot grid, thin rings. */
  cream(slug) {
    const { dx, X } = variation(slug)
    const cu = { x: X(1460 + dx), y: 70 }
    const ro = { x: X(120 - dx), y: 960 }
    return {
      shadow: { color: '#1B2B5E', opacity: 0.2 },
      svg: `
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCFAF6"/><stop offset="1" stop-color="#F3EBDF"/></linearGradient>
        ${glow('gCu', cu.x, cu.y, 560, '#E29A62', 0.42)}${glow('gRo', ro.x, ro.y, 640, '#2A4290', 0.36)}
        <pattern id="dotgrid" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.5" fill="#1B2B5E" fill-opacity="0.16"/></pattern>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#dotgrid)"/>
      <rect width="${W}" height="${H}" fill="url(#gRo)"/><rect width="${W}" height="${H}" fill="url(#gCu)"/>
      <circle cx="${cu.x}" cy="${cu.y}" r="250" fill="none" stroke="#B0622C" stroke-opacity="0.6" stroke-width="2"/>
      <circle cx="${cu.x}" cy="${cu.y}" r="330" fill="none" stroke="#B0622C" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="2 11" stroke-linecap="round"/>
      ${sparkle(X(1190 + dx), 58, 15, '#D4A574', 0.9)}${sparkle(X(1250 + dx), 104, 8, '#B0622C', 0.7)}${sparkle(X(330 - dx), 66, 7, '#D4A574', 0.75)}`,
    }
  },

  /** Royal: deep navy → royal blue, warm copper glow, gold art-deco arcs, gold dot grid, ✦ sparkles. */
  royal(slug) {
    const { dx, X } = variation(slug)
    const cu = { x: X(1480 + dx), y: 40 }
    const fan = { x: X(110 - dx), y: 1010 }
    const arcs = [150, 210, 270, 330, 390, 450]
      .map((r, i) => `<circle cx="${fan.x}" cy="${fan.y}" r="${r}" fill="none" stroke="#D4A574" stroke-opacity="${0.5 - i * 0.06}" stroke-width="${i % 2 ? 1.2 : 2}"/>`)
      .join('')
    const rays = Array.from({ length: 9 }, (_, i) => {
      const a = (-90 + i * 11.25) * (Math.PI / 180) * (X(1) === 1 ? 1 : -1)
      const x2 = fan.x + Math.cos(a) * 470 * (X(1) === 1 ? 1 : -1) * -1
      const y2 = fan.y + Math.sin(a) * 470
      return `<line x1="${fan.x}" y1="${fan.y}" x2="${x2}" y2="${y2}" stroke="#D4A574" stroke-opacity="0.16" stroke-width="1"/>`
    }).join('')
    return {
      shadow: { color: '#060B1F', opacity: 0.55 },
      svg: `
      <defs>${navyDefs}
        ${glow('gCu', cu.x, cu.y, 620, '#E29A62', 0.55)}${glow('gRo', X(800), 1000, 700, '#3B5BC4', 0.45)}
        <pattern id="gold" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#E8C49A" fill-opacity="0.18"/></pattern>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#navy)"/><rect width="${W}" height="${H}" fill="url(#gRo)"/>
      <rect width="${W}" height="${H}" fill="url(#gold)"/><rect width="${W}" height="${H}" fill="url(#gCu)"/>
      ${rays}${arcs}
      <circle cx="${cu.x}" cy="${cu.y}" r="260" fill="none" stroke="#E8AA7A" stroke-opacity="0.55" stroke-width="2"/>
      <circle cx="${cu.x}" cy="${cu.y}" r="340" fill="none" stroke="#E8AA7A" stroke-opacity="0.4" stroke-width="1.8" stroke-dasharray="2 11" stroke-linecap="round"/>
      ${sparkle(X(1170 + dx), 62, 17, '#F4C9A4', 0.95)}${sparkle(X(1240 + dx), 112, 9, '#E29A62', 0.85)}
      ${sparkle(X(320 - dx), 60, 9, '#F4C9A4', 0.8)}${sparkle(X(1530), 640, 11, '#D4A574', 0.7)}`,
    }
  },

  /** Lattice: deep navy with a fine gold eight-point-star lattice (Arabic geometric touch) and a copper glow. */
  lattice(slug) {
    const { dx, X } = variation(slug)
    const cu = { x: X(1440 + dx), y: 60 }
    const t = 84 // tile
    const c = t / 2
    const sq = 22
    return {
      shadow: { color: '#060B1F', opacity: 0.55 },
      svg: `
      <defs>${navyDefs}
        ${glow('gCu', cu.x, cu.y, 640, '#E29A62', 0.5)}${glow('gRo', X(150 - dx), 980, 620, '#3B5BC4', 0.5)}
        <pattern id="star" width="${t}" height="${t}" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#D4A574" stroke-opacity="0.32" stroke-width="1.2">
            <rect x="${c - sq}" y="${c - sq}" width="${sq * 2}" height="${sq * 2}"/>
            <rect x="${c - sq}" y="${c - sq}" width="${sq * 2}" height="${sq * 2}" transform="rotate(45 ${c} ${c})"/>
            <circle cx="${c}" cy="${c}" r="7"/>
            <path d="M0 0L${c - sq * 1.41} ${c - sq * 1.41}M${t} 0L${c + sq * 1.41} ${c - sq * 1.41}M0 ${t}L${c - sq * 1.41} ${c + sq * 1.41}M${t} ${t}L${c + sq * 1.41} ${c + sq * 1.41}"/>
          </g>
        </pattern>
        <radialGradient id="fade" cx="0.5" cy="0.55" r="0.75"><stop offset="0.35" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></radialGradient>
        <mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#navy)"/><rect width="${W}" height="${H}" fill="url(#gRo)"/>
      <rect width="${W}" height="${H}" fill="url(#star)" mask="url(#m)"/><rect width="${W}" height="${H}" fill="url(#gCu)"/>
      ${sparkle(X(1180 + dx), 64, 16, '#F4C9A4', 0.95)}${sparkle(X(1250 + dx), 112, 8, '#E29A62', 0.85)}${sparkle(X(330 - dx), 64, 8, '#F4C9A4', 0.8)}`,
    }
  },

  /** Sunset: rich copper → navy diagonal, fine cream diagonal lines, gold sparkles. */
  sunset(slug) {
    const { dx, flip, X } = variation(slug)
    return {
      shadow: { color: '#0B1230', opacity: 0.5 },
      svg: `
      <defs>
        <linearGradient id="sun" x1="${flip ? 1 : 0}" y1="0" x2="${flip ? 0 : 1}" y2="1">
          <stop offset="0" stop-color="#E29A62"/><stop offset="0.28" stop-color="#B0622C"/><stop offset="0.55" stop-color="#5A3A4E"/>
          <stop offset="0.8" stop-color="#1B2B5E"/><stop offset="1" stop-color="#121D45"/>
        </linearGradient>
        <pattern id="lines" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(${flip ? -35 : 35})">
          <line x1="0" y1="0" x2="0" y2="18" stroke="#FCFAF6" stroke-opacity="0.07" stroke-width="2"/>
        </pattern>
        ${glow('gLt', X(1450 + dx), 60, 520, '#F4C9A4', 0.45)}
      </defs>
      <rect width="${W}" height="${H}" fill="url(#sun)"/><rect width="${W}" height="${H}" fill="url(#lines)"/>
      <rect width="${W}" height="${H}" fill="url(#gLt)"/>
      <circle cx="${X(1450 + dx)}" cy="60" r="270" fill="none" stroke="#FCFAF6" stroke-opacity="0.35" stroke-width="1.8"/>
      ${sparkle(X(1170 + dx), 62, 17, '#FCFAF6', 0.9)}${sparkle(X(1240 + dx), 112, 9, '#F4C9A4', 0.9)}${sparkle(X(320 - dx), 62, 9, '#F4C9A4', 0.8)}`,
    }
  },
}

function svg(content) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${content}</svg>`)
}

async function frame(png, slug, bgName = BG) {
  // Screenshot at full window width; its height follows the image, capped at MAX_SHOT_H
  const meta = await sharp(png).metadata()
  const SHOT_H = Math.min(MAX_SHOT_H, Math.round((FRAME_W * meta.height) / meta.width))
  const FRAME_H = BAR_H + SHOT_H
  // A bit below centre: the card's tag pill (top-start of the card) sits above the window, and the shadow still fits
  const FY = Math.round((H - FRAME_H) * 0.58)
  const bg = BACKGROUNDS[bgName](slug, { x: FX, y: FY, w: FRAME_W, h: FRAME_H })
  const dots = [0, 1, 2].map((i) => `<circle cx="${FX + 24 + i * 22}" cy="${FY + BAR_H / 2}" r="6.5" fill="${C.dot}"/>`).join('')
  const base = svg(`
    ${bg.svg}
    <defs><filter id="s" x="-10%" y="-10%" width="120%" height="135%">
      <feDropShadow dx="0" dy="24" stdDeviation="26" flood-color="${bg.shadow.color}" flood-opacity="${bg.shadow.opacity}"/>
    </filter></defs>
    <rect x="${FX}" y="${FY}" width="${FRAME_W}" height="${FRAME_H}" rx="${R}" fill="${C.bar}" filter="url(#s)"/>
    ${dots}`)

  // Screenshot with rounded bottom corners
  const r = R - 1
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${FRAME_W}" height="${SHOT_H}">
      <path d="M0 0H${FRAME_W}V${SHOT_H - r}Q${FRAME_W} ${SHOT_H} ${FRAME_W - r} ${SHOT_H}H${r}Q0 ${SHOT_H} 0 ${SHOT_H - r}Z" fill="#fff"/>
    </svg>`,
  )
  const shot = await sharp(png)
    .resize({ width: FRAME_W, kernel: 'lanczos3' })
    .extract({ left: 0, top: 0, width: FRAME_W, height: SHOT_H })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  // Border + bar divider drawn on top so they stay crisp over the screenshot
  const overlay = svg(`
    <line x1="${FX}" y1="${FY + BAR_H - 0.5}" x2="${FX + FRAME_W}" y2="${FY + BAR_H - 0.5}" stroke="${C.border}" stroke-width="1"/>
    <rect x="${FX + 0.5}" y="${FY + 0.5}" width="${FRAME_W - 1}" height="${FRAME_H - 1}" rx="${R - 0.5}" fill="none" stroke="${C.border}" stroke-width="1"/>`)

  return sharp(base)
    .composite([
      { input: shot, left: FX, top: FY + BAR_H },
      { input: overlay, left: 0, top: 0 },
    ])
    .png()
    .toBuffer()
}

/** Encode at quality 80, stepping down until the file is under 150 KB. */
async function exportUnder(img, format, file) {
  for (let q = 80; q >= 40; q -= 5) {
    const pipeline = sharp(img)
    const buf =
      format === 'webp'
        ? await pipeline.webp({ quality: q, effort: 6 }).toBuffer()
        : await pipeline.flatten({ background: C.bg }).jpeg({ quality: q, mozjpeg: true }).toBuffer()
    if (buf.length <= MAX_BYTES || q === 40) {
      await writeFile(file, buf) // write the exact bytes that were measured (no re-encode)
      return { q, kb: Math.round(buf.length / 1000) }
    }
  }
}

/** Manual screenshots often have a 1–2px border from the capture tool: shave 2px off each edge. */
async function trimEdges(buf) {
  const { width, height } = await sharp(buf).metadata()
  return sharp(buf).extract({ left: 2, top: 2, width: width - 4, height: height - 4 }).png().toBuffer()
}

function findSource(slug) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const f = join(SOURCE_DIR, `${slug}.${ext}`)
    if (existsSync(f)) return f
  }
  return null
}

// ---------------------------------------------------------------- main
const args = process.argv.slice(2)
const forceLive = args.includes('--live')
const opt = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1]
const OUT = opt('out') ? join(process.cwd(), opt('out')) : OUT_DIR
if (!BACKGROUNDS[BG]) {
  console.error(`Unknown --bg=${BG}. Choose: ${Object.keys(BACKGROUNDS).join(', ')}`)
  process.exit(1)
}
const only = args.filter((a) => !a.startsWith('--'))
const list = projects.filter(
  (p) => !p.soon && (p.live || findSource(p.slug)) && (only.length === 0 || only.includes(p.slug)),
)
if (list.length === 0) {
  console.error('No matching projects (need a `live` URL or scripts/screenshot-sources/<slug>.png|jpg)')
  process.exit(1)
}
mkdirSync(OUT, { recursive: true })

let browser = null // launched only if a live capture is needed
const report = []
for (const p of list) {
  const file = findSource(p.slug)
  let source
  let png
  if (file && !forceLive) {
    source = `file: ${file.replace(root + '/', '')}`
    png = await trimEdges(await readFile(file))
  } else {
    try {
      browser ??= await chromium.launch()
      png = await capture(browser, p.live)
      source = 'live capture'
    } catch (err) {
      if (!file) {
        report.push({ slug: p.slug, url: p.live, source: `FAILED (${err.message.split('\n')[0]}) — add a source image` })
        continue
      }
      source = `file (live failed: ${err.message.split('\n')[0]})`
      png = await readFile(file)
    }
  }
  const framed = await frame(png, p.slug)
  const webp = await exportUnder(framed, 'webp', join(OUT, `${p.slug}.webp`))
  const jpg = await exportUnder(framed, 'jpg', join(OUT, `${p.slug}.jpg`))
  // 800px-wide copies for phones and grid cards (srcset in components/ProjectCard.vue)
  const small = await sharp(framed).resize(SMALL_W).png().toBuffer()
  await exportUnder(small, 'webp', join(OUT, `${p.slug}-${SMALL_W}.webp`))
  await exportUnder(small, 'jpg', join(OUT, `${p.slug}-${SMALL_W}.jpg`))
  report.push({ slug: p.slug, url: p.live ?? '—', source, webp: `${webp.kb} KB (q${webp.q})`, jpg: `${jpg.kb} KB (q${jpg.q})` })
  console.log(`✓ ${p.slug} — ${source}`)
}
await browser?.close()
console.table(report)
