import { Link } from 'react-router-dom'
import {
  AppWindow,
  ArrowRight,
  Boxes,
  Building2,
  ChevronRight,
  ChevronsRight,
  ChevronsUpDown,
  Command,
  LayoutDashboard,
  LayoutGrid,
  Maximize,
  Menu,
  PanelLeft,
  PanelTop,
  PanelsTopLeft,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import { components } from '../data/components.js'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const CATEGORY_META = {
  Navbar: { icon: PanelTop, hint: 'Barres horizontales, flottantes ou ancrées.' },
  Header: { icon: PanelsTopLeft, hint: 'En-têtes de page, utilitaires et éditoriaux.' },
  Sidebar: { icon: PanelLeft, hint: 'Navigations latérales et arborescences.' },
  'Navigation Menu': { icon: Menu, hint: 'Menus génériques, verticaux et horizontaux.' },
  'Dropdown Menu': { icon: ChevronsUpDown, hint: 'Menus déroulants simples et imbriqués.' },
  'Mega Menu': { icon: LayoutGrid, hint: 'Mega menus multi-colonnes et pleine largeur.' },
  'Mobile Navigation': { icon: Smartphone, hint: 'Tab bars, drawers et navigations tactiles.' },
  'Dashboard Navigation': { icon: LayoutDashboard, hint: 'Sidebars, rails et architectures d’app.' },
  'SaaS Navigation': { icon: Building2, hint: 'Workspaces, tenants et lanceurs d’apps.' },
  'E-commerce Navigation': { icon: ShoppingBag, hint: 'Headers boutique, catégories et panier.' },
  'Tab Navigation': { icon: AppWindow, hint: 'Onglets horizontaux, verticaux et swipeables.' },
  Breadcrumb: { icon: ChevronsRight, hint: 'Fils d’Ariane et hiérarchies de pages.' },
  'Floating Navigation': { icon: Boxes, hint: 'Boutons flottants, radiaux et docks.' },
  'Full-screen Navigation': { icon: Maximize, hint: 'Menus plein écran et overlays.' },
  'Advanced Navigation': { icon: Command, hint: 'Palettes de commandes et navigations pilotées.' },
}

const FALLBACK_META = {
  icon: Boxes,
  hint: 'Explorer les composants de cette famille.',
}

export default function Categories() {
  const groups = components.reduce((acc, c) => {
    ;(acc[c.category] ||= []).push(c)
    return acc
  }, {})

  const entries = Object.entries(groups).sort(([a], [b]) => a.localeCompare(b))

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Bibliothèque
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Catégories
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Parcourez la bibliothèque par type de navigation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant="outline" className="border-border bg-card font-medium text-muted-foreground">
            {entries.length} catégories
          </Badge>
          <Badge variant="outline" className="border-border bg-card font-medium text-muted-foreground">
            {components.length} composants
          </Badge>
        </div>
      </header>

      {/* Grille */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map(([cat, items]) => {
          const { icon: Icon, hint } = CATEGORY_META[cat] || FALLBACK_META
          const preview = items.slice(0, 4)
          const remaining = items.length - preview.length
          const exploreHref = `/explore?category=${encodeURIComponent(cat)}`

          return (
            <li key={cat} className="min-w-0">
              <Card className="group relative flex h-full flex-col overflow-hidden border-border bg-card text-card-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg">
                {/* Halo subtil au survol */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative flex flex-1 flex-col p-5">
                  {/* En-tête de carte */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/60 text-primary transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold leading-tight text-card-foreground">
                          {cat}
                        </h2>
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {hint}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="shrink-0 bg-secondary px-2 text-xs font-semibold text-secondary-foreground"
                    >
                      {items.length}
                    </Badge>
                  </div>

                  {/* Aperçu des composants */}
                  <ul className="mt-4 space-y-0.5">
                    {preview.map(c => (
                      <li key={c.id}>
                        <Link
                          to={`/component/${c.id}`}
                          className="group/item flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <span className="truncate">{c.name}</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                        </Link>
                      </li>
                    ))}
                    {remaining > 0 && (
                      <li>
                        <Link
                          to={exploreHref}
                          className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          + {remaining} autre{remaining > 1 ? 's' : ''}
                        </Link>
                      </li>
                    )}
                  </ul>

                  {/* CTA épinglé en bas */}
                  <div className="mt-auto pt-4">
                    <Link
                      to={exploreHref}
                      className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                    >
                      Explorer
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}