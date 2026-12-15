import { useEffect, useId, useState } from 'react'
import { Globe, Mail, Menu, Phone, X } from 'lucide-react'

const links = [
  { label: 'Produits', href: '#' },
  { label: 'Solutions', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'À propos', href: '#' },
]

export default function DoubleRowHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full text-card-foreground" aria-label="En-tête principal">
      {/* Barre utilitaire */}
      <div className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-4">
            <a href="mailto:contact@example.com" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Mail className="h-3 w-3" />
              <span className="hidden @md:inline">contact@example.com</span>
            </a>
            <a href="tel:+33123456789" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Phone className="h-3 w-3" />
              <span className="hidden @md:inline">+33 1 23 45 67 89</span>
            </a>
          </div>
          <button type="button" className="inline-flex items-center gap-1.5 hover:text-foreground" aria-label="Changer de langue">
            <Globe className="h-3 w-3" /> FR
          </button>
        </div>
      </div>

      {/* Rangée principale */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">D</span>
            DoubleRow
          </a>

          <nav aria-label="Navigation principale" className="hidden @lg:flex">
            <ul className="flex items-center gap-1">
              {links.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#" className="hidden rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground @lg:inline-flex">
              Devis gratuit
            </a>
            <button
              type="button"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen(o => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
            <ul className="space-y-1">
              {links.map(l => (
                <li key={l.label}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#" onClick={() => setOpen(false)} className="mt-2 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground">
              Devis gratuit
            </a>
          </div>
        )}
      </div>
    </header>
  )
}