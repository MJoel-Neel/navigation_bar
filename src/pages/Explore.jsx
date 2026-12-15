import { useEffect, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react'
import { components } from '../data/components.js'
import { applyFilters } from '../lib/search.js'
import ComponentCard from '../components/ComponentCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 9

const ALL_CATEGORIES = [...new Set(components.map(c => c.category))].sort()
const ALL_POSITIONS = [...new Set(components.map(c => c.position))].sort()
const ALL_STYLES = [...new Set(components.map(c => c.style))].sort()
const ALL_BEHAVIORS = [...new Set(components.map(c => c.behavior))].sort()
const ALL_USAGE = [...new Set(components.flatMap(c => c.usage || []))].sort()
const ALL_TECH = [...new Set(components.flatMap(c => c.tech || []))].sort()

const EMPTY_FILTERS = {
  category: [],
  position: [],
  style: [],
  behavior: [],
  usage: [],
  tech: [],
}

const FILTER_GROUPS = [
  { name: 'category', label: 'Type', options: ALL_CATEGORIES },
  { name: 'position', label: 'Position', options: ALL_POSITIONS },
  { name: 'style', label: 'Style', options: ALL_STYLES },
  { name: 'behavior', label: 'Comportement', options: ALL_BEHAVIORS },
  { name: 'usage', label: 'Utilisation', options: ALL_USAGE },
  { name: 'tech', label: 'Technologie', options: ALL_TECH },
]

export default function Explore() {
  const [params] = useSearchParams()
  const location = useLocation()

  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('name')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState(EMPTY_FILTERS)

  // 2.3 — Synchronisation URL -> état (location.key couvre aussi les re-clics sur la même URL)
  useEffect(() => {
    const q = params.get('q') || ''
    const cat = params.get('category') || ''

    setQuery(q)
    setFilters({ ...EMPTY_FILTERS, category: cat ? [cat] : [] })
    setPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, location.search])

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
    setFilters(EMPTY_FILTERS)
    setQuery('')
    setPage(1)
  }

  const activeChips = Object.entries(filters).flatMap(([name, values]) =>
    values.map(value => ({ name, value }))
  )
  const activeCount = activeChips.length

  return (
    <div className="space-y-5 sm:space-y-6">
      <header className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Explorer</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Recherchez, filtrez et prévisualisez les composants en direct.
        </p>
      </header>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-[260px_1fr] xl:grid-cols-[280px_1fr]">
        {/* Filtres desktop */}
        <aside className="hidden min-w-0 lg:block">
          <ScrollArea className="h-[calc(100vh-12rem)] pr-2">
            <div className="pb-4">
              <FilterPanel
                filters={filters}
                onToggle={updateFilter}
                onClear={clearAll}
                groups={FILTER_GROUPS}
              />
            </div>
          </ScrollArea>
        </aside>

        {/* Résultats */}
        <div className="min-w-0 space-y-4">
          {/* Barre d'outils */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Input
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Rechercher par nom, tag, style..."
              type="search"
              aria-label="Rechercher un composant"
              className="h-9 w-full min-w-0 sm:flex-1"
            />

            <div className="flex flex-wrap items-center gap-2">
              {/* Filtres mobile / tablette */}
              <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                <SheetTrigger
                  className={cn(
                    'inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-muted lg:hidden'
                  )}
                  aria-label="Ouvrir les filtres"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filtres
                  {activeCount > 0 && (
                    <Badge variant="secondary" className="ml-0.5 h-5 px-1.5 text-[10px]">
                      {activeCount}
                    </Badge>
                  )}
                </SheetTrigger>

                <SheetContent
                  side="left"
                  className="w-[310px] max-w-[90vw] overflow-y-auto bg-card p-0 text-card-foreground"
                >
                  <SheetHeader className="border-b border-border px-4 py-3">
                    <SheetTitle className="text-base">Filtres</SheetTitle>
                  </SheetHeader>
                  <div className="p-4">
                    <FilterPanel
                      filters={filters}
                      onToggle={updateFilter}
                      onClear={clearAll}
                      groups={FILTER_GROUPS}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-9 w-[140px] text-sm sm:w-44" aria-label="Trier">
                  <SelectValue placeholder="Trier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Nom (A→Z)</SelectItem>
                  <SelectItem value="newest">Plus récents</SelectItem>
                  <SelectItem value="category">Catégorie</SelectItem>
                </SelectContent>
              </Select>

              <div
                className="flex shrink-0 overflow-hidden rounded-md border border-border"
                role="group"
                aria-label="Mode d’affichage"
              >
                <Button
                  variant={view === 'grid' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-9 w-9 rounded-none"
                  onClick={() => setView('grid')}
                  aria-label="Vue grille"
                  aria-pressed={view === 'grid'}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === 'list' ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-9 w-9 rounded-none"
                  onClick={() => setView('list')}
                  aria-label="Vue liste"
                  aria-pressed={view === 'list'}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Filtres actifs */}
          {(activeChips.length > 0 || query) && (
            <div className="flex flex-wrap items-center gap-1.5">
              {query && (
                <Badge variant="secondary" className="gap-1">
                  « {query} »
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setPage(1)
                    }}
                    aria-label="Effacer la recherche"
                    className="ml-0.5 rounded-full p-0.5 hover:bg-background/40"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}

              {activeChips.map(({ name, value }) => (
                <Badge
                  key={`${name}:${value}`}
                  variant="secondary"
                  className="cursor-pointer gap-1"
                  onClick={() => updateFilter(name, value)}
                >
                  {value}
                  <X className="h-3 w-3" />
                  <span className="sr-only">Retirer le filtre {value}</span>
                </Badge>
              ))}

              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={clearAll}
              >
                Réinitialiser
              </Button>
            </div>
          )}

          <p className="text-sm text-muted-foreground" role="status">
            {total} résultat{total > 1 ? 's' : ''}
          </p>

          {total === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-14 text-center sm:py-16">
              <p className="font-medium text-foreground">
                Aucun composant ne correspond à votre recherche.
              </p>
              <Button className="mt-4" onClick={clearAll}>
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            <ul
              className={
                view === 'grid'
                  ? 'grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3'
                  : 'space-y-3'
              }
            >
              {pageItems.map(c => (
                <li key={c.id} className="min-w-0">
                  <ComponentCard component={c} view={view} />
                </li>
              ))}
            </ul>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex flex-wrap items-center justify-center gap-2 pt-2"
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                Précédent
              </Button>

              <span className="text-xs text-muted-foreground sm:hidden">
                Page {safePage} / {totalPages}
              </span>

              <div className="hidden flex-wrap items-center gap-2 sm:flex">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <Button
                    key={p}
                    size="sm"
                    variant={p === safePage ? 'default' : 'outline'}
                    onClick={() => setPage(p)}
                    aria-current={p === safePage ? 'page' : undefined}
                    className="min-w-9"
                  >
                    {p}
                  </Button>
                ))}
              </div>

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