export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  link?: string
  github?: string
  image?: string
}

export interface Skill {
  name: string
  level: number // 1-5
  category: 'frontend' | 'backend' | 'tools' | 'other'
}

export interface Experience {
  id: number
  role: string
  company: string
  period: string
  description: string[]
  type: 'work' | 'education'
}

export interface SocialLink {
  platform: string
  url: string
  icon: string
}
