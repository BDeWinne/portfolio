import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import LinkedInIcon from '@/components/ui/LinkedInIcon'
import { getSiteConfig } from '@/data/site'
import { Button, Section } from '@/components/ui'
import { useLocale } from '@/i18n'
import { submitHubForm } from '@/lib/tool-hub'

export default function Contact() {
  const { locale, focus, t } = useLocale()
  const siteConfig = getSiteConfig(locale, focus)
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'submitted' | 'error'
  >('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('submitting')
    try {
      await submitHubForm('contacto', {
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        message: String(data.get('message') ?? ''),
        website: String(data.get('website') ?? ''),
      })
      form.reset()
      setStatus('submitted')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact"
      title={t.contact.title}
      subtitle={siteConfig.contactSubtitle}
      className="border-t border-white/5"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-text-secondary leading-relaxed">
            {siteConfig.contactIntro(siteConfig.location)}
          </p>

          <ul className="space-y-4">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 text-text-secondary transition-colors hover:text-accent"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface transition-colors group-hover:border-accent/30">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-text-secondary transition-colors hover:text-accent"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-surface transition-colors group-hover:border-accent/30">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                LinkedIn
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="relative space-y-5 rounded-2xl border border-white/5 bg-surface p-6 md:p-8"
          aria-label={t.contact.formAria}
        >
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t.contact.name}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder={t.contact.namePlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t.contact.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder={t.contact.emailPlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t.contact.message}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full resize-none rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder={t.contact.messagePlaceholder}
            />
          </div>

          <Button type="submit" className="w-full sm:w-auto" disabled={status === 'submitting'}>
            <Send className="h-4 w-4" aria-hidden="true" />
            {status === 'submitting' ? t.contact.sending : t.contact.send}
          </Button>

          {status === 'submitted' ? (
            <p className="text-sm text-accent" role="status">
              {t.contact.submitted}
            </p>
          ) : null}
          {status === 'error' ? (
            <p className="text-sm text-red-400" role="alert">
              {t.contact.error}
            </p>
          ) : null}
        </motion.form>
      </div>
    </Section>
  )
}
