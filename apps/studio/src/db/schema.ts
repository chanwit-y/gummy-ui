/**
 * TypeScript row types that mirror the SQLite schema.
 * These are plain data shapes — no ORM, no methods.
 *
 * Naming convention: <TableName>Row = a full row as returned by SELECT *.
 *                    <TableName>Insert = fields required for INSERT (omits
 *                    auto-defaulted columns: id, created_at, updated_at).
 */

import type { BinType, HttpMethod } from '../types';

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

export type PageStatus = 'published' | 'draft' | 'archived';
export type FieldType  = 'string' | 'number' | 'boolean' | 'date' | 'datetime' | 'enum';

// ---------------------------------------------------------------------------
// projects
// ---------------------------------------------------------------------------

export interface ProjectRow {
  id:         string;   // uuid
  name:       string;
  version:    string;
  created_at: string;   // ISO timestamp
  updated_at: string;
  created_by: string;
}

export type ProjectInsert = Pick<ProjectRow, 'name'> &
  Partial<Pick<ProjectRow, 'version' | 'created_by'>>;

// ---------------------------------------------------------------------------
// project_themes  (1:1 with projects)
// ---------------------------------------------------------------------------

export interface ProjectThemeRow {
  id:          string;
  project_id:  string;
  appearance:  'light' | 'dark';
  accent_color: string;
  radius:      string;
  components:  Record<string, unknown> | null;  // JSONB
}

export type ProjectThemeInsert = Omit<ProjectThemeRow, 'id'>;

// ---------------------------------------------------------------------------
// models
// ---------------------------------------------------------------------------

export interface ModelRow {
  id:         string;
  project_id: string;
  name:       string;   // e.g. "Employee"
  created_at: string;
  updated_at: string;
}

export type ModelInsert = Pick<ModelRow, 'project_id' | 'name'>;

// ---------------------------------------------------------------------------
// model_fields
// ---------------------------------------------------------------------------

export interface ModelFieldRow {
  id:          string;
  model_id:    string;
  name:        string;         // field key, e.g. "status"
  field_type:  FieldType;
  enum_values: Record<string, string> | null;  // JSONB — {key: label}
  sort_order:  number;
}

export type ModelFieldInsert = Omit<ModelFieldRow, 'id'>;

// ---------------------------------------------------------------------------
// apis
// ---------------------------------------------------------------------------

export interface ApiRow {
  id:            string;
  project_id:    string;
  name:          string;         // e.g. "listEmployees"
  url:           string;         // e.g. "/api/employees"
  method:        HttpMethod;
  response_type: string | null;  // e.g. "Employee[]"
  parameter:     string | null;  // path param name
  body_type:     string | null;  // request body model
  with_options:  boolean;
  created_at:    string;
  updated_at:    string;
}

export type ApiInsert = Omit<ApiRow, 'id' | 'created_at' | 'updated_at'>;

// ---------------------------------------------------------------------------
// pages
// ---------------------------------------------------------------------------

export interface PageRow {
  id:          string;
  project_id:  string;
  key:         string;         // slug, e.g. "employee-list"
  name:        string;
  route:       string;         // e.g. "/employees"
  description: string;
  status:      PageStatus;
  issue_count: number;
  updated_at:  string;
  updated_by:  string;
}

export type PageInsert = Omit<PageRow, 'id' | 'updated_at'>;

// ---------------------------------------------------------------------------
// page_tags  (composite PK)
// ---------------------------------------------------------------------------

export interface PageTagRow {
  page_id: string;
  tag:     string;
}

// ---------------------------------------------------------------------------
// page_apis  (junction table, composite PK)
// ---------------------------------------------------------------------------

export interface PageApiRow {
  page_id: string;
  api_id:  string;
}

// ---------------------------------------------------------------------------
// containers
// ---------------------------------------------------------------------------

export interface ContainerRow {
  id:           string;
  page_id:      string;
  name:         string;         // e.g. "employee-list"
  context_data: string | null;  // bound model name
  is_array:     boolean;
  sort_order:   number;
}

export type ContainerInsert = Omit<ContainerRow, 'id'>;

// ---------------------------------------------------------------------------
// bins
//
// `element` is stored as JSONB because BinElement is highly polymorphic:
// ~30 optional fields that vary per bin_type. Flattening to columns would
// produce a very sparse table; an EAV approach would be worse to query.
// `condition` is similarly freeform conditional-render logic.
// ---------------------------------------------------------------------------

export interface BinRow {
  id:           string;    // custom IDs like "bin-table"
  container_id: string;
  type:         BinType;
  col_sm:       number;    // 1–12
  col_md:       number;
  col_lg:       number;
  col_xl:       number;
  align:        string | null;
  condition:    unknown | null;   // JSONB — {right, operator, left}
  element:      unknown;          // JSONB — full BinElement
  sort_order:   number;
}

export type BinInsert = BinRow;  // id is caller-supplied, no server default

// ---------------------------------------------------------------------------
// Joined/view types (useful for API responses)
// ---------------------------------------------------------------------------

/** Full page including its tags and API name references. */
export interface PageDetail extends PageRow {
  tags:     string[];
  api_names: string[];   // resolved from page_apis → apis.name
}

/** Full container with its bins, as returned by the canvas loader. */
export interface ContainerDetail extends ContainerRow {
  bins: BinRow[];
}

/** Complete project config for a single page (mirrors the current Config type). */
export interface PageConfig {
  project:    ProjectRow;
  theme:      ProjectThemeRow;
  models:     Array<ModelRow & { fields: ModelFieldRow[] }>;
  apis:       ApiRow[];
  page:       PageDetail;
  containers: ContainerDetail[];
}
