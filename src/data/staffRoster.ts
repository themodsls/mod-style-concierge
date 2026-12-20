/**
 * Current Empowering Beauty staff used by the hidden Staff QR page
 * and referral tracker. Names come only from this repository's pages
 * and data files. Add a new hire from /staff-qr.html without editing code.
 */

export type StaffLocation = 'The MOD Medspa' | 'The Style Lounge Salon' | 'Shared'

export interface StaffMember {
  slug: string
  name: string
  location: StaffLocation
  role: string
  group: 'frontdesk' | 'mod' | 'style-lounge'
}

export const CONCIERGE_PUBLIC_URL = 'https://themodsls.github.io/mod-style-concierge/'

export const CUSTOM_STAFF_STORAGE_KEY = 'eb_custom_staff'

export const staffRoster: StaffMember[] = [
  {
    slug: 'frontdesk',
    name: 'Front Desk',
    location: 'Shared',
    role: 'Lobby / Checkout iPad',
    group: 'frontdesk',
  },
  {
    slug: 'brenda',
    name: 'Brenda',
    location: 'The MOD Medspa',
    role: 'MOD Medspa Injector',
    group: 'mod',
  },
  {
    slug: 'amanda',
    name: 'Amanda',
    location: 'The MOD Medspa',
    role: 'MOD Medspa Injector',
    group: 'mod',
  },
  {
    slug: 'mikayla',
    name: 'Mikayla',
    location: 'The MOD Medspa',
    role: 'MOD Medspa Esthetics',
    group: 'mod',
  },
  {
    slug: 'betsy',
    name: 'Betsy',
    location: 'The MOD Medspa',
    role: 'Co-owner, The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'lindsey',
    name: 'Lindsey',
    location: 'The Style Lounge Salon',
    role: 'Owner, The Style Lounge Salon',
    group: 'style-lounge',
  },
]

export function referralUrlFor(slug: string) {
  return `${CONCIERGE_PUBLIC_URL}?ref=${encodeURIComponent(slug)}`
}

export function titleCaseSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function isValidRefSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
}

export function slugFromName(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function readCustomStaff(): StaffMember[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CUSTOM_STAFF_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StaffMember[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) =>
        item &&
        typeof item.slug === 'string' &&
        typeof item.name === 'string' &&
        (item.location === 'The MOD Medspa' ||
          item.location === 'The Style Lounge Salon' ||
          item.location === 'Shared'),
    )
  } catch {
    return []
  }
}

export function writeCustomStaff(members: StaffMember[]) {
  window.localStorage.setItem(CUSTOM_STAFF_STORAGE_KEY, JSON.stringify(members))
}

export function allStaffMembers(): StaffMember[] {
  const custom = readCustomStaff()
  const seen = new Set(staffRoster.map((member) => member.slug))
  return [...staffRoster, ...custom.filter((member) => !seen.has(member.slug))]
}

export function lookupStaff(slug: string): Pick<StaffMember, 'slug' | 'name' | 'location'> {
  const match = allStaffMembers().find((member) => member.slug === slug)
  if (match) {
    return { slug: match.slug, name: match.name, location: match.location }
  }
  return {
    slug,
    name: titleCaseSlug(slug),
    location: 'Shared',
  }
}
