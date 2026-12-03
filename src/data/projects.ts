export interface Project {
  title: string
  subtitle?: string
  category: string
  description: string
  tags: string[]
  image: string
  liveUrl?: string
  githubUrl?: string
  isFeatured?: boolean
}

/**
 * Add new projects by appending an entry to this array.
 * Save preview images in `public/projects/` and reference them as `/projects/filename.png`.
 */
export const PROJECTS: Project[] = [
  {
    title: 'Zubi Craftique',
    subtitle: 'Handcrafted Gifts & Hampers Showcase',
    category: 'Website Design & Development',
    description:
      'A handcrafted gifts and hampers website designed to showcase creative products and make customer enquiries easier.',
    tags: ['Website Design', 'Responsive UI', 'Handcrafted Hampers', 'Product Showcase'],
    image: '/projects/zubi-craftique.png',
    liveUrl: 'https://handicraftsafe.vercel.app',
    isFeatured: true,
  },
  {
    title: 'SSF NANDAVARA UNIT',
    subtitle: 'Digital Membership Management Portal',
    category: 'Full-Stack Web Application',
    description:
      'A digital membership management portal developed for SSF Nandavara Unit for the 2026–2027 period, designed to simplify membership registration and management.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image: '/projects/ssf-nandavara.png',
    liveUrl: 'https://ssf-nandavara.vercel.app/',
  },
]
