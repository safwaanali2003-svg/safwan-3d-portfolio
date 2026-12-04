import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Mail, Sparkles, Compass } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [imgError, setImgError] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-y', `${(nx * 14).toFixed(2)}deg`)
    el.style.setProperty('--tilt-x', `${(-ny * 12).toFixed(2)}deg`)
  }

  const handlePortraitLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--tilt-y', '0deg')
    el.style.setProperty('--tilt-x', '0deg')
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" ref={sectionRef} className="hero">
      {/* Cinematic Vignette Overlay */}
      <div className="hero__overlay" aria-hidden="true" />

      {/* Foreground Hero Content */}
      <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>
        <div className="hero__grid">
          {/* LEFT: Large Floating 360° 3D Rotating Portrait Panel */}
          <div
            ref={stageRef}
            className="hero__portrait-stage"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
          >
            <div className="hero__portrait-glow" aria-hidden="true" />
            <div className="hero__portrait-tilt">
              <div className="hero__portrait-float">
                <div className="hero__portrait-card">
                {/* Front Face: Sharp Real Photograph */}
                <div className="hero__portrait-face hero__portrait-face--front">
                  {imgError ? (
                    <div
                      className="hero__portrait-placeholder"
                      title="Add your photo at public/profile.jpg to display it here"
                    >
                      <div className="hero__portrait-monogram">SA</div>
                      <span className="hero__portrait-hint">Photo Placeholder</span>
                    </div>
                  ) : (
                    <img
                      src="/profile.jpg"
                      alt="Safwan Ali"
                      className="hero__portrait-img"
                      onError={() => setImgError(true)}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                    />
                  )}
                </div>

                {/* Back Face: Natural Real Photograph */}
                <div className="hero__portrait-face hero__portrait-face--back" aria-hidden="true">
                  {imgError ? (
                    <div className="hero__portrait-placeholder">
                      <div className="hero__portrait-monogram">SA</div>
                    </div>
                  ) : (
                    <img
                      src="/profile.jpg"
                      alt=""
                      className="hero__portrait-img hero__portrait-img--back"
                      loading="eager"
                      decoding="async"
                    />
                  )}
                </div>
              </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Staggered Personal Details */}
          <div className="hero__details">
            <div className="hero__badge hero__reveal hero__reveal--1">
              <span className="hero__badge-pulse" />
              <span className="hero__badge-text">Available for Projects &amp; Collaborations</span>
            </div>

            <p className="hero__greeting hero__reveal hero__reveal--2">
              <Sparkles size={14} className="hero__greeting-sparkle" />
              <span>Hello, I&#39;m</span>
            </p>

            <h1 className="hero__name hero__reveal hero__reveal--3">
              SAFWAN ALI
            </h1>

            <div className="hero__tagline-wrapper hero__reveal hero__reveal--4">
              <p className="hero__tagline">
                Digital Marketer <span className="hero__tagline-sep">&amp;</span> Web Developer
              </p>
            </div>

            <p className="hero__intro hero__reveal hero__reveal--5">
              I craft modern, responsive websites and creative digital marketing strategies that
              help brands stand out and connect with their audience.
            </p>

            <div className="hero__buttons hero__reveal hero__reveal--6">
              <button
                className="btn btn--primary"
                onClick={() => scrollTo('projects')}
                aria-label="Explore My Work"
              >
                <Compass size={18} />
                Explore My Work
              </button>
              <button
                className="btn btn--outline"
                onClick={() => scrollTo('contact')}
                aria-label="Contact Me"
              >
                <Mail size={18} />
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        className="hero__scroll-indicator"
        onClick={() => scrollTo('about')}
        role="button"
        tabIndex={0}
        aria-label="Scroll to About Me section"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') scrollTo('about')
        }}
      >
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-dot" />
        </div>
        <span className="hero__scroll-label">Scroll Down</span>
        <ArrowDown size={14} className="hero__scroll-arrow" />
      </div>
    </section>
  )
}
