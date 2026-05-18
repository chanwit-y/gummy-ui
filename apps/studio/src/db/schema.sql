-- =============================================================================
-- Gummy UI Studio — PostgreSQL Schema
-- =============================================================================
-- Hierarchy:
--   Project
--   ├── ProjectTheme      (1:1)
--   ├── Model             (1:N)
--   │   └── ModelField    (1:N)
--   ├── Api               (1:N)
--   └── Page              (1:N)
--       ├── PageTag       (1:N)
--       ├── PageApi       (N:M junction with Api)
--       └── Container     (1:N, ordered)
--           └── Bin       (1:N, ordered, element stored as JSONB)
-- =============================================================================

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

CREATE TYPE page_status   AS ENUM ('published', 'draft', 'archived');
CREATE TYPE http_method   AS ENUM ('GET', 'POST', 'PATCH', 'PUT', 'DELETE');
CREATE TYPE field_type    AS ENUM ('string', 'number', 'boolean', 'date', 'datetime', 'enum');
CREATE TYPE bin_type      AS ENUM (
  'textField', 'textarea', 'selectField', 'checkbox', 'radio',
  'autocomplete2', 'multiAutocomplete', 'datePicker', 'dateTimePicker',
  'hidden', 'text', 'icon', 'container', 'empty',
  'datatable', 'datatable2', 'button', 'confirmBox', 'modal'
);

-- ---------------------------------------------------------------------------
-- projects
-- ---------------------------------------------------------------------------

CREATE TABLE projects (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT        NOT NULL,
  version     TEXT        NOT NULL DEFAULT '1.0.0',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by  TEXT        NOT NULL DEFAULT ''
);

-- ---------------------------------------------------------------------------
-- project_themes  (1:1 with projects)
-- ---------------------------------------------------------------------------

CREATE TABLE project_themes (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   UUID        NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  appearance   TEXT        NOT NULL DEFAULT 'light' CHECK (appearance IN ('light', 'dark')),
  accent_color TEXT        NOT NULL DEFAULT 'iris',
  radius       TEXT        NOT NULL DEFAULT 'medium',
  components   JSONB,                           -- optional per-component overrides
  UNIQUE (project_id)
);

-- ---------------------------------------------------------------------------
-- models  (data model definitions, e.g. Employee, Department)
-- ---------------------------------------------------------------------------

CREATE TABLE models (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID        NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name        TEXT        NOT NULL,             -- e.g. "Employee"
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (project_id, name)
);

-- ---------------------------------------------------------------------------
-- model_fields  (individual fields within a model)
-- ---------------------------------------------------------------------------

CREATE TABLE model_fields (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  model_id     UUID        NOT NULL REFERENCES models(id) ON DELETE CASCADE,
  name         TEXT        NOT NULL,            -- e.g. "email", "status"
  field_type   field_type  NOT NULL DEFAULT 'string',
  enum_values  JSONB,                           -- {key: label} only when field_type='enum'
  sort_order   INT         NOT NULL DEFAULT 0,
  UNIQUE (model_id, name)
);

-- ---------------------------------------------------------------------------
-- apis  (API endpoint definitions)
-- ---------------------------------------------------------------------------

CREATE TABLE apis (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id    UUID        NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name          TEXT        NOT NULL,           -- e.g. "listEmployees"
  url           TEXT        NOT NULL,           -- e.g. "/api/employees"
  method        http_method NOT NULL,
  response_type TEXT,                           -- e.g. "Employee[]"
  parameter     TEXT,                           -- path param name, e.g. "id"
  body_type     TEXT,                           -- request body model, e.g. "Employee"
  with_options  BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (project_id, name)
);

-- ---------------------------------------------------------------------------
-- pages
-- ---------------------------------------------------------------------------

CREATE TABLE pages (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   UUID        NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  key          TEXT        NOT NULL,            -- slug, e.g. "employee-list"
  name         TEXT        NOT NULL,
  route        TEXT        NOT NULL,            -- e.g. "/employees"
  description  TEXT        NOT NULL DEFAULT '',
  status       page_status NOT NULL DEFAULT 'draft',
  issue_count  INT         NOT NULL DEFAULT 0,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_by   TEXT        NOT NULL DEFAULT '',
  UNIQUE (project_id, key)
);

-- ---------------------------------------------------------------------------
-- page_tags  (1:N — flat tag strings per page)
-- ---------------------------------------------------------------------------

CREATE TABLE page_tags (
  page_id  UUID  NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  tag      TEXT  NOT NULL,
  PRIMARY KEY (page_id, tag)
);

-- ---------------------------------------------------------------------------
-- page_apis  (N:M junction — which APIs a page uses)
-- ---------------------------------------------------------------------------

CREATE TABLE page_apis (
  page_id  UUID  NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  api_id   UUID  NOT NULL REFERENCES apis(id)  ON DELETE CASCADE,
  PRIMARY KEY (page_id, api_id)
);

-- ---------------------------------------------------------------------------
-- containers  (layout groups within a page, ordered)
-- ---------------------------------------------------------------------------

CREATE TABLE containers (
  id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id      UUID    NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  name         TEXT    NOT NULL,               -- e.g. "employee-list"
  context_data TEXT,                           -- bound model name, e.g. "Employee"
  is_array     BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order   INT     NOT NULL DEFAULT 0,
  UNIQUE (page_id, name)
);

-- ---------------------------------------------------------------------------
-- bins  (individual UI elements within a container, ordered)
--
-- element JSONB stores the full BinElement (type-specific config).
-- It is intentionally not normalised: element fields are highly polymorphic
-- (~30 optional fields varying per bin_type) and are always read/written
-- together with the bin row.
--
-- condition JSONB stores optional conditional-render logic
-- (e.g. { right: {key,path}, operator, left: {val} }).
-- ---------------------------------------------------------------------------

CREATE TABLE bins (
  id           TEXT      PRIMARY KEY,           -- custom IDs like "bin-table"
  container_id UUID      NOT NULL REFERENCES containers(id) ON DELETE CASCADE,
  type         bin_type  NOT NULL,
  col_sm       SMALLINT  NOT NULL DEFAULT 12 CHECK (col_sm  BETWEEN 1 AND 12),
  col_md       SMALLINT  NOT NULL DEFAULT 12 CHECK (col_md  BETWEEN 1 AND 12),
  col_lg       SMALLINT  NOT NULL DEFAULT 12 CHECK (col_lg  BETWEEN 1 AND 12),
  col_xl       SMALLINT  NOT NULL DEFAULT 12 CHECK (col_xl  BETWEEN 1 AND 12),
  align        TEXT,
  condition    JSONB,
  element      JSONB     NOT NULL DEFAULT '{}',
  sort_order   INT       NOT NULL DEFAULT 0
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX idx_models_project       ON models      (project_id);
CREATE INDEX idx_model_fields_model   ON model_fields (model_id);
CREATE INDEX idx_apis_project         ON apis        (project_id);
CREATE INDEX idx_pages_project        ON pages       (project_id);
CREATE INDEX idx_pages_status         ON pages       (project_id, status);
CREATE INDEX idx_page_tags_tag        ON page_tags   (tag);
CREATE INDEX idx_containers_page      ON containers  (page_id, sort_order);
CREATE INDEX idx_bins_container       ON bins        (container_id, sort_order);
CREATE INDEX idx_bins_element         ON bins        USING GIN (element);  -- JSON search

-- ---------------------------------------------------------------------------
-- updated_at auto-trigger
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_models_updated_at
  BEFORE UPDATE ON models
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_apis_updated_at
  BEFORE UPDATE ON apis
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_pages_updated_at
  BEFORE UPDATE ON pages
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
