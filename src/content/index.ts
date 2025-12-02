/**
 * BookmarkBrain Content Script
 * Extracts page metadata and handles page-level interactions
 */

import type { Message, PageMetadata, MessageResponse } from '@/types/bookmark'

// Listen for messages from background script
chrome.runtime.onMessage.addListener(
  (
    message: Message,
    _sender: chrome.runtime.MessageSender,
    sendResponse: (response: MessageResponse<PageMetadata>) => void
  ) => {
    if (message.type === 'GET_PAGE_METADATA') {
      const metadata = extractPageMetadata()
      sendResponse({ success: true, data: metadata })
    }
    return true
  }
)

function extractPageMetadata(): PageMetadata {
  const url = window.location.href
  const title = document.title

  // Get meta description
  const descriptionMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="description"], meta[property="og:description"]'
  )
  const description = descriptionMeta?.content

  // Get favicon
  const faviconLink = document.querySelector<HTMLLinkElement>(
    'link[rel="icon"], link[rel="shortcut icon"]'
  )
  const favicon = faviconLink?.href || `${window.location.origin}/favicon.ico`

  // Get Open Graph image
  const ogImageMeta = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
  const ogImage = ogImageMeta?.content

  return {
    url,
    title,
    description,
    favicon,
    ogImage,
  }
}

// Auto-extract on page load for potential quick-save
const pageMetadata = extractPageMetadata()
console.log('BookmarkBrain: Page metadata extracted', pageMetadata)

export {}
