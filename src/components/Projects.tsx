import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { ExternalLink, Sparkles, Globe, Code2 } from 'lucide-react'
import { PROJECTS } from '../data/projects'

function getDomain(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

export default function Projects() {
  const gridModifier =
    PROJECTS.length === 1
      ? 'projects__grid--single'
      : PROJECTS.length === 2
      ? 'projects__grid--two'
      : ''

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          subtitle="Featured Portfolio"
          title="Selected Projects"
        />

        <div className={`projects__grid ${gridModifier}`}>
          {PROJECTS.map((p, i) => {
            const liveDomain = getDomain(p.liveUrl)
            const hasActions = Boolean(p.liveUrl || p.githubUrl)

            return (
              <AnimatedSection
                key={p.title}
                delay={i * 120}
                className={`project-wrapper ${p.isFeatured ? 'project-wrapper--featured' : ''}`}
              >
                <TiltCard className="project-card" maxTilt={6} scale={1.015}>
                  {p.isFeatured && (
                    <div className="project-card__badge">
                      <Sparkles size={12} />
                      <span>Featured Website</span>
                    </div>
                  )}

                  <div className="project-card__media">
                    {/* Browser Window Chrome Header */}
                    {liveDomain && (
                      <div className="project-card__browser-bar">
                        <div className="project-card__browser-dots">
                          <span className="project-card__browser-dot project-card__browser-dot--close" />
                          <span className="project-card__browser-dot project-card__browser-dot--min" />
                          <span className="project-card__browser-dot project-card__browser-dot--max" />
                        </div>
                        <div className="project-card__browser-url">
                          <Globe size={11} className="project-card__browser-icon" />
                          <span>{liveDomain}</span>
                        </div>
                      </div>
                    )}

                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      className="project-card__img"
                      loading="lazy"
                    />

                    {/* Hover Overlay Button */}
                    {p.liveUrl && (
                      <div className="project-card__overlay">
                        <a
                          href={p.liveUrl}
                          className="btn btn--small"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit live website for ${p.title}`}
                        >
                          <ExternalLink size={15} />
                          <span>Visit Live Website</span>
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="project-card__category">{p.category}</span>
                      {liveDomain && (
                        <span className="project-card__status-indicator">
                          <span className="project-card__status-dot" />
                          Live
                        </span>
                      )}
                    </div>

                    <h3 className="project-card__title">{p.title}</h3>
                    {p.subtitle && (
                      <p className="project-card__subtitle">{p.subtitle}</p>
                    )}
                    <p className="project-card__desc">{p.description}</p>

                    <div className="project-card__tags">
                      {p.tags.map((tag) => (
                        <span key={tag} className="project-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {hasActions && (
                      <div className="project-card__actions">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card__action-btn"
                            aria-label={`Open ${p.title} live website`}
                          >
                            <span>Visit Live Website</span>
                            <ExternalLink size={15} />
                          </a>
                        )}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card__github-btn"
                            aria-label={`View ${p.title} GitHub repository`}
                          >
                            <Code2 size={15} />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
