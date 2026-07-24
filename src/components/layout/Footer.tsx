import { Mail } from 'lucide-react'
import LinkedInIcon from '@/components/ui/LinkedInIcon'
import { getSiteConfig } from '@/data/site'
import { useLocale } from '@/i18n'

export default function Footer() {
  const { locale, focus, t } = useLocale()
  const siteConfig = getSiteConfig(locale, focus)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row">
        <p className="text-sm text-text-secondary">
          &copy; {year} {siteConfig.name}. {t.footer.rights}
        </p>

        <ul className="flex items-center gap-4">
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
              aria-label={t.footer.emailAria}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Email</span>
            </a>
          </li>
          <li>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
              aria-label={t.footer.linkedinAria}
            >
              <LinkedInIcon className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">LinkedIn</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
