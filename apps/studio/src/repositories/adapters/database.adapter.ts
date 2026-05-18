import { and, eq, inArray } from 'drizzle-orm';
import { db } from '../../db';
import {
  apis,
  bins,
  containers,
  modelFields,
  models,
  pageApis,
  pageTags,
  pages,
  projectThemes,
  projects,
} from '../../db/drizzle-schema';
import type { BinElement, BinType, Config, HttpMethod, ModelDef, PageMeta } from '../../types';
import type { IStorageAdapter, ProjectData } from '../types';

// ---------------------------------------------------------------------------
// Helpers: assemble / disassemble Config ↔ DB rows
// ---------------------------------------------------------------------------

function assembleConfig(
  project: typeof projects.$inferSelect,
  theme: typeof projectThemes.$inferSelect | undefined,
  dbModels: (typeof models.$inferSelect)[],
  dbFields: (typeof modelFields.$inferSelect)[],
  dbApis: (typeof apis.$inferSelect)[],
  dbContainers: (typeof containers.$inferSelect)[],
  dbBins: (typeof bins.$inferSelect)[],
): Config {
  const modelsMap: Record<string, ModelDef> = {};
  for (const m of dbModels) {
    const fields = dbFields.filter(f => f.model_id === m.id);
    modelsMap[m.name] = Object.fromEntries(
      fields
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(f => {
          if (f.field_type === 'enum' && f.enum_values) {
            return [f.name, { type: 'enum', collection: f.enum_values as Record<string, string> }];
          }
          return [f.name, f.field_type];
        }),
    );
  }

  const apisMap: Record<string, { url: string; methods: HttpMethod; response?: string; parameter?: string; body?: string; withOptions: boolean }> = {};
  for (const a of dbApis) {
    apisMap[a.name] = {
      url: a.url,
      methods: a.method as HttpMethod,
      response: a.response_type ?? undefined,
      parameter: a.parameter ?? undefined,
      body: a.body_type ?? undefined,
      withOptions: a.with_options,
    };
  }

  const containersArr = dbContainers
    .sort((a, b) => a.sort_order - b.sort_order)
    .map(c => ({
      id: c.id,
      name: c.name,
      contextData: c.context_data ?? undefined,
      isAaary: c.is_array,
      bins: dbBins
        .filter(b => b.container_id === c.id)
        .sort((a, b) => a.sort_order - b.sort_order)
        .map(b => ({
          id: b.id,
          type: b.type as BinType,
          sm: b.col_sm,
          md: b.col_md,
          lg: b.col_lg,
          xl: b.col_xl,
          align: b.align ?? undefined,
          condition: b.condition ?? undefined,
          element: (b.element ?? {}) as BinElement,
        })),
    }));

  return {
    meta: { version: project.version, name: project.name },
    theme: {
      appearance: theme?.appearance ?? 'light',
      accentColor: theme?.accent_color ?? 'iris',
      radius: theme?.radius ?? 'medium',
      components: theme?.components ?? undefined,
    },
    models: modelsMap,
    apis: apisMap,
    containers: containersArr,
  };
}

// ---------------------------------------------------------------------------
// DatabaseStorageAdapter (SQLite via better-sqlite3)
// ---------------------------------------------------------------------------

export class DatabaseStorageAdapter implements IStorageAdapter {
  async listProjects(): Promise<ProjectData[]> {
    return db.select({
      id: projects.id,
      name: projects.name,
      version: projects.version,
    }).from(projects).all();
  }

  async getProject(id: string): Promise<ProjectData | null> {
    const row = db.select({
      id: projects.id,
      name: projects.name,
      version: projects.version,
    }).from(projects).where(eq(projects.id, id)).get();
    return row ?? null;
  }

  async listPages(projectId: string): Promise<PageMeta[]> {
    const dbPages = db.select().from(pages)
      .where(eq(pages.project_id, projectId)).all();

    const pageIds = dbPages.map(p => p.id);
    if (pageIds.length === 0) return [];

    const dbPageTags = db.select().from(pageTags).where(inArray(pageTags.page_id, pageIds)).all();
    const dbPageApis = db.select().from(pageApis).where(inArray(pageApis.page_id, pageIds)).all();
    const dbApis = db.select({ id: apis.id, name: apis.name }).from(apis)
      .where(eq(apis.project_id, projectId)).all();

    const apiNameById = Object.fromEntries(dbApis.map(a => [a.id, a.name]));

    const dbContainers = db.select({ id: containers.id, page_id: containers.page_id })
      .from(containers).where(inArray(containers.page_id, pageIds)).all();
    const containerIds = dbContainers.map(c => c.id);
    const dbBinRows = containerIds.length > 0
      ? db.select({ container_id: bins.container_id }).from(bins)
          .where(inArray(bins.container_id, containerIds)).all()
      : [];

    const binCountByPage: Record<string, number> = {};
    for (const c of dbContainers) {
      binCountByPage[c.page_id] = (binCountByPage[c.page_id] ?? 0)
        + dbBinRows.filter(b => b.container_id === c.id).length;
    }

    return dbPages.map(p => ({
      key: p.key,
      name: p.name,
      route: p.route,
      description: p.description,
      status: p.status as PageMeta['status'],
      binCount: binCountByPage[p.id] ?? 0,
      apis: dbPageApis
        .filter(pa => pa.page_id === p.id)
        .map(pa => apiNameById[pa.api_id] ?? pa.api_id),
      updatedAt: p.updated_at,
      updatedBy: p.updated_by,
      issues: p.issue_count,
      tags: dbPageTags.filter(t => t.page_id === p.id).map(t => t.tag),
      config: null,
    }));
  }

  async getPage(projectId: string, pageKey: string): Promise<PageMeta | null> {
    const all = await this.listPages(projectId);
    return all.find(p => p.key === pageKey) ?? null;
  }

  async getConfig(projectId: string, pageKey: string): Promise<Config | null> {
    const project = db.select().from(projects).where(eq(projects.id, projectId)).get();
    if (!project) return null;

    const page = db.select().from(pages)
      .where(and(eq(pages.project_id, projectId), eq(pages.key, pageKey))).get();
    if (!page) return null;

    const theme = db.select().from(projectThemes)
      .where(eq(projectThemes.project_id, projectId)).get();

    const dbModels = db.select().from(models).where(eq(models.project_id, projectId)).all();
    const dbApis = db.select().from(apis).where(eq(apis.project_id, projectId)).all();
    const dbContainers = db.select().from(containers).where(eq(containers.page_id, page.id)).all();

    const modelIds = dbModels.map(m => m.id);
    const containerIds = dbContainers.map(c => c.id);

    const dbFields = modelIds.length > 0
      ? db.select().from(modelFields).where(inArray(modelFields.model_id, modelIds)).all()
      : [];
    const dbBins = containerIds.length > 0
      ? db.select().from(bins).where(inArray(bins.container_id, containerIds)).all()
      : [];

    return assembleConfig(project, theme, dbModels, dbFields, dbApis, dbContainers, dbBins);
  }

  async saveConfig(projectId: string, pageKey: string, config: Config): Promise<void> {
    const now = new Date().toISOString();

    db.update(projects)
      .set({ name: config.meta.name, version: config.meta.version, updated_at: now })
      .where(eq(projects.id, projectId))
      .run();

    // Upsert project theme
    const existingTheme = db.select({ id: projectThemes.id })
      .from(projectThemes).where(eq(projectThemes.project_id, projectId)).get();

    if (existingTheme) {
      db.update(projectThemes)
        .set({
          appearance: config.theme.appearance,
          accent_color: config.theme.accentColor,
          radius: config.theme.radius,
          components: config.theme.components as Record<string, unknown> | undefined,
        })
        .where(eq(projectThemes.project_id, projectId))
        .run();
    } else {
      db.insert(projectThemes).values({
        project_id: projectId,
        appearance: config.theme.appearance,
        accent_color: config.theme.accentColor,
        radius: config.theme.radius,
        components: config.theme.components as Record<string, unknown> | undefined,
      }).run();
    }

    // Replace models + fields
    const existingModels = db.select({ id: models.id })
      .from(models).where(eq(models.project_id, projectId)).all();
    const existingModelIds = existingModels.map(m => m.id);
    if (existingModelIds.length > 0) {
      db.delete(modelFields).where(inArray(modelFields.model_id, existingModelIds)).run();
    }
    db.delete(models).where(eq(models.project_id, projectId)).run();

    for (const [modelName, def] of Object.entries(config.models)) {
      const inserted = db.insert(models).values({
        project_id: projectId,
        name: modelName,
      }).returning({ id: models.id }).get();

      const fieldRows = Object.entries(def).map(([fieldName, fieldVal], idx) => ({
        model_id: inserted.id,
        name: fieldName,
        field_type: typeof fieldVal === 'string' ? fieldVal : 'enum',
        enum_values: typeof fieldVal === 'object' ? fieldVal.collection : null,
        sort_order: idx,
      }));
      if (fieldRows.length > 0) {
        db.insert(modelFields).values(fieldRows).run();
      }
    }

    // Replace APIs
    db.delete(apis).where(eq(apis.project_id, projectId)).run();
    for (const [name, def] of Object.entries(config.apis)) {
      db.insert(apis).values({
        project_id: projectId,
        name,
        url: def.url,
        method: def.methods,
        response_type: def.response ?? null,
        parameter: def.parameter ?? null,
        body_type: def.body ?? null,
        with_options: def.withOptions,
      }).run();
    }

    // Replace containers + bins for this page
    const page = db.select({ id: pages.id })
      .from(pages)
      .where(and(eq(pages.project_id, projectId), eq(pages.key, pageKey)))
      .get();
    if (!page) return;

    const existingContainers = db.select({ id: containers.id })
      .from(containers).where(eq(containers.page_id, page.id)).all();
    if (existingContainers.length > 0) {
      db.delete(bins).where(
        inArray(bins.container_id, existingContainers.map(c => c.id)),
      ).run();
    }
    db.delete(containers).where(eq(containers.page_id, page.id)).run();

    for (const [idx, container] of config.containers.entries()) {
      const inserted = db.insert(containers).values({
        page_id: page.id,
        name: container.name,
        context_data: container.contextData ?? null,
        is_array: container.isAaary ?? false,
        sort_order: idx,
      }).returning({ id: containers.id }).get();

      const binRows = container.bins.map((bin, binIdx) => ({
        id: bin.id,
        container_id: inserted.id,
        type: bin.type,
        col_sm: bin.sm,
        col_md: bin.md,
        col_lg: bin.lg,
        col_xl: bin.xl,
        align: bin.align ?? null,
        condition: bin.condition as Record<string, unknown> | undefined,
        element: bin.element as Record<string, unknown>,
        sort_order: binIdx,
      }));
      if (binRows.length > 0) {
        db.insert(bins).values(binRows).run();
      }
    }
  }
}
