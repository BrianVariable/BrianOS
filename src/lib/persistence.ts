import type { AppDefinition, BrianOSConfig, Category, QuickLink } from '../types';
import { CONFIG_VERSION, defaultApps, defaultCategories } from '../data/defaultApps';

const STORAGE_KEY = 'brianos.config';

export function createDefaultConfig(): BrianOSConfig {
  const now = Date.now();
  return {
    version: CONFIG_VERSION,
    apps: defaultApps.map((app) => ({ ...app, createdAt: now })),
    categories: [...defaultCategories],
    notes: '',
    quickLinks: [],
  };
}

/** Only http(s) URLs are allowed for launch targets and quick links. */
export function isSafeUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function coerceApp(raw: unknown): AppDefinition | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== 'string' || typeof r.name !== 'string') return null;
  if (!isSafeUrl(r.url)) return null;

  const iconType =
    r.iconType === 'emoji' || r.iconType === 'url' || r.iconType === 'lucide'
      ? r.iconType
      : 'lucide';

  // An image icon URL must also be a safe http(s) URL.
  const icon = typeof r.icon === 'string' ? r.icon : 'AppWindow';
  if (iconType === 'url' && !isSafeUrl(icon)) return null;

  return {
    id: r.id,
    name: r.name,
    description: typeof r.description === 'string' ? r.description : undefined,
    url: r.url,
    iconType,
    icon,
    color: typeof r.color === 'string' ? r.color : undefined,
    category: typeof r.category === 'string' ? r.category : 'work',
    favorite: r.favorite === true,
    order: typeof r.order === 'number' ? r.order : 0,
    embeddable: r.embeddable === true,
    lastOpened: typeof r.lastOpened === 'number' ? r.lastOpened : undefined,
    openCount: typeof r.openCount === 'number' ? r.openCount : 0,
    createdAt: typeof r.createdAt === 'number' ? r.createdAt : Date.now(),
  };
}

function coerceCategory(raw: unknown, index: number): Category | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== 'string' || typeof r.name !== 'string') return null;
  return { id: r.id, name: r.name, order: typeof r.order === 'number' ? r.order : index };
}

function coerceQuickLink(raw: unknown): QuickLink | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== 'string' || typeof r.label !== 'string') return null;
  if (!isSafeUrl(r.url)) return null;
  return { id: r.id, label: r.label, url: r.url };
}

/**
 * Validate and sanitize an arbitrary parsed object into a BrianOSConfig.
 * Returns null if the payload is unusable. Used for both localStorage loads
 * and user-provided imports (FR-013).
 */
export function sanitizeConfig(data: unknown): BrianOSConfig | null {
  if (typeof data !== 'object' || data === null) return null;
  const d = data as Record<string, unknown>;

  const apps = Array.isArray(d.apps)
    ? d.apps.map(coerceApp).filter((a): a is AppDefinition => a !== null)
    : [];

  const categories = Array.isArray(d.categories)
    ? d.categories.map(coerceCategory).filter((c): c is Category => c !== null)
    : [];

  const quickLinks = Array.isArray(d.quickLinks)
    ? d.quickLinks.map(coerceQuickLink).filter((q): q is QuickLink => q !== null)
    : [];

  return {
    version: typeof d.version === 'number' ? d.version : CONFIG_VERSION,
    apps,
    categories: categories.length > 0 ? categories : [...defaultCategories],
    notes: typeof d.notes === 'string' ? d.notes : '',
    quickLinks,
  };
}

/** Apply forward migrations to older config versions. */
function migrate(config: BrianOSConfig): BrianOSConfig {
  const migrated = { ...config };
  // Future schema migrations go here, bumping migrated.version each step.
  migrated.version = CONFIG_VERSION;
  return migrated;
}

export function loadConfig(): BrianOSConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultConfig();
    const sanitized = sanitizeConfig(JSON.parse(raw));
    if (!sanitized || sanitized.apps.length === 0) return createDefaultConfig();
    return migrate(sanitized);
  } catch {
    return createDefaultConfig();
  }
}

export function saveConfig(config: BrianOSConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Storage full or unavailable (private mode). Fail silently; the in-memory
    // state still works for the session.
  }
}

export function exportConfigJson(config: BrianOSConfig): string {
  return JSON.stringify(config, null, 2);
}
