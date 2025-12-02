# BookmarkBrain - Code Standards

## File Organization

```
src/
├── manifest.json
├── background/
│   ├── index.ts                 # Service worker entry
│   ├── bookmark-manager.ts      # CRUD operations
│   ├── context-menu.ts          # Right-click menu
│   ├── message-handler.ts       # Message routing
│   └── alarms.ts                # Scheduled tasks
├── popup/
│   ├── index.html
│   ├── main.tsx
│   ├── App.tsx
│   └── components/
├── sidepanel/
│   ├── index.html
│   ├── main.tsx
│   ├── App.tsx
│   └── components/
├── options/
│   ├── index.html
│   ├── main.tsx
│   └── pages/
├── content/
│   ├── index.ts
│   └── page-analyzer.ts
├── ai/
│   ├── ai-service-factory.ts
│   ├── local-ai-service.ts
│   ├── cloud-ai-service.ts
│   ├── embedding-service.ts
│   └── prompts/
├── storage/
│   ├── db.ts                    # Dexie.js setup
│   ├── bookmark-store.ts
│   ├── collection-store.ts
│   └── settings-store.ts
├── sync/
│   ├── sync-engine.ts
│   ├── crdt-manager.ts
│   └── encryption-service.ts
├── hooks/
│   ├── use-bookmarks.ts
│   ├── use-collections.ts
│   ├── use-search.ts
│   └── use-ai.ts
├── stores/
│   ├── bookmark-store.ts
│   ├── ui-store.ts
│   └── auth-store.ts
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── modal.tsx
│   │   └── tag.tsx
│   └── shared/
│       ├── bookmark-card.tsx
│       └── loading-spinner.tsx
├── utils/
│   ├── url-parser.ts
│   ├── favicon-fetcher.ts
│   └── date-utils.ts
├── styles/
│   └── globals.css
└── types/
    ├── bookmark.ts
    ├── collection.ts
    └── ai.ts
```

## Naming Conventions

### Files
- **kebab-case** for all file names: `bookmark-card.tsx`, `use-bookmarks.ts`
- Component files: `component-name.tsx`
- Hook files: `use-hook-name.ts`
- Store files: `store-name-store.ts`
- Type files: `type-name.ts`

### Code
- **PascalCase** for components: `BookmarkCard`, `SearchBar`
- **camelCase** for functions/variables: `handleSave`, `isLoading`
- **UPPER_CASE** for constants: `MAX_BOOKMARKS`, `API_URL`
- **Interface/Type** prefix: `Bookmark`, `Collection` (no I prefix)

## TypeScript Guidelines

```typescript
// Prefer interfaces for objects
interface Bookmark {
  id: string;
  url: string;
  title: string;
}

// Use type for unions/intersections
type AIProvider = 'local' | 'cloud';
type BookmarkWithCollection = Bookmark & { collection: Collection };

// Explicit return types for functions
function getBookmark(id: string): Bookmark | undefined {
  // ...
}

// Async functions
async function saveBookmark(bookmark: Bookmark): Promise<void> {
  // ...
}

// Use const assertions for enums
const CATEGORIES = {
  DEVELOPMENT: 'Development',
  DESIGN: 'Design',
  BUSINESS: 'Business',
} as const;
```

## React Component Patterns

```typescript
// Functional component with TypeScript
interface BookmarkCardProps {
  bookmark: Bookmark;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function BookmarkCard({ bookmark, onEdit, onDelete }: BookmarkCardProps) {
  return (
    <div className="rounded-lg border p-4">
      {/* Component content */}
    </div>
  );
}

// Hook usage
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Return object with named properties
  return { bookmarks, isLoading, addBookmark, deleteBookmark };
}
```

## State Management (Zustand)

```typescript
// Store definition
interface BookmarkStore {
  bookmarks: Bookmark[];
  isLoading: boolean;
  addBookmark: (bookmark: Omit<Bookmark, 'id'>) => Promise<void>;
  deleteBookmark: (id: string) => Promise<void>;
}

export const useBookmarkStore = create<BookmarkStore>((set, get) => ({
  bookmarks: [],
  isLoading: false,
  addBookmark: async (bookmark) => {
    // Implementation
  },
  deleteBookmark: async (id) => {
    // Implementation
  },
}));
```

## Error Handling

```typescript
// Custom error types
class BookmarkError extends Error {
  constructor(message: string, public code: string) {
    super(message);
    this.name = 'BookmarkError';
  }
}

// Try-catch with specific handling
async function saveBookmark(data: BookmarkInput): Promise<Bookmark> {
  try {
    const bookmark = await db.bookmarks.add(data);
    return bookmark;
  } catch (error) {
    if (error instanceof Dexie.ConstraintError) {
      throw new BookmarkError('Bookmark already exists', 'DUPLICATE');
    }
    throw error;
  }
}
```

## CSS/Tailwind Guidelines

```css
/* Use Tailwind utilities primarily */
/* Custom CSS only when necessary */

/* Color palette via CSS variables */
:root {
  --primary: #6366F1;
  --primary-hover: #4F46E5;
  --success: #10B981;
  --warning: #F59E0B;
  --error: #EF4444;
}

/* Dark mode */
:root[data-theme="dark"] {
  --bg-primary: #111827;
  --text-primary: #F9FAFB;
}
```

## Testing Standards

```typescript
// Unit test structure
describe('BookmarkStore', () => {
  beforeEach(() => {
    // Setup
  });

  it('should add a bookmark', async () => {
    // Arrange
    const bookmark = { url: 'https://example.com', title: 'Example' };

    // Act
    const result = await bookmarkStore.add(bookmark);

    // Assert
    expect(result.id).toBeDefined();
    expect(result.url).toBe(bookmark.url);
  });
});
```

## Performance Guidelines

1. **Lazy loading:** Use React.lazy for route-based code splitting
2. **Memoization:** Use useMemo/useCallback for expensive operations
3. **Virtual lists:** Use virtualization for long bookmark lists
4. **Debouncing:** Debounce search input (300ms)
5. **IndexedDB:** Use transactions for bulk operations
