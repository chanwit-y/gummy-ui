import { arrayMove } from '@dnd-kit/sortable';
import type { ApiDef, Bin, BinType, Config, ModelDef } from '../types';
import type { IConfigRepository } from '../repositories/types';
import type { IConfigService } from './types';

export class ConfigService implements IConfigService {
  constructor(private readonly repo: IConfigRepository) {}

  get(projectId: string, pageKey: string): Promise<Config | null> {
    return this.repo.get(projectId, pageKey);
  }

  save(projectId: string, pageKey: string, config: Config): Promise<void> {
    return this.repo.save(projectId, pageKey, config);
  }

  // ---------------------------------------------------------------------------
  // Bin operations
  // ---------------------------------------------------------------------------

  addBin(config: Config, containerName: string, binType: BinType, atIndex?: number): Config {
    const newBin: Bin = {
      id: `bin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: binType,
      sm: 12,
      md: 12,
      lg: 12,
      xl: 12,
      element: {},
    };

    return {
      ...config,
      containers: config.containers.map(c => {
        if (c.name !== containerName) return c;
        const bins = [...c.bins];
        if (atIndex !== undefined) bins.splice(atIndex, 0, newBin);
        else bins.push(newBin);
        return { ...c, bins };
      }),
    };
  }

  removeBin(config: Config, containerName: string, binId: string): Config {
    return {
      ...config,
      containers: config.containers.map(c => {
        if (c.name !== containerName) return c;
        return { ...c, bins: c.bins.filter(b => b.id !== binId) };
      }),
    };
  }

  reorderBins(config: Config, containerName: string, activeId: string, overId: string): Config {
    return {
      ...config,
      containers: config.containers.map(c => {
        if (c.name !== containerName) return c;
        const from = c.bins.findIndex(b => b.id === activeId);
        const to = c.bins.findIndex(b => b.id === overId);
        if (from < 0 || to < 0) return c;
        return { ...c, bins: arrayMove(c.bins, from, to) };
      }),
    };
  }

  updateBin(config: Config, binId: string, updates: Partial<Bin>): Config {
    return {
      ...config,
      containers: config.containers.map(c => ({
        ...c,
        bins: c.bins.map(b => (b.id === binId ? { ...b, ...updates } : b)),
      })),
    };
  }

  // ---------------------------------------------------------------------------
  // Container operations
  // ---------------------------------------------------------------------------

  addContainer(config: Config, name: string): Config {
    const exists = config.containers.some(c => c.name === name);
    if (exists) throw new Error(`Container "${name}" already exists`);

    return {
      ...config,
      containers: [...config.containers, { name, bins: [] }],
    };
  }

  removeContainer(config: Config, name: string): Config {
    return {
      ...config,
      containers: config.containers.filter(c => c.name !== name),
    };
  }

  // ---------------------------------------------------------------------------
  // Model & API operations
  // ---------------------------------------------------------------------------

  setModel(config: Config, key: string, model: ModelDef): Config {
    return {
      ...config,
      models: { ...config.models, [key]: model },
    };
  }

  removeModel(config: Config, key: string): Config {
    const { [key]: _, ...rest } = config.models;
    return { ...config, models: rest };
  }

  setApi(config: Config, key: string, api: ApiDef): Config {
    return {
      ...config,
      apis: { ...config.apis, [key]: api },
    };
  }

  removeApi(config: Config, key: string): Config {
    const { [key]: _, ...rest } = config.apis;
    return { ...config, apis: rest };
  }
}
