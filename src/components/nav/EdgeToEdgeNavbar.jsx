import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Docs', 'Support']

export default function EdgeToEdgeNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav aria-label="Navigation bord à bord" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-12 max-w-7xl items-center gap-0">
        <a href="#" className="flex h-full shrink-0 items-center gap-2 bg-primary px-4 text-sm font-semibold text-primary-foreground">
          <span className="h-6 w-6 rounded bg-primary-foreground/20" aria-hidden="true" /> Edge
        </a>
        <ul className="hidden h-full items-center @xl:flex">
          {links.map((l, i) => (
            <li key={l} className="h-full">
              <a href="#" aria-current={i === 0 ? 'page' : undefined}
                className={`flex h-full items-center border-b-2 px-4 text-sm transition-colors ${i === 0 ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{l}</a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 pr-2">
          <a href="#" className="hidden rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground @xl:inline-flex">Essayer</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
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