<script setup lang="ts">
// Home page — design/MinimalNavy.dc.html
import { links } from '~/content/site'
import { areaServed, knowsAbout, sameAs, schemaText } from '~/content/schema'

usePageSeo('home')

// JSON-LD: Person + ProfessionalService (CLAUDE.md "SEO → Technical"). Text follows the page language.
const { locale } = useI18n()
const site = useSiteConfig()
const text = computed(() => schemaText[locale.value as 'en' | 'ar'] ?? schemaText.en)
const base = site.url.replace(/\/$/, '')
const personId = `${base}/#person`

useSchemaOrg([
  definePerson({
    '@id': personId,
    name: 'Fatma Tawfeek',
    alternateName: 'فاطمة توفيق',
    jobTitle: () => text.value.jobTitle,
    url: `${base}/`,
    image: `${base}/images/fatma.jpg`,
    email: links.emailAddress,
    sameAs,
    knowsAbout,
    homeLocation: { '@type': 'Place', name: 'Cairo, Egypt' },
  }),
  defineLocalBusiness({
    '@type': 'ProfessionalService',
    '@id': `${base}/#service`,
    name: () => text.value.serviceName,
    description: () => text.value.serviceDescription,
    url: `${base}/`,
    image: `${base}/images/fatma.jpg`,
    email: links.emailAddress,
    founder: { '@id': personId },
    // Remote business based in Cairo: city and country only, no street address
    address: { addressLocality: 'Cairo', addressCountry: 'EG' },
    areaServed,
    knowsAbout,
    sameAs,
  }),
])
</script>

<template>
  <div>
    <HomeHero />
    <HomeMarquee />
    <HomeServices />
    <HomeWork />
    <HomeSkills />
    <HomeExperience />
    <HomeContact />
  </div>
</template>
