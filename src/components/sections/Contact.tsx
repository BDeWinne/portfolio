import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import LinkedInIcon from '@/components/ui/LinkedInIcon'
import { siteConfig } from '@/data/site'
import { Button, Section } from '@/components/ui'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitted')
  }

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Have a project in mind? Let's talk."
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
            Based in {siteConfig.location}, available for freelance and
            full-time work — interactive games, PixiJS projects, game UI,
            frontend engineering and more. iGaming is my forte, but I adapt to
            any project that needs a versatile developer.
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
          className="space-y-5 rounded-2xl border border-white/5 bg-surface p-6 md:p-8"
          aria-label="Contact form"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full resize-none rounded-lg border border-white/10 bg-background px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-accent/50 focus:outline-none"
              placeholder="Tell me about your project..."
            />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </Button>

          {status === 'submitted' && (
            <p className="text-sm text-accent" role="status">
              Form ready — backend integration (EmailJS / Formspree) coming
              soon.
            </p>
          )}
        </motion.form>
      </div>
    </Section>
  )
}
