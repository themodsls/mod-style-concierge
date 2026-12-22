import type { ScreenId } from '../types'

export const FULL_SERVICE_MENU_TITLE = 'Our Full Service Menu'
export const PRODUCTS_TITLE = 'Our Products'

const HASH_ALIASES: Record<string, ScreenId> = {
  '': 'welcome',
  home: 'welcome',
  welcome: 'welcome',
  mod: 'mod',
  'style-lounge': 'style-lounge',
  all: 'all',
  quiz: 'quiz',
  results: 'results',
  'treatment-plans': 'treatment-plans',
  'full-service-menu': 'full-service-menu',
  'our-full-service-menu': 'full-service-menu',
  'beauty-day': 'full-service-menu',
  'my-beauty-day': 'full-service-menu',
  products: 'products',
  'our-products': 'products',
  'beauty-edit': 'beauty-edit',
  instagram: 'instagram',
  'before-after': 'before-after',
  'before-and-after': 'before-after',
}

export interface ParsedRoute {
  screen: ScreenId
  serviceId: string | null
}

export function parseHash(hash: string): ParsedRoute {
  const raw = hash.replace(/^#\/?/, '').trim()
  if (raw.startsWith('service/')) {
    const serviceId = decodeURIComponent(raw.slice('service/'.length))
    return serviceId ? { screen: 'detail', serviceId } : { screen: 'welcome', serviceId: null }
  }
  if (raw === 'partline-toppers' || raw === 'hairlosophy-toppers') {
    return { screen: 'detail', serviceId: 'sl-toppers' }
  }
  const screen = HASH_ALIASES[raw]
  if (screen) return { screen, serviceId: null }
  return { screen: 'welcome', serviceId: null }
}

export function hashForRoute(screen: ScreenId, serviceId: string | null): string {
  if (screen === 'welcome') return ''
  if (screen === 'detail' && serviceId) return `#service/${encodeURIComponent(serviceId)}`
  if (screen === 'full-service-menu') return '#full-service-menu'
  return `#${screen}`
}

export function titleForRoute(screen: ScreenId): string {
  switch (screen) {
    case 'full-service-menu':
      return `${FULL_SERVICE_MENU_TITLE} · Empowering Beauty`
    case 'products':
      return `${PRODUCTS_TITLE} · Empowering Beauty`
    case 'quiz':
    case 'results':
      return 'Find Your Perfect Service · Empowering Beauty'
    case 'treatment-plans':
      return 'Treatment Plans · Empowering Beauty'
    case 'mod':
      return 'The MOD Medspa · Empowering Beauty'
    case 'style-lounge':
      return 'The Style Lounge Salon · Empowering Beauty'
    case 'instagram':
      return 'Instagram · Empowering Beauty'
    case 'beauty-edit':
      return 'The Beauty Edit · Empowering Beauty'
    case 'before-after':
      return 'Before & After · Empowering Beauty'
    case 'all':
      return `${FULL_SERVICE_MENU_TITLE} · Empowering Beauty`
    default:
      return 'Empowering Beauty · Digital Concierge'
  }
}
