import { motion } from 'framer-motion'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import profilePhoto from '@/assets/profile.png'
import { getSiteConfig } from '@/data/site'
import { Button } from '@/components/ui'
import { useLocale } from '@/i18n'
import { scrollToSection } from '@/utils/scroll'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Hero() {
  const { locale, focus, t } = useLocale()
  const siteConfig = getSiteConfig(locale, focus)

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32"
      aria-label={t.hero.ariaLabel}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-noise"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-4 text-sm font-medium tracking-widest text-accent uppercase"
          >
            {siteConfig.title}
          </motion.p>

          <motion.h1
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-4xl font-bold tracking-tight text-text-primary md:text-5xl lg:text-6xl"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            custom={0.15}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-3 flex items-center gap-2 text-sm text-text-secondary"
          >
            <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            {siteConfig.location}
          </motion.p>

          <motion.p
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-lg leading-relaxed text-text-secondary"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            custom={0.3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 flex flex-wrap gap-2"
          >
            {siteConfig.specializations.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-surface px-3 py-1 text-xs text-text-secondary"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button onClick={() => scrollToSection('projects')}>
              {t.hero.viewProjects}
            </Button>
            <Button variant="secondary" onClick={() => scrollToSection('contact')}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t.hero.contactMe}
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div
            className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-accent/10 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface">
            <img
              src={profilePhoto}
              alt={t.hero.portraitAlt(siteConfig.name)}
              className="aspect-[4/5] w-full object-cover object-top"
              width={480}
              height={600}
              loading="eager"
            />
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={() => scrollToSection('about')}
        className="mx-auto mt-16 flex flex-col items-center gap-2 text-text-secondary transition-colors hover:text-accent"
        aria-label={t.hero.scrollToAbout}
      >
        <span className="text-xs tracking-widest uppercase">{t.hero.aboutCue}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </motion.button>
    </section>
  )
}
