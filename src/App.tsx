import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout'
import { LocaleProvider, RootRedirect, locales } from '@/i18n'

const Home = lazy(() => import('@/pages/Home'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))

function PageLoader() {
  return (
    <div
      className="flex min-h-[50svh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-accent" />
    </div>
  )
}

function HomePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Home />
    </Suspense>
  )
}

function ContactRoute() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ContactPage />
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<RootRedirect />} />
        <Route
          path="/contacto"
          element={<Navigate to="/es/contacto" replace />}
        />
        <Route
          path="/contact"
          element={<Navigate to="/en/contacto" replace />}
        />
        <Route
          path="/:lang"
          element={
            <LocaleProvider>
              <MainLayout />
            </LocaleProvider>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="web" element={<HomePage />} />
          <Route path="contacto" element={<ContactRoute />} />
        </Route>
        <Route
          path="*"
          element={<Navigate to={`/${locales[0]}`} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}
