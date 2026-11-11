<script setup lang="ts">
// Header from design/MinimalNavy.dc.html (EN) and design/HeroMinimalAR.dc.html (AR).
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()

const isAr = computed(() => locale.value === 'ar')
const otherLocale = computed(() => (isAr.value ? 'en' : 'ar'))

// Section anchors live on the home page (Experience uses #journey, as in the design).
const navItems = computed(() => [
  { hash: '#services', label: t('nav.services') },
  { hash: '#work', label: t('nav.work') },
  { hash: '#skills', label: t('nav.skills') },
  { hash: '#journey', label: t('nav.experience') },
  { hash: '#contact', label: t('nav.contact') },
])
const homeAnchor = (hash: string) => ({ path: localePath('/'), hash })

const menuOpen = ref(false)
const closeMenu = () => (menuOpen.value = false)
watch(() => route.fullPath, closeMenu)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <!-- id="top" is the target of the footer's "Back to top" link; don't reuse it on page sections. -->
  <header id="top" class="wrap flex flex-wrap items-center justify-between gap-6 py-[26px]">
    <NuxtLink
      :to="localePath('/')"
      class="flex items-center gap-3 font-serif text-[22px] font-medium text-navy hover:text-navy rtl:font-ar-heading rtl:font-semibold"
    >
      <span
        aria-hidden="true"
        dir="ltr"
        class="relative flex size-11 flex-none items-center justify-center rounded-full bg-navy bg-gradient-navy-logo shadow-logo"
      >
        <span class="text-gradient-logo pe-px font-serif text-[18px] font-medium italic leading-none tracking-[-0.02em]">FT</span>
      </span>
      <!-- Accessible name = the visible name (no aria-label, so it matches what sighted voice users read) -->
      <span>{{ t('site.name') }}<span aria-hidden="true" class="text-copper">.</span></span>
    </NuxtLink>

    <nav :aria-label="t('nav.label')" class="hidden gap-9 text-[14px] font-medium lg:flex rtl:gap-8 rtl:text-[15px]">
      <NuxtLink
        v-for="item in navItems"
        :key="item.hash"
        :to="homeAnchor(item.hash)"
        class="text-muted hover:text-muted"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="flex items-center gap-[18px] text-[14px]">
      <!-- `external` = full page load, not client-side navigation. Kufam uses font-display: optional and is only
           preloaded on /ar pages; fetched mid-session it misses the ~100ms window and the browser keeps the
           fallback font until a reload. A full load brings the /ar preload, so Arabic titles show in Kufam. -->
      <NuxtLink
        :to="switchLocalePath(otherLocale)"
        external
        :lang="otherLocale"
        :hreflang="otherLocale"
        class="tap-target font-semibold text-muted after:-inset-x-[17px] hover:text-muted"
        :class="{ 'font-sans': isAr }"
      >
        {{ isAr ? 'EN' : 'ع' }}
      </NuxtLink>
      <NuxtLink
        :to="homeAnchor('#contact')"
        class="hidden min-h-11 items-center lg:min-h-[42px] rounded-full bg-copper bg-gradient-copper px-5 font-semibold text-white hover:text-white sm:inline-flex rtl:px-[22px]"
      >
        {{ t('nav.letsTalk') }}
      </NuxtLink>
      <button
        type="button"
        class="flex size-11 items-center justify-center rounded-full border border-line-strong text-navy lg:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
        @click="menuOpen = !menuOpen"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <template v-if="menuOpen"><path d="M6 6l12 12M18 6L6 18" /></template>
          <template v-else><path d="M4 7h16M4 12h16M4 17h16" /></template>
        </svg>
      </button>
    </div>

    <!-- Mobile/tablet menu (< 1024px). Not in the desktop-only design; uses the same tokens. -->
    <div v-show="menuOpen" id="mobile-menu" class="basis-full lg:hidden">
      <nav :aria-label="t('nav.label')" class="flex flex-col border-t border-line">
        <NuxtLink
          v-for="item in navItems"
          :key="item.hash"
          :to="homeAnchor(item.hash)"
          class="flex min-h-[52px] items-center border-b border-line text-[16px] font-medium text-navy hover:text-navy"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
      <NuxtLink
        :to="homeAnchor('#contact')"
        class="mt-5 flex min-h-[50px] w-full items-center justify-center rounded-full bg-copper bg-gradient-copper font-semibold text-white hover:text-white sm:hidden"
        @click="closeMenu"
      >
        {{ t('nav.letsTalk') }}
      </NuxtLink>
    </div>
  </header>
</template>
