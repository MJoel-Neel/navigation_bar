import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Docs', 'Blog']

export default function ProgressiveCollapseNav() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Navigation à repli progressif" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Collapse
        </a>
        <ul className="flex items-center gap-0.5">
          <li><a href="#" className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Accueil</a></li>
          <li className="hidden @md:block"><a href="#" className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Produits</a></li>
          <li className="hidden @lg:block"><a href="#" className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Solutions</a></li>
          <li className="hidden @xl:block"><a href="#" className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Tarifs</a></li>
          <li className="hidden @2xl:block"><a href="#" className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">Docs</a></li>
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @2xl:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @2xl:hidden">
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