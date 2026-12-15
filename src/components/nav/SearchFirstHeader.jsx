import { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Documentation', 'Tarifs']

export default function SearchFirstHeader() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)

  return (
    <header
      className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground shadow-sm"
      aria-label="En-tête de recherche"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="shrink-0 font-semibold">
          Brand
        </a>

        <form role="search" onSubmit={e => e.preventDefault()} className="min-w-0 max-w-xl flex-1">
          <label htmlFor="sf-search" className="sr-only">
            Rechercher
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="sf-search"
              value={q}
              onChange={e => setQ(e.target.value)}
              type="search"
              placeholder="Rechercher..."
              className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>
        </form>

        <nav aria-label="Liens" className="hidden shrink-0 items-center gap-1 @md:flex">
          {links.map(l => (
            <a
              key={l}
              href="#"
              className="px-2 py-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              {l}
            </a>
          ))}
          <a
            href="#"
            className="ml-1 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          >
            Inscription
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[60vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @md:hidden">
          <nav className="space-y-1" aria-label="Navigation mobile">
            {links.map(l => (
              <a
                key={l}
                href="#"
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {l}
              </a>
            ))}
            <a
              href="#"
              className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground"
            >
              Inscription
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}