import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Blog', 'Contact']

export default function TabletCollapsibleNavigation() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation tablette repliable">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" />Tablet
        </a>
        <ul className="hidden items-center gap-1 @2xl:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
        </ul>
        <button
          type="button"
          aria-label={open ? 'Fermer' : 'Ouvrir'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-foreground hover:bg-muted @2xl:hidden"
        >
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          <span>{open ? 'Fermer' : 'Menu'}</span>
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @2xl:hidden">
          <ul className="grid grid-cols-2 gap-1 @lg:grid-cols-3">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}