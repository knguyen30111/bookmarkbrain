# BookmarkBrain - Codebase Summary

## Project Type
Chrome Extension (Manifest V3) with Local AI capabilities

## Core Technologies
- **Language:** TypeScript
- **UI Framework:** React 18+
- **Build Tool:** Vite with @crxjs/vite-plugin
- **Styling:** TailwindCSS
- **State Management:** Zustand
- **Storage:** IndexedDB via Dexie.js
- **Local AI:** WebLLM (MLC AI) + Transformers.js

## Extension Entry Points

| Entry Point | Purpose | Location |
|-------------|---------|----------|
| Service Worker | Background operations | `src/background/index.ts` |
| Popup | Quick add interface | `src/popup/` |
| Side Panel | Full management view | `src/sidepanel/` |
| Options | Settings page | `src/options/` |
| Content Script | Page metadata extraction | `src/content/` |

## Key Modules

### AI Engine (`src/ai/`)
- `ai-service-factory.ts` - Factory for Local/Cloud AI switching
- `local-ai-service.ts` - WebLLM implementation
- `cloud-ai-service.ts` - OpenAI/Claude API (Pro)
- `embedding-service.ts` - Vector embeddings for semantic search

### Storage (`src/storage/`)
- `db.ts` - Dexie.js database setup
- `bookmark-store.ts` - Bookmark CRUD operations
- `collection-store.ts` - Collection management
- `settings-store.ts` - User preferences

### Sync (`src/sync/`)
- `sync-engine.ts` - Main sync orchestration
- `crdt-manager.ts` - Conflict-free data types
- `encryption-service.ts` - E2E encryption

### UI Components (`src/components/`)
- `ui/` - Base UI components (Button, Input, Modal)
- `shared/` - Shared components (BookmarkCard, LoadingSpinner)

## Data Flow

```
User Action → Popup/Panel UI → Chrome Message → Service Worker
                                                     ↓
                                              IndexedDB (Dexie)
                                                     ↓
                                            AI Service (if needed)
                                                     ↓
                                              Response → UI Update
```

## Chrome APIs Used
- `chrome.bookmarks` - Native bookmark access
- `chrome.storage` - Settings persistence
- `chrome.tabs` - Current tab info
- `chrome.contextMenus` - Right-click menu
- `chrome.sidePanel` - Side panel API
- `chrome.alarms` - Scheduled tasks

## External Dependencies
- `dexie` - IndexedDB wrapper
- `zustand` - State management
- `@mlc-ai/web-llm` - Local LLM runtime
- `@xenova/transformers` - Embeddings
- `libsodium-wrappers` - Encryption (Pro)

## Feature Flags
- Free tier: Local AI only, 500 bookmarks, 3 collections
- Pro tier: Cloud AI, unlimited, sync, summaries, archive
