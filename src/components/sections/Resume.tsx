import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Download, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import profilePhoto from '@/assets/profile.png'
import { getResumeContent } from '@/data/resume'
import { useLocale } from '@/i18n'
import { downloadResumePdf } from '@/utils/resumePdf'

const primaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background shadow-[0_0_20px_var(--color-accent-glow)] transition-all duration-200 hover:bg-accent-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50'

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium tracking-wide text-text-secondary uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-text-primary">{children}</dd>
    </div>
  )
}

export default function Resume() {
  const { locale } = useLocale()
  const resume = getResumeContent(locale)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    const previousTitle = document.title
    document.title = resume.meta.title

    const robots = document.querySelector('meta[name="robots"]')
    const createdRobots = !robots
    const robotsEl =
      robots ??
      (() => {
        const el = document.createElement('meta')
        el.setAttribute('name', 'robots')
        document.head.appendChild(el)
        return el
      })()
    const previousRobots = robotsEl.getAttribute('content')
    robotsEl.setAttribute('content', 'noindex, nofollow')

    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')
    description?.setAttribute('content', resume.meta.description)

    return () => {
      document.title = previousTitle
      if (createdRobots) {
        robotsEl.remove()
      } else if (previousRobots != null) {
        robotsEl.setAttribute('content', previousRobots)
      } else {
        robotsEl.removeAttribute('content')
      }
      if (description && previousDescription != null) {
        description.setAttribute('content', previousDescription)
      }
    }
  }, [resume.meta.description, resume.meta.title])

  async function handleDownload() {
    if (downloading) return
    setDownloading(true)
    try {
      await downloadResumePdf(locale)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="relative overflow-hidden pb-24 pt-10 md:pb-32 md:pt-14">
      <div
        className="pointer-events-none absolute inset-0 bg-noise"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-surface sm:h-32 sm:w-32">
              <img
                src={profilePhoto}
                alt={resume.name}
                className="h-full w-full object-cover object-top"
                width={128}
                height={128}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
                {resume.title}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
                {resume.name}
              </h1>
              <p className="mt-3 max-w-xl text-text-secondary">
                {resume.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className={primaryBtnClass}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloading ? resume.downloading : resume.download}
            </button>
            <Link
              to={`/${locale}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent/50 hover:bg-surface-elevated"
            >
              {resume.backHome}
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="space-y-6">
            <section className="rounded-2xl border border-white/5 bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.personal}
              </h2>
              <dl className="space-y-4">
                <MetaRow label={resume.labels.location}>
                  <span className="inline-flex items-center gap-2">
                    <MapPin
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    {resume.location}
                  </span>
                </MetaRow>
                <MetaRow label={resume.labels.nationality}>
                  {resume.nationality}
                </MetaRow>
              </dl>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.contact}
              </h2>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={resume.phoneHref}
                    className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {resume.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${resume.email}`}
                    className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {resume.email}
                  </a>
                </li>
              </ul>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.links}
              </h2>
              <ul className="space-y-3 text-sm">
                {resume.links.map((link) => (
                  <li key={link.id}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
                      >
                        <ExternalLink
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
                      >
                        <ExternalLink
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.languages}
              </h2>
              <ul className="space-y-3">
                {resume.languages.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-text-primary">{item.name}</span>
                    <span className="text-text-secondary">{item.level}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.skills}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {resume.skills.map((skill) => (
                  <li key={skill}>
                    <span className="inline-block rounded-full border border-white/10 bg-background px-3 py-1 text-xs text-text-secondary">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>

          <div className="space-y-6">
            <section className="rounded-2xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="mb-6 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.experience}
              </h2>
              <ol className="space-y-8">
                {resume.experience.map((item) => (
                  <li key={item.id} className="border-l border-white/10 pl-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {item.company}
                        </p>
                      </div>
                      <time className="shrink-0 text-sm text-text-secondary">
                        {item.period}
                      </time>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                    {item.work.length > 0 && (
                      <details className="mt-4">
                        <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-text-primary [&::-webkit-details-marker]:hidden">
                          <ChevronDown className="resume-chevron size-4 shrink-0 text-accent" />
                          {item.sampleLabel}
                        </summary>
                        {item.sampleHint && (
                          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                            {item.sampleHint}
                          </p>
                        )}
                        <ul
                          className={
                            item.work.some((work) => work.image)
                              ? 'mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2'
                              : 'mt-3 flex flex-col gap-1.5'
                          }
                        >
                          {item.work.map((work) => (
                            <li key={work.href}>
                              <a
                                href={work.href}
                                target="_blank"
                                rel="noreferrer"
                                className={
                                  work.image
                                    ? 'block overflow-hidden rounded-xl border border-white/10 bg-background'
                                    : 'inline-flex items-center gap-1.5 text-sm text-accent hover:underline'
                                }
                              >
                                {work.image && (
                                  <img
                                    src={work.image}
                                    alt=""
                                    className="aspect-video w-full object-cover object-top"
                                  />
                                )}
                                <span
                                  className={
                                    work.image
                                      ? 'flex items-center gap-1.5 px-3 py-2 text-sm text-accent'
                                      : 'inline-flex items-center gap-1.5'
                                  }
                                >
                                  {work.label}
                                  <ExternalLink className="size-3.5" aria-hidden />
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                    {item.technologies.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <li key={tech}>
                            <span className="inline-block rounded-full border border-white/10 bg-background px-2.5 py-0.5 text-xs text-text-secondary">
                              {tech}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="mb-6 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.projects}
              </h2>
              <ul className="space-y-6">
                {resume.personalProjects.map((project) => (
                  <li key={project.id} className="border-l border-white/10 pl-5">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold text-text-primary">
                        {project.name}
                      </h3>
                      {project.status && (
                        <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 text-xs text-yellow-400">
                          {project.status}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {project.description}
                    </p>
                    {'demo' in project && project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                      >
                        {resume.sections.demo}
                        <ExternalLink className="size-3.5" aria-hidden />
                      </a>
                    )}
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <span className="inline-block rounded-full border border-white/10 bg-background px-2.5 py-0.5 text-xs text-text-secondary">
                            {tech}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="mb-6 text-sm font-semibold tracking-wide text-accent uppercase">
                {resume.sections.education}
              </h2>
              {resume.education.map((item) => (
                <article key={item.school}>
                  <h3 className="text-lg font-semibold text-text-primary">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.school}
                  </p>
                  <p className="mt-2 text-sm text-text-secondary">{item.period}</p>
                </article>
              ))}

              <div className="mt-8 border-t border-white/5 pt-6">
                <h3 className="mb-3 text-sm font-semibold text-text-primary">
                  {resume.sections.courses}
                </h3>
                <ul className="space-y-2">
                  {resume.courses.map((course) => (
                    <li
                      key={course}
                      className="flex gap-2 text-sm text-text-secondary"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              {resume.ongoingCourses.length > 0 && (
                <div className="mt-6">
                  <h3 className="mb-3 text-sm font-semibold text-text-primary">
                    {resume.sections.ongoing}
                  </h3>
                  <ul className="space-y-2">
                    {resume.ongoingCourses.map((course) => (
                      <li
                        key={course}
                        className="flex gap-2 text-sm text-text-secondary"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
