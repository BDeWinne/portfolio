import { motion } from 'framer-motion'
import { Award, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { getAboutContent } from '@/data/about'
import { getSiteConfig } from '@/data/site'
import { Section } from '@/components/ui'
import { useLocale } from '@/i18n'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
}

export default function About() {
  const { locale, focus, t } = useLocale()
  const siteConfig = getSiteConfig(locale, focus)
  const aboutContent = getAboutContent(locale)

  return (
    <Section
      id="about"
      title={t.about.title}
      subtitle={siteConfig.aboutSubtitle}
    >
      <div className="mb-10 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {siteConfig.role}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-1.5 text-sm text-text-secondary">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {siteConfig.location}
        </span>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-text-secondary leading-relaxed"
        >
          {aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.highlights.map((item, index) => (
            <motion.article
              key={item.label}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={cardVariants}
              className="group rounded-xl border border-white/5 bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-surface-elevated"
            >
              <h3 className="text-sm font-semibold text-text-primary">
                {item.label}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-white/5 bg-surface p-6"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10">
              <GraduationCap
                className="h-5 w-5 text-accent"
                aria-hidden="true"
              />
            </span>
            <h3 className="text-lg font-semibold text-text-primary">
              {t.about.education}
            </h3>
          </div>
          <p className="font-medium text-text-primary">
            {aboutContent.education.degree}
          </p>
          <p className="mt-1 text-sm text-accent">
            {aboutContent.education.school}
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            {aboutContent.education.period}
          </p>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-xl border border-white/5 bg-surface p-6"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10">
              <Award className="h-5 w-5 text-accent" aria-hidden="true" />
            </span>
            <h3 className="text-lg font-semibold text-text-primary">
              {t.about.certifications}
            </h3>
          </div>
          <ul className="flex flex-wrap gap-2">
            {aboutContent.certifications.map((cert) => (
              <li key={cert}>
                <span className="inline-block rounded-full border border-white/10 bg-background px-3 py-1 text-xs text-text-secondary">
                  {cert}
                </span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </Section>
  )
}
