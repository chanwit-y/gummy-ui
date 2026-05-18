export type Theme = 'light' | 'dark';
export type Section = 'pages' | 'models' | 'apis' | 'theme';
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl';
export type DrawerTab = 'preview' | 'json' | 'problems';
export type AiMode = 'generate' | 'refine';
export type BinType = 'textField' | 'textarea' | 'selectField' | 'checkbox' | 'radio' | 'autocomplete2' | 'multiAutocomplete' | 'datePicker' | 'dateTimePicker' | 'hidden' | 'text' | 'icon' | 'container' | 'empty' | 'datatable' | 'datatable2' | 'button' | 'confirmBox' | 'modal';
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface SelectOption { value: string; label: string; }
export interface Column {
  accessorKey?: string; accessor?: string; header: string;
  enableColumnFilter?: boolean; enableSorting?: boolean;
  align?: 'start' | 'center' | 'end';
  useDateFormat?: string;
}
export interface ApiRef { name: string; }
export interface ApiInfo { paths: string[]; }
export interface ApiDeleteInfo {
  params: Record<string, string>; isReload: boolean;
  snackbarSuccess?: { type: string; message: string };
  confirmBox?: { title?: string; description?: string; True: string[]; False: string[] };
}
export interface ConfirmBox {
  title?: string; description?: string;
  True: string[]; False: string[];
}
export interface ModalTrigger { label: string; actions: string[]; icon: string; }

export interface BinElement {
  name?: string; label?: string; title?: string; placeholder?: string; helperText?: string;
  dataType?: string; isRequired?: boolean; errorMessage?: string;
  options?: SelectOption[];
  icon?: string; actions?: string[]; align?: 'left' | 'center' | 'right';
  modalId?: string; maxWidth?: string; minWidth?: string;
  modalMaxWidth?: string; modalMinWidth?: string;
  trigger?: ModalTrigger;
  confirmBox?: ConfirmBox;
  api?: ApiRef; apiInfo?: ApiInfo; apiDelete?: ApiRef; apiDeleteInfo?: ApiDeleteInfo;
  canEdit?: boolean; canDelete?: boolean; canSearchAllColumns?: boolean;
  columns?: Column[]; modalContainer?: { $ref: string };
  snackbarSuccess?: { type: string; message: string }; snackbarError?: string;
  reloadDataTable?: string;
  validation?: { required?: boolean; [key: string]: unknown };
}

export interface Bin {
  id: string; type: BinType;
  sm: number; md: number; lg: number; xl: number;
  align?: string; condition?: unknown; container?: { $ref: string };
  element: BinElement;
  [bp: string]: unknown;
}

export interface Container {
  id?: string; name: string; contextData?: string; isAaary?: boolean; bins: Bin[];
}

export interface ApiDef { url: string; methods: HttpMethod; response?: string; parameter?: string; body?: string; withOptions: boolean; }
export interface ModelDef { [field: string]: string | { type: string; collection: Record<string, string> }; }

export interface Config {
  meta: { version: string; name: string };
  theme: { appearance: string; accentColor: string; radius: string; components?: unknown };
  models: Record<string, ModelDef>;
  apis: Record<string, ApiDef>;
  containers: Container[];
}

export interface PageMeta {
  key: string; name: string; route: string; description: string;
  status: 'published' | 'draft' | 'archived';
  binCount: number; apis: string[]; updatedAt: string; updatedBy: string;
  issues: number; tags: string[];
  config: Config | null;
}

export interface PaletteItem { type: string; name: string; icon: string; }
export interface PaletteGroup { title: string; items: PaletteItem[]; }

export interface AiMessage {
  role: 'user' | 'assistant';
  text: string;
  diff?: { kind: 'add' | 'del'; text: string }[];
}
