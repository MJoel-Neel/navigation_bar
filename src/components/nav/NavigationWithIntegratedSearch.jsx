import { useEffect, useId, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Docs']

export default function NavigationWithIntegratedSearch() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [expanded, setExpanded] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); setExpanded(false) }
      if (e.key === '/' && !expanded) { e.preventDefault(); setExpanded(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])
  return (
    <nav aria-label="Navigation avec recherche intégrée" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> SearchInt
        </a>
        <ul className={`${expanded ? 'hidden' : 'hidden'} items-center gap-0.5 @lg:flex`}>
          {links.map(l => (
            <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <div className={`transition-all duration-200 ${expanded ? 'w-full max-w-sm' : 'w-9'} flex items-center rounded-lg border border-border bg-background`}>
            {!expanded ? (
              <button type="button" aria-label="Rechercher" onClick={() => setExpanded(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
                <Search className="h-4 w-4" />
              </button>
            ) : (
              <>
                <Search className="ml-2.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <input autoFocus value={q} onChange={e => setQ(e.target.value)} type="search"
                  placeholder="Rechercher..." aria-label="Rechercher"
                  className="h-9 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground" />
                <button type="button" aria-label="Fermer la recherche" onClick={() => { setExpanded(false); setQ('') }}
                  className="mr-1 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                  <X className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}