import { PHOREST_SERVICE } from './phorestLinks'

export interface TreatmentPlan {
  id: string
  badge: string
  name: string
  price: string
  tagline: string
  bestFor?: string
  includes: string[]
  badgeClass: string
  headerClass: string
  bookingUrl: string
}

export const TREATMENT_PLANS_TITLE = "I'm ready for a total transformation"

export const treatmentPlans: TreatmentPlan[] = [
  {
    id: 'mod-refine',
    badge: '01',
    name: 'MOD REFINE',
    price: '$2,500',
    tagline: 'Restore. Refresh. Refine.',
    bestFor: 'Quarterly maintenance & approachable starter treatment plan',
    includes: [
      '2 SkinPen Microneedling treatments',
      '2 Geneo facials (quarterly frequency)',
      'Cleanser & sunscreen',
    ],
    badgeClass: 'bg-walnut text-ivory',
    headerClass: 'bg-stone text-charcoal',
    bookingUrl: PHOREST_SERVICE.modConsult,
  },
  {
    id: 'mod-renew',
    badge: '02',
    name: 'MOD RENEW',
    price: '$3,000',
    tagline: 'Correct. Rejuvenate. Renew.',
    includes: [
      '3 SkinPen Microneedling treatments',
      '2 Geneo facials',
      '2 VI Peel or BBL treatments',
      'Jan Marini skincare kit',
      '1 Neurotoxin (wrinkle relaxer) treatment (units reviewed at consultation)',
    ],
    badgeClass: 'bg-ivory text-sagedeep',
    headerClass: 'bg-sagedeep text-white',
    bookingUrl: PHOREST_SERVICE.modInjectableConsult,
  },
  {
    id: 'mod-transform',
    badge: '03',
    name: 'MOD TRANSFORM',
    price: '$4,600',
    tagline: 'Comprehensive skin rejuvenation.',
    includes: [
      '3 SkinPen Microneedling treatments',
      '3 Geneo facials',
      '3 VI Peel or BBL treatments',
      'Jan Marini skincare kit + Retinol',
      '3 Neurotoxin (wrinkle relaxer) treatments',
    ],
    badgeClass: 'bg-brass text-walnut',
    headerClass: 'bg-walnut text-white',
    bookingUrl: PHOREST_SERVICE.modInjectableConsult,
  },
]
