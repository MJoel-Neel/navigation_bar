import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, useLocation } from 'react-router-dom'
import { LayoutGrid, List, X } from 'lucide-react'
import { components } from '../data/components.js'
import { applyFilters } from '../lib/search.js'
import ComponentCard from '../components/ComponentCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const PAGE_SIZE = 9
const ALL_CATEGORIES = [...new Set(components.map(c => c.category))].sort()
const ALL_POSITIONS = [...new Set(components.map(c => c.position))].sort()
const ALL_STYLES = [...new Set(components.map(c => c.style))].sort()
const ALL_BEHAVIORS = [...new Set(components.map(c => c.behavior))].sort()
const ALL_USAGE = [...new Set(components.flatMap(c => c.usage || []))].sort()
const ALL_TECH = [...new Set(components.flatMap(c => c.tech || []))].sort()

export default function Explore() {
  const [params] = useSearchParams()
  const location = useLocation()
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('name')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({
    category: [],
    position: [],
    style: [],
    behavior: [],
    usage: [],
    tech: [],
  })

  // 2.3 — Synchronisation URL -> état local
  useEffect(() => {
    const q = params.get('q') || ''
    const cat = params.get('category') || ''
    setQuery(q)
    setFilters(f => ({
      ...f,
      category: cat ? [cat] : [],
    }))
    setPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search])

  const filtered = useMemo(
    () => applyFilters(components, { query, filters, sort }),
    [query, filters, sort]
  )

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function updateFilter(name, value) {
    setPage(1)
    setFilters(f => ({
      ...f,
      [name]: f[name].includes(value)
        ? f[name].filter(v => v !== value)
        : [...f[name], value],
    }))
  }

  function clearAll() {
    setFilters({
      category: [],
      position: [],
      style: [],
      behavior: [],
      usage: [],
      tech: [],
    })
    setQuery('')
    setPage(1)
  }

  const activeChips = Object.entries(filters).flatMap(([name, values]) =>
    values.map(v => ({ name, value: v }))
  )

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Explorer</h1>
        <p className="mt-1 text-muted-foreground">
          Recherchez, filtrez et prévisualisez les composants en direct.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <ScrollArea className="h-[calc(100vh-14rem)] pr-2">
          <FilterPanel
            filters={filters}
            onToggle={updateFilter}
            onClear={clearAll}
            groups={[
              { name: 'category', label: 'Type', options: ALL_CATEGORIES },
              { name: 'position', label: 'Position', options: ALL_POSITIONS },
              { name: 'style', label: 'Style', options: ALL_STYLES },
              { name: 'behavior', label: 'Comportement', options: ALL_BEHAVIORS },
              { name: 'usage', label: 'Utilisation', options: ALL_USAGE },
              { name: 'tech', label: 'Technologie', options: ALL_TECH },
            ]}
          />
        </ScrollArea>

        <div className="min-w-0 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Rechercher par nom, tag, style..."
              type="search"
              className="sm:flex-1"
            />

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="sm:w-48">
                <SelectValue placeholder="Trier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nom (A→Z)</SelectItem>
                <SelectItem value="newest">Plus récents</SelectItem>
                <SelectItem value="category">Catégorie</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex rounded-md border">
              <Button
                variant={view === 'grid' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setView('grid')}
                aria-label="Vue grille"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={view === 'list' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setView('list')}
                aria-label="Vue liste"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {(activeChips.length > 0 || query) && (
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.map(({ name, value }) => (
                <Badge
                  key={`${name}:${value}`}
                  variant="secondary"
                  className="cursor-pointer gap-1"
                  onClick={() => updateFilter(name, value)}
                >
                  {value}
                  <X className="h-3 w-3" />
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto px-2 py-0.5 text-xs"
                onClick={clearAll}
              >
                Réinitialiser
              </Button>
            </div>
          )}

          <p className="text-sm text-muted-foreground" role="status">
            {total} résultat(s)
          </p>

          {total === 0 ? (
            <div className="rounded-xl border border-dashed py-16 text-center">
              <p className="font-medium">Aucun composant ne correspond à votre recherche.</p>
              <Button className="mt-4" onClick={clearAll}>
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            <ul
              className={
                view === 'grid'
                  ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'
                  : 'space-y-3'
              }
            >
              {pageItems.map(c => (
                <li key={c.id}>
                  <ComponentCard component={c} view={view} />
                </li>
              ))}
            </ul>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                Précédent
              </Button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <Button
                  key={p}
                  size="sm"
                  variant={p === safePage ? 'default' : 'outline'}
                  onClick={() => setPage(p)}
                  aria-current={p === safePage ? 'page' : undefined}
                >
                  {p}
                </Button>
              ))}

              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
              >
                Suivant
              </Button>
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}