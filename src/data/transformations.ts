/**
 * Transformation Gallery content.
 *
 * Add future before-and-afters here — including injectables — without editing UI.
 * Copy new JPEGs into /public/images/transformations/ and append an item below.
 *
 * displayMode:
 * - "combined": one editorial before/after image (MOD Medspa)
 * - "before-after-pair": separate before and after photos (Style Lounge)
 *
 * Compliance:
 * - Never add client names or identifiable personal details
 * - Never invent clinical claims, timelines, or guarantees
 * - MOD cards and lightboxes must show "Individual results vary."
 */

import { assetUrl } from '../lib/assets'


import type { TransformationCategory, TransformationItem } from '../types'

export const TRANSFORMATION_DISCLAIMER =
  'These photographs are shared for general inspiration. Individual results vary. A consultation is the best way to talk through what may fit your goals.'

export const transformationFilters: { id: string; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mod', label: 'MOD Medspa' },
  { id: 'style-lounge', label: 'Style Lounge Salon' },
  { id: 'BBL Forever Young', label: 'BBL Forever Young' },
  { id: 'SkinPen Microneedling', label: 'SkinPen Microneedling' },
  { id: 'VI Peel', label: 'VI Peel' },
  { id: 'Hair Color & Styling', label: 'Hair Color & Styling' },
]

export const transformations: TransformationItem[] = [
  {
    id: 'mod-01',
    brand: 'mod',
    category: 'BBL Forever Young',
    title: 'Forever Young BBL Results',
    displayMode: 'combined',
    image: assetUrl('images/transformations/01-mod-bbl-forever-young-results.jpg'),
    relatedServiceId: 'mod-bbl-young',
    summary:
      'A side-by-side look at client skin before and after Forever Young BBL, a light-based treatment used for brown spots, redness, uneven tone and sun damage.',
    postDate: '2026-09-15',
  },
  {
    id: 'mod-02',
    brand: 'mod',
    category: 'BBL Forever Young',
    title: 'Forever Young BBL: Clearing the Reds',
    displayMode: 'combined',
    image: assetUrl('images/transformations/02-mod-bbl-forever-young-redness-1.jpg'),
    relatedServiceId: 'mod-bbl-young',
    summary:
      'This client transformation shows Forever Young BBL for skin with redness, uneven pigmentation, small visible vessels and sun damage, with the skin looking clearer and more even afterward.',
    postDate: '2026-09-17',
  },
  {
    id: 'mod-03',
    brand: 'mod',
    category: 'BBL Forever Young',
    title: 'Forever Young BBL: Before & After',
    displayMode: 'combined',
    image: assetUrl('images/transformations/03-mod-bbl-forever-young-redness-2.jpg'),
    relatedServiceId: 'mod-bbl-young',
    summary:
      'Another angle from the same Forever Young BBL transformation, showing redness and uneven tone before and clearer, brighter-looking skin after.',
    postDate: '2026-09-17',
  },
  {
    id: 'mod-04',
    brand: 'mod',
    category: 'BBL Forever Young',
    title: 'Forever Young BBL: Redness & Sun Damage',
    displayMode: 'combined',
    image: assetUrl('images/transformations/04-mod-bbl-forever-young-redness-3.jpg'),
    relatedServiceId: 'mod-bbl-young',
    summary:
      'A third view of the same Forever Young BBL client transformation, focused on redness and signs of sun damage.',
    postDate: '2026-09-17',
  },
  {
    id: 'mod-05',
    brand: 'mod',
    category: 'BBL Forever Young',
    title: 'BBL Transformation: Redness & Vessels',
    displayMode: 'combined',
    image: assetUrl('images/transformations/05-mod-bbl-redness-vessels.jpg'),
    relatedServiceId: 'mod-bbl-young',
    summary:
      'A BBL before-and-after for facial redness and visible vessels. The original post notes these photos were taken one hour apart and that the client had one treatment about a year earlier.',
    postDate: '2026-10-07',
  },
  {
    id: 'mod-06',
    brand: 'mod',
    category: 'SkinPen Microneedling',
    title: 'SkinPen Microneedling Results',
    displayMode: 'combined',
    image: assetUrl('images/transformations/06-mod-skinpen-microneedling-results.jpg'),
    relatedServiceId: 'mod-skinpen',
    summary:
      'A side-by-side look at client skin before and after SkinPen microneedling, a treatment that creates controlled micro-channels to support the skin’s natural healing response, often chosen for texture, pores, acne scarring and fine lines.',
    postDate: '2026-09-15',
  },
  {
    id: 'mod-07',
    brand: 'mod',
    category: 'VI Peel',
    title: 'VI Peel Results',
    displayMode: 'combined',
    image: assetUrl('images/transformations/07-mod-vi-peel-results.jpg'),
    relatedServiceId: 'mod-vipeel',
    summary:
      'A side-by-side look at client skin before and after a VI Peel, a professional chemical peel designed to address uneven tone, sun damage, pigmentation, acne and texture.',
    postDate: '2026-09-15',
  },
  {
    id: 'sl-08',
    brand: 'style-lounge',
    category: 'Hair Color & Styling',
    title: 'Dimensional Blonde Bob, Gray Coverage',
    displayMode: 'before-after-pair',
    beforeImage: assetUrl('images/transformations/08-sl-dimensional-blonde-bob-before.jpg'),
    afterImage: assetUrl('images/transformations/08-sl-dimensional-blonde-bob-after.jpg'),
    relatedServiceId: 'sl-full-dimensional',
    summary:
      'From before to after: longer hair was transformed into a dimensional blonde bob with gray coverage.',
    postDate: '2026-10-19',
  },
  {
    id: 'sl-09',
    brand: 'style-lounge',
    category: 'Hair Color & Styling',
    title: 'Dimensional Brunette Transformation',
    displayMode: 'before-after-pair',
    beforeImage: assetUrl('images/transformations/09-sl-dimensional-brunette-before.jpg'),
    afterImage: assetUrl('images/transformations/09-sl-dimensional-brunette-after.jpg'),
    relatedServiceId: 'sl-full-dimensional',
    summary:
      'A brunette transformation that takes the hair from more golden tones to richer, dimensional brunette.',
    postDate: '2026-12-16',
  },
]

export function transformationsForService(serviceId: string, category?: string) {
  return transformations.filter((item) => {
    if (item.relatedServiceId === serviceId) return true
    if (category === 'color' && item.category === 'Hair Color & Styling') return true
    return false
  })
}

export function hasTransformationsForService(serviceId: string, category?: string) {
  return transformationsForService(serviceId, category).length > 0
}

export function matchesTransformationFilter(
  item: TransformationItem,
  filter: string,
) {
  if (filter === 'all') return true
  if (filter === 'mod' || filter === 'style-lounge') return item.brand === filter
  return item.category === (filter as TransformationCategory)
}
