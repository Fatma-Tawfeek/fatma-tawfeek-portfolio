<script setup lang="ts">
// Contact form (design/MinimalNavy.dc.html) posting to Web3Forms.
// The access key comes from NUXT_PUBLIC_WEB3FORMS_KEY (.env), never hard-coded.
import { links } from '~/content/site'

type Need = 'shopify' | 'frontend' | 'other'
// Sent to the inbox in English, whatever the page language.
const needValues: Record<Need, string> = {
  shopify: 'Shopify Store',
  frontend: 'Frontend App',
  other: 'Other',
}
const needKeys = Object.keys(needValues) as Need[]

const { t } = useI18n()
const config = useRuntimeConfig()

const form = reactive({ name: '', email: '', message: '', botcheck: false })
const need = ref<Need>('shopify') // pre-selected in the design
const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')

async function submit() {
  if (status.value === 'sending') return
  const accessKey = config.public.web3formsKey
  if (!accessKey) {
    console.warn('[ContactForm] NUXT_PUBLIC_WEB3FORMS_KEY is not set')
    status.value = 'error'
    return
  }

  status.value = 'sending'
  try {
    const res = await $fetch<{ success: boolean }>('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: {
        access_key: accessKey,
        subject: t('home.form.subject'),
        from_name: form.name,
        name: form.name,
        email: form.email,
        service: needValues[need.value as Need],
        message: form.message,
        botcheck: form.botcheck,
      },
    })
    if (!res?.success) throw new Error('Web3Forms rejected the submission')
    status.value = 'success'
    Object.assign(form, { name: '', email: '', message: '', botcheck: false })
    need.value = 'shopify'
  } catch (err) {
    console.error('[ContactForm]', err)
    status.value = 'error'
  }
}

const fieldClass =
  'block min-h-[44px] w-full rounded-none border-0 border-b border-input-line bg-transparent px-0 py-2.5 text-[14px] text-navy placeholder:text-muted-2 focus:border-navy focus:outline-none focus:ring-0'
const labelClass = 'mb-0.5 block text-[13px] font-medium text-muted'
</script>

<template>
  <form
    :aria-label="t('home.form.label')"
    class="box-border flex w-full min-w-0 max-w-[540px] flex-col gap-7 rounded-2xl border border-line bg-white p-6 sm:p-9"
    @submit.prevent="submit"
  >
    <!-- Honeypot: bots tick it, people never see it -->
    <input v-model="form.botcheck" type="checkbox" name="botcheck" class="hidden" tabindex="-1" autocomplete="off" />

    <div class="flex flex-wrap gap-3.5">
      <div class="min-w-0 flex-[1_1_180px]">
        <label for="m-name" :class="labelClass">{{ t('home.form.name') }}</label>
        <input
          id="m-name"
          v-model.trim="form.name"
          type="text"
          name="name"
          autocomplete="name"
          required
          :placeholder="t('home.form.namePlaceholder')"
          :class="fieldClass"
        />
      </div>
      <div class="min-w-0 flex-[1_1_180px]">
        <label for="m-email" :class="labelClass">{{ t('home.form.email') }}</label>
        <input
          id="m-email"
          v-model.trim="form.email"
          type="email"
          name="email"
          autocomplete="email"
          dir="ltr"
          required
          :placeholder="t('home.form.emailPlaceholder')"
          :class="[fieldClass, 'rtl:text-right']"
        />
      </div>
    </div>

    <fieldset class="m-0 border-0 p-0">
      <legend class="mb-2.5 p-0 text-[13px] font-medium text-muted">{{ t('home.form.need') }}</legend>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="key in needKeys"
          :key="key"
          type="button"
          :aria-pressed="need === key"
          class="min-h-11 cursor-pointer lg:min-h-9 rounded-full border bg-transparent px-4 text-[13px] font-semibold transition-colors"
          :class="need === key ? 'border-navy text-navy' : 'border-line-strong text-muted hover:border-navy/40'"
          @click="need = key"
        >
          {{ t(`home.form.needs.${key}`) }}
        </button>
      </div>
    </fieldset>

    <div>
      <label for="m-msg" :class="labelClass">{{ t('home.form.message') }}</label>
      <textarea
        id="m-msg"
        v-model.trim="form.message"
        name="message"
        rows="4"
        required
        :placeholder="t('home.form.messagePlaceholder')"
        :class="[fieldClass, 'min-h-24 resize-y']"
      />
    </div>

    <div class="flex flex-col gap-4">
      <button
        type="submit"
        :disabled="status === 'sending'"
        class="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 self-start rounded-full border-0 bg-copper bg-gradient-copper px-[30px] text-[15px] font-semibold text-white disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {{ status === 'sending' ? t('home.form.sending') : t('home.form.send') }}
        <span v-if="status !== 'sending'" aria-hidden="true" class="inline-block rtl:-scale-x-100">→</span>
      </button>

      <!-- Inline result (no alerts). aria-live so screen readers hear it. -->
      <p role="status" aria-live="polite" class="text-[14px] empty:hidden">
        <span v-if="status === 'success'" class="flex items-start gap-2 text-navy">
          <span aria-hidden="true" class="mt-[7px] size-[7px] flex-none rounded-full bg-success" />
          {{ t('home.form.success') }}
        </span>
        <span v-else-if="status === 'error'" class="flex items-start gap-2 text-copper-text">
          <span aria-hidden="true" class="mt-[7px] size-[7px] flex-none rounded-full bg-copper" />
          <i18n-t keypath="home.form.error" tag="span" scope="global">
            <template #email>
              <a :href="links.email" class="font-semibold underline">{{ links.emailAddress }}</a>
            </template>
          </i18n-t>
        </span>
      </p>
    </div>
  </form>
</template>
