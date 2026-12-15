const KEY = 'navkit:favorites'

export function getFavorites() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export function isFavorite(id) { return getFavorites().includes(id) }

export function toggleFavorite(id) {
  const current = getFavorites()
  const next = current.includes(id) ? current.filter(x => x !== id) : [...current, id]
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
  window.dispatchEvent(new CustomEvent('navkit:favorites-changed'))
  return next
}