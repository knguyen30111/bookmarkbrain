/**
 * BookmarkBrain Service Worker
 * Handles background tasks, message routing, and AI operations
 */

import type { Message, MessageResponse, PageMetadata, Bookmark } from '@/types/bookmark'

// Initialize context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'save-to-bookmarkbrain',
    title: 'Save to BookmarkBrain',
    contexts: ['page', 'link'],
  })

  console.log('BookmarkBrain extension installed')
})

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'save-to-bookmarkbrain') {
    const url = info.linkUrl || info.pageUrl
    if (url && tab?.id) {
      handleSaveBookmark(url, tab)
    }
  }
})

// Handle keyboard shortcuts
chrome.commands.onCommand.addListener((command) => {
  if (command === 'save-bookmark') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url) {
        handleSaveBookmark(tabs[0].url, tabs[0])
      }
    })
  } else if (command === 'open-sidepanel') {
    chrome.sidePanel.open({ windowId: chrome.windows.WINDOW_ID_CURRENT })
  }
})

// Handle messages from popup/sidepanel/content scripts
chrome.runtime.onMessage.addListener(
  (message: Message, sender, sendResponse: (response: MessageResponse) => void) => {
    handleMessage(message, sender)
      .then(sendResponse)
      .catch((error) => {
        sendResponse({ success: false, error: error.message })
      })
    return true // Indicates async response
  }
)

async function handleMessage(
  message: Message,
  _sender: chrome.runtime.MessageSender
): Promise<MessageResponse> {
  switch (message.type) {
    case 'SAVE_BOOKMARK':
      return handleSaveBookmarkMessage(message.payload as Partial<Bookmark>)

    case 'GET_PAGE_METADATA':
      return { success: true, data: message.payload as PageMetadata }

    case 'GENERATE_TAGS':
      // TODO: Implement AI tag generation
      return { success: true, data: ['placeholder', 'tags'] }

    default:
      return { success: false, error: `Unknown message type: ${message.type}` }
  }
}

async function handleSaveBookmark(_url: string, tab: chrome.tabs.Tab): Promise<void> {
  // Request metadata from content script
  if (tab.id) {
    try {
      const response = await chrome.tabs.sendMessage(tab.id, { type: 'GET_PAGE_METADATA' })
      console.log('Page metadata:', response)
      // TODO: Save to IndexedDB
    } catch (error) {
      console.error('Failed to get page metadata:', error)
    }
  }
}

async function handleSaveBookmarkMessage(
  data: Partial<Bookmark>
): Promise<MessageResponse<Bookmark>> {
  try {
    const bookmark: Bookmark = {
      id: crypto.randomUUID(),
      url: data.url || '',
      title: data.title || '',
      description: data.description,
      favicon: data.favicon,
      aiTags: data.aiTags || [],
      aiCategory: data.aiCategory || 'Other',
      userTags: data.userTags,
      userNotes: data.userNotes,
      isFavorite: data.isFavorite || false,
      isArchived: data.isArchived || false,
      collectionIds: data.collectionIds || [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      syncVersion: 1,
      isDeleted: false,
    }

    // TODO: Save to IndexedDB via storage module
    console.log('Saving bookmark:', bookmark)

    return { success: true, data: bookmark }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}

// Set side panel behavior
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: false })

export {}
