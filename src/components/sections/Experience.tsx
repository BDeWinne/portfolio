import { motion } from 'framer-motion'
import { getExperience } from '@/data/experience'
import { getSiteConfig } from '@/data/site'
import { Section } from '@/components/ui'
import { useLocale } from '@/i18n'

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
}

export default function Experience() {
  const { locale, focus, t } = useLocale()
  const experience = getExperience(locale)
  const siteConfig = getSiteConfig(locale, focus)

  return (
    <Section
      id="experience"
      title={t.experience.title}
      subtitle={siteConfig.experienceSubtitle}
      className="border-t border-white/5"
    >
      <ol className="relative space-y-0">
        <div
          className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10 md:left-[11px]"
          aria-hidden="true"
        />

        {experience.map((item, index) => (
          <motion.li
            key={item.id}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={itemVariants}
            className="relative pb-12 last:pb-0"
          >
            <div
              className="absolute top-2 left-0 h-[18px] w-[18px] rounded-full border-2 border-background bg-accent shadow-[0_0_12px_var(--color-accent-glow)] md:left-1"
              aria-hidden="true"
            />

            <article className="ml-10 rounded-xl border border-white/5 bg-surface p-6 transition-colors hover:border-accent/30 hover:bg-surface-elevated md:ml-14">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">
                    {item.role}
                  </h3>
                  {item.location && (
                    <p className="mt-1 text-xs text-text-secondary">
                      {item.location}
                    </p>
                  )}
                </div>
                <time
                  dateTime={item.period}
                  className="shrink-0 text-sm text-text-secondary"
                >
                  {item.period}
                </time>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm text-text-secondary"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

              {item.technologies && item.technologies.length > 0 && (
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label={t.experience.technologiesAria}
                >
                  {item.technologies.map((tech) => (
                    <li key={tech}>
                      <span className="rounded-full border border-white/10 bg-background px-2.5 py-0.5 text-xs text-text-secondary">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
