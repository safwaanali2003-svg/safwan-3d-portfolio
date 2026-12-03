import { useEffect, useState, useRef, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import Loader from './components/Loader'
import GalaxyScene from './components/GalaxyScene'
import { Analytics } from '@vercel/analytics/react'

function App() {
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('hero')
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  const handleSectionChange = useCallback((id: string) => {
    setActiveSection(id)
  }, [])

  useEffect(() => {
    if (loading) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            handleSectionChange(entry.target.id)
          }
        }
      },
      { threshold: 0.3 }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [loading, handleSectionChange])

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div ref={mainRef} className="app">
          <div className="site-galaxy-bg" aria-hidden="true">
            <GalaxyScene />
            <div className="site-galaxy-bg__glow" />
          </div>
          <ScrollProgress />
          <Navbar activeSection={activeSection} />
          <main className="app__main">
            <Hero />
            <About />
            <Education />
            <Services />
            <Projects />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
      <Analytics />
    </>
  )
}

export default App
