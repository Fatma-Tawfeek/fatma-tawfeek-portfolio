<script setup lang="ts">
// /projects — all projects with filter chips. Project data lives in content/projects.ts.
import type { Project, ProjectType } from '~/content/projects'

usePageSeo('projects')
const { t } = useI18n()
const localePath = useLocalePath()

type Filter = 'all' | ProjectType
const filters: Filter[] = ['all', 'shopify', 'app', 'site']

// JSON-LD: BreadcrumbList (inner page)
useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [{ name: t('nav.home'), item: localePath('/') }, { name: t('projects.title') }],
  }),
])

const all = useProjects()
const active = ref<Filter>('all')

const countFor = (f: Filter) => (f === 'all' ? all.value.length : all.value.filter((p: Project) => p.type === f).length)
const shown = computed(() => (active.value === 'all' ? all.value : all.value.filter((p: Project) => p.type === active.value)))
</script>

<template>
  <div>
    <section class="wrap pb-10 pt-12 sm:pt-[72px]">
      <nav :aria-label="t('projects.breadcrumbLabel')" class="font-mono text-[13px] text-muted rtl:font-ar-body rtl:text-[14px]">
        <NuxtLink :to="localePath('/')" class="tap-target text-muted after:-inset-x-2 hover:text-navy">{{ t('projects.breadcrumbHome') }}</NuxtLink>
        <span aria-hidden="true" class="mx-1.5 text-[#C9BB9A]">/</span>
        <span aria-current="page" class="text-copper-text">{{ t('projects.breadcrumbCurrent') }}</span>
      </nav>
      <h1
        class="mt-5 font-serif text-[clamp(44px,5.6vw,76px)] font-normal leading-[1.05] tracking-[-0.025em] rtl:leading-[1.3] rtl:tracking-normal"
      >
        {{ t('projects.title') }}
      </h1>
      <p class="mt-[18px] max-w-[560px] text-[17px] text-muted">{{ t('projects.intro') }}</p>
    </section>

    <section class="wrap pb-20 sm:pb-28">
      <div class="flex flex-wrap items-center justify-between gap-4 border-y border-line py-[18px]">
        <div role="group" :aria-label="t('projects.filterLabel')" class="flex flex-wrap gap-2">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            :aria-pressed="active === f"
            class="min-h-11 cursor-pointer lg:min-h-10 rounded-full border px-[18px] text-[14px] font-semibold transition-colors"
            :class="
              active === f
                ? 'border-navy bg-navy text-cream'
                : 'border-line-strong bg-transparent text-muted hover:border-navy/40'
            "
            @click="active = f"
          >
            {{ t(`projects.filters.${f}`) }} ({{ countFor(f) }})
          </button>
        </div>
        <span aria-live="polite" class="font-mono text-[13px] text-muted rtl:font-ar-body rtl:text-[14px]">{{ t('projects.count', shown.length) }}</span>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCard v-for="(p, i) in shown" :key="p.slug" v-reveal="i % 3" :project="p" heading-tag="h2" compact />
      </div>
    </section>
  </div>
</template>
