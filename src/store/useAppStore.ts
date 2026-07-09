import { create } from 'zustand';
import type { AppDefinition, BrianOSConfig, Category, QuickLink } from '../types';
import { createDefaultConfig, loadConfig, saveConfig } from '../lib/persistence';
import { openExternal } from '../lib/launch';

function nextOrder(apps: AppDefinition[], category: string): number {
  const inCat = apps.filter((a) => a.category === category);
  return inCat.length === 0 ? 0 : Math.max(...inCat.map((a) => a.order)) + 1;
}

interface StoreState {
  version: number;
  apps: AppDefinition[];
  categories: Category[];
  notes: string;
  quickLinks: QuickLink[];

  /** Id of the app currently shown in the in-app embed viewer, if any. */
  activeEmbedId: string | null;

  // Launcher actions
  openApp: (id: string) => void;
  closeEmbed: () => void;
  toggleFavorite: (id: string) => void;

  // Settings / app management (FR-011)
  addApp: (app: Omit<AppDefinition, 'order' | 'openCount' | 'createdAt'>) => void;
  updateApp: (id: string, patch: Partial<AppDefinition>) => void;
  deleteApp: (id: string) => void;

  // Dashboard widgets (FR-006)
  setNotes: (notes: string) => void;
  addQuickLink: (link: Omit<QuickLink, 'id'>) => void;
  removeQuickLink: (id: string) => void;

  // Config import/reset (FR-012 / FR-013)
  replaceConfig: (config: BrianOSConfig) => void;
  resetConfig: () => void;
}

function persist(state: StoreState): void {
  saveConfig({
    version: state.version,
    apps: state.apps,
    categories: state.categories,
    notes: state.notes,
    quickLinks: state.quickLinks,
  });
}

const initial = loadConfig();

export const useAppStore = create<StoreState>((set, get) => ({
  version: initial.version,
  apps: initial.apps,
  categories: initial.categories,
  notes: initial.notes,
  quickLinks: initial.quickLinks,
  activeEmbedId: null,

  openApp: (id) => {
    const app = get().apps.find((a) => a.id === id);
    if (!app) return;

    set((s) => ({
      apps: s.apps.map((a) =>
        a.id === id ? { ...a, lastOpened: Date.now(), openCount: a.openCount + 1 } : a,
      ),
    }));
    persist(get());

    if (app.embeddable) {
      set({ activeEmbedId: id });
    } else {
      openExternal(app);
    }
  },

  closeEmbed: () => set({ activeEmbedId: null }),

  toggleFavorite: (id) => {
    set((s) => ({
      apps: s.apps.map((a) => (a.id === id ? { ...a, favorite: !a.favorite } : a)),
    }));
    persist(get());
  },

  addApp: (app) => {
    set((s) => ({
      apps: [
        ...s.apps,
        {
          ...app,
          order: nextOrder(s.apps, app.category),
          openCount: 0,
          createdAt: Date.now(),
        },
      ],
    }));
    persist(get());
  },

  updateApp: (id, patch) => {
    set((s) => ({
      apps: s.apps.map((a) => (a.id === id ? { ...a, ...patch, id: a.id } : a)),
    }));
    persist(get());
  },

  deleteApp: (id) => {
    set((s) => ({ apps: s.apps.filter((a) => a.id !== id) }));
    persist(get());
  },

  setNotes: (notes) => {
    set({ notes });
    persist(get());
  },

  addQuickLink: (link) => {
    set((s) => ({
      quickLinks: [...s.quickLinks, { ...link, id: `ql-${Date.now()}` }],
    }));
    persist(get());
  },

  removeQuickLink: (id) => {
    set((s) => ({ quickLinks: s.quickLinks.filter((q) => q.id !== id) }));
    persist(get());
  },

  replaceConfig: (config) => {
    set({
      version: config.version,
      apps: config.apps,
      categories: config.categories,
      notes: config.notes,
      quickLinks: config.quickLinks,
      activeEmbedId: null,
    });
    persist(get());
  },

  resetConfig: () => {
    // Restore seed defaults, not whatever is currently in storage.
    const fresh = createDefaultConfig();
    set({
      version: fresh.version,
      apps: fresh.apps,
      categories: fresh.categories,
      notes: fresh.notes,
      quickLinks: fresh.quickLinks,
      activeEmbedId: null,
    });
    persist(get());
  },
}));
