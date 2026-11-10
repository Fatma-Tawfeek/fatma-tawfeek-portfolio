import { projects, type Project } from '~/content/projects'

/** Projects in the current language: Arabic fields override English where provided (rest falls back, TODO(ar)). */
export function useProjects() {
  const { locale } = useI18n()
  return computed<Project[]>(() =>
    projects.map((p) => (locale.value === 'ar' && p.ar ? { ...p, ...p.ar } : p)),
  )
}
