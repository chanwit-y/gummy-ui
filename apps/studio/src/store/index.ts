import { create } from 'zustand';
import { EMPTY_CONFIG } from '../data';
import type {
  AiMessage,
  AiMode,
  Bin,
  Breakpoint,
  Config,
  DrawerTab,
  PageMeta,
  Section,
  Theme,
} from '../types';

// ---------------------------------------------------------------------------
// State shape
// ---------------------------------------------------------------------------

interface StudioState {
  // UI
  theme:      Theme;
  section:    Section;
  pageKey:    string | null;
  bp:         Breakpoint;
  selectedId: string | null;

  // Drawer
  drawerOpen: boolean;
  drawerTab:  DrawerTab;

  // AI
  aiOpen:    boolean;
  aiMode:    AiMode;
  aiHistory: AiMessage[];
  aiPending: boolean;

  // Data (populated by useDataLoader)
  projectId: string | null;
  pages:     PageMeta[];
  config:    Config;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

interface StudioActions {
  // UI
  toggleTheme(): void;
  setSection(s: Section): void;
  openPage(key: string): void;
  closePage(): void;
  setBp(bp: Breakpoint): void;
  setSelectedId(id: string | null): void;

  // Drawer
  toggleDrawer(): void;
  setDrawerTab(tab: DrawerTab): void;

  // AI
  setAiOpen(open: boolean): void;
  setAiMode(mode: AiMode): void;
  sendAiMessage(text: string): void;

  // Data
  setProjectId(id: string): void;
  setPages(pages: PageMeta[]): void;
  setConfig(config: Config): void;

  // Selectors
  getSelectedBin(): Bin | null;
}

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useStudioStore = create<StudioState & StudioActions>((set, get) => ({
  // --- initial state ---
  theme:      'light',
  section:    'pages',
  pageKey:    null,
  bp:         'lg',
  selectedId: 'bin-table',
  drawerOpen: true,
  drawerTab:  'preview',
  aiOpen:     false,
  aiMode:     'refine',
  aiHistory:  [],
  aiPending:  false,
  projectId:  null,
  pages:      [],
  config:     EMPTY_CONFIG,

  // --- UI actions ---
  toggleTheme() {
    set(s => ({ theme: s.theme === 'light' ? 'dark' : 'light' }));
  },

  setSection(section) {
    set({ section, pageKey: null, selectedId: null });
  },

  openPage(pageKey) {
    set({ pageKey, section: 'pages', selectedId: null });
  },

  closePage() {
    set({ pageKey: null, selectedId: null });
  },

  setBp(bp) {
    set({ bp });
  },

  setSelectedId(selectedId) {
    set({ selectedId });
  },

  // --- drawer actions ---
  toggleDrawer() {
    set(s => ({ drawerOpen: !s.drawerOpen }));
  },

  setDrawerTab(drawerTab) {
    set({ drawerTab, drawerOpen: true });
  },

  // --- AI actions ---
  setAiOpen(aiOpen) {
    set({ aiOpen });
  },

  setAiMode(aiMode) {
    set({ aiMode });
  },

  sendAiMessage(text) {
    set(s => ({
      aiHistory: [...s.aiHistory, { role: 'user', text }],
      aiPending: true,
    }));
    setTimeout(() => {
      set(s => ({
        aiPending: false,
        aiHistory: [
          ...s.aiHistory,
          {
            role: 'assistant',
            text: `I've processed your request: "${text}". The canvas has been updated accordingly.`,
          },
        ],
      }));
    }, 1800);
  },

  // --- data actions ---
  setProjectId(projectId) {
    set({ projectId });
  },

  setPages(pages) {
    set({ pages });
  },

  setConfig(config) {
    set({ config });
  },

  // --- selectors ---
  getSelectedBin() {
    const { selectedId, config } = get();
    if (!selectedId) return null;
    return config.containers.flatMap(c => c.bins).find(b => b.id === selectedId) ?? null;
  },
}));
