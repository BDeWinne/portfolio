import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { About, Contact, Experience, Hero, Projects } from '@/components/sections'
import { scrollToSection } from '@/utils/scroll'

export default function Home() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    const id = hash.replace(/^#/, '')
    if (!id) return

    const timer = window.setTimeout(() => {
      scrollToSection(id)
    }, 80)
    return () => window.clearTimeout(timer)
  }, [hash, pathname])

  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}
