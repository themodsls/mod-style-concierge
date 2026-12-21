import type { BrandId, SpinPerk } from '../types'

export const salonSpinPerks: SpinPerk[] = [
  {
    id: 'sl-perk-lanza-ultimate',
    brand: 'style-lounge',
    title: "L'ANZA Ultimate Treatment",
    detail: "L'ANZA Ultimate Treatment",
    wheelLabel: "L'ANZA Ultimate",
  },
  {
    id: 'sl-perk-fusio-dose',
    brand: 'style-lounge',
    title: 'Fusio-Dose Treatment',
    detail: 'Fusio-Dose Treatment',
    wheelLabel: 'Fusio-Dose',
  },
  {
    id: 'sl-perk-retail',
    brand: 'style-lounge',
    title: '10% Off Retail Purchase',
    detail: '10% Off Retail Purchase',
    wheelLabel: '10% Off Retail',
  },
  {
    id: 'sl-perk-brow-arching',
    brand: 'style-lounge',
    title: 'Brow Arching',
    detail: 'Brow Arching',
    wheelLabel: 'Brow Arching',
  },
  {
    id: 'sl-perk-brow-tint',
    brand: 'style-lounge',
    title: 'Brow Tint',
    detail: 'Brow Tint',
    wheelLabel: 'Brow Tint',
  },
]

export const spaSpinPerks: SpinPerk[] = [
  {
    id: 'mod-perk-retail',
    brand: 'mod',
    title: '10% Off Retail',
    detail: '10% Off Retail',
    wheelLabel: '10% Off Retail',
  },
  {
    id: 'mod-perk-dermaplane',
    brand: 'mod',
    title: 'Dermaplaning Add-On',
    detail: 'Dermaplaning Add-On',
    wheelLabel: 'Dermaplaning Add-On',
  },
  {
    id: 'mod-perk-neck-skinpen',
    brand: 'mod',
    title: 'Free Neck with SkinPen',
    detail: 'Free Neck with SkinPen',
    wheelLabel: 'Free Neck + SkinPen',
  },
  {
    id: 'mod-perk-25-off',
    brand: 'mod',
    title: '$25 Off Any Service Over $100',
    detail: '$25 Off Any Service Over $100',
    wheelLabel: '$25 Off $100+',
  },
]

export function spinPerksFor(brand: BrandId): SpinPerk[] {
  return brand === 'mod' ? spaSpinPerks : salonSpinPerks
}

export const PERK_REDEMPTION =
  'Show this screen at the front desk to redeem · One perk per guest'
