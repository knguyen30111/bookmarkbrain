/** Core bookmark data model */
export interface Bookmark {
  id: string;
  url: string;
  title: string;
  description?: string;
  favicon?: string;
  screenshot?: string;

  // AI-generated metadata
  aiTags: string[];
  aiCategory: string;
  aiSummary?: string;
  embedding?: Float32Array;

  // User metadata
  userTags?: string[];
  userNotes?: string;
  isFavorite: boolean;
  isArchived: boolean;

  // Collections
  collectionIds: string[];

  // Timestamps
  createdAt: number;
  updatedAt: number;
  visitedAt?: number;

  // Sync metadata
  syncVersion: number;
  isDeleted: boolean;
}

/** Collection data model */
export interface Collection {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  parentId?: string;
  isSmartCollection: boolean;
  smartQuery?: string;
  sortOrder: number;
  createdAt: number;
  updatedAt: number;
}

/** User settings */
export interface UserSettings {
  // AI Settings
  aiEnabled: boolean;
  aiProvider: 'local' | 'cloud';
  localModelId: string;
  autoTagOnSave: boolean;
  autoSummarize: boolean;

  // UI Settings
  theme: 'light' | 'dark' | 'system';
  defaultView: 'grid' | 'list' | 'compact';
  showFavicons: boolean;
  showThumbnails: boolean;

  // Sync Settings
  syncEnabled: boolean;
  syncFrequency: 'realtime' | 'hourly' | 'daily';

  // Privacy Settings
  analyticsEnabled: boolean;
  crashReportsEnabled: boolean;
}

/** Subscription tier */
export interface Subscription {
  tier: 'free' | 'pro' | 'team';
  status: 'active' | 'cancelled' | 'past_due';
  currentPeriodEnd?: number;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
}

/** Message types for chrome.runtime messaging */
export type MessageType =
  | 'SAVE_BOOKMARK'
  | 'GET_BOOKMARKS'
  | 'SEARCH_BOOKMARKS'
  | 'DELETE_BOOKMARK'
  | 'UPDATE_BOOKMARK'
  | 'GET_PAGE_METADATA'
  | 'GENERATE_TAGS'
  | 'GENERATE_EMBEDDING';

export interface Message<T = unknown> {
  type: MessageType;
  payload?: T;
}

export interface MessageResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Page metadata extracted by content script */
export interface PageMetadata {
  url: string;
  title: string;
  description?: string;
  favicon?: string;
  ogImage?: string;
}
