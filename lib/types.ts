export interface ProjectChallenge {
  description: string
  requirements: string[]
}

export interface ProjectSolution {
  summary: string
  features: {
    title: string
    items: string[]
  }[]
}

export interface ProjectLearning {
  challenges: string[]
  quote?: string
}

export interface Project {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  // Campos estructurados para la vista detallada
  challenge?: ProjectChallenge
  solution?: ProjectSolution
  learning?: ProjectLearning
  tech: string[]
  tags: ProjectTag[]
  liveUrl?: string
  repoUrl?: string
  screenshots: string[]
  role: string
  date: string
}

export type ProjectTag = 'frontend' | 'backend' | 'fullstack'

export interface Locale {
  code: 'en' | 'es'
  name: string
}
