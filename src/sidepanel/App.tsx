import { useState } from 'react'

type ViewMode = 'grid' | 'list' | 'compact'

interface MockBookmark {
  id: string
  title: string
  url: string
  favicon: string
  tags: string[]
  category: string
  createdAt: string
}

const mockBookmarks: MockBookmark[] = [
  {
    id: '1',
    title: 'React Documentation',
    url: 'https://react.dev',
    favicon: 'https://react.dev/favicon.ico',
    tags: ['react', 'docs', 'frontend'],
    category: 'Development',
    createdAt: '2 hours ago',
  },
  {
    id: '2',
    title: 'TailwindCSS',
    url: 'https://tailwindcss.com',
    favicon: 'https://tailwindcss.com/favicon.ico',
    tags: ['css', 'styling', 'frontend'],
    category: 'Design',
    createdAt: '1 day ago',
  },
]

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [selectedCollection, setSelectedCollection] = useState('all')

  const collections = [
    { id: 'all', name: 'All Bookmarks', icon: '📁', count: 234 },
    { id: 'favorites', name: 'Favorites', icon: '⭐', count: 12 },
    { id: 'development', name: 'Development', icon: '💻', count: 89 },
    { id: 'design', name: 'Design', icon: '🎨', count: 34 },
    { id: 'reading', name: 'Reading List', icon: '📖', count: 23 },
  ]

  return (
    <div className="sidepanel-container flex flex-col bg-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">B</span>
          </div>
          <h1 className="text-lg font-semibold text-gray-900">BookmarkBrain</h1>
        </div>
        <button
          onClick={() => chrome.runtime.openOptionsPage()}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </header>

      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bookmarks..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="px-1.5 py-0.5 text-xs bg-gray-100 text-gray-500 rounded">⌘K</kbd>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center justify-end gap-1 mt-2">
          {(['grid', 'list', 'compact'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`p-1.5 rounded ${
                viewMode === mode ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-100'
              }`}
            >
              {mode === 'grid' && (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              )}
              {mode === 'list' && (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              )}
              {mode === 'compact' && (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Collections Sidebar */}
        <aside className="w-40 border-r border-gray-200 p-3 overflow-y-auto">
          <h2 className="text-xs font-semibold text-gray-500 uppercase mb-2">Collections</h2>
          <nav className="space-y-1">
            {collections.map((collection) => (
              <button
                key={collection.id}
                onClick={() => setSelectedCollection(collection.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-lg transition ${
                  selectedCollection === collection.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{collection.icon}</span>
                <span className="flex-1 text-left truncate">{collection.name}</span>
                <span className="text-xs text-gray-400">{collection.count}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Bookmarks List */}
        <main className="flex-1 p-4 overflow-y-auto">
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {mockBookmarks.map((bookmark) => (
              <a
                key={bookmark.id}
                href={bookmark.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 border border-gray-200 rounded-lg hover:border-primary hover:shadow-sm transition"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={bookmark.favicon}
                    alt=""
                    className="w-4 h-4 mt-0.5"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><rect fill="%23ddd" width="20" height="20" rx="4"/></svg>'
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-gray-900 truncate">{bookmark.title}</h3>
                    <p className="text-xs text-gray-500 truncate">{bookmark.url}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {bookmark.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{bookmark.createdAt}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {mockBookmarks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No bookmarks yet</p>
              <p className="text-sm text-gray-400 mt-1">Save your first bookmark to get started</p>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="flex items-center justify-between p-3 border-t border-gray-200 text-xs text-gray-500">
        <span>234 bookmarks • Last synced: 2 min ago</span>
        <button className="px-3 py-1 bg-secondary/10 text-secondary rounded-full hover:bg-secondary/20 transition">
          Upgrade to Pro ⭐
        </button>
      </footer>
    </div>
  )
}
