// Types for the `fonts` route-rule option of @nuxt/fonts (used in nuxt.config routeRules to preload fonts).
// The module only adds this type for Nuxt 4; on Nuxt 3 the option works at build time but TypeScript
// doesn't know it, so it's declared here the same way Nuxt declares its own route-rule options.
import type { PreloadOption } from 'fontless'

interface FontsRouteRule {
  fonts?: {
    preload?: Record<string, PreloadOption>
  }
}

declare module 'nitropack' {
  interface NitroRouteConfig extends FontsRouteRule {}
}
declare module 'nitropack/types' {
  interface NitroRouteConfig extends FontsRouteRule {}
}
