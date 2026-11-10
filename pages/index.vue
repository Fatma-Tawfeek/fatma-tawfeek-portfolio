<script setup lang="ts">
// Home page — design/MinimalNavy.dc.html
usePageSeo('home')
</script>

<template>
  <div>
    <HomeHero />
    <HomeMarquee />
    <HomeServices />

    <!-- TODO(step 4): Selected work, Skills, Experience, Contact. Temporary anchors so header links work. -->
    <section v-for="id in ['work', 'skills', 'journey', 'contact']" :id="id" :key="id" class="wrap min-h-[40vh] py-24">
      <p class="label-code">// {{ id }} — step 4</p>
    </section>
  </div>
</template>
