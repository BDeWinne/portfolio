import { motion } from 'framer-motion'
import { ArrowUpRight, FolderOpen } from 'lucide-react'
import { projects } from '@/data/projects'
import type { ProjectStatus } from '@/types'
import { Section } from '@/components/ui'

const statusLabels: Record<ProjectStatus, string> = {
  shipped: 'Shipped',
  'in-development': 'In Development',
  template: 'Template',
}

const statusStyles: Record<ProjectStatus, string> = {
  shipped: 'border-accent/30 bg-accent/10 text-accent',
  'in-development': 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
  template: 'border-white/10 bg-white/5 text-text-secondary',
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Games and tools I've shipped — from recent work to earlier projects."
      className="border-t border-white/5"
    >
      {projects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-surface/50 px-6 py-20 text-center"
        >
          <FolderOpen
            className="mb-4 h-10 w-10 text-text-secondary"
            aria-hidden="true"
          />
          <p className="text-lg font-medium text-text-primary">
            Projects coming soon
          </p>
          <p className="mt-2 max-w-md text-sm text-text-secondary">
            We&apos;ll add your games and tools one by one — with screenshots,
            demos and stack details.
          </p>
        </motion.div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface transition-colors hover:border-accent/30"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.name}
                  className="aspect-video w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div
                  className="flex aspect-video items-center justify-center bg-surface-elevated"
                  aria-hidden="true"
                >
                  <span className="text-4xl font-bold tracking-tight text-white/10">
                    {project.name.charAt(0)}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {project.year != null && (
                    <time
                      dateTime={String(project.year)}
                      className="rounded-full border border-white/10 bg-background px-2.5 py-0.5 text-xs font-medium text-text-secondary"
                    >
                      {project.year}
                    </time>
                  )}
                  {project.context && (
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      {project.context}
                    </span>
                  )}
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[project.status]}`}
                  >
                    {statusLabels[project.status]}
                  </span>
                  {project.featured && !project.context && (
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-text-primary">
                  {project.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-text-secondary">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <span className="rounded-full border border-white/10 bg-background px-2.5 py-0.5 text-xs text-text-secondary">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>

                {project.links?.demo && (
                  <a
                    href={project.links.demo}
                    {...(project.links.demo.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-muted"
                  >
                    {project.links.demo.includes('itch.io')
                      ? 'Play on itch.io'
                      : project.links.demo.includes('slotslaunch') ||
                          project.links.demo.includes('exagaming')
                        ? 'Play Demo'
                        : 'View Demo'}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </Section>
  )
}
