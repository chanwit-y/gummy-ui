import type { IProjectRepository, IStorageAdapter, ProjectData } from './types';

export class ProjectRepository implements IProjectRepository {
  constructor(private readonly adapter: IStorageAdapter) {}

  list(): Promise<ProjectData[]> {
    return this.adapter.listProjects();
  }

  findById(id: string): Promise<ProjectData | null> {
    return this.adapter.getProject(id);
  }
}
