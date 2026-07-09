// Core domain types for BrianOS.

/** How an app tile's icon should be rendered. */
export type IconType = 'lucide' | 'emoji' | 'url';

/** Category identifier (built-in ids plus any user-defined string). */
export type CategoryId = string;

/**
 * A launchable web application shown as a tile.
 * Extends the requirements' base model with ordering, embeddability, and
 * usage tracking needed for favorites (FR-004) and recents (FR-005).
 */
export interface AppDefinition {
  id: string;
  name: string;
  description?: string;
  url: string;
  iconType: IconType;
  /** Lucide icon name, a single emoji, or an image URL depending on iconType. */
  icon: string;
  /** Optional tile accent color (hex). */
  color?: string;
  category: CategoryId;
  favorite: boolean;
  /** Manual sort order within a category / favorites. */
  order: number;
  /**
   * Whether the app can be embedded in an in-app iframe. Most third-party
   * sites block framing, so this is curated per app; false => open a new tab.
   */
  embeddable: boolean;
  /** Epoch ms of the last time the app was opened. */
  lastOpened?: number;
  /** Total number of times the app has been opened. */
  openCount: number;
  /** Epoch ms when the app was added. */
  createdAt: number;
}

export interface Category {
  id: CategoryId;
  name: string;
  order: number;
}

export interface QuickLink {
  id: string;
  label: string;
  url: string;
}

/** The full persisted configuration blob (localStorage). */
export interface BrianOSConfig {
  /** Schema version for migrations. */
  version: number;
  apps: AppDefinition[];
  categories: Category[];
  /** Free-form personal notes widget content (FR-006). */
  notes: string;
  quickLinks: QuickLink[];
}
