import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function DarkGlassNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="@container sticky top-0 z-20 w-full border-b border-border bg-card/75 backdrop-blur-xl text-card-foreground" aria-label="Navigation principale">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="font-semibold tracking-tight shrink-0">
          Brand<span className="text-primary">.</span>
        </a>
        <ul className="hidden @md:flex items-center gap-6">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden @md:inline-flex items-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm">
            Essayer
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            className="inline-flex @md:hidden h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="@md:hidden border-t border-border bg-card/95 px-4 py-3 space-y-1">
          {links.map(l => (
            <a
              key={l}
              href="#"
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {l}
            </a>
          ))}
          <a href="#" className="mt-2 block rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">
            Essayer
          </a>
        </div>
      )}
    </nav>
  )
}