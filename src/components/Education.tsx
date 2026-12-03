import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { BookOpen, GraduationCap, CheckCircle2, Clock, Building2 } from 'lucide-react'

interface Qualification {
  title: string
  status: string
  isCompleted: boolean
  detailLabel?: string
  detailText: string
  icon: typeof BookOpen
}

const QUALIFICATIONS: Qualification[] = [
  {
    title: "Hifz-ul-Qur'an",
    status: 'Completed',
    isCompleted: true,
    detailText: "Memorisation of the Holy Qur'an.",
    icon: BookOpen,
  },
  {
    title: 'Saquafi Studies',
    status: 'Currently Pursuing',
    isCompleted: false,
    detailLabel: 'Institution',
    detailText: 'Calicut Markaz.',
    icon: GraduationCap,
  },
]

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading
          subtitle="Academic &amp; Spiritual Foundation"
          title="Education & Qualifications"
        />

        <div className="education__grid">
          {QUALIFICATIONS.map((item, idx) => {
            const Icon = item.icon
            return (
              <AnimatedSection
                key={item.title}
                delay={idx * 120}
                className="education__item-wrapper"
              >
                <TiltCard className="education__card" maxTilt={7} scale={1.02}>
                  <div className="education__card-top">
                    <div className="education__icon-box">
                      <Icon size={26} className="education__icon" />
                    </div>

                    <span
                      className={`education__status ${
                        item.isCompleted
                          ? 'education__status--completed'
                          : 'education__status--pursuing'
                      }`}
                    >
                      {item.isCompleted ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <Clock size={13} />
                      )}
                      <span>{item.status}</span>
                    </span>
                  </div>

                  <h3 className="education__title">{item.title}</h3>

                  {item.detailLabel ? (
                    <div className="education__institution">
                      <Building2 size={15} className="education__institution-icon" />
                      <span>
                        <strong>{item.detailLabel}:</strong> {item.detailText}
                      </span>
                    </div>
                  ) : (
                    <p className="education__desc">{item.detailText}</p>
                  )}
                </TiltCard>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
