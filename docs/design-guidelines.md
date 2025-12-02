# BookmarkBrain - Design Guidelines

## Design Principles

### 1. Zero Friction
- Save should be 1 click
- Search should be instant
- AI should be invisible (just works)

### 2. Progressive Disclosure
- Simple by default
- Power features discoverable, not overwhelming
- Settings hide complexity

### 3. Privacy Visible
- Show "Local AI" badge prominently
- "Your data stays on your device"
- Encryption indicators for sync

### 4. Delightful Details
- Smooth animations (but not slow)
- Satisfying micro-interactions
- Celebrate milestones (100th bookmark!)

## Color Palette

### Light Theme
```css
:root {
  /* Primary Colors */
  --primary: #6366F1;           /* Indigo - main actions */
  --primary-hover: #4F46E5;
  --secondary: #EC4899;         /* Pink - Pro badge, highlights */

  /* Semantic Colors */
  --success: #10B981;           /* Green - saved, synced */
  --warning: #F59E0B;           /* Amber - dead links, limits */
  --error: #EF4444;             /* Red - errors, delete */

  /* Backgrounds */
  --bg-primary: #FFFFFF;
  --bg-secondary: #F9FAFB;
  --bg-tertiary: #F3F4F6;

  /* Text */
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --text-tertiary: #9CA3AF;

  /* Borders */
  --border: #E5E7EB;
  --border-focus: #6366F1;
}
```

### Dark Theme
```css
:root[data-theme="dark"] {
  --bg-primary: #111827;
  --bg-secondary: #1F2937;
  --bg-tertiary: #374151;

  --text-primary: #F9FAFB;
  --text-secondary: #D1D5DB;
  --text-tertiary: #9CA3AF;

  --border: #374151;
}
```

## Typography

```css
/* Font Stack */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Scale */
--text-xs: 0.75rem;    /* 12px - metadata, timestamps */
--text-sm: 0.875rem;   /* 14px - body text, tags */
--text-base: 1rem;     /* 16px - main content */
--text-lg: 1.125rem;   /* 18px - titles */
--text-xl: 1.25rem;    /* 20px - headings */
--text-2xl: 1.5rem;    /* 24px - page titles */
```

## Component Specifications

### Bookmark Card
```
┌─────────────────────────────────────────────────────────────┐
│ ┌───────────────────────────────────────────────────────┐   │
│ │                    [Thumbnail]                        │   │
│ │                     200x120                           │   │
│ └───────────────────────────────────────────────────────┘   │
│                                                              │
│ [Favicon] Article Title Goes Here and Can Be...   [⭐][⋮]   │
│                                                              │
│ 📝 AI-generated summary appears here...                     │
│                                                              │
│ ┌────────┐ ┌────────┐ ┌─────────┐                          │
│ │ #react │ │#tutorial│ │ #hooks │                          │
│ └────────┘ └────────┘ └─────────┘                          │
│                                                              │
│ example.com • Saved 2 hours ago          [Development]      │
└─────────────────────────────────────────────────────────────┘

Dimensions:
- Card: 280px width (grid), full width (list)
- Thumbnail: 200x120px, rounded-lg
- Padding: 12px
- Gap: 8px
- Tags: pill shape, 6px padding, rounded-full
```

### Search Bar
```
┌─────────────────────────────────────────────────────────────┐
│ 🔍 Search bookmarks or ask AI...              [⌘K] [🎤]     │
└─────────────────────────────────────────────────────────────┘

States:
- Default: border-gray-200, placeholder visible
- Focused: border-primary, shadow-md
- With query: show clear button (✕)
- AI mode: purple glow, "🤖 AI" badge
```

### Popup (Quick Add)
```
┌─────────────────────────────────────┐
│  ✅ Saved to BookmarkBrain          │
│                                     │
│  [Favicon] Article Title Here...    │
│  example.com                        │
│                                     │
│  AI Tags: #react #tutorial #hooks   │
│                                     │
│  [Add to Collection ▼] [Edit]       │
└─────────────────────────────────────┘

Width: 320px
Padding: 16px
```

### Side Panel
```
┌────────────────────────────────────────────────────────────────┐
│ 🔍 Search bookmarks...                    [Grid][List][≡]  [⚙]│
├────────────┬───────────────────────────────────────────────────┤
│            │                                                    │
│ Collections│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ │
│            │  │ [thumb] │ │ [thumb] │ │ [thumb] │ │ [thumb] │ │
│ 📁 All     │  │ Title.. │ │ Title.. │ │ Title.. │ │ Title.. │ │
│ ⭐ Favs    │  │ #tag    │ │ #tag    │ │ #tag    │ │ #tag    │ │
│ 💻 Dev     │  └─────────┘ └─────────┘ └─────────┘ └─────────┘ │
│ 📖 Read    │                                                    │
│            │                                                    │
├────────────┴───────────────────────────────────────────────────┤
│ 234 bookmarks • Last synced: 2 min ago              [Upgrade ⭐]│
└────────────────────────────────────────────────────────────────┘

Width: 400px (minimum)
Sidebar: 160px
```

### Pro Upgrade Banner
```
┌─────────────────────────────────────────────────────────────┐
│  ⭐ Unlock Smart Features                                   │
│  Get semantic search, cross-browser sync, and more.        │
│  ┌───────────────────┐  ┌────────────────────────────────┐  │
│  │  Upgrade to Pro   │  │  Learn More                    │  │
│  │      $5/mo        │  │                                │  │
│  └───────────────────┘  └────────────────────────────────┘  │
│                                                    [✕ Hide] │
└─────────────────────────────────────────────────────────────┘

Placement: Bottom of sidepanel (sticky)
Dismissable: Remembers for 7 days
```

## Animation Guidelines

### Transitions
- **Duration:** 150-200ms for micro-interactions
- **Easing:** `ease-out` for entries, `ease-in` for exits
- **Transform:** Prefer transform over layout changes

### Loading States
- Use skeleton screens for content loading
- Spinner for actions in progress
- Progress bar for model downloads

### Feedback
- Button press: scale(0.98)
- Hover: subtle background change
- Success: green checkmark animation
- Error: shake animation

## Accessibility

1. **Color Contrast:** WCAG 2.1 AA minimum
2. **Focus States:** Visible focus rings
3. **Keyboard Navigation:** Full keyboard support
4. **Screen Readers:** ARIA labels on interactive elements
5. **Reduced Motion:** Respect `prefers-reduced-motion`

## Responsive Breakpoints

```css
/* Popup: Fixed width */
.popup { width: 320px; }

/* Side Panel */
.sidepanel { min-width: 400px; max-width: 600px; }

/* Options Page */
.options { max-width: 800px; margin: 0 auto; }
```
