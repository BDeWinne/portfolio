import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-24 md:py-32 ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-12 max-w-2xl">
          <h2
            id={`${id}-heading`}
            className="text-3xl font-semibold tracking-tight text-text-primary md:text-4xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-lg text-text-secondary">{subtitle}</p>
          )}
        </header>
        {children}
      </div>
    </section>
  )
}
