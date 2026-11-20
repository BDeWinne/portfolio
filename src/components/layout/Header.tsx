import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '@/hooks'
import { getSiteConfig } from '@/data/site'
import { buildPath, useLocale, type Focus, type Locale } from '@/i18n'
import { scrollToSection } from '@/utils/scroll'

const navIds = ['about', 'projects', 'experience', 'contact'] as const

function ToggleGroup({
  label,
  options,
}: {
  label: string
  options: {
    key: string
    to: string
    text: string
    active: boolean
    lang?: string
  }[]
}) {
  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-white/10 bg-surface p-0.5"
      role="group"
      aria-label={label}
    >
      {options.map((option) => (
        <Link
          key={option.key}
          to={option.to}
          className={`rounded-md px-2 py-1 text-xs font-semibold tracking-wide transition-colors ${
            option.active
              ? 'bg-accent/15 text-accent'
              : 'text-text-secondary hover:text-text-primary'
          }`}
          aria-current={option.active ? 'page' : undefined}
          {...(option.lang ? { lang: option.lang } : {})}
        >
          {option.text}
        </Link>
      ))}
    </div>
  )
}

export default function Header() {
  const { locale, focus, t } = useLocale()
  const { pathname } = useLocation()
  const siteConfig = getSiteConfig(locale, focus)
  const activeSection = useActiveSection([...navIds])
  const isResumePage = /\/resume\/?$/.test(pathname)
  const isContactPage = /\/contacto\/?$/.test(pathname)
  const showSectionNav = !isResumePage && !isContactPage

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'contact', label: t.nav.contact },
  ] as const

  function languagePath(code: Locale) {
    if (isResumePage) return `/${code}/resume`
    if (isContactPage) return `/${code}/contacto`
    return buildPath(code, focus)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          {isResumePage || isContactPage ? (
            <Link
              to={buildPath(locale, focus)}
              className="shrink-0 text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
              aria-label={`${siteConfig.name} - home`}
            >
              BDW<span className="text-accent">.</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="shrink-0 text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
              aria-label={`${siteConfig.name} - scroll to top`}
            >
              BDW<span className="text-accent">.</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            {!isResumePage && (
              <ToggleGroup
                label={t.focus.label}
                options={(['games', 'web'] as const).map((code: Focus) => ({
                  key: code,
                  to: buildPath(locale, code),
                  text: t.focus[code],
                  active: focus === code,
                }))}
              />
            )}

            <ToggleGroup
              label={t.language.label}
              options={(['en', 'es'] as const).map((code: Locale) => ({
                key: code,
                to: languagePath(code),
                text: t.language[code],
                active: locale === code,
                lang: code,
              }))}
            />
          </div>
        </div>

        {showSectionNav && (
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 overflow-x-auto sm:justify-end sm:gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id

                return (
                  <li key={item.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`relative rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors sm:px-4 sm:py-2 ${
                        isActive
                          ? 'text-accent'
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute inset-x-2.5 -bottom-[9px] h-0.5 rounded-full bg-accent sm:inset-x-4 sm:-bottom-[13px]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
