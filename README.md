# BookmarkBrain

> Smart bookmarks. Local AI. Your privacy.

AI-powered Chrome Extension for intelligent bookmark management with local AI processing. Save bookmarks with one click, let AI auto-tag and categorize, search with natural language - all while keeping your data private on your device.

## Features

### Free Tier
- **One-Click Save** - Save current page with Ctrl+Shift+B
- **Local AI Tagging** - AI generates relevant tags automatically
- **Basic Search** - Find bookmarks by title, URL, or tags
- **Collections** - Organize with up to 3 collections
- **Import/Export** - Import from Chrome, Firefox, Pocket, Raindrop.io

### Pro Tier ($5/month)
- **Semantic Search** - Search with natural language
- **Cloud AI** - Faster, more accurate tagging
- **Unlimited Collections** - No limits on organization
- **Cross-Browser Sync** - E2E encrypted sync across browsers
- **AI Summaries** - One-line summaries for each bookmark
- **Page Archive** - Save pages offline

## Tech Stack

- **Extension:** Manifest V3, TypeScript, React 18, Vite
- **Styling:** TailwindCSS
- **State:** Zustand
- **Storage:** IndexedDB (Dexie.js)
- **Local AI:** WebLLM (Qwen2-0.5B-Instruct), Transformers.js

## Development

### Prerequisites
- Node.js 18+
- Chrome 124+ (for WebGPU)

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type check
npm run typecheck
```

### Load Extension in Chrome

1. Build the extension: `npm run build`
2. Open Chrome → `chrome://extensions`
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the `dist` folder

## Project Structure

```
src/
├── background/      # Service worker
├── popup/           # Popup UI (quick add)
├── sidepanel/       # Side panel (full view)
├── options/         # Settings page
├── content/         # Content scripts
├── ai/              # AI services
├── storage/         # IndexedDB
├── hooks/           # React hooks
├── stores/          # Zustand stores
├── components/      # Shared components
├── utils/           # Utilities
└── types/           # TypeScript types
```

## Documentation

- [Project Overview](./docs/project-overview-pdr.md)
- [System Architecture](./docs/system-architecture.md)
- [Code Standards](./docs/code-standards.md)
- [Design Guidelines](./docs/design-guidelines.md)
- [Deployment Guide](./docs/deployment-guide.md)
- [Project Roadmap](./docs/project-roadmap.md)

## Privacy

BookmarkBrain is privacy-first:
- **Local AI** - All AI processing runs on your device
- **No Tracking** - We don't track your browsing
- **E2E Encryption** - Pro sync uses end-to-end encryption
- **Your Data** - Bookmarks never leave your device (unless you opt into sync)

## License

MIT

---

Built with care for people who save a lot.
