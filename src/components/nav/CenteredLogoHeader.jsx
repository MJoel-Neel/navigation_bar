import { useEffect, useId, useState } from 'react'
import { Menu, X } from 'lucide-react'

const leftLinks = ['Produit', 'Solutions']
const rightLinks = ['Tarifs', 'Contact']

export default function CenteredLogoHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête principal">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4">
        {/* Nav gauche (desktop) */}
        <nav aria-label="Navigation gauche" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {leftLinks.map(l => (
              <li key={l}>
                <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bouton menu (mobile, gauche) */}
        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center justify-self-start rounded-md border border-border text-foreground hover:bg-muted @lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        {/* Logo centré */}
        <a href="#" className="flex items-center justify-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background text-xs font-bold text-primary">C</span>
          <span className="text-lg tracking-tight">Centered</span>
        </a>

        {/* Nav droite (desktop) */}
        <nav aria-label="Navigation droite" className="hidden justify-end @lg:flex">
          <ul className="flex items-center gap-1">
            {rightLinks.map(l => (
              <li key={l}>
                <a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
            <li>
              <a href="#" className="ml-2 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground">Essayer</a>
            </li>
          </ul>
        </nav>

        {/* CTA mobile (droite) */}
        <a href="#" className="inline-flex h-9 items-center justify-self-end rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground @lg:hidden">
          Essayer
        </a>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {[...leftLinks, ...rightLinks].map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}