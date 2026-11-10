<script setup lang="ts">
// /services/<slug> — one template for every service page (and future niche pages).
// Content: content/services/<slug>.ts · title/description: content/seo/<locale>.ts
import { servicePages, isServicePage } from '~/content/services'

const route = useRoute()
const slug = String(route.params.slug)
if (!isServicePage(slug)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const seo = usePageSeo(slug)
const service = useLocalized(servicePages[slug])

// JSON-LD: Service + BreadcrumbList
const { t } = useI18n()
const localePath = useLocalePath()
const site = useSiteConfig()
const absolute = (path: string) => new URL(path, site.url).href

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: () => service.value.schema.name },
    ],
  }),
  {
    '@type': 'Service',
    '@id': () => `${absolute(route.path)}#service`,
    name: () => service.value.schema.name,
    serviceType: () => service.value.schema.serviceType,
    description: () => seo.value.description,
    url: () => absolute(route.path),
    provider: {
      '@type': 'Person',
      name: 'Fatma Tawfeek',
      jobTitle: 'Frontend & Shopify Developer',
      url: absolute(localePath('/')),
    },
    areaServed: () =>
      service.value.schema.areaServed.map((name: string) => (name === 'Worldwide' ? name : { '@type': 'Country', name })),
    // TODO(price): add `offers: { '@type': 'Offer', priceCurrency: 'USD', price: … }` once prices are set.
  },
])
</script>

<template>
  <ServicePage :service="service" />
</template>
