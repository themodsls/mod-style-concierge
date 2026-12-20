/**
 * Current Empowering Beauty staff used by the hidden Staff QR page
 * and referral tracker. Add a new hire from /staff-qr.html without editing code.
 */

export type StaffLocation =
  | 'The MOD Medspa'
  | 'The Style Lounge Salon'
  | 'Shared'
  | 'SLS & MOD'

export type StaffGroup = 'frontdesk' | 'mod' | 'both' | 'style-lounge'

export interface StaffMember {
  slug: string
  name: string
  location: StaffLocation
  role: string
  group: StaffGroup
}

export const CONCIERGE_PUBLIC_URL = 'https://themodsls.github.io/mod-style-concierge/'

export const CUSTOM_STAFF_STORAGE_KEY = 'eb_custom_staff'

export const STAFF_LOCATIONS: StaffLocation[] = [
  'The MOD Medspa',
  'The Style Lounge Salon',
  'Shared',
  'SLS & MOD',
]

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
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'amanda',
    name: 'Amanda',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'mikayla',
    name: 'Mikayla',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'betsy',
    name: 'Betsy',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'ivy',
    name: 'Ivy',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'addie',
    name: 'Addie',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'alondra',
    name: 'Alondra',
    location: 'The MOD Medspa',
    role: 'The MOD Medspa',
    group: 'mod',
  },
  {
    slug: 'lindsey',
    name: 'Lindsey',
    location: 'SLS & MOD',
    role: 'Both Locations — SLS & MOD',
    group: 'both',
  },
  {
    slug: 'bella',
    name: 'Bella',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'tristen',
    name: 'Tristen',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'sam-b',
    name: 'Sam B',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'sam-r',
    name: 'Sam R',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'jaycie',
    name: 'Jaycie',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'ashley',
    name: 'Ashley',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'jules',
    name: 'Jules',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'hanna',
    name: 'Hanna',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'claudia',
    name: 'Claudia',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'natalie',
    name: 'Natalie',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'lilly',
    name: 'Lilly',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'katlyn',
    name: 'Katlyn',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'maribeth',
    name: 'Maribeth',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
    group: 'style-lounge',
  },
  {
    slug: 'gracie',
    name: 'Gracie',
    location: 'The Style Lounge Salon',
    role: 'The Style Lounge Salon',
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

export function isStaffLocation(value: string): value is StaffLocation {
  return STAFF_LOCATIONS.includes(value as StaffLocation)
}

export function groupForLocation(location: StaffLocation): StaffGroup {
  if (location === 'The MOD Medspa') return 'mod'
  if (location === 'The Style Lounge Salon') return 'style-lounge'
  if (location === 'SLS & MOD') return 'both'
  return 'frontdesk'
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
        isStaffLocation(item.location),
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
