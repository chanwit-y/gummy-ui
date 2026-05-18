import type { Config, PageMeta, Bin, BinType, ApiDef, ModelDef } from '../types';
import type { ProjectData } from '../repositories/types';

// ---------------------------------------------------------------------------
// Service interfaces — business logic layer
//
// Services orchestrate domain operations that may span multiple repositories,
// apply validation, or perform transformations before persistence.
// ---------------------------------------------------------------------------

export interface IProjectService {
  list(): Promise<ProjectData[]>;
  getById(id: string): Promise<ProjectData | null>;
  create(name: string): Promise<ProjectData>;
  update(id: string, data: Partial<Pick<ProjectData, 'name' | 'version'>>): Promise<ProjectData>;
  remove(id: string): Promise<void>;
}

export interface IPageService {
  listByProject(projectId: string): Promise<PageMeta[]>;
  getByKey(projectId: string, pageKey: string): Promise<PageMeta | null>;
  create(projectId: string, input: CreatePageInput): Promise<PageMeta>;
  update(projectId: string, pageKey: string, input: UpdatePageInput): Promise<PageMeta>;
  remove(projectId: string, pageKey: string): Promise<void>;
  duplicate(projectId: string, sourcePageKey: string, newName: string): Promise<PageMeta>;
}

export interface IConfigService {
  get(projectId: string, pageKey: string): Promise<Config | null>;
  save(projectId: string, pageKey: string, config: Config): Promise<void>;

  // Bin operations
  addBin(config: Config, containerName: string, binType: BinType, atIndex?: number): Config;
  removeBin(config: Config, containerName: string, binId: string): Config;
  reorderBins(config: Config, containerName: string, activeId: string, overId: string): Config;
  updateBin(config: Config, binId: string, updates: Partial<Bin>): Config;

  // Container operations
  addContainer(config: Config, name: string): Config;
  removeContainer(config: Config, name: string): Config;

  // Model & API operations
  setModel(config: Config, key: string, model: ModelDef): Config;
  removeModel(config: Config, key: string): Config;
  setApi(config: Config, key: string, api: ApiDef): Config;
  removeApi(config: Config, key: string): Config;
}

// ---------------------------------------------------------------------------
// Input types
// ---------------------------------------------------------------------------

export interface CreatePageInput {
  name: string;
  route: string;
  description?: string;
  tags?: string[];
}

export interface UpdatePageInput {
  name?: string;
  route?: string;
  description?: string;
  status?: PageMeta['status'];
  tags?: string[];
}

// ---------------------------------------------------------------------------
// DI bundle — what gets injected via React Context
// ---------------------------------------------------------------------------

export interface Services {
  project: IProjectService;
  page: IPageService;
  config: IConfigService;
}
