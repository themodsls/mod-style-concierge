export function isKioskMode() {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
  const tablet = window.matchMedia('(pointer: coarse) and (min-width: 768px)').matches
  return params.get('kiosk') === '1' || standalone || tablet
}
