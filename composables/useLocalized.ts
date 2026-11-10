/** Picks the current locale's entry from `{ en, ar? }` content, falling back to English (TODO(ar) placeholders). */
export function useLocalized<T>(data: { en: T; ar?: T }) {
  const { locale } = useI18n()
  return computed<T>(() => (locale.value === 'ar' && data.ar) || data.en)
}
