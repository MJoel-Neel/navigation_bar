import { useEffect, useId, useState } from 'react'
import { Home, Menu, Search, Settings, User, X } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Recherche', icon: Search },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function HybridNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full bg-card text-card-foreground" aria-label="Navigation hybride">
      <div className="hidden border-b border-border @lg:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>Hybrid
          </a>
          <ul className="flex items-center gap-1">
            {items.map(it => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <a href="#" className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    <Icon className="h-3.5 w-3.5"/>{it.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="flex h-14 items-center justify-between gap-3 border-b border-border px-4 @lg:hidden">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>Hybrid
        </a>
        <button
          type="button"
          aria-label={open ? 'Fermer' : 'Ouvrir'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted"
        >
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {items.map(it => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <a href="#" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    <Icon className="h-4 w-4"/>{it.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </nav>
  )
}