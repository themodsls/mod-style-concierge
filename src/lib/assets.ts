/** Resolve a public asset so it works at `/` locally and under `/mod-style-concierge/` on GitHub Pages. */
export function assetUrl(path: string) {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL || './'
  return `${base}${path.replace(/^\.\//, '').replace(/^\//, '')}`
}
