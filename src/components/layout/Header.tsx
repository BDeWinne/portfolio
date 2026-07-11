import { useActiveSection } from '@/hooks'
import { navItems, siteConfig } from '@/data/site'
import { scrollToSection } from '@/utils/scroll'

export default function Header() {
  const sectionIds = navItems.map((item) => item.id)
  const activeSection = useActiveSection(sectionIds)

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          aria-label={`${siteConfig.name} — scroll to top`}
        >
          BDW<span className="text-accent">.</span>
        </button>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                      isActive
                        ? 'text-accent'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-accent sm:inset-x-4"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
