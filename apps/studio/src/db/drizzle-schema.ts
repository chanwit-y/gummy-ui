import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core';

// ---------------------------------------------------------------------------
// projects
// ---------------------------------------------------------------------------

export const projects = sqliteTable('projects', {
  id:         text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name:       text('name').notNull(),
  version:    text('version').notNull().default('1.0.0'),
  created_at: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
  updated_at: text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
  created_by: text('created_by').notNull().default(''),
});

// ---------------------------------------------------------------------------
// project_themes  (1:1 with projects)
// ---------------------------------------------------------------------------

export const projectThemes = sqliteTable('project_themes', {
  id:           text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  project_id:   text('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  appearance:   text('appearance').notNull().default('light'),
  accent_color: text('accent_color').notNull().default('iris'),
  radius:       text('radius').notNull().default('medium'),
  components:   text('components', { mode: 'json' }).$type<Record<string, unknown> | null>(),
}, (t) => [
  uniqueIndex('project_themes_project_id_unique').on(t.project_id),
]);

// ---------------------------------------------------------------------------
// models  (data model definitions, e.g. Employee, Department)
// ---------------------------------------------------------------------------

export const models = sqliteTable('models', {
  id:         text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  project_id: text('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  name:       text('name').notNull(),
  created_at: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
  updated_at: text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
}, (t) => [
  uniqueIndex('models_project_name_unique').on(t.project_id, t.name),
  index('idx_models_project').on(t.project_id),
]);

// ---------------------------------------------------------------------------
// model_fields  (individual fields within a model)
// ---------------------------------------------------------------------------

export const modelFields = sqliteTable('model_fields', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  model_id:    text('model_id').notNull().references(() => models.id, { onDelete: 'cascade' }),
  name:        text('name').notNull(),
  field_type:  text('field_type').notNull().default('string'),
  enum_values: text('enum_values', { mode: 'json' }).$type<Record<string, string> | null>(),
  sort_order:  integer('sort_order').notNull().default(0),
}, (t) => [
  uniqueIndex('model_fields_model_name_unique').on(t.model_id, t.name),
  index('idx_model_fields_model').on(t.model_id),
]);

// ---------------------------------------------------------------------------
// apis  (API endpoint definitions)
// ---------------------------------------------------------------------------

export const apis = sqliteTable('apis', {
  id:            text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  project_id:    text('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  name:          text('name').notNull(),
  url:           text('url').notNull(),
  method:        text('method').notNull(),
  response_type: text('response_type'),
  parameter:     text('parameter'),
  body_type:     text('body_type'),
  with_options:  integer('with_options', { mode: 'boolean' }).notNull().default(false),
  created_at:    text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
  updated_at:    text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
}, (t) => [
  uniqueIndex('apis_project_name_unique').on(t.project_id, t.name),
  index('idx_apis_project').on(t.project_id),
]);

// ---------------------------------------------------------------------------
// pages
// ---------------------------------------------------------------------------

export const pages = sqliteTable('pages', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  project_id:  text('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  key:         text('key').notNull(),
  name:        text('name').notNull(),
  route:       text('route').notNull(),
  description: text('description').notNull().default(''),
  status:      text('status').notNull().default('draft'),
  issue_count: integer('issue_count').notNull().default(0),
  updated_at:  text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
  updated_by:  text('updated_by').notNull().default(''),
}, (t) => [
  uniqueIndex('pages_project_key_unique').on(t.project_id, t.key),
  index('idx_pages_project').on(t.project_id),
  index('idx_pages_status').on(t.project_id, t.status),
]);

// ---------------------------------------------------------------------------
// page_tags  (1:N — flat tag strings per page)
// ---------------------------------------------------------------------------

export const pageTags = sqliteTable('page_tags', {
  page_id: text('page_id').notNull().references(() => pages.id, { onDelete: 'cascade' }),
  tag:     text('tag').notNull(),
}, (t) => [
  primaryKey({ columns: [t.page_id, t.tag] }),
  index('idx_page_tags_tag').on(t.tag),
]);

// ---------------------------------------------------------------------------
// page_apis  (N:M junction — which APIs a page uses)
// ---------------------------------------------------------------------------

export const pageApis = sqliteTable('page_apis', {
  page_id: text('page_id').notNull().references(() => pages.id, { onDelete: 'cascade' }),
  api_id:  text('api_id').notNull().references(() => apis.id,  { onDelete: 'cascade' }),
}, (t) => [
  primaryKey({ columns: [t.page_id, t.api_id] }),
]);

// ---------------------------------------------------------------------------
// containers  (layout groups within a page, ordered)
// ---------------------------------------------------------------------------

export const containers = sqliteTable('containers', {
  id:           text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  page_id:      text('page_id').notNull().references(() => pages.id, { onDelete: 'cascade' }),
  name:         text('name').notNull(),
  context_data: text('context_data'),
  is_array:     integer('is_array', { mode: 'boolean' }).notNull().default(false),
  sort_order:   integer('sort_order').notNull().default(0),
}, (t) => [
  uniqueIndex('containers_page_name_unique').on(t.page_id, t.name),
  index('idx_containers_page').on(t.page_id, t.sort_order),
]);

// ---------------------------------------------------------------------------
// bins  (individual UI elements within a container, ordered)
// ---------------------------------------------------------------------------

export const bins = sqliteTable('bins', {
  id:           text('id').primaryKey(),
  container_id: text('container_id').notNull().references(() => containers.id, { onDelete: 'cascade' }),
  type:         text('type').notNull(),
  col_sm:       integer('col_sm').notNull().default(12),
  col_md:       integer('col_md').notNull().default(12),
  col_lg:       integer('col_lg').notNull().default(12),
  col_xl:       integer('col_xl').notNull().default(12),
  align:        text('align'),
  condition:    text('condition', { mode: 'json' }).$type<Record<string, unknown> | null>(),
  element:      text('element', { mode: 'json' }).notNull().default({}),
  sort_order:   integer('sort_order').notNull().default(0),
}, (t) => [
  index('idx_bins_container').on(t.container_id, t.sort_order),
]);

// ---------------------------------------------------------------------------
// Inferred types
// ---------------------------------------------------------------------------

export type Project         = typeof projects.$inferSelect;
export type NewProject      = typeof projects.$inferInsert;
export type ProjectTheme    = typeof projectThemes.$inferSelect;
export type NewProjectTheme = typeof projectThemes.$inferInsert;
export type Model           = typeof models.$inferSelect;
export type NewModel        = typeof models.$inferInsert;
export type ModelField      = typeof modelFields.$inferSelect;
export type NewModelField   = typeof modelFields.$inferInsert;
export type Api             = typeof apis.$inferSelect;
export type NewApi          = typeof apis.$inferInsert;
export type Page            = typeof pages.$inferSelect;
export type NewPage         = typeof pages.$inferInsert;
export type PageTag         = typeof pageTags.$inferSelect;
export type PageApi         = typeof pageApis.$inferSelect;
export type Container       = typeof containers.$inferSelect;
export type NewContainer    = typeof containers.$inferInsert;
export type Bin             = typeof bins.$inferSelect;
export type NewBin          = typeof bins.$inferInsert;
