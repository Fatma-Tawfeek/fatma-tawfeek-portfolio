<template>
  <!-- Full-height column: <main> grows, so the footer sits at the bottom of the screen even on short pages -->
  <div class="flex min-h-screen flex-col overflow-x-clip supports-[min-height:100dvh]:min-h-dvh">
    <ScrollProgress />
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <WhatsAppButton />
  </div>
</template>
