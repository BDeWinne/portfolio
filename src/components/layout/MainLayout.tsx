import { Outlet } from 'react-router-dom'
import { useLocale } from '@/i18n'
import Footer from './Footer'
import Header from './Header'

export default function MainLayout() {
  const { t } = useLocale()

  return (
    <div className="flex min-h-svh flex-col bg-background text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skipToContent}
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
