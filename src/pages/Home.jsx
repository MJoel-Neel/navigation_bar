import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { components } from '../data/components.js'
import ComponentCard from '../components/ComponentCard.jsx'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const categories = [
  'Navbar',
  'Header',
  'Sidebar',
  'Navigation Menu',
  'Dropdown Menu',
  'Mega Menu',
  'Mobile Navigation',
  'Dashboard Navigation',
  'SaaS Navigation',
  'E-commerce Navigation',
  'Tab Navigation',
  'Breadcrumb',
  'Floating Navigation',
  'Full-screen Navigation',
  'Advanced Navigation',
]

export default function Home() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const latest = [...components]
    .sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || ''))
    .slice(0, 6)

  const countByCat = components.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1
    return acc
  }, {})

  function onSubmit(e) {
    e.preventDefault()
    navigate(`/explore?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card px-4 py-10 text-center text-card-foreground shadow-sm sm:rounded-3xl sm:px-6 sm:py-14 md:px-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(600px 260px at 50% -10%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <Badge
            variant="outline"
            className="mb-4 max-w-full gap-1.5 border-border bg-background/70 px-3 py-1 text-[11px] font-medium text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span className="truncate">Bibliothèque React · Navigation web</span>
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
            Des navigations{' '}
            <span className="text-primary">vivantes</span>, prêtes à explorer.
          </h1>

          <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base md:text-lg">
            Navbars, headers, sidebars et menus interactifs. Prévisualisez réellement le
            composant, inspectez son code coloré et téléchargez-le en ZIP.
          </p>

          {/* Formulaire : colonne sur mobile, ligne à partir de sm */}
          <form
            onSubmit={onSubmit}
            className="mt-6 flex w-full max-w-xl flex-col gap-2 sm:mt-7 sm:flex-row sm:items-center"
            role="search"
          >
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <label htmlFor="home-search" className="sr-only">
                Rechercher un composant
              </label>
              <input
                id="home-search"
                value={q}
                onChange={e => setQ(e.target.value)}
                type="search"
                placeholder="Rechercher : glass, sidebar, mega menu..."
                className="h-11 w-full min-w-0 rounded-xl border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
              />
            </div>

            <Button type="submit" className="h-11 w-full shrink-0 rounded-xl sm:w-auto">
              Explorer
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted-foreground sm:text-xs">
            <span className="rounded-full border border-border bg-background/70 px-3 py-1">
              {components.length} composants interactifs
            </span>
            <span className="rounded-full border border-border bg-background/70 px-3 py-1">
              2 thèmes · Claude & Doom 64
            </span>
            <span className="rounded-full border border-border bg-background/70 px-3 py-1">
              Code & ZIP inclus
            </span>
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
          <div>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Catégories</h2>
            <p className="text-sm text-muted-foreground">Parcourez par type de navigation</p>
          </div>
          <Link
            to="/categories"
            className="text-sm font-medium text-primary hover:underline"
          >
            Toutes les catégories →
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {categories.map(cat => (
            <li key={cat} className="min-w-0">
              <Link
                to={`/explore?category=${encodeURIComponent(cat)}`}
                className="block h-full rounded-xl border border-border bg-card p-3 text-card-foreground transition-colors hover:border-primary/40 hover:bg-muted/40 sm:p-3.5"
              >
                <div className="truncate text-sm font-medium">{cat}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {countByCat[cat] || 0} modèle(s)
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Derniers ajouts */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Derniers ajouts
          </h2>
          <Link to="/explore" className="text-sm font-medium text-primary hover:underline">
            Tout voir →
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {latest.map(c => (
            <li key={c.id} className="min-w-0">
              <ComponentCard component={c} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}