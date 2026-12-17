import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Blog']

export default function ShadowNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full bg-card text-card-foreground shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)]" aria-label="Navigation avec ombre">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold"><span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>Shadow</a>
        <ul className="hidden items-center gap-1 @lg:flex">
          {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
        </ul>
        <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground @lg:inline-flex">Essayer</a>
        <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto bg-popover p-3 text-popover-foreground shadow-2xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}