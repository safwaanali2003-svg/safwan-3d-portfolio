import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { ExternalLink, Sparkles, Globe } from 'lucide-react'

interface Project {
  title: string
  subtitle: string
  category: string
  description: string
  tags: string[]
  link: string
  isFeatured?: boolean
  image: string
  liveDomain?: string
}

const PROJECTS: Project[] = [
  {
    title: 'Zubi Craftique',
    subtitle: 'Handcrafted Gifts & Hampers Showcase',
    category: 'Website Design & Development',
    description:
      'A handcrafted gifts and hampers website designed to showcase creative products and make customer enquiries easier.',
    tags: ['Website Design', 'Responsive UI', 'Handcrafted Hampers', 'Product Showcase'],
    link: 'https://handicraftsafe.vercel.app',
    isFeatured: true,
    image: '/projects/zubi-craftique.png',
    liveDomain: 'handicraftsafe.vercel.app',
  },
  {
    title: 'SSF NANDAVARA UNIT',
    subtitle: 'Digital Membership Management Portal',
    category: 'Full-Stack Web Application',
    description:
      'A digital membership management portal developed for SSF Nandavara Unit for the 2026–2027 period, designed to simplify membership registration and management.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    link: 'https://ssf-nandavara.vercel.app/',
    isFeatured: false,
    image: '/projects/ssf-nandavara.png',
    liveDomain: 'ssf-nandavara.vercel.app',
  },
]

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
          {PROJECTS.map((p, i) => (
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
                  {p.liveDomain && (
                    <div className="project-card__browser-bar">
                      <div className="project-card__browser-dots">
                        <span className="project-card__browser-dot project-card__browser-dot--close" />
                        <span className="project-card__browser-dot project-card__browser-dot--min" />
                        <span className="project-card__browser-dot project-card__browser-dot--max" />
                      </div>
                      <div className="project-card__browser-url">
                        <Globe size={11} className="project-card__browser-icon" />
                        <span>{p.liveDomain}</span>
                      </div>
                    </div>
                  )}

                  <img
                    src={p.image}
                    alt={`${p.title} live website screenshot preview`}
                    className="project-card__img"
                    loading="lazy"
                  />

                  {/* Hover Overlay Button */}
                  <div className="project-card__overlay">
                    <a
                      href={p.link}
                      className="btn btn--small"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit live website for ${p.title}`}
                    >
                      <ExternalLink size={15} />
                      <span>Visit Live Website</span>
                    </a>
                  </div>
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-card__category">{p.category}</span>
                    {p.liveDomain && (
                      <span className="project-card__status-indicator">
                        <span className="project-card__status-dot" />
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__subtitle">{p.subtitle}</p>
                  <p className="project-card__desc">{p.description}</p>

                  <div className="project-card__tags">
                    {p.tags.map((tag) => (
                      <span key={tag} className="project-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__action-btn"
                    aria-label={`Open ${p.title} live website`}
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
