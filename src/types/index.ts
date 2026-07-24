export interface Experience {
  id: string
  role: string
  period: string
  location?: string
  description: string
  highlights?: string[]
  technologies?: string[]
}

export type ProjectStatus = 'shipped' | 'in-development' | 'template'

export type ProjectCategory = 'games' | 'web'

export interface Project {
  id: string
  name: string
  description: string
  stack: string[]
  status: ProjectStatus
  categories: ProjectCategory[]
  year?: number
  /** Short context badge, e.g. "Full-time work demo" — no employer name */
  context?: string
  featured: boolean
  image?: string
  links?: {
    demo?: string
    repo?: string
  }
}
