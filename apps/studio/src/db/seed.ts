/**
 * Seeds the SQLite database with initial project/page/config data.
 * Run via: npx tsx src/db/seed.ts
 *
 * Skips seeding if the projects table already has data.
 */

import { db } from './index';
import {
  apis,
  bins,
  containers,
  modelFields,
  models,
  pageApis,
  pages,
  pageTags,
  projectThemes,
  projects,
} from './drizzle-schema';
import type { Config, Container as UIContainer } from '../types';

// ---------------------------------------------------------------------------
// Seed data (migrated from the former src/data.ts mock constants)
// ---------------------------------------------------------------------------

const EMPLOYEE_CONFIG: Config = {
  meta: { version: '1.0.0', name: 'Employee Portal' },
  theme: { appearance: 'light', accentColor: 'iris', radius: 'medium' },
  models: {
    Employee: {
      id: 'string',
      name: 'string',
      department: 'string',
      role: 'string',
      status: { type: 'enum', collection: { active: 'Active', inactive: 'Inactive', onLeave: 'On Leave' } },
      email: 'string',
      startDate: 'date',
    },
    Department: {
      id: 'string',
      name: 'string',
      headCount: 'number',
      budget: 'number',
    },
  },
  apis: {
    listEmployees: { url: '/api/employees', methods: 'GET', response: 'Employee[]', withOptions: true },
    getEmployee: { url: '/api/employees/:id', methods: 'GET', response: 'Employee', parameter: 'id', withOptions: false },
    createEmployee: { url: '/api/employees', methods: 'POST', body: 'Employee', response: 'Employee', withOptions: false },
    updateEmployee: { url: '/api/employees/:id', methods: 'PATCH', parameter: 'id', body: 'Employee', response: 'Employee', withOptions: false },
    deleteEmployee: { url: '/api/employees/:id', methods: 'DELETE', parameter: 'id', withOptions: false },
    listDepartments: { url: '/api/departments', methods: 'GET', response: 'Department[]', withOptions: true },
  },
  containers: [
    {
      name: 'employee-list',
      contextData: 'Employee',
      bins: [
        {
          id: 'bin-table', type: 'datatable2', sm: 12, md: 12, lg: 12, xl: 12,
          element: {
            title: 'Employees',
            api: { name: 'listEmployees' }, apiInfo: { paths: ['data', 'items'] },
            apiDelete: { name: 'deleteEmployee' },
            apiDeleteInfo: {
              params: { id: 'row.id' }, isReload: true,
              snackbarSuccess: { type: 'success', message: 'Employee deleted successfully' },
              confirmBox: { True: ['bin-confirm-delete'], False: [] },
            },
            canEdit: true, canDelete: true, canSearchAllColumns: true,
            columns: [
              { accessorKey: 'name', header: 'Full Name' },
              { accessorKey: 'department', header: 'Department' },
              { accessorKey: 'role', header: 'Role' },
              { accessorKey: 'status', header: 'Status' },
              { accessorKey: 'email', header: 'Email' },
              { accessorKey: 'startDate', header: 'Start Date' },
            ],
            modalContainer: { $ref: 'employee-form' },
          },
        },
        {
          id: 'bin-confirm-delete', type: 'confirmBox', sm: 12, md: 12, lg: 12, xl: 12,
          element: { title: 'Delete Employee', label: 'Are you sure you want to delete this employee? This action cannot be undone.', actions: ['bin-table'] },
        },
      ],
    },
    {
      name: 'employee-form',
      contextData: 'Employee',
      bins: [
        { id: 'bin-name', type: 'textField', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'name', label: 'Full Name', placeholder: 'Enter employee name', validation: { required: true } } },
        { id: 'bin-email', type: 'textField', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'email', label: 'Email Address', placeholder: 'employee@company.com', validation: { required: true } } },
        { id: 'bin-dept', type: 'selectField', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'department', label: 'Department', placeholder: 'Select department', api: { name: 'listDepartments' }, apiInfo: { paths: ['data'] } } },
        { id: 'bin-role', type: 'textField', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'role', label: 'Role / Title', placeholder: 'e.g. Senior Engineer' } },
        { id: 'bin-status', type: 'selectField', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'status', label: 'Status', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'onLeave', label: 'On Leave' }] } },
        { id: 'bin-startDate', type: 'datePicker', sm: 12, md: 6, lg: 6, xl: 6, element: { name: 'startDate', label: 'Start Date' } },
        { id: 'bin-save-btn', type: 'button', sm: 12, md: 12, lg: 12, xl: 12, element: { label: 'Save Employee', icon: 'save' } },
      ],
    },
  ],
};

const COUNTRY_CONFIG: Config = {
  meta: { version: '1.0.0', name: 'Country Management' },
  theme: { appearance: 'light', accentColor: 'iris', radius: 'medium' },
  models: {
    Country: {
      _id: 'string',
      name: 'string',
      code: 'string',
      updated_at: 'date',
      updated_by_name: 'string',
    },
  },
  apis: {},
  containers: [
    {
      id: '7afc5dc0-d446-4ff4-ab17-8d81127e5ab2',
      name: 'country-detail',
      contextData: 'dtCountry',
      isAaary: false,
      bins: [
        { id: 'bin-country-id', sm: 12, md: 12, lg: 12, xl: 12, type: 'hidden', element: { name: '_id', dataType: 'string' } },
        { id: 'bin-country-name', sm: 12, md: 12, lg: 12, xl: 12, type: 'textField', element: { name: 'name', label: 'Name', dataType: 'string', validation: { required: true }, errorMessage: 'name is required' } },
        { id: 'bin-country-code', sm: 12, md: 12, lg: 12, xl: 12, type: 'textField', element: { name: 'code', label: 'Code', dataType: 'string', validation: { required: true }, errorMessage: 'code is required' } },
        {
          id: 'bin-country-update-btn', sm: 12, md: 12, lg: 12, xl: 12, type: 'button', align: 'end',
          condition: { right: { key: 'dtCountry', path: '_id' }, operator: 'neq', left: { val: undefined } },
          element: { label: 'Update', modalId: 'modalGroup', confirmBox: { title: 'Update Country', description: 'Are you sure you want to update this country?', True: ['StratLoading', 'SubmitFormToPatchAPI', 'StopLoading', 'CloseModal'], False: [] }, actions: ['ConfirmBox'] },
        },
        {
          id: 'bin-country-create-btn', sm: 12, md: 12, lg: 12, xl: 12, type: 'button', align: 'end',
          condition: { right: { key: 'dtCountry', path: '_id' }, operator: 'eq', left: { val: undefined } },
          element: { label: 'Create', modalId: 'modalGroup', confirmBox: { title: 'Create Country', description: 'Are you sure you want to create this country?', True: ['StratLoading', 'SubmitFormToPostAPI', 'StopLoading', 'CloseModal'], False: [] }, actions: ['ConfirmBox'] },
        },
      ],
    },
    {
      name: 'country-list',
      isAaary: false,
      bins: [
        { id: 'bin-country-spacer', type: 'empty', sm: 11, md: 11, lg: 11, xl: 11, element: {} },
        {
          id: 'bin-country-modal', type: 'modal', sm: 1, md: 1, lg: 1, xl: 1, align: 'end',
          element: { name: 'modalGroup', title: 'Create Country', maxWidth: '800px', minWidth: '700px', modalContainer: { $ref: 'country-detail' }, trigger: { label: '', actions: ['ClearCurrentFormSeleted'], icon: 'plus' } },
        },
        {
          id: 'bin-country-table', sm: 12, md: 12, lg: 12, xl: 12, type: 'datatable',
          element: {
            name: 'dtCountry', title: 'Countries', modalContainer: { $ref: 'country-detail' },
            modalMaxWidth: '800px', modalMinWidth: '700px', canEdit: true, canDelete: true,
            columns: [
              { accessorKey: 'code', header: 'Code', enableColumnFilter: true, enableSorting: true, align: 'start' },
              { accessorKey: 'name', header: 'Name', enableColumnFilter: true, enableSorting: true, align: 'start' },
              { accessorKey: 'updated_at', header: 'Update Date', enableColumnFilter: true, enableSorting: true, align: 'start', useDateFormat: 'DD/MM/YYYY HH:mm:ss' },
              { accessorKey: 'updated_by_name', header: 'Updated By', enableColumnFilter: true, enableSorting: true, align: 'start' },
            ],
          },
        },
      ],
    },
  ],
};

interface SeedPage {
  key: string;
  name: string;
  route: string;
  description: string;
  status: 'published' | 'draft' | 'archived';
  binCount: number;
  apis: string[];
  updatedAt: string;
  updatedBy: string;
  issues: number;
  tags: string[];
  config: Config | null;
}

const SEED_PAGES: SeedPage[] = [
  {
    key: 'country-list', name: 'Country List', route: '/countries',
    description: 'Country management with create, edit and delete via modal dialog',
    status: 'published', binCount: 5, apis: [],
    updatedAt: '2025-05-17T08:00:00Z', updatedBy: 'admin@company.com',
    issues: 0, tags: ['master-data', 'settings'],
    config: COUNTRY_CONFIG,
  },
  {
    key: 'employee-list', name: 'Employee List', route: '/employees',
    description: 'Main employee directory with search, filter and CRUD operations',
    status: 'published', binCount: 8, apis: ['listEmployees', 'deleteEmployee', 'listDepartments'],
    updatedAt: '2025-05-14T09:30:00Z', updatedBy: 'alice@company.com',
    issues: 0, tags: ['employees', 'hr'],
    config: EMPLOYEE_CONFIG,
  },
  {
    key: 'employee-form', name: 'Employee Form', route: '/employees/:id/edit',
    description: 'Create or edit an employee record with validation',
    status: 'published', binCount: 7, apis: ['getEmployee', 'createEmployee', 'updateEmployee', 'listDepartments'],
    updatedAt: '2025-05-13T14:20:00Z', updatedBy: 'bob@company.com',
    issues: 1, tags: ['employees', 'hr', 'form'],
    config: null,
  },
  {
    key: 'department-dashboard', name: 'Department Dashboard', route: '/departments',
    description: 'Overview of all departments with headcount and budget metrics',
    status: 'draft', binCount: 12, apis: ['listDepartments'],
    updatedAt: '2025-05-10T11:45:00Z', updatedBy: 'carol@company.com',
    issues: 2, tags: ['departments', 'analytics'],
    config: null,
  },
  {
    key: 'settings', name: 'Settings', route: '/settings',
    description: 'Application configuration and user preferences',
    status: 'archived', binCount: 5, apis: [],
    updatedAt: '2025-04-28T16:00:00Z', updatedBy: 'david@company.com',
    issues: 0, tags: ['settings'],
    config: null,
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function insertContainersAndBins(pageId: string, configContainers: UIContainer[]) {
  for (const [idx, container] of configContainers.entries()) {
    const inserted = db.insert(containers).values({
      id: container.id ?? crypto.randomUUID(),
      page_id: pageId,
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
      align: (bin.align as string) ?? null,
      condition: bin.condition as Record<string, unknown> | null ?? null,
      element: bin.element as Record<string, unknown>,
      sort_order: binIdx,
    }));
    if (binRows.length > 0) {
      db.insert(bins).values(binRows).run();
    }
  }
}

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

export function seed() {
  const existing = db.select({ id: projects.id }).from(projects).all();
  if (existing.length > 0) {
    console.log('Database already seeded — skipping.');
    return;
  }

  console.log('Seeding studio.db …');

  // 1. Create project
  const project = db.insert(projects).values({
    name: 'Employee Portal',
    version: '1.0.0',
    created_by: 'system',
  }).returning().get();

  // 2. Insert theme once (from the first config that has one)
  db.insert(projectThemes).values({
    project_id: project.id,
    appearance: 'light',
    accent_color: 'iris',
    radius: 'medium',
  }).run();

  // 3. Collect all models and APIs from all configs (project-level, deduplicated)
  const allModels: Record<string, Record<string, unknown>> = {};
  const allApis: Record<string, Config['apis'][string]> = {};

  for (const sp of SEED_PAGES) {
    if (!sp.config) continue;
    Object.assign(allModels, sp.config.models);
    Object.assign(allApis, sp.config.apis);
  }

  // Insert models + fields
  for (const [modelName, def] of Object.entries(allModels)) {
    const inserted = db.insert(models).values({
      project_id: project.id,
      name: modelName,
    }).returning({ id: models.id }).get();

    const fieldRows = Object.entries(def).map(([fieldName, fieldVal], idx) => ({
      model_id: inserted.id,
      name: fieldName,
      field_type: typeof fieldVal === 'string' ? fieldVal : 'enum',
      enum_values: typeof fieldVal === 'object' && fieldVal !== null
        ? (fieldVal as { collection: Record<string, string> }).collection
        : null,
      sort_order: idx,
    }));
    if (fieldRows.length > 0) {
      db.insert(modelFields).values(fieldRows).run();
    }
  }

  // Insert APIs and track their IDs
  const apiIdByName: Record<string, string> = {};
  for (const [name, def] of Object.entries(allApis)) {
    const inserted = db.insert(apis).values({
      project_id: project.id,
      name,
      url: def.url,
      method: def.methods,
      response_type: def.response ?? null,
      parameter: def.parameter ?? null,
      body_type: def.body ?? null,
      with_options: def.withOptions,
    }).returning({ id: apis.id }).get();
    apiIdByName[name] = inserted.id;
  }

  // 4. Insert pages, tags, containers, bins, and page_apis junction
  for (const sp of SEED_PAGES) {
    const page = db.insert(pages).values({
      project_id: project.id,
      key: sp.key,
      name: sp.name,
      route: sp.route,
      description: sp.description,
      status: sp.status,
      issue_count: sp.issues,
      updated_at: sp.updatedAt,
      updated_by: sp.updatedBy,
    }).returning().get();

    if (sp.tags.length > 0) {
      db.insert(pageTags).values(
        sp.tags.map(tag => ({ page_id: page.id, tag })),
      ).run();
    }

    if (sp.config) {
      insertContainersAndBins(page.id, sp.config.containers);
    }

    for (const apiName of sp.apis) {
      const apiId = apiIdByName[apiName];
      if (!apiId) continue;
      try {
        db.insert(pageApis).values({ page_id: page.id, api_id: apiId }).run();
      } catch { /* skip if junction already exists */ }
    }
  }

  console.log(`Seeded: 1 project, ${SEED_PAGES.length} pages.`);
}

// Allow direct execution: npx tsx src/db/seed.ts
if (typeof require !== 'undefined' && require.main === module) {
  seed();
}
