import { useState } from 'react'
import { Search, Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Documentation', 'Tarifs']

export default function SearchFirstHeader() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)

  return (
    <header className="@container relative w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête de recherche">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="font-semibold shrink-0">Brand</a>

        <form role="search" onSubmit={e => e.preventDefault()} className="min-w-0 flex-1 max-w-xl">
          <label htmlFor="sf-search" className="sr-only">Rechercher</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              id="sf-search"
              value={q}
              onChange={e => setQ(e.target.value)}
              type="search"
              placeholder="Rechercher..."
              className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
            />
          </div>
        </form>

        <nav aria-label="Liens" className="hidden @md:flex items-center gap-2 shrink-0">
          {links.map(l => (
            <a key={l} href="#" className="text-sm text-muted-foreground hover:text-foreground px-2 py-1.5">{l}</a>
          ))}
          <a href="#" className="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">Inscription</a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="inline-flex @md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav className="@md:hidden border-t border-border bg-card px-4 py-3 space-y-1">
          {links.map(l => (
            <a key={l} href="#" onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
              {l}
            </a>
          ))}
          <a href="#" className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">
            Inscription
          </a>
        </nav>
      )}
    </header>
  )
}