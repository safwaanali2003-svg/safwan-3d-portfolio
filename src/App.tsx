import { useEffect, useState, useRef, useCallback, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import { Analytics } from '@vercel/analytics/react'

const GalaxyScene = lazy(() => import('./components/GalaxyScene'))
const About = lazy(() => import('./components/About'))
const Education = lazy(() => import('./components/Education'))
const Services = lazy(() => import('./components/Services'))
const Projects = lazy(() => import('./components/Projects'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [mountGalaxy, setMountGalaxy] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  // Defer heavy WebGL initialization until first user interaction or after initial load settles
  useEffect(() => {
    let mounted = false
    const triggerMount = () => {
      if (mounted) return
      mounted = true
      setMountGalaxy(true)
      cleanup()
    }

    const events: Array<keyof WindowEventMap> = [
      'pointermove',
      'scroll',
      'touchstart',
      'keydown',
    ]
    const cleanup = () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerMount))
      clearTimeout(fallbackTimer)
    }

    events.forEach((evt) =>
      window.addEventListener(evt, triggerMount, { passive: true, once: true })
    )
    const fallbackTimer = setTimeout(triggerMount, 3800)

    return cleanup
  }, [])

  const handleSectionChange = useCallback((id: string) => {
    setActiveSection(id)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            handleSectionChange(entry.target.id)
          }
        }
      },
      { threshold: 0.25 }
    )

    const observeSections = () => {
      const sections = document.querySelectorAll('section[id]')
      sections.forEach((s) => observer.observe(s))
    }

    observeSections()
    const timer = setTimeout(observeSections, 350)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [handleSectionChange])

  return (
    <>
      <div ref={mainRef} className="app">
        <div className="site-galaxy-bg" aria-hidden="true">
          {mountGalaxy && (
            <Suspense fallback={null}>
              <GalaxyScene />
            </Suspense>
          )}
          <div className="site-galaxy-bg__glow" />
        </div>
        <ScrollProgress />
        <Navbar activeSection={activeSection} />
        <main className="app__main">
          <Hero />
          <Suspense fallback={null}>
            <About />
            <Education />
            <Services />
            <Projects />
            <Skills />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
      <Analytics />
    </>
  )
}

export default App
