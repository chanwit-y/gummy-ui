import type { Config, PaletteGroup } from './types';

export const EMPTY_CONFIG: Config = {
  meta: { version: '1.0.0', name: '' },
  theme: { appearance: 'light', accentColor: 'iris', radius: 'medium' },
  models: {},
  apis: {},
  containers: [],
};

export const SAMPLE_ROWS = [
  { name: 'Alice Johnson', department: 'Engineering', role: 'Senior Engineer', status: 'Active', email: 'alice@company.com', startDate: '2021-03-15' },
  { name: 'Bob Martinez', department: 'Product', role: 'Product Manager', status: 'Active', email: 'bob@company.com', startDate: '2020-07-01' },
  { name: 'Carol Lee', department: 'Design', role: 'UX Designer', status: 'On Leave', email: 'carol@company.com', startDate: '2022-01-10' },
  { name: 'David Park', department: 'Engineering', role: 'Frontend Dev', status: 'Active', email: 'david@company.com', startDate: '2023-05-20' },
  { name: 'Eva Chen', department: 'HR', role: 'HR Specialist', status: 'Inactive', email: 'eva@company.com', startDate: '2019-11-30' },
];

export const PALETTE_GROUPS: PaletteGroup[] = [
  {
    title: 'Form Fields',
    items: [
      { type: 'textField', name: 'Text Field', icon: 'textField' },
      { type: 'textarea', name: 'Textarea', icon: 'textarea' },
      { type: 'selectField', name: 'Select', icon: 'select' },
      { type: 'checkbox', name: 'Checkbox', icon: 'checkbox' },
      { type: 'radio', name: 'Radio', icon: 'radio' },
      { type: 'autocomplete2', name: 'Autocomplete', icon: 'auto' },
      { type: 'multiAutocomplete', name: 'Multi Select', icon: 'multi' },
      { type: 'datePicker', name: 'Date Picker', icon: 'calendar' },
      { type: 'dateTimePicker', name: 'Date & Time', icon: 'clock' },
      { type: 'hidden', name: 'Hidden', icon: 'hidden' },
    ],
  },
  {
    title: 'Display',
    items: [
      { type: 'text', name: 'Text', icon: 'text' },
      { type: 'icon', name: 'Icon', icon: 'icon' },
    ],
  },
  {
    title: 'Layout',
    items: [
      { type: 'container', name: 'Container', icon: 'container' },
      { type: 'empty', name: 'Spacer', icon: 'empty' },
    ],
  },
  {
    title: 'Data',
    items: [
      { type: 'datatable', name: 'Data Table', icon: 'table' },
      { type: 'datatable2', name: 'Data Table 2', icon: 'table' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { type: 'button', name: 'Button', icon: 'button' },
      { type: 'confirmBox', name: 'Confirm Box', icon: 'confirm' },
      { type: 'modal', name: 'Modal', icon: 'modal' },
    ],
  },
];

export const TYPE_TO_ICON: Record<string, string> = {
  textField: 'TextField',
  textarea: 'Textarea',
  selectField: 'Select',
  checkbox: 'Checkbox',
  radio: 'Radio',
  autocomplete2: 'Auto',
  multiAutocomplete: 'Multi',
  datePicker: 'Calendar',
  dateTimePicker: 'Clock',
  hidden: 'Hidden',
  text: 'Text',
  icon: 'Icon',
  container: 'Container',
  empty: 'Empty',
  datatable: 'Table',
  datatable2: 'Table',
  button: 'Button',
  confirmBox: 'Confirm',
  modal: 'Modal',
};

export const STATUS_META = {
  published: { label: 'Published', color: 'var(--ok)', soft: 'var(--ok-soft)' },
  draft:     { label: 'Draft',     color: 'var(--warn)', soft: 'var(--warn-soft)' },
  archived:  { label: 'Archived',  color: 'var(--muted)', soft: 'var(--panel-3)' },
};

export const THEMES = [
  { key: 'default', name: 'Default', accent: '#5b5bd6' },
  { key: 'ruby',    name: 'Ruby',    accent: '#e5484d' },
  { key: 'jade',    name: 'Jade',    accent: '#29a383' },
  { key: 'amber',   name: 'Amber',   accent: '#f59e0b' },
  { key: 'blue',    name: 'Blue',    accent: '#0070f3' },
  { key: 'tomato',  name: 'Tomato',  accent: '#e54d2e' },
];
