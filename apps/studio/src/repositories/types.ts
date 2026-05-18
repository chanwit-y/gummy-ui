import type { Config, PageMeta } from '../types';

// ---------------------------------------------------------------------------
// Shared domain types
// ---------------------------------------------------------------------------

export interface ProjectData {
  id: string;
  name: string;
  version: string;
}

// ---------------------------------------------------------------------------
// Storage Adapter — low-level persistence abstraction
//
// Each adapter (mock, database, API) implements this interface.
// Repositories depend on this interface, never on a concrete adapter.
// ---------------------------------------------------------------------------

export interface IStorageAdapter {
  // Projects
  listProjects(): Promise<ProjectData[]>;
  getProject(id: string): Promise<ProjectData | null>;

  // Pages (metadata only — no config payload)
  listPages(projectId: string): Promise<PageMeta[]>;
  getPage(projectId: string, pageKey: string): Promise<PageMeta | null>;

  // Full page config (assembled from normalized storage)
  getConfig(projectId: string, pageKey: string): Promise<Config | null>;
  saveConfig(projectId: string, pageKey: string, config: Config): Promise<void>;
}

// ---------------------------------------------------------------------------
// Repository interfaces — domain-level operations
// ---------------------------------------------------------------------------

export interface IProjectRepository {
  list(): Promise<ProjectData[]>;
  findById(id: string): Promise<ProjectData | null>;
}

export interface IPageRepository {
  listByProject(projectId: string): Promise<PageMeta[]>;
  findByKey(projectId: string, pageKey: string): Promise<PageMeta | null>;
}

export interface IConfigRepository {
  get(projectId: string, pageKey: string): Promise<Config | null>;
  save(projectId: string, pageKey: string, config: Config): Promise<void>;
}

// ---------------------------------------------------------------------------
// DI bundle — what gets injected via React Context
// ---------------------------------------------------------------------------

export interface Repositories {
  project: IProjectRepository;
  page: IPageRepository;
  config: IConfigRepository;
}
