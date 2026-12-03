import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import {
  MonitorSmartphone,
  Code2,
  Megaphone,
  PenTool,
  ArrowRight,
} from 'lucide-react'

interface ServiceItem {
  icon: typeof MonitorSmartphone
  title: string
  tag: string
  image: string
  imageAlt: string
  desc: string
  highlights: string[]
}

const SERVICES: ServiceItem[] = [
  {
    icon: MonitorSmartphone,
    title: 'Website Design',
    tag: 'UI / UX & Aesthetics',
    image: '/services/website-design.jpg',
    imageAlt: 'UI/UX website design mockups and wireframes on a dark minimalist desk',
    desc: 'Bespoke, visually compelling website designs tailored to reflect your unique brand identity with intuitive user flows and refined typography.',
    highlights: ['Wireframing & Prototyping', 'Modern Aesthetic Direction', 'User-Centric Layouts'],
  },
  {
    icon: Code2,
    title: 'Responsive Development',
    tag: 'Modern Web Engineering',
    image: '/services/responsive-development.jpg',
    imageAlt: 'Modern responsive websites displayed on desktop, laptop, and mobile screens',
    desc: 'Pixel-perfect, ultra-fast websites engineered to deliver seamless interactive experiences across desktop, tablet, and mobile devices.',
    highlights: ['Cross-Device Fluidity', 'Clean Modular Code', 'Fast Performance'],
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    tag: 'Audience & Growth',
    image: '/services/digital-marketing.jpg',
    imageAlt: 'Digital campaign analytics and marketing performance dashboard on a dark display',
    desc: 'Strategic, data-informed digital marketing campaigns crafted to amplify brand awareness, engage target audiences, and drive measurable conversions.',
    highlights: ['Campaign Strategy', 'Audience Targeting', 'Analytics & Optimization'],
  },
  {
    icon: PenTool,
    title: 'Social Media Design',
    tag: 'Visual Identity',
    image: '/services/social-media-design.jpg',
    imageAlt: 'Social media content creation and campaign visual layouts on tablet and smartphone',
    desc: 'Scroll-stopping social media creatives, banner kits, and design templates engineered to maintain visual consistency and spark community engagement.',
    highlights: ['High-Impact Visuals', 'Brand-Consistent Assets', 'Content Packaging'],
  },
]

export default function Services() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeading
          subtitle="Specialized Offerings"
          title="Services & Capabilities"
        />

        <div className="services__grid">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <AnimatedSection
                key={s.title}
                delay={i * 90}
                className="service-wrapper"
              >
                <TiltCard className="service-card" maxTilt={8} scale={1.02}>
                  <div className="service-card__media">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="service-card__img"
                      loading="lazy"
                    />
                  </div>

                  <div className="service-card__top">
                    <div className="service-card__icon-box">
                      <Icon size={28} className="service-card__icon" />
                    </div>
                    <span className="service-card__tag">{s.tag}</span>
                  </div>

                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>

                  <ul className="service-card__highlights">
                    {s.highlights.map((h) => (
                      <li key={h} className="service-card__highlight-item">
                        <span className="service-card__bullet" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="service-card__cta"
                    onClick={scrollToContact}
                    aria-label={`Inquire about ${s.title}`}
                  >
                    <span>Discuss Project</span>
                    <ArrowRight size={14} className="service-card__cta-arrow" />
                  </button>
                </TiltCard>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
