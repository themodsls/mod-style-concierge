/**
 * Google Apps Script Web App URL for the Empowering Beauty Events sheet.
 *
 * Paste Betsy's deployed Web App URL here, for example:
 *   https://script.google.com/macros/s/AKfycb.../exec
 *
 * Leave this as an empty string until that URL exists. The hidden Staff QR
 * page can also save a test URL in localStorage so events can be tried
 * immediately without editing this file.
 */
export const TRACKER_ENDPOINT_URL = ''

/** localStorage key used by /staff-qr.html to override TRACKER_ENDPOINT_URL. */
export const TRACKER_ENDPOINT_STORAGE_KEY = 'eb_tracker_endpoint'

export function getTrackerEndpointUrl() {
  if (typeof window !== 'undefined') {
    try {
      const override = window.localStorage.getItem(TRACKER_ENDPOINT_STORAGE_KEY)?.trim()
      if (override) return override
    } catch {
      // Ignore storage access issues and fall back to the constant.
    }
  }
  return TRACKER_ENDPOINT_URL.trim()
}

export function setTrackerEndpointOverride(url: string) {
  const next = url.trim()
  if (!next) {
    window.localStorage.removeItem(TRACKER_ENDPOINT_STORAGE_KEY)
    return
  }
  window.localStorage.setItem(TRACKER_ENDPOINT_STORAGE_KEY, next)
}

export function isTrackerEndpointConfigured() {
  return getTrackerEndpointUrl().length > 0
}
