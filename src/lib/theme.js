const KEY = 'navkit:theme'

export const THEMES = [
  { id: 'ember', label: 'Braise', hint: 'Sombre rouge chaud', swatch: '#e11d48', bg: '#12090c' },
  { id: 'crimson-noir', label: 'Crimson Noir', hint: 'Obsidienne & rose', swatch: '#fb7185', bg: '#090406' },
  { id: 'rose-cream', label: 'Crème Rosé', hint: 'Clair teinté rouge', swatch: '#be123c', bg: '#f9eeec' },
]

export function getTheme() {
  try { return localStorage.getItem(KEY) || 'ember' } catch { return 'ember' }
}

export function applyTheme(id) {
  document.documentElement.dataset.theme = id
  try { localStorage.setItem(KEY, id) } catch {}
  window.dispatchEvent(new CustomEvent('navkit:theme-changed', { detail: id }))
}

export function initTheme() {
  applyTheme(getTheme())
}