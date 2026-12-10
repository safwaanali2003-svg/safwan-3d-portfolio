import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { ArrowRight } from 'lucide-react'

type ServiceAccent = 'blue' | 'purple' | 'teal' | 'gold'

interface ServiceItem {
  title: string
  tag: string
  accent: ServiceAccent
  image: string
  imageAlt: string
  desc: string
  highlights: string[]
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Digital Marketing',
    tag: 'Audience & Growth',
    accent: 'blue',
    image: '/services/digital-marketing.jpg',
    imageAlt: 'Laptop displaying live digital marketing analytics and performance metrics',
    desc: 'Strategic, data-informed digital marketing campaigns crafted to amplify brand awareness, engage target audiences, and drive measurable conversions.',
    highlights: ['Campaign Strategy', 'Audience Targeting', 'Analytics & Optimization'],
  },
  {
    title: 'Website Development',
    tag: 'Modern Web Engineering',
    accent: 'purple',
    image: '/services/website-development.jpg',
    imageAlt: 'Laptop screen showing modern website development code in a dark editor',
    desc: 'Pixel-perfect, ultra-fast websites engineered to deliver seamless interactive experiences across desktop, tablet, and mobile devices.',
    highlights: ['Cross-Device Fluidity', 'Clean Modular Code', 'Fast Performance'],
  },
  {
    title: 'Meta Ads & Advertising',
    tag: 'Paid Social & Reach',
    accent: 'teal',
    image: '/services/meta-ads.jpg',
    imageAlt: 'Smartphone screen showcasing Instagram, Facebook, and social advertising platforms',
    desc: 'Targeted Instagram and Facebook ad campaigns designed with scroll-stopping creatives, audience segmentation, and clear conversion tracking.',
    highlights: ['Instagram & Facebook Ads', 'Creative Ad Testing', 'Conversion Tracking'],
  },
  {
    title: 'Creative Design',
    tag: 'UI / UX & Brand Visuals',
    accent: 'gold',
    image: '/services/creative-design.jpg',
    imageAlt: 'Creative studio desk with color palette swatches, tablet, and digital stylus',
    desc: 'Bespoke website interfaces, social media creatives, and brand visual assets crafted with refined typography and cohesive visual identity.',
    highlights: ['UI / UX Layouts', 'Social Media Creatives', 'Brand Visual Identity'],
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
          {SERVICES.map((s, i) => (
            <AnimatedSection
              key={s.title}
              delay={i * 90}
              className="service-wrapper"
            >
              <TiltCard
                className={`service-card service-card--${s.accent}`}
                maxTilt={7}
                scale={1.02}
              >
                <div className="service-card__media">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    className="service-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="service-card__tag">{s.tag}</span>
                </div>

                <div className="service-card__content">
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
                    <ArrowRight size={15} className="service-card__cta-arrow" />
                  </button>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
