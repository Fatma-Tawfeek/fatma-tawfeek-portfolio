<script setup lang="ts">
// Temporary placeholder — the home page is built in steps 3–4.
</script>

<template>
  <div>
    <section class="wrap py-24">
      <p class="label-code">// shared layout</p>
      <h1 class="mt-5 font-serif text-[clamp(44px,6.4vw,92px)] font-normal leading-[1.04] tracking-[-0.025em]">
        Header, footer and <em class="text-gradient-copper italic">buttons.</em>
      </h1>
      <p class="mt-6 max-w-[520px] text-[17px] text-muted">Placeholder page to preview the shared layout. Scroll to see the progress bar.</p>
    </section>
    <!-- Anchor targets so header links can be tested -->
    <section v-for="id in ['services', 'work', 'skills', 'journey', 'contact']" :id="id" :key="id" class="wrap min-h-[60vh] border-t border-line py-24">
      <p class="label-code">// {{ id }}</p>
    </section>
  </div>
</template>
