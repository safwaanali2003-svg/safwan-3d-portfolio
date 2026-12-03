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
  Layout,
  Smartphone,
  Terminal,
  Box,
  type LucideIcon,
} from 'lucide-react'

type SkillCategory = 'Digital Marketing' | 'Web Development' | 'Creative Tools'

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

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Digital Marketing',
    icon: TrendingUp,
    items: [
      {
        name: 'Social Media Marketing',
        description: 'Organic engagement, content calendars & promotion',
        icon: Share2,
      },
      {
        name: 'Digital Campaign Planning',
        description: 'Audience targeting, creative angles & conversions',
        icon: Target,
      },
      {
        name: 'Content Strategy',
        description: 'Audience-first messaging & brand storytelling',
        icon: FileText,
      },
      {
        name: 'SEO Fundamentals',
        description: 'On-page structure, metadata & discoverability',
        icon: Search,
      },
    ],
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
  {
    category: 'Creative Tools',
    icon: Palette,
    items: [],
  },
]

interface CreativeTool {
  name: string
  description: string
  logo: string
}

const CREATIVE_TOOLS: CreativeTool[] = [
  {
    name: 'Canva',
    description: 'Social media visuals, brand kits & marketing graphics',
    logo: '/skills/tools/canva.png',
  },
  {
    name: 'CapCut',
    description: 'Short-form video editing, reels & motion captions',
    logo: '/skills/tools/capcut.png',
  },
  {
    name: 'VN Video Editor',
    description: 'Multi-track video editing, transitions & color grading',
    logo: '/skills/tools/vn-video-editor.png',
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
          {(['All', 'Digital Marketing', 'Web Development', 'Creative Tools'] as const).map(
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

                {group.category === 'Creative Tools' ? (
                  <div className="skills__grid skills__grid--tools">
                    {CREATIVE_TOOLS.map((tool, idx) => (
                      <AnimatedSection
                        key={tool.name}
                        delay={idx * 80}
                        className="skill-wrapper"
                      >
                        <TiltCard className="tool-card" maxTilt={8} scale={1.03}>
                          <div className="tool-card__media">
                            <div className="tool-card__logo">
                              <img
                                src={tool.logo}
                                alt={`${tool.name} official logo`}
                                className="tool-card__img"
                                loading="lazy"
                              />
                            </div>
                          </div>
                          <h4 className="tool-card__name">{tool.name}</h4>
                          <p className="tool-card__desc">{tool.description}</p>
                        </TiltCard>
                      </AnimatedSection>
                    ))}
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
