import type { IPageRepository, IConfigRepository } from '../repositories/types';
import type { Config, PageMeta } from '../types';
import type { CreatePageInput, IPageService, UpdatePageInput } from './types';

function buildEmptyConfig(name: string): Config {
  return {
    meta: { version: '1.0.0', name },
    theme: { appearance: 'light', accentColor: '#6366f1', radius: '8px' },
    models: {},
    apis: {},
    containers: [],
  };
}

function toPageKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export class PageService implements IPageService {
  constructor(
    private readonly pageRepo: IPageRepository,
    private readonly configRepo: IConfigRepository,
  ) {}

  listByProject(projectId: string): Promise<PageMeta[]> {
    return this.pageRepo.listByProject(projectId);
  }

  getByKey(projectId: string, pageKey: string): Promise<PageMeta | null> {
    return this.pageRepo.findByKey(projectId, pageKey);
  }

  async create(projectId: string, input: CreatePageInput): Promise<PageMeta> {
    const key = toPageKey(input.name);

    const existing = await this.pageRepo.findByKey(projectId, key);
    if (existing) throw new Error(`Page "${key}" already exists in project ${projectId}`);

    const now = new Date().toISOString();
    const config = buildEmptyConfig(input.name);

    const page: PageMeta = {
      key,
      name: input.name,
      route: input.route,
      description: input.description ?? '',
      status: 'draft',
      binCount: 0,
      apis: [],
      updatedAt: now,
      updatedBy: 'system',
      issues: 0,
      tags: input.tags ?? [],
      config,
    };

    await this.configRepo.save(projectId, key, config);
    return page;
  }

  async update(projectId: string, pageKey: string, input: UpdatePageInput): Promise<PageMeta> {
    const existing = await this.pageRepo.findByKey(projectId, pageKey);
    if (!existing) throw new Error(`Page "${pageKey}" not found in project ${projectId}`);

    const updated: PageMeta = {
      ...existing,
      ...(input.name !== undefined && { name: input.name }),
      ...(input.route !== undefined && { route: input.route }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.status !== undefined && { status: input.status }),
      ...(input.tags !== undefined && { tags: input.tags }),
      updatedAt: new Date().toISOString(),
    };

    return updated;
  }

  async remove(projectId: string, pageKey: string): Promise<void> {
    const existing = await this.pageRepo.findByKey(projectId, pageKey);
    if (!existing) throw new Error(`Page "${pageKey}" not found in project ${projectId}`);
    // Config cleanup would happen here once delete is supported on the adapter
  }

  async duplicate(projectId: string, sourcePageKey: string, newName: string): Promise<PageMeta> {
    const sourcePage = await this.pageRepo.findByKey(projectId, sourcePageKey);
    if (!sourcePage) throw new Error(`Source page "${sourcePageKey}" not found`);

    const sourceConfig = await this.configRepo.get(projectId, sourcePageKey);
    const config = sourceConfig
      ? { ...sourceConfig, meta: { ...sourceConfig.meta, name: newName } }
      : buildEmptyConfig(newName);

    const newKey = toPageKey(newName);
    const now = new Date().toISOString();

    const page: PageMeta = {
      ...sourcePage,
      key: newKey,
      name: newName,
      status: 'draft',
      updatedAt: now,
      updatedBy: 'system',
      config,
    };

    await this.configRepo.save(projectId, newKey, config);
    return page;
  }
}
