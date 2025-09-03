import type { Project } from '../types'

export class ProjectService {
  private projects: Project[] = []

  async getProjects(): Promise<Project[]> {
    return this.projects
  }

  async getProjectById(id: string): Promise<Project | null> {
    return this.projects.find(project => project.id === id) || null
  }

  async createProject(project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> {
    const now = new Date()
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    }
    this.projects.push(newProject)
    return newProject
  }

  async updateProject(id: string, updates: Partial<Omit<Project, 'id' | 'createdAt'>>): Promise<Project | null> {
    const index = this.projects.findIndex(project => project.id === id)
    if (index === -1) return null

    this.projects[index] = { 
      ...this.projects[index], 
      ...updates, 
      updatedAt: new Date() 
    }
    return this.projects[index]
  }

  async deleteProject(id: string): Promise<boolean> {
    const index = this.projects.findIndex(project => project.id === id)
    if (index === -1) return false

    this.projects.splice(index, 1)
    return true
  }
}
