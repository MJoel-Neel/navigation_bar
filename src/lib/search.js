export function matchesQuery(component, q) {
  if (!q) return true
  const needle = q.toLowerCase().trim()
  if (!needle) return true
  const haystack = [
    component.name, component.description, component.category, component.subcategory,
    ...(component.tags || []), component.style, component.position, component.behavior,
    ...(component.usage || []), ...(component.tech || [])
  ].filter(Boolean).join(' ').toLowerCase()
  return needle.split(/\s+/).every(t => haystack.includes(t))
}

export function applyFilters(list, { query, filters, sort }) {
  let out = list.filter(c => matchesQuery(c, query))
  const active = (name) => filters[name] && filters[name].length > 0
  if (active('category')) out = out.filter(c => filters.category.includes(c.category))
  if (active('position')) out = out.filter(c => filters.position.includes(c.position))
  if (active('style')) out = out.filter(c => filters.style.includes(c.style))
  if (active('behavior')) out = out.filter(c => filters.behavior.includes(c.behavior))
  if (active('usage')) out = out.filter(c => (c.usage || []).some(u => filters.usage.includes(u)))
  if (active('tech')) out = out.filter(c => (c.tech || []).some(t => filters.tech.includes(t)))
  if (sort === 'name') out = [...out].sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'newest') out = [...out].sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || ''))
  if (sort === 'category') out = [...out].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
  return out
}