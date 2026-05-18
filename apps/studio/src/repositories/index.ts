export type { IConfigRepository, IPageRepository, IProjectRepository, IStorageAdapter, ProjectData, Repositories } from './types';
export { ConfigRepository } from './ConfigRepository';
export { PageRepository } from './PageRepository';
export { ProjectRepository } from './ProjectRepository';
export { FetchStorageAdapter } from './adapters/fetch.adapter';
// DatabaseStorageAdapter uses better-sqlite3 (native Node module) — import it
// directly from './adapters/database.adapter' in server-only code (API routes).
export { RepositoryProvider, useConfigRepository, usePageRepository, useProjectRepository } from './context';
