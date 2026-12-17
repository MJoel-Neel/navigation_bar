import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Blog']

export default function GradientBorderNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <nav className="@container relative z-20 w-full px-3 pt-3" aria-label="Navigation bordure dégradée">
      <div className="mx-auto max-w-6xl rounded-2xl bg-gradient-to-r from-primary via-accent to-primary p-[2px]">
        <div className="flex h-14 items-center justify-between gap-3 rounded-2xl bg-background px-4 text-foreground">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">Gradient</a>
          <ul className="hidden items-center gap-1 @lg:flex">
            {links.map(l => <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
          </ul>
          <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground @lg:inline-flex">Essayer</a>
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
          </button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>)}
          </ul>
        </div>
      )}
    </nav>
  )
}