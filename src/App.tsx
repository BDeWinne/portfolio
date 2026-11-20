import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout'
import { LocaleProvider, RootRedirect, locales } from '@/i18n'
import { reportPageCrash } from '@/lib/tool-hub'

const Home = lazy(() => import('@/pages/Home'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const ResumePage = lazy(() => import('@/pages/ResumePage'))

class CrashBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportPageCrash(error, info.componentStack ?? undefined)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[50svh] flex-col items-center justify-center gap-2 px-6 text-center">
          <p className="text-sm text-white/80">Esta página se rompió.</p>
          <p className="max-w-md text-xs text-white/40">{this.state.error.message}</p>
        </div>
      )
    }
    return this.props.children
  }
}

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

function ResumeRoute() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ResumePage />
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
        <Route path="/resume" element={<Navigate to="/en/resume" replace />} />
        <Route path="/cv" element={<Navigate to="/es/resume" replace />} />
        <Route
          path="/:lang"
          element={
            <LocaleProvider>
              <CrashBoundary>
                <MainLayout />
              </CrashBoundary>
            </LocaleProvider>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="web" element={<HomePage />} />
          <Route path="contacto" element={<ContactRoute />} />
          <Route path="resume" element={<ResumeRoute />} />
        </Route>
        <Route
          path="*"
          element={<Navigate to={`/${locales[0]}`} replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}
