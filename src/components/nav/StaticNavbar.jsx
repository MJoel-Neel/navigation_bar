import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Produits', 'Solutions', 'Tarifs', 'Contact']

export default function StaticNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-muted/30 text-foreground" aria-label="Navigation statique">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-medium"><span className="h-5 w-5 rounded bg-primary" aria-hidden="true"/>Static</a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-background hover:text-foreground">{l}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground hover:bg-background @lg:hidden">
          {open ? <X className="h-3.5 w-3.5"/> : <Menu className="h-3.5 w-3.5"/>}
        </button>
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