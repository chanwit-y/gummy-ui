import type { Config } from '../types';
import type { IConfigRepository, IStorageAdapter } from './types';

export class ConfigRepository implements IConfigRepository {
  constructor(private readonly adapter: IStorageAdapter) {}

  get(projectId: string, pageKey: string): Promise<Config | null> {
    return this.adapter.getConfig(projectId, pageKey);
  }

  save(projectId: string, pageKey: string, config: Config): Promise<void> {
    return this.adapter.saveConfig(projectId, pageKey, config);
  }
}
