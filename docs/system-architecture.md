# BookmarkBrain - System Architecture

## Tech Stack

### Extension Core
- **Manifest:** Manifest V3
- **Language:** TypeScript
- **Framework:** React 18+ with Vite
- **Styling:** TailwindCSS
- **State Management:** Zustand
- **Storage:** IndexedDB (Dexie.js wrapper)

### Local AI
- **Runtime:** WebLLM (MLC AI) or Transformers.js
- **Models:**
  - Qwen2-0.5B-Instruct (tagging, categorization)
  - all-MiniLM-L6-v2 (embeddings for semantic search)
- **Acceleration:** WebGPU (primary), WASM (fallback)

### Backend (Pro Tier)
- **Runtime:** Cloudflare Workers or Supabase Edge Functions
- **Database:** Supabase PostgreSQL
- **Auth:** Supabase Auth
- **Payments:** Stripe
- **AI API:** OpenAI API or Anthropic Claude API

### Sync
- **Protocol:** CRDTs (Conflict-free Replicated Data Types)
- **Encryption:** E2E with libsodium
- **Transport:** WebSocket or Supabase Realtime

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    BROWSER EXTENSION                             │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │   Popup UI   │  │  Side Panel  │  │    Options Page      │   │
│  │  (Quick Add) │  │ (Full View)  │  │   (Settings)         │   │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘   │
│         └─────────────────┼──────────────────────┘               │
│                           ▼                                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   Service Worker                           │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │  │
│  │  │ Bookmark    │  │ Context     │  │ Background      │    │  │
│  │  │ Manager     │  │ Menu        │  │ Sync            │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘    │  │
│  └───────────────────────────────────────────────────────────┘  │
│                           ▼                                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    AI Engine Layer                         │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │              AIServiceFactory                        │  │  │
│  │  │  ┌─────────────────┐    ┌─────────────────────────┐ │  │  │
│  │  │  │  LocalAIService │    │    CloudAIService       │ │  │  │
│  │  │  │  (WebLLM)       │    │    (OpenAI/Claude API)  │ │  │  │
│  │  │  └─────────────────┘    └─────────────────────────┘ │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
│                           ▼                                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    Data Layer                              │  │
│  │  ┌─────────────────┐  ┌─────────────────────────────────┐ │  │
│  │  │   IndexedDB     │  │      Sync Engine                │ │  │
│  │  │   (Dexie.js)    │  │      (CRDT + E2E Encryption)   │ │  │
│  │  └─────────────────┘  └─────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Models

### Bookmark
```typescript
interface Bookmark {
  id: string;                    // UUID v7 (time-sortable)
  url: string;
  title: string;
  description?: string;
  favicon?: string;
  screenshot?: string;           // Base64 thumbnail (Pro)

  // AI-generated metadata
  aiTags: string[];              // ["react", "tutorial", "hooks"]
  aiCategory: string;            // "Development > Frontend"
  aiSummary?: string;            // One-line summary (Pro)
  embedding?: Float32Array;      // Vector for semantic search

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
  isDeleted: boolean;            // Soft delete for sync
}
```

### Collection
```typescript
interface Collection {
  id: string;
  name: string;
  icon?: string;                 // Emoji or icon name
  color?: string;
  parentId?: string;             // For nested collections
  isSmartCollection: boolean;
  smartQuery?: string;
  sortOrder: number;
  createdAt: number;
  updatedAt: number;
}
```

### User Settings
```typescript
interface UserSettings {
  // AI Settings
  aiEnabled: boolean;
  aiProvider: 'local' | 'cloud';
  localModelId: string;
  autoTagOnSave: boolean;
  autoSummarize: boolean;        // Pro only

  // UI Settings
  theme: 'light' | 'dark' | 'system';
  defaultView: 'grid' | 'list' | 'compact';
  showFavicons: boolean;
  showThumbnails: boolean;

  // Sync Settings
  syncEnabled: boolean;          // Pro only
  syncFrequency: 'realtime' | 'hourly' | 'daily';

  // Privacy Settings
  analyticsEnabled: boolean;
  crashReportsEnabled: boolean;
}
```

## Component Communication

```
┌──────────────────┐    chrome.runtime.sendMessage    ┌────────────────┐
│   Popup/Panel    │ ◄──────────────────────────────► │ Service Worker │
└──────────────────┘                                  └────────────────┘
         │                                                    │
         │ React State (Zustand)                              │ IndexedDB
         ▼                                                    ▼
┌──────────────────┐                                  ┌────────────────┐
│   UI Components  │                                  │    Dexie.js    │
└──────────────────┘                                  └────────────────┘
```

## Security Considerations

1. **Content Security Policy:** `script-src 'self' 'wasm-unsafe-eval'`
2. **E2E Encryption:** libsodium secretbox for sync
3. **Key Derivation:** PBKDF2 from user password
4. **No External Tracking:** Analytics opt-in only
5. **Minimal Permissions:** Request only necessary permissions
