import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { getSiteConfig } from '@/data/site'
import { messages, type Messages } from './messages'
import {
  DEFAULT_FOCUS,
  DEFAULT_LOCALE,
  detectBrowserLocale,
  isLocale,
  type Focus,
  type Locale,
} from './types'

type LocaleContextValue = {
  locale: Locale
  focus: Focus
  t: Messages
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function focusFromPath(pathname: string): Focus {
  return /\/web\/?$/.test(pathname) ? 'web' : 'games'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { lang } = useParams()
  const { pathname } = useLocation()
  const valid = isLocale(lang)
  const locale: Locale = valid ? lang : DEFAULT_LOCALE
  const focus = focusFromPath(pathname)

  const value = useMemo(
    () => ({
      locale,
      focus,
      t: messages[locale],
    }),
    [locale, focus],
  )

  useEffect(() => {
    if (!valid) return

    document.documentElement.lang = locale

    // Resume page owns its own title / robots meta.
    if (/\/resume\/?$/.test(pathname)) return

    const site = getSiteConfig(locale, focus)

    document.title = site.meta.title

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', site.meta.description)

    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', site.meta.title)

    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', site.meta.description)

    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', locale === 'es' ? 'es_AR' : 'en_US')

    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', site.meta.title)

    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', site.meta.description)
  }, [locale, focus, valid, pathname])

  if (!valid) {
    return <Navigate to={`/${detectBrowserLocale()}`} replace />
  }

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }
  return context
}

export function RootRedirect() {
  return <Navigate to={`/${detectBrowserLocale()}`} replace />
}

export { DEFAULT_FOCUS, DEFAULT_LOCALE }
