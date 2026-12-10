import SectionHeading from './SectionHeading'
import AnimatedSection from './AnimatedSection'
import TiltCard from './TiltCard'
import { useState } from 'react'
import {
  TrendingUp,
  Code2,
  Palette,
  Share2,
  Target,
  FileText,
  Search,
  Megaphone,
  Layout,
  Smartphone,
  Terminal,
  Box,
  type LucideIcon,
} from 'lucide-react'

type SkillCategory = 'Digital Marketing' | 'Web Development'

interface SkillItem {
  name: string
  description: string
  icon: LucideIcon
}

interface SkillGroup {
  category: SkillCategory
  icon: LucideIcon
  items: SkillItem[]
}

interface DigitalMarketingSubGroup {
  title: string
  subtitle: string
  icon: LucideIcon
  skills: string[]
}

const DIGITAL_MARKETING_GROUPS: DigitalMarketingSubGroup[] = [
  {
    title: 'Social Media Marketing (SMM)',
    subtitle: 'Organic growth & community engagement',
    icon: Share2,
    skills: [
      'Instagram Marketing',
      'Facebook Marketing',
      'Content Strategy',
      'Social Media Management',
    ],
  },
  {
    title: 'Search Engine Optimization (SEO)',
    subtitle: 'Organic visibility & search rankings',
    icon: Search,
    skills: [
      'On-Page SEO',
      'Off-Page SEO',
      'Technical SEO',
      'Keyword Research',
    ],
  },
  {
    title: 'Search Engine Marketing (SEM)',
    subtitle: 'Paid search & intent-driven traffic',
    icon: Target,
    skills: [
      'Google Ads',
      'Search Campaigns',
      'PPC Advertising',
    ],
  },
  {
    title: 'Meta Ads',
    subtitle: 'Paid social & conversion campaigns',
    icon: Megaphone,
    skills: [
      'Facebook Ads',
      'Instagram Ads',
      'Campaign Management',
      'Audience Targeting',
    ],
  },
  {
    title: 'Content Marketing',
    subtitle: 'Brand storytelling & creative production',
    icon: FileText,
    skills: [
      'Content Planning',
      'Copywriting',
      'Content Creation',
      'Canva',
    ],
  },
  {
    title: 'Creative Tools',
    subtitle: 'Visual design & short-form video',
    icon: Palette,
    skills: [
      'Canva',
      'CapCut',
      'VN',
    ],
  },
]

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Digital Marketing',
    icon: TrendingUp,
    items: [],
  },
  {
    category: 'Web Development',
    icon: Code2,
    items: [
      {
        name: 'HTML5 & Modern CSS3',
        description: 'Semantic markup, Flexbox, CSS Grid & keyframes',
        icon: Layout,
      },
      {
        name: 'Responsive Web Design',
        description: 'Mobile-first fluid layouts & cross-browser styling',
        icon: Smartphone,
      },
      {
        name: 'JavaScript (ES6+)',
        description: 'Modern syntax, DOM manipulation & API handling',
        icon: Terminal,
      },
      {
        name: 'React & Three.js Basics',
        description: 'Component composition & interactive 3D elements',
        icon: Box,
      },
    ],
  },
]

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'All' | SkillCategory>('All')

  const visibleGroups =
    activeTab === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeTab)

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          subtitle="Core Capabilities"
          title="Skills & Tools"
        />

        {/* Category Filters */}
        <div className="skills__tabs">
          {(['All', 'Digital Marketing', 'Web Development'] as const).map(
            (tab) => {
              const matchedGroup = SKILL_GROUPS.find((g) => g.category === tab)
              const Icon = matchedGroup?.icon

              return (
                <button
                  key={tab}
                  className={`skills__tab-btn ${activeTab === tab ? 'skills__tab-btn--active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {Icon && <Icon size={16} />}
                  <span>{tab}</span>
                </button>
              )
            }
          )}
        </div>

        {/* Grouped Animated Skill Cards */}
        <div className="skills__groups">
          {visibleGroups.map((group) => {
            const GroupIcon = group.icon
            return (
              <div key={group.category} className="skills__group">
                <div className="skills__group-header">
                  <div className="skills__group-icon">
                    <GroupIcon size={18} />
                  </div>
                  <h3 className="skills__group-title">{group.category}</h3>
                  <div className="skills__group-line" aria-hidden="true" />
                </div>

                {group.category === 'Digital Marketing' ? (
                  <div className="skills__dm-grid">
                    {DIGITAL_MARKETING_GROUPS.map((subGroup, idx) => {
                      const SubIcon = subGroup.icon
                      return (
                        <AnimatedSection
                          key={subGroup.title}
                          delay={idx * 55}
                          className="skill-wrapper"
                        >
                          <TiltCard className="skill-card skill-card--dm" maxTilt={5} scale={1.015}>
                            <div className="skill-card__dm-header">
                              <div className="skill-card__icon-box skill-card__icon-box--sm">
                                <SubIcon size={18} className="skill-card__icon" />
                              </div>
                              <div className="skill-card__content">
                                <h4 className="skill-card__name">{subGroup.title}</h4>
                                <p className="skill-card__desc">{subGroup.subtitle}</p>
                              </div>
                            </div>
                            <ul className="skill-card__tags" aria-label={subGroup.title}>
                              {subGroup.skills.map((skillName) => (
                                <li key={skillName} className="skill-card__tag">
                                  <span className="skill-card__tag-dot" aria-hidden="true" />
                                  <span>{skillName}</span>
                                </li>
                              ))}
                            </ul>
                          </TiltCard>
                        </AnimatedSection>
                      )
                    })}
                  </div>
                ) : (
                  <div className="skills__grid">
                    {group.items.map((skill, idx) => {
                      const SkillIcon = skill.icon
                      return (
                        <AnimatedSection
                          key={skill.name}
                          delay={idx * 70}
                          className="skill-wrapper"
                        >
                          <TiltCard className="skill-card" maxTilt={7} scale={1.02}>
                            <div className="skill-card__icon-box">
                              <SkillIcon size={22} className="skill-card__icon" />
                            </div>
                            <div className="skill-card__content">
                              <h4 className="skill-card__name">{skill.name}</h4>
                              <p className="skill-card__desc">{skill.description}</p>
                            </div>
                          </TiltCard>
                        </AnimatedSection>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
