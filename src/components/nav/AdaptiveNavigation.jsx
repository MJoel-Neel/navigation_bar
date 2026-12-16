import { useState } from 'react'
import { Home, Menu, Search, Settings, User, X } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Recherche', icon: Search },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function AdaptiveNavigation() {
  const [open, setOpen] = useState(false)
  return (
    <nav aria-label="Navigation adaptative" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto hidden h-14 max-w-6xl items-center justify-between gap-3 px-4 @xl:flex">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Adaptive
        </a>
        <ul className="flex items-center gap-1">
          {items.map(l => (
            <li key={l.label}><a href="#" className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><l.icon className="h-3.5 w-3.5" />{l.label}</a></li>
          ))}
        </ul>
        <a href="#" className="rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground">Essayer</a>
      </div>
      <div className="flex h-14 items-center justify-between gap-3 px-4 @xl:hidden">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Adaptive
        </a>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Search className="h-4 w-4" />
          </button>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {items.map(l => (
              <li key={l.label}>
                <a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  <l.icon className="h-4 w-4" />{l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}