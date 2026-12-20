/**
 * The Beauty Edit — editorial content for the magazine hub.
 *
 * Update this file to change seasonal features, trending treatments,
 * team spotlights, product showcases, or Did You Know? cards.
 * UI screens read from these exports and should not hard-code copy.
 *
 * Photo rules:
 * - Injectables: mod-injectors.jpg (Brenda & Amanda together) or mod-tox-vials.jpg
 * - Use only verified service photos already in /public/photos
 * - Medical Weight Loss, Hair Toppers, and Style Lounge brow/wax stay typographic
 * - Use only current, verified team members
 */

import { assetUrl } from '../lib/assets'


export type BeautyEditSectionId =
  | 'trending'
  | 'seasonal'
  | 'new'
  | 'products'
  | 'team'
  | 'did-you-know'

export type BeautyEditCta =
  | { type: 'service'; serviceId: string; label: string }
  | { type: 'beauty-day'; label: string }
  | { type: 'quiz'; label: string }
  | { type: 'external'; href: string; label: string }

export interface BeautyEditNavItem {
  id: BeautyEditSectionId | 'all'
  label: string
}

export interface TrendingTreatment {
  id: string
  serviceId: string
  title: string
  hook: string
  photo: string
  brandLabel: string
}

export interface SeasonalFeature {
  id: string
  title: string
  price?: string
  note: string
  photo?: string
  serviceId?: string
  pairingServiceIds?: string[]
}

export interface NewServiceFeature {
  id: string
  title: string
  price: string
  hook: string
  photo?: string
  serviceId: string
  extraServiceIds?: string[]
  externalUrl?: string
}

export interface ProductShowcase {
  id: string
  title: string
  hook: string
  photo: string
  brandLabel: string
}

/** Empty until Betsy provides a verified retail catalog. Do not invent SKUs. */
export interface ProductCardSlot {
  id: string
  name: string
  brand: string
  price?: string
  photo?: string
  note?: string
}

export interface TeamSpotlight {
  id: string
  name: string
  role: string
  hook: string
  photos: string[]
}

export interface DidYouKnowCard {
  id: string
  title: string
  fact: string
  cta: BeautyEditCta
}

export const beautyEditNav: BeautyEditNavItem[] = [
  { id: 'all', label: 'All stories' },
  { id: 'trending', label: 'Trending Treatments' },
  { id: 'seasonal', label: 'Seasonal Recommendations' },
  { id: 'new', label: 'New Services' },
  { id: 'products', label: 'Products We Love' },
  { id: 'team', label: 'Meet the Team' },
  { id: 'did-you-know', label: 'Did You Know?' },
]

export const beautyEditHero = {
  kicker: 'The waiting-room magazine',
  title: 'The Beauty Edit',
  dek: 'A luxury editorial tour of The MOD Medspa and The Style Lounge Salon — treatments, seasonal notes, team spotlights, and easy next steps. Consider it the waiting-room magazine, minus the outdated recipes.',
}

/** Verified guest-favorite treatments across both studios. */
export const trendingTreatments: TrendingTreatment[] = [
  {
    id: 'trend-glowtox',
    serviceId: 'mod-glowtox',
    title: 'GlowTox',
    hook: 'VI Peel + 40 units of Tox in one visit, for a smoother, more luminous-looking finish.',
    photo: assetUrl('photos/mod-tox-vials.jpg'),
    brandLabel: 'MOD Medspa',
  },
  {
    id: 'trend-vipeel',
    serviceId: 'mod-vipeel',
    title: 'VI Peel',
    hook: 'A medical-grade peel that supports brighter, more even-looking skin for all skin tones.',
    photo: assetUrl('photos/mod-vipeel.jpg'),
    brandLabel: 'MOD Medspa',
  },
  {
    id: 'trend-skinpen',
    serviceId: 'mod-skinpen',
    title: 'SkinPen Microneedling',
    hook: 'Tiny sterile channels that invite skin to look smoother, fresher, and more refined.',
    photo: assetUrl('photos/mod-skinpen.jpg'),
    brandLabel: 'MOD Medspa',
  },
  {
    id: 'trend-dermaplane',
    serviceId: 'mod-dermaplane',
    title: 'Dermaplaning Facial',
    hook: 'A bright, peach-fuzz-free canvas — especially lovely before photos, events, or makeup.',
    photo: assetUrl('photos/mod-dermaplane.jpg'),
    brandLabel: 'MOD Medspa',
  },
  {
    id: 'trend-dimensional',
    serviceId: 'sl-full-dimensional',
    title: 'Dimensional Color & Gloss',
    hook: 'Highlights and lowlights for movement and shine, finished with salon gloss care.',
    photo: assetUrl('photos/sl-color.jpg'),
    brandLabel: 'Style Lounge',
  },
  {
    id: 'trend-handtied',
    serviceId: 'sl-handtied',
    title: 'Hand-Tied Extensions',
    hook: 'Fullness and movement without added tension, sewn into a beaded foundation.',
    photo: assetUrl('photos/sl-extensions-install.jpg'),
    brandLabel: 'Style Lounge',
  },
]

/** December 2026 specials through Dec 31, plus winter cross-brand pairings. */
export const seasonalFeatures: SeasonalFeature[] = [
  {
    id: 'season-tox',
    title: 'Neurotoxin / wrinkle relaxer',
    price: '$12/unit',
    note: 'Through December 31, 2026 with Brenda & Amanda · regular $14/unit',
    photo: assetUrl('photos/mod-injectors.jpg'),
    serviceId: 'mod-special-tox',
  },
  {
    id: 'season-filler',
    title: 'Cheek or lip filler',
    price: '$650/vial',
    note: 'Through December 31, 2026 with Brenda & Amanda · regular $700/syringe',
    photo: assetUrl('photos/mod-tox-vials.jpg'),
    serviceId: 'mod-special-filler',
  },
  {
    id: 'season-dermaplane',
    title: 'Dermaplaning with Mikayla',
    price: '$99',
    note: 'Through December 31, 2026 · regular dermaplaning facial $150',
    photo: assetUrl('photos/mod-dermaplane.jpg'),
    serviceId: 'mod-special-dermaplane',
  },
  {
    id: 'season-winter-glow',
    title: 'Winter glow pairing',
    note: 'Dermaplaning at MOD, then a Style Lounge blowout — radiant skin and a polished finish under one roof.',
    photo: assetUrl('photos/sl-blowout.jpg'),
    pairingServiceIds: ['mod-dermaplane', 'sl-blowout'],
  },
  {
    id: 'season-holiday-blowout',
    title: 'Holiday blowout pairing',
    note: 'A Geneo glow at MOD with an event blowout at Style Lounge for parties, photos, and December plans.',
    photo: assetUrl('photos/sl-style.jpg'),
    pairingServiceIds: ['mod-geneo', 'sl-event-blowout'],
  },
]

/** Newly highlighted services. Weight Loss stays typographic with no outcome promises. */
export const newServiceFeatures: NewServiceFeature[] = [
  {
    id: 'new-weight-loss',
    title: 'MOD Medical Weight Loss Program',
    price: 'Varies',
    hook: 'A physician-backed program that begins with a comprehensive consultation. Registered nurses review history and goals, then discuss a tailored plan. General information only — not a promise of individual outcomes.',
    serviceId: 'mod-weight-loss',
    externalUrl: 'https://weightloss.themodmedspa.com/',
  },
  {
    id: 'new-extensions-toppers',
    title: 'Style Lounge Extensions & Hair Toppers',
    price: 'Consultation',
    hook: 'Hand-Tied, Tape-In, and K-Tip extensions, plus a Hair Toppers Consultation. Details and pricing are shared with the Style Lounge team.',
    photo: assetUrl('photos/sl-extensions-result.jpg'),
    serviceId: 'sl-handtied',
    extraServiceIds: ['sl-tapein', 'sl-ktip', 'sl-toppers'],
  },
]

/**
 * Editorial product showcases only.
 * Individual retail cards stay in productCardSlots until a verified catalog arrives.
 */
export const productShowcases: ProductShowcase[] = [
  {
    id: 'products-mod',
    title: 'MOD medical-grade skincare guidance',
    hook: 'Ask your provider for a personalized regimen + remember 10% off skincare perk on the Find Your Perfect Service wheel.',
    photo: assetUrl('photos/mod-skincare.jpg'),
    brandLabel: 'MOD Medspa',
  },
  {
    id: 'products-sl',
    title: 'Style Lounge salon-professional haircare',
    hook: 'Ask your stylist which home-care essentials match your hair goals.',
    photo: assetUrl('photos/sl-shampoo.jpg'),
    brandLabel: 'Style Lounge',
  },
]

/** Ready for individual product cards once a verified retail catalog is provided. */
export const productCardSlots: ProductCardSlot[] = []

/** Current team only. Brenda & Amanda are always featured together. */
export const teamSpotlights: TeamSpotlight[] = [
  {
    id: 'team-injectors',
    name: 'Brenda & Amanda',
    role: 'MOD Medspa Injectors',
    hook: 'Approachable, pressure-free consultations for wrinkle relaxers and dermal filler — always featured together.',
    photos: [assetUrl('photos/mod-injectors.jpg')],
  },
  {
    id: 'team-mikayla',
    name: 'Mikayla',
    role: 'MOD Medspa Esthetics',
    hook: 'Relaxing dermaplaning and skin-glow sessions with a calm, welcoming chairside manner.',
    photos: [assetUrl('photos/mod-dermaplane.jpg')],
  },
  {
    id: 'team-style-lounge',
    name: 'The Style Lounge Salon Team',
    role: 'Color, extensions, blowouts & bridal',
    hook: 'Dimensional color, extensions and toppers, effortless blowouts, and bridal styling with seriously good vibes.',
    photos: [assetUrl('photos/sl-color.jpg'), assetUrl('photos/sl-bridal.jpg')],
  },
]

/** Bite-sized editorial facts. Keep copy beginner-friendly and non-clinical. */
export const didYouKnowCards: DidYouKnowCard[] = [
  {
    id: 'dyk-tox-filler',
    title: 'Tox vs. filler, in plain English',
    fact: 'Tox is short for neurotoxin, a wrinkle relaxer often used for expression lines. Filler is a hyaluronic acid gel used for areas such as cheeks or lips. Your injector can explain both without the jargon.',
    cta: { type: 'service', serviceId: 'mod-tox', label: 'Explore Service' },
  },
  {
    id: 'dyk-bridal',
    title: 'Brides unlock a sister-spa perk',
    fact: 'Brides who book in-salon bridal services at The Style Lounge receive 15% off spa services at The MOD Medspa.',
    cta: { type: 'service', serviceId: 'sl-bridal-event', label: 'Explore Service' },
  },
  {
    id: 'dyk-dermaplane',
    title: 'Dermaplaning loves a makeup day',
    fact: 'Dermaplaning removes dead skin cells and peach fuzz, leaving skin brighter and smoother — a beautiful canvas before makeup or photos.',
    cta: { type: 'service', serviceId: 'mod-dermaplane', label: 'Explore Service' },
  },
  {
    id: 'dyk-one-roof',
    title: 'Two studios, one address',
    fact: 'The MOD Medspa and The Style Lounge Salon share 417 North Main Street, so you can plan an Empowering Beauty Day under one roof.',
    cta: { type: 'beauty-day', label: 'Our Full Service Menu' },
  },
  {
    id: 'dyk-glow-finder',
    title: 'Not sure where to start?',
    fact: 'Find Your Perfect Service is a short discovery experience. Choose Skin or Hair, answer a few questions, then finish with the Sister-Brand Perk Wheel — one spin per guest.',
    cta: { type: 'quiz', label: 'Find Your Perfect Service' },
  },
  {
    id: 'dyk-extensions',
    title: 'Extensions start with a conversation',
    fact: 'Hand-Tied, Tape-In, and K-Tip extensions are priced upon consultation. The Style Lounge is an Easihair Pro Certified Salon, and a free extension consultation is available at (507) 437-9333.',
    cta: { type: 'service', serviceId: 'sl-handtied', label: 'Explore Service' },
  },
  {
    id: 'dyk-weight-loss',
    title: 'Wellness begins with a consult',
    fact: 'The MOD Medical Weight Loss Program starts with a comprehensive consultation. Nurses review history and goals, then discuss a tailored plan. This is general information, not a promise of results.',
    cta: { type: 'service', serviceId: 'mod-weight-loss', label: 'Explore Service' },
  },
]
