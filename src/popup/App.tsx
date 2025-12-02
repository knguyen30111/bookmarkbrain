import { useState, useEffect } from 'react'
import type { PageMetadata } from '@/types/bookmark'

export default function App() {
  const [currentTab, setCurrentTab] = useState<chrome.tabs.Tab | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [aiTags, setAiTags] = useState<string[]>([])

  useEffect(() => {
    // Get current tab info
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        setCurrentTab(tabs[0])
      }
    })
  }, [])

  const handleSave = async () => {
    if (!currentTab?.url || !currentTab?.id) return

    setIsSaving(true)

    try {
      // Get page metadata from content script
      const metadata: PageMetadata = await chrome.tabs.sendMessage(currentTab.id, {
        type: 'GET_PAGE_METADATA',
      }).then(res => res.data)

      // Generate AI tags (placeholder for now)
      const tags = ['bookmark', 'saved']
      setAiTags(tags)

      // Save bookmark
      await chrome.runtime.sendMessage({
        type: 'SAVE_BOOKMARK',
        payload: {
          url: metadata.url,
          title: metadata.title,
          description: metadata.description,
          favicon: metadata.favicon,
          aiTags: tags,
        },
      })

      setSaved(true)
    } catch (error) {
      console.error('Failed to save bookmark:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const openSidePanel = () => {
    chrome.sidePanel.open({ windowId: chrome.windows.WINDOW_ID_CURRENT })
    window.close()
  }

  const openOptions = () => {
    chrome.runtime.openOptionsPage()
  }

  return (
    <div className="popup-container p-4 bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
          <span className="text-white text-xs font-bold">B</span>
        </div>
        <h1 className="text-lg font-semibold text-gray-900">BookmarkBrain</h1>
      </div>

      {/* Current Page Preview */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="flex items-start gap-3">
          {currentTab?.favIconUrl && (
            <img
              src={currentTab.favIconUrl}
              alt=""
              className="w-4 h-4 mt-1 flex-shrink-0"
            />
          )}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-900 truncate">
              {currentTab?.title || 'Loading...'}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {currentTab?.url}
            </p>
          </div>
        </div>
      </div>

      {/* AI Tags Preview */}
      {aiTags.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">AI Tags:</p>
          <div className="flex flex-wrap gap-1">
            {aiTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Save Button */}
      {saved ? (
        <div className="flex items-center justify-center gap-2 py-2 text-success">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-medium">Saved to BookmarkBrain</span>
        </div>
      ) : (
        <button
          onClick={handleSave}
          disabled={isSaving || !currentTab?.url}
          className="w-full py-2 px-4 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? 'Saving...' : 'Save Bookmark'}
        </button>
      )}

      {/* Quick Actions */}
      <div className="flex justify-between mt-4 pt-4 border-t border-gray-200">
        <button
          onClick={openSidePanel}
          className="text-sm text-gray-600 hover:text-primary transition"
        >
          Open Full View
        </button>
        <button
          onClick={openOptions}
          className="text-sm text-gray-600 hover:text-primary transition"
        >
          Settings
        </button>
      </div>

      {/* Privacy Badge */}
      <div className="mt-3 flex items-center justify-center gap-1 text-xs text-gray-400">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        <span>Local AI - Your data stays private</span>
      </div>
    </div>
  )
}
