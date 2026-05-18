import type { PageMeta } from '../types';
import type { IPageRepository, IStorageAdapter } from './types';

export class PageRepository implements IPageRepository {
  constructor(private readonly adapter: IStorageAdapter) {}

  listByProject(projectId: string): Promise<PageMeta[]> {
    return this.adapter.listPages(projectId);
  }

  findByKey(projectId: string, pageKey: string): Promise<PageMeta | null> {
    return this.adapter.getPage(projectId, pageKey);
  }
}
