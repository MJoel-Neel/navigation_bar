import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'À propos', 'Contact']

export default function BorderlessNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="@container relative z-20 w-full bg-background text-foreground" aria-label="Navigation sans bordure">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          Essential
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-0.5">
            {links.map(l => (
              <li key={l}>
                <a href="#" className="rounded-md px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-sm font-medium text-foreground hover:text-primary @lg:inline-flex">Connexion</a>
          <a href="#" className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 @lg:inline-flex">Essayer</a>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 border-t border-border bg-background px-6 py-3 shadow-lg @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-2">
            <a href="#" className="flex-1 rounded-md border border-border px-3 py-2 text-center text-sm">Connexion</a>
            <a href="#" className="flex-1 rounded-md bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">Essayer</a>
          </div>
        </div>
      )}
    </nav>
  )
}