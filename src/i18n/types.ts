export const locales = ['en', 'es'] as const
export type Locale = (typeof locales)[number]

export const foci = ['games', 'web'] as const
export type Focus = (typeof foci)[number]

export const DEFAULT_LOCALE: Locale = 'en'
export const DEFAULT_FOCUS: Focus = 'games'

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'es'
}

export function isFocus(value: string | undefined): value is Focus {
  return value === 'games' || value === 'web'
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]
  return languages.some((lang) => lang.toLowerCase().startsWith('es'))
    ? 'es'
    : 'en'
}

export function buildPath(locale: Locale, focus: Focus = DEFAULT_FOCUS) {
  return focus === 'web' ? `/${locale}/web` : `/${locale}`
}
