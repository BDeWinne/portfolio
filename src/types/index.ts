export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location?: string
  description: string
  highlights?: string[]
  technologies?: string[]
}

export type ProjectStatus = 'shipped' | 'in-development' | 'template'

export interface Project {
  id: string
  name: string
  description: string
  stack: string[]
  status: ProjectStatus
  featured: boolean
  image?: string
  links?: {
    demo?: string
    repo?: string
  }
}
