<template>
  <div class="overflow-x-clip">
    <ScrollProgress />
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
    <WhatsAppButton />
  </div>
</template>
