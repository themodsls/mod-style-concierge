import { assetUrl } from '../lib/assets'
import type { BrandId } from '../types'

export interface ProductLine {
  id: string
  brand: BrandId
  name: string
  focus: string
  description: string
  photo: string
  photoAlt: string
  photoPosition?: string
}

export const salonProductLines: ProductLine[] = [
  {
    id: 'kerastase',
    brand: 'style-lounge',
    name: 'Kérastase',
    focus: 'Luxury salon haircare rituals',
    description:
      'Kérastase is the luxury salon line our stylists reach for when hair wants a ritual, not a guess. Think scalp health, moisture, repair, and shine — the kind of care that makes a blowout feel finished, then keeps the conversation going at home.',
    photo: assetUrl('photos/sl-shampoo.jpg'),
    photoAlt: 'Guest relaxing during a shampoo and scalp massage at The Style Lounge Salon',
    photoPosition: 'center 40%',
  },
  {
    id: 'lanza',
    brand: 'style-lounge',
    name: "L'ANZA",
    focus: 'Professional healing haircare',
    description:
      "L'ANZA is professional healing haircare focused on strength, radiance, and color longevity. If your color is the main character, this is the supporting cast that helps it stay camera-ready between visits.",
    photo: assetUrl('photos/sl-lanza-bar.jpg'),
    photoAlt: "Stylist at the Style Lounge color bar holding L'ANZA color",
    photoPosition: 'center 28%',
  },
]

export const medspaProductLines: ProductLine[] = [
  {
    id: 'skinbetter',
    brand: 'mod',
    name: 'SkinBetter Science',
    focus: 'Medical-grade clinical skincare',
    description:
      'SkinBetter Science is medical-grade clinical skincare for guests who want a regimen with a professional point of view. Your provider can help you choose a routine that fits your skin, your schedule, and the treatments you already love.',
    photo: assetUrl('photos/skinbetter-science.jpg'),
    photoAlt: 'SkinBetter Science AlphaRet Clearing Serum and EyeMax Overnight Cream on a wood shelf',
    photoPosition: 'center center',
  },
  {
    id: 'face-reality',
    brand: 'mod',
    name: 'Face Reality',
    focus: 'Targeted, acne-safe clinical skincare',
    description:
      'Face Reality is targeted, acne-safe clinical skincare. If breakouts have been writing the script, a MOD provider can help you see whether this line belongs in a calmer, clearer routine.',
    photo: assetUrl('photos/face-reality.jpg'),
    photoAlt: 'Face Reality Sal-C Toner, Hydrating Enzyme Treatment, Sulfur Spot Treatment, and Ultra Gentle Gel Cleanser',
    photoPosition: 'center center',
  },
  {
    id: 'jan-marini',
    brand: 'mod',
    name: 'Jan Marini',
    focus: 'Results-driven medical-grade skincare',
    description:
      'Jan Marini is results-driven medical-grade skincare, also featured in our MOD Treatment Plans. Ask a provider how it can sit beside in-office care without turning your bathroom into a chemistry lab.',
    photo: assetUrl('photos/jan-marini.jpg'),
    photoAlt: 'Provider holding Jan Marini C-ESTA Face Serum, Cleansing Gel, Antioxidant Daily Face Protectant, and Luminate Eye Gel',
    photoPosition: 'center 48%',
  },
]
