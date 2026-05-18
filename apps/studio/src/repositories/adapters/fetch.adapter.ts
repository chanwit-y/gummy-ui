import type { Config, PageMeta } from '../../types';
import type { IStorageAdapter, ProjectData } from '../types';

export class FetchStorageAdapter implements IStorageAdapter {
  async listProjects(): Promise<ProjectData[]> {
    const res = await fetch('/api/projects');
    return res.json();
  }

  async getProject(id: string): Promise<ProjectData | null> {
    const res = await fetch(`/api/projects/${id}`);
    if (!res.ok) return null;
    return res.json();
  }

  async listPages(projectId: string): Promise<PageMeta[]> {
    const res = await fetch(`/api/projects/${projectId}/pages`);
    return res.json();
  }

  async getPage(projectId: string, pageKey: string): Promise<PageMeta | null> {
    const res = await fetch(`/api/projects/${projectId}/pages/${pageKey}`);
    if (!res.ok) return null;
    return res.json();
  }

  async getConfig(projectId: string, pageKey: string): Promise<Config | null> {
    const res = await fetch(`/api/projects/${projectId}/pages/${pageKey}/config`);
    if (!res.ok) return null;
    return res.json();
  }

  async saveConfig(projectId: string, pageKey: string, config: Config): Promise<void> {
    await fetch(`/api/projects/${projectId}/pages/${pageKey}/config`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config),
    });
  }
}
