<script setup lang="ts">
// "// label" above section titles. The "//" is pinned left-to-right in JetBrains Mono so it stays at the
// start of the label in both languages; the label text follows the page language (Arabic: IBM Plex, see main.css).
// The space after "//" is a flex gap (one mono space wide): a plain space gets lost in RTL text.
</script>

<template>
  <p class="label-code flex items-baseline gap-[0.6em]">
    <span dir="ltr" class="font-mono">//</span>
    <span><slot /></span>
  </p>
</template>
