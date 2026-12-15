import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { components } from '../data/components.js'
import { applyFilters } from '../lib/search.js'
import ComponentCard from '../components/ComponentCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'

const PAGE_SIZE = 9
const ALL_CATEGORIES = [...new Set(components.map(c => c.category))].sort()
const ALL_POSITIONS = [...new Set(components.map(c => c.position))].sort()
const ALL_STYLES = [...new Set(components.map(c => c.style))].sort()
const ALL_BEHAVIORS = [...new Set(components.map(c => c.behavior))].sort()
const ALL_USAGE = [...new Set(components.flatMap(c => c.usage || []))].sort()
const ALL_TECH = [...new Set(components.flatMap(c => c.tech || []))].sort()

export default function Explore() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('name')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState(() => {
    const initial = { category: [], position: [], style: [], behavior: [], usage: [], tech: [] }
    const cat = params.get('category')
    if (cat) initial.category = [cat]
    return initial
  })

  const filtered = useMemo(() => applyFilters(components, { query, filters, sort }), [query, filters, sort])
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function updateFilter(name, value) {
    setPage(1)
    setFilters(f => ({ ...f, [name]: f[name].includes(value) ? f[name].filter(v => v !== value) : [...f[name], value] }))
  }
  function clearAll() {
    setFilters({ category: [], position: [], style: [], behavior: [], usage: [], tech: [] })
    setQuery('')
    setPage(1)
  }

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Explorer</h1>
        <p className="text-slate-600 mt-1">Recherchez et filtrez les composants de navigation.</p>
      </header>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <FilterPanel
          filters={filters} onToggle={updateFilter} onClear={clearAll}
          groups={[
            { name: 'category', label: 'Type', options: ALL_CATEGORIES },
            { name: 'position', label: 'Position', options: ALL_POSITIONS },
            { name: 'style', label: 'Style', options: ALL_STYLES },
            { name: 'behavior', label: 'Comportement', options: ALL_BEHAVIORS },
            { name: 'usage', label: 'Utilisation', options: ALL_USAGE },
            { name: 'tech', label: 'Technologie', options: ALL_TECH },
          ]}
        />

        <div>
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <label className="flex-1">
              <span className="sr-only">Rechercher</span>
              <input value={query} onChange={e => { setQuery(e.target.value); setPage(1) }} type="search"
                placeholder="Rechercher par nom, tag, style..."
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm" />
            </label>
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Trier"
              className="h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm">
              <option value="name">Nom (A→Z)</option>
              <option value="newest">Plus récents</option>
              <option value="category">Catégorie</option>
            </select>
            <div className="flex items-center rounded-lg border border-slate-200 bg-white" role="group" aria-label="Mode d'affichage">
              <button type="button" onClick={() => setView('grid')} aria-pressed={view==='grid'} className={`px-3 h-10 text-sm ${view==='grid'?'bg-slate-900 text-white':'text-slate-600'}`}>Grille</button>
              <button type="button" onClick={() => setView('list')} aria-pressed={view==='list'} className={`px-3 h-10 text-sm ${view==='list'?'bg-slate-900 text-white':'text-slate-600'}`}>Liste</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(filters).flatMap(([name, values]) => values.map(v => (
              <button key={`${name}:${v}`} type="button" onClick={() => updateFilter(name, v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-900 text-xs">
                {v} <span aria-hidden="true">×</span>
                <span className="sr-only">Retirer le filtre {v}</span>
              </button>
            )))}
            {(Object.values(filters).some(v => v.length) || query) && (
              <button type="button" onClick={clearAll} className="px-2.5 py-1 rounded-full text-xs text-slate-600 hover:bg-slate-100">Réinitialiser</button>
            )}
          </div>

          <p className="text-sm text-slate-600 mb-4" role="status">{total} résultat(s)</p>

          {total === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-300 rounded-xl bg-white">
              <p className="text-slate-700 font-medium">Aucun composant ne correspond à votre recherche.</p>
              <button type="button" onClick={clearAll} className="mt-3 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm">Réinitialiser les filtres</button>
            </div>
          ) : (
            <ul className={view === 'grid' ? 'grid sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
              {pageItems.map(c => <li key={c.id}><ComponentCard component={c} view={view} /></li>)}
            </ul>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-8">
              <button type="button" onClick={() => setPage(p => Math.max(1, p-1))} disabled={safePage===1}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm disabled:opacity-50">Précédent</button>
              {Array.from({length: totalPages}, (_, i) => i+1).map(p => (
                <button key={p} type="button" onClick={() => setPage(p)} aria-current={p===safePage?'page':undefined}
                  className={`px-3 py-1.5 rounded-lg text-sm ${p===safePage?'bg-slate-900 text-white':'border border-slate-200 text-slate-700'}`}>{p}</button>
              ))}
              <button type="button" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={safePage===totalPages}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm disabled:opacity-50">Suivant</button>
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}