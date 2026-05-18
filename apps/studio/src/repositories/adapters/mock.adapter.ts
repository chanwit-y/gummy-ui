import type { Config, PageMeta } from '../../types';
import type { IStorageAdapter, ProjectData } from '../types';

const MOCK_PROJECT: ProjectData = {
  id: 'mock-project-1',
  name: 'Mock Project',
  version: '1.0.0',
};

export class MockStorageAdapter implements IStorageAdapter {
  private pages: PageMeta[] = [];
  private configs = new Map<string, Config>();

  async listProjects(): Promise<ProjectData[]> {
    return [MOCK_PROJECT];
  }

  async getProject(id: string): Promise<ProjectData | null> {
    return id === MOCK_PROJECT.id ? MOCK_PROJECT : null;
  }

  async listPages(_projectId: string): Promise<PageMeta[]> {
    return this.pages.map(({ config: _config, ...rest }) => ({ ...rest, config: null }));
  }

  async getPage(_projectId: string, pageKey: string): Promise<PageMeta | null> {
    const page = this.pages.find(p => p.key === pageKey);
    if (!page) return null;
    const { config: _config, ...rest } = page;
    return { ...rest, config: null };
  }

  async getConfig(_projectId: string, pageKey: string): Promise<Config | null> {
    return this.configs.get(pageKey) ?? null;
  }

  async saveConfig(_projectId: string, pageKey: string, config: Config): Promise<void> {
    this.configs.set(pageKey, config);
  }
}
