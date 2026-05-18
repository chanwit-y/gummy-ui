import type { IProjectRepository, ProjectData } from '../repositories/types';
import type { IProjectService } from './types';

export class ProjectService implements IProjectService {
  constructor(private readonly repo: IProjectRepository) {}

  list(): Promise<ProjectData[]> {
    return this.repo.list();
  }

  getById(id: string): Promise<ProjectData | null> {
    return this.repo.findById(id);
  }

  async create(name: string): Promise<ProjectData> {
    const project: ProjectData = {
      id: crypto.randomUUID(),
      name,
      version: '1.0.0',
    };
    // TODO: persist via adapter when write support is added to IProjectRepository
    return project;
  }

  async update(id: string, data: Partial<Pick<ProjectData, 'name' | 'version'>>): Promise<ProjectData> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new Error(`Project not found: ${id}`);
    const updated: ProjectData = { ...existing, ...data };
    return updated;
  }

  async remove(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new Error(`Project not found: ${id}`);
    // TODO: cascade delete pages/configs when write support is added
  }
}
