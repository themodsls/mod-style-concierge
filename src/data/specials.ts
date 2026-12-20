import { assetUrl } from '../lib/assets'
import type { SpecialOffer } from '../types'

export const DECEMBER_SPECIALS_THROUGH = 'December 31, 2026'

export const decemberSpecials: SpecialOffer[] = [
  {
    id: 'special-tox',
    brand: 'mod',
    title: 'Neurotoxin / wrinkle relaxer',
    price: '$12/unit',
    note: 'With Brenda & Amanda · regular $14/unit',
    photo: assetUrl('photos/mod-injectors.jpg'),
  },
  {
    id: 'special-filler',
    brand: 'mod',
    title: 'Cheek or lip filler',
    price: '$650/vial',
    note: 'With Brenda & Amanda · regular $700/syringe',
    photo: assetUrl('photos/mod-tox-vials.jpg'),
  },
  {
    id: 'special-dermaplane',
    brand: 'mod',
    title: 'Dermaplaning with Mikayla',
    price: '$99',
    note: 'Through December 31 · regular $150 facial',
    photo: assetUrl('photos/mod-dermaplane.jpg'),
  },
]

export const bridalCrossPromo = {
  title: 'Bridal sister-spa perk',
  detail:
    'Brides who book in-salon bridal services at The Style Lounge receive 15% off spa services at The MOD Medspa.',
}
