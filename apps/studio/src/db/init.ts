import { sql } from 'drizzle-orm';
import { db } from './index';
import { seed } from './seed';

let initialized = false;

/**
 * Ensures the database schema exists and seeds data on first run.
 * Safe to call multiple times — only runs once per process.
 */
export function ensureDb() {
  if (initialized) return;
  initialized = true;

  db.run(sql`CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    version TEXT NOT NULL DEFAULT '1.0.0',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    created_by TEXT NOT NULL DEFAULT ''
  )`);

  db.run(sql`CREATE TABLE IF NOT EXISTS project_themes (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    appearance TEXT NOT NULL DEFAULT 'light',
    accent_color TEXT NOT NULL DEFAULT 'iris',
    radius TEXT NOT NULL DEFAULT 'medium',
    components TEXT
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS project_themes_project_id_unique ON project_themes(project_id)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS models (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS models_project_name_unique ON models(project_id, name)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_models_project ON models(project_id)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS model_fields (
    id TEXT PRIMARY KEY,
    model_id TEXT NOT NULL REFERENCES models(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    field_type TEXT NOT NULL DEFAULT 'string',
    enum_values TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS model_fields_model_name_unique ON model_fields(model_id, name)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_model_fields_model ON model_fields(model_id)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS apis (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    method TEXT NOT NULL,
    response_type TEXT,
    parameter TEXT,
    body_type TEXT,
    with_options INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS apis_project_name_unique ON apis(project_id, name)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_apis_project ON apis(project_id)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS pages (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    key TEXT NOT NULL,
    name TEXT NOT NULL,
    route TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft',
    issue_count INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    updated_by TEXT NOT NULL DEFAULT ''
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS pages_project_key_unique ON pages(project_id, key)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_pages_project ON pages(project_id)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_pages_status ON pages(project_id, status)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS page_tags (
    page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
    tag TEXT NOT NULL,
    PRIMARY KEY (page_id, tag)
  )`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_page_tags_tag ON page_tags(tag)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS page_apis (
    page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
    api_id TEXT NOT NULL REFERENCES apis(id) ON DELETE CASCADE,
    PRIMARY KEY (page_id, api_id)
  )`);

  db.run(sql`CREATE TABLE IF NOT EXISTS containers (
    id TEXT PRIMARY KEY,
    page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    context_data TEXT,
    is_array INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0
  )`);
  db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS containers_page_name_unique ON containers(page_id, name)`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_containers_page ON containers(page_id, sort_order)`);

  db.run(sql`CREATE TABLE IF NOT EXISTS bins (
    id TEXT PRIMARY KEY,
    container_id TEXT NOT NULL REFERENCES containers(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    col_sm INTEGER NOT NULL DEFAULT 12,
    col_md INTEGER NOT NULL DEFAULT 12,
    col_lg INTEGER NOT NULL DEFAULT 12,
    col_xl INTEGER NOT NULL DEFAULT 12,
    align TEXT,
    condition TEXT,
    element TEXT NOT NULL DEFAULT '{}',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`);
  db.run(sql`CREATE INDEX IF NOT EXISTS idx_bins_container ON bins(container_id, sort_order)`);

  seed();
}
