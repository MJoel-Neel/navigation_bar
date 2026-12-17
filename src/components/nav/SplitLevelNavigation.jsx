import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Produits', 'Solutions', 'Tarifs', 'Ressources', 'Contact']

export default function SplitLevelNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav aria-label="Navigation à deux niveaux" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-12 items-center justify-center">
          <a href="#" className="text-xl font-black tracking-tight">
            SPLIT<span className="text-primary">·</span>LEVEL
          </a>
        </div>
        <div className="flex h-12 items-center justify-center gap-1 border-t border-border">
          <ul className="hidden items-center gap-1 @lg:flex">
            {links.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium hover:bg-muted @lg:hidden">
            {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />} Menu
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm uppercase tracking-wider text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}