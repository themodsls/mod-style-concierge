/**
 * Before & After gallery.
 *
 * Add a result without editing the screen:
 * 1. Save a square progressive JPEG in /public/photos/ (ba-….jpg).
 * 2. Append an entry to beforeAfterPhotos.
 *    - Hair: set studio to "hair" and a treatment id from hairTreatmentFilters.
 *    - Skin: set studio to "skin" and a treatment id from skinTreatmentFilters.
 *
 * The VI Peel for Melasma frame was rebuilt from a sideways source so the
 * face is upright (nose above the lips), with Before on top and After below.
 */

import { assetUrl } from '../lib/assets'

export type BeforeAfterStudio = 'skin' | 'hair'

export type SkinTreatment =
  | 'bbl'
  | 'neurotoxin'
  | 'lip-filler'
  | 'vi-peel'
  | 'brows-lashes'
  | 'body-waxing'

export type HairTreatment = 'partline-toppers' | 'color-foil' | 'color-cut-extensions'

export interface BeforeAfterPhoto {
  id: string
  studio: BeforeAfterStudio
  title: string
  image: string
  /** Skin filter group. Omit on hair photos. */
  treatment?: SkinTreatment
  /** Hair filter group. Omit on skin photos. */
  hairTreatment?: HairTreatment
}

export const BEFORE_AFTER_TITLE = 'Before & After'

export const BEFORE_AFTER_DISCLAIMER = 'Real clients. Individual results vary.'

export const HAIR_EMPTY_MESSAGE =
  'Hair transformations coming soon — check back shortly or browse our Style Lounge services.'

export const skinTreatmentFilters: { id: 'all' | SkinTreatment; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bbl', label: 'BBL' },
  { id: 'neurotoxin', label: 'Neurotoxin' },
  { id: 'lip-filler', label: 'Lip Filler' },
  { id: 'vi-peel', label: 'VI Peel' },
  { id: 'brows-lashes', label: 'Brows & Lashes' },
  { id: 'body-waxing', label: 'Body Waxing' },
]

export const hairTreatmentFilters: { id: 'all' | HairTreatment; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'partline-toppers', label: 'Partline Toppers' },
  { id: 'color-foil', label: 'Color & Foil' },
  { id: 'color-cut-extensions', label: 'Color, Cut & Extensions' },
]

export const beforeAfterPhotos: BeforeAfterPhoto[] = [
  {
    id: 'ba-bbl-acne',
    studio: 'skin',
    treatment: 'bbl',
    title: 'BroadBand Light (BBL) — Acne Treatment',
    image: assetUrl('photos/ba-bbl-acne.jpg'),
  },
  {
    id: 'ba-vi-peel-melasma',
    studio: 'skin',
    treatment: 'vi-peel',
    title: 'VI Peel for Melasma',
    image: assetUrl('photos/ba-vi-peel-melasma.jpg'),
  },
  {
    id: 'ba-body-waxing',
    studio: 'skin',
    treatment: 'body-waxing',
    title: 'Body Waxing',
    image: assetUrl('photos/ba-body-waxing.jpg'),
  },
  {
    id: 'ba-neurotoxin-01',
    studio: 'skin',
    treatment: 'neurotoxin',
    title: 'Neurotoxin (Wrinkle Relaxer)',
    image: assetUrl('photos/ba-neurotoxin-01.jpg'),
  },
  {
    id: 'ba-neurotoxin-02',
    studio: 'skin',
    treatment: 'neurotoxin',
    title: 'Neurotoxin (Wrinkle Relaxer)',
    image: assetUrl('photos/ba-neurotoxin-02.jpg'),
  },
  {
    id: 'ba-lip-flip',
    studio: 'skin',
    treatment: 'neurotoxin',
    title: 'Lip Flip',
    image: assetUrl('photos/ba-lip-flip.jpg'),
  },
  {
    id: 'ba-lip-filler',
    studio: 'skin',
    treatment: 'lip-filler',
    title: 'Lip Filler',
    image: assetUrl('photos/ba-lip-filler.jpg'),
  },
  {
    id: 'ba-lip-filler-02',
    studio: 'skin',
    treatment: 'lip-filler',
    title: 'Lip Filler',
    image: assetUrl('photos/ba-lip-filler-02.jpg'),
  },
  {
    id: 'ba-brow-lamination',
    studio: 'skin',
    treatment: 'brows-lashes',
    title: 'Brow Lamination',
    image: assetUrl('photos/ba-brow-lamination.jpg'),
  },
  {
    id: 'ba-lash-lift',
    studio: 'skin',
    treatment: 'brows-lashes',
    title: 'Lash Lift',
    image: assetUrl('photos/ba-lash-lift.jpg'),
  },
  {
    id: 'ba-bbl-forever-young-01',
    studio: 'skin',
    treatment: 'bbl',
    title: 'BroadBand Light (BBL) — Forever Young',
    image: assetUrl('photos/ba-bbl-forever-young-01.jpg'),
  },
  {
    id: 'ba-neurotoxin-03',
    studio: 'skin',
    treatment: 'neurotoxin',
    title: 'Neurotoxin (Wrinkle Relaxer)',
    image: assetUrl('photos/ba-neurotoxin-03.jpg'),
  },
  {
    id: 'ba-bbl-forever-young-02',
    studio: 'skin',
    treatment: 'bbl',
    title: 'BroadBand Light (BBL) — Forever Young',
    image: assetUrl('photos/ba-bbl-forever-young-02.jpg'),
  },
  {
    id: 'ba-bbl-forever-young-03',
    studio: 'skin',
    treatment: 'bbl',
    title: 'BroadBand Light (BBL) — Forever Young',
    image: assetUrl('photos/ba-bbl-forever-young-03.jpg'),
  },
  {
    id: 'ba-hair-partline-brunette',
    studio: 'hair',
    hairTreatment: 'partline-toppers',
    title: 'Hairlosophy YOU Partline Topper — Brunette',
    image: assetUrl('photos/ba-hair-partline-brunette.jpg'),
  },
  {
    id: 'ba-hair-partline-blonde',
    studio: 'hair',
    hairTreatment: 'partline-toppers',
    title: 'Hairlosophy YOU Partline Topper — Blonde',
    image: assetUrl('photos/ba-hair-partline-blonde.jpg'),
  },
  {
    id: 'ba-hair-transformation-foil',
    studio: 'hair',
    hairTreatment: 'color-foil',
    title: 'Transformation Foil',
    image: assetUrl('photos/ba-hair-transformation-foil.jpg'),
  },
  {
    id: 'ba-hair-color-cut-extensions',
    studio: 'hair',
    hairTreatment: 'color-cut-extensions',
    title: 'Color, Cut & Extensions',
    image: assetUrl('photos/ba-hair-color-cut-extensions.jpg'),
  },
]

export function beforeAfterForStudio(
  studio: BeforeAfterStudio,
  treatment: 'all' | SkinTreatment | HairTreatment = 'all',
) {
  return beforeAfterPhotos.filter((photo) => {
    if (photo.studio !== studio) return false
    if (treatment === 'all') return true
    if (studio === 'skin') return photo.treatment === treatment
    return photo.hairTreatment === treatment
  })
}
