/**
 * Anonymous referral and event tracker for the Empowering Beauty concierge.
 *
 * Collects ZERO PII: never names, emails, phones, or health details from guests.
 * Events fire only while an active ?ref= slug is stored for this visitor.
 */

import { isValidRefSlug, lookupStaff, type StaffLocation } from '../data/staffRoster'
import { getTrackerEndpointUrl } from './tracker-config'

export type TrackerEventType = 'scan' | 'quiz_complete' | 'book_click'

export interface TrackerPayload {
  timestamp: string
  date: string
  ref: string
  staff_name: string
  location: StaffLocation
  event_type: TrackerEventType
  detail: string
  target_url: string
  session_id: string
}

export interface ActiveReferral {
  ref: string
  staff_name: string
  location: StaffLocation
  captured_at: string
}

const REFERRAL_KEY = 'eb_referral'
const SESSION_ID_KEY = 'eb_session_id'
const SCAN_KEY_PREFIX = 'eb_scan_logged_'
const QUIZ_KEY = 'eb_quiz_complete_logged'
const TTL_MS = 24 * 60 * 60 * 1000

interface StoredReferral extends ActiveReferral {
  expires_at: number
}

function chicagoDate(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

function randomToken() {
  const bytes = new Uint8Array(8)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function getSessionId() {
  try {
    const existing = sessionStorage.getItem(SESSION_ID_KEY)
    if (existing) return existing
    const next = `sess_${randomToken()}`
    sessionStorage.setItem(SESSION_ID_KEY, next)
    return next
  } catch {
    return `sess_${randomToken()}`
  }
}

function readStoredReferral(storage: Storage): StoredReferral | null {
  try {
    const raw = storage.getItem(REFERRAL_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredReferral
    if (!parsed?.ref || !isValidRefSlug(parsed.ref)) return null
    if (typeof parsed.expires_at === 'number' && parsed.expires_at < Date.now()) {
      storage.removeItem(REFERRAL_KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function writeReferral(referral: ActiveReferral) {
  const stored: StoredReferral = {
    ...referral,
    expires_at: Date.now() + TTL_MS,
  }
  const serialized = JSON.stringify(stored)
  try {
    sessionStorage.setItem(REFERRAL_KEY, serialized)
  } catch {
    // Private mode can block sessionStorage.
  }
  try {
    localStorage.setItem(REFERRAL_KEY, serialized)
  } catch {
    // Private mode can block localStorage.
  }
}

export function getActiveReferral(): ActiveReferral | null {
  if (typeof window === 'undefined') return null
  const fromSession = readStoredReferral(sessionStorage)
  const stored = fromSession ?? readStoredReferral(localStorage)
  if (!stored) return null
  if (!fromSession) {
    writeReferral({
      ref: stored.ref,
      staff_name: stored.staff_name,
      location: stored.location,
      captured_at: stored.captured_at,
    })
  }
  return {
    ref: stored.ref,
    staff_name: stored.staff_name,
    location: stored.location,
    captured_at: stored.captured_at,
  }
}

export function referralReminderText(referral = getActiveReferral()) {
  if (!referral) return ''
  if (referral.ref === 'frontdesk') {
    return 'Mention Front Desk in your Phorest booking notes.'
  }
  return `Booking with a referral? Mention ${referral.staff_name} in your Phorest booking notes.`
}

function parseRefFromLocation() {
  const params = new URLSearchParams(window.location.search)
  const raw = params.get('ref')?.trim().toLowerCase() ?? ''
  return isValidRefSlug(raw) ? raw : ''
}

function captureReferralFromUrl() {
  const slug = parseRefFromLocation()
  if (!slug) return getActiveReferral()
  const staff = lookupStaff(slug)
  const referral: ActiveReferral = {
    ref: staff.slug,
    staff_name: staff.name,
    location: staff.location,
    captured_at: new Date().toISOString(),
  }
  writeReferral(referral)
  return referral
}

function buildPayload(
  eventType: TrackerEventType,
  detail: string,
  targetUrl: string,
  referral: ActiveReferral,
): TrackerPayload {
  const now = new Date()
  return {
    timestamp: now.toISOString(),
    date: chicagoDate(now),
    ref: referral.ref,
    staff_name: referral.staff_name,
    location: referral.location,
    event_type: eventType,
    detail,
    target_url: targetUrl,
    session_id: getSessionId(),
  }
}

export function sendTrackerPayload(payload: TrackerPayload, endpoint = getTrackerEndpointUrl()) {
  if (!endpoint) return false
  const body = JSON.stringify(payload)
  try {
    void fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
      keepalive: true,
    })
    return true
  } catch {
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: 'text/plain;charset=utf-8' })
        return navigator.sendBeacon(endpoint, blob)
      }
    } catch {
      return false
    }
    return false
  }
}

function alreadyLogged(key: string) {
  try {
    return sessionStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function markLogged(key: string) {
  try {
    sessionStorage.setItem(key, '1')
  } catch {
    // Ignore storage failures; duplicate events are preferable to blocking UX.
  }
}

export function trackScan(referral = getActiveReferral()) {
  if (!referral) return
  const key = `${SCAN_KEY_PREFIX}${referral.ref}`
  if (alreadyLogged(key)) return
  markLogged(key)
  sendTrackerPayload(buildPayload('scan', '', '', referral))
}

export function trackQuizComplete(detail: string) {
  const referral = getActiveReferral()
  if (!referral) return
  if (alreadyLogged(QUIZ_KEY)) return
  markLogged(QUIZ_KEY)
  sendTrackerPayload(buildPayload('quiz_complete', detail, '', referral))
}

export function trackBookClick(detail: string, targetUrl: string) {
  const referral = getActiveReferral()
  if (!referral) return
  sendTrackerPayload(buildPayload('book_click', detail, targetUrl, referral))
}

export function sendTestScanEvent(endpoint?: string) {
  const staff = lookupStaff('frontdesk')
  const referral: ActiveReferral = {
    ref: staff.slug,
    staff_name: staff.name,
    location: staff.location,
    captured_at: new Date().toISOString(),
  }
  const payload = buildPayload('scan', '', '', referral)
  const sent = sendTrackerPayload(payload, endpoint ?? getTrackerEndpointUrl())
  return { payload, sent }
}

function isPhorestBookingUrl(href: string) {
  try {
    const url = new URL(href, window.location.href)
    if (!/phorest\.com$/i.test(url.hostname) && !url.hostname.endsWith('.phorest.com')) {
      return false
    }
    if (url.hostname.startsWith('gift-cards.')) return false
    return true
  } catch {
    return /phorest\.com/i.test(href) && !/gift-cards\.phorest\.com/i.test(href)
  }
}

function detailFromBookingLink(anchor: HTMLAnchorElement) {
  const explicit = anchor.getAttribute('data-track-detail')?.trim()
  if (explicit) return explicit
  const labelled = anchor.getAttribute('aria-label')?.trim()
  if (labelled) return labelled
  const heading = anchor.closest('article, section, li, div')?.querySelector('h1, h2, h3, h4')
  const headingText = heading?.textContent?.trim()
  if (headingText) return headingText
  return anchor.textContent?.trim() || 'Phorest booking'
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element)) return
  const anchor = target.closest('a')
  if (!(anchor instanceof HTMLAnchorElement)) return
  const href = anchor.href
  if (!href || !isPhorestBookingUrl(href)) return
  trackBookClick(detailFromBookingLink(anchor), href)
}

let started = false

export function initTracker() {
  if (typeof window === 'undefined' || started) return
  started = true
  const landedWithRef = Boolean(parseRefFromLocation())
  const referral = captureReferralFromUrl()
  if (landedWithRef && referral) {
    trackScan(referral)
  }
  document.addEventListener('click', onDocumentClick, true)
}

export function buildPayloadForTests(
  eventType: TrackerEventType,
  detail: string,
  targetUrl: string,
  referral: ActiveReferral,
) {
  return buildPayload(eventType, detail, targetUrl, referral)
}
