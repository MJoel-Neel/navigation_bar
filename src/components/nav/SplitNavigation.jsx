import { useEffect, useId, useState } from 'react'
import { Menu, Search, User, X } from 'lucide-react'

const leftLinks = ['Produit', 'Solutions']
const rightLinks = ['Tarifs', 'Documentation', 'Blog']

export default function SplitNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav aria-label="Navigation divisée" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Split
          </a>
          <ul className="hidden items-center gap-1 @lg:flex">
            {leftLinks.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
        <span className="hidden h-6 w-px bg-border @lg:inline-block" aria-hidden="true" />
        <ul className="hidden flex-1 items-center gap-1 @lg:flex">
          {rightLinks.map(l => (
            <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" aria-label="Rechercher" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @lg:inline-flex">
            <Search className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Profil" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @lg:inline-flex">
            <User className="h-4 w-4" />
          </button>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {[...leftLinks, ...rightLinks].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}