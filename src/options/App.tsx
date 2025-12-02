import { useState } from 'react'

type SettingsTab = 'general' | 'ai' | 'sync' | 'import' | 'about'

export default function App() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general')
  const [settings, setSettings] = useState({
    theme: 'system',
    aiEnabled: true,
    aiProvider: 'local',
    autoTagOnSave: true,
    syncEnabled: false,
  })

  const tabs: { id: SettingsTab; label: string; icon: string }[] = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'ai', label: 'AI Settings', icon: '🤖' },
    { id: 'sync', label: 'Sync', icon: '🔄' },
    { id: 'import', label: 'Import/Export', icon: '📦' },
    { id: 'about', label: 'About', icon: 'ℹ️' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">B</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">BookmarkBrain Settings</h1>
            <p className="text-sm text-gray-500">Configure your smart bookmark manager</p>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <nav className="w-48 flex-shrink-0">
            <ul className="space-y-1">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <main className="flex-1 bg-white rounded-xl border border-gray-200 p-6">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Theme
                    </label>
                    <select
                      value={settings.theme}
                      onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="system">System</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div>
                      <p className="font-medium text-gray-900">Auto-tag on save</p>
                      <p className="text-sm text-gray-500">Automatically generate AI tags when saving</p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, autoTagOnSave: !settings.autoTagOnSave })}
                      className={`relative w-11 h-6 rounded-full transition ${
                        settings.autoTagOnSave ? 'bg-primary' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition ${
                          settings.autoTagOnSave ? 'translate-x-5' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">AI Settings</h2>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Local AI Active</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    AI runs locally on your device. Your data never leaves your computer.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      AI Provider
                    </label>
                    <select
                      value={settings.aiProvider}
                      onChange={(e) => setSettings({ ...settings, aiProvider: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="local">Local (WebLLM)</option>
                      <option value="cloud" disabled>Cloud (Pro) ⭐</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div>
                      <p className="font-medium text-gray-900">Enable AI features</p>
                      <p className="text-sm text-gray-500">Auto-tagging, categorization, and search</p>
                    </div>
                    <button
                      onClick={() => setSettings({ ...settings, aiEnabled: !settings.aiEnabled })}
                      className={`relative w-11 h-6 rounded-full transition ${
                        settings.aiEnabled ? 'bg-primary' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition ${
                          settings.aiEnabled ? 'translate-x-5' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong>Model:</strong> Qwen2-0.5B-Instruct (~500MB)
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Status:</strong> Not downloaded
                  </p>
                  <button className="mt-3 px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-hover transition">
                    Download Model
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'sync' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Sync Settings</h2>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    Cross-browser sync is a Pro feature. Upgrade to sync your bookmarks across Chrome, Firefox, and Safari.
                  </p>
                  <button className="mt-3 px-4 py-2 bg-secondary text-white text-sm rounded-lg hover:bg-secondary/90 transition">
                    Upgrade to Pro - $5/mo
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'import' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Import / Export</h2>

                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Import Bookmarks</h3>
                    <p className="text-sm text-gray-500 mb-3">
                      Import from Chrome, Firefox, Pocket, Raindrop.io, or HTML file
                    </p>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-hover transition">
                        Import from Chrome
                      </button>
                      <button className="px-4 py-2 border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition">
                        Upload File
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Export Bookmarks</h3>
                    <p className="text-sm text-gray-500 mb-3">
                      Export your bookmarks to JSON, HTML, or CSV format
                    </p>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition">
                        Export JSON
                      </button>
                      <button className="px-4 py-2 border border-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition">
                        Export HTML
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">About BookmarkBrain</h2>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                      <span className="text-white text-3xl font-bold">B</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">BookmarkBrain</p>
                      <p className="text-sm text-gray-500">Version 1.0.0</p>
                    </div>
                  </div>

                  <p className="text-gray-600">
                    Smart bookmarks. Local AI. Your privacy.
                  </p>

                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <a href="https://bookmarkbrain.app" target="_blank" rel="noopener" className="block text-sm text-primary hover:underline">
                      Website
                    </a>
                    <a href="https://twitter.com/bookmarkbrain" target="_blank" rel="noopener" className="block text-sm text-primary hover:underline">
                      Twitter
                    </a>
                    <a href="mailto:support@bookmarkbrain.app" className="block text-sm text-primary hover:underline">
                      Contact Support
                    </a>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
