import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { Palette, Globe, Sparkles, CheckCircle2 } from 'lucide-react'

const PILLARS = [
  {
    icon: Palette,
    title: 'Intuitive Web Design',
    desc: 'Crafting thoughtful user interfaces that balance refined aesthetics with effortless usability and purposeful visual storytelling.',
  },
  {
    icon: Globe,
    title: 'Digital Marketing Strategy',
    desc: 'Focusing on strategic reach, audience engagement, and campaign clarity that effectively connects brands with their target communities.',
  },
  {
    icon: Sparkles,
    title: 'Creative Technology',
    desc: 'Exploring modern web capabilities, interactive 3D elements, and responsive architectures to deliver memorable digital moments.',
  },
]

const PHILOSOPHIES = [
  'Aesthetic elegance grounded in structural usability',
  'Clean, responsive design optimized across all screen sizes',
  'Data-aware creative marketing that respects user attention',
  'Continuous learning and mastery of modern digital tools',
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          subtitle="Background & Vision"
          title="About Me"
        />

        <div className="about__layout">
          {/* Narrative Column */}
          <AnimatedSection className="about__narrative-col">
            <div className="about__bio-card">
              <span className="about__tag">Digital Marketer &amp; Web Developer</span>
              <h3 className="about__headline">
                Creating modern websites and digital marketing solutions.
              </h3>

              <p className="about__text">
                I&#39;m <strong>Safwan Ali</strong>, a Digital Marketer and Web Developer. I work
                on creating modern websites and digital marketing solutions.
              </p>

              <p className="about__text">
                Alongside my professional interests, I have completed{' '}
                <strong>Hifz-ul-Qur&#39;an</strong> and am currently pursuing{' '}
                <strong>Saquafi studies</strong> at <strong>Calicut Markaz</strong>.
              </p>

              <div className="about__principles">
                <h4 className="about__principles-title">Guiding Principles</h4>
                <ul className="about__principles-list">
                  {PHILOSOPHIES.map((p) => (
                    <li key={p} className="about__principle-item">
                      <CheckCircle2 size={16} className="about__principle-check" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Pillars Cards Column */}
          <div className="about__pillars-col">
            {PILLARS.map((item, i) => {
              const Icon = item.icon
              return (
                <AnimatedSection
                  key={item.title}
                  delay={i * 120}
                  className="about__pillar-wrapper"
                >
                  <TiltCard className="about__pillar-card" maxTilt={7} scale={1.02}>
                    <div className="about__pillar-icon-box">
                      <Icon size={26} className="about__pillar-icon" />
                    </div>
                    <div className="about__pillar-info">
                      <h4 className="about__pillar-title">{item.title}</h4>
                      <p className="about__pillar-desc">{item.desc}</p>
                    </div>
                  </TiltCard>
                </AnimatedSection>
              )
            })}
          </div>
        </div>

        {/* Editorial Quote Highlight Card */}
        <AnimatedSection delay={180} className="about__quote-wrapper">
          <div className="about__quote-card">
            <div className="about__quote-glow" aria-hidden="true" />
            <span className="about__quote-mark" aria-hidden="true">&ldquo;</span>
            <span className="about__quote-label">MY APPROACH</span>
            <h3 className="about__quote-heading">
              Continuous learning. Meaningful growth.
            </h3>
            <p className="about__quote-text">
              I believe in continuous learning and improving my skills.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
