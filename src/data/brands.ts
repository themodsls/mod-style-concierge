import { assetUrl } from '../lib/assets'
import { PHOREST_GENERAL } from './phorestLinks'
import type { BrandId } from '../types'

export const ADDRESS = '417 North Main Street, Austin, MN'
export const ADDRESS_FULL = '417 North Main Street, Austin, MN 55912'

export const SHARED_HOURS = [
  'Mon–Thu 9:00 AM–9:00 PM',
  'Fri 9:00 AM–7:00 PM',
  'Sat 8:00 AM–2:00 PM',
  'Sun Closed',
] as const

export const SHARED_HOURS_LINE = SHARED_HOURS.join(' · ')

export const brands = {
  mod: {
    id: 'mod' as const,
    name: 'The MOD Medspa',
    shortName: 'MOD Medspa',
    phone: '(507) 509-9065',
    email: 'hello@themodmedspa.com',
    website: 'https://themodmedspa.com/',
    bookingUrl: PHOREST_GENERAL.mod,
    giftCardUrl: 'https://gift-cards.phorest.com/salons/themodmedspa',
    instagram: 'https://www.instagram.com/themodmedspa/',
    hours: SHARED_HOURS,
    logo: assetUrl('logos/mod-logo.svg'),
    logoFooter: assetUrl('logos/mod-logo-footer.svg'),
  },
  'style-lounge': {
    id: 'style-lounge' as const,
    name: 'The Style Lounge Salon',
    shortName: 'Style Lounge',
    phone: '(507) 437-9333',
    email: 'stylelounge.bridal@gmail.com',
    website: 'https://thestyleloungesalon.com/',
    bookingUrl: PHOREST_GENERAL['style-lounge'],
    giftCardUrl: 'https://gift-cards.phorest.com/salons/thestyleloungesalon1',
    instagram: 'https://www.instagram.com/styleloungesalon/',
    hours: SHARED_HOURS,
    logoFull: assetUrl('logos/style-lounge-logo-full.svg'),
    logoDark: assetUrl('logos/style-lounge-logo-dark.svg'),
    logoSmall: assetUrl('logos/style-lounge-logo-small.svg'),
    logoOnLight: assetUrl('logos/style-lounge-logo-dark.svg'),
  },
}

export const CHERRY_FINANCING = {
  mod: 'https://pay.withcherry.com/glowmedspaaustin?utm_source=finder-revamp&m=3091',
  'style-lounge': 'https://pay.withcherry.com/thestyleloungesalon?utm_source=finder-revamp&m=3820',
} as const

export const CHERRY_COMPLIANCE =
  'Payment options through Cherry Technologies, Inc. are subject to eligibility and approval.'

export const WEIGHT_LOSS_URL = 'https://weightloss.themodmedspa.com/'
export const MATCHMAKING_URL = 'https://app.joinmya.com/styleloungesalon'

export function bookingUrlFor(brand: BrandId) {
  return brands[brand].bookingUrl
}

export const modCategories: { id: string; label: string }[] = [
  { id: 'all', label: 'All MOD' },
  { id: 'injectables', label: 'Injectables' },
  { id: 'facials', label: 'Facials & Peels' },
  { id: 'microneedling', label: 'Microneedling' },
  { id: 'laser', label: 'BBL Laser' },
  { id: 'brows-waxing', label: 'Brows & Waxing' },
  { id: 'consultations', label: 'Weight Loss & Consultations' },
  { id: 'memberships', label: 'Memberships & Specials' },
]

export const styleLoungeCategories: { id: string; label: string }[] = [
  { id: 'all', label: 'All Style Lounge' },
  { id: 'haircuts', label: 'Haircuts & Styling' },
  { id: 'color', label: 'Color & Dimensional Color' },
  { id: 'extensions', label: 'Extension Consultation & Hair Tinsel' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'texture', label: 'Texture' },
  { id: 'brows-waxing', label: 'Waxing' },
  { id: 'consultations', label: 'Consultations' },
]

export function serviceMatchesCategory(serviceCategory: string, filterId: string) {
  if (filterId === 'all') return true
  if (filterId === 'brows-waxing') {
    return serviceCategory === 'brows-waxing' || serviceCategory === 'brows-lashes' || serviceCategory === 'waxing'
  }
  if (filterId === 'consultations') {
    return serviceCategory === 'consultations' || serviceCategory === 'wellness'
  }
  return serviceCategory === filterId
}
